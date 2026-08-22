import React from 'react';
import { PackageSearch } from 'lucide-react';
import { Report } from '@/types';
import { ReportCard } from './ReportCard';
import { ReportListSkeleton } from '@/components/ui/LoadingState';
import { EmptyState } from '@/components/ui/EmptyState';

export interface ReportListProps {
  reports: Report[];
  onSelectReport?: (report: Report) => void;
  isLoading?: boolean;
  onResetFilters?: () => void;
}

export function ReportList({ reports, onSelectReport, isLoading = false, onResetFilters }: ReportListProps) {
  if (isLoading) {
    return <ReportListSkeleton count={6} />;
  }

  if (reports.length === 0) {
    return (
      <EmptyState
        title="No campus items found"
        description="No lost or found items match your current search query or active category filters."
        actionLabel={onResetFilters ? "Reset Filters" : undefined}
        onAction={onResetFilters}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {reports.map((report) => (
        <ReportCard key={report.id} report={report} onSelect={onSelectReport} />
      ))}
    </div>
  );
}
