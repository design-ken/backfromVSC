// Industry to suggested services mapping
export const INDUSTRY_SERVICE_MAP: Record<string, string[]> = {
  "Technology": ["marketResearch", "consulting"],
  "Healthcare & Pharmaceuticals": ["marketResearch", "survey", "consulting"],
  "Financial Services": ["dueDiligence", "marketResearch", "consulting"],
  "Manufacturing": ["procurement", "marketResearch", "consulting"],
  "Retail & E-commerce": ["marketResearch", "survey", "consulting"],
  "Energy & Utilities": ["marketResearch", "consulting", "procurement"],
  "Telecommunications": ["marketResearch", "survey", "consulting"],
  "Automotive": ["marketResearch", "procurement", "consulting"],
  "Aerospace & Defense": ["dueDiligence", "procurement", "marketResearch"],
  "Consumer Goods": ["marketResearch", "survey", "consulting"],
  "Real Estate": ["dueDiligence", "marketResearch", "consulting"],
  "Education": ["survey", "marketResearch", "consulting"],
  "Media & Entertainment": ["marketResearch", "survey", "consulting"],
  "Agriculture": ["marketResearch", "survey", "procurement"],
  "Logistics & Transportation": ["procurement", "marketResearch", "consulting"],
};

export const SERVICE_LABELS: Record<string, string> = {
  marketResearch: "Market Research",
  consulting: "Consulting",
  survey: "Survey",
  procurement: "Procurement",
  expertPanel: "Expert Panel",
  dueDiligence: "Due Diligence",
};

export const getIndustrySuggestions = (industry: string): string[] => {
  return INDUSTRY_SERVICE_MAP[industry] || [];
};

export const formatServiceNames = (services: string[]): string => {
  return services.map(s => SERVICE_LABELS[s] || s).join(", ");
};

// Response time estimates based on urgency
export const RESPONSE_TIME_ESTIMATES: Record<string, string> = {
  normal: "24-48 hours",
  high: "12-24 hours",
  urgent: "4-6 hours",
};

export const getEstimatedResponseTime = (urgency: string): string => {
  return RESPONSE_TIME_ESTIMATES[urgency] || "30-60 minutes";
};
