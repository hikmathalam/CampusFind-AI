'use client';

import React, { useState, useRef, DragEvent, ChangeEvent, KeyboardEvent } from 'react';
import Image from 'next/image';
import {
  UploadCloud,
  X,
  RefreshCw,
  Image as ImageIcon,
  AlertCircle,
  Sparkles,
  CheckCircle2,
  FileImage,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { storageService, ALLOWED_IMAGE_TYPES, MAX_FILE_SIZE_BYTES } from '@/lib/services/storage-service';
import { cn } from '@/lib/utils';

export interface ImageUploaderProps {
  value?: string;
  onChange: (url: string) => void;
  onRemove?: () => void;
  maxSizeMB?: number;
  label?: string;
  helperText?: string;
  error?: string;
  className?: string;
}

// Sample presets for quick demo testing
const SAMPLE_PRESETS = [
  {
    name: 'JBL Headphones',
    url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Samsung Bottle',
    url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Student ID Card',
    url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Leather Wallet',
    url: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'MacBook Pro',
    url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
  },
];

export function ImageUploader({
  value,
  onChange,
  onRemove,
  label = 'Item Photo (Visual Evidence)',
  helperText = 'Upload a clear photo to enable AI image cross-matching. Max size: 5.0 MB (JPEG, PNG, WebP).',
  error: externalError,
  className,
}: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const displayError = localError || externalError;

  const processFile = async (file: File) => {
    setLocalError(null);

    // 1. Validate File
    const validation = storageService.validateImage(file);
    if (!validation.valid) {
      setLocalError(validation.error || 'Invalid image file.');
      return;
    }

    try {
      setIsUploading(true);
      // 2. Upload via Storage Service Abstraction
      const result = await storageService.uploadImage(file);
      onChange(result.url);
    } catch (err: any) {
      setLocalError(err.message || 'Failed to process and upload image.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  const handleTriggerInput = () => {
    fileInputRef.current?.click();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleTriggerInput();
    }
  };

  const handleRemoveImage = () => {
    setLocalError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onRemove ? onRemove() : onChange('');
  };

  return (
    <div className={cn('space-y-2.5', className)}>
      {/* Accessible Label */}
      {label && (
        <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
          {label}
        </label>
      )}

      {/* Hidden Native File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept={ALLOWED_IMAGE_TYPES.join(',')}
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload item image"
      />

      {/* State 1: Active Uploaded Image Preview */}
      {value ? (
        <div className="relative rounded-2xl overflow-hidden border border-indigo-200 bg-slate-900 group shadow-soft-sm">
          <div className="relative h-56 sm:h-64 w-full">
            <Image
              src={value}
              alt="Item photo preview"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-90" />
          </div>

          {/* Action Overlay Toolbar */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
            <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20 text-white text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Image Attached</span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleTriggerInput}
                leftIcon={<RefreshCw className="w-3 h-3" />}
                className="bg-white/90 hover:bg-white text-slate-900 text-xs font-bold shadow-soft-xs"
              >
                Replace
              </Button>
              <Button
                type="button"
                variant="danger"
                size="sm"
                onClick={handleRemoveImage}
                leftIcon={<X className="w-3 h-3" />}
                className="text-xs font-bold shadow-soft-xs"
              >
                Remove
              </Button>
            </div>
          </div>
        </div>
      ) : (
        /* State 2: Drag & Drop Dropzone */
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleTriggerInput}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="button"
          aria-label="Drag and drop or click to upload item photo"
          className={cn(
            'border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center cursor-pointer transition-all duration-200 outline-none flex flex-col items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2',
            isDragging
              ? 'border-indigo-500 bg-indigo-50/70 scale-[1.01]'
              : 'border-slate-300 bg-slate-50/60 hover:bg-slate-100/80 hover:border-slate-400'
          )}
        >
          {isUploading ? (
            <div className="space-y-2 py-4" aria-live="polite">
              <div className="w-10 h-10 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" aria-hidden="true" />
              <p className="text-xs font-bold text-indigo-600">Processing visual evidence...</p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mx-auto shadow-soft-xs" aria-hidden="true">
                <UploadCloud className="w-6 h-6 stroke-[1.75]" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-slate-900">
                  <span className="text-indigo-600 underline">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-slate-600 mt-1 font-medium">
                  PNG, JPG, WebP, or GIF (max. 5MB)
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Error Feedback Message */}
      {displayError && (
        <div role="alert" className="flex items-center gap-1.5 text-xs text-rose-600 font-semibold mt-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{displayError}</span>
        </div>
      )}

      {/* Helper Text */}
      {!displayError && helperText && (
        <p className="text-xs text-slate-600 leading-relaxed font-medium">
          {helperText}
        </p>
      )}

      {/* Demo Preset Quick-Pick Chips */}
      <div className="pt-2">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2">
          <Sparkles className="w-3 h-3 text-purple-600" aria-hidden="true" />
          <span>Demo Presets (1-Click Sample Photos):</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SAMPLE_PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLocalError(null);
                onChange(preset.url);
              }}
              className="min-h-[38px] text-[11px] font-bold px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-800 hover:bg-purple-50 hover:border-purple-300 hover:text-purple-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 transition-all shadow-soft-xs cursor-pointer flex items-center gap-1"
            >
              + {preset.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
