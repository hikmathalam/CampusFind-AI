import React from 'react';
import { PageHeaderSkeleton, ReportListSkeleton } from '@/components/ui/LoadingState';

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 py-6">
      <PageHeaderSkeleton />
      <ReportListSkeleton count={6} />
    </div>
  );
}
