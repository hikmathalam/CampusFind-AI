'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ShieldCheck,
  Cpu,
  Search,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Layers,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { MatchCard } from '@/components/matches/MatchCard';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { EmptyState } from '@/components/ui/EmptyState';
import { MOCK_MATCHES } from '@/lib/mock/mock-data';
import { useToast } from '@/components/ui/Toast';

export default function MatchesPage() {
  const { success } = useToast();
  const [filterTier, setFilterTier] = useState<'all' | 'very_strong' | 'strong' | 'possible'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Calculate tier metrics
  const totalMatches = MOCK_MATCHES.length;
  const veryStrongMatches = MOCK_MATCHES.filter((m) => m.confidenceScore >= 90).length;
  const strongMatches = MOCK_MATCHES.filter((m) => m.confidenceScore >= 75 && m.confidenceScore < 90).length;
  const possibleMatches = MOCK_MATCHES.filter((m) => m.confidenceScore < 75).length;

  const filteredMatches = useMemo(() => {
    return MOCK_MATCHES.filter((m) => {
      // 1. Tier Filter
      if (filterTier === 'very_strong' && m.confidenceScore < 90) return false;
      if (filterTier === 'strong' && (m.confidenceScore < 75 || m.confidenceScore >= 90)) return false;
      if (filterTier === 'possible' && m.confidenceScore >= 75) return false;

      // 2. Search Query
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const lostName = m.lostReport?.itemName?.toLowerCase() || '';
        const foundName = m.foundReport?.itemName?.toLowerCase() || '';
        const lostLoc = m.lostReport?.location?.toLowerCase() || '';
        const foundLoc = m.foundReport?.location?.toLowerCase() || '';

        if (!lostName.includes(q) && !foundName.includes(q) && !lostLoc.includes(q) && !foundLoc.includes(q)) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => b.confidenceScore - a.confidenceScore);
  }, [filterTier, searchQuery]);

  const handleVerify = (matchId: string) => {
    success(
      'Claim Verification Initiated',
      `Match #${matchId} will open the secure ownership verification step.`
    );
  };

  return (
    <div className="space-y-8 sm:space-y-10 py-2">
      <PageHeader
        breadcrumbs={[
          { label: 'Dashboard', href: '/' },
          { label: 'AI Matches' },
        ]}
        badgeText="Neural Cross-Correlation Hub"
        badgeVariant="purple"
        title="AI-Powered Match Candidates"
        subtitle="Our computer vision and semantic matcher continuously calculates compatibility scores across lost and found reports."
      />

      {/* 1. Overview Statistics Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
        {/* Total Potential Matches */}
        <Card hoverEffect className="p-4 sm:p-6 bg-white border-slate-200/90 shadow-soft-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
              Total Matches
            </span>
            <div className="p-2 sm:p-2.5 rounded-xl bg-purple-50 border border-purple-100 text-purple-600" aria-hidden="true">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <div className="mt-3 sm:mt-4">
            <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-mono">
              {totalMatches}
            </div>
            <p className="text-xs text-slate-600 mt-1 font-semibold line-clamp-1">
              Active candidates
            </p>
          </div>
        </Card>

        {/* Very Strong Matches */}
        <Card hoverEffect className="p-4 sm:p-6 bg-white border-emerald-200 shadow-soft-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
              Very Strong
            </span>
            <div className="p-2 sm:p-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600" aria-hidden="true">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <div className="mt-3 sm:mt-4">
            <div className="text-2xl sm:text-3xl font-black text-emerald-950 tracking-tight font-mono">
              {veryStrongMatches}
            </div>
            <p className="text-xs text-emerald-900 mt-1 font-semibold line-clamp-1">
              &gt;= 90% threshold
            </p>
          </div>
        </Card>

        {/* Strong Matches */}
        <Card hoverEffect className="p-4 sm:p-6 bg-white border-indigo-200 shadow-soft-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider">
              Strong Matches
            </span>
            <div className="p-2 sm:p-2.5 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600" aria-hidden="true">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <div className="mt-3 sm:mt-4">
            <div className="text-2xl sm:text-3xl font-black text-indigo-950 tracking-tight font-mono">
              {strongMatches}
            </div>
            <p className="text-xs text-indigo-900 mt-1 font-semibold line-clamp-1">
              75% – 89% range
            </p>
          </div>
        </Card>

        {/* Possible Matches */}
        <Card hoverEffect className="p-4 sm:p-6 bg-white border-amber-200 shadow-soft-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-950 uppercase tracking-wider">
              Possible Matches
            </span>
            <div className="p-2 sm:p-2.5 rounded-xl bg-amber-50 border border-amber-100 text-amber-600" aria-hidden="true">
              <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <div className="mt-3 sm:mt-4">
            <div className="text-2xl sm:text-3xl font-black text-amber-950 tracking-tight font-mono">
              {possibleMatches}
            </div>
            <p className="text-xs text-amber-950 mt-1 font-semibold line-clamp-1">
              &lt; 75% range
            </p>
          </div>
        </Card>
      </div>

      {/* 2. Filter Toolbar & Search Bar */}
      <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-6 shadow-soft-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Quick Search */}
          <div className="flex-1 max-w-md">
            <Input
              placeholder="Filter matches by JBL, Samsung, ID card, location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="w-4 h-4 text-slate-400" />}
              aria-label="Filter matches by keyword or location"
            />
          </div>

          {/* Segmented Filter Pills */}
          <div
            role="radiogroup"
            aria-label="Filter matches by confidence tier"
            className="inline-flex flex-wrap bg-slate-100 p-1 rounded-2xl border border-slate-200/80 shrink-0 shadow-inner gap-1"
          >
            <button
              type="button"
              role="radio"
              aria-checked={filterTier === 'all'}
              onClick={() => setFilterTier('all')}
              className={`min-h-[38px] px-3 sm:px-3.5 py-1.5 text-xs font-extrabold rounded-xl transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                filterTier === 'all'
                  ? 'bg-slate-900 text-white shadow-soft-xs'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              All ({totalMatches})
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={filterTier === 'very_strong'}
              onClick={() => setFilterTier('very_strong')}
              className={`min-h-[38px] px-3 sm:px-3.5 py-1.5 text-xs font-extrabold rounded-xl transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                filterTier === 'very_strong'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-700 hover:text-emerald-700'
              }`}
            >
              Very Strong ({veryStrongMatches})
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={filterTier === 'strong'}
              onClick={() => setFilterTier('strong')}
              className={`min-h-[38px] px-3 sm:px-3.5 py-1.5 text-xs font-extrabold rounded-xl transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                filterTier === 'strong'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-700 hover:text-indigo-700'
              }`}
            >
              Strong ({strongMatches})
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={filterTier === 'possible'}
              onClick={() => setFilterTier('possible')}
              className={`min-h-[38px] px-3 sm:px-3.5 py-1.5 text-xs font-extrabold rounded-xl transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                filterTier === 'possible'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-700 hover:text-amber-700'
              }`}
            >
              Possible ({possibleMatches})
            </button>
          </div>
        </div>

        {/* Results Summary count */}
        <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-100 font-medium">
          <div aria-live="polite">
            Showing <strong className="text-slate-900 font-bold">{filteredMatches.length}</strong> of{' '}
            {totalMatches} candidate match pairs
          </div>
          {(filterTier !== 'all' || searchQuery !== '') && (
            <button
              type="button"
              onClick={() => {
                setFilterTier('all');
                setSearchQuery('');
              }}
              className="text-indigo-700 hover:text-indigo-900 font-bold underline cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded p-1"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* 3. AI Match Cards Feed or Empty State */}
      {filteredMatches.length > 0 ? (
        <div className="space-y-6">
          {filteredMatches.map((match) => (
            <MatchCard key={match.id} match={match} onVerify={handleVerify} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No match candidates found in this tier"
          description="Try selecting a different confidence tier or resetting your search filter to view all campus match candidates."
          actionLabel="View All Matches"
          onAction={() => {
            setFilterTier('all');
            setSearchQuery('');
          }}
        />
      )}
    </div>
  );
}
