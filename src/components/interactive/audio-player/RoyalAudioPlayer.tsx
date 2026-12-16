'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { assetUrl, cn } from '@/lib/utils';

export interface RoyalAudioPlayerProps {
  audioUrl?: string;
  trackTitle?: string;
  variant?: 'royal' | 'palace';
  className?: string;
}

export function RoyalAudioPlayer({
  audioUrl,
  trackTitle = 'Mangal Rang',
  variant = 'royal',
  className,
}: RoyalAudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const userMutedRef = useRef(false);

  // Normalize audio URL using assetUrl to support GitHub Pages base path
  const normalizedAudioUrl =
    audioUrl && audioUrl.trim().length > 0 ? assetUrl(audioUrl) : null;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !normalizedAudioUrl) return;

    let isDisposed = false;

    const handleError = () => {
      setHasError(true);
      setIsPlaying(false);
    };

    const handleEnded = () => {
      setIsPlaying(false);
    };

    const handlePlaying = () => {
      setIsPlaying(true);
      setIsMuted(audio.muted);
      setHasError(false);
      cleanupUnlockListeners();
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const cleanupUnlockListeners = () => {
      window.removeEventListener('pointerdown', handleFirstGesture, true);
      window.removeEventListener('click', handleFirstGesture, true);
      window.removeEventListener('touchend', handleFirstGesture, true);
      window.removeEventListener('keydown', handleFirstGesture, true);
    };

    const attemptAutoPlay = () => {
      if (isDisposed || userMutedRef.current || !audio.paused) return;
      audio.muted = false;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            if (!isDisposed) {
              setIsPlaying(true);
              setIsMuted(false);
              setHasError(false);
              cleanupUnlockListeners();
            }
          })
          .catch(() => {
            // Browser blocked unmuted autoplay before interaction: keep armed for first user gesture
            if (!isDisposed) {
              setIsPlaying(false);
            }
          });
      }
    };

    function handleFirstGesture(event: Event) {
      if (userMutedRef.current) {
        cleanupUnlockListeners();
        return;
      }
      // If user clicked the toggle button itself, let onClick handle it cleanly
      if (buttonRef.current && event.target instanceof Node && buttonRef.current.contains(event.target)) {
        cleanupUnlockListeners();
        return;
      }
      attemptAutoPlay();
    }

    const handleCanPlay = () => {
      attemptAutoPlay();
    };

    audio.addEventListener('error', handleError);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('canplay', handleCanPlay);

    window.addEventListener('pointerdown', handleFirstGesture, true);
    window.addEventListener('click', handleFirstGesture, true);
    window.addEventListener('touchend', handleFirstGesture, true);
    window.addEventListener('keydown', handleFirstGesture, true);

    // Try starting immediately by default
    attemptAutoPlay();

    return () => {
      isDisposed = true;
      cleanupUnlockListeners();
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.pause();
    };
  }, [normalizedAudioUrl]);

  const toggleSound = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || hasError) return;

    const soundActive = isPlaying && !isMuted;

    if (soundActive) {
      userMutedRef.current = true;
      audio.muted = true;
      audio.pause();
      setIsMuted(true);
      setIsPlaying(false);
    } else {
      userMutedRef.current = false;
      audio.muted = false;
      setIsMuted(false);
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasError(false);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [isPlaying, isMuted, hasError]);

  const isPalace = variant === 'palace';
  const isSoundOn = isPlaying && !isMuted;

  // Compact disabled circular icon when no valid audio URL or playback error
  if (!normalizedAudioUrl || hasError) {
    return (
      <aside
        aria-label="Background Wedding Music"
        className={cn('fixed z-[60] select-none', className)}
        style={{
          bottom: 'max(1rem, env(safe-area-inset-bottom, 1rem))',
          right: 'max(1rem, env(safe-area-inset-right, 1rem))',
        }}
      >
        <button
          type="button"
          disabled
          aria-label="Background music unavailable"
          title="Background music unavailable"
          className={cn(
            'w-10 h-10 sm:w-11 sm:h-11 rounded-full border backdrop-blur-md flex items-center justify-center opacity-70 cursor-not-allowed shadow-md',
            isPalace
              ? 'bg-[#FFF6E9]/95 border-[#C5A052]/65 text-[#721F37]'
              : 'bg-[#38061B]/95 border-[#D4AF37]/50 text-[#D4AF37]'
          )}
        >
          <VolumeX className="w-4 h-4 sm:w-[18px] sm:h-[18px]" aria-hidden="true" />
        </button>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Background Wedding Music"
      className={cn('fixed z-[60] select-none', className)}
      style={{
        bottom: 'max(1rem, env(safe-area-inset-bottom, 1rem))',
        right: 'max(1rem, env(safe-area-inset-right, 1rem))',
      }}
    >
      <audio ref={audioRef} src={normalizedAudioUrl} autoPlay loop playsInline preload="auto" />

      <button
        ref={buttonRef}
        type="button"
        onClick={toggleSound}
        aria-label={isSoundOn ? `Mute ${trackTitle}` : `Play ${trackTitle}`}
        aria-pressed={isSoundOn}
        title={isSoundOn ? `Mute (${trackTitle})` : `Unmute (${trackTitle})`}
        className={cn(
          'w-10 h-10 sm:w-11 sm:h-11 rounded-full border backdrop-blur-md flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
          isPalace
            ? isSoundOn
              ? 'bg-[#54172C]/95 border-[#C5A052] text-[#FFF6E9] shadow-[0_8px_22px_rgba(84,23,44,0.34)] hover:bg-[#721F37] focus-visible:ring-[#C5A052] focus-visible:ring-offset-[#FFF6E9]'
              : 'bg-[#FFF6E9]/95 border-[#C5A052]/80 text-[#721F37] shadow-[0_6px_18px_rgba(73,53,46,0.18)] hover:border-[#C5A052] focus-visible:ring-[#721F37] focus-visible:ring-offset-[#FFF6E9]'
            : isSoundOn
              ? 'bg-gradient-to-br from-[#5B0E2D] to-[#38061B] border-[#D4AF37]/85 text-[#D4AF37] shadow-[0_8px_24px_rgba(91,14,45,0.38)] hover:brightness-110 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-[#38061B]'
              : 'bg-[#38061B]/90 border-[#D4AF37]/50 text-[#FDFBF7]/80 shadow-[0_6px_18px_rgba(36,3,16,0.32)] hover:border-[#D4AF37] focus-visible:ring-[#D4AF37] focus-visible:ring-offset-[#38061B]'
        )}
      >
        {isSoundOn ? (
          <Volume2 className="w-4 h-4 sm:w-[18px] sm:h-[18px]" aria-hidden="true" />
        ) : (
          <VolumeX className="w-4 h-4 sm:w-[18px] sm:h-[18px]" aria-hidden="true" />
        )}
      </button>
    </aside>
  );
}
