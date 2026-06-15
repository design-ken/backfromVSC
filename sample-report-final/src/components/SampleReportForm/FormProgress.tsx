import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface FormStep {
  name: string;
  fields: string[];
}

interface FormProgressProps {
  filledFields: number;
  totalFields: number;
  steps?: FormStep[];
  completedFields?: Set<string>;
}

const DEFAULT_STEPS: FormStep[] = [
  { name: "Contact", fields: ["firstName", "lastName", "email", "companyName"] },
  { name: "Details", fields: ["mobileNumber", "designation", "roleType"] },
  { name: "Requirements", fields: ["requirements"] },
];

const FormProgress = ({ 
  filledFields, 
  totalFields,
  steps = DEFAULT_STEPS,
  completedFields = new Set()
}: FormProgressProps) => {
  const percentage = Math.round((filledFields / totalFields) * 100);

  const getStepStatus = (step: FormStep) => {
    const completedCount = step.fields.filter(f => completedFields.has(f)).length;
    if (completedCount === step.fields.length) return "complete";
    if (completedCount > 0) return "in-progress";
    return "pending";
  };

  return (
    <div className="px-6 py-4 bg-gradient-to-b from-secondary/50 to-transparent">
      {/* Step indicators */}
      <div className="flex items-center justify-center gap-2 mb-4">
        {steps.map((step, index) => {
          const status = getStepStatus(step);
          return (
            <div key={step.name} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
                    status === "complete" && "bg-emerald-500 text-white scale-100",
                    status === "in-progress" && "bg-primary text-primary-foreground scale-110 ring-4 ring-primary/20",
                    status === "pending" && "bg-muted text-muted-foreground"
                  )}
                >
                  {status === "complete" ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <span className="text-xs font-semibold">{index + 1}</span>
                  )}
                </div>
                <span 
                  className={cn(
                    "text-xs mt-1 font-medium transition-colors",
                    status === "complete" && "text-emerald-600",
                    status === "in-progress" && "text-primary",
                    status === "pending" && "text-muted-foreground"
                  )}
                >
                  {step.name}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div 
                  className={cn(
                    "w-12 h-0.5 mx-2 mb-5 transition-colors duration-300",
                    status === "complete" ? "bg-emerald-500" : "bg-border"
                  )}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Progress bar */}
      <div className="relative">
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary via-ken-purple to-emerald-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="flex justify-between items-center mt-2">
          <span className="text-xs text-muted-foreground">
            {filledFields} of {totalFields} fields
          </span>
          <span className={cn(
            "text-xs font-semibold transition-colors",
            percentage === 100 ? "text-emerald-600" : "text-primary"
          )}>
            {percentage}% complete
          </span>
        </div>
      </div>
    </div>
  );
};

export default FormProgress;
