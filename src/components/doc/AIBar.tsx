import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles, Terminal } from 'lucide-react';

export function AIBar() {
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  const handleSummarize = () => {
    setIsSummarizing(true);
    setSummary(null);
    setTimeout(() => {
      setSummary('AI Summary: This document discusses the core concepts of DevFlow, focusing on the visual, knowledge, and action layers of the application.');
      setIsSummarizing(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col space-y-4">
      <Button onClick={handleSummarize} disabled={isSummarizing}>
        <Sparkles className="mr-2 h-4 w-4" />
        {isSummarizing ? 'Summarizing...' : 'Summarize Doc'}
      </Button>
      {summary && (
        <Alert>
          <Terminal className="h-4 w-4" />
          <AlertTitle>AI Summary</AlertTitle>
          <AlertDescription>{summary}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
