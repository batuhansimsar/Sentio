'use client';

import { useState, useEffect } from 'react';
import { Ghost, CheckCircle2, Loader2, Mail, Sparkles, ExternalLink } from 'lucide-react';
import type { Email } from '@/lib/types';

interface ProgressPageProps {
  selectedEmails: Email[];
  onComplete: () => void;
  isLoading?: boolean;
  error?: string | null;
}

type ProgressStage = 'analyzing' | 'generating' | 'complete';

export function ProgressPage({ selectedEmails, onComplete, isLoading = false, error = null }: ProgressPageProps) {
  const [stage, setStage] = useState<ProgressStage>('analyzing');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const totalEmails = selectedEmails.length;
  const currentEmail = selectedEmails[currentIndex];

  useEffect(() => {
    if (stage === 'complete') return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const increment = Math.random() * 8 + 2;
        const newProgress = Math.min(prev + increment, 100);

        // Handle stage transitions
        if (stage === 'analyzing' && newProgress >= 50) {
          setStage('generating');
        }

        if (stage === 'generating') {
          const emailProgress = (newProgress - 50) / 50;
          const newIndex = Math.min(
            Math.floor(emailProgress * totalEmails),
            totalEmails - 1
          );
          if (newIndex !== currentIndex) {
            setCurrentIndex(newIndex);
          }
        }

        if (newProgress >= 100) {
          setStage('complete');
          clearInterval(timer);
        }

        return newProgress;
      });
    }, 200);

    return () => clearInterval(timer);
  }, [stage, totalEmails, currentIndex]);

  const getStatusMessage = () => {
    if (stage === 'analyzing') {
      return {
        title: `Analyzing email ${Math.min(currentIndex + 1, totalEmails)}/${totalEmails}...`,
        subtitle: currentEmail ? `Reading: ${currentEmail.subject}` : 'Scanning inbox...',
      };
    }
    if (stage === 'generating') {
      return {
        title: `Generating reply ${currentIndex + 1}/${totalEmails}...`,
        subtitle: currentEmail ? `For: ${currentEmail.sender.name}` : 'Creating responses...',
      };
    }
    return {
      title: 'All done!',
      subtitle: 'Check your Gmail drafts',
    };
  };

  const status = getStatusMessage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-end)] flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Glass card */}
        <div className="backdrop-blur-xl bg-[var(--glass)] border border-[var(--glass-border)] rounded-3xl p-8 shadow-2xl">
          {/* Icon */}
          <div className="flex justify-center mb-8">
            <div
              className={`w-24 h-24 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-500 ${stage === 'complete'
                  ? 'bg-emerald-500'
                  : 'bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-end)]'
                }`}
            >
              {stage === 'complete' ? (
                <CheckCircle2 className="w-12 h-12 text-white animate-in zoom-in duration-300" />
              ) : (
                <Ghost className="w-12 h-12 text-white animate-pulse" />
              )}
            </div>
          </div>

          {/* Status text */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2 flex items-center justify-center gap-2">
              {stage === 'complete' && (
                <span className="text-2xl" role="img" aria-label="checkmark">
                  {'✅'}
                </span>
              )}
              {status.title}
            </h2>
            <p className="text-muted-foreground">{status.subtitle}</p>
          </div>

          {/* Progress bar */}
          <div className="mb-8">
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ease-out ${stage === 'complete'
                    ? 'bg-emerald-500'
                    : 'bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)]'
                  }`}
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between text-sm text-muted-foreground mt-2">
              <span>{Math.round(progress)}%</span>
              <span>{totalEmails} emails</span>
            </div>
          </div>

          {/* Stage indicators */}
          <div className="flex justify-center gap-8 mb-8">
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${stage !== 'analyzing'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-primary/20 text-primary'
                  }`}
              >
                {stage !== 'analyzing' ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <Loader2 className="w-5 h-5 animate-spin" />
                )}
              </div>
              <span className="text-xs text-muted-foreground">Analyze</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${stage === 'complete'
                    ? 'bg-emerald-500 text-white'
                    : stage === 'generating'
                      ? 'bg-primary/20 text-primary'
                      : 'bg-muted text-muted-foreground'
                  }`}
              >
                {stage === 'complete' ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : stage === 'generating' ? (
                  <Sparkles className="w-5 h-5 animate-pulse" />
                ) : (
                  <Sparkles className="w-5 h-5" />
                )}
              </div>
              <span className="text-xs text-muted-foreground">Generate</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${stage === 'complete'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-muted text-muted-foreground'
                  }`}
              >
                {stage === 'complete' ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <Mail className="w-5 h-5" />
                )}
              </div>
              <span className="text-xs text-muted-foreground">Done</span>
            </div>
          </div>

          {/* Action button */}
          {stage === 'complete' && (
            <div className="space-y-3 animate-in fade-in slide-in-from-bottom duration-500">
              <a
                href="https://mail.google.com/mail/u/0/#drafts"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] text-white font-semibold rounded-xl hover:opacity-90 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg flex items-center justify-center gap-2 text-lg"
              >
                Open Gmail Drafts
                <ExternalLink className="w-5 h-5" />
              </a>
              <button
                onClick={onComplete}
                className="w-full py-3 px-6 bg-secondary text-secondary-foreground font-medium rounded-xl hover:bg-secondary/80 transition-all duration-200"
              >
                Process More Emails
              </button>
            </div>
          )}
        </div>

        {/* Processing indicator */}
        {stage !== 'complete' && (
          <p className="text-center text-white/60 text-sm mt-6 animate-pulse">
            Please wait while Ghost User works its magic...
          </p>
        )}
      </div>
    </div>
  );
}
