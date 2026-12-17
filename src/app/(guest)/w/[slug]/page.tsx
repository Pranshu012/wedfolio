import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getActiveSideSlug,
  getPublishedWeddingBySlug,
} from '@/modules/publishing/services/public-wedding.service';
import { createClient } from '@/lib/supabase/server';
import { WeddingViewClient } from './WeddingViewClient';
import { assetUrl } from '@/lib/utils';
import { buildWeddingMetadata } from '@/modules/publishing/services/wedding-metadata';

interface WeddingPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return [{ slug: getActiveSideSlug() }];
}

export async function generateMetadata({
  params,
}: WeddingPageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildWeddingMetadata(slug, assetUrl(`/w/${slug}`));
}

export default async function WeddingPage({ params }: WeddingPageProps) {
  const { slug } = await params;
  const wedding = await getPublishedWeddingBySlug(slug);

  if (!wedding) {
    notFound();
  }

  // Check if current user is an authenticated workspace editor
  let isEditor = false;
  if (!process.env.GITHUB_ACTIONS) {
    try {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: member } = await supabase
          .from('workspace_members')
          .select('role')
          .eq('user_id', user.id)
          .in('role', ['owner', 'editor'])
          .maybeSingle();

        if (member) {
          isEditor = true;
        }
      }
    } catch {
      isEditor = false;
    }
  }

  return (
    <Suspense fallback={null}>
      <WeddingViewClient
        wedding={wedding}
        slug={slug}
        isEditor={isEditor}
      />
    </Suspense>
  );
}
