// Dynamic Content Templates for Context-Aware Form
// A/B variants, copy, and display configurations

import { ReferrerType, FormContext, DEFAULT_CONTEXT } from "./contextConfig";
import { ServiceCategoryKey } from "../types";

export interface ContextTemplate {
  id: ReferrerType;
  titleTemplate: string;
  titleVariants: string[];
  subtextTemplate: string;
  subtextVariants: string[];
  badgeTemplate: string;
  preselectedService: ServiceCategoryKey | null;
  intentModifier: number;
  priorityWeight: number;
  copyTone: 'formal' | 'consultative' | 'urgent' | 'friendly';
  ctaLabel: string;
  preselectedOutcomes: string[];
}

// Template variable replacer
export function replaceTemplateVars(template: string, vars: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] || '');
}

// Context templates for each referrer type
export const CONTEXT_TEMPLATES: Record<ReferrerType, ContextTemplate> = {
  market_report: {
    id: 'market_report',
    titleTemplate: '{{name}}',
    titleVariants: ['{{name}}', '{{name}}'],
    subtextTemplate: 'Customize metrics, segments, or geographies. We respond within 24 hours.',
    subtextVariants: [
      'Add custom data points or regions. Quick turnaround guaranteed.',
      'Tailor this report to your needs. Response within 24 hours.'
    ],
    badgeTemplate: 'Source: {{name}}',
    preselectedService: 'marketResearch',
    intentModifier: 0.8,
    priorityWeight: 7,
    copyTone: 'consultative',
    ctaLabel: 'Request Customization',
    preselectedOutcomes: ['Market sizing & forecasts', 'Competitive landscape analysis'],
  },
  
  consulting_service: {
    id: 'consulting_service',
    titleTemplate: '{{name}}',
    titleVariants: ['{{name}}', '{{name}}'],
    subtextTemplate: 'Share your challenge. Get a tailored proposal within 24 hours.',
    subtextVariants: [
      'Describe your goals. Our advisors will respond promptly.',
      'Tell us your priorities. Quick proposal turnaround.'
    ],
    badgeTemplate: 'Source: {{name}} Consulting',
    preselectedService: 'consulting',
    intentModifier: 0.95,
    priorityWeight: 10,
    copyTone: 'formal',
    ctaLabel: 'Request Proposal',
    preselectedOutcomes: ['Growth strategy roadmap', 'Board-ready presentation'],
  },
  
  survey_service: {
    id: 'survey_service',
    titleTemplate: '{{name}}',
    titleVariants: ['{{name}}', '{{name}}'],
    subtextTemplate: 'Define audience and sample size. We design and execute your study.',
    subtextVariants: [
      'Specify respondent criteria. Quick turnaround on proposals.',
      'Share respondent criteria. We respond within 24 hours.'
    ],
    badgeTemplate: 'Source: {{name}}',
    preselectedService: 'survey',
    intentModifier: 0.75,
    priorityWeight: 6,
    copyTone: 'consultative',
    ctaLabel: 'Request Survey Proposal',
    preselectedOutcomes: ['Survey findings report', 'Raw data with crosstabs'],
  },
  
  procurement_service: {
    id: 'procurement_service',
    titleTemplate: '{{name}}',
    titleVariants: ['{{name}}', '{{name}}'],
    subtextTemplate: 'Share supplier challenges and cost targets. Response within 24 hours.',
    subtextVariants: [
      'Define categories and regions. Quick benchmarking turnaround.',
      'Get cost optimization insights. We respond promptly.'
    ],
    badgeTemplate: 'Source: {{name}}',
    preselectedService: 'procurement',
    intentModifier: 0.85,
    priorityWeight: 8,
    copyTone: 'formal',
    ctaLabel: 'Request Intelligence',
    preselectedOutcomes: ['Supplier benchmarking report', 'Cost optimization recommendations'],
  },
  
  expert_network: {
    id: 'expert_network',
    titleTemplate: '{{name}}',
    titleVariants: ['{{name}}', '{{name}}'],
    subtextTemplate: 'Define expertise needed. We shortlist profiles within 24 hours.',
    subtextVariants: [
      'Share your research questions. Quick expert matching.',
      'Specify seniority and domain. Fast turnaround.'
    ],
    badgeTemplate: 'Source: Expert Network',
    preselectedService: 'expertPanel',
    intentModifier: 0.7,
    priorityWeight: 5,
    copyTone: 'friendly',
    ctaLabel: 'Request Experts',
    preselectedOutcomes: ['Expert interview transcripts', 'Key insights summary'],
  },
  
  ai_solutions: {
    id: 'ai_solutions',
    titleTemplate: '{{name}}',
    titleVariants: ['{{name}}', '{{name}}'],
    subtextTemplate: 'Share workflow challenges. Get automation scope within 24 hours.',
    subtextVariants: [
      'Describe integration needs. Quick AI solution design.',
      'Tell us your automation goals. Fast response.'
    ],
    badgeTemplate: 'Source: AI Solutions',
    preselectedService: 'other',
    intentModifier: 0.9,
    priorityWeight: 9,
    copyTone: 'consultative',
    ctaLabel: 'Request Consultation',
    preselectedOutcomes: ['Custom analysis', 'Strategic recommendations'],
  },
  
  thought_leadership: {
    id: 'thought_leadership',
    titleTemplate: '{{name}}',
    titleVariants: ['{{name}}', '{{name}}'],
    subtextTemplate: 'Share content objectives. We create research-backed assets.',
    subtextVariants: [
      'Define your audience. Quick content turnaround.',
      'Get thought leadership materials. Response within 24 hours.'
    ],
    badgeTemplate: 'Source: {{name}}',
    preselectedService: 'other',
    intentModifier: 0.65,
    priorityWeight: 4,
    copyTone: 'friendly',
    ctaLabel: 'Request Content',
    preselectedOutcomes: ['Custom analysis', 'Strategic recommendations'],
  },
  
  investment_intelligence: {
    id: 'investment_intelligence',
    titleTemplate: '{{name}}',
    titleVariants: ['{{name}}', '{{name}}'],
    subtextTemplate: 'Share investment thesis. Get due diligence support within 24 hours.',
    subtextVariants: [
      'Define screening criteria. Investor-ready analysis delivered fast.',
      'Tell us your portfolio focus. Quick turnaround.'
    ],
    badgeTemplate: 'Source: Investment Intelligence',
    preselectedService: 'consulting',
    intentModifier: 0.95,
    priorityWeight: 10,
    copyTone: 'formal',
    ctaLabel: 'Request Due Diligence',
    preselectedOutcomes: ['Due diligence support', 'Market entry recommendation'],
  },
  
  landing_page: {
    id: 'landing_page',
    titleTemplate: '',
    titleVariants: [],
    subtextTemplate: 'Share your requirement. We respond within 24 hours.',
    subtextVariants: [],
    badgeTemplate: '',
    preselectedService: null,
    intentModifier: 0.5,
    priorityWeight: 3,
    copyTone: 'friendly',
    ctaLabel: 'Submit Request',
    preselectedOutcomes: [],
  },
  
  blog_article: {
    id: 'blog_article',
    titleTemplate: '{{name}}',
    titleVariants: ['{{name}}'],
    subtextTemplate: 'Get tailored insights on this topic. Response within 24 hours.',
    subtextVariants: [],
    badgeTemplate: 'From: {{name}}',
    preselectedService: null,
    intentModifier: 0.4,
    priorityWeight: 2,
    copyTone: 'friendly',
    ctaLabel: 'Get Insights',
    preselectedOutcomes: [],
  },
  
  case_study: {
    id: 'case_study',
    titleTemplate: '{{name}}',
    titleVariants: ['{{name}}'],
    subtextTemplate: 'Achieve similar results. Share your challenge.',
    subtextVariants: [],
    badgeTemplate: 'Case: {{name}}',
    preselectedService: 'consulting',
    intentModifier: 0.75,
    priorityWeight: 7,
    copyTone: 'consultative',
    ctaLabel: 'Request Proposal',
    preselectedOutcomes: [],
  },
  
  webinar: {
    id: 'webinar',
    titleTemplate: '{{name}}',
    titleVariants: [],
    subtextTemplate: 'Take the next step. Share your project needs.',
    subtextVariants: [],
    badgeTemplate: 'Webinar: {{name}}',
    preselectedService: null,
    intentModifier: 0.6,
    priorityWeight: 5,
    copyTone: 'friendly',
    ctaLabel: 'Get Started',
    preselectedOutcomes: [],
  },
  
  email_campaign: {
    id: 'email_campaign',
    titleTemplate: '',
    titleVariants: [],
    subtextTemplate: 'Share your requirement. Response within 24 hours.',
    subtextVariants: [],
    badgeTemplate: '',
    preselectedService: null,
    intentModifier: 0.55,
    priorityWeight: 4,
    copyTone: 'friendly',
    ctaLabel: 'Submit Request',
    preselectedOutcomes: [],
  },
  
  paid_ad: {
    id: 'paid_ad',
    titleTemplate: '{{name}}',
    titleVariants: [],
    subtextTemplate: 'Get expert support. Quick proposal turnaround.',
    subtextVariants: [],
    badgeTemplate: '',
    preselectedService: null,
    intentModifier: 0.7,
    priorityWeight: 6,
    copyTone: 'consultative',
    ctaLabel: 'Get Started',
    preselectedOutcomes: [],
  },
  
  organic_search: {
    id: 'organic_search',
    titleTemplate: '',
    titleVariants: [],
    subtextTemplate: 'Share your requirement. We respond within 24 hours.',
    subtextVariants: [],
    badgeTemplate: '',
    preselectedService: null,
    intentModifier: 0.5,
    priorityWeight: 3,
    copyTone: 'friendly',
    ctaLabel: 'Submit Request',
    preselectedOutcomes: [],
  },
  
  social_media: {
    id: 'social_media',
    titleTemplate: '',
    titleVariants: [],
    subtextTemplate: 'Share your challenge. Response within 24 hours.',
    subtextVariants: [],
    badgeTemplate: '',
    preselectedService: null,
    intentModifier: 0.45,
    priorityWeight: 2,
    copyTone: 'friendly',
    ctaLabel: 'Submit Request',
    preselectedOutcomes: [],
  },
  
  partner_referral: {
    id: 'partner_referral',
    titleTemplate: '{{name}}',
    titleVariants: [],
    subtextTemplate: 'Priority support for referred partners. Quick response.',
    subtextVariants: [],
    badgeTemplate: 'Partner: {{name}}',
    preselectedService: null,
    intentModifier: 0.8,
    priorityWeight: 8,
    copyTone: 'formal',
    ctaLabel: 'Submit Request',
    preselectedOutcomes: [],
  },
  
  unknown: {
    id: 'unknown',
    titleTemplate: '',
    titleVariants: [],
    subtextTemplate: 'Share your requirement. We respond within 24 hours.',
    subtextVariants: [],
    badgeTemplate: '',
    preselectedService: null,
    intentModifier: 0.5,
    priorityWeight: 3,
    copyTone: 'friendly',
    ctaLabel: 'Submit Request',
    preselectedOutcomes: [],
  },
};

// Generate form context from template and variables
export function generateContextFromTemplate(
  referrerType: ReferrerType,
  referrerName: string,
  abVariant: number = 0
): Partial<FormContext> {
  const template = CONTEXT_TEMPLATES[referrerType];
  const vars = { name: referrerName };
  
  // Select variant (0 = default, 1+ = A/B variants)
  const titleIndex = abVariant > 0 && template.titleVariants.length >= abVariant 
    ? abVariant - 1 
    : -1;
  const subtextIndex = abVariant > 0 && template.subtextVariants.length >= abVariant 
    ? abVariant - 1 
    : -1;
  
  const title = titleIndex >= 0 
    ? replaceTemplateVars(template.titleVariants[titleIndex], vars)
    : replaceTemplateVars(template.titleTemplate, vars);
    
  const subtext = subtextIndex >= 0
    ? replaceTemplateVars(template.subtextVariants[subtextIndex], vars)
    : replaceTemplateVars(template.subtextTemplate, vars);
  
  return {
    referrerType,
    referrerName,
    formTitle: title,
    subtext,
    sourceBadge: referrerName ? replaceTemplateVars(template.badgeTemplate, vars) : '',
    ctaLabel: template.ctaLabel,
    preselectedService: template.preselectedService,
    preselectedOutcomes: template.preselectedOutcomes,
    intentScore: template.intentModifier >= 0.8 ? 'high' : template.intentModifier >= 0.5 ? 'medium' : 'low',
    priorityRouting: template.priorityWeight >= 8,
    abVariant: abVariant > 0 ? `variant_${abVariant}` : 'control',
  };
}
