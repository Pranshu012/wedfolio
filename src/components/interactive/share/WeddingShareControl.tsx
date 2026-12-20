'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Share2, X, Copy, Check, ExternalLink } from 'lucide-react';
import type { PublicWeddingSnapshot } from '@/modules/publishing/domain/public-snapshot.schema';
import { CoupleMonogram } from '@/components/shared/CoupleMonogram';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  buildWeddingSharePayload,
} from '@/lib/social';
import { DownloadItineraryButton } from './DownloadItineraryButton';
import { InstagramGlyph } from './InstagramGlyph';

interface WeddingShareModalProps {
  content: PublicWeddingSnapshot;
  isOpen: boolean;
  onClose: () => void;
}

function WhatsAppShareGlyph({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export function WeddingShareModal({ content, isOpen, onClose }: WeddingShareModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const liveUrl = isOpen && typeof window !== 'undefined' ? window.location.href : undefined;
  const canNativeShare =
    isOpen && typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const payload = buildWeddingSharePayload(content, liveUrl);

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(payload.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }, [payload.url]);

  const handleNativeShare = useCallback(async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: payload.title,
        text: payload.text,
        url: payload.url,
      });
    } catch {
      // User dismissed native share sheet cleanly
    }
  }, [canNativeShare, payload]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Share ${payload.coupleNames} Wedding Invitation`}
      onClick={onClose}
      className="fixed inset-0 z-[85] flex items-center justify-center bg-[#230711]/72 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl bg-[#FFF6E9] border border-[#C5A052]/80 shadow-[0_24px_60px_rgba(24,4,11,0.42)] p-6 sm:p-7 text-center overflow-hidden"
      >
        {/* Subtle Inner Pale-Gold Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#E8D4A4]/85"
        />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close share dialog"
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-[#FFFDF8] border border-[#C5A052]/65 text-[#721F37] hover:bg-[#54172C] hover:text-[#FFF6E9] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative z-10 flex flex-col items-center">
          <CoupleMonogram tone="burgundy" decorative className="w-12 h-12 mb-2.5" />

          <span className="font-cinzel text-[10px] uppercase tracking-[0.26em] font-semibold text-[#A17C43]">
            Share With Loved Ones
          </span>
          <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#721F37] mt-1">
            {payload.coupleNames}
          </h3>
          <p className="font-lora text-xs sm:text-sm text-[#49352E] mt-1 mb-5">
            Send this digital invitation or save the complete royal celebrations PDF.
          </p>

          {/* Primary Actions */}
          <div className="w-full flex flex-col gap-2.5">
            <a
              href={payload.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 min-h-[44px] bg-gradient-to-b from-[#721F37] to-[#54172C] hover:brightness-110 text-[#FFF6E9] border border-[#C5A052]/85 font-montserrat text-[11px] uppercase tracking-[0.16em] font-semibold shadow-sm transition-all"
            >
              <WhatsAppShareGlyph className="w-4 h-4 text-[#E8D4A4]" />
              <span>Share on WhatsApp</span>
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 min-h-[42px] bg-[#FFFDF8] hover:bg-[#F4E8D6] text-[#54172C] border border-[#C5A052]/80 font-montserrat text-[10.5px] uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#125144]" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#B58A3B]" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>

              {canNativeShare && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 min-h-[42px] bg-[#FFFDF8] hover:bg-[#F4E8D6] text-[#54172C] border border-[#C5A052]/80 font-montserrat text-[10.5px] uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#B58A3B]" />
                  <span>More</span>
                </button>
              )}
            </div>

            <DownloadItineraryButton
              content={content}
              variant="burgundy-on-ivory"
              className="w-full mt-1"
            />
          </div>

          {/* Instagram Profile Pill */}
          <div className="w-full border-t border-[#E8D4A4]/80 mt-5 pt-4 flex items-center justify-center">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#721F37] hover:text-[#54172C] font-montserrat text-[11px] font-semibold tracking-[0.06em] transition-colors"
            >
              <InstagramGlyph className="w-3.5 h-3.5 text-[#B58A3B]" />
              <span>{INSTAGRAM_HANDLE}</span>
              <ExternalLink className="w-3 h-3 text-[#A17C43]" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface FloatingShareButtonProps {
  onClick: () => void;
  coupleNames: string;
}

export function FloatingShareButton({ onClick, coupleNames }: FloatingShareButtonProps) {
  return (
    <aside
      aria-label="Share Wedding Invitation"
      className="fixed z-[55] select-none"
      style={{
        bottom: 'max(1rem, env(safe-area-inset-bottom, 1rem))',
        right: 'calc(max(1rem, env(safe-area-inset-right, 1rem)) + 3.15rem)',
      }}
    >
      <button
        type="button"
        onClick={onClick}
        aria-label={`Share ${coupleNames} wedding invitation`}
        title="Share invitation & download itinerary"
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FFF6E9]/95 border border-[#C5A052]/80 text-[#721F37] hover:bg-[#54172C] hover:text-[#FFF6E9] hover:border-[#C5A052] backdrop-blur-md shadow-[0_6px_18px_rgba(73,53,46,0.18)] flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A052] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF6E9]"
      >
        <Share2 className="w-4 h-4 sm:w-[18px] sm:h-[18px]" aria-hidden="true" />
      </button>
    </aside>
  );
}
