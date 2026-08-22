'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  PlusCircle,
  Search,
  ArrowRight,
  Layers,
  CheckCircle2,
  AlertCircle,
  Compass,
  FileText,
  Cpu,
  RefreshCw,
  MapPin,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { StatsOverview } from '@/components/dashboard/StatsOverview';
import { SystemStatusBadge } from '@/components/dashboard/SystemStatusBadge';
import { MatchAlertCard } from '@/components/dashboard/MatchAlertCard';
import { ReportCard } from '@/components/reports/ReportCard';
import { MOCK_REPORTS, MOCK_MATCHES } from '@/lib/mock/mock-data';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'lost' | 'found'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Top featured match: Black JBL Headphones (~92%)
  const featuredMatch = MOCK_MATCHES.find((m) => m.id === 'mat_jbl_92') || MOCK_MATCHES[0];
  const otherHighConfidenceMatches = MOCK_MATCHES.filter((m) => m.id !== 'mat_jbl_92' && m.confidenceScore >= 70);

  const filteredReports = useMemo(() => {
    return MOCK_REPORTS.filter((r) => {
      if (activeTab !== 'all' && r.type !== activeTab) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesName = r.itemName.toLowerCase().includes(q);
        const matchesDesc = r.description.toLowerCase().includes(q);
        const matchesCat = r.category.toLowerCase().includes(q);
        const matchesLoc = r.location.toLowerCase().includes(q);
        const matchesColor = r.color.toLowerCase().includes(q);
        const matchesBrand = r.brand?.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesCat && !matchesLoc && !matchesColor && !matchesBrand) {
          return false;
        }
      }
      return true;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 lg:p-14 shadow-soft-lg">
        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-96 h-96 bg-indigo-100/70 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-16 w-80 h-80 bg-purple-100/50 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <SystemStatusBadge isMock={true} dbConnected={false} />
            <Badge variant="purple" size="sm" dot>
              AI Neural Matching Active
            </Badge>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              Lost something on{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600">
                campus?
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-medium">
              CampusFind AI uses intelligent matching to reconnect lost items with their owners faster.
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link href="/report/lost">
              <Button
                variant="danger"
                size="lg"
                leftIcon={<AlertCircle className="w-5 h-5" />}
                className="shadow-md shadow-rose-600/25 text-sm sm:text-base font-bold"
              >
                Report Lost Item
              </Button>
            </Link>

            <Link href="/report/found">
              <Button
                variant="success"
                size="lg"
                leftIcon={<CheckCircle2 className="w-5 h-5" />}
                className="shadow-md shadow-emerald-600/25 text-sm sm:text-base font-bold"
              >
                Report Found Item
              </Button>
            </Link>

            <Link href="/browse">
              <Button
                variant="outline"
                size="lg"
                leftIcon={<Compass className="w-5 h-5" />}
                className="text-sm sm:text-base font-bold text-slate-700 hover:text-indigo-600"
              >
                Browse All Reports
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Statistics Cards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600" /> Real-Time Campus Metrics
          </h2>
          <span className="text-xs font-semibold text-slate-500">Live Campus Activity</span>
        </div>
        <StatsOverview
          stats={{
            activeReports: 128,
            potentialMatches: 47,
            itemsReunited: 32,
            matchAccuracy: 94,
          }}
        />
      </section>

      {/* 3. AI Match Alerts Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" /> AI Match Alerts
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              High-confidence candidate matches computed across recent reports.
            </p>
          </div>
          <Link
            href="/matches"
            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 self-start sm:self-center"
          >
            View All ({MOCK_MATCHES.length}) Matches <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Featured 92% JBL Match Highlight Banner */}
        {featuredMatch && <MatchAlertCard match={featuredMatch} featured />}

        {/* Additional Top Match Alert Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {otherHighConfidenceMatches.map((match) => (
            <MatchAlertCard key={match.id} match={match} />
          ))}
        </div>
      </section>

      {/* 4. How CampusFind AI Works (Four Steps) */}
      <section className="bg-gradient-to-br from-indigo-50/70 via-white to-purple-50/50 rounded-3xl border border-indigo-100/90 p-6 sm:p-10 lg:p-12 shadow-soft-sm space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Badge variant="primary" size="sm">
            Intelligent Recovery
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            How CampusFind AI Works
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed font-medium">
            Four simple steps to reconnect campus members with lost belongings in minutes.
          </p>
        </div>

        {/* 4-Step Connected Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Step 1 */}
          <Card className="p-6 bg-white border-slate-200/90 shadow-soft-sm space-y-3 relative group hover:-translate-y-1 transition-all">
            <div className="h-11 w-11 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-extrabold text-lg shadow-soft-xs">
              <FileText className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-extrabold uppercase text-indigo-600 tracking-wider">Step 1</span>
              <h3 className="text-base font-bold text-slate-900">1. Report</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Submit item details, photos, category, and campus building location in under 60 seconds.
            </p>
          </Card>

          {/* Step 2 */}
          <Card className="p-6 bg-white border-slate-200/90 shadow-soft-sm space-y-3 relative group hover:-translate-y-1 transition-all">
            <div className="h-11 w-11 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-extrabold text-lg shadow-soft-xs">
              <Cpu className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-extrabold uppercase text-purple-600 tracking-wider">Step 2</span>
              <h3 className="text-base font-bold text-slate-900">2. AI Analyzes</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Neural vision and NLP extract brand names, unique stickers, dominant colors, and OCR text.
            </p>
          </Card>

          {/* Step 3 */}
          <Card className="p-6 bg-white border-slate-200/90 shadow-soft-sm space-y-3 relative group hover:-translate-y-1 transition-all">
            <div className="h-11 w-11 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-extrabold text-lg shadow-soft-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-extrabold uppercase text-blue-600 tracking-wider">Step 3</span>
              <h3 className="text-base font-bold text-slate-900">3. Potential Matches</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Algorithms compute multi-factor similarity and generate high-probability match alerts automatically.
            </p>
          </Card>

          {/* Step 4 */}
          <Card className="p-6 bg-white border-slate-200/90 shadow-soft-sm space-y-3 relative group hover:-translate-y-1 transition-all">
            <div className="h-11 w-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-extrabold text-lg shadow-soft-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-extrabold uppercase text-emerald-600 tracking-wider">Step 4</span>
              <h3 className="text-base font-bold text-slate-900">4. Reconnect</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Verify ownership proof and retrieve belongings safely from official campus front desks.
            </p>
          </Card>
        </div>
      </section>

      {/* 5. Recent Reports Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <Search className="w-5 h-5 text-indigo-600" /> Recent Reports
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Live directory of active items reported across libraries, gyms, dining halls, and academic blocks.
            </p>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Quick search input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Quick search items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 sm:w-60 bg-white border border-slate-200 rounded-xl px-3.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-soft-xs"
              />
            </div>

            {/* Segmented Filter Pills */}
            <div className="inline-flex bg-white p-1 rounded-xl border border-slate-200 shadow-soft-xs">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                  activeTab === 'all'
                    ? 'bg-slate-900 text-white shadow-soft-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setActiveTab('lost')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                  activeTab === 'lost'
                    ? 'bg-rose-600 text-white shadow-soft-xs'
                    : 'text-slate-600 hover:text-rose-600'
                }`}
              >
                Lost
              </button>
              <button
                onClick={() => setActiveTab('found')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                  activeTab === 'found'
                    ? 'bg-emerald-600 text-white shadow-soft-xs'
                    : 'text-slate-600 hover:text-emerald-600'
                }`}
              >
                Found
              </button>
            </div>

            <Link href="/browse">
              <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                Full Directory
              </Button>
            </Link>
          </div>
        </div>

        {/* Reports Grid or Empty State */}
        {filteredReports.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReports.slice(0, 6).map((report) => (
              <ReportCard key={report.id} report={report} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No matching reports found"
            description="We couldn't find any lost or found reports matching your current query."
            actionLabel="Reset Search"
            onAction={() => {
              setSearchQuery('');
              setActiveTab('all');
            }}
          />
        )}
      </section>
    </div>
  );
}
