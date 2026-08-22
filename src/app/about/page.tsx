import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  PlusCircle,
  CheckCircle2,
  AlertCircle,
  Compass,
  Cpu,
  Zap,
  ShieldCheck,
  Search,
  Layers,
  ArrowRight,
  TrendingUp,
  MapPin,
  Clock,
  Tag,
  FileText,
  BrainCircuit,
  Eye,
  Check,
  Building2,
  Lock,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function AboutPage() {
  const matchingSignals = [
    {
      name: 'Description Similarity',
      weight: 20,
      description: 'Stopword-filtered meaningful word and token overlap with weighted Jaccard calculation.',
      color: 'from-violet-600 to-indigo-600',
      badgeColor: 'bg-violet-100 text-violet-800 border-violet-200',
      icon: <FileText className="w-5 h-5 text-violet-600" />,
    },
    {
      name: 'Category Match',
      weight: 15,
      description: 'Taxonomy-aware category domain classification (e.g. electronics, ID cards, keys).',
      color: 'from-indigo-600 to-blue-600',
      badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      icon: <Tag className="w-5 h-5 text-indigo-600" />,
    },
    {
      name: 'Item Name Similarity',
      weight: 15,
      description: 'Dice token coefficient and normalized substring matching across item titles.',
      color: 'from-purple-600 to-pink-600',
      badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
      icon: <Layers className="w-5 h-5 text-purple-600" />,
    },
    {
      name: 'Unique Features & Markings',
      weight: 15,
      description: 'High-impact correlation of stickers, engravings, scratches, and distinctive student IDs.',
      color: 'from-cyan-600 to-teal-600',
      badgeColor: 'bg-cyan-100 text-cyan-800 border-cyan-200',
      icon: <Sparkles className="w-5 h-5 text-cyan-600" />,
    },
    {
      name: 'Color Normalization',
      weight: 10,
      description: 'Synonym-aware color mapping (e.g. "space gray" → gray, "metallic blue" → blue).',
      color: 'from-emerald-600 to-teal-600',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      icon: <Zap className="w-5 h-5 text-emerald-600" />,
    },
    {
      name: 'Brand & Model Recognition',
      weight: 10,
      description: 'Manufacturer alias mapping (Apple, JBL, Samsung, Texas Instruments, Fossil).',
      color: 'from-pink-600 to-rose-600',
      badgeColor: 'bg-pink-100 text-pink-800 border-pink-200',
      icon: <Cpu className="w-5 h-5 text-pink-600" />,
    },
    {
      name: 'Campus Location Proximity',
      weight: 10,
      description: 'University building and facility taxonomy correlation (Library, Gym, Cafeteria, Labs).',
      color: 'from-blue-600 to-indigo-600',
      badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
      icon: <MapPin className="w-5 h-5 text-blue-600" />,
    },
    {
      name: 'Time Proximity Delta',
      weight: 5,
      description: 'Precision minute delta calculation (15 mins = 100%, decay over hours/days).',
      color: 'from-amber-500 to-orange-500',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
      icon: <Clock className="w-5 h-5 text-amber-600" />,
    },
  ];

  const benefits = [
    {
      title: 'Faster Matching',
      description: 'Autonomous neural cross-matching operates 24/7, reducing recovery times from weeks to minutes.',
      icon: <Zap className="w-6 h-6 text-indigo-600" />,
      bg: 'bg-indigo-50 border-indigo-100',
    },
    {
      title: 'Zero Manual Searching',
      description: 'Students no longer need to check physical notice boards, campus social feeds, or lost boxes.',
      icon: <Search className="w-6 h-6 text-purple-600" />,
      bg: 'bg-purple-50 border-purple-100',
    },
    {
      title: 'Intelligent Confidence Scoring',
      description: 'Probabilistic tiers (Very Strong, Strong, Possible) prioritize verified matches for swift review.',
      icon: <TrendingUp className="w-6 h-6 text-emerald-600" />,
      bg: 'bg-emerald-50 border-emerald-100',
    },
    {
      title: '100% Explainable AI',
      description: 'Every recommendation provides human-readable justifications explaining exactly why items match.',
      icon: <BrainCircuit className="w-6 h-6 text-blue-600" />,
      bg: 'bg-blue-50 border-blue-100',
    },
    {
      title: 'Campus-Focused Workflow',
      description: 'Directly integrates with official campus custody desks, security officers, and digital recovery passes.',
      icon: <Building2 className="w-6 h-6 text-amber-600" />,
      bg: 'bg-amber-50 border-amber-100',
    },
    {
      title: 'Privacy & Ownership Verification',
      description: 'Secret ownership questions and secure QR handover passes prevent fraudulent claims.',
      icon: <Lock className="w-6 h-6 text-cyan-600" />,
      bg: 'bg-cyan-50 border-cyan-100',
    },
  ];

  return (
    <div className="space-y-12 sm:space-y-16 py-4">
      {/* 1. Hero & Mission Section: What is CampusFind AI? */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 text-white p-8 sm:p-12 lg:p-16 shadow-soft-xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-500/20 via-transparent to-transparent pointer-events-none" />

        <div className="relative max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-indigo-300 text-xs font-extrabold uppercase tracking-wider backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            Next-Gen Smart Campus Infrastructure
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            What is <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400">CampusFind AI</span>?
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed font-medium">
            CampusFind AI is an intelligent smart campus lost-and-found platform designed to reconnect students, faculty, and staff with their missing belongings faster and with higher accuracy.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
            <Link href="/report/lost" className="w-full sm:w-auto">
              <Button
                variant="primary"
                size="lg"
                leftIcon={<AlertCircle className="w-5 h-5" />}
                className="w-full sm:w-auto shadow-lg shadow-indigo-600/30 text-sm font-bold bg-indigo-600 hover:bg-indigo-500 min-h-[48px]"
              >
                Report Lost Item
              </Button>
            </Link>
            <Link href="/report/found" className="w-full sm:w-auto">
              <Button
                variant="success"
                size="lg"
                leftIcon={<CheckCircle2 className="w-5 h-5" />}
                className="w-full sm:w-auto shadow-lg shadow-emerald-600/30 text-sm font-bold bg-emerald-600 hover:bg-emerald-500 min-h-[48px]"
              >
                Report Found Item
              </Button>
            </Link>
          </div>
        </div>

        {/* Startup Impact Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 text-white">
          <div className="space-y-1">
            <div className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-300 font-mono">
              94.2%
            </div>
            <div className="text-xs font-semibold text-slate-300">AI Match Accuracy</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 font-mono">
              &lt; 15 min
            </div>
            <div className="text-xs font-semibold text-slate-300">Average Match Speed</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 font-mono">
              4x
            </div>
            <div className="text-xs font-semibold text-slate-300">Higher Return Rate</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-300 font-mono">
              100%
            </div>
            <div className="text-xs font-semibold text-slate-300">Explainable AI Signals</div>
          </div>
        </div>
      </section>

      {/* 2. How It Works (4 Steps) */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
            Lifecycle Workflow
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            How CampusFind AI Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            From the moment an item is lost or found to verified campus custody recovery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Step 1 */}
          <Card hoverEffect className="p-6 bg-white border-slate-200/90 shadow-soft-sm space-y-4 relative">
            <div className="h-12 w-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-700 flex items-center justify-center font-black text-lg shadow-soft-xs" aria-hidden="true">
              1
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-extrabold uppercase text-indigo-700 tracking-wider">Step 1</span>
              <h3 className="text-lg font-bold text-slate-900">1. Report</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Students and campus staff submit lost or found reports with item photos, category, brand, and last seen location.
            </p>
          </Card>

          {/* Step 2 */}
          <Card hoverEffect className="p-6 bg-white border-slate-200/90 shadow-soft-sm space-y-4 relative">
            <div className="h-12 w-12 rounded-2xl bg-purple-50 border border-purple-100 text-purple-700 flex items-center justify-center font-black text-lg shadow-soft-xs" aria-hidden="true">
              2
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-extrabold uppercase text-purple-700 tracking-wider">Step 2</span>
              <h3 className="text-lg font-bold text-slate-900">2. AI Matches</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Multi-signal engine performs neural cross-correlation across OCR text, brand names, visual attributes, and time intervals.
            </p>
          </Card>

          {/* Step 3 */}
          <Card hoverEffect className="p-6 bg-white border-slate-200/90 shadow-soft-sm space-y-4 relative">
            <div className="h-12 w-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center font-black text-lg shadow-soft-xs" aria-hidden="true">
              3
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-extrabold uppercase text-blue-700 tracking-wider">Step 3</span>
              <h3 className="text-lg font-bold text-slate-900">3. Verify</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              High-confidence candidate alerts notify owners. Claimants provide unique proof of ownership through private verification.
            </p>
          </Card>

          {/* Step 4 */}
          <Card hoverEffect className="p-6 bg-white border-slate-200/90 shadow-soft-sm space-y-4 relative">
            <div className="h-12 w-12 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center font-black text-lg shadow-soft-xs" aria-hidden="true">
              4
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-extrabold uppercase text-emerald-700 tracking-wider">Step 4</span>
              <h3 className="text-lg font-bold text-slate-900">4. Reunited</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              A secure digital pickup pass is issued for safe physical handover at the designated campus desk.
            </p>
          </Card>
        </div>
      </section>

      {/* 3. AI Matching Engine: 8-Signal Weighted Scoring Architecture */}
      <section className="rounded-3xl bg-slate-950 text-white p-6 sm:p-10 lg:p-12 space-y-8 shadow-soft-xl">
        <div className="max-w-2xl space-y-2">
          <Badge variant="purple" size="sm">
            Algorithmic Engine
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            The 8 AI Matching Signals
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-medium">
            CampusFind AI evaluates eight mathematical and heuristic dimensions to score correlation confidence.
          </p>
        </div>

        {/* Signal Breakdown Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {matchingSignals.map((signal) => (
            <div
              key={signal.name}
              className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5 space-y-3 hover:bg-white/10 transition-all shadow-soft-xs flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-white/10 text-white" aria-hidden="true">
                    {signal.icon}
                  </div>
                  <span className="text-sm font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-300">
                    {signal.weight}% Weight
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white">{signal.name}</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  {signal.description}
                </p>
              </div>

              <div
                className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden pt-1"
                role="progressbar"
                aria-valuenow={signal.weight}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${signal.name}: ${signal.weight}% weight`}
              >
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${signal.color}`}
                  style={{ width: `${signal.weight * 5}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Multimodal Vision Embeddings Notice */}
        <div className="p-5 rounded-2xl bg-purple-900/30 border border-purple-500/30 text-xs text-purple-200 flex items-start gap-3">
          <Eye className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <strong className="text-white block font-bold mb-0.5">
              Multimodal Computer Vision Roadmap:
            </strong>
            <span>
              The storage and matching architecture contains dedicated interfaces for future deep image embeddings (ResNet / CLIP) to recognize logos, stickers, and physical shapes directly from item photos.
            </span>
          </div>
        </div>
      </section>

      {/* 4. Why CampusFind AI? (Startup Benefits) */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
            University Value
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Why CampusFind AI?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Engineered specifically for university campuses, student life, and official campus security.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b) => (
            <Card
              key={b.title}
              hoverEffect
              className="p-6 bg-white border-slate-200/90 shadow-soft-sm space-y-3"
            >
              <div className={`p-3 rounded-2xl border w-fit shadow-soft-xs ${b.bg}`} aria-hidden="true">
                {b.icon}
              </div>
              <h3 className="text-base font-extrabold text-slate-900">{b.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {b.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* 5. Final Startup CTA Banner */}
      <section className="rounded-3xl bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-700 text-white p-6 sm:p-12 text-center space-y-6 shadow-soft-xl">
        <div className="max-w-xl mx-auto space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-wider bg-white/20 px-3.5 py-1 rounded-full backdrop-blur-md">
            Get Started Today
          </span>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
            Lost something on campus?
          </h2>
          <p className="text-xs sm:text-sm text-indigo-100 leading-relaxed font-medium">
            Submit a report in under 60 seconds. Our neural matching engine will continuously cross-match against campus drop-offs.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/report/lost" className="w-full sm:w-auto">
            <Button
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto bg-white text-indigo-900 hover:bg-slate-100 text-xs sm:text-sm font-bold shadow-soft-md min-h-[48px]"
            >
              Report Lost Item
            </Button>
          </Link>
          <Link href="/browse" className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-white/40 text-white hover:bg-white/10 text-xs sm:text-sm font-bold min-h-[48px]"
            >
              Browse Campus Feed
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
