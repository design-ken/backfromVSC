import { AlertTriangle, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { FormErrors } from "../types";

interface ErrorSummaryProps {
  errors: FormErrors;
  touched: Record<string, boolean>;
  onFieldClick: (fieldId: string) => void;
}

const FIELD_LABELS: Record<string, string> = {
  firstName: "First Name",
  lastName: "Last Name",
  workEmail: "Email",
  mobileNumber: "Mobile Number",
  companyName: "Company Name",
  seniorityLevel: "Seniority Level",
  selectedServices: "Service Type",
  problemStatement: "Problem Statement",
  projectObjective: "Project Objective",
  projectTimeline: "Timeline",
  consentGiven: "Consent",
  otherRequirement: "Other Requirement",
  customIndustry: "Industry (Other)",
  customGeography: "Geography (Other)",
  driveLink: "Google Drive Link",
};

export function ErrorSummary({ errors, touched, onFieldClick }: ErrorSummaryProps) {
  const [dismissed, setDismissed] = useState(false);

  // Get visible errors (touched fields with errors)
  const visibleErrors = Object.entries(errors)
    .filter(([key, error]) => touched[key] && error)
    .map(([key, error]) => ({ field: key, message: error as string }));

  if (visibleErrors.length === 0 || dismissed) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      className={cn(
        "bg-destructive/10 border border-destructive/30 rounded-lg p-4 mb-4",
        "animate-fade-in"
      )}
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="font-medium text-destructive text-sm">
            Please fix {visibleErrors.length} error{visibleErrors.length > 1 ? "s" : ""}
          </p>
          <ul className="mt-2 space-y-1">
            {visibleErrors.map(({ field, message }) => (
              <li key={field}>
                <button
                  type="button"
                  onClick={() => onFieldClick(field)}
                  className="text-sm text-destructive/80 hover:text-destructive hover:underline text-left"
                >
                  {FIELD_LABELS[field] || field}: {message}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="p-1 hover:bg-destructive/10 rounded"
          aria-label="Dismiss errors"
        >
          <X className="w-4 h-4 text-destructive" />
        </button>
      </div>
    </div>
  );
}