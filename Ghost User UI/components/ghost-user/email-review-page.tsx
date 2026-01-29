'use client';

import { useState } from 'react';
import { Ghost, Sparkles, Mail } from 'lucide-react';
import { EmailCard } from './email-card';
import type { Email } from '@/lib/types';

interface EmailReviewPageProps {
  emails: Email[];
  onGenerateReplies: (selectedIds: string[]) => void;
  isLoading?: boolean;
  error?: string | null;
}

export function EmailReviewPage({ emails, onGenerateReplies, isLoading = false, error = null }: EmailReviewPageProps) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [visibleEmails, setVisibleEmails] = useState<Email[]>(emails);

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSkip = (id: string) => {
    setVisibleEmails((prev) => prev.filter((email) => email.id !== id));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const handleGenerateReplies = () => {
    onGenerateReplies(Array.from(selectedIds));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--gradient-start)]/10 to-[var(--gradient-end)]/10">
      {/* Header */}
      <header className="sticky top-0 z-10 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-end)] rounded-xl flex items-center justify-center">
                <Ghost className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
                  Ghost User
                  <span className="text-2xl" role="img" aria-label="ghost">
                    {'👻'}
                  </span>
                </h1>
                <p className="text-sm text-muted-foreground">Email Assistant</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="w-4 h-4" />
              <span>{visibleEmails.length} emails</span>
            </div>
          </div>
        </div>
      </header>

      {/* Email list */}
      <main className="max-w-4xl mx-auto px-4 py-6 pb-32">
        {visibleEmails.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">No emails to review</h2>
            <p className="text-muted-foreground">All emails have been processed</p>
          </div>
        ) : (
          <div className="space-y-4">
            {visibleEmails.map((email) => (
              <EmailCard
                key={email.id}
                email={email}
                isSelected={selectedIds.has(email.id)}
                onToggleSelect={() => handleToggleSelect(email.id)}
                onSkip={() => handleSkip(email.id)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Bottom sticky bar */}
      {selectedIds.size > 0 && (
        <div className="fixed bottom-0 left-0 right-0 backdrop-blur-xl bg-background/90 border-t border-border p-4 animate-in slide-in-from-bottom duration-300">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">{selectedIds.size}</span>
              </div>
              <span className="text-foreground font-medium">
                {selectedIds.size === 1 ? 'email selected' : 'emails selected'}
              </span>
            </div>
            <button
              onClick={handleGenerateReplies}
              className="py-3 px-6 bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] text-white font-semibold rounded-xl hover:opacity-90 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Generate Replies
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
