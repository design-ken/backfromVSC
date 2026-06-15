// A/B Testing Infrastructure
// Deterministic variant assignment and experiment management

export interface ABTest {
  id: string;
  name: string;
  description: string;
  variants: ABVariant[];
  trafficPercent: number;
  startDate: string;
  endDate?: string;
  metric: 'conversion_rate' | 'form_completion' | 'lead_quality' | 'time_to_submit';
  isActive: boolean;
}

export interface ABVariant {
  id: string;
  name: string;
  weight: number;
  isControl: boolean;
}

export interface ABAssignment {
  testId: string;
  variantId: string;
  variantIndex: number;
  isControl: boolean;
}

// Active A/B tests configuration
export const ACTIVE_TESTS: ABTest[] = [
  {
    id: 'form_title_test_001',
    name: 'Form Title Copy Test',
    description: 'Testing different title copy for context-aware forms',
    variants: [
      { id: 'control', name: 'Control', weight: 50, isControl: true },
      { id: 'variant_a', name: 'Variant A - Action Oriented', weight: 25, isControl: false },
      { id: 'variant_b', name: 'Variant B - Benefit Focused', weight: 25, isControl: false },
    ],
    trafficPercent: 100,
    startDate: '2024-01-01',
    metric: 'conversion_rate',
    isActive: true,
  },
  {
    id: 'subtext_test_001',
    name: 'Subtext Copy Test',
    description: 'Testing different subtext copy for improved clarity',
    variants: [
      { id: 'control', name: 'Control', weight: 50, isControl: true },
      { id: 'variant_a', name: 'Variant A - Shorter', weight: 50, isControl: false },
    ],
    trafficPercent: 50,
    startDate: '2024-01-01',
    metric: 'form_completion',
    isActive: true,
  },
];

// Hash function for deterministic assignment
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

// Get variant index based on session ID (deterministic)
function getVariantIndex(sessionId: string, testId: string, variants: ABVariant[]): number {
  const hash = hashString(`${sessionId}-${testId}`);
  const normalized = (hash % 100) / 100;
  
  let cumulative = 0;
  for (let i = 0; i < variants.length; i++) {
    cumulative += variants[i].weight / 100;
    if (normalized < cumulative) {
      return i;
    }
  }
  return 0; // Default to control
}

// Check if session should be in test traffic
function isInTestTraffic(sessionId: string, testId: string, trafficPercent: number): boolean {
  const hash = hashString(`traffic-${sessionId}-${testId}`);
  return (hash % 100) < trafficPercent;
}

// Get variant assignment for a specific test
export function getVariantAssignment(sessionId: string, test: ABTest): ABAssignment | null {
  if (!test.isActive) return null;
  
  // Check if session is in test traffic
  if (!isInTestTraffic(sessionId, test.id, test.trafficPercent)) {
    return null;
  }
  
  const variantIndex = getVariantIndex(sessionId, test.id, test.variants);
  const variant = test.variants[variantIndex];
  
  return {
    testId: test.id,
    variantId: variant.id,
    variantIndex,
    isControl: variant.isControl,
  };
}

// Get all active variant assignments for a session
export function getAllVariantAssignments(sessionId: string): Record<string, ABAssignment> {
  const assignments: Record<string, ABAssignment> = {};
  
  for (const test of ACTIVE_TESTS) {
    const assignment = getVariantAssignment(sessionId, test);
    if (assignment) {
      assignments[test.id] = assignment;
    }
  }
  
  return assignments;
}

// Get A/B variant index for form content (0 = control, 1+ = variants)
export function getFormContentVariant(sessionId: string): number {
  const test = ACTIVE_TESTS.find(t => t.id === 'form_title_test_001');
  if (!test) return 0;
  
  const assignment = getVariantAssignment(sessionId, test);
  if (!assignment) return 0;
  
  return assignment.variantIndex;
}

// Track A/B test exposure (for analytics)
export interface ABExposureEvent {
  testId: string;
  variantId: string;
  sessionId: string;
  timestamp: string;
  page: string;
}

// Generate exposure events for tracking
export function generateExposureEvents(
  sessionId: string, 
  assignments: Record<string, ABAssignment>
): ABExposureEvent[] {
  const events: ABExposureEvent[] = [];
  const timestamp = new Date().toISOString();
  const page = typeof window !== 'undefined' ? window.location.pathname : '/';
  
  for (const [testId, assignment] of Object.entries(assignments)) {
    events.push({
      testId,
      variantId: assignment.variantId,
      sessionId,
      timestamp,
      page,
    });
  }
  
  return events;
}
