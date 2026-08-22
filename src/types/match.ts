import { AIAnalysis } from './ai';
import { Report } from './report';

export type MatchClassification = 'exact' | 'high' | 'medium' | 'low';

export interface Match {
  id: string;
  lostReportId: string;
  foundReportId: string;
  confidenceScore: number; // 0 to 100
  classification: MatchClassification;
  reasons: string[];
  breakdown: AIAnalysis;
  lostReport?: Report;
  foundReport?: Report;
  createdAt: string;
  updatedAt?: string;
}
