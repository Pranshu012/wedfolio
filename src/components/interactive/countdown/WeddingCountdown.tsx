'use client';

import React, { useState, useEffect, useSyncExternalStore } from 'react';
import { Clock } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  computeTimeRemaining,
  formatEventTime12h,
  getTargetTimestampMs,
  parseWeddingDateParts,
  type TimeRemaining,
} from '@/lib/date-utils';
import { MOTION_EASINGS } from '@/lib/design-system/motion';

const emptySubscribe = () => () => {};

interface WeddingCountdownProps {
  eventDate: string;        // "2027-01-31"
  eventStartTime?: string;  // "18:00"
  timezone?: string;        // "Asia/Kolkata"
  title?: string;
  variant?: 'royal' | 'palace';
}

export function WeddingCountdown({
  eventDate,
  eventStartTime = '18:00',
  timezone = 'Asia/Kolkata',
  title = 'Countdown To The Auspicious Union',
  variant = 'royal',
}: WeddingCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const targetMs = getTargetTimestampMs(eventDate, eventStartTime, timezone);
    const updateCountdown = () => {
      setTimeLeft(computeTimeRemaining(targetMs, Date.now()));
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [eventDate, eventStartTime, timezone]);

  const isPalace = variant === 'palace';
  const dateParts = parseWeddingDateParts(eventDate);
  const formattedTime = formatEventTime12h(eventStartTime);

  return (
    <motion.section
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: MOTION_EASINGS.ceremonial }}
      aria-label={title}
      className="py-10 sm:py-12 px-4 flex flex-col items-center justify-center text-center"
    >
      <div
        className={`flex items-center gap-2 text-xs font-cinzel uppercase tracking-[0.28em] font-semibold mb-1.5 ${
          isPalace ? 'text-[#721F37]' : 'text-[#D4AF37]'
        }`}
      >
        <Clock className={`w-4 h-4 flex-shrink-0 ${isPalace ? 'text-[#C5A052]' : ''}`} />
        <span>{title}</span>
      </div>

      <p
        className={`text-sm font-cormorant italic mb-6 ${
          isPalace ? 'text-[#49352E] font-medium' : 'text-[#E0C097]'
        }`}
      >
        {dateParts.fullDate} &bull; {formattedTime} IST
      </p>

      {isClient && timeLeft.isPast ? (
        <div
          className={`p-6 rounded-2xl shadow-xl max-w-md ${
            isPalace
              ? 'bg-[#FFF6E9] border border-[#C5A052]/65'
              : 'bg-gradient-to-r from-[#5B0E2D] via-[#4A0B24] to-[#5B0E2D] border border-[#D4AF37]/50'
          }`}
        >
          <p
            className={`text-xl md:text-2xl font-cormorant font-semibold ${
              isPalace ? 'text-[#54172C]' : 'text-[#FDFBF7]'
            }`}
          >
            ✦ The Celebrations Have Commenced ✦
          </p>
          <p
            className={`text-sm font-cormorant italic mt-2 ${
              isPalace ? 'text-[#49352E]' : 'text-[#E0C097]'
            }`}
          >
            Thank you for sharing this celebration with us.
          </p>
        </div>
      ) : (
        <div
          role="timer"
          aria-live="off"
          aria-label={`${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes, and ${timeLeft.seconds} seconds remaining until ${dateParts.fullDate}`}
          className="grid grid-cols-4 gap-2 sm:gap-4 md:gap-6 max-w-xl w-full"
        >
          {[
            { label: 'Days', value: isClient ? timeLeft.days : 0 },
            { label: 'Hours', value: isClient ? timeLeft.hours : 0 },
            { label: 'Minutes', value: isClient ? timeLeft.minutes : 0 },
            { label: 'Seconds', value: isClient ? timeLeft.seconds : 0 },
          ].map((item, idx) => (
            <motion.div
              key={item.label}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.5,
                delay: shouldReduceMotion ? 0 : idx * 0.07,
                ease: MOTION_EASINGS.ceremonial,
              }}
              className={`flex flex-col items-center justify-center p-2.5 sm:p-5 rounded-xl relative overflow-hidden ${
                isPalace
                  ? 'bg-[#FFFDF9] border border-[#C5A052]/55 shadow-[0_8px_24px_rgba(84,23,44,0.06)]'
                  : 'bg-gradient-to-b from-[#5B0E2D] to-[#3B071C] border border-[#D4AF37]/50 shadow-lg'
              }`}
            >
              {/* Antique Gold Top Trim Hairline */}
              <div
                className={`absolute top-0 inset-x-0 h-[2px] ${
                  isPalace
                    ? 'bg-gradient-to-r from-[#E8D4A4] via-[#C5A052] to-[#E8D4A4]'
                    : 'bg-gradient-to-r from-[#D4AF37] via-[#F3D794] to-[#D4AF37]'
                }`}
              />

              <span
                suppressHydrationWarning
                className={`text-2xl sm:text-4xl md:text-5xl font-cormorant font-bold tracking-tight tabular-nums ${
                  isPalace ? 'text-[#54172C]' : 'text-[#FDFBF7]'
                }`}
              >
                {String(item.value).padStart(2, '0')}
              </span>
              <span
                className={`text-[8.5px] sm:text-[10.5px] font-cinzel uppercase tracking-[0.16em] sm:tracking-[0.2em] mt-1 font-semibold ${
                  isPalace ? 'text-[#A17C43]' : 'text-[#D4AF37]'
                }`}
              >
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </motion.section>
  );
}
