export type Language = 'en' | 'da';

export interface SocialStat {
  platform: string;
  count: string; // e.g. "2.339"
}

export interface ReputationStat {
  platform: string;
  score: number; // e.g. 4.9
  maxScore: number; // e.g. 5
  reviewCount: number; // e.g. 34
}

export interface AuditSection {
  category: string;
  score: number;
  status: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  findings: string[];
  recommendations: string[];
  socialStats?: SocialStat[];
  reputationStats?: ReputationStat[];
}

export interface AuditResult {
  companyName: string;
  websiteUrl: string;
  overallScore: number;
  executiveSummary: string;
  sections: AuditSection[];
}

export interface AuditFormData {
  companyName: string;
  websiteUrl: string;
  businessType: string;
  focusArea: string;
}

export interface PitchRequest {
  auditResult: AuditResult;
  tone: 'Persuasive' | 'Professional' | 'Urgent' | 'Friendly';
  language: Language;
}

export interface SalesSummaryRequest {
  auditResult: AuditResult;
  callNotes: string;
  language: Language;
}