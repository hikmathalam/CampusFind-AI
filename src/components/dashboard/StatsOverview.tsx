import React from 'react';
import { Package, Sparkles, CheckCircle2, AlertCircle, Compass, Check } from 'lucide-react';
import { Card } from '@/components/ui/Card';

export interface DashboardStatsProps {
  stats: {
    totalReports: number;
    lostItems: number;
    foundItems: number;
    potentialMatches: number;
    resolvedItems: number;
    matchAccuracy?: number;
  };
}

export function StatsOverview({ stats }: DashboardStatsProps) {
  const statCards = [
    {
      title: 'Total Reports',
      value: stats.totalReports,
      sub: `${stats.lostItems} Lost • ${stats.foundItems} Found`,
      icon: <Package className="w-5 h-5 text-indigo-600" />,
      iconBg: 'bg-indigo-50 border-indigo-100',
      badge: 'Live Directory',
    },
    {
      title: 'Lost Items',
      value: stats.lostItems,
      sub: 'Awaiting recovery',
      icon: <AlertCircle className="w-5 h-5 text-rose-600" />,
      iconBg: 'bg-rose-50 border-rose-100',
      badge: 'Active Searches',
    },
    {
      title: 'Found Items',
      value: stats.foundItems,
      sub: 'Safely held at campus desks',
      icon: <Compass className="w-5 h-5 text-emerald-600" />,
      iconBg: 'bg-emerald-50 border-emerald-100',
      badge: 'In Custody',
    },
    {
      title: 'Potential Matches',
      value: stats.potentialMatches,
      sub: 'AI cross-correlation candidates',
      icon: <Sparkles className="w-5 h-5 text-purple-600" />,
      iconBg: 'bg-purple-50 border-purple-100',
      badge: 'AI Detected',
    },
    {
      title: 'Resolved Items',
      value: stats.resolvedItems,
      sub: 'Successfully reunited with owners',
      icon: <CheckCircle2 className="w-5 h-5 text-teal-600" />,
      iconBg: 'bg-teal-50 border-teal-100',
      badge: 'Reunited',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
      {statCards.map((card, idx) => (
        <Card
          key={idx}
          hoverEffect
          className="p-4 sm:p-5 bg-white border-slate-200/80 shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider">
                {card.title}
              </span>
              <div className={`p-2 rounded-xl border ${card.iconBg}`}>
                {card.icon}
              </div>
            </div>
            <div className="mt-3">
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-mono">
                {card.value}
              </div>
              <p className="text-[11px] text-slate-500 mt-1 font-semibold line-clamp-1">
                {card.sub}
              </p>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
              {card.badge}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </Card>
      ))}
    </div>
  );
}
