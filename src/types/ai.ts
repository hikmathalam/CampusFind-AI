export interface AIAnalysis {
  categorySimilarity: number;      // 0 to 100
  nameSimilarity: number;          // 0 to 100
  descriptionSimilarity: number;   // 0 to 100
  colorSimilarity: number;         // 0 to 100
  brandSimilarity: number;         // 0 to 100
  featureSimilarity: number;       // 0 to 100
  locationSimilarity: number;      // 0 to 100
  timeSimilarity: number;          // 0 to 100
  imageSimilarity?: number;        // 0 to 100
  extractedKeywords?: string[];
  detectedObjects?: Array<{ label: string; confidence: number }>;
  processedAt?: string;
}
