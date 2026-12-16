'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { useReducedMotion } from 'motion/react';
import { assetUrl, cn } from '@/lib/utils';
import { RoyalPaperTexture } from './RoyalArchMotifs';

export interface PalaceMandalaScratchRevealProps {
  dateLine1?: string;
  dateLine2?: string;
  supportingText?: string;
  smallHeading?: string;
  mainHeading?: string;
  supportingLabel?: string;
  foilInstruction?: string;
  foilTagline?: string;
  foilInstructionLine1?: string;
  foilInstructionLine2?: string;
  isReady?: boolean;
  autoRevealDelayMs?: number;
  onRevealed?: () => void;
  className?: string;
}

/**
 * Delicate Antique-Gold Lotus SVG replacing the casual emoji.
 */
function GoldLotusOrnament({ className = 'w-7 h-5 text-[#B58A3B]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Center upright lotus petal */}
      <path
        d="M18 2.5 C21.2 7.5, 21.2 13.5, 18 18 C14.8 13.5, 14.8 7.5, 18 2.5 Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Inner left & right petals */}
      <path
        d="M18 18 C12.5 16.5, 9.5 12, 10.5 6.8 C13.8 8.5, 16 13, 18 18 Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M18 18 C23.5 16.5, 26.5 12, 25.5 6.8 C22.2 8.5, 20 13, 18 18 Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      {/* Outer cradling petals */}
      <path
        d="M18 18 C10.8 18.2, 6.2 15.2, 4.5 11.2 C8.8 11.4, 13.6 14.2, 18 18 Z"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinejoin="round"
      />
      <path
        d="M18 18 C25.2 18.2, 29.8 15.2, 31.5 11.2 C27.2 11.4, 22.4 14.2, 18 18 Z"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinejoin="round"
      />
      {/* Subtle calyx stem */}
      <path
        d="M13 20.5 Q18 19.2 23 20.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Faint palace-inspired architectural spandrel corners & arch hairlines in Antique Gold (#B58A3B).
 */
function PalaceArchCardBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 500"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.26] select-none"
    >
      <g fill="none" stroke="#B58A3B" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer fine rectangular frame hairline */}
        <rect x="14" y="14" width="392" height="472" rx="16" strokeOpacity="0.45" />
        {/* Delicate scalloped cusp arch rising at top behind header */}
        <path
          d="M 52 94 C 52 64, 88 52, 126 48 C 154 44, 184 34, 210 20 C 236 34, 266 44, 294 48 C 332 52, 368 64, 368 94"
          strokeOpacity="0.6"
        />
        <path
          d="M 68 94 C 68 72, 98 60, 134 56 C 160 52, 186 44, 210 32 C 234 44, 260 52, 286 56 C 322 60, 352 72, 352 94"
          strokeOpacity="0.35"
        />
        {/* Subtle left & right vertical palace pillar hairlines */}
        <line x1="34" y1="112" x2="34" y2="438" strokeOpacity="0.32" />
        <line x1="386" y1="112" x2="386" y2="438" strokeOpacity="0.32" />
        {/* Bottom mirrored lotus crest */}
        <path
          d="M 148 468 Q 210 452 272 468"
          strokeOpacity="0.45"
        />
        <circle cx="210" cy="460" r="2.2" fill="#B58A3B" fillOpacity="0.5" stroke="none" />
      </g>
    </svg>
  );
}

export function PalaceMandalaScratchReveal({
  dateLine1 = '31 January',
  dateLine2 = '2027',
  supportingText = 'The day we begin forever.',
  smallHeading = 'A SPECIAL MOMENT',
  mainHeading = 'A Date to Remember',
  supportingLabel = 'OUR WEDDING DATE',
  foilInstruction,
  foilInstructionLine1 = 'Scratch to reveal',
  isReady = true,
  autoRevealDelayMs = 12000,
  onRevealed,
  className,
}: PalaceMandalaScratchRevealProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const resolvedInstruction = foilInstruction || foilInstructionLine1 || 'Scratch to reveal';

  // Track celebratory burst timeouts so unmount never fires orphaned showers
  const burstTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const timers = burstTimersRef.current;
    return () => {
      timers.forEach((id) => clearTimeout(id));
      timers.length = 0;
    };
  }, []);

  // Royal floral petal & antique-gold shower on scratch reveal
  const triggerRestrainedCelebration = useCallback(() => {
    if (shouldReduceMotion) return;

    const colors = [
      '#B58A3B', // Antique Gold
      '#E5CA88', // Champagne Gold
      '#781B32', // Deep Burgundy
      '#B8405E', // Royal Rose
      '#E89BA8', // Soft Blush Rose
      '#FFF6E9', // Ivory Blossom
    ];

    let shapes: confetti.Shape[] = ['circle', 'square'];
    try {
      if (typeof confetti.shapeFromPath === 'function') {
        const petalShape = confetti.shapeFromPath({
          path: 'M12 2 C17.5 6.5, 19.5 14, 12 22 C4.5 14, 6.5 6.5, 12 2 Z',
        });
        const blossomShape = confetti.shapeFromPath({
          path: 'M12 1 C14.4 5.2, 14.2 8.6, 12 10.2 C9.8 8.6, 9.6 5.2, 12 1 Z M22.5 8.8 C18.4 10.8, 15 11.2, 13.2 9.8 C14.4 7.4, 18.2 6.8, 22.5 8.8 Z M18.6 20.6 C15.2 17.8, 13.6 14.4, 14 12.2 C16.6 12, 18.8 15.6, 18.6 20.6 Z M5.4 20.6 C5.2 15.6, 7.4 12, 10 12.2 C10.4 14.4, 8.8 17.8, 5.4 20.6 Z M1.5 8.8 C5.8 6.8, 9.6 7.4, 10.8 9.8 C9 11.2, 5.6 10.8, 1.5 8.8 Z',
        });
        shapes = [petalShape, petalShape, blossomShape, 'circle'];
      }
    } catch {
      shapes = ['circle', 'square'];
    }

    // 1. Primary floral bloom upward & outward from the mandala medallion
    confetti({
      particleCount: 56,
      spread: 88,
      startVelocity: 26,
      ticks: 160,
      gravity: 0.6,
      decay: 0.93,
      origin: { x: 0.5, y: 0.52 },
      colors,
      shapes,
      scalar: 1.15,
      disableForReducedMotion: true,
    });

    // 2. Layered side drifts + overhead floating flower shower
    const t1 = setTimeout(() => {
      confetti({
        particleCount: 30,
        angle: 64,
        spread: 62,
        startVelocity: 22,
        ticks: 175,
        gravity: 0.5,
        decay: 0.93,
        drift: 0.35,
        origin: { x: 0.35, y: 0.46 },
        colors,
        shapes,
        scalar: 1.2,
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 30,
        angle: 116,
        spread: 62,
        startVelocity: 22,
        ticks: 175,
        gravity: 0.5,
        decay: 0.93,
        drift: -0.35,
        origin: { x: 0.65, y: 0.46 },
        colors,
        shapes,
        scalar: 1.2,
        disableForReducedMotion: true,
      });
    }, 180);

    const t2 = setTimeout(() => {
      confetti({
        particleCount: 36,
        angle: 270,
        spread: 115,
        startVelocity: 11,
        ticks: 195,
        gravity: 0.4,
        decay: 0.94,
        origin: { x: 0.5, y: 0.22 },
        colors,
        shapes,
        scalar: 1.15,
        disableForReducedMotion: true,
      });
    }, 340);

    burstTimersRef.current.push(t1, t2);
  }, [shouldReduceMotion]);

  const handleRevealAll = useCallback(() => {
    if (isRevealed) return;
    setIsRevealed(true);

    // Only shower petals when the scratch medallion is actually visible in the viewport
    const node = sectionRef.current;
    const isVisibleInViewport =
      typeof window === 'undefined' ||
      !node ||
      (() => {
        const rect = node.getBoundingClientRect();
        return rect.bottom > 0 && rect.top < window.innerHeight;
      })();

    if (isVisibleInViewport) {
      triggerRestrainedCelebration();
    }
    onRevealed?.();

    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  }, [isRevealed, onRevealed, triggerRestrainedCelebration]);

  // Paint a matte antique-gold metallic scratch foil inside the circular canvas
  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const cx = width / 2;
    const cy = height / 2;
    const r = width / 2;

    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';

    // Circular clip path matching inner medallion opening
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();

    // Brushed champagne & antique-gold metallic foil gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#FBF1D6');
    gradient.addColorStop(0.28, '#EAD08E');
    gradient.addColorStop(0.6, '#CFA554');
    gradient.addColorStop(0.86, '#B58A3B');
    gradient.addColorStop(1, '#98702A');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Subtle specular metallic sheen band across the scratch foil
    const sheen = ctx.createRadialGradient(cx * 0.75, cy * 0.65, 8, cx, cy, r * 0.95);
    sheen.addColorStop(0, 'rgba(255, 251, 240, 0.42)');
    sheen.addColorStop(0.55, 'rgba(255, 249, 232, 0.08)');
    sheen.addColorStop(1, 'rgba(84, 59, 48, 0.08)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);

    // Subtle embossed concentric borders making scratch zone tactile & clear
    ctx.strokeStyle = 'rgba(120, 27, 50, 0.24)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 10, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(84, 59, 48, 0.28)';
    ctx.lineWidth = 0.9;
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.arc(cx, cy, r - 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.restore();
  }, []);

  useEffect(() => {
    initCanvas();
  }, [initCanvas]);

  // Track when scratch medallion is visible so the auto-reveal countdown only starts once seen
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Automatically reveal the wedding date after 12s once the curtain has opened & card is visible
  useEffect(() => {
    if (!isReady || !isInView || isRevealed || isScratching || autoRevealDelayMs <= 0) {
      return;
    }
    const timer = setTimeout(() => {
      handleRevealAll();
    }, autoRevealDelayMs);

    return () => clearTimeout(timer);
  }, [isReady, isInView, isRevealed, isScratching, autoRevealDelayMs, handleRevealAll]);

  // Reveal automatically once ~48% of the inner foil circle has been scratched
  const checkScratchPercentage = () => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    try {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;
      let transparentPixels = 0;
      let totalCirclePixels = 0;
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const r = canvas.width / 2;

      for (let y = 0; y < canvas.height; y += 4) {
        for (let x = 0; x < canvas.width; x += 4) {
          const dist = Math.hypot(x - cx, y - cy);
          if (dist <= r - 4) {
            totalCirclePixels++;
            const idx = (y * canvas.width + x) * 4;
            if (pixels[idx + 3] < 128) {
              transparentPixels++;
            }
          }
        }
      }

      if (totalCirclePixels > 0) {
        const percentage = (transparentPixels / totalCirclePixels) * 100;
        if (percentage >= 48) {
          handleRevealAll();
        }
      }
    } catch {
      // Fallback
    }
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    checkScratchPercentage();
  };

  const handleCanvasKeyDown = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleRevealAll();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    setIsScratching(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isScratching) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    setIsScratching(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Wedding Date Reveal"
      className={cn(
        'relative flex flex-col items-center justify-center text-center w-full max-w-[330px] min-[390px]:max-w-[365px] sm:max-w-[430px] mx-auto px-5 pt-5 pb-7 sm:px-8 sm:pt-6 sm:pb-8 rounded-2xl bg-[#FFFDF8]/92 border border-[#B58A3B]/35 shadow-[0_8px_24px_rgba(84,59,48,0.06)] overflow-hidden select-none',
        className
      )}
    >
      {/* Warm Ivory Handmade Paper Texture + Faint Architectural Palace Arch Backdrop */}
      <RoyalPaperTexture opacity={0.14} />
      <PalaceArchCardBackdrop />

      {/* Centered Editorial Content Stack */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center w-full">
        {/* 1. Delicate Gold Lotus SVG Ornament */}
        <GoldLotusOrnament className="w-7 h-4.5 sm:w-8 sm:h-5 text-[#B58A3B] mb-2" />

        {/* 2. Small Heading: A SPECIAL MOMENT (Lato, Antique Gold) */}
        <span className="font-lato text-[10px] sm:text-[11px] uppercase tracking-[0.28em] font-bold text-[#B58A3B]">
          {smallHeading}
        </span>

        {/* 3. Main Heading: A Date to Remember (Cormorant Garamond, Deep Burgundy #781B32) */}
        <h2 className="font-cormorant text-[26px] min-[390px]:text-[29px] sm:text-[34px] font-semibold text-[#781B32] tracking-wide leading-tight mt-1.5">
          {mainHeading}
        </h2>

        {/* Restrained Antique-Gold Hairline Divider */}
        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-2.5 w-32 sm:w-40 my-3.5 sm:my-4"
        >
          <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#B58A3B]/75" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#B58A3B]/80" />
          <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#B58A3B]/75" />
        </div>

        {/* 4. Central Circular Golden Mandala Medallion (Slightly reduced for generous breathing room) */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={
            {
              '--mandala-inner-size': '60.8%',
              '--mandala-inner-inset': '19.6%',
            } as React.CSSProperties
          }
          className={cn(
            'group/medallion relative w-full max-w-[235px] min-[390px]:max-w-[258px] sm:max-w-[294px] md:max-w-[316px] aspect-square mx-auto transition-transform duration-300',
            'filter drop-shadow-[0_6px_18px_rgba(120,27,50,0.09)]'
          )}
        >
          {/* Unified Shared Inner Circular Stage (Revealed, Canvas, and Unrevealed Share Exact Center & Geometry) */}
          <div
            style={{
              top: 'var(--mandala-inner-inset, 19.6%)',
              left: 'var(--mandala-inner-inset, 19.6%)',
              width: 'var(--mandala-inner-size, 60.8%)',
              height: 'var(--mandala-inner-size, 60.8%)',
            }}
            className="absolute rounded-full overflow-hidden z-10 border border-[#B58A3B]/45"
          >
            {/* Layer 1: Underlying Revealed Wedding Date (Z-0) */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-[#FFFDF9] via-[#FDF7ED] to-[#F7ECDA] flex flex-col items-center justify-center text-center z-0 select-none p-2">
              <div className="w-full max-w-[82%] flex flex-col items-center justify-center text-center">
                {/* Supporting Label: OUR WEDDING DATE */}
                <span className="font-lato text-[clamp(7px,1.7vw,8.5px)] uppercase tracking-[0.2em] font-bold text-[#B58A3B] mb-1">
                  {supportingLabel}
                </span>

                {/* Two-Line Centered Wedding Date in Deep Burgundy (#781B32) */}
                <div className="flex flex-col items-center justify-center leading-none my-0.5 sm:my-1">
                  <span className="text-[clamp(15px,3.8vw,21px)] font-cormorant font-bold text-[#781B32] tracking-normal whitespace-nowrap">
                    {dateLine1}
                  </span>
                  <span className="text-[clamp(15px,3.8vw,21px)] font-cormorant font-bold text-[#781B32] tracking-[0.14em] mt-0.5 sm:mt-1">
                    {dateLine2}
                  </span>
                </div>

                {/* Thin Antique Gold Ornament Divider */}
                <div className="flex items-center justify-center gap-1.5 my-1 sm:my-1.5 opacity-85">
                  <span className="w-5 sm:w-7 h-px bg-[#B58A3B]/80" />
                  <span className="w-1 h-1 rotate-45 bg-[#B58A3B]" />
                  <span className="w-5 sm:w-7 h-px bg-[#B58A3B]/80" />
                </div>

                {/* Secondary Supporting Line in Dark Walnut (#543B30) */}
                <p className="text-[clamp(8.5px,2vw,10.5px)] font-lato text-[#543B30] font-normal leading-tight max-w-[95%]">
                  &ldquo;{supportingText}&rdquo;
                </p>
              </div>
            </div>

            {/* Layer 2: Scratchable Champagne-Gold Foil Canvas (Z-10) */}
            <canvas
              ref={canvasRef}
              width={320}
              height={320}
              tabIndex={isRevealed ? -1 : 0}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={handleCanvasKeyDown}
              className={cn(
                'absolute inset-0 w-full h-full cursor-crosshair touch-none z-10 transition-opacity duration-700 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#781B32]',
                isRevealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
              )}
              aria-label="Interactive scratch card. Drag pointer across or press Enter to reveal wedding date."
            />

            {/* Subtle Gold Shimmer Sweep on Hover or Active Touch (Restrained, Not Continuous) */}
            {!isRevealed && !shouldReduceMotion && (
              <div
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute inset-0 rounded-full z-12 overflow-hidden transition-opacity duration-300',
                  isHovered || isScratching ? 'opacity-100' : 'opacity-0'
                )}
              >
                <div
                  className={cn(
                    'absolute -inset-y-6 w-1/2 bg-gradient-to-r from-transparent via-[#FFFDF8]/50 to-transparent -skew-x-12 transition-transform duration-700 ease-out',
                    isHovered || isScratching ? 'translate-x-[240%]' : '-translate-x-[140%]'
                  )}
                />
              </div>
            )}

            {/* Layer 3: Unrevealed Instruction Overlay (Z-15, Above the Foil) */}
            <div
              className={cn(
                'absolute inset-0 w-full h-full flex flex-col items-center justify-center text-center z-15 pointer-events-none transition-opacity duration-700 select-none p-2',
                isRevealed ? 'opacity-0' : 'opacity-100'
              )}
            >
              <div className="w-full max-w-[78%] flex flex-col items-center justify-center text-center">
                {/* Delicate Lotus Crest Inside Foil */}
                <GoldLotusOrnament className="w-5 h-3.5 sm:w-6 sm:h-4 text-[#781B32]/85 mb-1.5" />

                {/* Instruction: Scratch to reveal */}
                <span className="font-cormorant italic text-[clamp(12px,3vw,16px)] font-semibold text-[#781B32] leading-snug whitespace-nowrap">
                  {resolvedInstruction}
                </span>

                {/* Supporting Label: OUR WEDDING DATE */}
                <span className="font-lato text-[clamp(7px,1.6vw,8.5px)] uppercase tracking-[0.2em] font-bold text-[#543B30] mt-1.5">
                  {supportingLabel}
                </span>

                {/* Thin Antique-Gold & Walnut Divider */}
                <div className="flex items-center justify-center gap-1.5 mt-2 opacity-80">
                  <span className="w-5 sm:w-7 h-px bg-[#781B32]/45" />
                  <span className="w-1 h-1 rotate-45 bg-[#781B32]/65" />
                  <span className="w-5 sm:w-7 h-px bg-[#781B32]/45" />
                </div>
              </div>
            </div>
          </div>

          {/* Layer 4: Permanent Intricate Ornamental Gold Mandala Frame (Z-20, Never Scratched) */}
          <img
            src={assetUrl('/themes/palace-garden/royal-mandala-frame.png')}
            alt="Royal Ornamental Gold Mandala Frame"
            className="absolute inset-0 w-full h-full object-contain pointer-events-none z-20 select-none"
          />
        </div>
      </div>
    </section>
  );
}
