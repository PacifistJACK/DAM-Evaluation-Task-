import React from 'react';
import { mockClaims } from '../data/mockResults';

interface InputViewProps {
  claimText: string;
  setClaimText: (text: string) => void;
  onAnalyze: () => void;
}

export const InputView: React.FC<InputViewProps> = ({ claimText, setClaimText, onAnalyze }) => {
  const charCount = claimText.length;
  const maxLength = 500;

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-300">
      <section className="text-center pt-4">
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary mb-2">Verify a Claim</h1>
        <p className="font-body-sm text-body-sm text-on-surface-variant">Paste a suspicious message, email, or link below to check its authenticity.</p>
      </section>

      <section className="flex flex-col gap-3">
        <div className="relative">
          <textarea 
            className="w-full h-48 bg-[#080809] border border-[#27272A] rounded-xl p-4 font-body-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-secondary transition-colors resize-none shadow-inner"
            placeholder="Paste the message here..."
            value={claimText}
            onChange={(e) => setClaimText(e.target.value)}
            maxLength={maxLength}
          ></textarea>
          <div className="absolute bottom-3 right-4 font-label-sm text-label-sm text-on-surface-variant">
            {charCount}/{maxLength}
          </div>
        </div>

        <button 
          onClick={onAnalyze}
          disabled={charCount === 0}
          className={`w-full font-label-md text-label-md py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${charCount > 0 ? 'bg-primary text-background hover:bg-opacity-90 shadow-md' : 'bg-surface-level-2 text-on-surface-variant card-border cursor-not-allowed'}`}
        >
          <span className="material-symbols-outlined text-xl">search</span>
          Analyze Claim
        </button>
      </section>

      <section className="mt-4">
         <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-3 pl-1">Try Example Claims</h3>
         <div className="flex flex-col gap-2">
           {mockClaims.map((claim) => (
             <div 
               key={claim.id}
               onClick={() => setClaimText(claim.text)}
               className="bg-[#080809] border border-[#27272A] rounded-lg p-3 flex items-center gap-3 cursor-pointer hover:bg-surface-level-2 transition-colors group"
             >
               <span className={`material-symbols-outlined ${claim.categoryColor} shrink-0`} style={{fontVariationSettings: "'FILL' 1"}}>{claim.categoryIcon}</span>
               <div className="flex flex-col truncate">
                 <p className="font-label-md text-label-md text-on-surface mb-0.5">{claim.title}</p>
                 <p className="font-body-sm text-body-sm text-on-surface-variant truncate">{claim.text}</p>
               </div>
               <span className="material-symbols-outlined text-on-surface-variant ml-auto text-sm group-hover:text-primary transition-colors">chevron_right</span>
             </div>
           ))}
         </div>
      </section>
    </div>
  );
};
