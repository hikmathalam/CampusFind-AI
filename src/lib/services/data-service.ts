import { Report, Match, ReportFilterParams } from '@/types';
import {
  getReports as getMockReports,
  getReportById as getMockReportById,
  getLostReports as getMockLostReports,
  getFoundReports as getMockFoundReports,
  getMatches as getMockMatches,
  getMatchById as getMockMatchById,
  createMockReport,
  getDashboardStats as getMockDashboardStats,
} from '@/lib/mock/mock-data';
import { connectToDatabase } from '@/lib/db/mongodb';
import { ReportModel, MatchModel } from '@/lib/models';

/**
 * Universal Data Service providing seamless fallback between MongoDB and Mock Repository
 */
export async function getReports(filters?: ReportFilterParams): Promise<Report[]> {
  const dbState = await connectToDatabase();

  if (!dbState.isMock && dbState.isConnected) {
    try {
      const query: any = {};
      if (filters?.type && filters.type !== 'all') query.type = filters.type;
      if (filters?.category && filters.category !== 'all') query.category = filters.category;
      if (filters?.status && filters.status !== 'all') query.status = filters.status;
      if (filters?.location && filters.location !== 'all') query.location = new RegExp(filters.location, 'i');
      if (filters?.searchQuery) {
        query.$or = [
          { itemName: new RegExp(filters.searchQuery, 'i') },
          { description: new RegExp(filters.searchQuery, 'i') },
          { color: new RegExp(filters.searchQuery, 'i') },
          { brand: new RegExp(filters.searchQuery, 'i') },
        ];
      }
      return await ReportModel.find(query).sort({ createdAt: -1 }).lean();
    } catch (err) {
      console.warn('MongoDB query failed, using mock data:', err);
    }
  }

  return getMockReports(filters);
}

export async function getReportById(id: string): Promise<Report | null> {
  const dbState = await connectToDatabase();

  if (!dbState.isMock && dbState.isConnected) {
    try {
      const doc = await ReportModel.findOne({ id }).lean();
      if (doc) return doc;
    } catch (err) {
      console.warn('MongoDB findOne failed, using mock data:', err);
    }
  }

  return getMockReportById(id);
}

export async function getLostReports(): Promise<Report[]> {
  return getReports({ type: 'lost' });
}

export async function getFoundReports(): Promise<Report[]> {
  return getReports({ type: 'found' });
}

export async function getMatches(): Promise<Match[]> {
  const dbState = await connectToDatabase();

  if (!dbState.isMock && dbState.isConnected) {
    try {
      const matches = await MatchModel.find().sort({ confidenceScore: -1 }).lean();
      if (matches && matches.length > 0) return matches;
    } catch (err) {
      console.warn('MongoDB match query failed, using mock data:', err);
    }
  }

  return getMockMatches();
}

export async function getMatchById(id: string): Promise<Match | null> {
  const dbState = await connectToDatabase();

  if (!dbState.isMock && dbState.isConnected) {
    try {
      const match = await MatchModel.findOne({ id }).lean();
      if (match) return match;
    } catch (err) {
      console.warn('MongoDB match lookup failed, using mock data:', err);
    }
  }

  return getMockMatchById(id);
}

export async function createReport(data: Partial<Report>): Promise<Report> {
  const dbState = await connectToDatabase();

  if (!dbState.isMock && dbState.isConnected) {
    try {
      const reportId = `rep_${data.type || 'lost'}_${Date.now()}`;
      const newDoc = await ReportModel.create({
        ...data,
        id: reportId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      return newDoc.toObject();
    } catch (err) {
      console.warn('MongoDB create failed, saving to mock data:', err);
    }
  }

  return createMockReport(data);
}

export async function getDashboardStats() {
  return getMockDashboardStats();
}
