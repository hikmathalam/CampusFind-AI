'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Search, AlertCircle, CheckCircle2, SlidersHorizontal, Sparkles, ArrowUpDown } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { ReportFilters, SortOption, DateFilterOption, ConfidenceFilterOption } from '@/components/reports/ReportFilters';
import { ReportCard } from '@/components/reports/ReportCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { CardSkeleton } from '@/components/ui/LoadingState';
import { Button } from '@/components/ui/Button';
import { MOCK_REPORTS, MOCK_MATCHES } from '@/lib/mock/mock-data';
import { ReportType, Report } from '@/types';

export default function BrowseDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<ReportType | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBuilding, setSelectedBuilding] = useState('all');
  const [selectedDate, setSelectedDate] = useState<DateFilterOption>('all');
  const [selectedConfidence, setSelectedConfidence] = useState<ConfidenceFilterOption>('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedSort, setSelectedSort] = useState<SortOption>('newest');
  const [isLoading, setIsLoading] = useState(false);

  // Map matches to find match scores for reports
  const reportMatchScores = useMemo(() => {
    const map = new Map<string, number>();
    MOCK_MATCHES.forEach((m) => {
      map.set(m.lostReportId, m.confidenceScore);
      map.set(m.foundReportId, m.confidenceScore);
    });
    return map;
  }, []);

  // Filter and sort items
  const filteredAndSortedReports = useMemo(() => {
    let result = MOCK_REPORTS.filter((r) => {
      // 1. Type Filter
      if (selectedType !== 'all' && r.type !== selectedType) return false;

      // 2. Category Filter
      if (selectedCategory !== 'all') {
        const catMatch =
          r.category.toLowerCase() === selectedCategory.toLowerCase() ||
          r.category.toLowerCase().includes(selectedCategory.toLowerCase());
        if (!catMatch) return false;
      }

      // 3. Location Filter
      if (
        selectedBuilding !== 'all' &&
        !r.location.toLowerCase().includes(selectedBuilding.toLowerCase())
      ) {
        return false;
      }

      // 4. Status Filter
      if (selectedStatus !== 'all' && r.status !== selectedStatus) {
        return false;
      }

      // 5. Match Confidence Filter
      if (selectedConfidence === 'has_match') {
        if (!reportMatchScores.has(r.id) && r.status !== 'potential-match') return false;
      } else if (selectedConfidence === 'high_match') {
        const score = reportMatchScores.get(r.id) || 0;
        if (score < 85) return false;
      }

      // 6. Date Filter
      if (selectedDate !== 'all') {
        const reportDate = new Date(r.date).getTime();
        const now = new Date('2026-08-22').getTime();
        const diffDays = (now - reportDate) / (1000 * 60 * 60 * 24);

        if (selectedDate === 'today' && diffDays > 1) return false;
        if (selectedDate === '3days' && diffDays > 3) return false;
        if (selectedDate === 'week' && diffDays > 7) return false;
        if (selectedDate === 'month' && diffDays > 30) return false;
      }

      // 7. Dynamic Text Search Query across all fields
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesName = r.itemName.toLowerCase().includes(q);
        const matchesDesc = r.description.toLowerCase().includes(q);
        const matchesCat = r.category.toLowerCase().includes(q);
        const matchesLoc = r.location.toLowerCase().includes(q);
        const matchesColor = r.color.toLowerCase().includes(q);
        const matchesBrand = r.brand ? r.brand.toLowerCase().includes(q) : false;
        const matchesFeatures = r.uniqueFeatures ? r.uniqueFeatures.toLowerCase().includes(q) : false;

        if (
          !matchesName &&
          !matchesDesc &&
          !matchesCat &&
          !matchesLoc &&
          !matchesColor &&
          !matchesBrand &&
          !matchesFeatures
        ) {
          return false;
        }
      }

      return true;
    });

    // Sort Results
    result.sort((a, b) => {
      if (selectedSort === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (selectedSort === 'oldest') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (selectedSort === 'confidence') {
        const scoreA = reportMatchScores.get(a.id) || 0;
        const scoreB = reportMatchScores.get(b.id) || 0;
        return scoreB - scoreA;
      }
      if (selectedSort === 'relevance' && searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const scoreItem = (item: Report) => {
          let score = 0;
          if (item.itemName.toLowerCase() === q) score += 100;
          else if (item.itemName.toLowerCase().includes(q)) score += 50;
          if (item.brand?.toLowerCase().includes(q)) score += 30;
          if (item.category.toLowerCase().includes(q)) score += 20;
          if (item.description.toLowerCase().includes(q)) score += 10;
          return score;
        };
        return scoreItem(b) - scoreItem(a);
      }
      return 0;
    });

    return result;
  }, [
    searchQuery,
    selectedType,
    selectedCategory,
    selectedBuilding,
    selectedDate,
    selectedConfidence,
    selectedStatus,
    selectedSort,
    reportMatchScores,
  ]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedType('all');
    setSelectedCategory('all');
    setSelectedBuilding('all');
    setSelectedDate('all');
    setSelectedConfidence('all');
    setSelectedStatus('all');
    setSelectedSort('newest');
  };

  return (
    <div className="space-y-8 py-2">
      <PageHeader
        breadcrumbs={[
          { label: 'Dashboard', href: '/' },
          { label: 'Campus Directory' },
        ]}
        badgeText="Real-Time Feed"
        badgeVariant="primary"
        title="Explore Campus Lost & Found Feed"
        subtitle="Search across all active lost reports and turned-in items logged across university libraries, academic halls, labs, and recreation centers."
        actions={
          <div className="flex items-center gap-2.5">
            <Link href="/report/lost">
              <Button
                variant="danger"
                size="sm"
                leftIcon={<AlertCircle className="w-4 h-4" />}
                className="shadow-sm shadow-rose-600/20"
              >
                Report Lost
              </Button>
            </Link>
            <Link href="/report/found">
              <Button
                variant="success"
                size="sm"
                leftIcon={<CheckCircle2 className="w-4 h-4" />}
                className="shadow-sm shadow-emerald-600/20"
              >
                Report Found
              </Button>
            </Link>
          </div>
        }
      />

      {/* Advanced Filter and Real-Time Search Bar */}
      <ReportFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedBuilding={selectedBuilding}
        onBuildingChange={setSelectedBuilding}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        selectedConfidence={selectedConfidence}
        onConfidenceChange={setSelectedConfidence}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        selectedSort={selectedSort}
        onSortChange={setSelectedSort}
        onReset={handleReset}
        totalCount={MOCK_REPORTS.length}
        filteredCount={filteredAndSortedReports.length}
      />

      {/* Results Header Count & Sort Indicator */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-b border-slate-200/80 pb-3">
        <div className="text-sm font-extrabold text-slate-900">
          Showing <span className="text-indigo-600">{filteredAndSortedReports.length}</span> of{' '}
          {MOCK_REPORTS.length} campus items
        </div>

        <div className="text-xs text-slate-500 font-medium">
          Sorted by: <span className="font-bold text-slate-800 capitalize">{selectedSort.replace('_', ' ')}</span>
        </div>
      </div>

      {/* Reports Grid or Empty State */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : filteredAndSortedReports.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedReports.map((report) => (
            <ReportCard
              key={report.id}
              report={report}
              matchScore={reportMatchScores.get(report.id)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No campus items match your search"
          description="We couldn't find any lost or found items matching your current filters and search query. Try broadening your keywords or clearing filters."
          actionLabel="Clear All Filters"
          onAction={handleReset}
        />
      )}
    </div>
  );
}
