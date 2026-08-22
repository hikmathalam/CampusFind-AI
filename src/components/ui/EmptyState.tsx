import React from 'react';
import { PackageOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './Button';

import Link from 'next/link';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'text-center py-16 px-6 bg-white rounded-2xl border border-slate-200/80 shadow-soft-sm my-6 max-w-lg mx-auto flex flex-col items-center',
        className
      )}
    >
      <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100/80 text-indigo-600 mb-4 shadow-soft-xs">
        {icon || <PackageOpen className="w-8 h-8 stroke-[1.75]" />}
      </div>
      <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-1.5">
        {title}
      </h3>
      <p className="text-sm text-slate-500 leading-relaxed max-w-sm mb-6">
        {description}
      </p>
      {actionLabel && actionHref && (
        <Link href={actionHref}>
          <Button variant="primary" size="md">
            {actionLabel}
          </Button>
        </Link>
      )}
      {actionLabel && !actionHref && onAction && (
        <Button variant="primary" size="md" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
