import { AnalysisResult, MockClaim } from '../types';

export const mockClaims: MockClaim[] = [
  {
    id: 'claim-1',
    title: 'Bank Reward KYC',
    text: 'Congratulations! You have been selected for a government reward of ₹50,000. Click the link below and verify your Aadhaar details to receive payment.',
    categoryIcon: 'warning',
    categoryColor: 'text-error'
  },
  {
    id: 'claim-2',
    title: 'Govt Tax Notice',
    text: 'Dear Citizen, your PAN card will be deactivated tomorrow due to pending taxes. Update immediately at http://pan-update-kyc.com',
    categoryIcon: 'policy',
    categoryColor: 'text-error'
  },
  {
    id: 'claim-3',
    title: 'Health Misinfo',
    text: 'Urgent: Drinking hot water with lemon and ginger cures COVID-19 in 24 hours. Forward to 10 people to save lives!',
    categoryIcon: 'share',
    categoryColor: 'text-warning'
  },
  {
    id: 'claim-4',
    title: 'City Panic Rumour',
    text: 'Attention: The municipal water supply has been contaminated with dangerous chemicals today. Boiling will not help. Drink only bottled water! Forward to all society groups!',
    categoryIcon: 'water_drop',
    categoryColor: 'text-warning'
  },
  {
    id: 'claim-5',
    title: 'Amazon Delivery',
    text: 'Your Amazon package with order #123-4567890 has been delivered securely. View order details here: amazon.in/orders',
    categoryIcon: 'check_circle',
    categoryColor: 'text-success'
  },
  {
    id: 'claim-6',
    title: 'Bank Login OTP',
    text: 'NEFT 038234: Your HDFC Bank OTP to authorize a login is 839482. Do not share this with anyone. If not you, call 1800-202-6161.',
    categoryIcon: 'verified_user',
    categoryColor: 'text-success'
  }
];

export const mockResults: Record<string, AnalysisResult> = {
  'claim-1': {
    id: 'res-1',
    claimId: 'claim-1',
    verdictTitle: 'HIGH RISK',
    riskLevel: 'HIGH',
    confidenceScore: 98,
    summaryText: 'This message contains multiple indicators commonly associated with phishing and financial scams.',
    riskSignals: [
      { id: 'rs1', icon: 'link_off', title: 'Suspicious Link', severity: 'High', description: 'No official government domain match detected.' },
      { id: 'rs2', icon: 'badge', title: 'Info Request', severity: 'High', description: 'Soliciting sensitive identity documentation (Aadhaar).' },
      { id: 'rs3', icon: 'timer', title: 'Urgency Manipulation', severity: 'Medium', description: 'Language designed to pressure the recipient to act quickly.' }
    ],
    actions: [
      { id: 'a1', icon: 'gpp_good', title: 'Verify Official Sources', description: 'Do not click the link. Check govt portals directly.' },
      { id: 'a2', icon: 'report', title: 'Report Message', description: 'Report the sender within the messaging app.' },
      { id: 'a3', icon: 'key_off', title: 'Protect Sensitive Info', description: 'Never share OTPs or identity documents via chat.' }
    ],
    evidence: [
      { id: 'e1', icon: 'public', title: 'Domain Age', value: '2 days old', isNegative: true },
      { id: 'e2', icon: 'policy', title: 'Govt Match', value: 'Negative', isNegative: true },
      { id: 'e3', icon: 'troubleshoot', title: 'Pattern Similarity', value: '94% Known Phishing', isNegative: true, isProgressBar: true, progressValue: 94 }
    ],
    signalsUsed: ['Public Source', 'Domain Reputation', 'Known Patterns', 'Message Analysis']
  },
  'claim-2': {
    id: 'res-2',
    claimId: 'claim-2',
    verdictTitle: 'HIGH RISK',
    riskLevel: 'HIGH',
    confidenceScore: 96,
    summaryText: 'This is a highly suspicious impersonation attempt trying to steal your PAN details.',
    riskSignals: [
      { id: 'rs1', icon: 'account_balance', title: 'Impersonation', severity: 'High', description: 'Sender is falsely claiming to be the Income Tax Department.' },
      { id: 'rs2', icon: 'link_off', title: 'Lookalike Domain', severity: 'High', description: 'Uses an unofficial HTTP domain instead of gov.in.' }
    ],
    actions: [
      { id: 'a1', icon: 'block', title: 'Ignore and Block', description: 'Do not interact with the message.' },
      { id: 'a2', icon: 'report', title: 'Report to Cyber Cell', description: 'Forward the message to official cyber fraud numbers.' }
    ],
    evidence: [
      { id: 'e1', icon: 'domain', title: 'Govt Portal Match', value: 'Negative', isNegative: true },
      { id: 'e2', icon: 'lock_open', title: 'Security', value: 'No SSL (HTTP)', isNegative: true }
    ],
    signalsUsed: ['Gov Directory Check', 'SSL Verification', 'Impersonation Models']
  },
  'claim-3': {
    id: 'res-3',
    claimId: 'claim-3',
    verdictTitle: 'DEBUNKED',
    riskLevel: 'MEDIUM',
    confidenceScore: 85,
    summaryText: 'This is a known viral rumor with no scientific backing. Health authorities have debunked this claim.',
    riskSignals: [
      { id: 'rs1', icon: 'science', title: 'Medical Consensus', severity: 'High', description: 'Contradicts official WHO and CDC guidelines.' },
      { id: 'rs2', icon: 'share', title: 'Viral Structure', severity: 'Medium', description: 'Contains "forward to 10 people" chain-mail mechanics.' }
    ],
    actions: [
      { id: 'a1', icon: 'block', title: 'Do Not Forward', description: 'Break the chain of misinformation.' },
      { id: 'a2', icon: 'search', title: 'Check WHO Guidelines', description: 'Consult official sources for medical advice.' }
    ],
    evidence: [
      { id: 'e1', icon: 'fact_check', title: 'Fact-Check Match', value: 'Debunked (AltNews, BoomLive)', isNegative: true },
      { id: 'e2', icon: 'history', title: 'First Seen', value: 'March 2020' }
    ],
    signalsUsed: ['Fact-Checker Database', 'WHO Guidelines', 'Chain-mail Analysis']
  },
  'claim-4': {
    id: 'res-4',
    claimId: 'claim-4',
    verdictTitle: 'Warning',
    riskLevel: 'MEDIUM',
    confidenceScore: 88,
    summaryText: 'This is a recurring hoax message designed to induce community panic. No official advisories match this claim.',
    riskSignals: [
      { id: 'rs1', icon: 'gpp_bad', title: 'Unverified Alert', severity: 'High', description: 'No matching alerts found from the municipal corporation or local news.' },
      { id: 'rs2', icon: 'campaign', title: 'Sensationalism', severity: 'Medium', description: 'Uses extreme language and demands immediate forwarding to cause panic.' }
    ],
    actions: [
      { id: 'a1', icon: 'block', title: 'Do Not Forward', description: 'Stop the spread of unverified panic-inducing messages.' },
      { id: 'a2', icon: 'search', title: 'Check Local News', description: 'Consult official municipal handles or local news channels for real updates.' }
    ],
    evidence: [
      { id: 'e1', icon: 'fact_check', title: 'Official Match', value: 'Negative (No Govt Advisory)', isNegative: true },
      { id: 'e2', icon: 'history', title: 'Similar Patterns', value: 'Known Copy-Paste Hoax', isNegative: true }
    ],
    signalsUsed: ['Govt Advisory Database', 'Local News Crawl', 'Hoax Pattern Matching']
  },
  'claim-5': {
    id: 'res-5',
    claimId: 'claim-5',
    verdictTitle: 'SAFE',
    riskLevel: 'SAFE',
    confidenceScore: 99,
    summaryText: 'This appears to be a legitimate, automated notification from a verified sender.',
    riskSignals: [
      { id: 'rs1', icon: 'verified', title: 'Verified Sender', severity: 'Safe', description: 'Message originates from official Amazon communication channels.' },
      { id: 'rs2', icon: 'link', title: 'Safe Link', severity: 'Safe', description: 'Domain correctly resolves to official amazon.in.' }
    ],
    actions: [
      { id: 'a1', icon: 'local_shipping', title: 'Track Order', description: 'You can safely click the link to view your order status.' }
    ],
    evidence: [
      { id: 'e1', icon: 'public', title: 'Domain Verification', value: 'Verified Official', isPositive: true },
      { id: 'e2', icon: 'security', title: 'SSL Certificate', value: 'Valid (Amazon.com Inc.)', isPositive: true }
    ],
    signalsUsed: ['Domain Registry', 'Sender Authentication', 'URL Sandbox']
  },
  'claim-6': {
    id: 'res-6',
    claimId: 'claim-6',
    verdictTitle: 'SAFE',
    riskLevel: 'SAFE',
    confidenceScore: 99,
    summaryText: 'This is a genuine system-generated One Time Password from a verified financial institution.',
    riskSignals: [
      { id: 'rs1', icon: 'verified_user', title: 'Official Gateway', severity: 'Safe', description: 'SMS gateway matches registered HDFC Bank broadcast nodes.' },
      { id: 'rs2', icon: 'lock', title: 'No External Links', severity: 'Safe', description: 'Message contains no external links, only standard contact info.' }
    ],
    actions: [
      { id: 'a1', icon: 'security', title: 'Keep Private', description: 'Do not share this OTP with anyone, not even bank employees.' }
    ],
    evidence: [
      { id: 'e1', icon: 'settings_input_antenna', title: 'Telecom Verify', value: 'HDFC Registered ID', isPositive: true },
      { id: 'e2', icon: 'shield', title: 'Format Check', value: 'Standard System SMS', isPositive: true }
    ],
    signalsUsed: ['Telecom Registry', 'Format Validation', 'Sender ID Check']
  }
};

export const defaultUnknownResult: AnalysisResult = {
  id: 'res-unknown',
  claimId: 'unknown',
  verdictTitle: 'NEEDS REVIEW',
  riskLevel: 'LOW',
  confidenceScore: 40,
  summaryText: 'We could not definitively verify or debunk this claim based on the provided text.',
  riskSignals: [
    { id: 'rs1', icon: 'help', title: 'Insufficient Data', severity: 'Medium', description: 'The text lacks verifiable entities, links, or claims.' }
  ],
  actions: [
    { id: 'a1', icon: 'search', title: 'Provide More Context', description: 'Try including the original link or full message text.' },
    { id: 'a2', icon: 'group', title: 'Consult an Expert', description: 'If dealing with finances or health, consult a certified professional.' }
  ],
  evidence: [
    { id: 'e1', icon: 'database', title: 'Known Signatures', value: '0 Matches' }
  ],
  signalsUsed: ['Pattern Matching', 'Entity Extraction']
};
