"use client";

import React, { useState } from 'react';
import { AnalysisResult, RiskLevel } from '../types';

interface ResultsViewProps {
  claimText: string;
  result: AnalysisResult;
  onReset: () => void;
}

const getVerdictStyles = (level: RiskLevel) => {
  switch (level) {
    case 'HIGH':
      return {
        border: '1px solid rgba(214, 38, 38, 0.18)',
        bg: 'linear-gradient(180deg, rgba(28, 13, 16, 0.9), rgba(17, 17, 20, 0.98))',
        bar: 'linear-gradient(180deg, #ff7a7d, #f59e0b)',
        textColor: 'text-error',
        bgColor: 'bg-error/20',
        icon: 'warning'
      };
    case 'MEDIUM':
      return {
        border: '1px solid rgba(245, 158, 11, 0.18)',
        bg: 'linear-gradient(180deg, rgba(28, 22, 13, 0.9), rgba(17, 17, 20, 0.98))',
        bar: 'linear-gradient(180deg, #fcd34d, #f59e0b)',
        textColor: 'text-warning',
        bgColor: 'bg-warning/20',
        icon: 'gavel'
      };
    case 'SAFE':
      return {
        border: '1px solid rgba(34, 197, 94, 0.18)',
        bg: 'linear-gradient(180deg, rgba(13, 28, 16, 0.9), rgba(17, 17, 20, 0.98))',
        bar: 'linear-gradient(180deg, #86efac, #22c55e)',
        textColor: 'text-success',
        bgColor: 'bg-success/20',
        icon: 'verified_user'
      };
    default:
      return {
        border: '1px solid rgba(125, 211, 252, 0.18)',
        bg: 'linear-gradient(180deg, rgba(11, 43, 58, 0.88), rgba(17, 17, 20, 0.98))',
        bar: 'linear-gradient(180deg, #7dd3fc, #3b82f6)',
        textColor: 'text-primary',
        bgColor: 'bg-primary/20',
        icon: 'info'
      };
  }
};

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'High': return 'text-error bg-error/20';
    case 'Medium': return 'text-warning bg-warning/20';
    case 'Safe': return 'text-success bg-success/20';
    default: return 'text-primary bg-primary/20';
  }
};

const getSeverityIconColor = (severity: string) => {
  switch (severity) {
    case 'High': return 'text-error';
    case 'Medium': return 'text-warning';
    case 'Safe': return 'text-success';
    default: return 'text-primary';
  }
};

export const ResultsView: React.FC<ResultsViewProps> = ({ claimText, result, onReset }) => {
  const [isEvidenceExpanded, setIsEvidenceExpanded] = useState(false);
  const styles = getVerdictStyles(result.riskLevel);

  return (
    <div className="flex flex-col gap-stack-lg animate-in fade-in duration-500">
      {/* Header Section */}
      <section className="flex items-center justify-between pt-2">
         <div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary">Analysis Results</h1>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Verified Intelligence for Digital Safety</p>
         </div>
         <button onClick={onReset} className="surface-level-1 card-border p-2 rounded-lg hover:bg-surface-level-2 transition-colors flex items-center justify-center" aria-label="Close Results">
           <span className="material-symbols-outlined text-on-surface-variant text-xl">close</span>
         </button>
      </section>

      {/* Verdict Card (Dominant) */}
      <section className="relative flex flex-col items-center text-center gap-3 p-6 rounded-2xl overflow-hidden shadow-lg" style={{ border: styles.border, background: styles.bg }}>
        <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-1" style={{ background: styles.bar }}></span>
        
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full border border-outline/50 ${styles.bgColor} mb-1`}>
            <span className={`material-symbols-outlined text-sm ${styles.textColor}`} style={{fontVariationSettings: "'FILL' 1"}}>{styles.icon}</span>
            <span className={`font-label-sm text-[10px] sm:text-label-sm uppercase tracking-widest font-bold ${styles.textColor}`}>{result.riskLevel} RISK</span>
        </div>

        <h2 className={`text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-widest ${styles.textColor} leading-tight text-center max-w-full break-words whitespace-normal`}>
            {result.verdictTitle}
        </h2>

        <div className="flex items-center gap-2 bg-[#0A0A0B] border border-[#27272A] px-4 py-1.5 rounded-full mt-1">
          <span className={`font-label-sm text-label-sm ${styles.textColor}`}>{result.confidenceScore}% Confidence Score</span>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface mt-2 max-w-[280px]">
            {result.summaryText}
        </p>
      </section>

      {/* Claim Recap */}
      <section className="surface-level-1 card-border rounded-xl p-5">
        <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-4">Analyzed Claim</h3>
        <div className="bg-[#0A0A0B] border border-[#27272A] rounded-lg overflow-hidden">
           <div className="flex items-center gap-2 px-4 py-2 border-b border-[#27272A] bg-surface-level-2">
              <span className="material-symbols-outlined text-on-surface-variant text-sm">forum</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">Intake</span>
              <span className="w-1 h-1 rounded-full bg-on-surface-variant/50 mx-1"></span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">Just now</span>
           </div>
           <div className="p-4">
             <p className="font-body-sm text-body-sm text-on-surface italic text-on-surface-variant break-words">
                "{claimText}"
             </p>
           </div>
        </div>
      </section>

      {/* Risk Signals */}
      {result.riskSignals.length > 0 && (
        <section>
          <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-4 pl-1">Risk Signals Identified</h3>
          <div className="flex flex-col gap-3">
            {result.riskSignals.map((signal) => (
              <div key={signal.id} className="surface-level-1 card-border rounded-xl p-4 flex gap-4 items-start">
                <span className={`material-symbols-outlined ${getSeverityIconColor(signal.severity)} shrink-0 mt-0.5`}>{signal.icon}</span>
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-label-md text-label-md text-primary">{signal.title}</h4>
                    <span className={`${getSeverityColor(signal.severity)} text-[10px] uppercase font-bold px-2 py-0.5 rounded`}>{signal.severity}</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{signal.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Elevated Recommended Actions */}
      {result.actions.length > 0 && (
        <section className="relative rounded-2xl p-5 shadow-lg" style={{ border: '1px solid rgba(125, 211, 252, 0.14)', background: 'linear-gradient(180deg, rgba(8, 15, 24, 0.98), rgba(8, 8, 9, 0.98))' }}>
          <h3 className="font-label-sm text-label-sm uppercase tracking-wider mb-4 pl-1" style={{ color: '#b9edff' }}>What You Should Do Now</h3>
          <div className="flex flex-col gap-3">
            {result.actions.map((action) => (
              <div key={action.id} className="bg-[#0A0A0B] border border-[#27272A] rounded-xl p-4 flex gap-4 items-center">
                 <div className="w-10 h-10 rounded-full bg-surface-level-2 border border-outline flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary text-xl">{action.icon}</span>
                 </div>
                 <div>
                    <h4 className="font-label-md text-label-md text-primary mb-0.5">{action.title}</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-tight">{action.description}</p>
                 </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Collapsible Evidence Section */}
      <section className="surface-level-1 card-border rounded-xl overflow-hidden transition-all duration-300">
        <button 
          onClick={() => setIsEvidenceExpanded(!isEvidenceExpanded)}
          className="w-full flex items-center justify-between p-5 hover:bg-surface-level-2 transition-colors focus:outline-none"
          aria-expanded={isEvidenceExpanded}
        >
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-on-surface-variant">find_in_page</span>
            <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Evidence & Signals</h3>
          </div>
          <span className={`material-symbols-outlined text-on-surface-variant transition-transform duration-300 ${isEvidenceExpanded ? 'rotate-180' : ''}`}>
            expand_more
          </span>
        </button>

        <div className={`grid transition-all duration-300 ${isEvidenceExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
          <div className="overflow-hidden">
            <div className="p-5 pt-0 flex flex-col gap-6">
              
              {result.evidence.length > 0 && (
                <div className="grid grid-cols-2 gap-3">
                   {result.evidence.map((ev, idx) => (
                     <div key={ev.id} className={`bg-[#0A0A0B] border border-[#27272A] rounded-xl p-4 ${ev.isProgressBar ? 'col-span-2' : ''}`}>
                        <span className="material-symbols-outlined text-on-surface-variant text-xl mb-2">{ev.icon}</span>
                        <p className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">{ev.title}</p>
                        
                        {ev.isProgressBar ? (
                          <div className="flex items-center gap-2 mt-1">
                            <div className="h-2 flex-grow bg-surface-level-2 rounded-full overflow-hidden">
                               <div className={`h-full ${ev.isNegative ? 'bg-error' : ev.isPositive ? 'bg-success' : 'bg-primary'} rounded-full`} style={{ width: `${ev.progressValue}%` }}></div>
                            </div>
                            <span className={`font-label-md text-label-md ${ev.isNegative ? 'text-error' : ev.isPositive ? 'text-success' : 'text-primary'}`}>{ev.value}</span>
                          </div>
                        ) : (
                          <p className={`font-label-md text-label-md ${ev.isNegative ? 'text-error' : ev.isPositive ? 'text-success' : 'text-primary'}`}>{ev.value}</p>
                        )}
                     </div>
                   ))}
                </div>
              )}

              {result.signalsUsed.length > 0 && (
                <div>
                  <h4 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-3">Signals Used</h4>
                  <div className="flex flex-wrap gap-2">
                     {result.signalsUsed.map((signal, idx) => (
                       <span key={idx} className="bg-[#0A0A0B] border border-[#27272A] px-3 py-1.5 rounded-full font-label-sm text-label-sm text-on-surface-variant">
                         {signal}
                       </span>
                     ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </section>

      {/* Action Buttons */}
      <section className="flex flex-col gap-3 mt-2">
        <button onClick={onReset} className="w-full surface-level-1 card-border text-primary font-label-md text-label-md py-4 rounded-xl hover:bg-surface-variant/50 transition-colors active:scale-[0.98]">
            Check Another Claim
        </button>
      </section>
    </div>
  );
};
