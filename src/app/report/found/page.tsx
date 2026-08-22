'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Sparkles,
  MapPin,
  ShieldCheck,
  Tag,
  ArrowRight,
  RefreshCw,
  Search,
  Compass,
  FileCheck,
  Lock,
  Info,
  Building,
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
import { MOCK_BUILDINGS, getLostReports, createMockReport } from '@/lib/mock/mock-data';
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

const CUSTODY_DESKS = [
  'Central Library Front Desk (Desk 1 Locker A3)',
  'Sports Complex Reception Lost Box',
  'Engineering Block Department Office (Room 102)',
  'Campus Security HQ Office Desk',
  'Student Union Information Desk',
  'Science & Technology Hall Dept Office (Desk 4)',
  'Main Academic Auditorium Stage Office',
  'With finder (Will hand over upon verified owner match)',
];

interface FormErrors {
  itemName?: string;
  category?: string;
  color?: string;
  description?: string;
  location?: string;
  date?: string;
  storageLocation?: string;
}

export default function ReportFoundPage() {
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
  const [time, setTime] = useState('10:45 AM');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [storageLocation, setStorageLocation] = useState(CUSTODY_DESKS[0]);
  const [finderEmail, setFinderEmail] = useState('');

  // Workflow & AI Match States
  const [errors, setErrors] = useState<FormErrors>({});
  const [workflowState, setWorkflowState] = useState<'editing' | 'submitting' | 'scanning' | 'results'>('editing');
  const [scanProgress, setScanProgress] = useState(0);
  const [scanMessage, setScanMessage] = useState('AI is scanning existing lost reports for potential matches...');
  const [createdReport, setCreatedReport] = useState<Report | null>(null);
  const [detectedMatches, setDetectedMatches] = useState<Match[]>([]);

  // Validate form inputs
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!itemName.trim()) {
      newErrors.itemName = 'Please describe what you found (item name).';
    }
    if (!color.trim()) {
      newErrors.color = 'Primary color is required.';
    }
    if (!description.trim()) {
      newErrors.description = 'Please provide a brief description of the found item.';
    } else if (description.trim().length < 10) {
      newErrors.description = 'Description should be at least 10 characters.';
    }
    if (!location) {
      newErrors.location = 'Please select where you found the item.';
    }
    if (!date) {
      newErrors.date = 'Date found is required.';
    }
    if (!storageLocation) {
      newErrors.storageLocation = 'Please select where the item is currently kept.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Quick Preset Fillers for Demo Testing
  const handleQuickFill = (type: 'jbl' | 'samsung' | 'id' | 'calc') => {
    if (type === 'jbl') {
      setItemName('Black JBL Wireless Headphones');
      setCategory('Electronics');
      setColor('Black');
      setBrand('JBL');
      setUniqueFeatures('Blue sticker on outer casing');
      setLocation('Central Library');
      setSpecificArea('2nd Floor Table 12');
      setTime('10:45 AM');
      setDescription('Found a pair of black JBL wireless headphones on table 12 in Central Library 2nd floor. It has a small blue sticker on one side.');
      setImage('https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80');
      setStorageLocation('Central Library Front Desk (Desk 1 Locker A3)');
    } else if (type === 'samsung') {
      setItemName('Blue Samsung Bottle');
      setCategory('Other');
      setColor('Blue');
      setBrand('Samsung');
      setUniqueFeatures('White Samsung logo');
      setLocation('Sports Complex');
      setSpecificArea('Gym bleachers court A');
      setTime('4:35 PM');
      setDescription('Turned in reusable blue metal bottle with Samsung branding found next to bleachers in the main gym hall.');
      setImage('https://images.unsplash.com/photo-1589365278144-c9e705f843ba?auto=format&fit=crop&w=600&q=80');
      setStorageLocation('Sports Complex Reception Lost Box');
    } else if (type === 'id') {
      setItemName('Student ID Card');
      setCategory('ID Cards');
      setColor('White');
      setBrand('Campus University');
      setUniqueFeatures('Student ID: Sarah Jenkins (#9481028)');
      setLocation('Engineering Block');
      setSpecificArea('Outside main entrance steps');
      setTime('9:25 AM');
      setDescription('Found campus student smart card on the steps right outside the main Engineering Block lobby.');
      setImage('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80');
      setStorageLocation('Engineering Block Department Office (Room 102)');
    } else {
      setItemName('TI-84 Plus CE Graphing Calculator');
      setCategory('Electronics');
      setColor('Black');
      setBrand('Texas Instruments');
      setUniqueFeatures('Yellow slide cover with engraved initials TK');
      setLocation('Science & Technology Hall');
      setSpecificArea('Room 204 back row');
      setTime('11:15 AM');
      setDescription('Found Texas Instruments calculator in Room 204 after Calculus recitation.');
      setImage('https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=600&q=80');
      setStorageLocation('Science & Technology Hall Dept Office (Desk 4)');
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

      // 1. Create Found Report in Data Layer
      const newReport = await createMockReport({
        type: 'found',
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
        storageLocation,
        contactPreference: 'in_app',
        contactInfo: {
          name: 'Campus Member / Desk Staff',
          email: finderEmail || 'desk.staff@campus.edu',
        },
        status: 'active',
      });

      setCreatedReport(newReport);

      // 2. Show Success Toast
      success(
        'Found Item Reported Successfully',
        `Report #${newReport.id} has been registered and secured in the campus inventory.`
      );

      // 3. Initiate AI Scanning Phase
      setWorkflowState('scanning');
      setScanProgress(15);
      setScanMessage('AI is scanning existing lost reports for potential matches...');

      // 4. Progressive AI cross-matching against lost items
      setTimeout(async () => {
        setScanProgress(60);
        setScanMessage('Evaluating brand signatures, text similarity, and campus building proximity...');

        const lostItems = await getLostReports();
        const matches: Match[] = [];

        for (const lostItem of lostItems) {
          const matchResult = computeReportMatch(lostItem, newReport);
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
      toastError('Submission Failed', err.message || 'Could not register found item. Please try again.');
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
    setTime('10:45 AM');
    setDescription('');
    setImage('');
    setStorageLocation(CUSTODY_DESKS[0]);
    setFinderEmail('');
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
          { label: 'Report Found Item' },
        ]}
        badgeText={workflowState === 'results' ? 'Scan Complete' : 'Turn In Property'}
        badgeVariant={workflowState === 'results' ? 'purple' : 'success'}
        title="Report a Found Item"
        subtitle="Found something on campus? Register the item in seconds. CampusFind AI will cross-match it against lost reports and notify the rightful owner."
      />

      {/* ========================================================= */}
      {/* 1. EDITING STATE / FORM */}
      {/* ========================================================= */}
      {workflowState === 'editing' && (
        <div className="space-y-6">
          {/* Quick Demo Pre-fill Bar */}
          <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-indigo-50 p-4 rounded-2xl border border-emerald-100/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-soft-xs">
            <div className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>One-Click Demo Fillers:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleQuickFill('jbl')}
                className="text-xs font-bold bg-white hover:bg-emerald-50 text-emerald-700 hover:text-emerald-800 px-2.5 py-1.5 rounded-xl border border-emerald-200/80 shadow-soft-xs transition-all cursor-pointer"
              >
                🎧 JBL Headphones (92% Match)
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('samsung')}
                className="text-xs font-bold bg-white hover:bg-teal-50 text-teal-700 hover:text-teal-800 px-2.5 py-1.5 rounded-xl border border-teal-200/80 shadow-soft-xs transition-all cursor-pointer"
              >
                💧 Samsung Bottle (88% Match)
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('id')}
                className="text-xs font-bold bg-white hover:bg-indigo-50 text-indigo-700 hover:text-indigo-800 px-2.5 py-1.5 rounded-xl border border-indigo-200/80 shadow-soft-xs transition-all cursor-pointer"
              >
                🪪 Sarah Jenkins ID (95% Match)
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('calc')}
                className="text-xs font-bold bg-white hover:bg-slate-100 text-slate-600 px-2.5 py-1.5 rounded-xl border border-slate-200 shadow-soft-xs transition-all cursor-pointer"
              >
                🖩 Graphing Calc (Unmatched Demo)
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Section 1: Found Item Identity */}
            <Card className="bg-white border-slate-200/90 shadow-soft-sm">
              <CardContent className="p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                    <Tag className="w-4 h-4 text-emerald-600" /> 1. Found Item Details & Identity
                  </h3>
                  <span className="text-[11px] font-bold text-slate-400">* Required Fields</span>
                </div>

                <div className="space-y-4">
                  {/* Item Name */}
                  <Input
                    label="Item Name *"
                    placeholder="e.g. Black JBL Wireless Headphones or Blue Samsung Bottle"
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
                      placeholder="e.g. JBL, Samsung, Apple, Texas Instruments"
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                    />

                    <Input
                      label="Visible Unique Identifying Features"
                      placeholder="e.g. Blue sticker on outer casing, engraved initials"
                      value={uniqueFeatures}
                      onChange={(e) => setUniqueFeatures(e.target.value)}
                      helperText="Note visible marks without disclosing private claim verification questions."
                    />
                  </div>

                  {/* Description */}
                  <Textarea
                    label="Detailed Description & Condition *"
                    placeholder="Describe where it was found, general condition, or visible markings..."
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
                    <Sparkles className="w-4 h-4 text-emerald-600" /> 2. Item Photo & Visual Features
                  </h3>
                </div>

                <ImageUploader
                  value={image}
                  onChange={setImage}
                  maxSizeMB={5}
                  label="Upload Found Item Photo"
                  helperText="Upload a photo so the AI can automatically extract object geometry, colors, and logos."
                />
              </CardContent>
            </Card>

            {/* Section 3: Location Where Found & Date */}
            <Card className="bg-white border-slate-200/90 shadow-soft-sm">
              <CardContent className="p-6 sm:p-8 space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-indigo-600" /> 3. Campus Location Where Found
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
                    label="Specific Room or Spot"
                    placeholder="e.g. Table 12 in 2nd floor silent study, main entrance stairs"
                    value={specificArea}
                    onChange={(e) => setSpecificArea(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Date Found *"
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
                    label="Approximate Time Found"
                    placeholder="e.g. 10:45 AM or 4:35 PM"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Section 4: Current Custody & Storage Desk */}
            <Card className="bg-white border-slate-200/90 shadow-soft-sm">
              <CardContent className="p-6 sm:p-8 space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                    <Lock className="w-4 h-4 text-purple-600" /> 4. Where is the item currently held?
                  </h3>
                </div>

                <div className="space-y-4">
                  <Select
                    label="Campus Custody Location *"
                    value={storageLocation}
                    onChange={(e) => {
                      setStorageLocation(e.target.value);
                      if (errors.storageLocation) setErrors({ ...errors, storageLocation: undefined });
                    }}
                    error={errors.storageLocation}
                  >
                    {CUSTODY_DESKS.map((desk) => (
                      <option key={desk} value={desk}>
                        {desk}
                      </option>
                    ))}
                  </Select>

                  <Input
                    label="Finder / Staff Contact Email (Optional)"
                    type="email"
                    placeholder="staff@campus.edu or finder@campus.edu"
                    value={finderEmail}
                    onChange={(e) => setFinderEmail(e.target.value)}
                    helperText="Used only for campus desk receipt logs."
                  />
                </div>
              </CardContent>
            </Card>

            {/* Submission Actions */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-500 font-medium">
                Thank you for being a helpful campus citizen. Found items are held in verified custody until claimed by the verified owner.
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <Link href="/" className="w-full sm:w-auto">
                  <Button variant="ghost" size="md" className="w-full justify-center">
                    Cancel
                  </Button>
                </Link>
                <Button
                  type="submit"
                  variant="success"
                  size="md"
                  leftIcon={<CheckCircle2 className="w-4 h-4" />}
                  className="w-full sm:w-auto justify-center shadow-md shadow-emerald-600/25"
                >
                  Register Found Item & Scan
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
              AI Cross-Correlation Matching
            </Badge>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {scanMessage}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Searching registered missing items to locate potential owners who lost property matching this description.
            </p>
          </div>

          {/* Animated Neural Progress Meter */}
          <div
            className="max-w-md mx-auto space-y-2"
            role="progressbar"
            aria-valuenow={scanProgress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Cross-matching progress"
          >
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Cross-Matching Progress</span>
              <span className="font-mono text-purple-700 font-black">{scanProgress}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 transition-all duration-500"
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
                    Found Item Registered • #{createdReport?.id}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Found item reported successfully: {createdReport?.itemName}
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  Logged at {createdReport?.location} • Custody: {createdReport?.storageLocation}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link href={`/reports/${createdReport?.id}`}>
                <Button variant="outline" size="sm">
                  View Item Details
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
                    Matching Lost Reports Found ({detectedMatches.length})
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    We identified student/staff missing reports matching the item you turned in.
                  </p>
                </div>
                <Badge variant="purple" size="sm" dot>
                  High Correlation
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
                  Report Another Found Item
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
              <div className="mx-auto w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <ShieldCheck className="w-8 h-8" />
              </div>

              <div className="space-y-2 max-w-md mx-auto">
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  Item Safely Logged in Campus Directory
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  No matching lost reports have been filed for this item yet. The item is safely indexed in our system and held at <strong className="text-slate-900">{createdReport?.storageLocation}</strong>.
                </p>
              </div>

              <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-100 max-w-lg mx-auto text-left flex items-start gap-3">
                <Info className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs text-slate-700">
                  <span className="font-bold text-slate-900 block">
                    Automated Owner Alerts:
                  </span>
                  <span>
                    As soon as the owner files a lost report matching this item, CampusFind AI will automatically correlate the two reports and notify them to claim it with their verification pass.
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
                    Browse Campus Feed
                  </Button>
                </Link>

                <Button
                  variant="outline"
                  size="md"
                  onClick={handleResetForm}
                  leftIcon={<RefreshCw className="w-4 h-4" />}
                >
                  Report Another Found Item
                </Button>
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
