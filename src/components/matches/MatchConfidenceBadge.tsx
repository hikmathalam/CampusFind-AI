import React from 'react';
import { Sparkles, CheckCheck, AlertTriangle } from 'lucide-react';
import { MatchClassification } from '@/types';
import { getConfidenceBadgeColor } from '@/lib/utils';

export interface MatchConfidenceBadgeProps {
  classification: MatchClassification | string;
  score: number;
}

export function MatchConfidenceBadge({ classification, score }: MatchConfidenceBadgeProps) {
  const getIcon = () => {
    switch (classification) {
      case 'exact':
        return <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />;
      case 'high':
        return <Sparkles className="w-3.5 h-3.5 text-indigo-600" />;
      case 'medium':
        return <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />;
      default:
        return <AlertTriangle className="w-3.5 h-3.5 text-slate-500" />;
    }
  };

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold shadow-soft-xs ${getConfidenceBadgeColor(
        classification
      )}`}
    >
      {getIcon()}
      <span>{score}% Match</span>
      <span className="opacity-70 font-semibold uppercase text-[10px]">
        ({classification})
      </span>
    </div>
  );
}
