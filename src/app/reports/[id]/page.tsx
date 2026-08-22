import React from 'react';
import Link from 'next/link';
import { MOCK_REPORTS, getReportById, getMatches } from '@/lib/mock/mock-data';
import { ReportDetailClient } from './ReportDetailClient';
import { EmptyState } from '@/components/ui/EmptyState';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function generateStaticParams() {
  return MOCK_REPORTS.map((report) => ({
    id: report.id,
  }));
}

export default async function ReportDetailPage({ params }: { params: { id: string } }) {
  const report = await getReportById(params.id);

  if (!report) {
    return (
      <div className="max-w-3xl mx-auto py-12 px-4 space-y-6">
        <Link
          href="/browse"
          className="text-xs font-bold text-slate-500 hover:text-indigo-600 flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Campus Directory
        </Link>

        <EmptyState
          title="Report Not Found"
          description={`No campus lost or found report with ID #${params.id} exists in the university database. It may have been removed or resolved.`}
          actionLabel="Browse All Campus Reports"
          actionHref="/browse"
        />
      </div>
    );
  }

  const allMatches = await getMatches();
  const reportMatches = allMatches.filter(
    (m) => m.lostReportId === report.id || m.foundReportId === report.id
  );

  return <ReportDetailClient report={report} matches={reportMatches} />;
}
