import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface LoadingStateProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function LoadingSpinner({
  size = 'md',
  className,
}: {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-7 h-7',
    lg: 'w-10 h-10',
  };

  return (
    <Loader2
      className={cn('animate-spin text-indigo-600', sizeClasses[size], className)}
      aria-hidden="true"
    />
  );
}

export function LoadingState({
  message = 'Loading data...',
  size = 'md',
  className,
}: LoadingStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-16 px-4 space-y-4 select-none',
        className
      )}
      role="status"
      aria-live="polite"
    >
      <LoadingSpinner size={size} />
      {message && (
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider animate-pulse">
          {message}
        </p>
      )}
      <span className="sr-only">Loading...</span>
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white overflow-hidden shadow-soft-sm animate-pulse flex flex-col justify-between h-[360px]">
      <div className="h-48 bg-slate-200" />
      <div className="p-5 space-y-3">
        <div className="flex justify-between items-center">
          <div className="h-5 w-20 bg-slate-200 rounded-md" />
          <div className="h-5 w-16 bg-slate-200 rounded-md" />
        </div>
        <div className="h-6 w-3/4 bg-slate-200 rounded-lg" />
        <div className="space-y-1.5 pt-1">
          <div className="h-3.5 w-full bg-slate-200 rounded" />
          <div className="h-3.5 w-5/6 bg-slate-200 rounded" />
        </div>
        <div className="pt-2 border-t border-slate-100 flex justify-between items-center">
          <div className="h-4 w-28 bg-slate-200 rounded" />
          <div className="h-4 w-20 bg-slate-200 rounded" />
        </div>
      </div>
    </div>
  );
}

export function ReportListSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

export function MatchCardSkeleton() {
  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white overflow-hidden shadow-soft-sm animate-pulse p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div className="h-6 w-40 bg-slate-200 rounded-lg" />
        <div className="h-6 w-28 bg-slate-200 rounded-lg" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-44 bg-slate-200 rounded-2xl" />
        <div className="h-44 bg-slate-200 rounded-2xl" />
      </div>
      <div className="h-3 w-full bg-slate-200 rounded-full" />
    </div>
  );
}

export function PageHeaderSkeleton() {
  return (
    <div className="space-y-3 animate-pulse py-4">
      <div className="h-6 w-32 bg-slate-200 rounded-lg" />
      <div className="h-10 w-80 bg-slate-200 rounded-xl" />
      <div className="h-4 w-96 bg-slate-200 rounded" />
    </div>
  );
}
