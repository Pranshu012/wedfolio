import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getPublishedWeddingBySlug } from '@/modules/publishing/services/public-wedding.service';
import { parseWeddingDateParts } from '@/lib/date-utils';

export const dynamic = 'force-static';
export const runtime = 'nodejs';
export const alt = 'The Royal Wedding Celebration';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export async function generateStaticParams() {
  return [{ slug: 'shreya-pranshu' }];
}

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const wedding = await getPublishedWeddingBySlug(slug);

  const coupleNames = wedding
    ? `${wedding.content.couple.bride.fullName} & ${wedding.content.couple.groom.fullName}`
    : 'Shreya & Pranshu';

  const weddingTitle = wedding?.content.weddingTitle || 'The Royal Wedding';
  const rawEventDate = wedding?.content.eventDate || '2027-01-31';
  const eventDate = parseWeddingDateParts(rawEventDate).fullDate;
  const city = wedding?.content.venue?.city || 'Jaipur, Rajasthan';

  let monogramDataUrl: string | null = null;
  try {
    const monogramBuffer = readFileSync(
      join(process.cwd(), 'public/brand/ps-monogram-gold.png')
    );
    monogramDataUrl = `data:image/png;base64,${monogramBuffer.toString('base64')}`;
  } catch {
    monogramDataUrl = null;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #2B0810 0%, #4A0E17 50%, #24060D 100%)',
          color: '#FAF6EE',
          padding: '40px',
          fontFamily: 'serif',
          position: 'relative',
        }}
      >
        {/* Outer Gold Border */}
        <div
          style={{
            position: 'absolute',
            inset: '24px',
            border: '3px solid #C5A059',
            borderRadius: '24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '30px',
          }}
        >
          {/* Custom PS Monogram Crest */}
          {monogramDataUrl && (
            <img
              src={monogramDataUrl}
              width={86}
              height={86}
              alt="Shreya & Pranshu Monogram"
              style={{
                marginBottom: '10px',
                objectFit: 'contain',
              }}
            />
          )}

          {/* Top Traditional Mantra */}
          <div
            style={{
              display: 'flex',
              fontSize: '18px',
              letterSpacing: '6px',
              color: '#E8CE84',
              textTransform: 'uppercase',
              marginBottom: '12px',
            }}
          >
            || Shree Ganeshay Namah ||
          </div>

          {/* Subtitle */}
          <div
            style={{
              display: 'flex',
              fontSize: '22px',
              letterSpacing: '4px',
              color: '#D4AF37',
              textTransform: 'uppercase',
              marginBottom: '10px',
            }}
          >
            {weddingTitle}
          </div>

          {/* Couple Names */}
          <div
            style={{
              display: 'flex',
              fontSize: '64px',
              fontWeight: 'bold',
              color: '#FDFBF7',
              marginBottom: '20px',
              textAlign: 'center',
              textShadow: '0 4px 12px rgba(0,0,0,0.5)',
            }}
          >
            {coupleNames}
          </div>

          {/* Gold Divider Line */}
          <div
            style={{
              display: 'flex',
              width: '180px',
              height: '2px',
              background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)',
              marginBottom: '20px',
            }}
          />

          {/* Date & Destination */}
          <div
            style={{
              display: 'flex',
              fontSize: '24px',
              color: '#F3D794',
              fontStyle: 'italic',
              marginBottom: '6px',
            }}
          >
            {`${eventDate} • ${city}`}
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '14px',
              color: 'rgba(212, 175, 55, 0.7)',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              marginTop: '16px',
            }}
          >
            Wedfolio Royal Wedding Invitation
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
