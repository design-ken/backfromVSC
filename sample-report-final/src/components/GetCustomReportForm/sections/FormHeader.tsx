import { FileText, Check, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { DarkModeToggle } from "@/components/DarkModeToggle";
import { FormContext } from "../utils/contextConfig";

interface FormHeaderProps {
  completedFields: { completed: number; total: number };
  lastSaved: Date | null;
  isSaving: boolean;
  context?: FormContext;
}

// Simplified 3-step progress
const STEPS = [
  { name: "Details", fields: ["firstName", "lastName", "workEmail", "mobileNumber", "companyName"] },
  { name: "Requirements", fields: ["selectedServices", "problemStatement", "projectObjective"] },
  { name: "Submit", fields: ["consentGiven"] },
];

export function FormHeader({ completedFields, lastSaved, isSaving, context }: FormHeaderProps) {
  const progress = Math.min((completedFields.completed / completedFields.total) * 100, 100);
  
  const getStepStatus = (stepIndex: number) => {
    const progressPerStep = 100 / 3;
    if (progress >= progressPerStep * (stepIndex + 1)) return "complete";
    if (progress >= progressPerStep * stepIndex) return "in-progress";
    return "pending";
  };

  // Dynamic content from context
  const dynamicTitle = context?.referrerName || '';
  const subtext = context?.subtext || "Share your requirement. We respond within 24 hours.";
  const sourceBadge = context?.sourceBadge;
  const hasContext = !!context?.referrerName;
  
  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden card-shadow-lg">
      {/* Header */}
      <div className="header-gradient p-6 text-primary-foreground">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className={cn(
              "w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300",
              progress === 100 && "bg-emerald-500/20 animate-icon-complete"
            )}>
              <FileText className={cn(
                "w-5 h-5 transition-colors duration-300",
                progress === 100 && "text-emerald-400"
              )} aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              {/* Fixed main title */}
              <h1 className="text-xl md:text-2xl font-semibold leading-tight">
                Get Customisation
              </h1>
              
              {/* Dynamic referrer title */}
              {hasContext && (
                <p className="text-lg font-medium text-primary-foreground/90 mt-1">
                  {dynamicTitle}
                </p>
              )}
              
              {/* Brief description */}
              <p className="text-primary-foreground/70 text-sm mt-1.5">
                {subtext}
              </p>
              
              {/* Source Badge */}
              {sourceBadge && (
                <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 bg-primary-foreground/10 rounded-full text-xs font-medium text-primary-foreground/80">
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  {sourceBadge}
                </div>
              )}
            </div>
          </div>
          <DarkModeToggle />
        </div>
      </div>
      
      {/* Progress section */}
      <div className="px-6 py-3 bg-secondary/30">
        {/* Step indicators */}
        <div className="flex items-center justify-center gap-2 mb-3">
          {STEPS.map((step, index) => {
            const status = getStepStatus(index);
            return (
              <div key={step.name} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
                      status === "complete" && "bg-emerald-500 text-white",
                      status === "in-progress" && "bg-primary text-primary-foreground ring-2 ring-primary/20",
                      status === "pending" && "bg-muted text-muted-foreground"
                    )}
                  >
                    {status === "complete" ? (
                      <Check className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <span className="text-xs font-semibold">{index + 1}</span>
                    )}
                  </div>
                  <span 
                    className={cn(
                      "text-xs mt-1 font-medium",
                      status === "complete" && "text-emerald-600",
                      status === "in-progress" && "text-primary",
                      status === "pending" && "text-muted-foreground"
                    )}
                  >
                    {step.name}
                  </span>
                </div>
                {index < STEPS.length - 1 && (
                  <div 
                    className={cn(
                      "w-12 h-1 mx-2 mb-5 rounded-full transition-all duration-300",
                      status === "complete" ? "bg-emerald-500" : "bg-border"
                    )}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-ken-purple via-primary to-emerald-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between items-center mt-2">
          <span className="text-xs text-muted-foreground">
            {completedFields.completed} of {completedFields.total} fields
          </span>
          <span className={cn(
            "text-xs font-semibold",
            progress === 100 ? "text-emerald-600" : "text-primary"
          )}>
            {Math.round(progress)}% complete
          </span>
        </div>
      </div>
    </div>
  );
}