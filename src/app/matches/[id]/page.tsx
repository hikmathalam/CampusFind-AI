import React from 'react';
import Link from 'next/link';
import { MOCK_MATCHES, getMatchById } from '@/lib/mock/mock-data';
import { MatchDetailClient } from './MatchDetailClient';
import { EmptyState } from '@/components/ui/EmptyState';
import { ArrowLeft } from 'lucide-react';

export function generateStaticParams() {
  return MOCK_MATCHES.map((match) => ({
    id: match.id,
  }));
}

export default async function MatchDetailPage({ params }: { params: { id: string } }) {
  const match = await getMatchById(params.id);

  if (!match) {
    return (
      <div className="max-w-3xl mx-auto py-12 px-4 space-y-6">
        <Link
          href="/matches"
          className="text-xs font-bold text-slate-500 hover:text-indigo-600 flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to AI Matches
        </Link>

        <EmptyState
          title="Match Candidate Not Found"
          description={`No active AI correlation candidate with ID #${params.id} was found. It may have been resolved, dismissed, or re-indexed.`}
          actionLabel="View All Active Matches"
          actionHref="/matches"
        />
      </div>
    );
  }

  return <MatchDetailClient match={match} />;
}
