import { ServiceCategoryKey } from "../types";

// Budget slabs by service type
export const MARKET_RESEARCH_BUDGETS = [
  "$5,000 – $7,500",
  "$7,500 – $10,000",
  "$10,000 – $15,000",
  "$15,000 – $25,000",
  "$25,000 – $40,000",
  "$40,000 – $75,000",
  "Above $75,000 (Custom)",
] as const;

export const CONSULTING_BUDGETS = [
  "$15,000 – $25,000",
  "$25,000 – $40,000",
  "$40,000 – $75,000",
  "$75,000 – $120,000",
  "$120,000 – $200,000",
  "$200,000+ (Large Engagement)",
] as const;

export const SURVEY_BUDGETS = [
  "$10,000 – $15,000",
  "$15,000 – $25,000",
  "$25,000 – $40,000",
  "$40,000 – $75,000",
  "$75,000 – $120,000",
  "Above $120,000 (Enterprise Study)",
] as const;

export const PROCUREMENT_BUDGETS = [
  "$12,000 – $20,000",
  "$20,000 – $35,000",
  "$35,000 – $60,000",
  "$60,000 – $100,000",
  "$100,000+ (End-to-end mandate)",
] as const;

export const EXPERT_PANEL_BUDGETS = [
  "$5,000 – $10,000",
  "$10,000 – $20,000",
  "$20,000 – $35,000",
  "Above $35,000 (Advisory panel)",
] as const;

// Service type to budget slabs mapping
export const SERVICE_BUDGET_MAP: Record<ServiceCategoryKey, readonly string[]> = {
  marketResearch: MARKET_RESEARCH_BUDGETS,
  consulting: CONSULTING_BUDGETS,
  survey: SURVEY_BUDGETS,
  procurement: PROCUREMENT_BUDGETS,
  expertPanel: EXPERT_PANEL_BUDGETS,
  other: [], // Will trigger numeric input
};

// Priority hierarchy for multi-select (highest complexity first)
export const SERVICE_PRIORITY: ServiceCategoryKey[] = [
  "consulting",
  "procurement",
  "survey",
  "marketResearch",
  "expertPanel",
  "other",
];

// Service types that have predefined budget slabs (excludes "other")
export type BudgetServiceKey = Exclude<ServiceCategoryKey, "other">;

export interface BudgetConfig {
  slabs: readonly string[];
  priorityService: ServiceCategoryKey;
  isCustomInput: boolean;
}

/**
 * Determines which budget slabs to show based on selected services.
 * Uses priority hierarchy when multiple services are selected.
 * Returns null if only "Other" is selected (triggers numeric input).
 */
export function getBudgetSlabsForServices(
  selectedServices: ServiceCategoryKey[]
): BudgetConfig | null {
  if (selectedServices.length === 0) {
    // Default to market research slabs when nothing selected
    return {
      slabs: MARKET_RESEARCH_BUDGETS,
      priorityService: "marketResearch",
      isCustomInput: false,
    };
  }

  // If only "other" is selected, return null to trigger numeric input
  if (selectedServices.length === 1 && selectedServices[0] === "other") {
    return {
      slabs: [],
      priorityService: "other",
      isCustomInput: true,
    };
  }

  // Filter out "other" and find highest priority service
  const servicesWithoutOther = selectedServices.filter((s) => s !== "other");
  
  if (servicesWithoutOther.length === 0) {
    return {
      slabs: [],
      priorityService: "other",
      isCustomInput: true,
    };
  }

  // Find the highest priority service from the selection (excluding "other")
  const priorityService = SERVICE_PRIORITY.find(
    (service) => service !== "other" && servicesWithoutOther.includes(service)
  ) as BudgetServiceKey | undefined;

  if (!priorityService) {
    return {
      slabs: MARKET_RESEARCH_BUDGETS,
      priorityService: "marketResearch",
      isCustomInput: false,
    };
  }

  const slabs = SERVICE_BUDGET_MAP[priorityService] || MARKET_RESEARCH_BUDGETS;

  return {
    slabs,
    priorityService,
    isCustomInput: false,
  };
}

/**
 * Validates custom budget amount
 */
export function validateCustomBudget(amount: string): string | undefined {
  if (!amount) return undefined;
  
  const numericValue = parseFloat(amount.replace(/[^0-9.]/g, ""));
  
  if (isNaN(numericValue)) {
    return "Please enter a valid number";
  }
  
  if (numericValue < 5000) {
    return "Budget must be USD 5,000 or higher. Ken Research projects start from $5,000.";
  }
  
  return undefined;
}

/**
 * Formats a number as USD currency
 */
export function formatBudgetAmount(amount: string): string {
  const numericValue = parseFloat(amount.replace(/[^0-9.]/g, ""));
  if (isNaN(numericValue)) return "";
  
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numericValue);
}
