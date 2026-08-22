import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'purple' | 'outline' | 'blue';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
}

export function Badge({
  className,
  variant = 'default',
  size = 'md',
  dot = false,
  children,
  ...props
}: BadgeProps) {
  const base = 'inline-flex items-center font-bold rounded-full border transition-colors select-none';

  const variants = {
    default: 'bg-slate-100 text-slate-800 border-slate-300',
    primary: 'bg-indigo-50 text-indigo-900 border-indigo-300',
    blue: 'bg-blue-50 text-blue-900 border-blue-300',
    success: 'bg-emerald-50 text-emerald-900 border-emerald-300',
    warning: 'bg-amber-50 text-amber-950 border-amber-300',
    danger: 'bg-rose-50 text-rose-900 border-rose-300',
    purple: 'bg-purple-50 text-purple-900 border-purple-300',
    outline: 'bg-white text-slate-800 border-slate-300 shadow-soft-xs',
  };

  const dotColors = {
    default: 'bg-slate-500',
    primary: 'bg-indigo-600',
    blue: 'bg-blue-600',
    success: 'bg-emerald-600',
    warning: 'bg-amber-600',
    danger: 'bg-rose-600',
    purple: 'bg-purple-600',
    outline: 'bg-slate-500',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-[11px] gap-1',
    md: 'px-2.5 py-1 text-xs gap-1.5',
    lg: 'px-3 py-1.5 text-sm gap-2',
  };

  return (
    <span className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', dotColors[variant])} aria-hidden="true" />}
      {children}
    </span>
  );
}
