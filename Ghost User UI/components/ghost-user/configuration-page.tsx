'use client';

import { useState } from 'react';
import { Ghost, Mail, Sparkles, ChevronRight, Loader2 } from 'lucide-react';
import type { ScanConfig, FilterType } from '@/lib/types';

interface ConfigurationPageProps {
  onStart: (config: ScanConfig) => void;
  isLoading?: boolean;
  error?: string | null;
}

const filterOptions: { value: FilterType; label: string; description: string }[] = [
  { value: 'all-important', label: 'All Important', description: 'Jobs, interviews & personal emails' },
  { value: 'job-opportunities', label: 'Job Opportunities', description: 'Only job-related emails' },
  { value: 'interviews-only', label: 'Interviews Only', description: 'Interview invites & confirmations' },
  { value: 'all', label: 'All Emails', description: 'Everything in your inbox' },
];

export function ConfigurationPage({ onStart, isLoading = false, error = null }: ConfigurationPageProps) {
  const [emailCount, setEmailCount] = useState(50);
  const [filterType, setFilterType] = useState<FilterType>('all-important');

  const handleStart = () => {
    onStart({ emailCount, filterType });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-end)] flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Glass card */}
        <div className="backdrop-blur-xl bg-[var(--glass)] border border-[var(--glass-border)] rounded-3xl p-8 shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-end)] rounded-2xl mb-4 shadow-lg">
              <Ghost className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Ghost User</h1>
            <p className="text-muted-foreground">AI-powered email assistant</p>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-600 text-sm">
              <strong>Error:</strong> {error}
            </div>
          )}

          {/* Email count slider */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-foreground mb-3">
              <Mail className="w-4 h-4 inline mr-2" />
              Emails to scan
            </label>
            <div className="relative">
              <input
                type="range"
                min="1"
                max="100"
                value={emailCount}
                onChange={(e) => setEmailCount(Number(e.target.value))}
                disabled={isLoading}
                className="w-full h-2 bg-muted rounded-full appearance-none cursor-pointer accent-primary disabled:opacity-50"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>1</span>
                <span className="text-lg font-bold text-primary">{emailCount}</span>
                <span>100</span>
              </div>
            </div>
          </div>

          {/* Filter type */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-foreground mb-3">
              <Sparkles className="w-4 h-4 inline mr-2" />
              Filter type
            </label>
            <div className="space-y-2">
              {filterOptions.map((option) => (
                <label
                  key={option.value}
                  className={`flex items-center p-4 rounded-xl cursor-pointer transition-all duration-200 ${filterType === option.value
                      ? 'bg-primary/10 border-2 border-primary'
                      : 'bg-muted/50 border-2 border-transparent hover:bg-muted'
                    } ${isLoading ? 'opacity-50 pointer-events-none' : ''}`}
                >
                  <input
                    type="radio"
                    name="filterType"
                    value={option.value}
                    checked={filterType === option.value}
                    onChange={(e) => setFilterType(e.target.value as FilterType)}
                    disabled={isLoading}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center transition-all ${filterType === option.value
                        ? 'border-primary bg-primary'
                        : 'border-muted-foreground'
                      }`}
                  >
                    {filterType === option.value && (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-foreground">{option.label}</div>
                    <div className="text-sm text-muted-foreground">{option.description}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Start button */}
          <button
            onClick={handleStart}
            disabled={isLoading}
            className="w-full py-4 px-6 bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] text-white font-semibold rounded-xl hover:opacity-90 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg flex items-center justify-center gap-2 text-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Scanning...
              </>
            ) : (
              <>
                Start Scanning
                <ChevronRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>

        {/* Footer */}
        <p className="text-center text-white/60 text-sm mt-6">
          Securely connects to your Gmail account
        </p>
      </div>
    </div>
  );
}
