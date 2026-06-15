// Service categories based on Ken Research navigation
export const SERVICE_CATEGORIES = {
  marketResearch: {
    label: "Market Research",
    icon: "BarChart3",
    description: "Market sizing, competitive analysis, industry insights",
  },
  consulting: {
    label: "Consulting",
    icon: "Briefcase",
    description: "Strategy consulting, deals & IPO consulting",
  },
  survey: {
    label: "Survey",
    icon: "ClipboardList",
    description: "C-SAT, brand perception, employee engagement, dealer's voice",
  },
  procurement: {
    label: "Procurement",
    icon: "Package",
    description: "Supplier benchmarking, cost intelligence",
  },
  expertPanel: {
    label: "Expert Panel",
    icon: "Users",
    description: "Expert calls, advisory panels, interviews",
  },
  other: {
    label: "Other",
    icon: "PenTool",
    description: "Custom requirements",
  },
} as const;

export type ServiceCategoryKey = keyof typeof SERVICE_CATEGORIES;

// Seniority levels
export const SENIORITY_LEVELS = [
  "C-Level / Executive",
  "Vice President",
  "Director",
  "Senior Manager",
  "Manager",
  "Senior Associate",
  "Associate",
  "Entry Level",
  "Intern / Student",
] as const;

// Ken Research Industries (matching website navigation exactly)
export const INDUSTRIES = [
  "Agriculture and Animal Care",
  "Automotive, Transportation and Warehousing",
  "Banking Financial Services and Insurance",
  "Consumer Products and Retail",
  "Defense and Security",
  "Education and Recruitment",
  "Energy and Utilities",
  "Food, Beverage and Tobacco",
  "Healthcare",
  "Manufacturing and Construction",
  "Media and Entertainment",
  "Metal, Mining and Chemicals",
  "Public Sector and Administration",
  "Technology and Telecom",
  "Other",
] as const;

// Target Geography options
export const GEOGRAPHIES = [
  "Global",
  "North America",
  "Europe",
  "Asia Pacific",
  "Middle East & Africa",
  "Latin America",
  "United States",
  "United Kingdom",
  "India",
  "China",
  "Germany",
  "Japan",
  "Other",
] as const;

// Default budget ranges (used when no service selected or as fallback)
export const BUDGET_RANGES = [
  "$5,000 – $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000 – $100,000",
  "More than $100,000",
  "Not sure / Need guidance",
] as const;

// Service-specific expected outcomes (matching Ken Research website)
export const SERVICE_EXPECTED_OUTCOMES: Record<ServiceCategoryKey, readonly string[]> = {
  marketResearch: [
    "Market sizing & forecasts",
    "Competitive landscape analysis",
    "Industry trend report",
    "TAM/SAM/SOM analysis",
    "White space identification",
    "Data-only Excel output",
  ],
  consulting: [
    "Market entry recommendation",
    "Growth strategy roadmap",
    "GTM plan",
    "Pricing strategy",
    "Business case development",
    "Board-ready presentation",
    "Due diligence support",
  ],
  survey: [
    "Survey findings report",
    "Customer satisfaction score (C-SAT)",
    "NPS/CX insights",
    "Brand perception analysis",
    "Employee engagement report",
    "Dealer sentiment insights",
    "Raw data with crosstabs",
  ],
  procurement: [
    "Supplier benchmarking report",
    "Cost optimization recommendations",
    "Vendor evaluation matrix",
    "Price forecasting",
    "Procurement strategy",
  ],
  expertPanel: [
    "Expert interview transcripts",
    "Key insights summary",
    "Expert recommendations",
    "Advisory panel setup",
    "Validated hypotheses",
  ],
  other: [
    "Custom analysis",
    "Data-only output",
    "Strategic recommendations",
  ],
};

// Timeline options
export const TIMELINE_OPTIONS = [
  "Immediate (Within 1 week)",
  "Short-term (1-4 weeks)",
  "Medium-term (1-3 months)",
  "Long-term (3-6 months)",
  "Planning phase (6+ months)",
  "Ongoing / Recurring need",
] as const;

// Urgency levels
export const URGENCY_LEVELS = [
  { value: "low", label: "Low", color: "bg-muted text-muted-foreground" },
  { value: "medium", label: "Medium", color: "bg-amber-100 text-amber-700" },
  { value: "high", label: "High", color: "bg-orange-100 text-orange-700" },
  { value: "immediate", label: "Immediate", color: "bg-destructive/10 text-destructive" },
] as const;

// Form data structure
export interface CustomReportFormData {
  // Section 1 - User Details
  firstName: string;
  lastName: string;
  workEmail: string;
  mobileNumber: string;
  countryCode: string;
  companyName: string;
  designation: string;
  seniorityLevel: string;
  country: string;
  industry: string;
  customIndustry: string;
  
  // Section 2 - Service Type
  selectedServices: ServiceCategoryKey[];
  otherRequirement: string;
  
  // Section 3 - Project Description
  problemStatement: string;
  projectObjective: string;
  expectedDeliverables: string;
  targetGeography: string;
  customGeography: string;
  targetSector: string;
  
  // Section 4 - Expected Outcomes
  expectedOutcomes: string[];
  customOutcome: string;
  
  // Section 5 - Dynamic Specifications (varies by service)
  specifications: DynamicSpecifications;
  
  // Section 6 - Timeline & Budget
  projectTimeline: string;
  budgetRange: string;
  customBudgetAmount: string; // For "Other" service type numeric input
  urgencyLevel: string;
  ndaRequired: boolean;
  
  // Section 7 - Attachments
  attachments: File[];
  driveLink: string;
  
  // Section 8 - Additional Notes
  additionalNotes: string;
  
  // Section 9 - Consent
  consentGiven: boolean;
}

// Dynamic specifications based on service type
export interface DynamicSpecifications {
  // Survey specific
  surveyType?: string;
  sampleSize?: string;
  targetAudience?: string;
  surveyGeography?: string;
  methodology?: string;
  incentiveModel?: string;
  
  // Procurement specific
  vendorChallenges?: string;
  costReductionTarget?: string;
  benchmarkRegions?: string;
  materialCategories?: string;
  procurementMaturity?: string;
  
  // Expert Panel specific
  numberOfExperts?: string;
  expertRoles?: string;
  requiredExperience?: string;
  interviewFormat?: string;
}

// Form validation errors
export interface FormErrors {
  [key: string]: string | undefined;
}

// Autosave data structure
export interface AutosaveData {
  formData: CustomReportFormData;
  lastSaved: string;
  version: number;
}

// Success modal content by service type
export const SUCCESS_MESSAGES: Record<ServiceCategoryKey, { team: string; message: string }> = {
  marketResearch: {
    team: "Market Intelligence Team",
    message: "Your research request has been assigned to our Market Intelligence Team.",
  },
  consulting: {
    team: "Strategy Desk",
    message: "Your consulting requirement has been forwarded to our Strategy Desk.",
  },
  survey: {
    team: "Survey Operations Team",
    message: "Our Survey Operations team will review your inputs.",
  },
  procurement: {
    team: "Procurement Intelligence Team",
    message: "Your request has been assigned to our Procurement Intelligence team.",
  },
  expertPanel: {
    team: "Expert Network Team",
    message: "Our Expert Network team will shortlist relevant experts for you.",
  },
  other: {
    team: "Consulting Team",
    message: "Your custom requirement will be reviewed by our consulting specialists.",
  },
};

// Blocked email domains (personal/free emails)
export const BLOCKED_EMAIL_DOMAINS = [
  "gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "aol.com",
  "icloud.com", "mail.com", "protonmail.com", "zoho.com", "yandex.com",
  "gmx.com", "live.com", "msn.com", "me.com", "qq.com", "163.com",
  "126.com", "rediffmail.com", "mailinator.com", "tempmail.com",
  "guerrillamail.com", "sharklasers.com", "10minutemail.com",
];

// Spam patterns
export const SPAM_PATTERNS = [
  /test@/i,
  /demo@/i,
  /example@/i,
  /fake@/i,
  /asdf/i,
  /qwerty/i,
  /1234/,
  /admin@/i,
  /no-?reply/i,
];

// Initial form state
export const INITIAL_FORM_DATA: CustomReportFormData = {
  firstName: "",
  lastName: "",
  workEmail: "",
  mobileNumber: "",
  countryCode: "+1",
  companyName: "",
  designation: "",
  seniorityLevel: "",
  country: "",
  industry: "",
  customIndustry: "",
  selectedServices: [],
  otherRequirement: "",
  problemStatement: "",
  projectObjective: "",
  expectedDeliverables: "",
  targetGeography: "",
  customGeography: "",
  targetSector: "",
  expectedOutcomes: [],
  customOutcome: "",
  specifications: {},
  projectTimeline: "",
  budgetRange: "",
  customBudgetAmount: "",
  urgencyLevel: "",
  ndaRequired: false,
  attachments: [],
  driveLink: "",
  additionalNotes: "",
  consentGiven: false,
};
