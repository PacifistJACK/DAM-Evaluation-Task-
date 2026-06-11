export type RiskLevel = 'HIGH' | 'MEDIUM' | 'LOW' | 'SAFE';

export interface RiskSignal {
  id: string;
  icon: string;
  title: string;
  severity: 'High' | 'Medium' | 'Low' | 'Safe';
  description: string;
}

export interface ActionItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface EvidenceItem {
  id: string;
  icon: string;
  title: string;
  value: string;
  isNegative?: boolean;
  isPositive?: boolean;
  isProgressBar?: boolean;
  progressValue?: number;
}

export interface AnalysisResult {
  id: string;
  claimId: string;
  verdictTitle: string;
  riskLevel: RiskLevel;
  confidenceScore: number;
  summaryText: string;
  riskSignals: RiskSignal[];
  actions: ActionItem[];
  evidence: EvidenceItem[];
  signalsUsed: string[];
}

export interface MockClaim {
  id: string;
  title: string;
  text: string;
  categoryIcon: string;
  categoryColor: string;
}
