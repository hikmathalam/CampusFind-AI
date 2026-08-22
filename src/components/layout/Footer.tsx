import React from 'react';
import Link from 'next/link';
import { Sparkles, ShieldCheck, Cpu, Database, MapPin, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/70 backdrop-blur-md mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-indigo-600 flex items-center justify-center shadow-sm">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="text-base font-extrabold text-slate-900 tracking-tight">
                CampusFind <span className="text-indigo-600">AI</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
              Automated smart campus Lost & Found platform powered by AI image recognition, cross-correlation matching, and safe verified campus handoffs.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500 pt-2">
              <span className="flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-md text-slate-700">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Safe Verified Campus Network
              </span>
              <span className="flex items-center gap-1 bg-indigo-50 px-2.5 py-1 rounded-md text-indigo-700">
                <Cpu className="w-3.5 h-3.5 text-indigo-600" /> AI Neural Match Engine
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <nav aria-label="Footer Navigation">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Application
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-700">
              <li>
                <Link href="/" className="hover:text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded px-1 -ml-1 transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/browse" className="hover:text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded px-1 -ml-1 transition-colors">
                  Browse Campus Feed
                </Link>
              </li>
              <li>
                <Link href="/report/lost" className="hover:text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded px-1 -ml-1 transition-colors">
                  Report Lost Item
                </Link>
              </li>
              <li>
                <Link href="/report/found" className="hover:text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded px-1 -ml-1 transition-colors">
                  Report Found Item
                </Link>
              </li>
              <li>
                <Link href="/matches" className="hover:text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded px-1 -ml-1 transition-colors">
                  AI Matches Center
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded px-1 -ml-1 transition-colors">
                  How AI Matching Works
                </Link>
              </li>
            </ul>
          </nav>

          {/* Campus Desks */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Campus Drop-off Desks
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-700">
              <li className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" aria-hidden="true" />
                <span>Library Learning Commons (Desk 1)</span>
              </li>
              <li className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" aria-hidden="true" />
                <span>Student Union Front Desk</span>
              </li>
              <li className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" aria-hidden="true" />
                <span>Campus Safety & Security HQ</span>
              </li>
              <li className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" aria-hidden="true" />
                <span>Engineering Hall Info Hub</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200/80 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600 gap-4">
          <p>© {new Date().getFullYear()} CampusFind AI. Built for Smart University Campuses.</p>
          <div className="flex items-center gap-4">
            <Link href="/about" className="hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded px-1 transition-colors">
              Privacy & Safeguards
            </Link>
            <Link href="/about" className="hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded px-1 transition-colors">
              Safety Verification Guidelines
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
