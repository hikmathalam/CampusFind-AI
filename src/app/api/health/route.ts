import { NextResponse } from 'next/server';
import { connectToDatabase, isMockMode, isDatabaseConfigured } from '@/lib/db/mongodb';

export const dynamic = 'force-dynamic';

export async function GET() {
  const dbStatus = await connectToDatabase();

  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'CampusFind AI Backend',
    version: '0.1.0',
    mode: dbStatus.isMock ? 'mock' : 'mongodb',
    isMock: dbStatus.isMock,
    databaseConfigured: isDatabaseConfigured(),
    databaseConnected: dbStatus.isConnected,
  });
}
