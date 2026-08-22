'use client';

import React, { useState } from 'react';
import { Search, X, SlidersHorizontal, ArrowUpDown, Sparkles, Filter } from 'lucide-react';
import { ReportType } from '@/types';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { MOCK_BUILDINGS } from '@/lib/mock/mock-data';

export type SortOption = 'newest' | 'relevance' | 'confidence' | 'oldest';
export type DateFilterOption = 'all' | 'today' | '3days' | 'week' | 'month';
export type ConfidenceFilterOption = 'all' | 'has_match' | 'high_match';

export interface ReportFiltersProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedType: ReportType | 'all';
  onTypeChange: (t: ReportType | 'all') => void;
  selectedCategory: string;
  onCategoryChange: (c: string) => void;
  selectedBuilding: string;
  onBuildingChange: (b: string) => void;
  selectedDate: DateFilterOption;
  onDateChange: (d: DateFilterOption) => void;
  selectedConfidence: ConfidenceFilterOption;
  onConfidenceChange: (cf: ConfidenceFilterOption) => void;
  selectedStatus: string;
  onStatusChange: (s: string) => void;
  selectedSort: SortOption;
  onSortChange: (s: SortOption) => void;
  onReset: () => void;
  totalCount: number;
  filteredCount: number;
}

const CATEGORIES = [
  'All Categories',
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

export function ReportFilters({
  searchQuery,
  onSearchChange,
  selectedType,
  onTypeChange,
  selectedCategory,
  onCategoryChange,
  selectedBuilding,
  onBuildingChange,
  selectedDate,
  onDateChange,
  selectedConfidence,
  onConfidenceChange,
  selectedStatus,
  onStatusChange,
  selectedSort,
  onSortChange,
  onReset,
  totalCount,
  filteredCount,
}: ReportFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedType !== 'all' ||
    selectedCategory !== 'all' ||
    selectedBuilding !== 'all' ||
    selectedDate !== 'all' ||
    selectedConfidence !== 'all' ||
    selectedStatus !== 'all' ||
    selectedSort !== 'newest';

  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-6 shadow-soft-sm space-y-5">
      {/* Top Search Bar & Type Toggle */}
      <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
        {/* Dynamic Real-time Search Input */}
        <div className="flex-1">
          <Input
            placeholder="Search for phones, wallets, bags, ID cards..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            leftIcon={<Search className="w-4 h-4 text-slate-400" />}
            rightIcon={
              searchQuery ? (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="p-1 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : null
            }
          />
        </div>

        {/* Type Segmented Buttons (All / Lost / Found) */}
        <div
          role="radiogroup"
          aria-label="Filter by item report type"
          className="inline-flex bg-slate-100 p-1 rounded-2xl border border-slate-200/80 shrink-0 shadow-inner"
        >
          <button
            type="button"
            role="radio"
            aria-checked={selectedType === 'all'}
            onClick={() => onTypeChange('all')}
            className={`min-h-[40px] px-3.5 sm:px-4 py-2 text-xs font-extrabold rounded-xl transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
              selectedType === 'all'
                ? 'bg-white text-slate-900 shadow-soft-xs'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            All Items
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={selectedType === 'lost'}
            onClick={() => onTypeChange('lost')}
            className={`min-h-[40px] px-3.5 sm:px-4 py-2 text-xs font-extrabold rounded-xl transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 ${
              selectedType === 'lost'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-slate-700 hover:text-rose-700'
            }`}
          >
            Lost
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={selectedType === 'found'}
            onClick={() => onTypeChange('found')}
            className={`min-h-[40px] px-3.5 sm:px-4 py-2 text-xs font-extrabold rounded-xl transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
              selectedType === 'found'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-700 hover:text-emerald-700'
            }`}
          >
            Found
          </button>
        </div>
      </div>

      {/* Primary Filters Row: Category, Location, Sort By, Advanced Toggle */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-slate-100 items-end">
        {/* Category Dropdown */}
        <div>
          <Select
            label="Category"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c === 'All Categories' ? 'all' : c}>
                {c}
              </option>
            ))}
          </Select>
        </div>

        {/* Campus Location Dropdown */}
        <div>
          <Select
            label="Campus Location"
            value={selectedBuilding}
            onChange={(e) => onBuildingChange(e.target.value)}
          >
            <option value="all">All Campus Locations</option>
            {MOCK_BUILDINGS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </Select>
        </div>

        {/* Sort By Dropdown */}
        <div>
          <Select
            label="Sort By"
            value={selectedSort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
          >
            <option value="newest">Newest First</option>
            <option value="relevance">Most Relevant</option>
            <option value="confidence">Highest Match Confidence</option>
            <option value="oldest">Oldest First</option>
          </Select>
        </div>

        {/* Advanced Filters Button */}
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant={showAdvanced ? 'primary' : 'outline'}
            size="md"
            leftIcon={<SlidersHorizontal className="w-4 h-4" />}
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="w-full justify-center text-xs font-bold"
          >
            {showAdvanced ? 'Hide Filters' : 'More Filters'}
          </Button>

          {hasActiveFilters && (
            <Button
              type="button"
              variant="ghost"
              size="md"
              leftIcon={<X className="w-3.5 h-3.5" />}
              onClick={onReset}
              className="text-xs text-slate-500 hover:text-rose-600 shrink-0"
              title="Clear all filters"
            >
              Reset
            </Button>
          )}
        </div>
      </div>

      {/* Advanced Filters Collapsible Row: Date, Status, Match Confidence */}
      {showAdvanced && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200/80 animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Date Filter */}
          <div>
            <Select
              label="Date Reported"
              value={selectedDate}
              onChange={(e) => onDateChange(e.target.value as DateFilterOption)}
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="3days">Past 3 Days</option>
              <option value="week">Past Week</option>
              <option value="month">Past Month</option>
            </Select>
          </div>

          {/* Status Filter */}
          <div>
            <Select
              label="Report Status"
              value={selectedStatus}
              onChange={(e) => onStatusChange(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="active">Active Reports</option>
              <option value="potential-match">Potential Match Found</option>
              <option value="resolved">Resolved / Claimed</option>
              <option value="closed">Closed</option>
            </Select>
          </div>

          {/* Match Confidence Filter */}
          <div>
            <Select
              label="AI Match Confidence"
              value={selectedConfidence}
              onChange={(e) => onConfidenceChange(e.target.value as ConfidenceFilterOption)}
            >
              <option value="all">All Reports</option>
              <option value="has_match">Has AI Match Candidate</option>
              <option value="high_match">High Confidence (&gt;=85%)</option>
            </Select>
          </div>
        </div>
      )}

      {/* Active Filter Pills Bar */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs">
          <span className="font-bold text-slate-600 text-[11px] uppercase tracking-wider">
            Active Filters:
          </span>

          {searchQuery && (
            <span className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-900 border border-indigo-200 px-2.5 py-0.5 rounded-lg text-xs font-semibold">
              Query: &ldquo;{searchQuery}&rdquo;
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="hover:text-indigo-950 p-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded"
                aria-label="Remove search query filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedType !== 'all' && (
            <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-900 border border-slate-200 px-2.5 py-0.5 rounded-lg text-xs font-semibold capitalize">
              Type: {selectedType}
              <button
                type="button"
                onClick={() => onTypeChange('all')}
                className="hover:text-slate-950 p-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded"
                aria-label="Remove type filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedCategory !== 'all' && (
            <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-900 border border-slate-200 px-2.5 py-0.5 rounded-lg text-xs font-semibold">
              Category: {selectedCategory}
              <button
                type="button"
                onClick={() => onCategoryChange('all')}
                className="hover:text-slate-950 p-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded"
                aria-label="Remove category filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedBuilding !== 'all' && (
            <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-900 border border-slate-200 px-2.5 py-0.5 rounded-lg text-xs font-semibold">
              Location: {selectedBuilding}
              <button
                type="button"
                onClick={() => onBuildingChange('all')}
                className="hover:text-slate-950 p-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded"
                aria-label="Remove location filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedConfidence !== 'all' && (
            <span className="inline-flex items-center gap-1 bg-purple-50 text-purple-900 border border-purple-200 px-2.5 py-0.5 rounded-lg text-xs font-semibold">
              <Sparkles className="w-3 h-3" aria-hidden="true" /> {selectedConfidence === 'high_match' ? 'High Match (>=85%)' : 'Has Match'}
              <button
                type="button"
                onClick={() => onConfidenceChange('all')}
                className="hover:text-purple-950 p-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 rounded"
                aria-label="Remove match confidence filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedDate !== 'all' && (
            <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-900 border border-slate-200 px-2.5 py-0.5 rounded-lg text-xs font-semibold">
              Date: {selectedDate}
              <button
                type="button"
                onClick={() => onDateChange('all')}
                className="hover:text-slate-950 p-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded"
                aria-label="Remove date filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedStatus !== 'all' && (
            <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-900 border border-slate-200 px-2.5 py-0.5 rounded-lg text-xs font-semibold">
              Status: {selectedStatus}
              <button
                type="button"
                onClick={() => onStatusChange('all')}
                className="hover:text-slate-950 p-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded"
                aria-label="Remove status filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          <button
            type="button"
            onClick={onReset}
            className="text-[11px] font-bold text-rose-600 hover:text-rose-800 underline ml-auto cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 rounded p-1"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}
