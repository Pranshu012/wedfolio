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
    <section className="relative py-10 px-4 bg-[#145E5B] border-y border-[#E8AC36]/40">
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
