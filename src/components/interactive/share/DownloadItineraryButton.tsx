'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { Download, Loader2, Check, ExternalLink } from 'lucide-react';
import type { PublicWeddingSnapshot } from '@/modules/publishing/domain/public-snapshot.schema';
import { cn } from '@/lib/utils';

interface DownloadItineraryButtonProps {
  content: PublicWeddingSnapshot;
  variant?: 'gold-on-burgundy' | 'burgundy-on-ivory';
  label?: string;
  className?: string;
}

export function DownloadItineraryButton({
  content,
  variant = 'gold-on-burgundy',
  label = 'Download Event Itinerary (PDF)',
  className,
}: DownloadItineraryButtonProps) {
  const [status, setStatus] = useState<'idle' | 'generating' | 'done' | 'error'>('idle');
  const [readyPdf, setReadyPdf] = useState<{ url: string; filename: string } | null>(null);

  // Silently warm jsPDF + monogram/parchment images after mount so mobile clicks execute instantly within gesture
  useEffect(() => {
    const timer = window.setTimeout(() => {
      import('@/lib/pdf/generate-itinerary-pdf')
        .then((m) => m.warmPdfResources())
        .catch(() => {});
    }, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  const handleWarmUp = useCallback(() => {
    import('@/lib/pdf/generate-itinerary-pdf')
      .then((m) => m.warmPdfResources())
      .catch(() => {});
  }, []);

  const handleDownload = useCallback(async () => {
    if (status === 'generating') return;
    setStatus('generating');
    try {
      const { generateWeddingItineraryPdf } = await import('@/lib/pdf/generate-itinerary-pdf');
      const result = await generateWeddingItineraryPdf(content);
      setReadyPdf({ url: result.blobUrl, filename: result.filename });
      setStatus('done');
      window.setTimeout(() => {
        setStatus((prev) => (prev === 'done' ? 'idle' : prev));
      }, 3000);
      window.setTimeout(() => {
        setReadyPdf((prev) => (prev?.url === result.blobUrl ? null : prev));
      }, 55_000);
    } catch (error) {
      console.error('[DownloadItineraryButton] Failed to generate wedding itinerary PDF:', error);
      setStatus('error');
      window.setTimeout(() => {
        setStatus((prev) => (prev === 'error' ? 'idle' : prev));
      }, 3000);
    }
  }, [content, status]);

  const isOnBurgundy = variant === 'gold-on-burgundy';

  return (
    <div
      className={cn(
        'inline-flex flex-col items-center',
        className?.includes('w-full') && 'w-full'
      )}
    >
      <button
        type="button"
        onClick={handleDownload}
        onPointerEnter={handleWarmUp}
        onTouchStart={handleWarmUp}
        disabled={status === 'generating'}
        aria-busy={status === 'generating'}
        className={cn(
          'group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 min-h-[44px] font-montserrat text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.18em] font-semibold transition-all duration-200 active:scale-[0.98] cursor-pointer disabled:opacity-75 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A052] focus-visible:ring-offset-2',
          isOnBurgundy
            ? 'bg-gradient-to-b from-[#FFF6E9] to-[#F3E2C5] text-[#54172C] border border-[#C5A052] shadow-[0_10px_28px_rgba(18,3,9,0.34)] hover:brightness-105 hover:shadow-[0_14px_34px_rgba(197,160,82,0.3)] focus-visible:ring-offset-[#54172C]'
            : 'bg-gradient-to-b from-[#721F37] to-[#54172C] text-[#FFF6E9] border border-[#C5A052]/85 shadow-[0_8px_22px_rgba(84,23,44,0.24)] hover:brightness-110 focus-visible:ring-offset-[#FFF6E9]',
          className
        )}
      >
        {status === 'generating' ? (
          <Loader2
            className={cn('w-4 h-4 animate-spin', isOnBurgundy ? 'text-[#721F37]' : 'text-[#E8D4A4]')}
            aria-hidden="true"
          />
        ) : status === 'done' ? (
          <Check
            className={cn('w-4 h-4', isOnBurgundy ? 'text-[#125144]' : 'text-[#E8D4A4]')}
            aria-hidden="true"
          />
        ) : (
          <Download
            className={cn(
              'w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5',
              isOnBurgundy ? 'text-[#9E7831]' : 'text-[#E8D4A4]'
            )}
            aria-hidden="true"
          />
        )}
        <span>
          {status === 'generating'
            ? 'Crafting Royal PDF...'
            : status === 'done'
              ? 'Itinerary Ready'
              : status === 'error'
                ? 'Please Try Again'
                : label}
        </span>
      </button>

      {/* Synchronous direct link fallback for strict mobile in-app browsers (WhatsApp / Instagram / iOS Safari) */}
      {readyPdf && (
        <a
          href={readyPdf.url}
          target="_blank"
          download={readyPdf.filename}
          rel="noopener noreferrer"
          className={cn(
            'mt-2.5 inline-flex items-center gap-1.5 font-montserrat text-[10.5px] uppercase tracking-[0.14em] font-semibold underline underline-offset-4 transition-opacity',
            isOnBurgundy
              ? 'text-[#E8D4A4] hover:text-[#FFF6E9]'
              : 'text-[#721F37] hover:text-[#54172C]'
          )}
        >
          <span>Tap here to open / save PDF</span>
          <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
