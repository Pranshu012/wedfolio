'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { useReducedMotion } from 'motion/react';
import { Eye, Sparkles } from 'lucide-react';
import { assetUrl, cn } from '@/lib/utils';

export interface PalaceMandalaScratchRevealProps {
  dateLine1?: string;
  dateLine2?: string;
  supportingText?: string;
  foilTagline?: string;
  foilInstructionLine1?: string;
  foilInstructionLine2?: string;
  onRevealed?: () => void;
  className?: string;
}

export function PalaceMandalaScratchReveal({
  dateLine1 = '31 January',
  dateLine2 = '2027',
  supportingText = 'The day we begin forever.',
  foilTagline = 'A LITTLE SURPRISE AWAITS',
  foilInstructionLine1 = 'Scratch to reveal',
  foilInstructionLine2 = 'our wedding date',
  onRevealed,
  className,
}: PalaceMandalaScratchRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);
  const [hasScratched, setHasScratched] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Subtle restrained festive sparkles (Marigold, Coral, Raspberry, Warm Ivory)
  const triggerRestrainedCelebration = useCallback(() => {
    if (shouldReduceMotion) return;
    confetti({
      particleCount: 20,
      spread: 42,
      startVelocity: 15,
      ticks: 60,
      gravity: 0.95,
      origin: { y: 0.52 },
      colors: ['#E8AC36', '#EF654A', '#C83252', '#FFF4E8'],
      shapes: ['circle'],
      scalar: 0.8,
    });
  }, [shouldReduceMotion]);

  const handleRevealAll = useCallback(() => {
    if (isRevealed) return;
    setIsRevealed(true);
    triggerRestrainedCelebration();
    onRevealed?.();

    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  }, [isRevealed, onRevealed, triggerRestrainedCelebration]);

  // Paint the champagne gold metallic scratch foil inside the circular canvas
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

    // Circular clip path for the canvas interior
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();

    // Warm marigold-champagne metallic foil gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#FFF8E7');
    gradient.addColorStop(0.28, '#FCE8BC');
    gradient.addColorStop(0.58, '#F2CF82');
    gradient.addColorStop(0.85, '#E8AC36');
    gradient.addColorStop(1, '#D89B26');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Subtle embossed watermark concentric rings
    ctx.strokeStyle = 'rgba(200, 50, 82, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 12, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(232, 172, 54, 0.45)';
    ctx.lineWidth = 0.8;
    ctx.setLineDash([3, 5]);
    ctx.beginPath();
    ctx.arc(cx, cy, r - 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.restore();
  }, []);

  useEffect(() => {
    initCanvas();
  }, [initCanvas]);

  // Check scratch percentage: reveal after approximately 50% is removed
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

    setHasScratched(true);
    checkScratchPercentage();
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
    <div
      className={cn(
        'relative flex flex-col items-center justify-center my-4 sm:my-6 px-4 w-full max-w-[295px] min-[390px]:max-w-[335px] sm:max-w-[380px] md:max-w-[420px] mx-auto select-none',
        className
      )}
    >
      {/* Outer Medallion Container (Maintains strict aspect-square symmetry and shared CSS geometry variables) */}
      <div
        style={
          {
            '--mandala-inner-size': '60.8%',
            '--mandala-inner-inset': '19.6%',
          } as React.CSSProperties
        }
        className="relative w-full aspect-square filter drop-shadow-[0_12px_32px_rgba(232,172,54,0.2)]"
      >
        {/* Unified Shared Inner Circular Stage (Revealed, Canvas, and Unrevealed Share Exact Center & Geometry) */}
        <div
          style={{
            top: 'var(--mandala-inner-inset, 19.6%)',
            left: 'var(--mandala-inner-inset, 19.6%)',
            width: 'var(--mandala-inner-size, 60.8%)',
            height: 'var(--mandala-inner-size, 60.8%)',
          }}
          className="absolute rounded-full overflow-hidden z-10"
        >
          {/* Layer 1: Underlying Revealed Wedding Date (Z-0) */}
          <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-[#FFFBF5] via-[#FFF4E8] to-[#FFF4E8] flex flex-col items-center justify-center text-center z-0 select-none shadow-inner p-1">
            <div className="w-full max-w-[74%] flex flex-col items-center justify-center text-center">
              {/* Header: "OUR WEDDING DAY" */}
              <div className="flex items-center justify-center gap-1 text-[#C83252] mb-1">
                <Sparkles className="w-2.5 h-2.5 text-[#EF654A] flex-shrink-0" />
                <span className="text-[clamp(8px,1.8vw,9.5px)] font-serif uppercase tracking-[0.16em] font-semibold">
                  OUR WEDDING DAY
                </span>
                <Sparkles className="w-2.5 h-2.5 text-[#EF654A] flex-shrink-0" />
              </div>

              {/* Two-Line Wedding Date: "31 January" on line 1, "2027" on line 2 */}
              <div className="flex flex-col items-center justify-center leading-none my-0.5 sm:my-1">
                <span className="text-[clamp(16px,4vw,23px)] font-serif font-semibold text-[#302A2A] tracking-normal whitespace-nowrap">
                  {dateLine1}
                </span>
                <span className="text-[clamp(16px,4vw,23px)] font-serif font-semibold text-[#302A2A] tracking-widest mt-0.5 sm:mt-1">
                  {dateLine2}
                </span>
              </div>

              {/* Thin Marigold ornamental divider */}
              <div className="flex items-center justify-center gap-1.5 my-1 opacity-85">
                <div className="w-6 sm:w-8 h-px bg-[#E8AC36]" />
                <span className="text-[#EF654A] text-[8px]">✦</span>
                <div className="w-6 sm:w-8 h-px bg-[#E8AC36]" />
              </div>

              {/* Supporting Romantic Sentence in Deep Teal */}
              <p className="text-[clamp(9px,2.2vw,11.5px)] font-serif italic text-[#145E5B] font-normal leading-tight max-w-[92%] mt-0.5">
                &ldquo;{supportingText}&rdquo;
              </p>
            </div>
          </div>

          {/* Layer 2: Scratchable Foil Canvas (Z-10) */}
          <canvas
            ref={canvasRef}
            width={320}
            height={320}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={cn(
              'absolute inset-0 w-full h-full cursor-crosshair touch-none z-10 transition-opacity duration-700 rounded-full',
              isRevealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
            )}
            aria-label="Interactive scratch card. Drag pointer across or tap button below to reveal."
          />

          {/* Layer 3: Unrevealed Instruction Overlay (Z-15, Above the Foil) */}
          <div
            className={cn(
              'absolute inset-0 w-full h-full flex flex-col items-center justify-center text-center z-15 pointer-events-none transition-opacity duration-700 select-none p-1',
              isRevealed ? 'opacity-0' : 'opacity-100'
            )}
          >
            <div className="w-full max-w-[74%] flex flex-col items-center justify-center text-center">
              {/* Decorative Flower Above */}
              <span className="text-[clamp(11px,2.6vw,15px)] mb-0.5" aria-hidden="true">
                🌸
              </span>

              {/* Tagline: A LITTLE SURPRISE AWAITS */}
              <span className="text-[clamp(7.5px,1.8vw,9.5px)] font-serif font-semibold text-[#C83252] uppercase tracking-[0.14em] mb-1">
                {foilTagline}
              </span>

              {/* Instruction in two balanced lines */}
              <div className="text-[clamp(11px,2.7vw,14px)] font-serif italic font-normal text-[#302A2A] leading-tight my-0.5">
                <span className="block whitespace-nowrap">{foilInstructionLine1}</span>
                <span className="block whitespace-nowrap">{foilInstructionLine2}</span>
              </div>

              {/* Thin Marigold & Coral Divider Below Instruction */}
              <div className="flex items-center justify-center gap-1.5 mt-1 sm:mt-1.5 opacity-90">
                <div className="w-6 sm:w-8 h-px bg-[#C83252]/60" />
                <span className="text-[#EF654A] text-[8px]">✦</span>
                <div className="w-6 sm:w-8 h-px bg-[#C83252]/60" />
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

      {/* Layer 3: Accessible Tap to Reveal Primary Action Button (Vibrant Raspberry) */}
      {!isRevealed && (
        <button
          type="button"
          onClick={handleRevealAll}
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-serif font-semibold text-[#FFFBF5] bg-[#C83252] hover:bg-[#AE2744] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83252] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF4E8] px-4 py-2 rounded-full cursor-pointer transition-all active:scale-95 shadow-md"
          aria-label={hasScratched ? 'Reveal remaining wedding date' : 'Tap to reveal wedding date'}
        >
          <Eye className="w-3.5 h-3.5 text-[#FFFBF5]" />
          <span>{hasScratched ? 'Reveal Remaining Date' : 'Tap to Reveal Wedding Date'}</span>
        </button>
      )}
    </div>
  );
}
