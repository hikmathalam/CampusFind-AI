import { NextRequest, NextResponse } from 'next/server';
import { getMatches } from '@/lib/services/data-service';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const matches = await getMatches();
    return NextResponse.json({
      success: true,
      count: matches.length,
      data: matches,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch matches' },
      { status: 500 }
    );
  }
}
