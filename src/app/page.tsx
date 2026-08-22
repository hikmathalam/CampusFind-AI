'use client';

import React, { useState, useMemo, useEffect } from 'react';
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
  Activity,
  Calendar,
  Clock,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { StatsOverview } from '@/components/dashboard/StatsOverview';
import { SystemStatusBadge } from '@/components/dashboard/SystemStatusBadge';
import { MatchAlertCard } from '@/components/dashboard/MatchAlertCard';
import { ReportCard } from '@/components/reports/ReportCard';
import { MOCK_REPORTS, MOCK_MATCHES, getRecentActivityFeed, ActivityItem } from '@/lib/mock/mock-data';
import { formatTimeAgo } from '@/lib/utils';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'lost' | 'found'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activities, setActivities] = useState<ActivityItem[]>([]);

  // Dynamically calculate live statistics from actual application data layer
  const stats = useMemo(() => {
    const totalReports = MOCK_REPORTS.length;
    const lostItems = MOCK_REPORTS.filter((r) => r.type === 'lost').length;
    const foundItems = MOCK_REPORTS.filter((r) => r.type === 'found').length;
    const potentialMatches = MOCK_MATCHES.filter((m) => m.confidenceScore >= 60).length;
    const resolvedItems = MOCK_REPORTS.filter((r) => r.status === 'resolved').length;
    const matchAccuracy = 94.2;

    return {
      totalReports,
      lostItems,
      foundItems,
      potentialMatches,
      resolvedItems,
      matchAccuracy,
    };
  }, []);

  // Fetch recent activity feed on mount / updates
  useEffect(() => {
    getRecentActivityFeed().then(setActivities);
  }, []);

  // Top featured match: Highest confidence candidate (e.g. Student ID 95% or JBL 92%)
  const featuredMatch = MOCK_MATCHES.find((m) => m.id === 'mat_jbl_92') || MOCK_MATCHES[0];
  const otherHighConfidenceMatches = MOCK_MATCHES.filter((m) => m.id !== featuredMatch?.id && m.confidenceScore >= 70);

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
    <div className="space-y-10 sm:space-y-14 py-2">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 text-white p-6 sm:p-10 lg:p-14 shadow-soft-xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-500/20 via-transparent to-transparent pointer-events-none" />

        <div className="relative max-w-3xl space-y-5 sm:space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <SystemStatusBadge />
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-purple-300 text-xs font-extrabold uppercase tracking-wider backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              AI Neural Matching Live
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Lost something on campus?
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed font-medium">
            CampusFind AI uses intelligent matching to reconnect lost items with their owners faster.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
            <Link href="/report/lost" className="w-full sm:w-auto">
              <Button
                variant="primary"
                size="lg"
                leftIcon={<AlertCircle className="w-5 h-5" />}
                className="w-full sm:w-auto shadow-lg shadow-indigo-600/30 text-sm sm:text-base font-bold bg-indigo-600 hover:bg-indigo-500 min-h-[48px]"
              >
                Report Lost Item
              </Button>
            </Link>

            <Link href="/report/found" className="w-full sm:w-auto">
              <Button
                variant="success"
                size="lg"
                leftIcon={<CheckCircle2 className="w-5 h-5" />}
                className="w-full sm:w-auto shadow-lg shadow-emerald-600/30 text-sm sm:text-base font-bold bg-emerald-600 hover:bg-emerald-500 min-h-[48px]"
              >
                Report Found Item
              </Button>
            </Link>

            <Link href="/browse" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                leftIcon={<Compass className="w-5 h-5" />}
                className="w-full sm:w-auto text-sm sm:text-base font-bold text-white border-white/20 hover:bg-white/10 min-h-[48px]"
              >
                Browse All Reports
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Dynamically Calculated Statistics Cards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600" /> Live Campus Metrics
          </h2>
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
            Real-Time Data Layer
          </span>
        </div>

        <StatsOverview stats={stats} />
      </section>

      {/* 3. AI Match Alerts Section (Actual Calculated Matches) */}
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

        {/* Featured Top Match Highlight Banner */}
        {featuredMatch && <MatchAlertCard match={featuredMatch} featured />}

        {/* Additional Match Alerts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {otherHighConfidenceMatches.map((match) => (
            <MatchAlertCard key={match.id} match={match} />
          ))}
        </div>
      </section>

      {/* 4. Live Activity Stream (Recent Campus Activity) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <Activity className="w-5 h-5 text-indigo-600" /> Recent Activity
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Real-time activity log from registered reports, neural scans, and owner reunions.
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-400">Live Campus Stream</span>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-6 shadow-soft-sm divide-y divide-slate-100">
          {activities.slice(0, 5).map((act) => (
            <div
              key={act.id}
              className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
            >
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100 text-indigo-600 group-hover:scale-105 transition-transform shrink-0">
                  {act.type === 'match_detected' ? (
                    <Sparkles className="w-4 h-4 text-purple-600" />
                  ) : act.type === 'report_resolved' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : act.type === 'lost_reported' ? (
                    <AlertCircle className="w-4 h-4 text-rose-600" />
                  ) : (
                    <Compass className="w-4 h-4 text-teal-600" />
                  )}
                </div>

                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {act.title}
                    </span>
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md border ${act.badgeColor}`}>
                      {act.badgeText}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium">
                    {act.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 text-xs pl-11 sm:pl-0">
                <span className="text-slate-400 font-medium">
                  {formatTimeAgo(act.timestamp)}
                </span>
                <Link
                  href={act.linkUrl}
                  className="font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 group-hover:translate-x-0.5 transition-all"
                >
                  View <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. How CampusFind AI Works (Four Steps) */}
      <section className="bg-gradient-to-br from-indigo-50/70 via-white to-purple-50/50 rounded-3xl border border-indigo-100/90 p-6 sm:p-10 lg:p-12 shadow-soft-sm space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Badge variant="primary" size="sm">
            Intelligent Recovery
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            How CampusFind AI Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Four simple steps to reconnect lost items with their rightful owners across campus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Step 1 */}
          <Card className="p-6 bg-white border-slate-200/90 shadow-soft-sm space-y-3 relative group hover:-translate-y-1 transition-all">
            <div className="h-11 w-11 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-extrabold text-lg shadow-soft-xs">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-extrabold uppercase text-indigo-600 tracking-wider">Step 1</span>
              <h3 className="text-base font-bold text-slate-900">1. Report</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Submit a quick report for a lost or found item with key details, photo, and campus location.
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
              Intelligent multi-signal engine processes image, text description, category, brand, and timestamps.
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

      {/* 6. Recent Reports Section */}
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
            <div className="relative w-full sm:w-auto">
              <input
                type="text"
                placeholder="Quick search items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Quick search recent items"
                className="w-full sm:w-60 min-h-[40px] bg-white border border-slate-200 rounded-xl px-3.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:border-indigo-600 shadow-soft-xs"
              />
            </div>

            {/* Segmented Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter recent reports by type"
              className="inline-flex bg-white p-1 rounded-xl border border-slate-200 shadow-soft-xs shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'all'}
                onClick={() => setActiveTab('all')}
                className={`min-h-[36px] px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                  activeTab === 'all'
                    ? 'bg-slate-900 text-white shadow-soft-xs'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                All
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'lost'}
                onClick={() => setActiveTab('lost')}
                className={`min-h-[36px] px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 ${
                  activeTab === 'lost'
                    ? 'bg-rose-600 text-white shadow-soft-xs'
                    : 'text-slate-700 hover:text-rose-700'
                }`}
              >
                Lost
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'found'}
                onClick={() => setActiveTab('found')}
                className={`min-h-[36px] px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                  activeTab === 'found'
                    ? 'bg-emerald-600 text-white shadow-soft-xs'
                    : 'text-slate-700 hover:text-emerald-700'
                }`}
              >
                Found
              </button>
            </div>

            <Link href="/browse">
              <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />} className="min-h-[40px]">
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
