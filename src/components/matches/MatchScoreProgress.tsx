import React from 'react';
import { AIAnalysis } from '@/types';

export interface MatchScoreProgressProps {
  breakdown: AIAnalysis;
}

export function MatchScoreProgress({ breakdown }: MatchScoreProgressProps) {
  const factors = [
    { label: 'Category & Classification', score: breakdown.categorySimilarity, color: 'bg-indigo-600' },
    { label: 'Item Name & Model', score: breakdown.nameSimilarity, color: 'bg-purple-600' },
    { label: 'Campus Geolocation Proximity', score: breakdown.locationSimilarity, color: 'bg-blue-600' },
    { label: 'Brand & Color Match', score: Math.round((breakdown.brandSimilarity + breakdown.colorSimilarity) / 2), color: 'bg-emerald-600' },
    { label: 'Unique Features & Stickers', score: breakdown.featureSimilarity, color: 'bg-teal-600' },
    { label: 'Time Window Correlation', score: breakdown.timeSimilarity, color: 'bg-amber-600' },
    { label: 'Description Semantics', score: breakdown.descriptionSimilarity, color: 'bg-violet-600' },
  ];

  return (
    <div className="space-y-3 bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
      <div className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center justify-between flex-wrap gap-1">
        <span>AI Match Factor Breakdown</span>
        <span className="text-[11px] font-medium text-slate-600">Neural Semantic & Location Weights</span>
      </div>
      <div className="space-y-3">
        {factors.map((f) => (
          <div
            key={f.label}
            className="space-y-1"
            role="progressbar"
            aria-valuenow={f.score}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${f.label}: ${f.score}%`}
          >
            <div className="flex justify-between text-xs text-slate-700 font-semibold">
              <span>{f.label}</span>
              <span className="font-bold text-slate-900 font-mono">{f.score}%</span>
            </div>
            <div className="w-full bg-slate-200/80 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${f.color}`}
                style={{ width: `${f.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
