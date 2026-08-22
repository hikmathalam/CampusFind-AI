import { Report, Match, ReportFilterParams, ReportStatus } from '@/types';

export const MOCK_BUILDINGS = [
  'Central Library',
  'Sports Complex',
  'Cafeteria',
  'Parking Area',
  'Engineering Block',
  'Science & Technology Hall',
  'Student Union Center',
  'Main Academic Auditorium',
];

export const MOCK_REPORTS: Report[] = [
  // 1. JBL Headphones (Pair 1 - Lost & Found ~92%)
  {
    id: 'rep_lost_jbl_01',
    type: 'lost',
    itemName: 'Black JBL Headphones',
    category: 'Electronics',
    description: 'Black over-ear JBL headphones left on the second floor silent study zone near desk 12. Has a distinctive small blue circular sticker on the right ear cup.',
    color: 'Black',
    brand: 'JBL',
    uniqueFeatures: 'Blue sticker on right ear cup, slight foam wear on headband',
    location: 'Central Library (2nd Floor Silent Study Area)',
    date: '2026-08-22',
    time: '10:30 AM',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80'],
    status: 'potential-match',
    contactPreference: 'email',
    contactInfo: {
      name: 'Alex Rivera',
      email: 'alex.rivera@campus.edu',
      phone: '+1 (555) 234-9871',
    },
    userId: 'usr_001',
    userRole: 'Student',
    createdAt: '2026-08-22T10:35:00Z',
    updatedAt: '2026-08-22T10:50:00Z',
  },
  {
    id: 'rep_found_jbl_01',
    type: 'found',
    itemName: 'Black JBL Wireless Headphones',
    category: 'Electronics',
    description: 'Found a pair of black JBL wireless headphones on table 12 in Central Library 2nd floor. It has a small blue sticker on one side.',
    color: 'Black',
    brand: 'JBL',
    uniqueFeatures: 'Blue sticker on outer casing',
    location: 'Central Library (2nd Floor Table 12)',
    date: '2026-08-22',
    time: '10:45 AM',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80',
    images: ['https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80'],
    status: 'potential-match',
    contactPreference: 'in_app',
    contactInfo: {
      name: 'Library Front Desk',
      email: 'library.desk@campus.edu',
    },
    storageLocation: 'Central Library Front Desk (Desk 1 Locker A3)',
    userId: 'usr_staff_01',
    userRole: 'Staff',
    createdAt: '2026-08-22T10:48:00Z',
    updatedAt: '2026-08-22T10:50:00Z',
  },

  // 2. Samsung Water Bottle (Pair 2 - Lost & Found ~88%)
  {
    id: 'rep_lost_samsung_02',
    type: 'lost',
    itemName: 'Blue Samsung Water Bottle',
    category: 'Other',
    description: 'Metallic blue Samsung promotional insulated water bottle left by the indoor basketball court bench.',
    color: 'Blue',
    brand: 'Samsung',
    uniqueFeatures: 'White Samsung logo print, steel cap loop',
    location: 'Sports Complex (Court Bleachers)',
    date: '2026-08-21',
    time: '4:20 PM',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
    images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80'],
    status: 'potential-match',
    contactPreference: 'email',
    contactInfo: {
      name: 'Maya Lin',
      email: 'maya.lin@campus.edu',
    },
    userId: 'usr_002',
    userRole: 'Student',
    createdAt: '2026-08-21T16:25:00Z',
    updatedAt: '2026-08-21T16:40:00Z',
  },
  {
    id: 'rep_found_samsung_02',
    type: 'found',
    itemName: 'Blue Samsung Bottle',
    category: 'Other',
    description: 'Turned in reusable blue metal bottle with Samsung branding found next to bleachers in the main gym hall.',
    color: 'Blue',
    brand: 'Samsung',
    uniqueFeatures: 'White logo',
    location: 'Sports Complex (Gym Bleachers)',
    date: '2026-08-21',
    time: '4:35 PM',
    image: 'https://images.unsplash.com/photo-1589365278144-c9e705f843ba?auto=format&fit=crop&w=600&q=80',
    images: ['https://images.unsplash.com/photo-1589365278144-c9e705f843ba?auto=format&fit=crop&w=600&q=80'],
    status: 'potential-match',
    contactPreference: 'in_app',
    contactInfo: {
      name: 'Sports Desk',
      email: 'gym.desk@campus.edu',
    },
    storageLocation: 'Sports Complex Reception Lost Box',
    userId: 'usr_staff_02',
    userRole: 'Staff',
    createdAt: '2026-08-21T16:38:00Z',
    updatedAt: '2026-08-21T16:40:00Z',
  },

  // 3. Wallet Case (Pair 3 - Low Confidence ~32%)
  {
    id: 'rep_lost_wallet_03',
    type: 'lost',
    itemName: 'Black Leather Wallet',
    category: 'Bags',
    description: 'Black bi-fold leather wallet lost in the main cafeteria dining area near the pizza counter.',
    color: 'Black',
    brand: 'Fossil',
    uniqueFeatures: 'Embossed initials AR inside right fold',
    location: 'Cafeteria (Dining Area)',
    date: '2026-08-22',
    time: '1:10 PM',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
    images: ['https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80'],
    status: 'active',
    contactPreference: 'email',
    contactInfo: {
      name: 'Ryan Gomez',
      email: 'ryan.gomez@campus.edu',
    },
    userId: 'usr_003',
    userRole: 'Student',
    createdAt: '2026-08-22T13:20:00Z',
    updatedAt: '2026-08-22T13:20:00Z',
  },
  {
    id: 'rep_found_wallet_03',
    type: 'found',
    itemName: 'Brown Wallet',
    category: 'Bags',
    description: 'Found a light brown cardholder wallet in the South parking lot gravel zone near row D.',
    color: 'Brown',
    brand: 'Generic',
    uniqueFeatures: 'Contains local gym pass',
    location: 'Parking Area (Row D)',
    date: '2026-08-22',
    time: '6:00 PM',
    image: 'https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=600&q=80',
    images: ['https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=600&q=80'],
    status: 'active',
    contactPreference: 'in_app',
    storageLocation: 'Campus Security HQ Office Desk',
    userId: 'usr_staff_03',
    userRole: 'Security Officer',
    createdAt: '2026-08-22T18:15:00Z',
    updatedAt: '2026-08-22T18:15:00Z',
  },

  // 4. Student ID Card (Pair 4 - High Confidence ~95%)
  {
    id: 'rep_lost_id_04',
    type: 'lost',
    itemName: 'Student ID Card',
    category: 'ID Cards',
    description: 'Lost my official university student smart card with photo ID and library magnetic strip. Name: Sarah Jenkins.',
    color: 'White',
    brand: 'Campus University',
    uniqueFeatures: 'Engineering major badge, photo ID of Sarah Jenkins, student #9481028',
    location: 'Engineering Block (Front Entrance)',
    date: '2026-08-22',
    time: '9:15 AM',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80',
    images: ['https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80'],
    status: 'potential-match',
    contactPreference: 'email',
    contactInfo: {
      name: 'Sarah Jenkins',
      email: 'sarah.jenkins@campus.edu',
    },
    userId: 'usr_004',
    userRole: 'Student',
    createdAt: '2026-08-22T09:20:00Z',
    updatedAt: '2026-08-22T09:30:00Z',
  },
  {
    id: 'rep_found_id_04',
    type: 'found',
    itemName: 'Student ID Card',
    category: 'ID Cards',
    description: 'Found campus student card on the steps right outside the main Engineering Block lobby.',
    color: 'White',
    brand: 'Campus University',
    uniqueFeatures: 'Student ID: Sarah Jenkins (#9481028)',
    location: 'Engineering Block (Lobby Steps)',
    date: '2026-08-22',
    time: '9:25 AM',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80',
    images: ['https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80'],
    status: 'potential-match',
    contactPreference: 'in_app',
    storageLocation: 'Engineering Block Department Office (Room 102)',
    userId: 'usr_staff_04',
    userRole: 'Staff',
    createdAt: '2026-08-22T09:28:00Z',
    updatedAt: '2026-08-22T09:30:00Z',
  },

  // 5. Additional realistic reports
  {
    id: 'rep_lost_macbook_05',
    type: 'lost',
    itemName: 'MacBook Pro 14" Space Gray',
    category: 'Electronics',
    description: 'Left my laptop on the 3rd floor quiet study area desk 34B with GitHub and Next.js stickers.',
    color: 'Space Gray',
    brand: 'Apple',
    uniqueFeatures: 'GitHub & React stickers on cover, top-right scratch',
    location: 'Central Library (3rd Floor Quiet Area)',
    date: '2026-08-21',
    time: '2:30 PM',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80'],
    status: 'active',
    contactPreference: 'email',
    contactInfo: {
      name: 'Aarav Sharma',
      email: 'aarav.sharma@campus.edu',
    },
    userId: 'usr_005',
    userRole: 'Student',
    createdAt: '2026-08-21T14:45:00Z',
    updatedAt: '2026-08-21T14:45:00Z',
  },
  {
    id: 'rep_lost_keys_06',
    type: 'lost',
    itemName: 'Toyota Car Keys & Dorm FOB',
    category: 'Keys',
    description: 'Ring with 3 keys, black Toyota keyfob, and red braided lanyard.',
    color: 'Red & Black',
    brand: 'Toyota',
    uniqueFeatures: 'Red braided lanyard with silver brass fob',
    location: 'Sports Complex (Rec Gym Walkway)',
    date: '2026-08-20',
    time: '6:00 PM',
    image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=600&q=80',
    images: ['https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=600&q=80'],
    status: 'active',
    contactPreference: 'phone',
    contactInfo: {
      name: 'David Chen',
      email: 'david.chen@campus.edu',
      phone: '+1 (555) 345-6712',
    },
    userId: 'usr_006',
    userRole: 'Student',
    createdAt: '2026-08-20T18:30:00Z',
    updatedAt: '2026-08-20T18:30:00Z',
  },
  {
    id: 'rep_found_calc_07',
    type: 'found',
    itemName: 'TI-84 Plus CE Graphing Calculator',
    category: 'Electronics',
    description: 'Found Texas Instruments calculator in Room 204 after Calculus recitation.',
    color: 'Black',
    brand: 'Texas Instruments',
    uniqueFeatures: 'Yellow slide cover with engraved initials TK',
    location: 'Science & Technology Hall (Room 204)',
    date: '2026-08-22',
    time: '11:15 AM',
    image: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=600&q=80',
    images: ['https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=600&q=80'],
    status: 'active',
    contactPreference: 'in_app',
    storageLocation: 'Science & Technology Hall Dept Office (Desk 4)',
    userId: 'usr_staff_05',
    userRole: 'Teaching Assistant',
    createdAt: '2026-08-22T11:20:00Z',
    updatedAt: '2026-08-22T11:20:00Z',
  },
];

export const MOCK_MATCHES: Match[] = [
  // Match 1: JBL Headphones (~92%)
  {
    id: 'mat_jbl_92',
    lostReportId: 'rep_lost_jbl_01',
    foundReportId: 'rep_found_jbl_01',
    confidenceScore: 92,
    classification: 'exact',
    reasons: [
      'Same category: Electronics',
      'Same brand: JBL',
      'Same color: Black',
      'Similar location: Central Library',
      'Time difference: 15 minutes',
      'Similar unique feature: Blue sticker on right ear cup',
    ],
    breakdown: {
      categorySimilarity: 100,
      nameSimilarity: 95,
      descriptionSimilarity: 90,
      colorSimilarity: 100,
      brandSimilarity: 100,
      featureSimilarity: 95,
      locationSimilarity: 98,
      timeSimilarity: 100,
      imageSimilarity: 90,
      extractedKeywords: ['JBL', 'headphones', 'blue sticker', 'Central Library', 'table 12'],
    },
    lostReport: MOCK_REPORTS[0],
    foundReport: MOCK_REPORTS[1],
    createdAt: '2026-08-22T10:50:00Z',
  },

  // Match 2: Samsung Water Bottle (~88%)
  {
    id: 'mat_samsung_88',
    lostReportId: 'rep_lost_samsung_02',
    foundReportId: 'rep_found_samsung_02',
    confidenceScore: 88,
    classification: 'high',
    reasons: [
      'Same category: Other',
      'Same brand: Samsung',
      'Same color: Blue',
      'Similar location: Sports Complex',
      'Time difference: 15 minutes',
      'Similar unique feature: White logo print',
    ],
    breakdown: {
      categorySimilarity: 100,
      nameSimilarity: 92,
      descriptionSimilarity: 85,
      colorSimilarity: 100,
      brandSimilarity: 100,
      featureSimilarity: 80,
      locationSimilarity: 95,
      timeSimilarity: 100,
      imageSimilarity: 82,
      extractedKeywords: ['Samsung', 'water bottle', 'blue metallic', 'Sports Complex'],
    },
    lostReport: MOCK_REPORTS[2],
    foundReport: MOCK_REPORTS[3],
    createdAt: '2026-08-21T16:40:00Z',
  },

  // Match 3: Student ID Card (~95%)
  {
    id: 'mat_id_95',
    lostReportId: 'rep_lost_id_04',
    foundReportId: 'rep_found_id_04',
    confidenceScore: 95,
    classification: 'exact',
    reasons: [
      'Same category: ID Cards',
      'Same brand: Campus University',
      'Same color: White',
      'Similar location: Engineering Block',
      'Time difference: 10 minutes',
      'Similar unique feature: Sarah Jenkins (#9481028)',
    ],
    breakdown: {
      categorySimilarity: 100,
      nameSimilarity: 100,
      descriptionSimilarity: 95,
      colorSimilarity: 100,
      brandSimilarity: 100,
      featureSimilarity: 100,
      locationSimilarity: 100,
      timeSimilarity: 100,
      imageSimilarity: 92,
      extractedKeywords: ['Student ID', 'Sarah Jenkins', 'Engineering Block', '9481028'],
    },
    lostReport: MOCK_REPORTS[6],
    foundReport: MOCK_REPORTS[7],
    createdAt: '2026-08-22T09:30:00Z',
  },

  // Match 4: Wallet Case (Low Confidence ~32%)
  {
    id: 'mat_wallet_32',
    lostReportId: 'rep_lost_wallet_03',
    foundReportId: 'rep_found_wallet_03',
    confidenceScore: 32,
    classification: 'low',
    reasons: [
      'Mismatched color: Black vs Brown',
      'Discrepant location: Cafeteria vs Parking Area',
      'Time difference: 4 hours 50 minutes',
    ],
    breakdown: {
      categorySimilarity: 100,
      nameSimilarity: 60,
      descriptionSimilarity: 30,
      colorSimilarity: 0,
      brandSimilarity: 0,
      featureSimilarity: 20,
      locationSimilarity: 15,
      timeSimilarity: 40,
      imageSimilarity: 20,
      extractedKeywords: ['wallet', 'leather', 'Cafeteria vs Parking'],
    },
    lostReport: MOCK_REPORTS[4],
    foundReport: MOCK_REPORTS[5],
    createdAt: '2026-08-22T18:20:00Z',
  },
];

// Reusable Mock Repository & Data Service Functions
export async function getReports(filters?: ReportFilterParams): Promise<Report[]> {
  let reports = [...MOCK_REPORTS];

  if (!filters) return reports;

  if (filters.type && filters.type !== 'all') {
    reports = reports.filter((r) => r.type === filters.type);
  }

  if (filters.category && filters.category !== 'all') {
    reports = reports.filter((r) =>
      r.category.toLowerCase().includes(filters.category!.toLowerCase())
    );
  }

  if (filters.status && filters.status !== 'all') {
    reports = reports.filter((r) => r.status === filters.status);
  }

  if (filters.location && filters.location !== 'all') {
    reports = reports.filter((r) =>
      r.location.toLowerCase().includes(filters.location!.toLowerCase())
    );
  }

  if (filters.searchQuery) {
    const q = filters.searchQuery.toLowerCase();
    reports = reports.filter(
      (r) =>
        r.itemName.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.color.toLowerCase().includes(q) ||
        (r.brand && r.brand.toLowerCase().includes(q)) ||
        (r.uniqueFeatures && r.uniqueFeatures.toLowerCase().includes(q))
    );
  }

  return reports;
}

export async function getReportById(id: string): Promise<Report | null> {
  const found = MOCK_REPORTS.find((r) => r.id === id);
  return found || null;
}

export async function updateMockReportStatus(id: string, status: ReportStatus): Promise<Report | null> {
  const report = MOCK_REPORTS.find((r) => r.id === id);
  if (report) {
    report.status = status;
    report.updatedAt = new Date().toISOString();
    return { ...report };
  }
  return null;
}

export async function getLostReports(): Promise<Report[]> {
  return MOCK_REPORTS.filter((r) => r.type === 'lost');
}

export async function getFoundReports(): Promise<Report[]> {
  return MOCK_REPORTS.filter((r) => r.type === 'found');
}

export async function getMatches(): Promise<Match[]> {
  return MOCK_MATCHES.map((m) => ({
    ...m,
    lostReport: m.lostReport || MOCK_REPORTS.find((r) => r.id === m.lostReportId),
    foundReport: m.foundReport || MOCK_REPORTS.find((r) => r.id === m.foundReportId),
  }));
}

export async function getMatchById(id: string): Promise<Match | null> {
  const match = MOCK_MATCHES.find((m) => m.id === id);
  if (!match) return null;
  return {
    ...match,
    lostReport: match.lostReport || MOCK_REPORTS.find((r) => r.id === match.lostReportId),
    foundReport: match.foundReport || MOCK_REPORTS.find((r) => r.id === match.foundReportId),
  };
}

export async function createMockReport(data: Partial<Report>): Promise<Report> {
  const newReport: Report = {
    id: `rep_${data.type || 'lost'}_${Date.now()}`,
    type: data.type || 'lost',
    itemName: data.itemName || 'Untitled Item',
    category: data.category || 'Other',
    description: data.description || '',
    color: data.color || 'Unspecified',
    brand: data.brand,
    uniqueFeatures: data.uniqueFeatures,
    location: data.location || 'Central Library',
    date: data.date || new Date().toISOString().split('T')[0],
    time: data.time || '12:00 PM',
    image: data.image || data.images?.[0] || '',
    images: data.images || (data.image ? [data.image] : []),
    status: data.status || 'active',
    contactPreference: data.contactPreference || 'email',
    contactInfo: data.contactInfo || {
      name: 'Campus User',
      email: 'user@campus.edu',
    },
    storageLocation: data.storageLocation,
    userId: data.userId || 'usr_demo',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  MOCK_REPORTS.unshift(newReport);
  return newReport;
}

export interface ActivityItem {
  id: string;
  type: 'lost_reported' | 'found_reported' | 'match_detected' | 'report_resolved';
  title: string;
  description: string;
  timestamp: string;
  badgeText: string;
  badgeColor: string;
  linkUrl: string;
}

export async function getDashboardStats() {
  const totalReports = MOCK_REPORTS.length;
  const lostItems = MOCK_REPORTS.filter((r) => r.type === 'lost').length;
  const foundItems = MOCK_REPORTS.filter((r) => r.type === 'found').length;
  const potentialMatches = MOCK_MATCHES.filter((m) => m.confidenceScore >= 60).length;
  const resolvedItems = MOCK_REPORTS.filter((r) => r.status === 'resolved').length;
  const matchAccuracy = 94.2;

  return {
    totalReports,
    lostItems,
    foundItems,
    potentialMatches,
    resolvedItems,
    matchAccuracy,
  };
}

export async function getRecentActivityFeed(): Promise<ActivityItem[]> {
  const activities: ActivityItem[] = [];

  // 1. Add Match Detections
  for (const match of MOCK_MATCHES) {
    const lostName = match.lostReport?.itemName || 'Item';
    activities.push({
      id: `act_${match.id}`,
      type: 'match_detected',
      title: `New possible match found — ${match.confidenceScore}% confidence`,
      description: `${lostName} correlates strongly with turned in report.`,
      timestamp: match.createdAt,
      badgeText: `${match.confidenceScore}% Match`,
      badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
      linkUrl: `/matches/${match.id}`,
    });
  }

  // 2. Add Recent Reports
  for (const report of MOCK_REPORTS.slice(0, 6)) {
    if (report.status === 'resolved') {
      activities.push({
        id: `act_res_${report.id}`,
        type: 'report_resolved',
        title: `Report marked as resolved`,
        description: `${report.itemName} verified and returned to owner.`,
        timestamp: report.updatedAt,
        badgeText: 'Reunited',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        linkUrl: `/reports/${report.id}`,
      });
    } else if (report.type === 'lost') {
      activities.push({
        id: `act_lost_${report.id}`,
        type: 'lost_reported',
        title: `New lost item reported`,
        description: `${report.itemName} reported lost at ${report.location.split('(')[0].trim()}.`,
        timestamp: report.createdAt,
        badgeText: 'Lost Item',
        badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
        linkUrl: `/reports/${report.id}`,
      });
    } else {
      activities.push({
        id: `act_found_${report.id}`,
        type: 'found_reported',
        title: `New found item reported`,
        description: `${report.itemName} turned in at ${report.storageLocation ? report.storageLocation.split('(')[0].trim() : report.location}.`,
        timestamp: report.createdAt,
        badgeText: 'Found Item',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        linkUrl: `/reports/${report.id}`,
      });
    }
  }

  // Sort chronological descending
  return activities.sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
}
