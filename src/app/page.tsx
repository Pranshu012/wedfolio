import React from 'react';
import type { Metadata } from 'next';
import WeddingPage from './(guest)/w/[slug]/page';
import { buildWeddingMetadata } from '@/modules/publishing/services/wedding-metadata';
import { assetUrl } from '@/lib/utils';

import { getActiveSideSlug } from '@/modules/publishing/services/public-wedding.service';

export async function generateMetadata(): Promise<Metadata> {
  const activeSlug = getActiveSideSlug();
  return buildWeddingMetadata(activeSlug, assetUrl('/'));
}

export default async function HomePage() {
  const activeSlug = getActiveSideSlug();
  return <WeddingPage params={Promise.resolve({ slug: activeSlug })} />;
}
