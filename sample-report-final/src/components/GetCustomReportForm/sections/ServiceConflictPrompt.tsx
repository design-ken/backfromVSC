// Service Conflict Resolution UI
// Shows when user changes from pre-selected service

import { memo } from "react";
import { AlertCircle, RefreshCw, Plus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SERVICE_CATEGORIES, ServiceCategoryKey } from "../types";

interface ServiceConflictPromptProps {
  originalService: ServiceCategoryKey;
  currentServices: ServiceCategoryKey[];
  referrerName: string;
  onKeepOriginal: () => void;
  onKeepCurrent: () => void;
  onAddBoth: () => void;
  isVisible: boolean;
}

export const ServiceConflictPrompt = memo(function ServiceConflictPrompt({
  originalService,
  currentServices,
  referrerName,
  onKeepOriginal,
  onKeepCurrent,
  onAddBoth,
  isVisible,
}: ServiceConflictPromptProps) {
  if (!isVisible) return null;
  
  const originalLabel = SERVICE_CATEGORIES[originalService]?.label || originalService;
  const currentLabels = currentServices.map(s => SERVICE_CATEGORIES[s]?.label || s).join(', ');
  
  // Check if original is already in current (no conflict)
  if (currentServices.includes(originalService)) return null;
  
  return (
    <div 
      className={cn(
        "bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50",
        "rounded-lg p-4 animate-fade-in-up"
      )}
      role="alert"
      aria-live="polite"
    >
      <div className="flex items-start gap-3">
        <AlertCircle 
          className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" 
          aria-hidden="true" 
        />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-amber-800 dark:text-amber-200">
            Service type changed from source
          </p>
          <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
            You came from <span className="font-medium">{referrerName || originalLabel}</span>. 
            Would you like to include {originalLabel} in your request?
          </p>
          
          <div className="flex flex-wrap gap-2 mt-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onKeepOriginal}
              className="text-xs border-amber-300 dark:border-amber-700 hover:bg-amber-100 dark:hover:bg-amber-900/50"
            >
              <RefreshCw className="w-3 h-3 mr-1.5" aria-hidden="true" />
              Keep {originalLabel}
            </Button>
            
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onAddBoth}
              className="text-xs border-amber-300 dark:border-amber-700 hover:bg-amber-100 dark:hover:bg-amber-900/50"
            >
              <Plus className="w-3 h-3 mr-1.5" aria-hidden="true" />
              Add to selection
            </Button>
            
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onKeepCurrent}
              className="text-xs text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/50"
            >
              <ArrowRight className="w-3 h-3 mr-1.5" aria-hidden="true" />
              Continue with {currentLabels}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
});
