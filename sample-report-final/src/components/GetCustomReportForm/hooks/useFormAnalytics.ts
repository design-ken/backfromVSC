// Form Analytics & Event Tracking Hook
// Comprehensive event tracking for form interactions

import { useCallback, useRef, useEffect } from 'react';
import { FormContext } from '../utils/contextConfig';
import { CustomReportFormData } from '../types';
import { LeadScore } from '../utils/leadScoring';

export interface AnalyticsEvent {
  event: string;
  timestamp: string;
  sessionId: string;
  properties: Record<string, unknown>;
}

export interface FormAnalyticsData {
  // Session info
  sessionId: string;
  landingPage: string;
  
  // Attribution
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  gclid?: string;
  fbclid?: string;
  
  // Context
  referrerType: string;
  referrerName: string;
  abVariant?: string;
  
  // Form behavior
  formStartTime?: string;
  formSubmitTime?: string;
  totalTimeOnFormSeconds: number;
  fieldInteractionCount: number;
  errorEncounterCount: number;
  serviceChangedFromPreselected: boolean;
  
  // Lead intelligence
  leadScore?: number;
  leadGrade?: string;
  priorityLevel?: number;
}

interface UseFormAnalyticsReturn {
  trackEvent: (event: string, properties?: Record<string, unknown>) => void;
  trackFormView: () => void;
  trackFormStart: () => void;
  trackFieldInteraction: (fieldName: string) => void;
  trackFieldError: (fieldName: string, errorType: string) => void;
  trackServiceChange: (oldServices: string[], newServices: string[], wasPreselected: boolean) => void;
  trackFormSubmitAttempt: (isValid: boolean) => void;
  trackFormSubmitSuccess: (leadScore: LeadScore) => void;
  trackFormAbandon: (lastFieldTouched: string) => void;
  getAnalyticsData: () => FormAnalyticsData;
}

export function useFormAnalytics(
  context: FormContext,
  sessionId: string
): UseFormAnalyticsReturn {
  const formStartTimeRef = useRef<Date | null>(null);
  const fieldInteractionCountRef = useRef(0);
  const errorEncounterCountRef = useRef(0);
  const serviceChangedRef = useRef(false);
  const eventsQueueRef = useRef<AnalyticsEvent[]>([]);
  
  // Base event properties
  const getBaseProperties = useCallback(() => ({
    sessionId,
    referrerType: context.referrerType,
    referrerName: context.referrerName,
    abVariant: context.abVariant,
    utmSource: context.utmSource,
    utmMedium: context.utmMedium,
    utmCampaign: context.utmCampaign,
    leadChannel: context.leadChannel,
    previousVisits: context.previousVisits,
  }), [context, sessionId]);
  
  // Track generic event
  const trackEvent = useCallback((event: string, properties?: Record<string, unknown>) => {
    const analyticsEvent: AnalyticsEvent = {
      event,
      timestamp: new Date().toISOString(),
      sessionId,
      properties: {
        ...getBaseProperties(),
        ...properties,
      },
    };
    
    // Queue event
    eventsQueueRef.current.push(analyticsEvent);
    
    // Log in development
    if (import.meta.env.DEV) {
      console.log('[Analytics]', event, analyticsEvent.properties);
    }
    
    // Here you would send to your analytics service
    // e.g., window.gtag?.('event', event, properties);
    // e.g., window.analytics?.track(event, properties);
  }, [sessionId, getBaseProperties]);
  
  // Track form view
  const trackFormView = useCallback(() => {
    trackEvent('form_view', {
      formTitle: context.formTitle,
      preselectedService: context.preselectedService,
      intentScore: context.intentScore,
    });
  }, [context, trackEvent]);
  
  // Track form start (first interaction)
  const trackFormStart = useCallback(() => {
    if (!formStartTimeRef.current) {
      formStartTimeRef.current = new Date();
      trackEvent('form_start', {
        timestamp: formStartTimeRef.current.toISOString(),
      });
    }
  }, [trackEvent]);
  
  // Track field interaction
  const trackFieldInteraction = useCallback((fieldName: string) => {
    fieldInteractionCountRef.current += 1;
    
    // Only track form start on first interaction
    if (fieldInteractionCountRef.current === 1) {
      trackFormStart();
    }
    
    // Track every 5th interaction to reduce noise
    if (fieldInteractionCountRef.current % 5 === 0) {
      trackEvent('form_progress', {
        fieldName,
        interactionCount: fieldInteractionCountRef.current,
      });
    }
  }, [trackFormStart, trackEvent]);
  
  // Track field error
  const trackFieldError = useCallback((fieldName: string, errorType: string) => {
    errorEncounterCountRef.current += 1;
    trackEvent('field_error', {
      fieldName,
      errorType,
      errorCount: errorEncounterCountRef.current,
    });
  }, [trackEvent]);
  
  // Track service change (especially from preselected)
  const trackServiceChange = useCallback((
    oldServices: string[], 
    newServices: string[], 
    wasPreselected: boolean
  ) => {
    if (wasPreselected && !newServices.includes(context.preselectedService || '')) {
      serviceChangedRef.current = true;
      trackEvent('service_override', {
        originalService: context.preselectedService,
        newServices,
        referrerType: context.referrerType,
      });
    }
  }, [context, trackEvent]);
  
  // Track form submit attempt
  const trackFormSubmitAttempt = useCallback((isValid: boolean) => {
    const timeOnForm = formStartTimeRef.current 
      ? Math.round((Date.now() - formStartTimeRef.current.getTime()) / 1000)
      : 0;
      
    trackEvent('form_submit_attempt', {
      isValid,
      timeOnFormSeconds: timeOnForm,
      fieldInteractions: fieldInteractionCountRef.current,
      errorEncounters: errorEncounterCountRef.current,
    });
  }, [trackEvent]);
  
  // Track successful submission
  const trackFormSubmitSuccess = useCallback((leadScore: LeadScore) => {
    const timeOnForm = formStartTimeRef.current 
      ? Math.round((Date.now() - formStartTimeRef.current.getTime()) / 1000)
      : 0;
      
    trackEvent('form_submit_success', {
      timeOnFormSeconds: timeOnForm,
      leadScore: leadScore.overall,
      leadGrade: leadScore.qualityGrade,
      recommendedAction: leadScore.recommendedAction,
      estimatedDealValue: leadScore.estimatedDealValue,
      routingTeam: leadScore.routingTeam,
      priorityLevel: leadScore.priorityLevel,
      serviceOverride: serviceChangedRef.current,
    });
  }, [trackEvent]);
  
  // Track form abandon
  const trackFormAbandon = useCallback((lastFieldTouched: string) => {
    const timeOnForm = formStartTimeRef.current 
      ? Math.round((Date.now() - formStartTimeRef.current.getTime()) / 1000)
      : 0;
      
    if (fieldInteractionCountRef.current > 0) {
      trackEvent('form_abandon', {
        lastFieldTouched,
        timeOnFormSeconds: timeOnForm,
        fieldInteractions: fieldInteractionCountRef.current,
        errorEncounters: errorEncounterCountRef.current,
      });
    }
  }, [trackEvent]);
  
  // Get analytics data for CRM payload
  const getAnalyticsData = useCallback((): FormAnalyticsData => {
    const timeOnForm = formStartTimeRef.current 
      ? Math.round((Date.now() - formStartTimeRef.current.getTime()) / 1000)
      : 0;
      
    return {
      sessionId,
      landingPage: context.landingPage,
      utmSource: context.utmSource,
      utmMedium: context.utmMedium,
      utmCampaign: context.utmCampaign,
      utmContent: context.utmContent,
      utmTerm: context.utmTerm,
      gclid: context.gclid,
      fbclid: context.fbclid,
      referrerType: context.referrerType,
      referrerName: context.referrerName,
      abVariant: context.abVariant,
      formStartTime: formStartTimeRef.current?.toISOString(),
      formSubmitTime: new Date().toISOString(),
      totalTimeOnFormSeconds: timeOnForm,
      fieldInteractionCount: fieldInteractionCountRef.current,
      errorEncounterCount: errorEncounterCountRef.current,
      serviceChangedFromPreselected: serviceChangedRef.current,
    };
  }, [context, sessionId]);
  
  // Track form view on mount
  useEffect(() => {
    trackFormView();
  }, []);
  
  return {
    trackEvent,
    trackFormView,
    trackFormStart,
    trackFieldInteraction,
    trackFieldError,
    trackServiceChange,
    trackFormSubmitAttempt,
    trackFormSubmitSuccess,
    trackFormAbandon,
    getAnalyticsData,
  };
}
