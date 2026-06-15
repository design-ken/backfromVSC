import React from "react";
import {
  Briefcase,
  BarChart3,
  ClipboardList,
  Package,
  Users,
  PenTool,
  Brain,
  TrendingUp,
  FileText,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SERVICE_CATEGORIES, ServiceCategoryKey, CustomReportFormData } from "../types";
import FloatingTextarea from "@/components/SampleReportForm/FloatingTextarea";

const ICONS: Record<string, React.ElementType> = {
  Briefcase,
  BarChart3,
  ClipboardList,
  Package,
  Users,
  PenTool,
  Brain,
  TrendingUp,
  FileText,
};

const MAX_CHARS = 500;

interface ServiceTypeSectionProps {
  formData: CustomReportFormData;
  errors: Record<string, string | undefined>;
  touched: Record<string, boolean>;
  onServiceToggle: (serviceKey: ServiceCategoryKey) => void;
  onInputChange: (field: keyof CustomReportFormData, value: string) => void;
  onBlur: (field: string) => void;
  showError: (field: string) => boolean;
}

export const ServiceTypeSection = React.memo(function ServiceTypeSection({
  formData,
  errors,
  touched,
  onServiceToggle,
  onInputChange,
  onBlur,
  showError,
}: ServiceTypeSectionProps) {
  const isSelected = (key: ServiceCategoryKey) =>
    formData.selectedServices.includes(key);

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium text-foreground">
          Service Type <span className="text-destructive">*</span>
        </label>
        {showError("selectedServices") && (
          <span className="text-xs text-destructive">{errors.selectedServices}</span>
        )}
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5" role="group" aria-label="Service types">
        {(Object.keys(SERVICE_CATEGORIES) as ServiceCategoryKey[]).map((key) => {
          const category = SERVICE_CATEGORIES[key];
          const Icon = ICONS[category.icon];
          const selected = isSelected(key);

          return (
            <button
              key={key}
              type="button"
              onClick={() => onServiceToggle(key)}
              aria-pressed={selected}
              className={cn(
                "flex items-center justify-center gap-1.5 px-2 py-2 rounded-md border text-xs font-medium transition-all",
                "focus:outline-none focus:ring-2 focus:ring-primary/50",
                selected
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border hover:border-primary/50 text-muted-foreground hover:text-foreground"
              )}
            >
              {selected ? (
                <Check className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
              ) : (
                <Icon className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
              )}
              <span className="truncate">{category.label}</span>
            </button>
          );
        })}
      </div>

      {isSelected("other") && (
        <FloatingTextarea
          id="otherRequirement"
          label="Please describe your requirement"
          value={formData.otherRequirement}
          onChange={(e) => onInputChange("otherRequirement", e.target.value)}
          onBlur={() => onBlur("otherRequirement")}
          error={showError("otherRequirement") ? errors.otherRequirement : undefined}
          touched={touched.otherRequirement}
          required
          rows={2}
          maxLength={MAX_CHARS}
          charCount={formData.otherRequirement.length}
          maxChars={MAX_CHARS}
        />
      )}
    </div>
  );
});
