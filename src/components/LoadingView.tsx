"use client";

import React, { useState, useEffect } from 'react';

const LOADING_STEPS = [
  "Ingesting raw claim data...",
  "Extracting linguistic patterns...",
  "Cross-referencing global threat databases...",
  "Running deep-fake heuristics...",
  "Evaluating domain reputations...",
  "Finalizing intelligence report..."
];

export const LoadingView: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => Math.min(prev + 1, LOADING_STEPS.length - 1));
    }, 600); // Slower animation to appreciate the UI (total 4000ms)
    return () => clearInterval(interval);
  }, []);

  const progress = Math.min(((currentStep + 1) / LOADING_STEPS.length) * 100, 100);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 animate-in fade-in zoom-in-95 duration-500">
      
      {/* Central Scanning Ring */}
      <div className="relative w-32 h-32 flex items-center justify-center">
         <div className="absolute inset-0 rounded-full border border-outline opacity-20"></div>
         <div className="absolute inset-0 rounded-full border border-primary border-t-transparent animate-spin" style={{ animationDuration: '1.2s' }}></div>
         <div className="absolute inset-4 rounded-full border border-secondary border-b-transparent animate-[spin_2s_linear_infinite_reverse]"></div>
         <div className="absolute inset-0 flex items-center justify-center">
           <span className="material-symbols-outlined text-primary text-4xl animate-pulse" style={{fontVariationSettings: "'FILL' 1"}}>troubleshoot</span>
         </div>
      </div>

      {/* Dynamic Text Section */}
      <div className="flex flex-col items-center gap-3 w-full max-w-sm">
        <h2 className="text-xl text-primary tracking-[0.2em] uppercase font-bold text-center">
          Analysis In Progress
        </h2>
        
        {/* Sleek Progress Bar */}
        <div className="w-full h-1.5 bg-[#0A0A0B] rounded-full overflow-hidden border border-[#27272A]">
          <div 
            className="h-full bg-primary transition-all duration-300 ease-out rounded-full" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="h-6 flex items-center justify-center w-full mt-1">
          <p className="font-label-sm text-xs text-on-surface-variant animate-pulse text-center">
            {LOADING_STEPS[currentStep]}
          </p>
        </div>
      </div>

      {/* Terminal log effect */}
      <div className="w-full max-w-md bg-[#080809] border border-[#27272A] rounded-lg p-4 mt-2 shadow-inner">
        <div className="flex items-center gap-2 mb-3 border-b border-[#27272A] pb-2">
          <span className="w-2 h-2 rounded-full bg-error"></span>
          <span className="w-2 h-2 rounded-full bg-warning"></span>
          <span className="w-2 h-2 rounded-full bg-success"></span>
          <span className="font-label-sm text-[10px] text-on-surface-variant ml-2 uppercase tracking-widest">System Log</span>
        </div>
        
        <div 
          className="flex flex-col gap-1.5 h-28 overflow-hidden" 
          style={{ maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)' }}
        >
           {LOADING_STEPS.slice(0, currentStep + 1).map((step, idx) => (
             <div key={idx} className="font-label-sm text-xs text-on-surface flex gap-2 animate-in slide-in-from-bottom-2">
               <span className="text-secondary shrink-0 opacity-70">&gt;</span>
               <span className={idx === currentStep ? "text-primary font-bold" : "text-on-surface-variant/60"}>{step}</span>
               {idx !== currentStep && <span className="text-success ml-auto tracking-widest text-[10px] mt-0.5">[OK]</span>}
               {idx === currentStep && <span className="text-primary ml-auto animate-pulse">_</span>}
             </div>
           ))}
        </div>
      </div>

    </div>
  );
};
