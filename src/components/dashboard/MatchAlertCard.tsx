import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, ArrowRight, MapPin, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Match } from '@/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MatchConfidenceBadge } from '@/components/matches/MatchConfidenceBadge';

import { SafeImage } from '@/components/ui/SafeImage';

export interface MatchAlertCardProps {
  match: Match;
  featured?: boolean;
}

export function MatchAlertCard({ match, featured = false }: MatchAlertCardProps) {
  const lost = match.lostReport;
  const found = match.foundReport;
  const displayImage =
    lost?.image ||
    (lost?.images && lost.images.length > 0 ? lost.images[0] : null) ||
    found?.image ||
    (found?.images && found.images.length > 0 ? found.images[0] : null);

  if (featured) {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-purple-200 bg-gradient-to-r from-purple-50 via-indigo-50/70 to-white p-6 sm:p-8 shadow-soft-md transition-all hover:shadow-soft-lg">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="relative h-20 w-20 rounded-2xl overflow-hidden bg-slate-200 border border-purple-200 shrink-0 shadow-soft-xs">
              <SafeImage
                src={displayImage}
                alt={lost?.itemName || 'Item'}
                category={lost?.category}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1 bg-purple-600 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-full shadow-sm animate-pulse">
                  <Sparkles className="w-3 h-3" /> New Possible Match Found
                </span>
                <MatchConfidenceBadge
                  classification={match.classification}
                  score={match.confidenceScore}
                />
              </div>

              <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                {lost?.itemName || 'Matching Campus Item'}
              </h3>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 font-medium">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-indigo-600" />
                  {lost?.location || 'Central Library'}
                </span>
                <span>•</span>
                <span className="text-slate-500 truncate max-w-sm">
                  {match.reasons[0] || 'High correlation detected between lost and found logs'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end md:self-center shrink-0 w-full md:w-auto">
            <Link href={`/matches/${match.id}`} className="w-full md:w-auto">
              <Button
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="w-full justify-center shadow-md shadow-indigo-600/25 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
              >
                View Match
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Card hoverEffect className="p-5 bg-white border-slate-200/90 shadow-soft-sm flex flex-col justify-between h-full">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-purple-100 text-purple-700">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-bold text-slate-800">Match Alert</span>
          </div>
          <MatchConfidenceBadge classification={match.classification} score={match.confidenceScore} />
        </div>

        <div className="flex items-start gap-3">
          <div className="relative h-14 w-14 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
            <SafeImage
              src={displayImage}
              alt={lost?.itemName || 'Item'}
              category={lost?.category}
            />
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-slate-900 line-clamp-1">
              {lost?.itemName}
            </h4>
            <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
              {lost?.location}
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed bg-slate-50 p-2 rounded-lg border border-slate-100 font-medium">
          {match.reasons[0]}
        </p>
      </div>

      <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[11px] text-slate-400 font-medium">
          Found at {found?.location}
        </span>
        <Link href={`/matches/${match.id}`}>
          <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
            View Match
          </Button>
        </Link>
      </div>
    </Card>
  );
}
