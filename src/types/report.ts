import { AIAnalysis } from './ai';

export type ReportType = 'lost' | 'found';

export type ItemCategory =
  | 'Electronics'
  | 'ID Cards'
  | 'Books'
  | 'Bags'
  | 'Clothing'
  | 'Accessories'
  | 'Keys'
  | 'Stationery'
  | 'Other'
  | 'Electronics & Gadgets'
  | 'Keys & Access Cards'
  | 'Wallets & Bags'
  | 'IDs & Student Cards'
  | 'Books & Stationary'
  | 'Clothing & Accessories'
  | 'Sports & Equipment'
  | 'Jewelry & Watches';

export type ReportStatus =
  | 'active'
  | 'potential-match'
  | 'resolved'
  | 'closed';

export interface Report {
  id: string;
  type: ReportType;
  itemName: string;
  category: ItemCategory | string;
  description: string;
  color: string;
  brand?: string;
  uniqueFeatures?: string;
  location: string;
  date: string; // YYYY-MM-DD
  time?: string;
  image?: string;
  images?: string[];
  status: ReportStatus;
  contactPreference?: 'email' | 'phone' | 'in_app' | string;
  contactInfo?: {
    name: string;
    email: string;
    phone?: string;
  };
  storageLocation?: string;
  userId?: string;
  userRole?: string;
  aiAnalysis?: AIAnalysis;
  createdAt: string;
  updatedAt: string;
}

export interface ReportFilterParams {
  type?: ReportType | 'all';
  category?: string;
  status?: ReportStatus | 'all';
  location?: string;
  searchQuery?: string;
  startDate?: string;
  endDate?: string;
}
