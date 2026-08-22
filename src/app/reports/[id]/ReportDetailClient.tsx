'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Clock,
  Tag,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  QrCode,
  Mail,
  Phone,
  MessageSquare,
  XCircle,
  Check,
  ExternalLink,
  ChevronRight,
  UserCheck,
  Lock,
  Share2,
  Printer,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Textarea } from '@/components/ui/Textarea';
import { MatchConfidenceBadge } from '@/components/matches/MatchConfidenceBadge';
import { Report, Match, ReportStatus } from '@/types';
import { formatDate, getCategoryBadgeColor } from '@/lib/utils';
import { updateMockReportStatus } from '@/lib/mock/mock-data';
import { useToast } from '@/components/ui/Toast';
import { SafeImage } from '@/components/ui/SafeImage';

export interface ReportDetailClientProps {
  report: Report;
  matches: Match[];
}

export function ReportDetailClient({ report: initialReport, matches: initialMatches }: ReportDetailClientProps) {
  const router = useRouter();
  const { success, warning, info } = useToast();

  const [report, setReport] = useState<Report>(initialReport);
  const [matches, setMatches] = useState<Match[]>(initialMatches);

  // Modals
  const [resolveModalOpen, setResolveModalOpen] = useState(false);
  const [closeModalOpen, setCloseModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [claimModalOpen, setClaimModalOpen] = useState(false);

  // Form States
  const [closeReason, setCloseReason] = useState('found_elsewhere');
  const [claimSecretAnswer, setClaimSecretAnswer] = useState('');
  const [contactMsg, setContactMsg] = useState(
    `Hello, I am reaching out regarding your ${report.type} report for "${report.itemName}".`
  );
  const [pickupPassId, setPickupPassId] = useState('');

  const isLost = report.type === 'lost';
  const imgUrl = report.image || (report.images && report.images.length > 0 ? report.images[0] : null);

  // Status Indicator formatting
  const getStatusDisplay = (status: ReportStatus) => {
    switch (status) {
      case 'active':
        return {
          label: 'Active Report',
          variant: 'blue' as const,
          description: isLost
            ? 'Scanning campus database for potential match candidates.'
            : 'Turned in and safely held at designated campus location.',
          dotColor: 'bg-blue-500',
        };
      case 'potential-match':
        return {
          label: 'Potential Match Found',
          variant: 'purple' as const,
          description: 'AI has detected high-confidence correlation candidates.',
          dotColor: 'bg-purple-500',
        };
      case 'resolved':
        return {
          label: 'Resolved & Reunited',
          variant: 'green' as const,
          description: 'Item ownership verified and successfully returned to owner.',
          dotColor: 'bg-emerald-500',
        };
      case 'closed':
        return {
          label: 'Closed / Archived',
          variant: 'gray' as const,
          description: 'Report has been closed and archived from active searching.',
          dotColor: 'bg-slate-400',
        };
    }
  };

  const statusInfo = getStatusDisplay(report.status);

  // Action: Mark as Resolved
  const handleMarkResolved = async () => {
    const generatedPass = `PASS-CF-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    setPickupPassId(generatedPass);
    const updated = await updateMockReportStatus(report.id, 'resolved');
    if (updated) {
      setReport(updated);
    } else {
      setReport({ ...report, status: 'resolved' });
    }
    setResolveModalOpen(false);
    success(
      'Report Marked as Resolved!',
      `Official Campus Recovery Pass ${generatedPass} generated for handover.`
    );
  };

  // Action: Close Report
  const handleCloseReport = async () => {
    const updated = await updateMockReportStatus(report.id, 'closed');
    if (updated) {
      setReport(updated);
    } else {
      setReport({ ...report, status: 'closed' });
    }
    setCloseModalOpen(false);
    warning(
      'Report Closed',
      `Report #${report.id} has been archived.`
    );
  };

  // Action: Contact Reporter
  const handleSendContact = (e: React.FormEvent) => {
    e.preventDefault();
    setContactModalOpen(false);
    success(
      'Message Sent!',
      `Your verification inquiry was forwarded to ${report.contactInfo?.email || 'the reporter email'}.`
    );
  };

  // Action: Claim Submission
  const handleClaimSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setClaimModalOpen(false);
    success(
      'Claim Submitted for Verification',
      'Campus custody staff will review your distinctive answer and notify you via email.'
    );
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-2">
      {/* Top Breadcrumb Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/browse"
          className="text-xs font-bold text-slate-500 hover:text-indigo-600 flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Campus Directory
        </Link>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<Share2 className="w-3.5 h-3.5" />}
            onClick={() => {
              navigator.clipboard?.writeText?.(window.location.href);
              info('Link Copied', 'Report URL copied to clipboard.');
            }}
          >
            Share
          </Button>
          <span className="text-xs font-mono text-slate-400">
            ID: #{report.id}
          </span>
        </div>
      </div>

      {/* 1. Header Banner & Status Bar */}
      <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-soft-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-xs font-extrabold uppercase px-3 py-1 rounded-lg text-white shadow-sm flex items-center gap-1.5 ${
                  isLost ? 'bg-rose-600' : 'bg-emerald-600'
                }`}
              >
                {isLost ? <AlertCircle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                {isLost ? 'Lost Item Report' : 'Found Item Report'}
              </span>

              {/* Status Badge */}
              <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-lg border border-slate-200 text-xs font-bold text-slate-800">
                <span className={`w-2 h-2 rounded-full ${statusInfo.dotColor} animate-pulse`} />
                <span>{statusInfo.label}</span>
              </div>

              {/* Category Pill */}
              <span className={`text-xs font-bold px-3 py-1 rounded-lg border ${getCategoryBadgeColor(report.category)}`}>
                {report.category}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {report.itemName}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              {statusInfo.description}
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {report.status !== 'resolved' && (
              <Button
                variant="success"
                size="md"
                leftIcon={<CheckCircle2 className="w-4 h-4" />}
                onClick={() => setResolveModalOpen(true)}
                className="text-xs font-bold shadow-soft-xs"
              >
                Mark as Resolved
              </Button>
            )}
            {report.status !== 'closed' && (
              <Button
                variant="outline"
                size="md"
                leftIcon={<XCircle className="w-4 h-4" />}
                onClick={() => setCloseModalOpen(true)}
                className="text-xs font-bold text-slate-600"
              >
                Close Report
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Resolved Recovery Pass Notification (if resolved) */}
      {report.status === 'resolved' && (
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
                Present this digital pass at {report.storageLocation || 'the campus drop-off desk'} to retrieve item.
              </p>
            </div>
          </div>
          <Button
            variant="success"
            size="sm"
            leftIcon={<Printer className="w-4 h-4" />}
            onClick={() => window.print()}
          >
            Print Recovery Pass
          </Button>
        </div>
      )}

      {/* 3. Main Item Details & Photo Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Left 2 Cols: High-Res Photo, Description, Attributes, Unique Features */}
        <div className="lg:col-span-2 space-y-6">
          {/* Large Item Photo */}
          <Card className="bg-white border-slate-200/90 shadow-soft-sm overflow-hidden rounded-3xl">
            <div className="relative h-64 sm:h-80 md:h-96 w-full bg-slate-900 group overflow-hidden">
              <SafeImage
                src={imgUrl}
                alt={report.itemName}
                category={report.category}
                priority
                className="group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white flex items-center justify-between">
                <span className="text-xs font-bold bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20">
                  High-Res Visual Evidence
                </span>
                <span className="text-xs font-semibold text-slate-300">
                  {formatDate(report.date)}
                </span>
              </div>
            </div>

            <CardContent className="p-6 sm:p-7 space-y-6">
              {/* Detailed Description */}
              <div className="space-y-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Full Description & Condition
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed font-medium bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                  {report.description}
                </p>
              </div>

              {/* Core Attributes Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200/80 text-xs">
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Primary Color</span>
                  <span className="font-bold text-slate-900 text-sm">{report.color}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Brand / Model</span>
                  <span className="font-bold text-slate-900 text-sm">{report.brand || 'Generic / Unspecified'}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Category</span>
                  <span className="font-bold text-slate-900 text-sm">{report.category}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Report Type</span>
                  <span className={`font-bold capitalize text-sm ${isLost ? 'text-rose-600' : 'text-emerald-600'}`}>
                    {report.type}
                  </span>
                </div>
              </div>

              {/* Distinguishing Unique Features */}
              {report.uniqueFeatures && (
                <div className="p-4 bg-purple-50/60 rounded-2xl border border-purple-100 text-xs space-y-1">
                  <span className="font-extrabold text-purple-950 uppercase tracking-wider block flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                    Distinguishing Markings & Unique Features:
                  </span>
                  <p className="text-purple-950 font-semibold text-xs leading-relaxed">
                    {report.uniqueFeatures}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* 4. AI Potential Matches Section */}
          {matches.length > 0 && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-purple-600 text-white shadow-soft-xs">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      AI Potential Matches ({matches.length})
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      The cross-correlation engine detected potential counterpart reports.
                    </p>
                  </div>
                </div>

                <Link
                  href="/matches"
                  className="text-xs font-bold text-purple-700 hover:text-purple-900 flex items-center gap-1"
                >
                  All Matches <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-3">
                {matches.map((match) => {
                  const counterpart = isLost ? match.foundReport : match.lostReport;
                  const counterpartImg = counterpart?.image || counterpart?.images?.[0];

                  return (
                    <Card
                      key={match.id}
                      hoverEffect
                      className="p-4 sm:p-5 bg-gradient-to-r from-purple-50/40 via-white to-indigo-50/30 border border-purple-200/80 shadow-soft-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="relative h-16 w-16 rounded-xl overflow-hidden bg-slate-200 border border-purple-200 shrink-0">
                          <SafeImage
                            src={counterpartImg}
                            alt={counterpart?.itemName || 'Item'}
                            category={counterpart?.category}
                          />
                        </div>

                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <MatchConfidenceBadge classification={match.classification} score={match.confidenceScore} />
                            <span className="text-[11px] font-bold text-slate-500">
                              {counterpart?.type === 'found' ? 'Found Report' : 'Lost Report'}
                            </span>
                          </div>
                          <h4 className="text-sm font-extrabold text-slate-900 line-clamp-1">
                            {counterpart?.itemName}
                          </h4>
                          <p className="text-xs text-slate-600 line-clamp-1 font-medium">
                            {counterpart?.location} • {counterpart?.color} • {formatDate(counterpart?.date || '')}
                          </p>
                        </div>
                      </div>

                      <Link href={`/matches/${match.id}`} className="w-full sm:w-auto shrink-0">
                        <Button
                          variant="primary"
                          size="sm"
                          rightIcon={<ChevronRight className="w-3.5 h-3.5" />}
                          className="w-full justify-center text-xs font-bold bg-purple-600 hover:bg-purple-700"
                        >
                          View Match Details
                        </Button>
                      </Link>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Col: Location, Custody, Contact, and Verification Sidebar */}
        <div className="space-y-6">
          {/* Location & Time Card */}
          <Card className="p-6 bg-white border-slate-200/90 shadow-soft-sm space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
              Campus Location & Timing
            </h3>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">
                    {isLost ? 'Last Seen Location' : 'Location Where Found'}
                  </span>
                  <span className="font-extrabold text-slate-900 text-sm leading-snug">
                    {report.location}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">
                    Date {isLost ? 'Lost' : 'Found'}
                  </span>
                  <span className="font-bold text-slate-900">
                    {formatDate(report.date)}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">
                    Approximate Time
                  </span>
                  <span className="font-bold text-slate-900">
                    {report.time || 'Not specified'}
                  </span>
                </div>
              </div>

              {/* Storage Custody for Found Items */}
              {report.storageLocation && (
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-950 font-medium">
                  <span className="text-[10px] font-bold uppercase text-emerald-800 block mb-0.5">
                    Official Custody Desk:
                  </span>
                  <span className="font-extrabold text-xs">{report.storageLocation}</span>
                </div>
              )}
            </div>
          </Card>

          {/* Reporter & Contact Info Card */}
          <Card className="p-6 bg-white border-slate-200/90 shadow-soft-sm space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
              Reporter & Verification
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-extrabold text-slate-900 block">
                    {report.contactInfo?.name || 'Campus Student'}
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">
                    Role: {report.userRole || 'Verified Member'}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">
                  Configured Contact Method
                </span>
                <span className="font-bold text-slate-800 capitalize flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-indigo-600" />
                  {report.contactPreference === 'phone' ? 'Phone SMS' : 'University Email'}
                </span>
                <span className="text-[11px] text-slate-500 block">
                  {report.contactInfo?.email || 'user@campus.edu'}
                </span>
              </div>

              <div className="pt-2 space-y-2">
                <Button
                  variant="primary"
                  size="md"
                  leftIcon={<Mail className="w-4 h-4" />}
                  onClick={() => setContactModalOpen(true)}
                  className="w-full justify-center text-xs font-bold shadow-md shadow-indigo-600/20"
                >
                  Contact Reporter
                </Button>

                {!isLost && report.status === 'active' && (
                  <Button
                    variant="outline"
                    size="md"
                    leftIcon={<ShieldCheck className="w-4 h-4" />}
                    onClick={() => setClaimModalOpen(true)}
                    className="w-full justify-center text-xs font-bold border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                  >
                    Claim This Item
                  </Button>
                )}
              </div>
            </div>
          </Card>

          {/* Metadata Footer Box */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 text-[11px] text-slate-500 space-y-1 font-medium">
            <div className="flex justify-between">
              <span>Report Created:</span>
              <strong className="text-slate-700">{formatDate(report.createdAt)}</strong>
            </div>
            <div className="flex justify-between">
              <span>Last Modified:</span>
              <strong className="text-slate-700">{formatDate(report.updatedAt)}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* MODAL 1: MARK AS RESOLVED */}
      {/* ========================================================= */}
      <Modal
        isOpen={resolveModalOpen}
        onClose={() => setResolveModalOpen(false)}
        title="Confirm Report Resolution"
        description="Marking this report as resolved confirms that the item has been reunited with its verified owner."
      >
        <div className="space-y-4 pt-2">
          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs space-y-2 text-emerald-950 font-medium">
            <div className="flex items-center gap-2 font-bold text-emerald-900">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>Safe Hand-Off Complete</span>
            </div>
            <p>
              This will update the campus database status to <strong>Resolved</strong> and generate an official recovery pass receipt.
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
              onClick={handleMarkResolved}
            >
              Confirm & Resolve
            </Button>
          </div>
        </div>
      </Modal>

      {/* ========================================================= */}
      {/* MODAL 2: CLOSE REPORT */}
      {/* ========================================================= */}
      <Modal
        isOpen={closeModalOpen}
        onClose={() => setCloseModalOpen(false)}
        title="Close & Archive Report"
        description="Are you sure you want to close this report? It will no longer appear in active campus matching feeds."
      >
        <div className="space-y-4 pt-2">
          <div className="space-y-2 text-xs">
            <label className="font-bold text-slate-800 block">Reason for Closure:</label>
            <select
              value={closeReason}
              onChange={(e) => setCloseReason(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500"
            >
              <option value="found_elsewhere">Retrieved item elsewhere</option>
              <option value="no_longer_needed">No longer searching / replaced item</option>
              <option value="expired">Report expired / obsolete</option>
              <option value="duplicate">Duplicate report</option>
            </select>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <Button variant="ghost" size="sm" onClick={() => setCloseModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              leftIcon={<XCircle className="w-3.5 h-3.5" />}
              onClick={handleCloseReport}
            >
              Close Report
            </Button>
          </div>
        </div>
      </Modal>

      {/* ========================================================= */}
      {/* MODAL 3: CONTACT REPORTER */}
      {/* ========================================================= */}
      <Modal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        title={`Contact ${report.contactInfo?.name || 'Reporter'}`}
        description={`Send a verified message regarding ${report.itemName}.`}
      >
        <form onSubmit={handleSendContact} className="space-y-4 pt-2">
          <Textarea
            label="Your Message *"
            value={contactMsg}
            onChange={(e) => setContactMsg(e.target.value)}
            rows={4}
            required
          />

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <Button variant="ghost" size="sm" onClick={() => setContactModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit" leftIcon={<Mail className="w-3.5 h-3.5" />}>
              Send Message
            </Button>
          </div>
        </form>
      </Modal>

      {/* ========================================================= */}
      {/* MODAL 4: CLAIM ITEM */}
      {/* ========================================================= */}
      <Modal
        isOpen={claimModalOpen}
        onClose={() => setClaimModalOpen(false)}
        title="Submit Ownership Claim"
        description={`Submit verification evidence for "${report.itemName}" to campus desk staff.`}
      >
        <form onSubmit={handleClaimSubmit} className="space-y-4 pt-2">
          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-950 font-medium">
            Provide distinguishing details not visible in the public photo (e.g. lockscreen wallpaper, serial number, internal contents).
          </div>

          <Textarea
            label="Describe Your Distinctive Proof of Ownership *"
            value={claimSecretAnswer}
            onChange={(e) => setClaimSecretAnswer(e.target.value)}
            placeholder="e.g. The wallpaper is a photo of my dog, passcode starts with 8, contains blue pen inside..."
            rows={4}
            required
          />

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <Button variant="ghost" size="sm" onClick={() => setClaimModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="success" size="sm" type="submit" leftIcon={<ShieldCheck className="w-3.5 h-3.5" />}>
              Submit Verification Claim
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
