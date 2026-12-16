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
  const city = wedding?.content.venue?.city
    ? wedding.content.venue.state
      ? `${wedding.content.venue.city}, ${wedding.content.venue.state}`
      : wedding.content.venue.city
    : 'Kalinjara, Rajasthan';

  let monogramDataUrl: string | null = null;
  try {
    const monogramBuffer = readFileSync(
      join(process.cwd(), 'public/brand/ps-monogram-raspberry.png')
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
          background: 'linear-gradient(135deg, #FFF9F2 0%, #FDF3EA 60%, #F9E9DA 100%)',
          color: '#3A2329',
          padding: '36px',
          fontFamily: 'serif',
          position: 'relative',
        }}
      >
        {/* Outer Celebration Gold Border Frame */}
        <div
          style={{
            width: '100%',
            height: '100%',
            border: '3px solid #D49E32',
            backgroundColor: '#FFFFFF',
            borderRadius: '24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '36px',
          }}
        >
          {/* Custom PS Monogram Crest */}
          {monogramDataUrl && (
            <img
              src={monogramDataUrl}
              width={92}
              height={92}
              alt="Shreya & Pranshu Monogram"
              style={{
                marginBottom: '12px',
                objectFit: 'contain',
              }}
            />
          )}

          {/* Top Traditional Invocation in Vibrant Royal Rani */}
          <div
            style={{
              display: 'flex',
              fontSize: '17px',
              letterSpacing: '6px',
              color: '#B82358',
              textTransform: 'uppercase',
              marginBottom: '10px',
            }}
          >
            || Shree Vitaragaya Namah ||
          </div>

          {/* Subtitle in Peacock Emerald */}
          <div
            style={{
              display: 'flex',
              fontSize: '20px',
              letterSpacing: '4px',
              color: '#0E4D45',
              textTransform: 'uppercase',
              marginBottom: '8px',
            }}
          >
            {weddingTitle}
          </div>

          {/* Couple Names in Deep Royal Rani Crimson */}
          <div
            style={{
              display: 'flex',
              fontSize: '64px',
              fontWeight: 'bold',
              color: '#8C1643',
              marginBottom: '18px',
              textAlign: 'center',
            }}
          >
            {coupleNames}
          </div>

          {/* Festive Divider Line (Celebration Gold & Royal Rani) */}
          <div
            style={{
              display: 'flex',
              width: '180px',
              height: '2px',
              background: 'linear-gradient(90deg, transparent, #D49E32, #B82358, #D49E32, transparent)',
              marginBottom: '18px',
            }}
          />

          {/* Date & Destination in Peacock Emerald */}
          <div
            style={{
              display: 'flex',
              fontSize: '24px',
              color: '#0E4D45',
              fontStyle: 'italic',
              marginBottom: '6px',
            }}
          >
            {`${eventDate} • ${city}`}
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '13px',
              color: '#B82358',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              marginTop: '14px',
            }}
          >
            Wedding Invitation
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
