'use client';

import { Check, SkipForward, Reply } from 'lucide-react';
import type { Email, EmailClassification } from '@/lib/types';

interface EmailCardProps {
  email: Email;
  isSelected: boolean;
  onToggleSelect: () => void;
  onSkip: () => void;
}

const classificationConfig: Record<
  EmailClassification,
  { label: string; bgColor: string; textColor: string }
> = {
  job: { label: 'Job', bgColor: 'bg-emerald-500/20', textColor: 'text-emerald-600 dark:text-emerald-400' },
  interview: { label: 'Interview', bgColor: 'bg-amber-500/20', textColor: 'text-amber-600 dark:text-amber-400' },
  person: { label: 'Personal', bgColor: 'bg-blue-500/20', textColor: 'text-blue-600 dark:text-blue-400' },
  newsletter: { label: 'Newsletter', bgColor: 'bg-gray-500/20', textColor: 'text-gray-600 dark:text-gray-400' },
  spam: { label: 'Spam', bgColor: 'bg-red-500/20', textColor: 'text-red-600 dark:text-red-400' },
};

export function EmailCard({ email, isSelected, onToggleSelect, onSkip }: EmailCardProps) {
  const classification = classificationConfig[email.classification];

  return (
    <div
      className={`relative backdrop-blur-xl bg-card border rounded-2xl p-5 transition-all duration-300 hover:shadow-lg ${
        isSelected
          ? 'border-emerald-500 shadow-emerald-500/20 shadow-lg'
          : 'border-border hover:border-primary/30'
      }`}
    >
      {/* Selected overlay */}
      {isSelected && (
        <div className="absolute top-3 right-3 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg animate-in zoom-in duration-200">
          <Check className="w-5 h-5 text-white" />
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-3 pr-10">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            <span className="font-semibold text-foreground truncate">{email.sender.name}</span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${classification.bgColor} ${classification.textColor}`}
            >
              {classification.label}
            </span>
          </div>
          <span className="text-sm text-muted-foreground truncate block">{email.sender.email}</span>
        </div>
        <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">{email.date}</span>
      </div>

      {/* Subject */}
      <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2">{email.subject}</h3>

      {/* Preview */}
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{email.preview}</p>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={onToggleSelect}
          className={`flex-1 py-2.5 px-4 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
            isSelected
              ? 'bg-emerald-500 text-white hover:bg-emerald-600'
              : 'bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] text-white hover:opacity-90'
          }`}
        >
          {isSelected ? (
            <>
              <Check className="w-4 h-4" />
              Selected
            </>
          ) : (
            <>
              <Reply className="w-4 h-4" />
              Reply
            </>
          )}
        </button>
        <button
          onClick={onSkip}
          className="py-2.5 px-4 rounded-xl font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-all duration-200 flex items-center justify-center gap-2"
        >
          <SkipForward className="w-4 h-4" />
          Skip
        </button>
      </div>
    </div>
  );
}
