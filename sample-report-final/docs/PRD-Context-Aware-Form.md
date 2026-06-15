# Product Requirements Document (PRD)
## Context-Aware Get Custom Report Form

**Version:** 1.0  
**Last Updated:** December 13, 2025  
**Status:** Implemented  

---

## 1. Executive Summary

The Context-Aware Get Custom Report Form is a universal lead capture system that dynamically adapts its content, pre-selections, and behavior based on the user's referral source. It serves as the primary conversion point for Ken Research's diverse service offerings, intelligently routing leads while capturing comprehensive attribution data.

---

## 2. Problem Statement

### Current Challenges
- Generic forms create friction for users coming from specific product/service pages
- Manual lead routing causes delays and misassignment
- Lack of attribution data limits marketing ROI measurement
- No lead quality scoring leads to inefficient sales prioritization
- Form abandonment due to overwhelming field requirements

### Solution
A context-aware form that:
- Dynamically adapts based on referrer source
- Pre-selects relevant services and outcomes
- Scores leads automatically for prioritization
- Captures comprehensive multi-touch attribution
- Provides personalized user experience

---

## 3. Goals & Success Metrics

### Primary Goals
1. Increase form completion rate by 25%
2. Reduce lead routing time by 80%
3. Improve lead quality scoring accuracy
4. Enable full marketing attribution tracking

### Key Performance Indicators (KPIs)
| Metric | Target | Measurement |
|--------|--------|-------------|
| Form Completion Rate | >45% | Submissions / Form Views |
| Time to First Response | <30 min for A-grade leads | CRM timestamp delta |
| Lead Score Accuracy | >80% correlation with deal closure | Score vs. outcome analysis |
| Attribution Coverage | 100% of leads | Non-null UTM/referrer fields |

---

## 4. User Personas

### 4.1 Market Report Viewer
- **Source:** Product page for syndicated reports
- **Intent:** Customization of existing report
- **Pre-selection:** Market Research
- **Priority:** High (purchase intent indicated)

### 4.2 Consulting Prospect
- **Source:** Consulting service pages (Strategy, Go-to-Market, Due Diligence)
- **Intent:** Advisory engagement
- **Pre-selection:** Consulting
- **Priority:** Very High (high-value service)

### 4.3 Survey Requester
- **Source:** Survey service pages (B2B, B2C, CSAT)
- **Intent:** Primary research project
- **Pre-selection:** Survey
- **Priority:** High

### 4.4 Organic Visitor
- **Source:** Direct, organic search, unknown
- **Intent:** Exploring options
- **Pre-selection:** None
- **Priority:** Medium (requires qualification)

---

## 5. Feature Specifications

### 5.1 Context Detection System

#### 5.1.1 URL Parameter Parsing
```
Supported Parameters:
- source: ReferrerType (market_report, consulting_service, survey_service, etc.)
- sub_type: ReferrerSubType (syndicated, custom, b2b, strategy, etc.)
- name: Referrer name/title (URL encoded)
- id: Referrer ID for tracking
```

#### 5.1.2 Referrer Types
| Type | Service Pre-selection | Intent Score |
|------|----------------------|--------------|
| market_report | Market Research | High |
| consulting_service | Consulting | High |
| survey_service | Survey | High |
| procurement_service | Procurement | High |
| expert_network | Expert Panel | Medium |
| ai_solutions | Other (AI) | High |
| thought_leadership | Other | Medium |
| investment_intelligence | Consulting | High |
| landing_page | None | Medium |
| blog_article | None | Low |
| case_study | None | Medium |
| webinar | None | Medium |
| email_campaign | None | Medium |
| paid_ad | None | High |
| organic_search | None | Low |
| social_media | None | Low |
| partner_referral | None | Medium |
| unknown | None | Medium |

#### 5.1.3 Context Persistence
- Context stored in localStorage with session ID
- Survives page reloads and navigation
- Expires after session end or 7 days

### 5.2 Dynamic Form Adaptation

#### 5.2.1 Header Components
| Element | Behavior |
|---------|----------|
| Main Title | Fixed: "Get Customisation" |
| Dynamic Title | Shows referrer name (e.g., "India Used Car Market Outlook 2030") |
| Subtext | Context-specific action text (A/B tested) |
| Source Badge | Visual indicator of referrer type |

#### 5.2.2 Service Pre-selection
- Automatic service selection based on referrer type
- Visual indicator of pre-selected service
- Conflict detection when user changes selection
- `userOverrodeService` flag tracked in payload

#### 5.2.3 Expected Outcomes Pre-selection
```typescript
Referrer Type → Pre-selected Outcomes:
- market_report → ["Market sizing & forecasts", "Competitive landscape"]
- consulting_service → ["Strategy roadmap", "Market entry recommendation"]
- survey_service → ["Customer sentiment insights", "Data-only output"]
- procurement_service → ["Cost optimization", "Supplier evaluation"]
- expert_network → ["Expert-backed insights", "Industry benchmarking"]
```

#### 5.2.4 Dynamic Budget Slabs
Budget ranges adjust based on selected service with priority hierarchy:
```
Consulting > Investment Intelligence > AI Solutions > Procurement > 
Survey > Market Research > Thought Leadership > Expert Panel > Other
```

### 5.3 Lead Scoring System

#### 5.3.1 Scoring Algorithm
```typescript
Base Score: 30 points
Maximum Score: 100 points

Signal Categories:
- Corporate Email Domain: +15 points
- Senior Title Detection: +12 points
- High-Value Service Selection: +10 points
- High Budget Selection: +8-15 points
- Detailed Problem Statement: +8 points
- File Attachments: +5 points
- High-Intent Referrer: +10 points
- Paid Channel: +8 points
- Multi-page Session: +5 points
- Repeat Visitor: +3 points
```

#### 5.3.2 Lead Grades
| Grade | Score Range | Action | Response Time |
|-------|-------------|--------|---------------|
| A | 80-100 | Immediate Call | <30 minutes |
| B | 60-79 | Email + Call | <2 hours |
| C | 40-59 | Email Followup | <24 hours |
| D | 0-39 | Nurture | Automated |

#### 5.3.3 Team Routing
```typescript
Routing Logic:
- Consulting referrer → Strategy Consulting
- Market Report referrer → Custom Research
- Survey referrer → Primary Research
- Procurement referrer → Procurement Intelligence
- Expert Network referrer → Expert Network
- AI Solutions referrer → Digital Solutions
- Investment Intelligence → Investment Research
- Default → General Sales
```

### 5.4 Multi-Touch Attribution

#### 5.4.1 Captured Data Points
| Category | Fields |
|----------|--------|
| UTM Parameters | source, medium, campaign, content, term |
| Click IDs | gclid (Google), fbclid (Facebook) |
| Session Data | landing_page, session_id, page_views, time_on_site |
| Historical | previous_visits, content_downloads |
| Context | referrer_type, referrer_sub_type, referrer_name, referrer_id |

#### 5.4.2 Channel Detection
```typescript
Paid → gclid/fbclid present OR utm_medium = cpc/paid/ppc
Outbound → utm_medium = email OR utm_source = newsletter
Organic → utm_medium = organic OR utm_source = google/bing
Inbound → Default (direct traffic)
```

### 5.5 A/B Testing Infrastructure

#### 5.5.1 Test Configuration
```typescript
Test Structure:
- testId: Unique identifier
- testName: Human-readable name
- variants: Array of variant options
- trafficAllocation: Percentage (0-100)
- targetMetric: conversion_rate | form_completion | lead_quality
```

#### 5.5.2 Variant Assignment
- Deterministic hash-based assignment
- Consistent experience across page reloads
- Session-based (not user-based)

#### 5.5.3 Active Tests
| Test ID | Variants | Metric |
|---------|----------|--------|
| title_variant | Default, Personalized | conversion_rate |
| subtext_variant | Response time, Expert mention | form_completion |

### 5.6 Analytics Event Tracking

#### 5.6.1 Event Types
| Event | Trigger | Data |
|-------|---------|------|
| form_view | Page load | context, ab_variants |
| form_start | First field interaction | field_name, timestamp |
| section_complete | Section validation pass | section_name |
| field_error | Validation failure | field, error_type |
| service_change | Service selection change | old_service, new_service, is_override |
| form_submit_attempt | Submit button click | form_data_snapshot |
| form_submit_success | Successful submission | lead_score, routing_team |
| form_abandon | Page exit with dirty form | completion_percentage |
| ab_variant_exposure | Variant displayed | test_id, variant |

---

## 6. CRM Payload Structure

### 6.1 Complete Payload Schema
```typescript
interface CRMPayload {
  // User Details
  firstName: string;
  lastName: string;
  workEmail: string;
  mobileNumber: string;
  countryCode: string;
  companyName: string;
  designation: string;
  seniority: string;
  
  // Service Details
  selectedServices: ServiceCategoryKey[];
  preselectedService: ServiceCategoryKey | null;
  userOverrodeService: boolean;
  
  // Project Details
  problemStatement: string;
  projectObjective: string;
  expectedDeliverables: string;
  targetGeography: string[];
  targetIndustry: string;
  expectedOutcomes: string[];
  
  // Dynamic Specifications
  dynamicSpecs: DynamicSpecifications;
  
  // Timeline & Budget
  timeline: string;
  budgetRange: string;
  urgencyLevel: string;
  ndaRequired: boolean;
  
  // Attachments
  attachments: File[];
  googleDriveLink: string;
  
  // Additional
  additionalNotes: string;
  
  // Context & Attribution
  context: {
    referrerType: ReferrerType;
    referrerSubType: string;
    referrerName: string;
    referrerId: string;
    landingPage: string;
    sessionId: string;
    pageViewCount: number;
    timeOnSite: number;
    previousVisits: number;
  };
  
  // UTM & Click IDs
  attribution: {
    utmSource: string;
    utmMedium: string;
    utmCampaign: string;
    utmContent: string;
    utmTerm: string;
    gclid: string;
    fbclid: string;
  };
  
  // Lead Intelligence
  leadScore: {
    overall: number;
    qualityGrade: 'A' | 'B' | 'C' | 'D';
    recommendedAction: string;
    estimatedDealValue: string;
    routingTeam: string;
    priorityLevel: 1 | 2 | 3 | 4 | 5;
    intentSignals: IntentSignal[];
  };
  
  // A/B Testing
  abTestVariants: Record<string, string>;
  
  // Metadata
  submittedAt: string;
  formVersion: string;
  userAgent: string;
  timezone: string;
}
```

---

## 7. Technical Architecture

### 7.1 Component Structure
```
src/components/GetCustomReportForm/
├── index.tsx                    # Main form component
├── types.ts                     # TypeScript interfaces
├── hooks/
│   ├── useFormContext.ts        # Context detection & management
│   ├── useFormAnalytics.ts      # Event tracking
│   ├── useFormValidation.ts     # Field validation
│   ├── useAutoSave.ts           # Draft persistence
│   └── useCountryDetection.ts   # Geo-location
├── sections/
│   ├── FormHeader.tsx           # Dynamic header
│   ├── UserDetailsSection.tsx   # Contact fields
│   ├── ServiceTypeSection.tsx   # Service selection
│   ├── ProjectDescriptionSection.tsx
│   ├── ExpectedOutcomesSection.tsx
│   ├── DynamicSpecsSection.tsx  # Service-specific fields
│   ├── TimelineBudgetSection.tsx
│   ├── AttachmentsSection.tsx
│   ├── AdditionalNotesSection.tsx
│   ├── ConsentSection.tsx
│   ├── ServiceConflictPrompt.tsx # Override handling
│   ├── SuccessModal.tsx         # Confirmation
│   └── ...
└── utils/
    ├── contextConfig.ts         # Context types & defaults
    ├── contextTemplates.ts      # Referrer templates
    ├── leadScoring.ts           # Scoring algorithm
    ├── abTesting.ts             # A/B test infrastructure
    ├── budgetConfig.ts          # Dynamic budget slabs
    └── industryDefaults.ts      # Industry configurations
```

### 7.2 Data Flow
```
URL Parameters → useFormContext → FormContext
                      ↓
              Context Templates → Dynamic UI
                      ↓
              Form Interactions → Analytics Events
                      ↓
              Form Submission → Lead Scoring → CRM Payload
```

### 7.3 State Management
- React useState for form data
- localStorage for context persistence
- sessionStorage for session data
- URL parameters for initial context

---

## 8. User Flows

### 8.1 Context-Aware Entry Flow
```
1. User clicks CTA on product page
2. Redirect to form with URL parameters
   (?source=market_report&name=India+Used+Car+Market)
3. Context detected and stored
4. Form renders with:
   - Dynamic title showing report name
   - Pre-selected Market Research service
   - Pre-selected relevant outcomes
   - Source badge displayed
5. User completes form
6. Lead scored and routed to Custom Research team
```

### 8.2 Service Override Flow
```
1. User arrives with pre-selected service (Consulting)
2. User changes to different service (Survey)
3. ServiceConflictPrompt appears:
   - "Keep Consulting (recommended)"
   - "Add Survey to your request"
   - "Replace with Survey"
4. User selection recorded
5. userOverrodeService flag set to true
6. Analytics event tracked
```

### 8.3 Direct Entry Flow
```
1. User navigates directly to form (no parameters)
2. Default context applied:
   - Generic title: "Get Customisation"
   - No pre-selections
   - Standard subtext
3. User makes all selections manually
4. Lead scored based on inputs only
5. Routed to General Sales
```

---

## 9. Edge Cases & Error Handling

### 9.1 Invalid Context Parameters
- Malformed URLs fallback to default context
- Unknown referrer types map to 'unknown'
- Missing required fields don't break form

### 9.2 Context Conflicts
- Multiple services in URL: First valid service selected
- Conflicting parameters: Most recent takes precedence
- Expired sessions: Fresh context created

### 9.3 Offline Handling
- Context persisted locally
- Form data auto-saved
- Offline banner displayed
- Submission blocked until online

---

## 10. Security Considerations

### 10.1 Data Protection
- No sensitive data in URL parameters
- Context data sanitized before storage
- XSS prevention on dynamic content

### 10.2 Rate Limiting
- 30-second cooldown between submissions
- OTP retry limited to 5-second intervals

### 10.3 Input Validation
- Server-side validation on submission
- Blocked email domains checked
- Spam patterns detected

---

## 11. Future Enhancements

### Phase 2
- [ ] AI-powered service recommendation
- [ ] Real-time lead scoring updates
- [ ] Chatbot integration for form assistance
- [ ] Progressive profiling for returning users

### Phase 3
- [ ] Integration with CRM webhooks
- [ ] Automated email sequences based on score
- [ ] Predictive deal value modeling
- [ ] Multi-language support

---

## 12. Appendices

### A. Referrer Type Mappings
See `src/components/GetCustomReportForm/utils/contextConfig.ts`

### B. Context Templates
See `src/components/GetCustomReportForm/utils/contextTemplates.ts`

### C. Lead Scoring Algorithm
See `src/components/GetCustomReportForm/utils/leadScoring.ts`

### D. A/B Test Configuration
See `src/components/GetCustomReportForm/utils/abTesting.ts`

---

**Document Owner:** Product Team  
**Technical Owner:** Engineering Team  
**Review Cycle:** Quarterly
