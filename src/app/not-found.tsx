import React from 'react';
import Link from 'next/link';
import { FileQuestion, Compass, Home, PlusCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <Card className="max-w-lg w-full p-8 sm:p-10 text-center bg-white border-slate-200/90 shadow-soft-xl rounded-3xl space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mx-auto shadow-soft-xs">
          <FileQuestion className="w-10 h-10 stroke-[1.5]" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            404 • Page Not Found
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Lost on campus?
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed font-medium">
            The page, report, or match you requested does not exist or may have been relocated.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <Link href="/browse" className="w-full">
            <Button
              variant="primary"
              size="md"
              leftIcon={<Compass className="w-4 h-4" />}
              className="w-full justify-center text-xs font-bold"
            >
              Browse Reports
            </Button>
          </Link>
          <Link href="/" className="w-full">
            <Button
              variant="outline"
              size="md"
              leftIcon={<Home className="w-4 h-4" />}
              className="w-full justify-center text-xs font-bold"
            >
              Back to Home
            </Button>
          </Link>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-center gap-4 text-xs font-bold text-slate-500">
          <Link href="/report/lost" className="hover:text-indigo-600">
            Report Lost
          </Link>
          <span>•</span>
          <Link href="/report/found" className="hover:text-emerald-600">
            Report Found
          </Link>
          <span>•</span>
          <Link href="/matches" className="hover:text-purple-600">
            AI Matches
          </Link>
        </div>
      </Card>
    </div>
  );
}
