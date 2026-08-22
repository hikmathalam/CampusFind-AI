import mongoose, { Schema, Model } from 'mongoose';
import { Match } from '@/types';

const AIAnalysisSchema = new Schema(
  {
    categorySimilarity: { type: Number, required: true },
    nameSimilarity: { type: Number, required: true },
    descriptionSimilarity: { type: Number, required: true },
    colorSimilarity: { type: Number, required: true },
    brandSimilarity: { type: Number, required: true },
    featureSimilarity: { type: Number, required: true },
    locationSimilarity: { type: Number, required: true },
    timeSimilarity: { type: Number, required: true },
    imageSimilarity: { type: Number },
    extractedKeywords: [{ type: String }],
  },
  { _id: false }
);

const MatchSchema = new Schema<Match>(
  {
    id: { type: String, required: true, unique: true, index: true },
    lostReportId: { type: String, required: true, index: true },
    foundReportId: { type: String, required: true, index: true },
    confidenceScore: { type: Number, required: true, min: 0, max: 100, index: true },
    classification: {
      type: String,
      enum: ['exact', 'high', 'medium', 'low'],
      required: true,
    },
    reasons: [{ type: String }],
    breakdown: { type: AIAnalysisSchema, required: true },
  },
  {
    timestamps: true,
  }
);

export const MatchModel: Model<Match> =
  mongoose.models.Match || mongoose.model<Match>('Match', MatchSchema);

export default MatchModel;
