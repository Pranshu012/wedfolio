'use client';

import type {
  PublicEventScheduleItem,
  PublicWeddingSnapshot,
} from '@/modules/publishing/domain/public-snapshot.schema';
import { formatEventDayHeader, parseWeddingDateParts } from '@/lib/date-utils';
import { assetUrl } from '@/lib/utils';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  buildItineraryPdfFilename,
  getCoupleDisplayNames,
} from '@/lib/social';

// Logical A4 coordinate canvas (scaled cleanly on render for fast mobile Safari memory & speed)
const PAGE_W = 1654;
const PAGE_H = 2339;
const RENDER_SCALE = 0.75; // 1240 x 1754 (~150 DPI A4, sharp & fast on mobile)
const RENDER_W = Math.round(PAGE_W * RENDER_SCALE);
const RENDER_H = Math.round(PAGE_H * RENDER_SCALE);
const A4_W_MM = 210;
const A4_H_MM = 297;

interface PdfLinkRect {
  x: number;
  y: number;
  w: number;
  h: number;
  url: string;
}

const PALETTE = {
  ivoryBg: '#FFF6E9',
  cardBg: '#FFFDF8',
  sandstoneTint: '#F4E8D6',
  burgundyDeep: '#54172C',
  burgundyWine: '#721F37',
  burgundyTitle: '#851B3D',
  gold: '#C5A052',
  goldDark: '#9E7831',
  goldPale: '#E8D4A4',
  espresso: '#49352E',
  walnut: '#55443C',
  teal: '#125144',
};

function loadAssetImage(src: string, timeoutMs = 2500): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (result: HTMLImageElement | null) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve(result);
    };

    const timer = window.setTimeout(() => finish(null), timeoutMs);
    const img = new window.Image();
    if (/^https?:\/\//i.test(src) && !src.startsWith(window.location.origin)) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => finish(img);
    img.onerror = () => finish(null);
    img.src = src;
  });
}

async function waitFontsWithTimeout(timeoutMs = 350): Promise<void> {
  if (typeof document === 'undefined' || !document.fonts?.ready) return;
  await Promise.race([
    document.fonts.ready.catch(() => undefined),
    new Promise<void>((resolve) => window.setTimeout(resolve, timeoutMs)),
  ]);
}

interface CachedPdfResources {
  jsPDF: typeof import('jspdf').jsPDF;
  parchment: HTMLImageElement | null;
  monogramBurgundy: HTMLImageElement | null;
  monogramGold: HTMLImageElement | null;
}

let cachedResourcesPromise: Promise<CachedPdfResources> | null = null;

/**
 * Preloads jsPDF + image assets cleanly so tapping Download finishes inside
 * iOS Safari and Android Chrome's transient user-activation window.
 */
export function warmPdfResources(): Promise<CachedPdfResources> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('warmPdfResources requires browser environment'));
  }
  if (!cachedResourcesPromise) {
    cachedResourcesPromise = Promise.all([
      import('jspdf').then((m) => m.jsPDF),
      loadAssetImage(assetUrl('/themes/palace-garden/vintage-parchment-texture.webp')),
      loadAssetImage(assetUrl('/brand/ps-monogram-burgundy.png')),
      loadAssetImage(assetUrl('/brand/ps-monogram-gold.png')),
    ])
      .then(([jsPDF, parchment, monogramBurgundy, monogramGold]) => ({
        jsPDF,
        parchment,
        monogramBurgundy,
        monogramGold,
      }))
      .catch((err) => {
        cachedResourcesPromise = null;
        throw err;
      });
  }
  return cachedResourcesPromise;
}

function isIOSOrEmbeddedWebView(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isInAppWebView = /FBAN|FBAV|Instagram|WhatsApp|Line\/|MicroMessenger|\bwv\b/i.test(ua);
  return isIOS || isInAppWebView;
}

export interface GeneratedPdfResult {
  blobUrl: string;
  filename: string;
  method: 'download' | 'share' | 'open';
}

function toMmRect(rect: PdfLinkRect) {
  return {
    x: (rect.x / PAGE_W) * A4_W_MM,
    y: (rect.y / PAGE_H) * A4_H_MM,
    w: (rect.w / PAGE_W) * A4_W_MM,
    h: (rect.h / PAGE_H) * A4_H_MM,
    url: rect.url,
  };
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 4
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  const consumed = lines.join(' ').split(/\s+/).length;
  if (consumed < words.length && lines.length > 0) {
    const last = lines[lines.length - 1];
    lines[lines.length - 1] = `${last.replace(/[.,;:\s]+$/, '')}...`;
  }
  return lines;
}

function drawCornerFiligree(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  flipX: boolean,
  flipY: boolean
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);

  ctx.strokeStyle = PALETTE.gold;
  ctx.fillStyle = PALETTE.gold;
  ctx.lineCap = 'round';

  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, 88);
  ctx.bezierCurveTo(6, 38, 38, 6, 88, 0);
  ctx.stroke();

  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(14, 62);
  ctx.bezierCurveTo(18, 30, 30, 18, 62, 14);
  ctx.stroke();

  ctx.fillStyle = PALETTE.burgundyWine;
  ctx.beginPath();
  ctx.arc(16, 16, 5.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.ellipse(34, 14, 9, 3.2, -0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(14, 34, 3.2, 9, 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(30, 30, 8, 3, -Math.PI / 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(96, 2, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(2, 96, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawRoyalPageShell(
  ctx: CanvasRenderingContext2D,
  parchmentImg: HTMLImageElement | null
) {
  ctx.fillStyle = PALETTE.ivoryBg;
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);

  if (parchmentImg) {
    ctx.save();
    ctx.globalAlpha = 0.14;
    const tileSize = 760;
    for (let x = 0; x < PAGE_W; x += tileSize) {
      for (let y = 0; y < PAGE_H; y += tileSize) {
        ctx.drawImage(parchmentImg, x, y, tileSize, tileSize);
      }
    }
    ctx.restore();
  }

  const radial = ctx.createRadialGradient(
    PAGE_W / 2,
    PAGE_H * 0.44,
    120,
    PAGE_W / 2,
    PAGE_H * 0.48,
    PAGE_H * 0.62
  );
  radial.addColorStop(0, 'rgba(255, 252, 245, 0.78)');
  radial.addColorStop(0.65, 'rgba(255, 246, 233, 0.28)');
  radial.addColorStop(1, 'rgba(232, 212, 164, 0.22)');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);

  ctx.strokeStyle = PALETTE.burgundyDeep;
  ctx.lineWidth = 22;
  ctx.strokeRect(11, 11, PAGE_W - 22, PAGE_H - 22);

  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, PAGE_W - 84, PAGE_H - 84);

  ctx.strokeStyle = PALETTE.goldPale;
  ctx.lineWidth = 2;
  ctx.strokeRect(56, 56, PAGE_W - 112, PAGE_H - 112);

  drawCornerFiligree(ctx, 64, 64, false, false);
  drawCornerFiligree(ctx, PAGE_W - 64, 64, true, false);
  drawCornerFiligree(ctx, 64, PAGE_H - 64, false, true);
  drawCornerFiligree(ctx, PAGE_W - 64, PAGE_H - 64, true, true);
}

function drawGoldLotusDivider(ctx: CanvasRenderingContext2D, cx: number, y: number, halfSpan = 260) {
  ctx.save();

  const leftGrad = ctx.createLinearGradient(cx - halfSpan, y, cx - 32, y);
  leftGrad.addColorStop(0, 'rgba(197, 160, 82, 0)');
  leftGrad.addColorStop(1, PALETTE.gold);
  ctx.strokeStyle = leftGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - halfSpan, y);
  ctx.lineTo(cx - 32, y);
  ctx.stroke();

  const rightGrad = ctx.createLinearGradient(cx + 32, y, cx + halfSpan, y);
  rightGrad.addColorStop(0, PALETTE.gold);
  rightGrad.addColorStop(1, 'rgba(197, 160, 82, 0)');
  ctx.strokeStyle = rightGrad;
  ctx.beginPath();
  ctx.moveTo(cx + 32, y);
  ctx.lineTo(cx + halfSpan, y);
  ctx.stroke();

  ctx.fillStyle = PALETTE.burgundyWine;
  ctx.beginPath();
  ctx.moveTo(cx, y - 14);
  ctx.lineTo(cx + 12, y);
  ctx.lineTo(cx, y + 14);
  ctx.lineTo(cx - 12, y);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.fillStyle = PALETTE.goldPale;
  ctx.beginPath();
  ctx.arc(cx, y, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(cx - 22, y, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx + 22, y, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawTopPalaceArch(ctx: CanvasRenderingContext2D, cx: number, topY: number) {
  ctx.save();
  ctx.strokeStyle = 'rgba(197, 160, 82, 0.48)';
  ctx.lineWidth = 2.2;

  ctx.beginPath();
  ctx.moveTo(cx - 560, topY + 280);
  ctx.lineTo(cx - 560, topY + 128);
  ctx.quadraticCurveTo(cx - 460, topY + 118, cx - 390, topY + 78);
  ctx.quadraticCurveTo(cx - 280, topY + 66, cx - 210, topY + 30);
  ctx.quadraticCurveTo(cx - 95, topY + 24, cx, topY - 12);
  ctx.quadraticCurveTo(cx + 95, topY + 24, cx + 210, topY + 30);
  ctx.quadraticCurveTo(cx + 280, topY + 66, cx + 390, topY + 78);
  ctx.quadraticCurveTo(cx + 460, topY + 118, cx + 560, topY + 128);
  ctx.lineTo(cx + 560, topY + 280);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(114, 31, 55, 0.14)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx - 530, topY + 280);
  ctx.lineTo(cx - 530, topY + 140);
  ctx.quadraticCurveTo(cx - 438, topY + 130, cx - 372, topY + 94);
  ctx.quadraticCurveTo(cx - 265, topY + 82, cx - 196, topY + 46);
  ctx.quadraticCurveTo(cx - 90, topY + 40, cx, topY + 6);
  ctx.quadraticCurveTo(cx + 90, topY + 40, cx + 196, topY + 46);
  ctx.quadraticCurveTo(cx + 265, topY + 82, cx + 372, topY + 94);
  ctx.quadraticCurveTo(cx + 438, topY + 130, cx + 530, topY + 140);
  ctx.lineTo(cx + 530, topY + 280);
  ctx.stroke();

  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.moveTo(cx, topY - 36);
  ctx.lineTo(cx + 9, topY - 14);
  ctx.lineTo(cx, topY - 6);
  ctx.lineTo(cx - 9, topY - 14);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function renderCoverPage(
  canvas: HTMLCanvasElement,
  content: PublicWeddingSnapshot,
  assets: {
    parchment: HTMLImageElement | null;
    monogramBurgundy: HTMLImageElement | null;
  }
): PdfLinkRect[] {
  const ctx = canvas.getContext('2d');
  if (!ctx) return [];

  const links: PdfLinkRect[] = [];
  const cx = PAGE_W / 2;
  const coupleNames = getCoupleDisplayNames(content);
  const { fullDate } = parseWeddingDateParts(content.eventDate);
  const invocation = content.interactive?.invocationText || '|| श्री आदिनाथाय नमः ||';

  drawRoyalPageShell(ctx, assets.parchment);
  drawTopPalaceArch(ctx, cx, 138);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // 1. Sacred Invocation Text (no Jain symbol image)
  ctx.fillStyle = PALETTE.goldDark;
  ctx.font = '600 34px "Noto Serif Devanagari", "Cormorant Garamond", serif';
  ctx.fillText(invocation, cx, 224);

  // 2. Freestanding PS Monogram Logo directly on parchment (zero circle enclosure)
  if (assets.monogramBurgundy) {
    const logoSize = 210;
    ctx.drawImage(
      assets.monogramBurgundy,
      cx - logoSize / 2,
      284,
      logoSize,
      logoSize
    );
  }

  // 3. Royal Invitation Hierarchy
  ctx.fillStyle = PALETTE.teal;
  ctx.font = '700 22px "Cinzel", Georgia, serif';
  ctx.fillText('WEDDING INVITATION & CELEBRATIONS', cx, 558);

  ctx.fillStyle = PALETTE.burgundyTitle;
  ctx.font = '700 116px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(coupleNames, cx, 668);

  ctx.fillStyle = PALETTE.burgundyWine;
  ctx.font = '700 24px "Cinzel", Georgia, serif';
  ctx.fillText('THE BEGINNING OF FOREVER', cx, 756);

  ctx.fillStyle = PALETTE.walnut;
  ctx.font = 'italic 32px "Lora", "Cormorant Garamond", Georgia, serif';
  ctx.fillText('A celebration of love, blessings & togetherness.', cx, 812);

  drawGoldLotusDivider(ctx, cx, 880, 320);

  // 4. Royal Wedding Date Plaque
  const plaqueW = 960;
  const plaqueH = 164;
  const plaqueX = cx - plaqueW / 2;
  const plaqueY = 944;

  ctx.save();
  ctx.shadowColor = 'rgba(84, 23, 44, 0.22)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 10;
  const plaqueGrad = ctx.createLinearGradient(plaqueX, plaqueY, plaqueX + plaqueW, plaqueY + plaqueH);
  plaqueGrad.addColorStop(0, '#440D20');
  plaqueGrad.addColorStop(0.5, '#641831');
  plaqueGrad.addColorStop(1, '#440D20');
  ctx.fillStyle = plaqueGrad;
  drawRoundedRect(ctx, plaqueX, plaqueY, plaqueW, plaqueH, 20);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2.8;
  drawRoundedRect(ctx, plaqueX, plaqueY, plaqueW, plaqueH, 20);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(232, 212, 164, 0.65)';
  ctx.lineWidth = 1.4;
  drawRoundedRect(ctx, plaqueX + 10, plaqueY + 10, plaqueW - 20, plaqueH - 20, 14);
  ctx.stroke();

  ctx.fillStyle = PALETTE.goldPale;
  ctx.font = '600 20px "Cinzel", Georgia, serif';
  ctx.fillText('SAVE THE WEDDING DATE', cx, plaqueY + 52);

  ctx.fillStyle = PALETTE.ivoryBg;
  ctx.font = '700 50px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`Sunday • ${fullDate}`, cx, plaqueY + 110);

  // 5. Celebration Venue Highlight Panel
  if (content.venue) {
    const venueCardW = 1220;
    const venueCardH = 356;
    const venueX = cx - venueCardW / 2;
    const venueY = 1188;

    ctx.save();
    ctx.shadowColor = 'rgba(73, 53, 46, 0.1)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = PALETTE.cardBg;
    drawRoundedRect(ctx, venueX, venueY, venueCardW, venueCardH, 20);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 2.2;
    drawRoundedRect(ctx, venueX, venueY, venueCardW, venueCardH, 20);
    ctx.stroke();

    ctx.strokeStyle = PALETTE.goldPale;
    ctx.lineWidth = 1.4;
    drawRoundedRect(ctx, venueX + 12, venueY + 12, venueCardW - 24, venueCardH - 24, 14);
    ctx.stroke();

    ctx.fillStyle = PALETTE.goldDark;
    ctx.font = '700 21px "Cinzel", Georgia, serif';
    ctx.fillText('THE CELEBRATION VENUE', cx, venueY + 62);

    ctx.fillStyle = PALETTE.burgundyWine;
    ctx.font = '700 62px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(content.venue.name, cx, venueY + 132);

    ctx.fillStyle = PALETTE.espresso;
    ctx.font = '500 27px "Montserrat", sans-serif';
    ctx.fillText(content.venue.address, cx, venueY + 194);

    const mapBtnW = 390;
    const mapBtnH = 58;
    const mapBtnX = cx - mapBtnW / 2;
    const mapBtnY = venueY + 250;
    ctx.fillStyle = PALETTE.burgundyDeep;
    drawRoundedRect(ctx, mapBtnX, mapBtnY, mapBtnW, mapBtnH, 29);
    ctx.fill();
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = PALETTE.ivoryBg;
    ctx.font = '600 18px "Montserrat", sans-serif';
    ctx.fillText('OPEN GOOGLE MAPS DIRECTIONS  ↗', cx, mapBtnY + mapBtnH / 2 + 1);

    links.push({
      x: mapBtnX,
      y: mapBtnY,
      w: mapBtnW,
      h: mapBtnH,
      url: content.venue.directionsUrl,
    });
  }

  // 6. Gracious Invitation Note
  drawGoldLotusDivider(ctx, cx, 1650, 260);

  ctx.fillStyle = PALETTE.walnut;
  ctx.font = 'italic 32px "Lora", "Cormorant Garamond", Georgia, serif';
  ctx.fillText(
    'Your gracious presence and heartfelt blessings are deeply cherished',
    cx,
    1736
  );
  ctx.fillText(
    'as we celebrate these sacred moments together.',
    cx,
    1784
  );

  // 7. Curated Instagram Link Badge & Page 2 Cue
  const igBtnW = 560;
  const igBtnH = 62;
  const igBtnX = cx - igBtnW / 2;
  const igBtnY = 1924;
  ctx.fillStyle = PALETTE.sandstoneTint;
  drawRoundedRect(ctx, igBtnX, igBtnY, igBtnW, igBtnH, 31);
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = PALETTE.burgundyDeep;
  ctx.font = '600 20px "Montserrat", sans-serif';
  ctx.fillText(`FOLLOW OUR JOURNEY  •  ${INSTAGRAM_HANDLE}  ↗`, cx, igBtnY + igBtnH / 2 + 1);
  links.push({ x: igBtnX, y: igBtnY, w: igBtnW, h: igBtnH, url: INSTAGRAM_URL });

  ctx.fillStyle = PALETTE.burgundyTitle;
  ctx.font = 'italic 28px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Turn to Page 2 for the Complete Celebrations Itinerary', cx, 2070);

  return links;
}

interface MeasuredEventLayout {
  event: PublicEventScheduleItem;
  descLines: string[];
  activities: string[];
  contentHeight: number;
}

function measureEventCards(
  ctx: CanvasRenderingContext2D,
  schedule: PublicEventScheduleItem[],
  innerW: number,
  compact: boolean
): MeasuredEventLayout[] {
  return schedule.map((event) => {
    let descLines: string[] = [];
    if (event.description) {
      ctx.font = `${compact ? 20 : 23}px "Lora", "Cormorant Garamond", Georgia, serif`;
      descLines = wrapLines(ctx, event.description, innerW, compact ? 2 : 3);
    }

    const activities =
      event.activities && event.activities.length > 0
        ? event.activities
        : [event.endTime ? `${event.startTime} – ${event.endTime}` : event.startTime];

    const padTop = compact ? 26 : 34;
    const badgeAndTitleH = compact ? 92 : 106;
    const descH = descLines.length > 0 ? descLines.length * (compact ? 26 : 31) + (compact ? 14 : 18) : 0;
    const dividerH = compact ? 22 : 26;
    const activitiesH = activities.length * (compact ? 28 : 34);
    const venueH = compact ? 30 : 34;
    const padBottom = compact ? 28 : 34;

    return {
      event,
      descLines,
      activities,
      contentHeight: padTop + badgeAndTitleH + descH + dividerH + activitiesH + venueH + padBottom,
    };
  });
}

function renderItineraryPage(
  canvas: HTMLCanvasElement,
  content: PublicWeddingSnapshot,
  assets: {
    parchment: HTMLImageElement | null;
    monogramGold: HTMLImageElement | null;
  }
): PdfLinkRect[] {
  const ctx = canvas.getContext('2d');
  if (!ctx) return [];

  const links: PdfLinkRect[] = [];
  const cx = PAGE_W / 2;
  const coupleNames = getCoupleDisplayNames(content);

  drawRoyalPageShell(ctx, assets.parchment);

  // 1. Refined Deep Burgundy Celebrations Header Banner
  const hasNote = Boolean(content.ceremonialNote);
  const hdrX = 76;
  const hdrY = 70;
  const hdrW = PAGE_W - 152;
  const hdrH = hasNote ? 236 : 264;
  const hdrGrad = ctx.createLinearGradient(hdrX, hdrY, hdrX + hdrW, hdrY + hdrH);
  hdrGrad.addColorStop(0, '#440D20');
  hdrGrad.addColorStop(0.5, '#5E1830');
  hdrGrad.addColorStop(1, '#440D20');
  ctx.fillStyle = hdrGrad;
  drawRoundedRect(ctx, hdrX, hdrY, hdrW, hdrH, 20);
  ctx.fill();

  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2.6;
  drawRoundedRect(ctx, hdrX, hdrY, hdrW, hdrH, 20);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(232, 212, 164, 0.55)';
  ctx.lineWidth = 1.4;
  drawRoundedRect(ctx, hdrX + 10, hdrY + 10, hdrW - 20, hdrH - 20, 14);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Freestanding PS Gold Monogram Crest
  if (assets.monogramGold) {
    const logoSize = hasNote ? 74 : 86;
    ctx.drawImage(assets.monogramGold, cx - logoSize / 2, hdrY + 18, logoSize, logoSize);
  }

  ctx.fillStyle = PALETTE.goldPale;
  ctx.font = '700 18px "Cinzel", Georgia, serif';
  ctx.fillText(`ROYAL FESTIVITIES  •  ${coupleNames.toUpperCase()}`, cx, hdrY + (hasNote ? 112 : 128));

  ctx.fillStyle = PALETTE.ivoryBg;
  ctx.font = `700 ${hasNote ? 56 : 62}px "Cormorant Garamond", Georgia, serif`;
  ctx.fillText('Wedding Celebrations', cx, hdrY + (hasNote ? 162 : 184));

  ctx.fillStyle = PALETTE.goldPale;
  ctx.font = `italic ${hasNote ? 22 : 24}px "Lora", "Cormorant Garamond", Georgia, serif`;
  ctx.fillText('Moments to cherish. Traditions to celebrate.', cx, hdrY + (hasNote ? 206 : 232));

  // 2. Dynamic Proportional Timeline Layout (guarantees zero border overflow)
  const schedule = content.schedule || [];
  const timelineX = 160;
  const cardX = 216;
  const cardW = PAGE_W - cardX - 92;
  const innerLeft = cardX + 40;
  const innerRight = cardX + cardW - 40;
  const innerW = innerRight - innerLeft;

  const listTop = hasNote ? 334 : 374;
  const noteReserve = hasNote ? 148 : 0;
  const listBottom = 2116 - noteReserve;
  const availableH = listBottom - listTop;
  const count = Math.max(schedule.length, 1);
  const compact = count >= 4;

  const measured = measureEventCards(ctx, schedule, innerW, compact);
  const gap = count >= 5 ? (hasNote ? 18 : 24) : 44;
  const totalMeasuredH = measured.reduce((acc, item) => acc + item.contentHeight, 0);
  const maxAllowedForCards = availableH - gap * Math.max(0, count - 1);

  // Distribute remaining whitespace evenly across cards (never shrink below measured content height!)
  const extraSpacePerCard =
    totalMeasuredH < maxAllowedForCards
      ? Math.min(compact ? (hasNote ? 16 : 36) : 90, (maxAllowedForCards - totalMeasuredH) / count)
      : 0;

  const cardHeights = measured.map((m) => m.contentHeight + extraSpacePerCard);
  const finalTotalH =
    cardHeights.reduce((a, b) => a + b, 0) + gap * Math.max(0, count - 1);
  let cursorCardY = listTop + Math.max(0, (availableH - finalTotalH) / 2);

  if (schedule.length > 0) {
    const firstMarkerY = cursorCardY + Math.min(62, cardHeights[0] * 0.25);
    const lastTop = cursorCardY + finalTotalH - cardHeights[cardHeights.length - 1];
    const lastMarkerY = lastTop + Math.min(62, cardHeights[cardHeights.length - 1] * 0.25);

    const spineGrad = ctx.createLinearGradient(timelineX, firstMarkerY, timelineX, lastMarkerY);
    spineGrad.addColorStop(0, PALETTE.goldPale);
    spineGrad.addColorStop(0.5, PALETTE.gold);
    spineGrad.addColorStop(1, PALETTE.goldPale);
    ctx.strokeStyle = spineGrad;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(timelineX, firstMarkerY);
    ctx.lineTo(timelineX, lastMarkerY);
    ctx.stroke();
  }

  measured.forEach((layout, idx) => {
    const { event, descLines, activities } = layout;
    const y = cursorCardY;
    const cardH = cardHeights[idx];
    const markerY = y + Math.min(62, cardH * 0.25);

    // Diamond timeline marker
    ctx.fillStyle = PALETTE.burgundyDeep;
    ctx.beginPath();
    ctx.arc(timelineX, markerY, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.fillStyle = PALETTE.goldPale;
    ctx.beginPath();
    ctx.moveTo(timelineX, markerY - 8);
    ctx.lineTo(timelineX + 7, markerY);
    ctx.lineTo(timelineX, markerY + 8);
    ctx.lineTo(timelineX - 7, markerY);
    ctx.closePath();
    ctx.fill();

    // Ivory Event Card
    ctx.save();
    ctx.shadowColor = 'rgba(73, 53, 46, 0.09)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = PALETTE.cardBg;
    drawRoundedRect(ctx, cardX, y, cardW, cardH, 16);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, cardX, y, cardW, cardH, 16);
    ctx.stroke();

    ctx.strokeStyle = PALETTE.goldPale;
    ctx.lineWidth = 1.2;
    drawRoundedRect(ctx, cardX + 9, y + 9, cardW - 18, cardH - 18, 11);
    ctx.stroke();

    // Date Pill Badge
    const dayHeader = formatEventDayHeader(event.date).toUpperCase();
    ctx.font = '700 16px "Montserrat", sans-serif';
    const badgeW = Math.min(460, ctx.measureText(dayHeader).width + 40);
    const badgeH = 32;
    const badgeY = y + (compact ? 26 : 34);

    ctx.fillStyle = '#EFE3CF';
    drawRoundedRect(ctx, innerLeft, badgeY, badgeW, badgeH, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(197, 160, 82, 0.7)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = PALETTE.burgundyWine;
    ctx.fillText(dayHeader, innerLeft + badgeW / 2, badgeY + badgeH / 2 + 1);

    // Clickable Directions Badge
    if (event.directionsUrl) {
      const dirW = 198;
      const dirH = 32;
      const dirX = innerRight - dirW;
      ctx.fillStyle = PALETTE.burgundyDeep;
      drawRoundedRect(ctx, dirX, badgeY, dirW, dirH, 16);
      ctx.fill();
      ctx.strokeStyle = PALETTE.gold;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.fillStyle = PALETTE.ivoryBg;
      ctx.font = '600 14.5px "Montserrat", sans-serif';
      ctx.fillText('DIRECTIONS  ↗', dirX + dirW / 2, badgeY + dirH / 2 + 1);

      links.push({
        x: dirX,
        y: badgeY,
        w: dirW,
        h: dirH,
        url: event.directionsUrl,
      });
    }

    // Event Heading
    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.burgundyDeep;
    ctx.font = `700 ${compact ? 38 : 46}px "Cormorant Garamond", Georgia, serif`;
    const titleY = badgeY + (compact ? 60 : 72);
    ctx.fillText(event.name, innerLeft, titleY);

    let lineY = titleY + (compact ? 34 : 42);

    // Event Description
    if (descLines.length > 0) {
      ctx.fillStyle = PALETTE.walnut;
      ctx.font = `${compact ? 20 : 23}px "Lora", "Cormorant Garamond", Georgia, serif`;
      for (const line of descLines) {
        ctx.fillText(line, innerLeft, lineY);
        lineY += compact ? 26 : 31;
      }
      lineY += compact ? 6 : 12;
    }

    // Gold Accent Rule
    ctx.fillStyle = 'rgba(197, 160, 82, 0.55)';
    ctx.fillRect(innerLeft, lineY, 110, 2);
    lineY += compact ? 22 : 26;

    // Activities / Timings
    ctx.font = `600 ${compact ? 18.5 : 21}px "Montserrat", sans-serif`;
    for (const activity of activities) {
      ctx.fillStyle = PALETTE.gold;
      ctx.beginPath();
      ctx.arc(innerLeft + 7, lineY - 1, 3.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = PALETTE.burgundyWine;
      ctx.fillText(activity, innerLeft + 24, lineY);
      lineY += compact ? 28 : 34;
    }

    // Venue Location Line
    lineY += 4;
    ctx.fillStyle = PALETTE.goldDark;
    ctx.font = `600 ${compact ? 16.5 : 18.5}px "Montserrat", sans-serif`;
    ctx.fillText('✦', innerLeft + 1, lineY);
    ctx.fillStyle = PALETTE.espresso;
    ctx.fillText(event.venueName.toUpperCase(), innerLeft + 24, lineY);

    cursorCardY += cardH + gap;
  });

  // 2b. Optional Ceremonial Note Callout (Pranshu side Baraat Departure Note)
  if (content.ceremonialNote) {
    const noteY = Math.max(cursorCardY + 6, listBottom + 16);
    const noteH = 122;
    const noteX = hdrX;
    const noteW = hdrW;

    ctx.save();
    ctx.shadowColor = 'rgba(73, 53, 46, 0.08)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = PALETTE.sandstoneTint;
    drawRoundedRect(ctx, noteX, noteY, noteW, noteH, 16);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, noteX, noteY, noteW, noteH, 16);
    ctx.stroke();

    ctx.strokeStyle = PALETTE.goldPale;
    ctx.lineWidth = 1.2;
    drawRoundedRect(ctx, noteX + 8, noteY + 8, noteW - 16, noteH - 16, 11);
    ctx.stroke();

    ctx.textAlign = 'center';
    const noteLabel = content.ceremonialNote.title
      ? `${content.ceremonialNote.label}  •  ${content.ceremonialNote.title}`
      : content.ceremonialNote.label;
    ctx.fillStyle = PALETTE.goldDark;
    ctx.font = '700 16px "Cinzel", Georgia, serif';
    ctx.fillText(noteLabel.toUpperCase(), cx, noteY + 32);

    ctx.fillStyle = PALETTE.burgundyDeep;
    ctx.font = '500 20px "Lora", "Cormorant Garamond", Georgia, serif';
    const noteLines = wrapLines(ctx, content.ceremonialNote.message, noteW - 96, 2);
    noteLines.forEach((line, lineIdx) => {
      ctx.fillText(line, cx, noteY + 66 + lineIdx * 28);
    });
  }

  // 3. Page 2 Clean Footer (No localhost / domain printed)
  drawGoldLotusDivider(ctx, cx, 2142, 320);

  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.burgundyWine;
  ctx.font = 'italic 34px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`With Love • ${coupleNames}`, cx, 2196);

  ctx.fillStyle = PALETTE.goldDark;
  ctx.font = '600 19px "Montserrat", sans-serif';
  const igFooterText = `Follow Our Journey  •  ${INSTAGRAM_HANDLE}`;
  ctx.fillText(igFooterText, cx, 2246);

  const igW = ctx.measureText(igFooterText).width + 32;
  links.push({
    x: cx - igW / 2,
    y: 2224,
    w: igW,
    h: 44,
    url: INSTAGRAM_URL,
  });

  return links;
}

/**
 * Generates and delivers a bespoke two-page A4 Royal Wedding Booklet PDF
 * featuring PS Monogram, Couple Names, Wedding Date, Venue & Celebrations Itinerary.
 */
export async function generateWeddingItineraryPdf(
  content: PublicWeddingSnapshot
): Promise<GeneratedPdfResult> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    throw new Error('PDF generation requires a browser environment');
  }

  const [{ jsPDF, parchment, monogramBurgundy, monogramGold }] = await Promise.all([
    warmPdfResources(),
    waitFontsWithTimeout(350),
  ]);

  // Reuse one scaled canvas across pages to keep mobile Safari memory fast & lean
  const canvas = document.createElement('canvas');
  canvas.width = RENDER_W;
  canvas.height = RENDER_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to initialize 2D canvas for PDF rendering');
  }

  ctx.setTransform(RENDER_SCALE, 0, 0, RENDER_SCALE, 0, 0);
  const page1Links = renderCoverPage(canvas, content, {
    parchment,
    monogramBurgundy,
  });
  const page1Data = canvas.toDataURL('image/jpeg', 0.92);

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, RENDER_W, RENDER_H);
  ctx.setTransform(RENDER_SCALE, 0, 0, RENDER_SCALE, 0, 0);
  const page2Links = renderItineraryPage(canvas, content, {
    parchment,
    monogramGold,
  });
  const page2Data = canvas.toDataURL('image/jpeg', 0.92);

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  doc.addImage(page1Data, 'JPEG', 0, 0, A4_W_MM, A4_H_MM, undefined, 'FAST');
  for (const rect of page1Links) {
    const mm = toMmRect(rect);
    doc.link(mm.x, mm.y, mm.w, mm.h, { url: mm.url });
  }

  doc.addPage('a4', 'portrait');
  doc.addImage(page2Data, 'JPEG', 0, 0, A4_W_MM, A4_H_MM, undefined, 'FAST');
  for (const rect of page2Links) {
    const mm = toMmRect(rect);
    doc.link(mm.x, mm.y, mm.w, mm.h, { url: mm.url });
  }

  const filename = buildItineraryPdfFilename(content);
  const pdfBlob = doc.output('blob');
  const blobUrl = URL.createObjectURL(pdfBlob);

  // Clean up Blob URL after 60s so manual fallback anchor remains clickable
  window.setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 60_000);

  // iOS Safari and embedded social WebViews do not reliably honor <a download> on Blob URLs:
  // prefer Web Share File API ("Save to Files" / WhatsApp), else open PDF in a viewer tab.
  if (isIOSOrEmbeddedWebView()) {
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        const pdfFile = new File([pdfBlob], filename, { type: 'application/pdf' });
        const canShareFiles =
          typeof navigator.canShare === 'function' && navigator.canShare({ files: [pdfFile] });
        if (canShareFiles) {
          await navigator.share({
            files: [pdfFile],
            title: filename.replace(/\.pdf$/i, ''),
          });
          return { blobUrl, filename, method: 'share' };
        }
      }
    } catch (shareErr) {
      // If user explicitly dismissed the native share sheet, return cleanly with fallback link ready
      if (shareErr instanceof DOMException && shareErr.name === 'AbortError') {
        return { blobUrl, filename, method: 'open' };
      }
    }

    window.open(blobUrl, '_blank', 'noopener,noreferrer');
    return { blobUrl, filename, method: 'open' };
  }

  // Standard Desktop & Android Chrome direct file download
  const anchor = document.createElement('a');
  anchor.href = blobUrl;
  anchor.download = filename;
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  return { blobUrl, filename, method: 'download' };
}
