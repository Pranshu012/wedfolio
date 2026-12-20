'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  animate,
  useIsPresent,
  useMotionValue,
  useTransform,
  useReducedMotion,
  type PanInfo,
  type Variants,
} from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowRight, X, Expand } from 'lucide-react';
import type { PublicGalleryItem } from '@/modules/publishing/domain/public-snapshot.schema';
import { InstagramGlyph } from '@/components/interactive/share/InstagramGlyph';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/social';
import { assetUrl } from '@/lib/utils';
import { MOTION_EASINGS, getHeadingVariants } from '@/lib/design-system/motion';
import { SectionDivider } from './SectionDivider';
import { PalaceEdgeArches, RoyalPaperTexture } from './RoyalArchMotifs';

interface PalacePhotoDeckProps {
  items: PublicGalleryItem[];
  title?: string;
  subtitle?: string;
  coupleNames?: string;
}

const STACK_OFFSETS = [
  { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, zIndex: 40 },
  { x: 12, y: 8, rotate: 2.8, scale: 0.955, opacity: 0.94, zIndex: 30 },
  { x: -10, y: 15, rotate: -2.4, scale: 0.91, opacity: 0.85, zIndex: 20 },
  { x: 8, y: 21, rotate: 1.6, scale: 0.865, opacity: 0.72, zIndex: 10 },
] as const;

const cardExitVariants: Variants = {
  exit: (custom: { dir: number; reduce: boolean }) => {
    if (custom.reduce) {
      return { opacity: 0, transition: { duration: 0.18 } };
    }
    // Forward swipe: only the front card leaves -> glide cleanly off to the left above the deck
    if (custom.dir >= 0) {
      return {
        x: -360,
        y: -6,
        rotate: -10,
        opacity: 0,
        scale: 0.95,
        zIndex: 50,
        transition: { duration: 0.34, ease: MOTION_EASINGS.ceremonial },
      };
    }
    // Backward navigation: the 4th buried card exits quietly in place at the bottom of the stack
    return {
      opacity: 0,
      scale: 0.84,
      zIndex: 5,
      transition: { duration: 0.2, ease: MOTION_EASINGS.easeOut },
    };
  },
};

function resolveGallerySrc(src: string): string {
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) {
    return src;
  }
  return assetUrl(src);
}

interface DeckCardProps {
  item: PublicGalleryItem;
  cardIndex: number;
  total: number;
  coupleNames: string;
  stackDepth: number;
  swipeDirection: 1 | -1;
  shouldReduceMotion: boolean;
  onNavigate: (direction: 1 | -1) => void;
  onOpenLightbox: (index: number) => void;
}

function DeckCard({
  item,
  cardIndex,
  total,
  coupleNames,
  stackDepth,
  swipeDirection,
  shouldReduceMotion,
  onNavigate,
  onOpenLightbox,
}: DeckCardProps) {
  const isPresent = useIsPresent();
  const isFront = stackDepth === 0 && isPresent;
  const target = STACK_OFFSETS[Math.min(stackDepth, STACK_OFFSETS.length - 1)];

  // Drag lives strictly on the inner wrapper with dragMomentum disabled so release never fights exit/snap springs
  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-260, 0, 260], [-10, 0, 10]);
  const dragOpacity = useTransform(dragX, [-300, 0, 300], [0.82, 1, 0.82]);
  const wasDraggedRef = useRef(false);

  const resetDragPosition = useCallback(() => {
    animate(dragX, 0, { type: 'spring', stiffness: 420, damping: 32 });
  }, [dragX]);

  // Ensure a card pushed back into the stack never retains a stale drag offset
  useEffect(() => {
    if (isPresent && stackDepth > 0 && dragX.get() !== 0) {
      resetDragPosition();
    }
  }, [isPresent, stackDepth, dragX, resetDragPosition]);

  const handleDragStart = () => {
    wasDraggedRef.current = true;
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    // Natural right-to-left swipe (negative offset / velocity) advances to NEXT photo
    const swipedNext = info.offset.x < -36 || info.velocity.x < -160;
    const swipedPrev = info.offset.x > 36 || info.velocity.x > 160;

    if (swipedNext) {
      // Leave dragX at release offset; outer cardExitVariants glides smoothly offscreen
      onNavigate(1);
    } else if (swipedPrev) {
      resetDragPosition();
      onNavigate(-1);
    } else {
      resetDragPosition();
    }

    setTimeout(() => {
      wasDraggedRef.current = false;
    }, 90);
  };

  const handlePointerCancel = () => {
    resetDragPosition();
    wasDraggedRef.current = false;
  };

  const handleCardClick = () => {
    if (!isPresent) return;
    if (!isFront) {
      onNavigate(1);
      return;
    }
    if (wasDraggedRef.current) return;
    onOpenLightbox(cardIndex);
  };

  const initialProps = shouldReduceMotion
    ? { opacity: 0 }
    : stackDepth === 0 && swipeDirection < 0
      ? { x: -300, y: 0, rotate: -8, scale: 0.96, opacity: 0 }
      : {
          x: target.x,
          y: target.y + 8,
          scale: target.scale * 0.96,
          rotate: target.rotate,
          opacity: 0,
        };

  return (
    <motion.figure
      variants={cardExitVariants}
      initial={initialProps}
      animate={{
        x: target.x,
        y: target.y,
        scale: target.scale,
        rotate: shouldReduceMotion ? 0 : target.rotate,
        opacity: target.opacity,
      }}
      exit="exit"
      transition={{
        type: 'spring',
        stiffness: 320,
        damping: 28,
        mass: 0.72,
      }}
      style={{
        zIndex: isPresent ? target.zIndex : swipeDirection >= 0 ? 50 : 5,
        pointerEvents: isPresent ? 'auto' : 'none',
      }}
      className={`absolute inset-0 ${isFront ? 'will-change-transform' : ''}`}
    >
      <motion.div
        drag={isFront ? 'x' : false}
        dragMomentum={false}
        dragElastic={0.85}
        dragDirectionLock
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onPointerCancel={handlePointerCancel}
        whileDrag={{ cursor: 'grabbing', scale: 1.01 }}
        onClick={handleCardClick}
        style={{
          x: dragX,
          rotate: isFront && !shouldReduceMotion ? dragRotate : 0,
          opacity: isFront && !shouldReduceMotion ? dragOpacity : 1,
          touchAction: isFront ? 'pan-y' : 'auto',
        }}
        className={`group relative w-full h-full flex flex-col rounded-2xl border bg-[#FFFDF9] p-2.5 sm:p-3 select-none ${
          isFront
            ? 'will-change-transform cursor-grab active:cursor-grabbing border-[#C5A052]/85 shadow-[0_18px_42px_rgba(84,23,44,0.16)]'
            : 'cursor-pointer border-[#C5A052]/60 shadow-[0_10px_24px_rgba(84,23,44,0.09)]'
        }`}
      >
        {/* Subtle Inner Heirloom Rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#E8D4A4]/75 z-10"
        />

        {/* Photograph Viewport */}
        <div className="relative flex-1 w-full overflow-hidden rounded-xl bg-[#EDE0CE]/60 border border-[#E8D4A4]/60">
          <img
            src={resolveGallerySrc(item.url)}
            alt={item.caption || `${coupleNames} Photo ${cardIndex + 1}`}
            loading="eager"
            decoding="sync"
            draggable={false}
            className="w-full h-full object-cover object-top pointer-events-none"
          />

          {/* Subtle Veil on Buried Stack Cards */}
          {!isFront && (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#FFF6E9]/18 pointer-events-none"
            />
          )}

          {/* Top-Right Expand Hint on Front Card */}
          {isFront && (
            <span
              aria-hidden="true"
              className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#390C1C]/80 border border-[#C5A052]/70 text-[#FFF6E9] flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity"
            >
              <Expand className="w-3.5 h-3.5" />
            </span>
          )}
        </div>

        {/* Archival Bottom Caption & Counter Strip */}
        <figcaption className="relative z-10 pt-2.5 pb-0.5 px-1.5 flex items-center justify-between gap-2 text-left">
          <span className="font-cormorant italic text-sm sm:text-base text-[#54172C] font-medium truncate">
            {item.caption || 'Cherished Memory'}
          </span>
          <span className="font-cinzel text-[10px] tracking-[0.2em] text-[#A17C43] uppercase font-semibold flex-shrink-0">
            {String(cardIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </figcaption>
      </motion.div>
    </motion.figure>
  );
}

export function PalacePhotoDeck({
  items,
  title = 'Captured Moments',
  subtitle = 'Swipe left through our cherished memories.',
  coupleNames = 'Shreya & Pranshu',
}: PalacePhotoDeckProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const preloadedRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState<1 | -1>(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxDirection, setLightboxDirection] = useState<1 | -1>(1);
  const shouldReduceMotion = useReducedMotion();

  const total = items.length;

  // Preload & decode gallery photos once the guest scrolls near this section so initial load stays fast
  useEffect(() => {
    if (typeof window === 'undefined' || !items?.length || preloadedRef.current) return;

    const triggerPreload = () => {
      if (preloadedRef.current) return;
      preloadedRef.current = true;
      items.forEach((item) => {
        const img = new window.Image();
        img.src = resolveGallerySrc(item.url);
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {});
        }
      });
    };

    const el = sectionRef.current;
    if (!el || typeof window.IntersectionObserver !== 'function') {
      triggerPreload();
      return;
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          triggerPreload();
          observer.disconnect();
        }
      },
      { rootMargin: '800px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [items]);

  // Prevent background page scrolling while full-screen photo viewer is open on mobile
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex]);

  const advanceDeck = useCallback(
    (direction: 1 | -1 = 1) => {
      if (total <= 1) return;
      setSwipeDirection(direction);
      setActiveIndex((prev) =>
        direction >= 0 ? (prev + 1) % total : (prev - 1 + total) % total
      );
    },
    [total]
  );

  const handleLightboxNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxDirection(1);
    setLightboxIndex((lightboxIndex + 1) % total);
  }, [lightboxIndex, total]);

  const handleLightboxPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxDirection(-1);
    setLightboxIndex((lightboxIndex - 1 + total) % total);
  }, [lightboxIndex, total]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleLightboxNext();
      if (e.key === 'ArrowLeft') handleLightboxPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, handleLightboxNext, handleLightboxPrev]);

  if (!items || total === 0) return null;

  // Render up to 4 cards visually layered back-to-front
  const visibleCount = Math.min(4, total);
  const visibleCards = Array.from({ length: visibleCount }, (_, i) => {
    const depth = visibleCount - 1 - i; // 3, 2, 1, 0
    const idx = (activeIndex + depth) % total;
    return { item: items[idx], idx, depth };
  });

  return (
    <section ref={sectionRef} className="relative bg-[#FFF6E9] py-20 sm:py-24 px-4 md:px-8 overflow-x-clip">
      <RoyalPaperTexture opacity={0.14} />
      <PalaceEdgeArches strokeColor="#C5A052" opacity={0.16} />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-10 sm:mb-14"
          variants={getHeadingVariants(!!shouldReduceMotion)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="font-cinzel text-[11px] uppercase tracking-[0.3em] text-[#A17C43] font-semibold">
            Photographs
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-cormorant text-[#54172C] font-semibold mt-1.5">
            {title}
          </h2>
          <SectionDivider />
          <p className="text-base sm:text-lg font-cormorant italic text-[#49352E] max-w-lg mx-auto">
            {subtitle}
          </p>
        </motion.div>

        {/* Stacked Photo Card Deck */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: MOTION_EASINGS.ceremonial }}
          className="flex flex-col items-center"
        >
          <div
            className="relative w-[min(80vw,310px)] sm:w-[350px] md:w-[380px] aspect-[4/5] my-2"
            role="region"
            aria-label="Couple Photo Deck — swipe right to left for next photo"
          >
            <AnimatePresence custom={{ dir: swipeDirection, reduce: !!shouldReduceMotion }}>
              {visibleCards.map(({ item, idx, depth }) => (
                <DeckCard
                  key={`${item.url}-${idx}`}
                  item={item}
                  cardIndex={idx}
                  total={total}
                  coupleNames={coupleNames}
                  stackDepth={depth}
                  swipeDirection={swipeDirection}
                  shouldReduceMotion={!!shouldReduceMotion}
                  onNavigate={advanceDeck}
                  onOpenLightbox={setLightboxIndex}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* Interactive Deck Controls (Previous on Left + Next Photo on Right) */}
          <div className="mt-8 flex items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => advanceDeck(-1)}
              aria-label="Previous photo"
              title="Previous photo"
              className="w-10 h-10 rounded-full border border-[#C5A052]/70 bg-[#FFFDF9] text-[#721F37] hover:border-[#721F37] hover:bg-[#FFF6E9] flex items-center justify-center transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => advanceDeck(1)}
              aria-label="Next photo"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#721F37] to-[#54172C] hover:brightness-110 active:scale-[0.97] text-[#FFF6E9] border border-[#C5A052]/80 shadow-[0_8px_22px_rgba(84,23,44,0.24)] font-montserrat text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-semibold transition-all cursor-pointer"
            >
              <span>Next Photo</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#E8D4A4]" />
            </button>
          </div>

          {/* Progress Dots */}
          <div className="mt-4 flex items-center justify-center gap-2" aria-label="Photo indicator">
            {items.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={`${item.url}-dot-${idx}`}
                  type="button"
                  onClick={() => {
                    setSwipeDirection(idx >= activeIndex ? 1 : -1);
                    setActiveIndex(idx);
                  }}
                  aria-label={`View photo ${idx + 1} of ${total}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? 'w-6 bg-[#721F37]'
                      : 'w-1.5 bg-[#C5A052]/50 hover:bg-[#C5A052]'
                  }`}
                />
              );
            })}
          </div>

          {/* Curated Instagram Journey Link */}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow us on Instagram ${INSTAGRAM_HANDLE}`}
            className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFDF8]/90 hover:bg-[#FFF6E9] border border-[#C5A052]/65 hover:border-[#C5A052] text-[#721F37] font-montserrat text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] font-semibold shadow-xs transition-all duration-200"
          >
            <InstagramGlyph className="w-3.5 h-3.5 text-[#B58A3B]" />
            <span>Follow Our Journey &bull; {INSTAGRAM_HANDLE}</span>
          </a>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full screen photo viewer"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-between bg-[#1C040C]/95 backdrop-blur-md px-3 py-4 sm:p-6 overflow-hidden"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Top Header Bar: Counter + Close Button (always above image layer) */}
          <div
            className="relative z-30 w-full max-w-4xl flex items-center justify-between gap-3 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-cinzel text-xs tracking-[0.22em] text-[#E8D4A4] uppercase font-semibold px-3 py-1.5 rounded-full bg-[#54172C]/80 border border-[#C5A052]/50">
              {String(lightboxIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="p-2.5 rounded-full bg-[#54172C] border border-[#C5A052] text-[#FFF6E9] hover:scale-110 active:scale-95 transition-transform cursor-pointer shadow-lg"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Center Swipeable Image Stage */}
          <div className="relative flex-1 w-full max-w-5xl min-h-0 flex items-center justify-center my-2 sm:my-4">
            {/* Desktop / Tablet Side Arrows (explicit z-30 so image container never overlaps them) */}
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLightboxPrev();
                  }}
                  className="hidden sm:flex absolute left-2 md:left-4 z-30 p-2.5 md:p-3 rounded-full bg-[#54172C]/95 border border-[#C5A052] text-[#FFF6E9] hover:scale-110 active:scale-95 transition-transform cursor-pointer shadow-lg"
                  aria-label="Previous Photo"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLightboxNext();
                  }}
                  className="hidden sm:flex absolute right-2 md:right-4 z-30 p-2.5 md:p-3 rounded-full bg-[#54172C]/95 border border-[#C5A052] text-[#FFF6E9] hover:scale-110 active:scale-95 transition-transform cursor-pointer shadow-lg"
                  aria-label="Next Photo"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <motion.div
              key={lightboxIndex}
              drag={total > 1 ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.55}
              dragMomentum={false}
              dragDirectionLock
              onDragEnd={(_, info) => {
                if (info.offset.x < -36 || info.velocity.x < -160) {
                  handleLightboxNext();
                } else if (info.offset.x > 36 || info.velocity.x > 160) {
                  handleLightboxPrev();
                }
              }}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0.25, x: lightboxDirection >= 0 ? 52 : -52, scale: 0.98 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.24, ease: MOTION_EASINGS.ceremonial }}
              style={{ touchAction: 'none' }}
              className="relative z-10 max-w-full max-h-full flex items-center justify-center px-1 sm:px-16 cursor-grab active:cursor-grabbing select-none"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={resolveGallerySrc(items[lightboxIndex].url)}
                alt={items[lightboxIndex].caption || 'Royal Wedding Photo'}
                draggable={false}
                className="max-w-full max-h-[64vh] sm:max-h-[72vh] w-auto object-contain rounded-lg border border-[#C5A052]/70 shadow-2xl pointer-events-none"
              />
            </motion.div>
          </div>

          {/* Bottom Caption & Dedicated Mobile Prev/Next Navigation Bar */}
          <div
            className="relative z-30 w-full max-w-lg flex flex-col items-center gap-3 shrink-0 pb-[env(safe-area-inset-bottom)]"
            onClick={(e) => e.stopPropagation()}
          >
            {items[lightboxIndex].caption && (
              <p className="text-[#E8D4A4] font-cormorant text-base sm:text-lg italic text-center px-2">
                {items[lightboxIndex].caption}
              </p>
            )}

            {total > 1 && (
              <div className="flex sm:hidden items-center justify-center gap-5 w-full">
                <button
                  type="button"
                  onClick={handleLightboxPrev}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#54172C] border border-[#C5A052] text-[#FFF6E9] active:scale-95 transition-transform font-montserrat text-[11px] uppercase tracking-[0.15em] font-medium cursor-pointer shadow-md"
                  aria-label="Previous Photo"
                >
                  <ChevronLeft className="w-4 h-4 text-[#E8D4A4]" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={handleLightboxNext}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#54172C] border border-[#C5A052] text-[#FFF6E9] active:scale-95 transition-transform font-montserrat text-[11px] uppercase tracking-[0.15em] font-medium cursor-pointer shadow-md"
                  aria-label="Next Photo"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4 text-[#E8D4A4]" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
