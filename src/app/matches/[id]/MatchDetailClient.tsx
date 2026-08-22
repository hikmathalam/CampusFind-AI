'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  MapPin,
  Calendar,
  Clock,
  AlertCircle,
  QrCode,
  Mail,
  Phone,
  MessageSquare,
  XCircle,
  Check,
  ExternalLink,
  Lock,
  Tag,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { MatchConfidenceBadge } from '@/components/matches/MatchConfidenceBadge';
import { Match } from '@/types';
import { formatDate, getCategoryBadgeColor } from '@/lib/utils';
import { useToast } from '@/components/ui/Toast';
import { SafeImage } from '@/components/ui/SafeImage';

export function MatchDetailClient({ match }: { match: Match }) {
  const router = useRouter();
  const { success, warning, error: toastError } = useToast();

  // Local Match Status States
  const [matchStatus, setMatchStatus] = useState<'pending' | 'resolved' | 'dismissed'>('pending');
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [resolveModalOpen, setResolveModalOpen] = useState(false);
  const [dismissModalOpen, setDismissModalOpen] = useState(false);

  // Form States inside Modals
  const [contactMessage, setContactMessage] = useState(
    `Hello, I believe the ${match.foundReport?.itemName || 'item'} found at ${match.foundReport?.location || 'campus'} matches your lost report #${match.lostReportId}. Please let me know how to coordinate verification!`
  );
  const [dismissReason, setDismissReason] = useState('different_item');
  const [pickupPassId, setPickupPassId] = useState('');

  const lost = match.lostReport;
  const found = match.foundReport;
  const lostImg = lost?.image || (lost?.images && lost.images.length > 0 ? lost.images[0] : null);
  const foundImg = found?.image || (found?.images && found.images.length > 0 ? found.images[0] : null);

  // Classification display title
  const getClassificationTitle = (score: number) => {
    if (score >= 90) return 'Very Strong Match';
    if (score >= 75) return 'Strong Match';
    if (score >= 60) return 'Possible Match';
    return 'Low Match';
  };

  // Generate dynamic natural language explanation
  const generateDynamicExplanation = () => {
    const itemName = lost?.itemName || 'items';
    const location = lost?.location?.split('(')[0]?.trim() || 'campus';
    const color = lost?.color?.toLowerCase() || '';
    const brand = lost?.brand || '';
    const feature = lost?.uniqueFeatures || found?.uniqueFeatures;

    if (match.confidenceScore >= 90) {
      if (itemName.toLowerCase().includes('id') || itemName.toLowerCase().includes('card')) {
        return `These reports represent a verified identity match for ${lost?.description?.includes('Sarah') ? 'student Sarah Jenkins' : itemName} at ${location}. The timestamps and location correlation indicate this item was turned in within minutes of loss.`;
      }
      return `These reports are likely related because both describe ${color ? `${color} ` : ''}${brand ? `${brand} ` : ''}${itemName.toLowerCase()} found/lost in ${location} within a very close timeframe. ${feature ? `The distinguishing feature "${feature}" mentioned in the report is a strong identifying correlation.` : 'Both physical specifications and location details align strongly.'}`;
    }

    if (match.confidenceScore >= 75) {
      return `These reports share high similarity as both specify a ${color ? `${color} ` : ''}${brand ? `${brand} ` : ''}${itemName.toLowerCase()} logged around ${location} with matching category and physical properties.`;
    }

    if (match.confidenceScore < 60) {
      return `These reports have low correlation due to mismatched attributes (e.g. ${lost?.color || 'unmatched'} color vs ${found?.color || 'unmatched'} color) and conflicting campus locations (${lost?.location} vs ${found?.location}).`;
    }

    return `These reports have possible correlation based on general campus location and category similarities, though some physical details differ.`;
  };

  // Signal breakdown array for progress bars
  const signalBreakdown = [
    { label: 'Category similarity', score: match.breakdown.categorySimilarity, color: 'bg-indigo-600' },
    { label: 'Description similarity', score: match.breakdown.descriptionSimilarity, color: 'bg-violet-600' },
    { label: 'Location similarity', score: match.breakdown.locationSimilarity, color: 'bg-blue-600' },
    { label: 'Time proximity', score: match.breakdown.timeSimilarity, color: 'bg-amber-500' },
    { label: 'Unique feature similarity', score: match.breakdown.featureSimilarity, color: 'bg-cyan-600' },
    { label: 'Name similarity', score: match.breakdown.nameSimilarity, color: 'bg-purple-600' },
    { label: 'Color similarity', score: match.breakdown.colorSimilarity, color: 'bg-emerald-600' },
    { label: 'Brand similarity', score: match.breakdown.brandSimilarity, color: 'bg-pink-600' },
  ];

  // Action Handlers
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setContactModalOpen(false);
    success(
      'Message Sent to Reporter!',
      `Your verification inquiry was delivered to ${lost?.contactInfo?.email || 'the reporter email'}.`
    );
  };

  const handleResolveMatch = () => {
    const generatedPass = `PASS-CF-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    setPickupPassId(generatedPass);
    setMatchStatus('resolved');
    setResolveModalOpen(false);
    success(
      'Match Marked as Resolved!',
      `Ownership verified. Official Campus Pickup Pass ${generatedPass} is now active.`
    );
  };

  const handleDismissMatch = () => {
    setMatchStatus('dismissed');
    setDismissModalOpen(false);
    warning(
      'Match Candidate Dismissed',
      `Match #${match.id} has been deprioritized and removed from active alerts.`
    );
    setTimeout(() => {
      router.push('/matches');
    }, 1200);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-2">
      {/* Back Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/matches"
          className="text-xs font-bold text-slate-500 hover:text-indigo-600 flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to AI Matches
        </Link>
        <span className="text-xs font-mono text-slate-400">
          Match Correlation ID: #{match.id}
        </span>
      </div>

      {/* 1. Top Banner: AI MATCH DETECTED */}
      <div className="rounded-3xl border border-purple-200 bg-gradient-to-r from-purple-50 via-indigo-50/70 to-white p-6 sm:p-8 shadow-soft-md space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-purple-600 text-white shadow-soft-xs">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xs font-black uppercase tracking-wider text-purple-950">
                AI Match Detected
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {getClassificationTitle(match.confidenceScore)}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Multi-signal neural algorithm calculated an overall confidence probability of{' '}
              <strong className="text-purple-900 font-extrabold">{match.confidenceScore}%</strong>.
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
            <MatchConfidenceBadge classification={match.classification} score={match.confidenceScore} />
            <span className="text-[11px] font-bold text-slate-500">
              Status: <span className="capitalize font-black text-slate-900">{matchStatus}</span>
            </span>
          </div>
        </div>

        {/* Overall Confidence Progress Bar */}
        <div className="space-y-1.5 pt-2">
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="text-slate-700 uppercase tracking-wider">Overall Confidence: {match.confidenceScore}%</span>
            <span className="text-purple-700 font-bold">{getClassificationTitle(match.confidenceScore)}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden border border-purple-100">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${
                match.confidenceScore >= 90
                  ? 'from-emerald-500 via-teal-500 to-indigo-600'
                  : match.confidenceScore >= 75
                  ? 'from-indigo-500 via-purple-500 to-pink-500'
                  : 'from-blue-500 to-amber-500'
              } transition-all duration-700`}
              style={{ width: `${match.confidenceScore}%` }}
            />
          </div>
        </div>
      </div>

      {/* 2. Resolved Success Pass Alert (if marked as resolved) */}
      {matchStatus === 'resolved' && (
        <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-200 shadow-soft-sm flex flex-col sm:flex-row items-center justify-between gap-4 animate-in fade-in">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-emerald-600 text-white shadow-soft-xs shrink-0">
              <QrCode className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                Official Campus Recovery Pass Active
              </span>
              <h3 className="text-lg font-extrabold text-emerald-950 font-mono">
                {pickupPassId || 'PASS-CF-2026-99428'}
              </h3>
              <p className="text-xs text-emerald-800 font-medium">
                Present this digital pass at {found?.storageLocation || 'the campus drop-off desk'} to retrieve item.
              </p>
            </div>
          </div>
          <Button
            variant="success"
            size="sm"
            leftIcon={<Check className="w-4 h-4" />}
            onClick={() => window.print()}
          >
            Print Recovery Pass
          </Button>
        </div>
      )}

      {/* 3. Two-Column Side-by-Side Comparison (Desktop) / Stacked (Mobile) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* LEFT COLUMN: LOST REPORT */}
        <Card className="bg-white border-rose-200/90 shadow-soft-md overflow-hidden flex flex-col justify-between">
          <div>
            <div className="bg-rose-50 px-6 py-4 border-b border-rose-100 flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-rose-600" /> LEFT: Lost Report
              </span>
              <span className="text-xs text-rose-700 font-bold">
                ID: #{lost?.id}
              </span>
            </div>

            <CardContent className="p-6 sm:p-7 space-y-5">
              {/* Photo */}
              <div className="relative h-48 sm:h-56 w-full rounded-2xl overflow-hidden bg-slate-100 border border-rose-100 shadow-soft-xs">
                <SafeImage
                  src={lostImg}
                  alt={lost?.itemName || 'Lost item'}
                  category={lost?.category}
                />
              </div>

              {/* Title & Category */}
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${getCategoryBadgeColor(lost?.category || '')}`}>
                    {lost?.category}
                  </span>
                  <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 border border-rose-200">
                    Lost
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">{lost?.itemName}</h3>
              </div>

              {/* Comparison Attributes Grid */}
              <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 text-xs">
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Color</span>
                  <span className="font-bold text-slate-900">{lost?.color}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Brand</span>
                  <span className="font-bold text-slate-900">{lost?.brand || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Date Lost</span>
                  <span className="font-semibold text-slate-800">{lost ? formatDate(lost.date) : ''}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Time Lost</span>
                  <span className="font-semibold text-slate-800">{lost?.time || 'Approximate'}</span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                  Description
                </span>
                <p className="text-xs text-slate-700 leading-relaxed bg-rose-50/30 p-3 rounded-xl border border-rose-100 font-medium">
                  {lost?.description}
                </p>
              </div>

              {/* Location */}
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                  Location Lost
                </span>
                <div className="flex items-center gap-2 text-xs text-slate-800 font-semibold">
                  <MapPin className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{lost?.location}</span>
                </div>
              </div>

              {/* Unique Features */}
              {lost?.uniqueFeatures && (
                <div className="p-3 bg-rose-100/70 rounded-xl border border-rose-200 text-xs">
                  <span className="font-bold text-rose-900 block text-[11px] uppercase mb-0.5">
                    Unique Features & Stickers:
                  </span>
                  <span className="font-semibold text-rose-950">{lost.uniqueFeatures}</span>
                </div>
              )}
            </CardContent>
          </div>

          <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">
              Reporter: {lost?.contactInfo?.name || 'Student'}
            </span>
            <Link
              href={`/reports/${lost?.id}`}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
            >
              Full Report <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Card>

        {/* RIGHT COLUMN: FOUND REPORT */}
        <Card className="bg-white border-emerald-200/90 shadow-soft-md overflow-hidden flex flex-col justify-between">
          <div>
            <div className="bg-emerald-50 px-6 py-4 border-b border-emerald-100 flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> RIGHT: Found Report
              </span>
              <span className="text-xs text-emerald-700 font-bold">
                ID: #{found?.id}
              </span>
            </div>

            <CardContent className="p-6 sm:p-7 space-y-5">
              {/* Photo */}
              <div className="relative h-48 sm:h-56 w-full rounded-2xl overflow-hidden bg-slate-100 border border-emerald-100 shadow-soft-xs">
                <SafeImage
                  src={foundImg}
                  alt={found?.itemName || 'Found item'}
                  category={found?.category}
                />
              </div>

              {/* Title & Category */}
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${getCategoryBadgeColor(found?.category || '')}`}>
                    {found?.category}
                  </span>
                  <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200">
                    Found
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">{found?.itemName}</h3>
              </div>

              {/* Comparison Attributes Grid */}
              <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 text-xs">
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Color</span>
                  <span className="font-bold text-slate-900">{found?.color}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Brand</span>
                  <span className="font-bold text-slate-900">{found?.brand || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Date Found</span>
                  <span className="font-semibold text-slate-800">{found ? formatDate(found.date) : ''}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Time Found</span>
                  <span className="font-semibold text-slate-800">{found?.time || 'Approximate'}</span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                  Description
                </span>
                <p className="text-xs text-slate-700 leading-relaxed bg-emerald-50/30 p-3 rounded-xl border border-emerald-100 font-medium">
                  {found?.description}
                </p>
              </div>

              {/* Location */}
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                  Location Where Found
                </span>
                <div className="flex items-center gap-2 text-xs text-slate-800 font-semibold">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{found?.location}</span>
                </div>
              </div>

              {/* Storage Custody */}
              {found?.storageLocation && (
                <div className="p-3 bg-emerald-100/70 rounded-xl border border-emerald-200 text-xs">
                  <span className="font-bold text-emerald-900 block text-[11px] uppercase mb-0.5">
                    Current Secure Storage Desk:
                  </span>
                  <span className="font-semibold text-emerald-950">{found.storageLocation}</span>
                </div>
              )}
            </CardContent>
          </div>

          <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">
              Custody: {found?.storageLocation ? found.storageLocation.split('(')[0] : 'Campus Desk'}
            </span>
            <Link
              href={`/reports/${found?.id}`}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
            >
              Full Report <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Card>
      </div>

      {/* 4. AI Analysis & Signal Breakdown Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: AI Signal Breakdown */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6 sm:p-7 bg-white border-slate-200/90 shadow-soft-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" /> AI Analysis & Signal Breakdown
              </h3>
              <span className="text-xs font-bold font-mono text-purple-700">
                Confidence: {match.confidenceScore}%
              </span>
            </div>

            {/* Individual Signal Progress Bars */}
            <div className="space-y-3">
              {signalBreakdown.map((signal) => (
                <div key={signal.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <span>{signal.label}</span>
                    <span className="font-bold text-slate-900 font-mono">{signal.score}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200/60">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${signal.color}`}
                      style={{ width: `${signal.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* 5. "Why this may be a match" Natural Language Section */}
          <Card className="p-6 sm:p-7 bg-gradient-to-br from-indigo-50/60 via-white to-purple-50/40 border-indigo-100/90 shadow-soft-sm space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600" /> Why this may be a match
            </h3>

            {/* Natural-Language Paragraph Generated from Actual Match Data */}
            <p className="text-sm text-slate-700 leading-relaxed font-medium bg-white/90 p-4 rounded-2xl border border-indigo-100 shadow-soft-xs">
              {generateDynamicExplanation()}
            </p>

            {/* Supported Reason Pills */}
            <div className="space-y-2 pt-1">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Supported Match Evidence:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {match.reasons.map((reason, idx) => (
                  <div
                    key={idx}
                    className="bg-white/90 border border-slate-200/80 rounded-xl p-3 text-xs flex items-start gap-2 shadow-soft-xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-slate-800 text-xs font-semibold leading-relaxed">
                      {reason}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Right Col: Action Controls ("Contact Reporter", "Mark as Resolved", "Not a Match") */}
        <div className="space-y-6">
          <Card className="p-6 bg-white border-slate-200/90 shadow-soft-sm space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
              Match Action Controls
            </h3>

            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Review details carefully. Contact the reporter to ask secret ownership questions or mark as verified.
            </p>

            <div className="space-y-2.5 pt-2">
              {/* 1. Contact Reporter */}
              <Button
                variant="primary"
                size="md"
                leftIcon={<Mail className="w-4 h-4" />}
                onClick={() => setContactModalOpen(true)}
                className="w-full justify-center text-xs font-bold shadow-md shadow-indigo-600/20"
              >
                Contact Reporter
              </Button>

              {/* 2. Mark as Resolved */}
              <Button
                variant="success"
                size="md"
                leftIcon={<CheckCircle2 className="w-4 h-4" />}
                onClick={() => setResolveModalOpen(true)}
                className="w-full justify-center text-xs font-bold shadow-md shadow-emerald-600/20"
              >
                Mark as Resolved
              </Button>

              {/* 3. Not a Match */}
              <Button
                variant="ghost"
                size="md"
                leftIcon={<XCircle className="w-4 h-4" />}
                onClick={() => setDismissModalOpen(true)}
                className="w-full justify-center text-xs font-bold text-slate-500 hover:text-rose-600"
              >
                Not a Match
              </Button>
            </div>
          </Card>

          {/* Contact Preference Box */}
          <Card className="p-6 bg-slate-50 border-slate-200/80 rounded-2xl space-y-3 text-xs">
            <span className="font-bold text-slate-900 uppercase tracking-wider block">
              Configured Contact Preference
            </span>
            <div className="flex items-center gap-2.5 text-slate-700">
              <div className="p-2 rounded-xl bg-white border border-slate-200 text-indigo-600">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold block text-slate-900">
                  {lost?.contactPreference === 'phone' ? 'Phone SMS' : 'University Email'}
                </span>
                <span className="text-[11px] text-slate-500">
                  {lost?.contactInfo?.email || 'alex.rivera@campus.edu'}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* ========================================================= */}
      {/* MODAL 1: CONTACT REPORTER */}
      {/* ========================================================= */}
      <Modal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        title="Contact Lost Item Reporter"
        description={`Send a verified coordination note to ${lost?.contactInfo?.name || 'the student'} (${lost?.contactInfo?.email || 'alex.rivera@campus.edu'}).`}
      >
        <form onSubmit={handleSendMessage} className="space-y-4 pt-2">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
            <span className="font-bold text-slate-700 block">Item in Question:</span>
            <span className="text-slate-900 font-semibold">{lost?.itemName} (Lost at {lost?.location})</span>
          </div>

          <Textarea
            label="Your Message / Verification Question *"
            value={contactMessage}
            onChange={(e) => setContactMessage(e.target.value)}
            rows={4}
            required
          />

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <Button variant="ghost" size="sm" onClick={() => setContactModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit" leftIcon={<Mail className="w-3.5 h-3.5" />}>
              Send Verified Note
            </Button>
          </div>
        </form>
      </Modal>

      {/* ========================================================= */}
      {/* MODAL 2: MARK AS RESOLVED */}
      {/* ========================================================= */}
      <Modal
        isOpen={resolveModalOpen}
        onClose={() => setResolveModalOpen(false)}
        title="Confirm Ownership & Resolve Match"
        description="Marking this match as resolved will generate an encrypted campus recovery pass and archive both reports."
      >
        <div className="space-y-4 pt-2">
          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs space-y-2 text-emerald-950 font-medium">
            <div className="flex items-center gap-2 font-bold text-emerald-900">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>Safe Hand-Off Verification</span>
            </div>
            <p>
              Please ensure the student presents matching university photo ID and can confirm distinctive markings ({lost?.uniqueFeatures || 'described features'}) before releasing custody.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <Button variant="ghost" size="sm" onClick={() => setResolveModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="success"
              size="sm"
              leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
              onClick={handleResolveMatch}
            >
              Confirm & Generate Pickup Pass
            </Button>
          </div>
        </div>
      </Modal>

      {/* ========================================================= */}
      {/* MODAL 3: NOT A MATCH (DISMISS) */}
      {/* ========================================================= */}
      <Modal
        isOpen={dismissModalOpen}
        onClose={() => setDismissModalOpen(false)}
        title="Dismiss Match Candidate"
        description="Are you sure these two reports do not represent the same item? This candidate will be deprioritized from active alerts."
      >
        <div className="space-y-4 pt-2">
          <div className="space-y-2 text-xs">
            <label className="font-bold text-slate-800 block">Reason for Dismissal:</label>
            <select
              value={dismissReason}
              onChange={(e) => setDismissReason(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:ring-2 focus:ring-rose-500"
            >
              <option value="different_item">Completely different item or model</option>
              <option value="different_color">Mismatched color or appearance</option>
              <option value="failed_verification">Owner could not verify unique features</option>
              <option value="false_alarm">False alarm / test report</option>
            </select>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <Button variant="ghost" size="sm" onClick={() => setDismissModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              leftIcon={<XCircle className="w-3.5 h-3.5" />}
              onClick={handleDismissMatch}
            >
              Dismiss Match
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
