'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  MapPin,
  Calendar,
  Clock,
  Tag,
  AlertCircle,
} from 'lucide-react';
import { Match } from '@/types';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MatchConfidenceBadge } from './MatchConfidenceBadge';
import { MatchScoreProgress } from './MatchScoreProgress';
import { formatDate, getCategoryBadgeColor } from '@/lib/utils';
import { SafeImage } from '@/components/ui/SafeImage';

export interface MatchCardProps {
  match: Match;
  onVerify?: (matchId: string) => void;
}

export function MatchCard({ match, onVerify }: MatchCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const lost = match.lostReport;
  const found = match.foundReport;

  const lostImg = lost?.image || (lost?.images && lost.images.length > 0 ? lost.images[0] : null);
  const foundImg = found?.image || (found?.images && found.images.length > 0 ? found.images[0] : null);

  // Determine progress bar color gradient based on confidence score
  const getProgressBarGradient = (score: number) => {
    if (score >= 90) return 'from-emerald-500 via-teal-500 to-indigo-600';
    if (score >= 75) return 'from-indigo-500 via-purple-500 to-pink-500';
    if (score >= 60) return 'from-blue-500 to-amber-500';
    return 'from-slate-400 to-slate-500';
  };

  return (
    <Card className="border border-purple-200/90 bg-white overflow-hidden shadow-soft-md hover:shadow-soft-xl transition-all duration-300 rounded-3xl">
      {/* Top Banner: AI MATCH DETECTED */}
      <div className="bg-gradient-to-r from-purple-50 via-indigo-50/80 to-white border-b border-purple-100 px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center shadow-soft-xs shrink-0">
            <Sparkles className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-purple-950">
                AI Match Detected
              </span>
              <span className="text-[10px] font-bold bg-purple-200/70 text-purple-900 px-2 py-0.5 rounded-md">
                Candidate #{match.id.replace('mat_', '')}
              </span>
            </div>
            <span className="text-xs font-bold text-slate-700">
              {match.confidenceScore}% Confidence Probability
            </span>
          </div>
        </div>

        <MatchConfidenceBadge classification={match.classification} score={match.confidenceScore} />
      </div>

      <CardContent className="p-5 sm:p-7 space-y-6">
        {/* Side-by-Side Comparison on Desktop, Stacked on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* 1. LOST REPORT Column */}
          <div className="bg-rose-50/40 rounded-2xl p-4 sm:p-5 border border-rose-100/90 space-y-3.5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-rose-600 text-white text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg shadow-sm flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> Lost Report
                </span>
                <span className="text-[11px] font-semibold text-slate-500">
                  {lost ? `${formatDate(lost.date)} ${lost.time ? `• ${lost.time}` : ''}` : 'Reported'}
                </span>
              </div>

              <div className="relative h-32 w-full rounded-xl overflow-hidden bg-slate-200 border border-rose-200/80 shadow-soft-xs">
                <SafeImage
                  src={lostImg}
                  alt={lost?.itemName || 'Lost item'}
                  category={lost?.category}
                />
              </div>

              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${getCategoryBadgeColor(lost?.category || '')}`}>
                    {lost?.category || 'Category'}
                  </span>
                  {lost?.color && (
                    <span className="text-[10px] font-bold bg-white text-slate-700 px-2 py-0.5 rounded-md border border-slate-200">
                      Color: {lost.color}
                    </span>
                  )}
                </div>
                <h4 className="text-base font-extrabold text-slate-900 line-clamp-1">
                  {lost?.itemName || 'Reported Lost Item'}
                </h4>
                <p className="text-xs text-slate-600 line-clamp-2 mt-1 leading-relaxed font-medium">
                  {lost?.description}
                </p>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-rose-200/70 text-xs text-slate-700">
              <div className="flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                <span className="truncate font-semibold">{lost?.location}</span>
              </div>
              {lost?.uniqueFeatures && (
                <div className="text-[11px] text-rose-950 bg-rose-100/80 p-2 rounded-lg border border-rose-200 font-medium">
                  <strong className="font-bold">Features:</strong> {lost.uniqueFeatures}
                </div>
              )}
            </div>
          </div>

          {/* 2. FOUND REPORT Column */}
          <div className="bg-emerald-50/40 rounded-2xl p-4 sm:p-5 border border-emerald-100/90 space-y-3.5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-emerald-600 text-white text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg shadow-sm flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Found Report
                </span>
                <span className="text-[11px] font-semibold text-slate-500">
                  {found ? `${formatDate(found.date)} ${found.time ? `• ${found.time}` : ''}` : 'Turned In'}
                </span>
              </div>

              <div className="relative h-32 w-full rounded-xl overflow-hidden bg-slate-200 border border-emerald-200/80 shadow-soft-xs">
                <SafeImage
                  src={foundImg}
                  alt={found?.itemName || 'Found item'}
                  category={found?.category}
                />
              </div>

              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${getCategoryBadgeColor(found?.category || '')}`}>
                    {found?.category || 'Category'}
                  </span>
                  {found?.color && (
                    <span className="text-[10px] font-bold bg-white text-slate-700 px-2 py-0.5 rounded-md border border-slate-200">
                      Color: {found.color}
                    </span>
                  )}
                </div>
                <h4 className="text-base font-extrabold text-slate-900 line-clamp-1">
                  {found?.itemName || 'Reported Found Item'}
                </h4>
                <p className="text-xs text-slate-600 line-clamp-2 mt-1 leading-relaxed font-medium">
                  {found?.description}
                </p>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-emerald-200/70 text-xs text-slate-700">
              <div className="flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span className="truncate font-semibold">{found?.location}</span>
              </div>
              {found?.storageLocation && (
                <div className="text-[11px] text-emerald-950 bg-emerald-100/80 p-2 rounded-lg border border-emerald-200 font-medium">
                  <strong className="font-bold">Custody:</strong> {found.storageLocation}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Confidence Progress Bar */}
        <div className="space-y-1.5 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="text-slate-700 uppercase tracking-wider">AI Correlation Match Confidence</span>
            <span className="text-indigo-600 font-mono text-sm">{match.confidenceScore}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${getProgressBarGradient(match.confidenceScore)} transition-all duration-700`}
              style={{ width: `${match.confidenceScore}%` }}
            />
          </div>
        </div>

        {/* "Why does AI think these match?" Reasons Section */}
        <div className="space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>Why does AI think these match?</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {match.reasons.map((reason, i) => (
              <div
                key={i}
                className="bg-purple-50/40 border border-purple-100/80 rounded-xl p-3 text-xs flex items-start gap-2.5 shadow-soft-xs"
              >
                <CheckCircle2 className="w-4 h-4 text-purple-600 mt-0.5 shrink-0" />
                <span className="text-slate-800 text-xs leading-relaxed font-semibold">
                  {reason}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Collapsible Factor Breakdown */}
        {isExpanded && (
          <div className="pt-2 animate-in fade-in duration-200">
            <MatchScoreProgress breakdown={match.breakdown} />
          </div>
        )}

        {/* Actions Toolbar */}
        <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs font-bold text-slate-600 hover:text-indigo-600 flex items-center gap-1 transition-colors cursor-pointer"
          >
            {isExpanded ? (
              <>
                Hide Detailed Breakdown <ChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                View Full Signal Breakdown <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Link href={`/matches/${match.id}`} className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="md"
                className="w-full justify-center text-xs font-bold"
              >
                View Match Details
              </Button>
            </Link>
            <Button
              variant="primary"
              size="md"
              leftIcon={<ShieldCheck className="w-4 h-4" />}
              onClick={() => onVerify?.(match.id)}
              className="w-full sm:w-auto justify-center shadow-md shadow-indigo-600/20 text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
            >
              Verify & Claim Pass
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
