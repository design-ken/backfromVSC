// Multi-Source Context Parser Hook
// Detects and enriches form context from URL params, localStorage, referrer

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  FormContext,
  ReferrerType,
  DEFAULT_CONTEXT,
  detectLeadChannel,
  generateSessionId,
  truncateReferrerName,
  isValidReferrerType,
} from '../utils/contextConfig';
import { generateContextFromTemplate } from '../utils/contextTemplates';
import { getFormContentVariant, getAllVariantAssignments } from '../utils/abTesting';

const CONTEXT_STORAGE_KEY = 'ken_form_context';
const SESSION_STORAGE_KEY = 'ken_session_id';
const VISIT_COUNT_KEY = 'ken_visit_count';

interface UseFormContextReturn {
  context: FormContext;
  isLoading: boolean;
  error: string | null;
  updateContext: (updates: Partial<FormContext>) => void;
  resetToDefault: () => void;
  sessionId: string;
  abVariants: Record<string, { testId: string; variantId: string }>;
}

// Parse URL search params for context
function parseUrlParams(searchParams: URLSearchParams): Partial<FormContext> {
  const source = searchParams.get('source') || searchParams.get('ref') || '';
  const name = searchParams.get('name') || searchParams.get('title') || '';
  const subtype = searchParams.get('subtype') || '';
  const id = searchParams.get('id') || searchParams.get('report_id') || '';
  
  // UTM parameters
  const utmSource = searchParams.get('utm_source') || '';
  const utmMedium = searchParams.get('utm_medium') || '';
  const utmCampaign = searchParams.get('utm_campaign') || '';
  const utmContent = searchParams.get('utm_content') || '';
  const utmTerm = searchParams.get('utm_term') || '';
  
  // Click IDs
  const gclid = searchParams.get('gclid') || '';
  const fbclid = searchParams.get('fbclid') || '';
  
  return {
    referrerType: isValidReferrerType(source) ? source : undefined,
    referrerSubType: subtype || undefined,
    referrerName: truncateReferrerName(decodeURIComponent(name)),
    referrerId: id || undefined,
    utmSource: utmSource || undefined,
    utmMedium: utmMedium || undefined,
    utmCampaign: utmCampaign || undefined,
    utmContent: utmContent || undefined,
    utmTerm: utmTerm || undefined,
    gclid: gclid || undefined,
    fbclid: fbclid || undefined,
    leadChannel: detectLeadChannel(utmSource, utmMedium, gclid, fbclid),
  };
}

// Load context from localStorage
function loadStoredContext(): Partial<FormContext> | null {
  try {
    const stored = localStorage.getItem(CONTEXT_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Check if context is less than 30 minutes old
      if (parsed.timestamp && Date.now() - parsed.timestamp < 30 * 60 * 1000) {
        return parsed.context;
      }
    }
  } catch {
    // Ignore parse errors
  }
  return null;
}

// Save context to localStorage
function saveContext(context: Partial<FormContext>): void {
  try {
    localStorage.setItem(CONTEXT_STORAGE_KEY, JSON.stringify({
      context,
      timestamp: Date.now(),
    }));
  } catch {
    // Ignore storage errors
  }
}

// Get or create session ID
function getSessionId(): string {
  try {
    let sessionId = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!sessionId) {
      sessionId = generateSessionId();
      sessionStorage.setItem(SESSION_STORAGE_KEY, sessionId);
    }
    return sessionId;
  } catch {
    return generateSessionId();
  }
}

// Get and increment visit count
function getVisitCount(): number {
  try {
    const count = parseInt(localStorage.getItem(VISIT_COUNT_KEY) || '0', 10);
    localStorage.setItem(VISIT_COUNT_KEY, String(count + 1));
    return count;
  } catch {
    return 0;
  }
}

export function useFormContext(): UseFormContextReturn {
  const [searchParams] = useSearchParams();
  const [context, setContext] = useState<FormContext>(DEFAULT_CONTEXT);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Generate stable session ID
  const sessionId = useMemo(() => getSessionId(), []);
  
  // Get A/B variant assignments
  const abVariants = useMemo(() => {
    const assignments = getAllVariantAssignments(sessionId);
    const simplified: Record<string, { testId: string; variantId: string }> = {};
    for (const [key, value] of Object.entries(assignments)) {
      simplified[key] = { testId: value.testId, variantId: value.variantId };
    }
    return simplified;
  }, [sessionId]);
  
  // Initialize context on mount
  useEffect(() => {
    try {
      setIsLoading(true);
      
      // 1. Parse URL params (highest priority)
      const urlContext = parseUrlParams(searchParams);
      
      // 2. Try to load from localStorage if URL doesn't have source
      const storedContext = !urlContext.referrerType ? loadStoredContext() : null;
      
      // 3. Get A/B variant for form content
      const abVariant = getFormContentVariant(sessionId);
      
      // 4. Determine referrer type and name
      const referrerType: ReferrerType = 
        urlContext.referrerType || 
        (storedContext?.referrerType as ReferrerType) || 
        'unknown';
      const referrerName = urlContext.referrerName || storedContext?.referrerName || '';
      
      // 5. Generate context from template
      const templateContext = generateContextFromTemplate(referrerType, referrerName, abVariant);
      
      // 6. Get visit count
      const previousVisits = getVisitCount();
      
      // 7. Merge all context sources
      const mergedContext: FormContext = {
        ...DEFAULT_CONTEXT,
        ...storedContext,
        ...templateContext,
        ...urlContext,
        referrerType,
        sessionId,
        previousVisits,
        landingPage: window.location.pathname,
        abVariant: abVariant > 0 ? `variant_${abVariant}` : 'control',
      };
      
      // 8. Save to localStorage for persistence
      saveContext(mergedContext);
      
      setContext(mergedContext);
      setError(null);
    } catch (err) {
      setError('Failed to parse form context');
      setContext(DEFAULT_CONTEXT);
    } finally {
      setIsLoading(false);
    }
  }, [searchParams, sessionId]);
  
  // Update context
  const updateContext = useCallback((updates: Partial<FormContext>) => {
    setContext(prev => {
      const updated = { ...prev, ...updates };
      saveContext(updated);
      return updated;
    });
  }, []);
  
  // Reset to default
  const resetToDefault = useCallback(() => {
    try {
      localStorage.removeItem(CONTEXT_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setContext(DEFAULT_CONTEXT);
  }, []);
  
  return {
    context,
    isLoading,
    error,
    updateContext,
    resetToDefault,
    sessionId,
    abVariants,
  };
}
