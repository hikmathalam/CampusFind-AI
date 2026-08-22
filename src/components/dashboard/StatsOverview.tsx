import React from 'react';
import { Package, Sparkles, CheckCircle2, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/Card';

export interface DashboardStatsProps {
  stats?: {
    activeReports?: number;
    potentialMatches?: number;
    itemsReunited?: number;
    matchAccuracy?: number;
  };
}

export function StatsOverview({ stats }: DashboardStatsProps) {
  const statCards = [
    {
      title: 'Active Reports',
      value: stats?.activeReports ?? 128,
      sub: 'Logged across campus facilities',
      icon: <Package className="w-5 h-5 text-indigo-600" />,
      iconBg: 'bg-indigo-50 border-indigo-100',
    },
    {
      title: 'Potential Matches',
      value: stats?.potentialMatches ?? 47,
      sub: 'AI cross-correlation candidates',
      icon: <Sparkles className="w-5 h-5 text-purple-600" />,
      iconBg: 'bg-purple-50 border-purple-100',
    },
    {
      title: 'Items Reunited',
      value: stats?.itemsReunited ?? 32,
      sub: 'Verified campus hand-offs',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
      iconBg: 'bg-emerald-50 border-emerald-100',
    },
    {
      title: 'Match Accuracy',
      value: `${stats?.matchAccuracy ?? 94}%`,
      sub: 'Verified item recovery precision',
      icon: <TrendingUp className="w-5 h-5 text-blue-600" />,
      iconBg: 'bg-blue-50 border-blue-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {statCards.map((card, idx) => (
        <Card
          key={idx}
          hoverEffect
          className="p-5 sm:p-6 bg-white border-slate-200/80 shadow-soft-sm hover:shadow-soft-lg transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              {card.title}
            </span>
            <div className={`p-2.5 rounded-xl border ${card.iconBg}`}>
              {card.icon}
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {card.value}
            </div>
            <p className="text-xs text-slate-500 mt-1 font-semibold">
              {card.sub}
            </p>
          </div>
        </Card>
      ))}
    </div>
  );
}
