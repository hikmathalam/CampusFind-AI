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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Total Potential Matches */}
        <Card hoverEffect className="p-5 sm:p-6 bg-white border-slate-200/90 shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Matches
            </span>
            <div className="p-2.5 rounded-xl bg-purple-50 border border-purple-100 text-purple-600">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {totalMatches}
            </div>
            <p className="text-xs text-slate-500 mt-1 font-semibold">
              Active correlation candidates
            </p>
          </div>
        </Card>

        {/* Very Strong Matches */}
        <Card hoverEffect className="p-5 sm:p-6 bg-white border-emerald-100 shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
              Very Strong
            </span>
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-extrabold text-emerald-950 tracking-tight">
              {veryStrongMatches}
            </div>
            <p className="text-xs text-emerald-800 mt-1 font-semibold">
              &gt;= 90% confidence threshold
            </p>
          </div>
        </Card>

        {/* Strong Matches */}
        <Card hoverEffect className="p-5 sm:p-6 bg-white border-indigo-100 shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-indigo-800 uppercase tracking-wider">
              Strong Matches
            </span>
            <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-extrabold text-indigo-950 tracking-tight">
              {strongMatches}
            </div>
            <p className="text-xs text-indigo-800 mt-1 font-semibold">
              75% – 89% confidence range
            </p>
          </div>
        </Card>

        {/* Possible Matches */}
        <Card hoverEffect className="p-5 sm:p-6 bg-white border-amber-100 shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">
              Possible Matches
            </span>
            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-100 text-amber-600">
              <AlertCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-extrabold text-amber-950 tracking-tight">
              {possibleMatches}
            </div>
            <p className="text-xs text-amber-800 mt-1 font-semibold">
              &lt; 75% compatibility range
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
            />
          </div>

          {/* Segmented Filter Pills */}
          <div className="inline-flex bg-slate-100 p-1 rounded-2xl border border-slate-200/80 shrink-0 shadow-inner">
            <button
              type="button"
              onClick={() => setFilterTier('all')}
              className={`px-3.5 py-1.5 text-xs font-extrabold rounded-xl transition-all cursor-pointer ${
                filterTier === 'all'
                  ? 'bg-slate-900 text-white shadow-soft-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All ({totalMatches})
            </button>
            <button
              type="button"
              onClick={() => setFilterTier('very_strong')}
              className={`px-3.5 py-1.5 text-xs font-extrabold rounded-xl transition-all cursor-pointer ${
                filterTier === 'very_strong'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-emerald-600'
              }`}
            >
              Very Strong ({veryStrongMatches})
            </button>
            <button
              type="button"
              onClick={() => setFilterTier('strong')}
              className={`px-3.5 py-1.5 text-xs font-extrabold rounded-xl transition-all cursor-pointer ${
                filterTier === 'strong'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-indigo-600'
              }`}
            >
              Strong ({strongMatches})
            </button>
            <button
              type="button"
              onClick={() => setFilterTier('possible')}
              className={`px-3.5 py-1.5 text-xs font-extrabold rounded-xl transition-all cursor-pointer ${
                filterTier === 'possible'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-amber-600'
              }`}
            >
              Possible ({possibleMatches})
            </button>
          </div>
        </div>

        {/* Results Summary count */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100 font-medium">
          <div>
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
              className="text-indigo-600 hover:text-indigo-800 font-bold underline cursor-pointer"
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
