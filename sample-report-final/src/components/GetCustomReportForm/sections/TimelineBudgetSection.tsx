import React, { useMemo, useState, useEffect } from "react";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";
import FloatingSelect from "@/components/SampleReportForm/FloatingSelect";
import FloatingInput from "@/components/SampleReportForm/FloatingInput";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  CustomReportFormData,
  FormErrors,
  TIMELINE_OPTIONS,
  URGENCY_LEVELS,
  SERVICE_CATEGORIES,
} from "../types";
import {
  getBudgetSlabsForServices,
  validateCustomBudget,
} from "../utils/budgetConfig";

interface TimelineBudgetSectionProps {
  formData: CustomReportFormData;
  errors: FormErrors;
  touched: Record<string, boolean>;
  onInputChange: (field: keyof CustomReportFormData, value: string | boolean) => void;
  onBlur: (field: string) => void;
  showError: (field: string) => boolean;
}

export const TimelineBudgetSection = React.memo(function TimelineBudgetSection({
  formData,
  errors,
  touched,
  onInputChange,
  onBlur,
  showError,
}: TimelineBudgetSectionProps) {
  // Track previous priority service for animation
  const [animationKey, setAnimationKey] = useState(0);
  
  // Get dynamic budget configuration based on selected services
  const budgetConfig = useMemo(() => {
    return getBudgetSlabsForServices(formData.selectedServices);
  }, [formData.selectedServices]);

  // Trigger animation when budget config changes
  useEffect(() => {
    setAnimationKey(prev => prev + 1);
  }, [budgetConfig?.priorityService]);

  // Handle custom budget input change
  const handleCustomBudgetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    onInputChange("customBudgetAmount", value);
  };

  // Validate custom budget on blur
  const customBudgetError = useMemo(() => {
    if (budgetConfig?.isCustomInput && formData.customBudgetAmount) {
      return validateCustomBudget(formData.customBudgetAmount);
    }
    return undefined;
  }, [budgetConfig?.isCustomInput, formData.customBudgetAmount]);

  // Build budget options from slabs
  const budgetOptions = useMemo(() => {
    if (!budgetConfig || budgetConfig.isCustomInput) {
      return [];
    }
    return [
      ...budgetConfig.slabs.map((slab) => ({ value: slab, label: slab })),
      { value: "Not sure / Need guidance", label: "Not sure / Need guidance" },
    ];
  }, [budgetConfig]);

  // Check if multiple services selected
  const hasMultipleServices = formData.selectedServices.length > 1;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <FloatingSelect
          label="Timeline"
          value={formData.projectTimeline}
          onValueChange={(v) => onInputChange("projectTimeline", v)}
          options={TIMELINE_OPTIONS.map((t) => ({ value: t, label: t }))}
          error={showError("projectTimeline") ? errors.projectTimeline : undefined}
          touched={touched.projectTimeline}
          required
        />

        {/* Dynamic Budget Field */}
        {budgetConfig?.isCustomInput ? (
          <div 
            key={`custom-${animationKey}`}
            className="animate-scale-in"
          >
            <FloatingInput
              id="customBudgetAmount"
              label="Budget (USD) - Minimum $5,000"
              value={formData.customBudgetAmount ? `$${Number(formData.customBudgetAmount).toLocaleString()}` : ""}
              onChange={handleCustomBudgetChange}
              onBlur={() => onBlur("customBudgetAmount")}
              error={touched.customBudgetAmount ? customBudgetError : undefined}
              touched={touched.customBudgetAmount}
            />
          </div>
        ) : (
          <div 
            key={`dropdown-${animationKey}`}
            className="space-y-1.5 animate-scale-in"
          >
            <div className="relative">
              <FloatingSelect
                label="Budget Range"
                value={formData.budgetRange}
                onValueChange={(v) => onInputChange("budgetRange", v)}
                options={budgetOptions}
              />
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      className="absolute right-12 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors z-10"
                      aria-label="Budget information"
                    >
                      <Info className="h-4 w-4" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="max-w-xs bg-popover z-50">
                    <p className="text-sm">
                      Budgets are indicative; final pricing depends on scope.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            {/* Show which service drives budget when multiple selected */}
            {hasMultipleServices && budgetConfig?.priorityService && (
              <p className="text-xs text-muted-foreground">
                Budget range based on:{" "}
                <span className="font-medium text-foreground">
                  {SERVICE_CATEGORIES[budgetConfig.priorityService]?.label || budgetConfig.priorityService}
                </span>
              </p>
            )}
          </div>
        )}
      </div>

      {/* Urgency and NDA in a more compact layout */}
      <fieldset className="flex flex-wrap items-center gap-3">
        <legend className="text-sm font-medium text-foreground">Urgency:</legend>
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Project urgency">
          {URGENCY_LEVELS.map((level) => {
            const isSelected = formData.urgencyLevel === level.value;
            return (
              <button
                key={level.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onInputChange("urgencyLevel", level.value)}
                className={cn(
                  "px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 border",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                  "whitespace-nowrap",
                  isSelected
                    ? cn(level.color, "border-transparent shadow-sm")
                    : "bg-background text-muted-foreground border-border hover:border-primary/30 hover:bg-secondary/50"
                )}
              >
                {level.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* NDA checkbox with tooltip */}
      <div className="flex items-center gap-2">
        <Checkbox
          id="ndaRequired"
          checked={formData.ndaRequired}
          onCheckedChange={(checked) => onInputChange("ndaRequired", !!checked)}
          className="h-4 w-4 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
        />
        <label 
          htmlFor="ndaRequired"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          I need an NDA first
        </label>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <button type="button" className="p-0.5 text-muted-foreground hover:text-foreground">
                <Info className="h-3.5 w-3.5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="top" className="max-w-xs">
              <p className="text-sm">
                We'll send a mutual NDA within 2 hours. Standard terms cover confidentiality for 2 years.
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );
});
