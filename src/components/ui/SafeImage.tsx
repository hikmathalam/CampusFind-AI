'use client';

import React, { useState } from 'react';
import Image, { ImageProps } from 'next/image';
import {
  Laptop,
  CreditCard,
  Book,
  Briefcase,
  Shirt,
  Watch,
  Key,
  PenTool,
  Package,
  Headphones,
  ImageOff,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SafeImageProps extends Omit<ImageProps, 'src'> {
  src?: string | null;
  alt: string;
  category?: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
}

// Category-specific placeholder icons
const getCategoryIcon = (category?: string) => {
  const cat = (category || '').toLowerCase();
  if (cat.includes('headphone') || cat.includes('audio') || cat.includes('sound')) {
    return <Headphones className="w-8 h-8 stroke-[1.5] text-indigo-400" />;
  }
  if (cat.includes('elect') || cat.includes('phone') || cat.includes('macbook') || cat.includes('calc')) {
    return <Laptop className="w-8 h-8 stroke-[1.5] text-blue-400" />;
  }
  if (cat.includes('id') || cat.includes('card')) {
    return <CreditCard className="w-8 h-8 stroke-[1.5] text-purple-400" />;
  }
  if (cat.includes('book')) {
    return <Book className="w-8 h-8 stroke-[1.5] text-emerald-400" />;
  }
  if (cat.includes('bag') || cat.includes('wallet') || cat.includes('backpack')) {
    return <Briefcase className="w-8 h-8 stroke-[1.5] text-amber-400" />;
  }
  if (cat.includes('cloth') || cat.includes('jacket') || cat.includes('hoodie')) {
    return <Shirt className="w-8 h-8 stroke-[1.5] text-rose-400" />;
  }
  if (cat.includes('access') || cat.includes('watch') || cat.includes('ring')) {
    return <Watch className="w-8 h-8 stroke-[1.5] text-cyan-400" />;
  }
  if (cat.includes('key')) {
    return <Key className="w-8 h-8 stroke-[1.5] text-yellow-400" />;
  }
  if (cat.includes('stat') || cat.includes('pen')) {
    return <PenTool className="w-8 h-8 stroke-[1.5] text-teal-400" />;
  }
  return <Package className="w-8 h-8 stroke-[1.5] text-slate-400" />;
};

export function SafeImage({
  src,
  alt,
  category,
  className,
  containerClassName,
  priority = false,
  fill = true,
  ...props
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // If no source is provided or error occurred, render professional category placeholder
  if (!src || hasError) {
    return (
      <div
        className={cn(
          'w-full h-full min-h-[120px] bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/80 flex flex-col items-center justify-center p-4 text-center select-none',
          containerClassName
        )}
        role="img"
        aria-label={alt || 'Item placeholder'}
      >
        <div className="p-3 rounded-2xl bg-white shadow-soft-xs border border-slate-200/60 mb-2">
          {getCategoryIcon(category)}
        </div>
        <span className="text-[11px] font-bold text-slate-600 truncate max-w-[90%]">
          {category || 'Campus Item'}
        </span>
        <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">
          {hasError ? 'Image unavailable' : 'No photo uploaded'}
        </span>
      </div>
    );
  }

  return (
    <div className={cn('relative w-full h-full overflow-hidden bg-slate-100', containerClassName)}>
      {isLoading && (
        <div className="absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center z-10">
          <div className="w-6 h-6 border-2 border-indigo-600/40 border-t-indigo-600 rounded-full animate-spin" />
        </div>
      )}

      <Image
        src={src}
        alt={alt || 'Campus item image'}
        fill={fill}
        priority={priority}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
        className={cn(
          'object-cover transition-opacity duration-300',
          isLoading ? 'opacity-0' : 'opacity-100',
          className
        )}
        {...props}
      />
    </div>
  );
}
