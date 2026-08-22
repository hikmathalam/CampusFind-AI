import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { MatchClassification, ReportStatus } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  } catch {
    return dateString;
  }
}

export function formatTimeAgo(dateString: string): string {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    return formatDate(dateString);
  } catch {
    return dateString;
  }
}

export function getConfidenceBadgeColor(classification: MatchClassification | string): string {
  switch (classification) {
    case 'exact':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-1 ring-emerald-500/10';
    case 'high':
      return 'bg-indigo-50 text-indigo-700 border-indigo-200 ring-1 ring-indigo-500/10';
    case 'medium':
      return 'bg-amber-50 text-amber-700 border-amber-200 ring-1 ring-amber-500/10';
    case 'low':
    default:
      return 'bg-slate-100 text-slate-700 border-slate-200';
  }
}

export function getStatusBadgeColor(status: ReportStatus | string): string {
  switch (status) {
    case 'active':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'potential-match':
      return 'bg-purple-50 text-purple-700 border-purple-200';
    case 'resolved':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'closed':
    default:
      return 'bg-slate-100 text-slate-600 border-slate-200';
  }
}

export function getCategoryBadgeColor(category: string): string {
  switch (category) {
    case 'Electronics & Gadgets':
      return 'bg-sky-50 text-sky-700 border-sky-200';
    case 'IDs & Student Cards':
      return 'bg-rose-50 text-rose-700 border-rose-200';
    case 'Keys & Access Cards':
      return 'bg-amber-50 text-amber-800 border-amber-200';
    case 'Wallets & Bags':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'Books & Stationary':
      return 'bg-violet-50 text-violet-700 border-violet-200';
    default:
      return 'bg-slate-100 text-slate-700 border-slate-200';
  }
}
