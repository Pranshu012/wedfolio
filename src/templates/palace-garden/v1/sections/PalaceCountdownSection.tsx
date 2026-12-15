'use client';

import React from 'react';
import { WeddingCountdown } from '@/components/interactive/countdown/WeddingCountdown';

interface PalaceCountdownSectionProps {
  eventDate: string;
  eventStartTime?: string;
  timezone?: string;
}

export function PalaceCountdownSection({
  eventDate,
  eventStartTime = '18:00',
  timezone = 'Asia/Kolkata',
}: PalaceCountdownSectionProps) {
  return (
    <section className="relative py-10 px-4 bg-gradient-to-b from-[#FFF9F2] via-[#FDF0E6] to-[#FFF9F2] border-y border-[#EADBC8]">
      <div className="max-w-4xl mx-auto text-center">
        <WeddingCountdown
          eventDate={eventDate}
          eventStartTime={eventStartTime}
          timezone={timezone}
          title="Until We Celebrate"
          variant="palace"
        />
      </div>
    </section>
  );
}
