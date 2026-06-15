// Lead Scoring & Intelligence System
// Calculates lead quality based on multiple signals

import { FormContext, IntentSignal, LeadGrade, RecommendedAction, LeadScore } from "./contextConfig";
import { CustomReportFormData, ServiceCategoryKey, BLOCKED_EMAIL_DOMAINS } from "../types";

// Re-export types for external use
export type { LeadScore, IntentSignal, LeadGrade, RecommendedAction };

// User behavior signals
export interface UserBehavior {
  pageViewsBeforeForm: number;
  timeOnSiteSeconds: number;
  scrollDepthPercent: number;
  formStartTime: Date;
  fieldInteractions: number;
  errorEncounters: number;
  previousVisits: number;
  contentDownloads: string[];
}

// Corporate email domains that indicate high-value leads
const HIGH_VALUE_DOMAINS = [
  'deloitte.com', 'mckinsey.com', 'bcg.com', 'bain.com', 'kpmg.com',
  'pwc.com', 'ey.com', 'accenture.com', 'google.com', 'microsoft.com',
  'amazon.com', 'apple.com', 'meta.com', 'ibm.com', 'oracle.com',
  'salesforce.com', 'adobe.com', 'sap.com', 'cisco.com', 'intel.com'
];

// Senior titles that indicate decision-maker
const SENIOR_TITLES = [
  'C-Level / Executive',
  'Vice President',
  'Director',
  'Senior Manager'
];

// High-value service types
const HIGH_VALUE_SERVICES: ServiceCategoryKey[] = ['consulting', 'procurement'];

// Budget thresholds for scoring
const BUDGET_SCORES: Record<string, number> = {
  '$5,000 – $10,000': 5,
  '$10,000 – $25,000': 10,
  '$25,000 – $50,000': 15,
  '$50,000 – $100,000': 20,
  'More than $100,000': 25,
  'Not sure / Need guidance': 8,
};

// Calculate intent signals from form data
function calculateIntentSignals(
  formData: CustomReportFormData,
  context: FormContext,
  behavior: UserBehavior
): IntentSignal[] {
  const signals: IntentSignal[] = [];
  
  // Email domain analysis
  const emailDomain = formData.workEmail.split('@')[1]?.toLowerCase();
  if (emailDomain) {
    const isPersonalEmail = BLOCKED_EMAIL_DOMAINS.some(d => emailDomain.includes(d));
    if (isPersonalEmail) {
      signals.push({
        type: 'negative',
        signal: 'Personal email domain',
        weight: -10,
        source: 'email'
      });
    } else if (HIGH_VALUE_DOMAINS.includes(emailDomain)) {
      signals.push({
        type: 'positive',
        signal: 'Enterprise company email',
        weight: 20,
        source: 'email'
      });
    } else {
      signals.push({
        type: 'positive',
        signal: 'Corporate email domain',
        weight: 15,
        source: 'email'
      });
    }
  }
  
  // Seniority analysis
  if (SENIOR_TITLES.includes(formData.seniorityLevel)) {
    signals.push({
      type: 'positive',
      signal: `Senior role: ${formData.seniorityLevel}`,
      weight: 15,
      source: 'seniority'
    });
  }
  
  // Service selection analysis
  const hasHighValueService = formData.selectedServices.some(s => HIGH_VALUE_SERVICES.includes(s));
  if (hasHighValueService) {
    signals.push({
      type: 'positive',
      signal: 'High-value service selected',
      weight: 10,
      source: 'service'
    });
  }
  
  if (formData.selectedServices.length > 1) {
    signals.push({
      type: 'positive',
      signal: 'Multiple services selected',
      weight: 5,
      source: 'service'
    });
  }
  
  // Budget analysis
  const budgetScore = BUDGET_SCORES[formData.budgetRange] || 0;
  if (budgetScore >= 15) {
    signals.push({
      type: 'positive',
      signal: `High budget: ${formData.budgetRange}`,
      weight: budgetScore,
      source: 'budget'
    });
  } else if (budgetScore > 0) {
    signals.push({
      type: 'neutral',
      signal: `Budget: ${formData.budgetRange}`,
      weight: budgetScore,
      source: 'budget'
    });
  }
  
  // Problem statement quality
  const problemLength = formData.problemStatement.trim().length;
  if (problemLength > 200) {
    signals.push({
      type: 'positive',
      signal: 'Detailed problem statement',
      weight: 10,
      source: 'content'
    });
  } else if (problemLength < 50 && problemLength > 0) {
    signals.push({
      type: 'negative',
      signal: 'Brief problem statement',
      weight: -5,
      source: 'content'
    });
  }
  
  // Attachments
  if (formData.attachments.length > 0) {
    signals.push({
      type: 'positive',
      signal: 'Files attached',
      weight: 5,
      source: 'engagement'
    });
  }
  
  // Context-based signals
  if (context.referrerType === 'consulting_service' || context.referrerType === 'investment_intelligence') {
    signals.push({
      type: 'positive',
      signal: 'High-intent referrer source',
      weight: 15,
      source: 'context'
    });
  }
  
  if (context.leadChannel === 'paid') {
    signals.push({
      type: 'positive',
      signal: 'Paid campaign source',
      weight: 5,
      source: 'attribution'
    });
  }
  
  // Behavior signals
  if (behavior.previousVisits > 0) {
    signals.push({
      type: 'positive',
      signal: 'Returning visitor',
      weight: 10,
      source: 'behavior'
    });
  }
  
  if (behavior.timeOnSiteSeconds > 180) {
    signals.push({
      type: 'positive',
      signal: 'High engagement time',
      weight: 5,
      source: 'behavior'
    });
  }
  
  if (behavior.contentDownloads.length > 0) {
    signals.push({
      type: 'positive',
      signal: 'Content downloaded',
      weight: 10,
      source: 'behavior'
    });
  }
  
  // Urgency
  if (formData.urgencyLevel === 'immediate' || formData.urgencyLevel === 'high') {
    signals.push({
      type: 'positive',
      signal: `Urgency: ${formData.urgencyLevel}`,
      weight: 5,
      source: 'urgency'
    });
  }
  
  return signals;
}

// Calculate quality grade from score
function calculateGrade(score: number): LeadGrade {
  if (score >= 80) return 'A';
  if (score >= 60) return 'B';
  if (score >= 40) return 'C';
  return 'D';
}

// Determine recommended action
function determineAction(grade: LeadGrade, context: FormContext): RecommendedAction {
  if (grade === 'A' || context.priorityRouting) return 'immediate_call';
  if (grade === 'B') return 'email_followup';
  if (grade === 'C') return 'nurture';
  return 'low_priority';
}

// Estimate deal value from signals
function estimateDealValue(formData: CustomReportFormData, signals: IntentSignal[]): string {
  const budgetScore = BUDGET_SCORES[formData.budgetRange] || 0;
  
  if (budgetScore >= 20) return '$50,000+';
  if (budgetScore >= 15) return '$25,000 - $50,000';
  if (budgetScore >= 10) return '$10,000 - $25,000';
  return '$5,000 - $10,000';
}

// Determine routing team
function determineRoutingTeam(formData: CustomReportFormData, context: FormContext): string {
  if (context.referrerType === 'investment_intelligence') return 'Investment Intelligence Desk';
  if (context.referrerType === 'ai_solutions') return 'AI Solutions Team';
  
  const primaryService = formData.selectedServices[0];
  switch (primaryService) {
    case 'consulting': return 'Strategy & Consulting Desk';
    case 'marketResearch': return 'Market Intelligence Team';
    case 'survey': return 'Survey Operations Team';
    case 'procurement': return 'Procurement Intelligence Team';
    case 'expertPanel': return 'Expert Network Team';
    default: return 'General Consulting Team';
  }
}

// Calculate priority level (1 = highest, 5 = lowest)
function calculatePriorityLevel(grade: LeadGrade, context: FormContext): 1 | 2 | 3 | 4 | 5 {
  if (grade === 'A' && context.priorityRouting) return 1;
  if (grade === 'A') return 2;
  if (grade === 'B') return 3;
  if (grade === 'C') return 4;
  return 5;
}

// Main lead scoring function
export function calculateLeadScore(
  formData: CustomReportFormData,
  context: FormContext,
  behavior: UserBehavior
): LeadScore {
  const signals = calculateIntentSignals(formData, context, behavior);
  
  // Calculate overall score (base 30 + signals, max 100)
  const baseScore = 30;
  const signalScore = signals.reduce((sum, s) => sum + s.weight, 0);
  const overall = Math.min(100, Math.max(0, baseScore + signalScore));
  
  const grade = calculateGrade(overall);
  const action = determineAction(grade, context);
  const dealValue = estimateDealValue(formData, signals);
  const routingTeam = determineRoutingTeam(formData, context);
  const priorityLevel = calculatePriorityLevel(grade, context);
  
  return {
    overall,
    intentSignals: signals,
    qualityGrade: grade,
    recommendedAction: action,
    estimatedDealValue: dealValue,
    routingTeam,
    priorityLevel,
  };
}

// Get default behavior object
export function getDefaultBehavior(): UserBehavior {
  return {
    pageViewsBeforeForm: 1,
    timeOnSiteSeconds: 0,
    scrollDepthPercent: 0,
    formStartTime: new Date(),
    fieldInteractions: 0,
    errorEncounters: 0,
    previousVisits: 0,
    contentDownloads: [],
  };
}
