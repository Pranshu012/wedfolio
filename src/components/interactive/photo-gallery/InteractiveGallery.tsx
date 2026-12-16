'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { MOTION_EASINGS, getHeadingVariants } from '@/lib/design-system/motion';
import type { PublicGalleryItem } from '@/modules/publishing/domain/public-snapshot.schema';
import { RoyalGalleryImage } from '@/components/shared/RoyalImage';
import {
  PalaceEdgeArches,
  RoyalPaperTexture,
} from '@/templates/palace-garden/v1/components/RoyalArchMotifs';

interface InteractiveGalleryProps {
  items: PublicGalleryItem[];
  title?: string;
  subtitle?: string;
  themeVariant?: 'royal' | 'palace';
}

export function InteractiveGallery({
  items,
  title = 'Moments of Love & Royalty',
  subtitle = 'A glimpse into our cherished memories and auspicious milestones',
  themeVariant = 'royal',
}: InteractiveGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const isPalace = themeVariant === 'palace';

  const handleNext = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % items.length);
  }, [selectedIndex, items.length]);

  const handlePrev = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + items.length) % items.length);
  }, [selectedIndex, items.length]);

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handleNext, handlePrev, handleClose]);

  if (!items || items.length === 0) return null;

  return (
    <section
      className={`relative overflow-hidden ${
        isPalace ? 'bg-[#FFF6E9] py-20 sm:py-24 px-4 md:px-8' : 'py-14 sm:py-20 px-4 md:px-8 max-w-7xl mx-auto'
      }`}
    >
      {isPalace && (
        <>
          <RoyalPaperTexture opacity={0.14} />
          <PalaceEdgeArches strokeColor="#C5A052" opacity={0.16} />
        </>
      )}

      <div className={isPalace ? 'relative z-10 max-w-6xl mx-auto' : undefined}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16"
          variants={getHeadingVariants(!!shouldReduceMotion)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span
            className={`text-[11px] uppercase tracking-[0.3em] font-semibold ${
              isPalace ? 'font-cinzel text-[#A17C43]' : 'font-serif text-[#D4AF37]'
            }`}
          >
            Photographs
          </span>
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-semibold mt-1.5 ${
              isPalace ? 'font-cormorant text-[#54172C]' : 'font-serif text-[#5B0E2D]'
            }`}
          >
            {title}
          </h2>
          <div className="flex items-center justify-center gap-3 my-3">
            <div
              className={`h-px w-16 ${
                isPalace ? 'bg-[#C5A052]/65' : 'bg-[#D4AF37]/50'
              }`}
            />
            <span className={`text-sm ${isPalace ? 'text-[#721F37]' : 'text-[#D4AF37]'}`}>
              ✦
            </span>
            <div
              className={`h-px w-16 ${
                isPalace ? 'bg-[#C5A052]/65' : 'bg-[#D4AF37]/50'
              }`}
            />
          </div>
          <p
            className={`text-base sm:text-lg italic max-w-lg mx-auto ${
              isPalace ? 'font-cormorant text-[#49352E]' : 'font-serif text-stone-600'
            }`}
          >
            {subtitle}
          </p>
        </motion.div>

        {/* Asymmetrical Editorial Masonry Grid for Palace vs Classic Grid for Royal */}
        {isPalace ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {items.map((item, idx) => {
              // Editorial asymmetrical spread: lead portrait anchors left column, right stacks pair + wide horizontal
              let spanClasses = 'md:col-span-4';
              let frameAspect = 'aspect-[4/5]';
              if (idx === 0) {
                spanClasses = 'sm:col-span-2 md:col-span-6 md:row-span-2';
                frameAspect = 'aspect-[4/5] md:aspect-auto md:flex-1 md:min-h-[420px]';
              } else if (idx === 1 || idx === 2) {
                spanClasses = 'md:col-span-3';
                frameAspect = 'aspect-[4/5] md:aspect-[4/5]';
              } else if (idx === 3) {
                spanClasses = 'sm:col-span-2 md:col-span-6';
                frameAspect = 'aspect-[16/10]';
              }

              return (
                <RoyalGalleryImage
                  key={idx}
                  src={item.url}
                  alt={item.caption || `Royal Wedding Photo ${idx + 1}`}
                  caption={item.caption}
                  index={idx}
                  themeVariant={themeVariant}
                  className={spanClasses}
                  frameClassName={frameAspect}
                  onClick={() => setSelectedIndex(idx)}
                />
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {items.map((item, idx) => (
              <RoyalGalleryImage
                key={idx}
                src={item.url}
                alt={item.caption || `Royal Wedding Photo ${idx + 1}`}
                caption={item.caption}
                index={idx}
                themeVariant={themeVariant}
                onClick={() => setSelectedIndex(idx)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C040C]/92 backdrop-blur-md p-4"
          onClick={handleClose}
        >
          {/* Close Button */}
          <button
            onClick={handleClose}
            className={`absolute top-5 right-5 p-2 rounded-full border text-[#FFF6E9] hover:scale-110 transition-transform focus:outline-none cursor-pointer ${
              isPalace ? 'bg-[#54172C] border-[#C5A052]' : 'bg-[#5B0E2D]/80 border-[#D4AF37]'
            }`}
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Controls */}
          {items.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className={`absolute left-3 md:left-8 p-2.5 md:p-3 rounded-full border text-[#FFF6E9] hover:scale-110 transition-transform focus:outline-none cursor-pointer ${
                  isPalace ? 'bg-[#54172C] border-[#C5A052]' : 'bg-[#5B0E2D]/80 border-[#D4AF37]'
                }`}
                aria-label="Previous Photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className={`absolute right-3 md:right-8 p-2.5 md:p-3 rounded-full border text-[#FFF6E9] hover:scale-110 transition-transform focus:outline-none cursor-pointer ${
                  isPalace ? 'bg-[#54172C] border-[#C5A052]' : 'bg-[#5B0E2D]/80 border-[#D4AF37]'
                }`}
                aria-label="Next Photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Active Image Card */}
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-w-4xl max-h-[85vh] flex flex-col items-center overflow-hidden rounded-xl border shadow-2xl p-2 ${
              isPalace ? 'border-[#C5A052] bg-[#54172C]' : 'border-[#D4AF37] bg-[#2B0514]'
            }`}
          >
            <img
              src={items[selectedIndex].url}
              alt={items[selectedIndex].caption || `Photo ${selectedIndex + 1}`}
              className="max-h-[70vh] w-auto object-contain rounded-lg"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            {items[selectedIndex].caption && (
              <p className="text-center font-cormorant text-[#FFF6E9] text-base md:text-lg italic mt-3 px-4 pb-1">
                {items[selectedIndex].caption}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
