import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublishedWeddingBySlug } from '@/modules/publishing/services/public-wedding.service';
import { createClient } from '@/lib/supabase/server';
import { WeddingViewClient } from './WeddingViewClient';
import { parseWeddingDateParts } from '@/lib/date-utils';

interface WeddingPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return [{ slug: 'shreya-pranshu' }];
}

export async function generateMetadata({
  params,
}: WeddingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const wedding = await getPublishedWeddingBySlug(slug);

  if (!wedding) {
    return {
      title: 'Wedding Not Found | Wedfolio',
      description: 'The requested wedding website could not be located.',
    };
  }

  const coupleNames = `${wedding.content.couple.bride.fullName} & ${wedding.content.couple.groom.fullName}`;
  const formattedDate = parseWeddingDateParts(wedding.content.eventDate).fullDate;

  return {
    title: `${coupleNames} | ${wedding.content.weddingTitle}`,
    description: `Join ${coupleNames} on ${formattedDate}. View the wedding celebrations, story, gallery, and venue details.`,
    openGraph: {
      title: `${coupleNames} — Wedding Invitation`,
      description: `Join ${coupleNames} on ${formattedDate}.`,
      type: 'website',
      url: `/w/${slug}`,
    },
  };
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
