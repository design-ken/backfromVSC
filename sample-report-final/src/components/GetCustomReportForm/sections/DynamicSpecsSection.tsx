import React from "react";
import FloatingInput from "@/components/SampleReportForm/FloatingInput";
import FloatingSelect from "@/components/SampleReportForm/FloatingSelect";
import FloatingTextarea from "@/components/SampleReportForm/FloatingTextarea";
import { ServiceCategoryKey, DynamicSpecifications } from "../types";

interface DynamicSpecsSectionProps {
  selectedServices: ServiceCategoryKey[];
  specifications: DynamicSpecifications;
  onSpecChange: (field: keyof DynamicSpecifications, value: string) => void;
}

export const DynamicSpecsSection = React.memo(function DynamicSpecsSection({
  selectedServices,
  specifications,
  onSpecChange,
}: DynamicSpecsSectionProps) {
  const relevantServices = selectedServices.filter((s) =>
    ["survey", "procurement", "expertPanel"].includes(s)
  );

  if (relevantServices.length === 0) return null;

  return (
    <div className="space-y-4">
      {selectedServices.includes("survey") && (
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">Survey Details</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <FloatingSelect
              label="Survey Type"
              value={specifications.surveyType || ""}
              onValueChange={(v) => onSpecChange("surveyType", v)}
              options={[
                { value: "customerSatisfaction", label: "Customer Satisfaction (C-SAT)" },
                { value: "employeeEngagement", label: "Employee Engagement" },
                { value: "brandPerception", label: "Brand Perception" },
                { value: "dealersVoice", label: "Dealer's Voice" },
                { value: "cndp", label: "CNDP" },
              ]}
            />
            <FloatingInput
              label="Sample Size"
              value={specifications.sampleSize || ""}
              onChange={(e) => onSpecChange("sampleSize", e.target.value)}
            />
            <FloatingInput
              label="Target Audience"
              value={specifications.targetAudience || ""}
              onChange={(e) => onSpecChange("targetAudience", e.target.value)}
            />
            <FloatingSelect
              label="Methodology"
              value={specifications.methodology || ""}
              onValueChange={(v) => onSpecChange("methodology", v)}
              options={[
                { value: "cati", label: "CATI (Phone)" },
                { value: "cawi", label: "CAWI (Online)" },
                { value: "idi", label: "IDI" },
                { value: "fgd", label: "Focus Group" },
              ]}
            />
          </div>
        </div>
      )}

      {selectedServices.includes("procurement") && (
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">Procurement Details</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <FloatingTextarea
              label="Vendor Challenges"
              value={specifications.vendorChallenges || ""}
              onChange={(e) => onSpecChange("vendorChallenges", e.target.value)}
              rows={2}
            />
            <FloatingInput
              label="Cost Reduction Target"
              value={specifications.costReductionTarget || ""}
              onChange={(e) => onSpecChange("costReductionTarget", e.target.value)}
            />
          </div>
        </div>
      )}

      {selectedServices.includes("expertPanel") && (
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">Expert Panel Details</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <FloatingInput
              label="Number of Experts"
              value={specifications.numberOfExperts || ""}
              onChange={(e) => onSpecChange("numberOfExperts", e.target.value)}
              type="number"
              inputMode="numeric"
            />
            <FloatingInput
              label="Required Experience"
              value={specifications.requiredExperience || ""}
              onChange={(e) => onSpecChange("requiredExperience", e.target.value)}
            />
          </div>
        </div>
      )}
    </div>
  );
});
