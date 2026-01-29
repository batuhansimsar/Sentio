'use client';

import { useState } from 'react';
import { ConfigurationPage } from '@/components/ghost-user/configuration-page';
import { EmailReviewPage } from '@/components/ghost-user/email-review-page';
import { ProgressPage } from '@/components/ghost-user/progress-page';
import type { ScanConfig, Email } from '@/lib/types';

type AppState = 'config' | 'review' | 'progress';

const API_BASE = 'http://localhost:8000';

export default function GhostUserApp() {
  const [appState, setAppState] = useState<AppState>('config');
  const [emails, setEmails] = useState<Email[]>([]);
  const [selectedEmails, setSelectedEmails] = useState<Email[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStartScan = async (config: ScanConfig) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE}/api/scan`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(config),
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      const data = await response.json();
      setEmails(data.emails);
      setAppState('review');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to scan emails');
      console.error('Scan error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateReplies = async (selectedIds: string[]) => {
    setIsLoading(true);
    setError(null);

    const selected = emails.filter((e) => selectedIds.includes(e.id));
    setSelectedEmails(selected);
    setAppState('progress');

    try {
      const response = await fetch(`${API_BASE}/api/generate-replies`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ selectedIds }),
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      const data = await response.json();
      console.log('Replies generated:', data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate replies');
      console.error('Generate error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleComplete = () => {
    setAppState('config');
    setEmails([]);
    setSelectedEmails([]);
    setError(null);
  };

  return (
    <>
      {appState === 'config' && (
        <ConfigurationPage
          onStart={handleStartScan}
          isLoading={isLoading}
          error={error}
        />
      )}
      {appState === 'review' && (
        <EmailReviewPage
          emails={emails}
          onGenerateReplies={handleGenerateReplies}
          isLoading={isLoading}
          error={error}
        />
      )}
      {appState === 'progress' && (
        <ProgressPage
          selectedEmails={selectedEmails}
          onComplete={handleComplete}
          isLoading={isLoading}
          error={error}
        />
      )}
    </>
  );
}
