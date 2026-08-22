import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ShieldCheck,
  Cpu,
  Lock,
  Eye,
  CheckCircle2,
  Users,
  Building,
  ArrowRight,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export default function AboutPage() {
  const faqs = [
    {
      q: 'How does CampusFind AI match lost items with found reports?',
      a: 'We combine multimodal AI image analysis (extracting colors, brand logos, sticker patterns, and OCR text) with semantic description matching and campus building floor-level geolocation to compute real-time similarity probabilities.',
    },
    {
      q: 'Is my personal information protected from public view?',
      a: 'Yes. Sensitive personal details (such as official student ID serial numbers, wallet cash amounts, and secret phone lock wallpapers) are shielded and used strictly by Campus Security for claim verification questions.',
    },
    {
      q: 'What happens when an item is turned into a campus desk?',
      a: 'Designated campus staff (Library, Student Union, Athletics Center) log the item into CampusFind AI with custody locker numbers. Owners receive an automated match notification and can present their digital pickup pass.',
    },
    {
      q: 'Can faculty and visitor staff use the platform?',
      a: 'CampusFind AI is open to students, faculty, staff, and campus visitors across all recognized university facilities.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 py-2">
      <PageHeader
        breadcrumbs={[
          { label: 'Dashboard', href: '/' },
          { label: 'About Platform' },
        ]}
        badgeText="About CampusFind AI"
        badgeVariant="primary"
        title="Next-Generation Smart Campus Lost & Found"
        subtitle="Designed to eliminate traditional campus lost-and-found friction through AI computer vision, instant cross-matching, and trusted security verification."
      />

      {/* Core Mission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-white border-slate-200/90 shadow-soft-sm space-y-3">
          <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600 w-fit">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Neural Matching</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            Automated image embeddings and NLP similarity algorithms match lost item reports with found items in under 3 seconds.
          </p>
        </Card>

        <Card className="p-6 bg-white border-slate-200/90 shadow-soft-sm space-y-3">
          <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 w-fit">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Campus Verification</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            Seamless integration with official campus lost & found desks, ensuring only verified owners retrieve valuable property.
          </p>
        </Card>

        <Card className="p-6 bg-white border-slate-200/90 shadow-soft-sm space-y-3">
          <div className="p-3 rounded-2xl bg-purple-50 text-purple-600 w-fit">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Privacy Safeguards</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            Automatic redaction of confidential personal identifiers and encrypted ownership proof workflows.
          </p>
        </Card>
      </div>

      {/* AI Processing Pipeline Explanation */}
      <section className="bg-white rounded-3xl border border-slate-200/90 p-8 shadow-soft-md space-y-6">
        <div className="space-y-2">
          <Badge variant="purple" size="sm">
            Architecture
          </Badge>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            The Multi-Factor Matching Algorithm
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Unlike simple text search boards, CampusFind AI evaluates 5 distinct weighted dimensions:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
            <div className="font-bold text-xs text-slate-900">1. Category & Type (30%)</div>
            <p className="text-xs text-slate-500">
              Taxonomy classification across electronics, IDs, wallets, keys, and accessories.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
            <div className="font-bold text-xs text-slate-900">2. Semantic Keywords (25%)</div>
            <p className="text-xs text-slate-500">
              Natural language processing extracts brand names, stickers, and color tokens.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
            <div className="font-bold text-xs text-slate-900">3. Geolocation & Floor (20%)</div>
            <p className="text-xs text-slate-500">
              Proximity calculations matching campus building coordinates and specific study wings.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
            <div className="font-bold text-xs text-slate-900">4. Visual AI Features (15%)</div>
            <p className="text-xs text-slate-500">
              Computer vision color histograms, logo detection, and OCR text extraction.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <Card key={idx} className="p-5 bg-white border-slate-200/90 shadow-soft-xs">
              <h4 className="text-sm font-bold text-slate-900 mb-1.5">
                {faq.q}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {faq.a}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-3xl p-8 text-white shadow-soft-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <h3 className="text-xl font-extrabold">Ready to explore CampusFind AI?</h3>
          <p className="text-xs text-indigo-100 max-w-md">
            Check the campus lost & found directory or file a report to begin automated neural scanning.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/browse">
            <Button
              variant="outline"
              size="md"
              className="bg-white text-indigo-600 hover:bg-indigo-50 border-white shadow-sm font-bold"
            >
              Browse Directory
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
