import React from "react";
import FloatingInput from "@/components/SampleReportForm/FloatingInput";
import FloatingTextarea from "@/components/SampleReportForm/FloatingTextarea";
import FloatingSelect from "@/components/SampleReportForm/FloatingSelect";
import { CustomReportFormData, FormErrors, GEOGRAPHIES, INDUSTRIES } from "../types";
import { AISuggestions } from "./AISuggestions";

interface ProjectDescriptionSectionProps {
  formData: CustomReportFormData;
  errors: FormErrors;
  touched: Record<string, boolean>;
  onInputChange: (field: keyof CustomReportFormData, value: string) => void;
  onBlur: (field: string) => void;
  showError: (field: string) => boolean;
  isFieldValid: (field: string) => boolean;
}

export const ProjectDescriptionSection = React.memo(function ProjectDescriptionSection({
  formData,
  errors,
  touched,
  onInputChange,
  onBlur,
  showError,
  isFieldValid,
}: ProjectDescriptionSectionProps) {
  return (
    <div className="space-y-2">
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-muted-foreground">What challenge are you solving?</span>
          <AISuggestions
            industry={formData.targetSector}
            services={formData.selectedServices}
            geography={formData.targetGeography}
            currentText={formData.problemStatement}
            onSelectSuggestion={(suggestion) => onInputChange("problemStatement", suggestion)}
          />
        </div>
        <FloatingTextarea
          id="problemStatement"
          label="Problem Statement"
          value={formData.problemStatement}
          onChange={(e) => onInputChange("problemStatement", e.target.value)}
          onBlur={() => onBlur("problemStatement")}
          error={showError("problemStatement") ? errors.problemStatement : undefined}
          isValid={isFieldValid("problemStatement")}
          touched={touched.problemStatement}
          required
          rows={2}
          maxLength={2000}
          charCount={formData.problemStatement.length}
          maxChars={2000}
          className="min-h-[80px]"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-muted-foreground">What do you want to achieve?</span>
          <AISuggestions
            industry={formData.targetSector}
            services={formData.selectedServices}
            geography={formData.targetGeography}
            currentText={formData.projectObjective}
            onSelectSuggestion={(suggestion) => onInputChange("projectObjective", suggestion)}
            suggestionType="objective"
            problemStatement={formData.problemStatement}
          />
        </div>
        <FloatingTextarea
          id="projectObjective"
          label="Project Objective"
          value={formData.projectObjective}
          onChange={(e) => onInputChange("projectObjective", e.target.value)}
          onBlur={() => onBlur("projectObjective")}
          error={showError("projectObjective") ? errors.projectObjective : undefined}
          isValid={isFieldValid("projectObjective")}
          touched={touched.projectObjective}
          required
          rows={2}
          maxLength={1000}
          charCount={formData.projectObjective.length}
          maxChars={1000}
          className="min-h-[80px]"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-muted-foreground">What outputs do you need?</span>
          <AISuggestions
            industry={formData.targetSector}
            services={formData.selectedServices}
            geography={formData.targetGeography}
            currentText={formData.expectedDeliverables}
            onSelectSuggestion={(suggestion) => onInputChange("expectedDeliverables", suggestion)}
            suggestionType="deliverable"
            problemStatement={formData.problemStatement}
            projectObjective={formData.projectObjective}
          />
        </div>
        <FloatingTextarea
          label="Expected Deliverables (optional)"
          value={formData.expectedDeliverables}
          onChange={(e) => onInputChange("expectedDeliverables", e.target.value)}
          onBlur={() => onBlur("expectedDeliverables")}
          touched={touched.expectedDeliverables}
          rows={2}
          maxLength={1000}
          className="min-h-[70px]"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <FloatingSelect
            label="Target Geography"
            value={formData.targetGeography}
            onValueChange={(value) => {
              onInputChange("targetGeography", value);
              if (value !== "Other") onInputChange("customGeography", "");
            }}
            options={GEOGRAPHIES.map(geo => ({ value: geo, label: geo }))}
          />
          {formData.targetGeography === "Other" && (
            <FloatingInput
              id="customGeography"
              label="Specify geography"
              value={formData.customGeography}
              onChange={(e) => onInputChange("customGeography", e.target.value)}
              onBlur={() => onBlur("customGeography")}
              error={showError("customGeography") ? errors.customGeography : undefined}
              touched={touched.customGeography}
              required
              maxLength={100}
              className="mt-2"
            />
          )}
        </div>
        <div>
          <FloatingSelect
            label="Target Industry"
            value={formData.targetSector}
            onValueChange={(value) => onInputChange("targetSector", value)}
            options={INDUSTRIES.map(industry => ({ value: industry, label: industry }))}
          />
          {formData.targetSector === "Other" && (
            <FloatingInput
              label="Specify industry"
              value={formData.customIndustry}
              onChange={(e) => onInputChange("customIndustry", e.target.value)}
              onBlur={() => onBlur("customIndustry")}
              error={showError("customIndustry") ? errors.customIndustry : undefined}
              touched={touched.customIndustry}
              maxLength={100}
              className="mt-2"
            />
          )}
        </div>
      </div>
    </div>
  );
});
