import type { Metadata } from 'next';
import { assetUrl } from '@/lib/utils';
import './globals.css';

const isBrideSide = process.env.NEXT_PUBLIC_WEDDING_SIDE === 'bride';
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.GITHUB_ACTIONS
    ? isBrideSide
      ? 'https://shreyajain0606.github.io'
      : 'https://pranshu012.github.io'
    : 'http://localhost:3000');

const shareThumbnailPath = assetUrl('/share-thumbnail.jpg');
const defaultCoupleNames = isBrideSide ? 'Shreya & Pranshu' : 'Pranshu & Shreya';
const defaultVenueLocation = isBrideSide ? 'Sabla, Rajasthan' : 'Kalinjara, Rajasthan';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${defaultCoupleNames} | Wedding Invitation`,
  description: `Join ${defaultCoupleNames} on 31 January 2027 in ${defaultVenueLocation}. View the wedding celebrations, story, gallery, and venue details.`,
  openGraph: {
    title: `${defaultCoupleNames} — Wedding Invitation`,
    description: `Join ${defaultCoupleNames} on 31 January 2027 • ${defaultVenueLocation}.`,
    type: 'website',
    url: assetUrl('/'),
    images: [
      {
        url: shareThumbnailPath,
        width: 682,
        height: 682,
        alt: `${defaultCoupleNames} Wedding Invitation`,
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${defaultCoupleNames} — Wedding Invitation`,
    description: `Join ${defaultCoupleNames} on 31 January 2027 • ${defaultVenueLocation}.`,
    images: [shareThumbnailPath],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className="min-h-full flex flex-col font-serif bg-[#FDFBF7] text-stone-900"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
