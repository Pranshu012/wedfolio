import React from 'react';
import type { Metadata } from 'next';
import WeddingPage from '../(guest)/w/[slug]/page';
import { buildWeddingMetadata } from '@/modules/publishing/services/wedding-metadata';
import { assetUrl } from '@/lib/utils';

export async function generateMetadata(): Promise<Metadata> {
  return buildWeddingMetadata('pranshu', assetUrl('/pranshu'));
}

export default async function PranshuSideHomePage() {
  return <WeddingPage params={Promise.resolve({ slug: 'pranshu' })} />;
}
