// Context-Aware Form Configuration
// Defines referrer types, form context, and intelligent routing

import { ServiceCategoryKey } from "../types";

// Referrer types with expanded taxonomy
export type ReferrerType = 
  | 'market_report' 
  | 'consulting_service'
  | 'survey_service'
  | 'procurement_service'
  | 'expert_network'
  | 'ai_solutions'
  | 'thought_leadership'
  | 'investment_intelligence'
  | 'landing_page'
  | 'blog_article'
  | 'case_study'
  | 'webinar'
  | 'email_campaign'
  | 'paid_ad'
  | 'organic_search'
  | 'social_media'
  | 'partner_referral'
  | 'unknown';

// Sub-type granularity for precise routing
export type ReferrerSubType = {
  market_report: 'syndicated' | 'custom' | 'upcoming' | 'regional';
  consulting_service: 'deals_ipu' | 'strategy' | 'go_to_market' | 'due_diligence';
  survey_service: 'b2b' | 'b2c' | 'csat' | 'employee' | 'dealer';
  procurement_service: 'benchmarking' | 'supplier_audit' | 'cost_intelligence';
  expert_network: 'shortlisting' | 'advisory' | 'interview';
  ai_solutions: 'automation' | 'analytics' | 'integration';
  thought_leadership: 'whitepaper' | 'presentation' | 'board_deck';
  investment_intelligence: 'cdd' | 'target_screening' | 'portfolio';
};

// Intent signal types for lead scoring
export interface IntentSignal {
  type: 'positive' | 'negative' | 'neutral';
  signal: string;
  weight: number;
  source: string;
}

// Lead quality grade
export type LeadGrade = 'A' | 'B' | 'C' | 'D';

// Recommended action based on lead quality
export type RecommendedAction = 
  | 'immediate_call' 
  | 'email_followup' 
  | 'nurture' 
  | 'low_priority';

// Complete context interface with rich metadata
export interface FormContext {
  // Core identification
  referrerType: ReferrerType;
  referrerSubType?: string;
  referrerName: string;
  referrerId?: string;
  
  // Display content
  formTitle: string;
  subtext: string;
  sourceBadge: string;
  ctaLabel: string;
  
  // Form behavior
  preselectedService: ServiceCategoryKey | null;
  preselectedOutcomes: string[];
  hiddenFields: string[];
  requiredFields: string[];
  fieldOrder: string[];
  
  // Attribution & tracking
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  gclid?: string;
  fbclid?: string;
  
  // Lead intelligence
  intentScore: 'high' | 'medium' | 'low';
  leadChannel: 'inbound' | 'outbound' | 'organic' | 'paid';
  estimatedDealSize?: string;
  priorityRouting: boolean;
  
  // Session data
  landingPage: string;
  sessionId: string;
  pageViewCount: number;
  timeOnSite: number;
  previousVisits: number;
  
  // A/B testing
  abVariant?: string;
  experimentId?: string;
}

// Lead score interface
export interface LeadScore {
  overall: number;
  intentSignals: IntentSignal[];
  qualityGrade: LeadGrade;
  recommendedAction: RecommendedAction;
  estimatedDealValue: string;
  routingTeam: string;
  priorityLevel: 1 | 2 | 3 | 4 | 5;
}

// Default context when no referrer is detected
export const DEFAULT_CONTEXT: FormContext = {
  referrerType: 'unknown',
  referrerName: '',
  formTitle: '',
  subtext: 'Share your requirement. We respond within 24 hours.',
  sourceBadge: '',
  ctaLabel: 'Submit Request',
  preselectedService: null,
  preselectedOutcomes: [],
  hiddenFields: [],
  requiredFields: ['firstName', 'lastName', 'workEmail', 'mobileNumber', 'companyName', 'problemStatement'],
  fieldOrder: [],
  intentScore: 'medium',
  leadChannel: 'organic',
  priorityRouting: false,
  landingPage: typeof window !== 'undefined' ? window.location.pathname : '/',
  sessionId: '',
  pageViewCount: 1,
  timeOnSite: 0,
  previousVisits: 0,
};

// Referrer type to service mapping
export const REFERRER_SERVICE_MAP: Record<ReferrerType, ServiceCategoryKey | null> = {
  market_report: 'marketResearch',
  consulting_service: 'consulting',
  survey_service: 'survey',
  procurement_service: 'procurement',
  expert_network: 'expertPanel',
  ai_solutions: 'other',
  thought_leadership: 'other',
  investment_intelligence: 'consulting',
  landing_page: null,
  blog_article: null,
  case_study: null,
  webinar: null,
  email_campaign: null,
  paid_ad: null,
  organic_search: null,
  social_media: null,
  partner_referral: null,
  unknown: null,
};

// Channel detection from UTM
export function detectLeadChannel(
  utmSource?: string, 
  utmMedium?: string,
  gclid?: string,
  fbclid?: string
): FormContext['leadChannel'] {
  if (gclid || fbclid) return 'paid';
  if (utmMedium === 'cpc' || utmMedium === 'paid' || utmMedium === 'ppc') return 'paid';
  if (utmMedium === 'email' || utmSource === 'newsletter') return 'outbound';
  if (utmMedium === 'organic' || utmSource === 'google' || utmSource === 'bing') return 'organic';
  return 'inbound';
}

// Generate session ID
export function generateSessionId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `${timestamp}-${random}`;
}

// Truncate referrer name
export function truncateReferrerName(name: string, maxLength: number = 80): string {
  if (name.length <= maxLength) return name;
  return name.substring(0, maxLength - 3) + '...';
}

// Validate referrer type
export function isValidReferrerType(type: string): type is ReferrerType {
  const validTypes: ReferrerType[] = [
    'market_report', 'consulting_service', 'survey_service', 'procurement_service',
    'expert_network', 'ai_solutions', 'thought_leadership', 'investment_intelligence',
    'landing_page', 'blog_article', 'case_study', 'webinar', 'email_campaign',
    'paid_ad', 'organic_search', 'social_media', 'partner_referral', 'unknown'
  ];
  return validTypes.includes(type as ReferrerType);
}
