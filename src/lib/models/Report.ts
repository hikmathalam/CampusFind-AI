import mongoose, { Schema, Model } from 'mongoose';
import { Report } from '@/types';

const AIAnalysisSchema = new Schema(
  {
    categorySimilarity: { type: Number, default: 0 },
    nameSimilarity: { type: Number, default: 0 },
    descriptionSimilarity: { type: Number, default: 0 },
    colorSimilarity: { type: Number, default: 0 },
    brandSimilarity: { type: Number, default: 0 },
    featureSimilarity: { type: Number, default: 0 },
    locationSimilarity: { type: Number, default: 0 },
    timeSimilarity: { type: Number, default: 0 },
    imageSimilarity: { type: Number },
    extractedKeywords: [{ type: String }],
    detectedObjects: [
      {
        label: { type: String },
        confidence: { type: Number },
      },
    ],
    processedAt: { type: String },
  },
  { _id: false }
);

const ReportSchema = new Schema<Report>(
  {
    id: { type: String, required: true, unique: true, index: true },
    type: { type: String, enum: ['lost', 'found'], required: true, index: true },
    itemName: { type: String, required: true },
    category: { type: String, required: true, index: true },
    description: { type: String, required: true },
    color: { type: String, required: true },
    brand: { type: String },
    uniqueFeatures: { type: String },
    location: { type: String, required: true, index: true },
    date: { type: String, required: true },
    time: { type: String },
    image: { type: String },
    images: [{ type: String }],
    status: {
      type: String,
      enum: ['active', 'potential-match', 'resolved', 'closed'],
      default: 'active',
      index: true,
    },
    contactPreference: { type: String, default: 'email' },
    contactInfo: {
      name: { type: String },
      email: { type: String },
      phone: { type: String },
    },
    storageLocation: { type: String },
    userId: { type: String },
    userRole: { type: String },
    aiAnalysis: { type: AIAnalysisSchema },
  },
  {
    timestamps: true,
  }
);

export const ReportModel: Model<Report> =
  mongoose.models.Report || mongoose.model<Report>('Report', ReportSchema);

export default ReportModel;
