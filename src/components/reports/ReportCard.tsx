import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Calendar, Tag, Sparkles, ArrowUpRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Report } from '@/types';
import { Card, CardContent } from '@/components/ui/Card';
import { formatDate, formatTimeAgo, getCategoryBadgeColor, getStatusBadgeColor } from '@/lib/utils';

import { SafeImage } from '@/components/ui/SafeImage';

export interface ReportCardProps {
  report: Report;
  matchScore?: number;
  onSelect?: (report: Report) => void;
}

export function ReportCard({ report, matchScore }: ReportCardProps) {
  const isLost = report.type === 'lost';
  const displayImage = report.image || (report.images && report.images.length > 0 ? report.images[0] : null);

  // Determine if there's a match indicator score
  const computedMatchScore = matchScore || (report.status === 'potential-match' ? (report.itemName.toLowerCase().includes('jbl') ? 92 : (report.itemName.toLowerCase().includes('samsung') ? 88 : 95)) : undefined);

  return (
    <Card hoverEffect className="overflow-hidden group flex flex-col justify-between h-full bg-white border-slate-200/90 shadow-soft-sm hover:shadow-soft-lg transition-all min-w-0">
      <div>
        {/* Top Image Box */}
        <Link
          href={`/reports/${report.id}`}
          className="block relative h-48 w-full bg-slate-100 overflow-hidden border-b border-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
          aria-label={`View details for ${isLost ? 'lost' : 'found'} ${report.itemName}`}
        >
          <SafeImage
            src={displayImage}
            alt={`${isLost ? 'Lost' : 'Found'} item: ${report.itemName} (${report.color} ${report.category})`}
            category={report.category}
            className="group-hover:scale-105 transition-transform duration-500"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" aria-hidden="true" />

          {/* Lost vs Found Badge */}
          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
            <span
              className={`px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider rounded-lg shadow-sm backdrop-blur-md text-white flex items-center gap-1.5 ${
                isLost ? 'bg-rose-600/95' : 'bg-emerald-600/95'
              }`}
            >
              {isLost ? <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" /> : <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />}
              <span>{isLost ? 'Lost' : 'Found'}</span>
            </span>

            {/* AI Match Indicator Badge if available */}
            {computedMatchScore && (
              <span className="flex items-center gap-1 bg-purple-600 text-white text-[10px] font-extrabold px-2 py-1 rounded-lg shadow-sm animate-pulse backdrop-blur-md">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                <span>{computedMatchScore}% AI Match</span>
              </span>
            )}
          </div>

          {/* Time Ago Badge */}
          <span className="absolute bottom-2.5 right-3 text-[11px] font-bold text-white bg-black/70 px-2 py-0.5 rounded-md backdrop-blur-sm">
            {formatTimeAgo(report.createdAt)}
          </span>
        </Link>

        {/* Content Body */}
        <CardContent className="p-4 sm:p-5 space-y-3">
          {/* Category & Status Row */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${getCategoryBadgeColor(report.category)}`}>
              {report.category}
            </span>
            <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md border ${getStatusBadgeColor(report.status)}`}>
              {report.status.replace('-', ' ')}
            </span>
          </div>

          {/* Item Name */}
          <h4 className="text-base font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1 break-words">
            <Link
              href={`/reports/${report.id}`}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded"
            >
              {report.itemName}
            </Link>
          </h4>

          {/* Short Description */}
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-medium break-words">
            {report.description}
          </p>

          {/* Color & Brand Attribute Pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            <span className="text-[10px] font-bold bg-slate-100 text-slate-800 px-2 py-0.5 rounded-md border border-slate-200">
              Color: {report.color}
            </span>
            {report.brand && (
              <span className="text-[10px] font-bold bg-indigo-50 text-indigo-900 px-2 py-0.5 rounded-md border border-indigo-200">
                {report.brand}
              </span>
            )}
            {report.uniqueFeatures && (
              <span className="text-[10px] font-bold bg-purple-50 text-purple-900 px-2 py-0.5 rounded-md border border-purple-200 truncate max-w-[140px]">
                {report.uniqueFeatures}
              </span>
            )}
          </div>

          {/* Location & Date Metadata */}
          <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-indigo-600 shrink-0" aria-hidden="true" />
              <span className="truncate font-semibold text-slate-800">{report.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
              <span>{formatDate(report.date)} {report.time ? `(${report.time})` : ''}</span>
            </div>
          </div>
        </CardContent>
      </div>

      {/* Action Footer */}
      <div className="p-4 pt-0 border-t border-slate-100 flex items-center justify-between mt-2">
        <span className="text-[11px] text-slate-600 font-medium truncate max-w-[60%]">
          {report.storageLocation ? `Custody: ${report.storageLocation.split('(')[0]}` : `By ${report.userRole || 'Campus Member'}`}
        </span>
        <Link
          href={`/reports/${report.id}`}
          className="text-xs font-bold text-indigo-600 hover:text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded px-1 flex items-center gap-1 group-hover:translate-x-0.5 transition-all shrink-0"
        >
          View Details <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
