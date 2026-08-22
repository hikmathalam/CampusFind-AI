import React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  charLimit?: number;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, helperText, error, charLimit, value, onChange, ...props }, ref) => {
    const currentLength = typeof value === 'string' ? value.length : 0;

    return (
      <div className="w-full space-y-1.5 text-left">
        <div className="flex items-center justify-between">
          {label && (
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              {label}
            </label>
          )}
          {charLimit && (
            <span className="text-[11px] text-slate-400">
              {currentLength}/{charLimit}
            </span>
          )}
        </div>
        <textarea
          ref={ref}
          value={value}
          onChange={onChange}
          maxLength={charLimit}
          rows={props.rows || 4}
          className={cn(
            'w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-soft-xs disabled:opacity-50 disabled:bg-slate-50 resize-y',
            error && 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/20',
            className
          )}
          {...props}
        />
        {helperText && !error && <p className="text-xs text-slate-500 pl-1">{helperText}</p>}
        {error && <p className="text-xs text-rose-600 font-medium pl-1">{error}</p>}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
