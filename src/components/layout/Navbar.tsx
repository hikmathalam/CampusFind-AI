'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sparkles,
  Search,
  PlusCircle,
  HelpCircle,
  Menu,
  X,
  Layers,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  PackageSearch,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Dashboard', icon: <Layers className="w-4 h-4" /> },
    { href: '/browse', label: 'Browse', icon: <Search className="w-4 h-4" /> },
    { href: '/report/lost', label: 'Report Lost', icon: <AlertCircle className="w-4 h-4 text-rose-500" /> },
    { href: '/report/found', label: 'Report Found', icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" /> },
    {
      href: '/matches',
      label: 'AI Matches',
      icon: <Sparkles className="w-4 h-4 text-purple-600" />,
      badge: 'Live',
    },
    { href: '/about', label: 'About', icon: <HelpCircle className="w-4 h-4" /> },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md transition-all shadow-soft-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-600 p-0.5 shadow-md shadow-indigo-600/20 group-hover:scale-105 transition-transform">
                <div className="h-full w-full bg-white rounded-[10px] flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                </div>
              </div>
              <div>
                <span className="text-base font-extrabold tracking-tight text-slate-900 flex items-center gap-1">
                  CampusFind <span className="text-indigo-600">AI</span>
                </span>
                <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest -mt-1">
                  Smart Lost & Found
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation links */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-semibold" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'min-h-[40px] px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600',
                    isActive
                      ? 'text-indigo-700 bg-indigo-50/90 font-bold shadow-soft-xs'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="opacity-80" aria-hidden="true">{link.icon}</span>
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="bg-purple-100 text-purple-800 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-purple-200">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <Button
              variant="primary"
              size="sm"
              leftIcon={<PlusCircle className="w-4 h-4" />}
              onClick={() => setReportModalOpen(true)}
              className="shadow-md shadow-indigo-600/25"
            >
              Report an Item
            </Button>
          </div>

          {/* Mobile buttons */}
          <div className="lg:hidden flex items-center gap-1.5 sm:gap-2">
            <Button
              variant="primary"
              size="sm"
              leftIcon={<PlusCircle className="w-3.5 h-3.5" />}
              onClick={() => setReportModalOpen(true)}
              className="sm:hidden text-xs py-1 px-2.5 min-h-[38px]"
            >
              Report
            </Button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-1.5 animate-fade-in shadow-xl"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600',
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-100'
                      : 'text-slate-700 hover:bg-slate-50'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <div className="flex items-center gap-2.5">
                    <span aria-hidden="true">{link.icon}</span>
                    <span>{link.label}</span>
                  </div>
                  {link.badge && (
                    <span className="bg-purple-100 text-purple-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-purple-200">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <Button
                variant="primary"
                size="md"
                leftIcon={<PlusCircle className="w-4 h-4" />}
                className="w-full justify-center min-h-[44px]"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setReportModalOpen(true);
                }}
              >
                Report an Item
              </Button>
            </div>
          </nav>
        )}
      </header>

      {/* Quick Action Modal: Choose Report Type */}
      <Modal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        title="What would you like to report?"
        description="Select the type of report you want to file. CampusFind AI will automatically begin scanning for potential cross-matches."
        maxWidth="md"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {/* Lost Option */}
          <Link
            href="/report/lost"
            onClick={() => setReportModalOpen(false)}
            className="flex flex-col items-start p-4 rounded-2xl border-2 border-slate-100 hover:border-rose-300 hover:bg-rose-50/50 transition-all group text-left"
          >
            <div className="p-2.5 rounded-xl bg-rose-100 text-rose-600 mb-3 group-hover:scale-110 transition-transform">
              <AlertCircle className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 group-hover:text-rose-700">
              I Lost an Item
            </h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Describe your missing item, upload reference images, and get notified on matches.
            </p>
            <span className="text-xs font-semibold text-rose-600 mt-3 flex items-center gap-1">
              File Lost Report <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          {/* Found Option */}
          <Link
            href="/report/found"
            onClick={() => setReportModalOpen(false)}
            className="flex flex-col items-start p-4 rounded-2xl border-2 border-slate-100 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all group text-left"
          >
            <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-600 mb-3 group-hover:scale-110 transition-transform">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700">
              I Found an Item
            </h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Take a quick photo or describe what you found to reunite it with its rightful owner.
            </p>
            <span className="text-xs font-semibold text-emerald-600 mt-3 flex items-center gap-1">
              File Found Report <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </Modal>
    </>
  );
}
