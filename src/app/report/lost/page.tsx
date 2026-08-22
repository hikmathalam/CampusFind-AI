'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  Sparkles,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Calendar,
  Clock,
  Tag,
  ArrowRight,
  RefreshCw,
  Search,
  Compass,
  FileCheck,
  Info,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ImageUploader } from '@/components/reports/ImageUploader';
import { MatchCard } from '@/components/matches/MatchCard';
import { MOCK_BUILDINGS, getFoundReports, createMockReport } from '@/lib/mock/mock-data';
import { computeReportMatch } from '@/lib/matching/matcher';
import { Match, Report } from '@/types';
import { useToast } from '@/components/ui/Toast';

const CATEGORIES = [
  'Electronics',
  'ID Cards',
  'Books',
  'Bags',
  'Clothing',
  'Accessories',
  'Keys',
  'Stationery',
  'Other',
];

interface FormErrors {
  itemName?: string;
  category?: string;
  color?: string;
  description?: string;
  location?: string;
  date?: string;
  contactEmail?: string;
}

export default function ReportLostPage() {
  const { success, error: toastError } = useToast();

  // Form Field States
  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [color, setColor] = useState('');
  const [brand, setBrand] = useState('');
  const [uniqueFeatures, setUniqueFeatures] = useState('');
  const [location, setLocation] = useState(MOCK_BUILDINGS[0]);
  const [specificArea, setSpecificArea] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('10:30 AM');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPreference, setContactPreference] = useState('email');
  const [phone, setPhone] = useState('');

  // Workflow & AI Match States
  const [errors, setErrors] = useState<FormErrors>({});
  const [workflowState, setWorkflowState] = useState<'editing' | 'submitting' | 'scanning' | 'results'>('editing');
  const [scanProgress, setScanProgress] = useState(0);
  const [scanMessage, setScanMessage] = useState('AI is scanning existing found reports for potential matches...');
  const [createdReport, setCreatedReport] = useState<Report | null>(null);
  const [detectedMatches, setDetectedMatches] = useState<Match[]>([]);

  // Validate form inputs
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!itemName.trim()) {
      newErrors.itemName = 'Please enter what you lost (item name).';
    }
    if (!color.trim()) {
      newErrors.color = 'Primary color is required.';
    }
    if (!description.trim()) {
      newErrors.description = 'Please provide a brief description of the lost item.';
    } else if (description.trim().length < 10) {
      newErrors.description = 'Description should be at least 10 characters.';
    }
    if (!location) {
      newErrors.location = 'Please select the last seen campus location.';
    }
    if (!date) {
      newErrors.date = 'Date lost is required.';
    }
    if (!contactEmail.trim()) {
      newErrors.contactEmail = 'University email is required for recovery notifications.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      newErrors.contactEmail = 'Please provide a valid email address.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Quick Preset Fillers for Demo Testing
  const handleQuickFill = (type: 'jbl' | 'samsung' | 'id' | 'unmatched') => {
    if (type === 'jbl') {
      setItemName('Black JBL Headphones');
      setCategory('Electronics');
      setColor('Black');
      setBrand('JBL');
      setUniqueFeatures('Blue sticker on right ear cup');
      setLocation('Central Library');
      setSpecificArea('2nd Floor Silent Study Area near desk 12');
      setTime('10:30 AM');
      setDescription('Black over-ear JBL headphones left on second floor study table near desk 12. Has a distinctive blue sticker on the right ear cup.');
      setImage('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80');
      setContactEmail('alex.rivera@campus.edu');
    } else if (type === 'samsung') {
      setItemName('Blue Samsung Water Bottle');
      setCategory('Other');
      setColor('Blue');
      setBrand('Samsung');
      setUniqueFeatures('White logo print on side');
      setLocation('Sports Complex');
      setSpecificArea('Indoor basketball court bleachers');
      setTime('4:20 PM');
      setDescription('Metallic blue Samsung promotional water bottle left by the gym bleachers.');
      setImage('https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80');
      setContactEmail('maya.lin@campus.edu');
    } else if (type === 'id') {
      setItemName('Student ID Card');
      setCategory('ID Cards');
      setColor('White');
      setBrand('Campus University');
      setUniqueFeatures('Sarah Jenkins (#9481028)');
      setLocation('Engineering Block');
      setSpecificArea('Lobby steps');
      setTime('9:15 AM');
      setDescription('Lost my university smart ID card with photo of Sarah Jenkins.');
      setImage('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80');
      setContactEmail('sarah.jenkins@campus.edu');
    } else {
      setItemName('Vintage Green Umbrella');
      setCategory('Accessories');
      setColor('Green');
      setBrand('Totes');
      setUniqueFeatures('Wooden curved handle');
      setLocation('Cafeteria');
      setSpecificArea('Corner booth');
      setTime('12:15 PM');
      setDescription('Dark green classic umbrella with wooden hook handle left by cafeteria coat rack.');
      setImage('');
      setContactEmail('student@campus.edu');
    }
    setErrors({});
  };

  // Form Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toastError('Form Incomplete', 'Please fill in all required fields highlighted in red.');
      return;
    }

    setWorkflowState('submitting');

    try {
      const combinedLocation = specificArea
        ? `${location} (${specificArea})`
        : location;

      // 1. Create Report in Data Layer
      const newReport = await createMockReport({
        type: 'lost',
        itemName: itemName.trim(),
        category,
        color: color.trim(),
        brand: brand.trim() || undefined,
        uniqueFeatures: uniqueFeatures.trim() || undefined,
        location: combinedLocation,
        date,
        time,
        description: description.trim(),
        image: image || undefined,
        images: image ? [image] : [],
        contactPreference,
        contactInfo: {
          name: contactEmail.split('@')[0] || 'Campus Student',
          email: contactEmail,
          phone: phone || undefined,
        },
        status: 'active',
      });

      setCreatedReport(newReport);

      // 2. Show Success Toast
      success(
        'Lost Item Reported Successfully',
        `Report #${newReport.id} has been registered across the campus network.`
      );

      // 3. Initiate AI Scanning Phase
      setWorkflowState('scanning');
      setScanProgress(15);
      setScanMessage('AI is scanning existing found reports for potential matches...');

      // 4. Simulate progressive neural scan & matching
      setTimeout(async () => {
        setScanProgress(55);
        setScanMessage('Extracting visual features, brand correlation, and geolocation proximity...');

        const foundItems = await getFoundReports();
        const matches: Match[] = [];

        for (const foundItem of foundItems) {
          const matchResult = computeReportMatch(newReport, foundItem);
          if (matchResult && matchResult.confidenceScore >= 50) {
            matches.push(matchResult);
          }
        }

        matches.sort((a, b) => b.confidenceScore - a.confidenceScore);

        setTimeout(() => {
          setScanProgress(100);
          setDetectedMatches(matches);
          setWorkflowState('results');
        }, 800);
      }, 900);
    } catch (err: any) {
      setWorkflowState('editing');
      toastError('Submission Failed', err.message || 'Could not register report. Please try again.');
    }
  };

  const handleResetForm = () => {
    setItemName('');
    setCategory('Electronics');
    setColor('');
    setBrand('');
    setUniqueFeatures('');
    setLocation(MOCK_BUILDINGS[0]);
    setSpecificArea('');
    setDate(new Date().toISOString().split('T')[0]);
    setTime('10:30 AM');
    setDescription('');
    setImage('');
    setContactEmail('');
    setPhone('');
    setErrors({});
    setWorkflowState('editing');
    setCreatedReport(null);
    setDetectedMatches([]);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-2">
      <PageHeader
        breadcrumbs={[
          { label: 'Dashboard', href: '/' },
          { label: 'Report Lost Item' },
        ]}
        badgeText={workflowState === 'results' ? 'Scan Complete' : 'Report Missing Property'}
        badgeVariant={workflowState === 'results' ? 'purple' : 'danger'}
        title="Report a Lost Item"
        subtitle="Provide details about your missing belonging. CampusFind AI will automatically scan incoming and turned-in logs to find potential matches."
      />

      {/* ========================================================= */}
      {/* 1. EDITING STATE / FORM */}
      {/* ========================================================= */}
      {workflowState === 'editing' && (
        <div className="space-y-6">
          {/* Quick Demo Pre-fill Bar */}
          <div className="bg-gradient-to-r from-rose-50 via-indigo-50 to-purple-50 p-4 rounded-2xl border border-rose-100/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-soft-xs">
            <div className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>One-Click Demo Fillers:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleQuickFill('jbl')}
                className="text-xs font-bold bg-white hover:bg-rose-50 text-rose-700 hover:text-rose-800 px-2.5 py-1.5 rounded-xl border border-rose-200/80 shadow-soft-xs transition-all cursor-pointer"
              >
                🎧 JBL Headphones (92% Match)
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('samsung')}
                className="text-xs font-bold bg-white hover:bg-blue-50 text-blue-700 hover:text-blue-800 px-2.5 py-1.5 rounded-xl border border-blue-200/80 shadow-soft-xs transition-all cursor-pointer"
              >
                💧 Samsung Bottle (88% Match)
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('id')}
                className="text-xs font-bold bg-white hover:bg-purple-50 text-purple-700 hover:text-purple-800 px-2.5 py-1.5 rounded-xl border border-purple-200/80 shadow-soft-xs transition-all cursor-pointer"
              >
                🪪 Sarah Jenkins ID (95% Match)
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('unmatched')}
                className="text-xs font-bold bg-white hover:bg-slate-100 text-slate-600 px-2.5 py-1.5 rounded-xl border border-slate-200 shadow-soft-xs transition-all cursor-pointer"
              >
                ☂️ Unmatched Item Demo
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Section 1: Item Identity */}
            <Card className="bg-white border-slate-200/90 shadow-soft-sm">
              <CardContent className="p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                    <Tag className="w-4 h-4 text-rose-600" /> 1. Item Details & Identity
                  </h3>
                  <span className="text-[11px] font-bold text-slate-400">* Required Fields</span>
                </div>

                <div className="space-y-4">
                  {/* Item Name */}
                  <Input
                    label="Item Name *"
                    placeholder="e.g. Black JBL Headphones or Blue Samsung Bottle"
                    value={itemName}
                    onChange={(e) => {
                      setItemName(e.target.value);
                      if (errors.itemName) setErrors({ ...errors, itemName: undefined });
                    }}
                    error={errors.itemName}
                    required
                  />

                  {/* Category & Color */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Select
                      label="Category *"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </Select>

                    <Input
                      label="Primary Color *"
                      placeholder="e.g. Black, Blue, Space Gray, Brown"
                      value={color}
                      onChange={(e) => {
                        setColor(e.target.value);
                        if (errors.color) setErrors({ ...errors, color: undefined });
                      }}
                      error={errors.color}
                      required
                    />
                  </div>

                  {/* Brand & Unique Features */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Brand / Manufacturer (Optional)"
                      placeholder="e.g. JBL, Apple, Samsung, Hydro Flask"
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                    />

                    <Input
                      label="Unique Identifying Features"
                      placeholder="e.g. Blue sticker on right ear cup, serial # or scratches"
                      value={uniqueFeatures}
                      onChange={(e) => setUniqueFeatures(e.target.value)}
                      helperText="Stickers, keychains, scratches help the AI calculate exact matches."
                    />
                  </div>

                  {/* Description */}
                  <Textarea
                    label="Detailed Description *"
                    placeholder="Describe distinguishing details, contents inside, exact model, or where you remember last having it..."
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      if (errors.description) setErrors({ ...errors, description: undefined });
                    }}
                    error={errors.description}
                    rows={4}
                    charLimit={600}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Section 2: Visual Evidence & Photo Upload */}
            <Card className="bg-white border-slate-200/90 shadow-soft-sm">
              <CardContent className="p-6 sm:p-8 space-y-4">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-600" /> 2. Item Photo & Visual Features
                  </h3>
                </div>

                <ImageUploader
                  value={image}
                  onChange={setImage}
                  maxSizeMB={5}
                  label="Upload Item Photo"
                  helperText="Upload a photo from your gallery or use quick sample presets to test visual neural matching."
                />
              </CardContent>
            </Card>

            {/* Section 3: Date & Last Seen Campus Location */}
            <Card className="bg-white border-slate-200/90 shadow-soft-sm">
              <CardContent className="p-6 sm:p-8 space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-indigo-600" /> 3. Last Seen Campus Location & Date
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Select
                    label="Campus Building / Area *"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  >
                    {MOCK_BUILDINGS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </Select>

                  <Input
                    label="Specific Spot or Floor"
                    placeholder="e.g. 2nd floor silent study table 12, rec court bench"
                    value={specificArea}
                    onChange={(e) => setSpecificArea(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Date Lost *"
                    type="date"
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      if (errors.date) setErrors({ ...errors, date: undefined });
                    }}
                    error={errors.date}
                    required
                  />

                  <Input
                    label="Approximate Time"
                    placeholder="e.g. 10:30 AM or 4:20 PM"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Section 4: Contact & Safe Notification */}
            <Card className="bg-white border-slate-200/90 shadow-soft-sm">
              <CardContent className="p-6 sm:p-8 space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" /> 4. Contact & Recovery Preference
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="University Email Address *"
                    type="email"
                    placeholder="alex.rivera@campus.edu"
                    value={contactEmail}
                    onChange={(e) => {
                      setContactEmail(e.target.value);
                      if (errors.contactEmail) setErrors({ ...errors, contactEmail: undefined });
                    }}
                    error={errors.contactEmail}
                    required
                  />

                  <Select
                    label="Preferred Notification Method"
                    value={contactPreference}
                    onChange={(e) => setContactPreference(e.target.value)}
                  >
                    <option value="email">Email Notification</option>
                    <option value="in_app">In-App Digital Campus Pass</option>
                    <option value="phone">Phone / SMS</option>
                  </Select>
                </div>

                <Input
                  label="Contact Phone Number (Optional)"
                  placeholder="+1 (555) 019-2834"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  helperText="Your number will never be shared publicly. Used only by verified desk officers."
                />
              </CardContent>
            </Card>

            {/* Submission Actions */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-500 font-medium">
                By submitting, your report will be indexed in the campus network and scanned by the AI matching engine.
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <Link href="/" className="w-full sm:w-auto">
                  <Button variant="ghost" size="md" className="w-full justify-center">
                    Cancel
                  </Button>
                </Link>
                <Button
                  type="submit"
                  variant="danger"
                  size="md"
                  leftIcon={<Sparkles className="w-4 h-4" />}
                  className="w-full sm:w-auto justify-center shadow-md shadow-rose-600/25"
                >
                  Submit & Scan Matches
                </Button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. SUBMITTING & AI SCANNING STATE */}
      {/* ========================================================= */}
      {(workflowState === 'submitting' || workflowState === 'scanning') && (
        <Card
          className="bg-white border-purple-200 shadow-soft-lg p-8 sm:p-12 text-center space-y-6"
          role="status"
          aria-live="polite"
        >
          <div className="relative mx-auto w-20 h-20 rounded-3xl bg-purple-100 text-purple-600 flex items-center justify-center shadow-soft-md" aria-hidden="true">
            <Sparkles className="w-10 h-10 animate-spin text-purple-600" />
            <div className="absolute inset-0 rounded-3xl border-2 border-purple-400/50 animate-ping" />
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            <Badge variant="purple" size="sm" dot>
              AI Neural Matching in Progress
            </Badge>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {scanMessage}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Comparing category tokens, color signatures, campus building GPS vectors, and OCR text against all turned-in property logs.
            </p>
          </div>

          {/* Animated Neural Progress Meter */}
          <div
            className="max-w-md mx-auto space-y-2"
            role="progressbar"
            aria-valuenow={scanProgress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Cross-correlation progress"
          >
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Cross-Correlation Progress</span>
              <span className="font-mono text-purple-700 font-black">{scanProgress}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 transition-all duration-500"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
          </div>
        </Card>
      )}

      {/* ========================================================= */}
      {/* 3. MATCH RESULTS STATE */}
      {/* ========================================================= */}
      {workflowState === 'results' && (
        <div className="space-y-8">
          {/* Success Banner */}
          <div className="p-6 bg-gradient-to-r from-emerald-50 via-teal-50 to-white rounded-3xl border border-emerald-200 shadow-soft-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-emerald-600 text-white shadow-soft-xs shrink-0">
                <FileCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    Report Registered • #{createdReport?.id}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Lost item reported successfully: {createdReport?.itemName}
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  Logged at {createdReport?.location} on {createdReport?.date}.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link href={`/reports/${createdReport?.id}`}>
                <Button variant="outline" size="sm">
                  View Report Details
                </Button>
              </Link>
            </div>
          </div>

          {/* Outcome A: Potential Matches Found */}
          {detectedMatches.length > 0 ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-600" />
                    Potential Matches Found ({detectedMatches.length})
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Our AI cross-matcher found turned-in items matching your lost report parameters.
                  </p>
                </div>
                <Badge variant="purple" size="sm" dot>
                  Instant Correlation
                </Badge>
              </div>

              <div className="space-y-6">
                {detectedMatches.map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>

              {/* Action Toolbar */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <Button
                  variant="outline"
                  size="md"
                  onClick={handleResetForm}
                  leftIcon={<RefreshCw className="w-4 h-4" />}
                >
                  Report Another Lost Item
                </Button>

                <Link href="/browse">
                  <Button
                    variant="primary"
                    size="md"
                    rightIcon={<Compass className="w-4 h-4" />}
                  >
                    Browse All Campus Reports
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            /* Outcome B: No Strong Matches Found Yet */
            <Card className="p-8 sm:p-12 text-center space-y-6 bg-white border-slate-200/90 shadow-soft-md">
              <div className="mx-auto w-16 h-16 rounded-3xl bg-slate-100 text-slate-400 flex items-center justify-center">
                <Search className="w-8 h-8 stroke-[1.5]" />
              </div>

              <div className="space-y-2 max-w-md mx-auto">
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  No strong matches found yet
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  We scanned all currently turned-in items across campus desks, but no high-probability matches were found at this moment.
                </p>
              </div>

              <div className="bg-indigo-50/70 p-4 rounded-2xl border border-indigo-100 max-w-lg mx-auto text-left flex items-start gap-3">
                <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs text-slate-700">
                  <span className="font-bold text-slate-900 block">
                    Automatic Background Matching is Active:
                  </span>
                  <span>
                    Whenever anyone logs a turned-in item matching your description, CampusFind AI will automatically email you at <strong className="text-indigo-900">{createdReport?.contactInfo?.email}</strong>.
                  </span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                <Link href="/browse">
                  <Button
                    variant="primary"
                    size="md"
                    rightIcon={<Compass className="w-4 h-4" />}
                    className="shadow-md shadow-indigo-600/20"
                  >
                    Browse All Campus Reports
                  </Button>
                </Link>

                <Button
                  variant="outline"
                  size="md"
                  onClick={handleResetForm}
                  leftIcon={<RefreshCw className="w-4 h-4" />}
                >
                  Report Another Lost Item
                </Button>
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
