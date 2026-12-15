'use client';

import React from 'react';
import type { WeddingTemplateProps } from '@/modules/templates/domain/template-contract';
import { ParchmentBackground } from './components/ParchmentBackground';
import { FloatingPetals } from './components/FloatingPetals';
import { PalaceHeroSection } from './sections/PalaceHeroSection';
import { PalaceCountdownSection } from './sections/PalaceCountdownSection';
import { PalaceStorySection } from './sections/PalaceStorySection';
import { PalaceFamilySection } from './sections/PalaceFamilySection';
import { PalaceItinerarySection } from './sections/PalaceItinerarySection';
import { PalaceGallerySection } from './sections/PalaceGallerySection';
import { PalaceVenueSection } from './sections/PalaceVenueSection';
import { PalaceFooterSection } from './sections/PalaceFooterSection';
import { RoyalAudioPlayer } from '@/components/interactive/audio-player/RoyalAudioPlayer';
import { VenueEditorModal } from '@/components/interactive/venue-editor/VenueEditorModal';

export function PalaceGardenTemplate({ content, theme, isEditor = false }: WeddingTemplateProps) {
  const coupleNames = `${content.couple.bride.fullName} & ${content.couple.groom.fullName}`;

  return (
    <ParchmentBackground
      className="antialiased selection:bg-[#C83252] selection:text-[#FFFBF5]"
      style={{
        fontFamily: theme.fontBody || 'Cormorant Garamond, serif',
      }}
    >
      {/* Subtle Floating Festive Petals (respects prefers-reduced-motion) */}
      <FloatingPetals />

      {/* 1. Hero Opening (Warm Ivory #FFF4E8) */}
      <PalaceHeroSection content={content} />

      {/* 2. Wedding Countdown Contrasting Band (Deep Teal #145E5B) */}
      <PalaceCountdownSection
        eventDate={content.eventDate}
        eventStartTime={content.eventStartTime || '18:00'}
        timezone={content.timezone || 'Asia/Kolkata'}
      />

      {/* 3. Welcome Note & Couple Introduction (Warm Ivory #FFF4E8) */}
      <PalaceStorySection couple={content.couple} />

      {/* 4. Family Introductions (Warm Ivory / Subtle Border #E8D8C8) */}
      <div className="border-t border-[#E8D8C8] bg-[#FFF4E8]/70">
        <PalaceFamilySection family={content.family} />
      </div>

      {/* 5. Wedding Celebrations / Event Timeline (Deep Teal Contrasting Showcase #145E5B) */}
      <div className="border-t border-[#E8AC36]/40 bg-[#145E5B] text-[#FFF4E8]">
        <PalaceItinerarySection schedule={content.schedule} />
      </div>

      {/* 6. Photo Gallery (Warm Ivory #FFF4E8) */}
      <div className="border-t border-[#E8D8C8] bg-[#FFF4E8]">
        <PalaceGallerySection items={content.gallery} />
      </div>

      {/* 7. Venue & Google Maps (Secondary Ivory Surface #FFFBF5) */}
      {content.isVenueEnabled && content.venue && (
        <div className="border-t border-[#E8D8C8] bg-[#FFFBF5]">
          <PalaceVenueSection
            venue={content.venue}
            isEnabled={content.isVenueEnabled}
          />
        </div>
      )}

      {/* 8. Palace Garden Footer with Pavilions & Blessing */}
      <PalaceFooterSection coupleNames={coupleNames} />

      {/* 9. Floating Background Audio Player (Explicit Playback) */}
      <RoyalAudioPlayer
        audioUrl={content.interactive?.backgroundMusicUrl}
        trackTitle={content.interactive?.musicTitle}
        variant="palace"
      />

      {/* 10. Editable Venue Information Modal for Authenticated Workspace Editors ONLY */}
      {isEditor && (
        <VenueEditorModal
          weddingSlug={content.slug}
          initialVenue={content.venue}
          initialIsEnabled={content.isVenueEnabled}
        />
      )}
    </ParchmentBackground>
  );
}

export default PalaceGardenTemplate;
