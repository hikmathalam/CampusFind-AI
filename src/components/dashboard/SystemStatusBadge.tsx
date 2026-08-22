import React from 'react';
import { Database, ShieldCheck, Cpu } from 'lucide-react';

export interface SystemStatusBadgeProps {
  isMock?: boolean;
  dbConnected?: boolean;
}

export function SystemStatusBadge({ isMock = true, dbConnected = false }: SystemStatusBadgeProps) {
  return (
    <div className="inline-flex items-center gap-3 bg-white border border-slate-200/90 rounded-full px-3.5 py-1.5 text-xs shadow-soft-xs">
      <div className="flex items-center gap-1.5">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="font-bold text-slate-800">Campus Live</span>
      </div>

      <div className="h-3 w-px bg-slate-200" />

      <div className="flex items-center gap-1.5 text-slate-600">
        <Database className="w-3.5 h-3.5 text-amber-600" />
        <span className="font-medium text-slate-700">
          {isMock ? 'In-Memory Demo Layer' : 'MongoDB Atlas Connected'}
        </span>
      </div>

      <div className="h-3 w-px bg-slate-200 hidden sm:block" />

      <div className="hidden sm:flex items-center gap-1 text-slate-600">
        <Cpu className="w-3.5 h-3.5 text-indigo-600" />
        <span>AI Engine: </span>
        <span className="font-bold text-indigo-600">Active</span>
      </div>
    </div>
  );
}
