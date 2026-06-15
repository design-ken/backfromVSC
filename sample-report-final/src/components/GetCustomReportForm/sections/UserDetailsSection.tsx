import { useState } from "react";
import { RotateCcw } from "lucide-react";
import FloatingInput from "@/components/SampleReportForm/FloatingInput";
import FloatingSelect from "@/components/SampleReportForm/FloatingSelect";
import CountryCodePicker from "@/components/SampleReportForm/CountryCodePicker";
import { CustomReportFormData, FormErrors, SENIORITY_LEVELS } from "../types";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface UserDetailsSectionProps {
  formData: CustomReportFormData;
  errors: FormErrors;
  touched: Record<string, boolean>;
  onInputChange: (field: keyof CustomReportFormData, value: string) => void;
  onBlur: (field: string) => void;
  showError: (field: string) => boolean;
  isFieldValid: (field: string) => boolean;
  highlightContactFields?: boolean;
  emailRef?: React.RefObject<HTMLInputElement>;
  firstNameRef?: React.RefObject<HTMLInputElement>;
  countryLoading?: boolean;
}

// Extract company name from email domain
const extractCompanyFromEmail = (email: string): string => {
  const domain = email.split("@")[1]?.toLowerCase();
  if (!domain) return "";
  
  const companyPart = domain.split(".")[0];
  if (!companyPart) return "";
  
  return companyPart
    .replace(/[-_]/g, " ")
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export function UserDetailsSection({
  formData,
  errors,
  touched,
  onInputChange,
  onBlur,
  showError,
  isFieldValid,
  highlightContactFields = false,
  emailRef,
  firstNameRef,
  countryLoading = false,
}: UserDetailsSectionProps) {
  const [isCompanyManuallyEdited, setIsCompanyManuallyEdited] = useState(false);

  // Auto-detect company name from email
  const handleEmailChange = (email: string) => {
    onInputChange("workEmail", email);
    const detectedCompany = extractCompanyFromEmail(email);
    if (detectedCompany && !isCompanyManuallyEdited) {
      onInputChange("companyName", detectedCompany);
    }
  };

  const handleCompanyNameChange = (value: string) => {
    setIsCompanyManuallyEdited(true);
    onInputChange("companyName", value);
  };

  const handleRedetectCompany = () => {
    const detectedCompany = extractCompanyFromEmail(formData.workEmail);
    if (detectedCompany) {
      onInputChange("companyName", detectedCompany);
      setIsCompanyManuallyEdited(false);
    }
  };

  return (
    <div className="space-y-2">
        {/* Name Fields */}
        <div className="grid grid-cols-2 gap-2">
          <FloatingInput
            ref={firstNameRef}
            id="firstName"
            label="First Name"
            value={formData.firstName}
            onChange={(e) => onInputChange("firstName", e.target.value)}
            onBlur={() => onBlur("firstName")}
            error={showError("firstName") ? errors.firstName : undefined}
            isValid={isFieldValid("firstName")}
            touched={touched.firstName}
            required
          />
          <FloatingInput
            id="lastName"
            label="Last Name"
            value={formData.lastName}
            onChange={(e) => onInputChange("lastName", e.target.value)}
            onBlur={() => onBlur("lastName")}
            error={showError("lastName") ? errors.lastName : undefined}
            isValid={isFieldValid("lastName")}
            touched={touched.lastName}
            required
          />
        </div>

        {/* Work Email */}
        <div className={cn(
          "transition-all duration-300 rounded-lg",
          highlightContactFields && "ring-2 ring-primary ring-offset-2"
        )}>
          <FloatingInput
            ref={emailRef}
            id="workEmail"
            label="Official Email"
            type="email"
            value={formData.workEmail}
            onChange={(e) => handleEmailChange(e.target.value)}
            onBlur={() => onBlur("workEmail")}
            error={showError("workEmail") ? errors.workEmail : undefined}
            isValid={isFieldValid("workEmail")}
            touched={touched.workEmail}
            required
          />
        </div>

        {/* Company Name */}
        <div className="relative">
          <FloatingInput
            id="companyName"
            label="Company / Organization"
            value={formData.companyName}
            onChange={(e) => handleCompanyNameChange(e.target.value)}
            onBlur={() => onBlur("companyName")}
            error={showError("companyName") ? errors.companyName : undefined}
            isValid={isFieldValid("companyName")}
            touched={touched.companyName}
            required
          />
          {isCompanyManuallyEdited && formData.workEmail.includes("@") && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleRedetectCompany}
              className="absolute right-12 top-4 h-6 w-6 text-muted-foreground hover:text-foreground"
              title="Re-detect from email"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          )}
          {!isCompanyManuallyEdited && formData.companyName && (
            <span className="absolute right-12 top-4 text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
              Auto-detected
            </span>
          )}
        </div>

        {/* Mobile Number with Country Code */}
        <div className={cn(
          "transition-all duration-300 rounded-lg",
          highlightContactFields && "ring-2 ring-primary ring-offset-2"
        )}>
          <div className="flex gap-2">
            <div className="w-24 flex-shrink-0">
              {countryLoading ? (
                <Skeleton className="w-full h-14 rounded-xl" />
              ) : (
                <CountryCodePicker
                  value={formData.countryCode}
                  onValueChange={(code) => onInputChange("countryCode", code)}
                />
              )}
            </div>
            <div className="flex-1">
              <FloatingInput
                id="mobileNumber"
                label="Mobile Number"
                type="tel"
                value={formData.mobileNumber}
                onChange={(e) => onInputChange("mobileNumber", e.target.value.replace(/\D/g, ""))}
                onBlur={() => onBlur("mobileNumber")}
                error={showError("mobileNumber") ? errors.mobileNumber : undefined}
                isValid={isFieldValid("mobileNumber")}
                touched={touched.mobileNumber}
                required
              />
            </div>
          </div>
        </div>

        {/* Designation & Seniority Level */}
        <div className="grid grid-cols-2 gap-2">
          <FloatingInput
            id="designation"
            label="Designation"
            value={formData.designation}
            onChange={(e) => onInputChange("designation", e.target.value)}
            onBlur={() => onBlur("designation")}
            touched={touched.designation}
          />
          <FloatingSelect
            label="Seniority Level"
            required
            value={formData.seniorityLevel}
            onValueChange={(value) => {
              onInputChange("seniorityLevel", value);
              onBlur("seniorityLevel");
            }}
            options={SENIORITY_LEVELS.map(level => ({ value: level, label: level }))}
            error={showError("seniorityLevel") ? errors.seniorityLevel : undefined}
            isValid={isFieldValid("seniorityLevel")}
            touched={touched.seniorityLevel}
          />
        </div>
    </div>
  );
}
