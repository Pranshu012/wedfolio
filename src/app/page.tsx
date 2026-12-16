import React from 'react';
import type { Metadata } from 'next';
import WeddingPage from './(guest)/w/[slug]/page';
import { buildWeddingMetadata } from '@/modules/publishing/services/wedding-metadata';
import { assetUrl } from '@/lib/utils';

export async function generateMetadata(): Promise<Metadata> {
  return buildWeddingMetadata('shreya-pranshu', assetUrl('/'));
}

export default async function HomePage() {
  return <WeddingPage params={Promise.resolve({ slug: 'shreya-pranshu' })} />;
}
