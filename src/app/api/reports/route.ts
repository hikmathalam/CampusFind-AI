import { NextRequest, NextResponse } from 'next/server';
import { getReports, createReport } from '@/lib/services/data-service';
import { ReportStatus, ReportType } from '@/types';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') as ReportType | null;
    const category = searchParams.get('category') || undefined;
    const status = searchParams.get('status') as ReportStatus | null;
    const location = searchParams.get('location') || searchParams.get('building') || undefined;
    const searchQuery = searchParams.get('q') || undefined;

    const reports = await getReports({
      type: type || undefined,
      category,
      status: status || undefined,
      location,
      searchQuery,
    });

    return NextResponse.json({
      success: true,
      count: reports.length,
      data: reports,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch reports' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const created = await createReport(body);
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create report' },
      { status: 500 }
    );
  }
}
