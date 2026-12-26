export type Severity = 'high' | 'medium' | 'fair';

export type ContractType = 'lease' | 'employment' | 'freelance' | 'nda' | 'general';

export type AnalysisMode = 'instant' | 'gemini' | 'openai';

export interface ClauseFinding {
  id: string;
  title: string;
  category: string;
  severity: Severity;
  /** Exact substring from the contract text used for inline highlighting */
  quote: string;
  /** Character start index in the full contract text (computed if missing) */
  startIndex: number;
  /** Character end index in the full contract text (computed if missing) */
  endIndex: number;
  /** Plain-English explanation of what the clause actually means */
  plainEnglish: string;
  /** Practical downside / risk if left unchanged */
  whyItMatters: string;
  /** Market-standard baseline for comparison */
  marketStandard: string;
  /** Suggested balanced replacement wording */
  suggestedRedline: string;
  /** Estimated point impact on Fairness Score */
  scoreImpact: number;
  /** Optional concise dollar/financial risk hint */
  exposureHint?: string;
  /** Whether user marked this clause as resolved/accepted during negotiation */
  resolved?: boolean;
  /** Quick preset Q&A chips tailored to this clause */
  quickAnswers?: { q: string; a: string }[];
}

export interface ContractAnalysis {
  id: string;
  title: string;
  contractType: ContractType;
  counterpartyLabel: string;
  fileName?: string;
  rawText: string;
  analyzedAt: string;
  mode: AnalysisMode;
  summary: string;
  keyTakeaways: string[];
  findings: ClauseFinding[];
  /** Base fairness score (0-100) before user resolves any items */
  baseScore: number;
  /** Current score (0-100) factoring in resolved clauses */
  currentScore: number;
  estimatedExposure: string;
}

export interface SampleContract {
  id: string;
  title: string;
  subtitle: string;
  contractType: ContractType;
  counterpartyLabel: string;
  badge: string;
  estimatedReadTime: string;
  text: string;
}

export interface ComparisonResult {
  v1Score: number;
  v2Score: number;
  scoreDelta: number;
  fixedFindings: ClauseFinding[];
  stillOpenFindings: ClauseFinding[];
  newRiskFindings: ClauseFinding[];
  newFairFindings: ClauseFinding[];
}

export type NegotiationTone = 'collaborative' | 'firm' | 'urgent';

export type UserRole = 'Tenant' | 'Candidate' | 'Freelancer' | 'Client' | 'Signer';

export interface AISettings {
  provider: 'none' | 'gemini' | 'openai';
  apiKey: string;
  model: string;
}
