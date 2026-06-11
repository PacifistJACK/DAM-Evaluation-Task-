"use client";

import { useState } from "react";
import { InputView } from "@/components/InputView";
import { LoadingView } from "@/components/LoadingView";
import { ResultsView } from "@/components/ResultsView";
import { mockClaims, mockResults, defaultUnknownResult } from "@/data/mockResults";
import { AnalysisResult } from "@/types";

export default function Home() {
  const [viewState, setViewState] = useState<'input' | 'loading' | 'results'>('input');
  const [claimText, setClaimText] = useState("");
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = () => {
    if (!claimText.trim()) return;
    setViewState('loading');
    
    // Find matching mock claim by exact text, otherwise fallback to unknown
    const matchedClaim = mockClaims.find(c => c.text === claimText);
    const result = matchedClaim && mockResults[matchedClaim.id] ? mockResults[matchedClaim.id] : defaultUnknownResult;
    
    setAnalysisResult(result);

    setTimeout(() => {
      setViewState('results');
    }, 4000);
  };

  const handleReset = () => {
    setViewState('input');
    setClaimText("");
    setAnalysisResult(null);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* TopAppBar */}
      <header className="bg-background dark:bg-background text-primary dark:text-primary font-headline-md text-headline-md w-full top-0 border-b border-outline-variant flex justify-between items-center px-margin-mobile h-16 max-w-container-max mx-auto z-50 sticky backdrop-blur-md bg-opacity-80">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined hover:bg-surface-variant/50 transition-colors rounded p-1 cursor-pointer">security</span>
          <span className="font-headline-md text-headline-md font-bold text-primary">DAM</span>
        </div>
        <span className="material-symbols-outlined hover:bg-surface-variant/50 transition-colors rounded p-1 cursor-pointer">account_circle</span>
      </header>

      <main className="p-margin-mobile flex flex-col gap-stack-lg flex-grow">
        {viewState === 'input' && (
          <InputView 
            claimText={claimText} 
            setClaimText={setClaimText} 
            onAnalyze={handleAnalyze} 
          />
        )}
        
        {viewState === 'loading' && (
          <LoadingView />
        )}
        
        {viewState === 'results' && analysisResult && (
          <ResultsView claimText={claimText} result={analysisResult} onReset={handleReset} />
        )}
      </main>
    </div>
  );
}
