import React, { useMemo } from "react";
import { Check, PenLine } from "lucide-react";
import { cn } from "@/lib/utils";
import { ServiceCategoryKey, SERVICE_EXPECTED_OUTCOMES, SERVICE_CATEGORIES } from "../types";
import { Input } from "@/components/ui/input";

interface ExpectedOutcomesSectionProps {
  selectedServices: ServiceCategoryKey[];
  selectedOutcomes: string[];
  onOutcomeToggle: (outcome: string) => void;
  customOutcome: string;
  onCustomOutcomeChange: (value: string) => void;
}

export const ExpectedOutcomesSection = React.memo(function ExpectedOutcomesSection({
  selectedServices,
  selectedOutcomes,
  onOutcomeToggle,
  customOutcome,
  onCustomOutcomeChange,
}: ExpectedOutcomesSectionProps) {
  const isOtherSelected = selectedOutcomes.includes("Other");

  // Compute available outcomes based on selected services
  const availableOutcomes = useMemo(() => {
    if (selectedServices.length === 0) {
      // Default to market research outcomes when nothing selected
      return [...SERVICE_EXPECTED_OUTCOMES.marketResearch];
    }
    
    // Merge unique outcomes from all selected services
    const allOutcomes = selectedServices.flatMap(
      (service) => SERVICE_EXPECTED_OUTCOMES[service] || []
    );
    return [...new Set(allOutcomes)];
  }, [selectedServices]);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2 flex-wrap">
        <label className="text-sm font-medium text-foreground">
          Expected Outcomes
        </label>
        {selectedServices.length > 0 && (
          <span className="text-xs text-muted-foreground">
            for {selectedServices.map(s => SERVICE_CATEGORIES[s].label).join(", ")}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Expected outcomes">
        {availableOutcomes.map((outcome) => {
          const isSelected = selectedOutcomes.includes(outcome);
          return (
            <button
              key={outcome}
              type="button"
              onClick={() => onOutcomeToggle(outcome)}
              aria-pressed={isSelected}
              className={cn(
                "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all",
                "focus:outline-none focus:ring-2 focus:ring-primary/50",
                isSelected
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              )}
            >
              {isSelected && <Check className="w-3 h-3" aria-hidden="true" />}
              {outcome}
            </button>
          );
        })}
        
        <button
          type="button"
          onClick={() => onOutcomeToggle("Other")}
          aria-pressed={isOtherSelected}
          className={cn(
            "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all",
            "focus:outline-none focus:ring-2 focus:ring-primary/50",
            isOtherSelected
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
          )}
        >
          {isOtherSelected ? <Check className="w-3 h-3" aria-hidden="true" /> : <PenLine className="w-3 h-3" aria-hidden="true" />}
          Other
        </button>
      </div>

      {isOtherSelected && (
        <Input
          id="customOutcome"
          placeholder="Please specify..."
          value={customOutcome}
          onChange={(e) => onCustomOutcomeChange(e.target.value)}
          className="max-w-sm h-10"
          aria-label="Custom outcome description"
        />
      )}
    </div>
  );
});
