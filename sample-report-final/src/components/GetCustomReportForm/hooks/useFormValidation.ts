import { useMemo } from "react";
import { CustomReportFormData, FormErrors, BLOCKED_EMAIL_DOMAINS, SPAM_PATTERNS } from "../types";
import { COUNTRY_CODES } from "@/components/SampleReportForm/countryData";

// Google Drive URL pattern
const GOOGLE_DRIVE_PATTERN = /^https?:\/\/(drive\.google\.com|docs\.google\.com)/i;

export function useFormValidation(
  formData: CustomReportFormData,
  touched: Record<string, boolean>
) {
  // Name validation
  const validateName = (name: string, fieldName: string): string | undefined => {
    if (!name.trim()) return `${fieldName} is required`;
    if (name.trim().length < 2) return "Min 2 characters";
    if (name.trim().length > 50) return "Max 50 characters";
    if (!/^[a-zA-Z\s'-]+$/.test(name.trim())) return "Invalid characters";
    if (/(.)\1{3,}/.test(name)) return "Invalid input";
    return undefined;
  };

  // Email validation
  const validateEmail = (email: string): string | undefined => {
    if (!email.trim()) return "Email is required";
    if (email.includes(" ")) return "No spaces allowed";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return "Invalid email format";
    
    const domain = email.split("@")[1]?.toLowerCase();
    if (domain && BLOCKED_EMAIL_DOMAINS.includes(domain)) return "Please use work email";
    if (SPAM_PATTERNS.some(pattern => pattern.test(email))) return "Invalid email";
    if (domain && domain.length < 4) return "Invalid domain";
    
    return undefined;
  };

  // Phone validation with country-specific rules
  const validatePhone = (phone: string, countryCode?: string): string | undefined => {
    if (!phone.trim()) return "Mobile is required";
    if (!/^\d+$/.test(phone)) return "Digits only";
    
    // Get country-specific length requirements
    const country = COUNTRY_CODES.find(c => c.code === countryCode);
    const minLen = country?.minLen || 8;
    const maxLen = country?.maxLen || 15;
    
    if (phone.length < minLen) return `Min ${minLen} digits`;
    if (phone.length > maxLen) return `Max ${maxLen} digits`;
    if (/^(\d)\1{7,}$/.test(phone)) return "Invalid number";
    return undefined;
  };

  // Company name validation
  const validateCompanyName = (company: string): string | undefined => {
    if (!company.trim()) return "Company name is required";
    if (company.trim().length < 2) return "Min 2 characters";
    if (company.trim().length > 100) return "Max 100 characters";
    if (SPAM_PATTERNS.some(pattern => pattern.test(company))) return "Invalid company";
    return undefined;
  };

  // Minimum length validation
  const validateMinLength = (
    value: string,
    minLength: number,
    fieldName: string
  ): string | undefined => {
    if (!value.trim()) return `${fieldName} is required`;
    if (value.trim().length < minLength) {
      return `Min ${minLength} characters`;
    }
    return undefined;
  };

  // Required field validation
  const validateRequired = (value: string, fieldName: string): string | undefined => {
    if (!value.trim()) return `${fieldName} is required`;
    return undefined;
  };

  // Max length validation
  const validateMaxLength = (value: string, maxLength: number): string | undefined => {
    if (value.length > maxLength) return `Max ${maxLength} characters`;
    return undefined;
  };

  // Google Drive link validation
  const validateDriveLink = (link: string): string | undefined => {
    if (!link.trim()) return undefined; // Optional field
    if (!GOOGLE_DRIVE_PATTERN.test(link)) {
      return "Invalid Google Drive link";
    }
    return undefined;
  };

  // Service selection validation
  const validateServices = (): string | undefined => {
    if (formData.selectedServices.length === 0) {
      return "Select at least one service";
    }
    return undefined;
  };

  // All errors computed
  const errors: FormErrors = useMemo(() => {
    const errs: FormErrors = {};
    
    // Section 1 - User Details
    errs.firstName = validateName(formData.firstName, "First name");
    errs.lastName = validateName(formData.lastName, "Last name");
    errs.workEmail = validateEmail(formData.workEmail);
    errs.mobileNumber = validatePhone(formData.mobileNumber, formData.countryCode);
    errs.companyName = validateCompanyName(formData.companyName);
    errs.seniorityLevel = !formData.seniorityLevel ? "Select seniority" : undefined;
    
    // Custom industry validation when "Other" selected
    if (formData.industry === "Other" && !formData.customIndustry.trim()) {
      errs.customIndustry = "Please specify industry";
    } else if (formData.customIndustry.length > 100) {
      errs.customIndustry = "Max 100 characters";
    }
    
    // Section 2 - Service Type
    errs.selectedServices = validateServices();
    
    // Other requirement if "other" is selected
    if (formData.selectedServices.includes("other") && !formData.otherRequirement.trim()) {
      errs.otherRequirement = "Please specify your requirement";
    } else if (formData.otherRequirement.length > 500) {
      errs.otherRequirement = "Max 500 characters";
    }
    
    // Section 3 - Project Description
    errs.problemStatement = validateMinLength(
      formData.problemStatement,
      30,
      "Problem statement"
    );
    if (!errs.problemStatement && formData.problemStatement.length > 2000) {
      errs.problemStatement = "Max 2000 characters";
    }
    
    errs.projectObjective = validateRequired(
      formData.projectObjective,
      "Project objective"
    );
    if (!errs.projectObjective && formData.projectObjective.length > 1000) {
      errs.projectObjective = "Max 1000 characters";
    }
    
    // Custom geography validation when "Other" selected
    if (formData.targetGeography === "Other" && !formData.customGeography.trim()) {
      errs.customGeography = "Please specify geography";
    } else if (formData.customGeography.length > 100) {
      errs.customGeography = "Max 100 characters";
    }
    
    // Drive link validation
    errs.driveLink = validateDriveLink(formData.driveLink);
    
    // Section 6 - Timeline & Budget
    errs.projectTimeline = validateRequired(formData.projectTimeline, "Timeline");
    
    // Section 9 - Consent
    if (!formData.consentGiven) {
      errs.consentGiven = "Consent required";
    }
    
    return errs;
  }, [formData]);

  // Check if a specific field has an error to show
  const showError = (fieldName: string): boolean => {
    return touched[fieldName] === true && !!errors[fieldName];
  };

  // Check if a field is valid
  const isFieldValid = (fieldName: string): boolean => {
    const value = formData[fieldName as keyof CustomReportFormData];
    if (typeof value === "string") {
      return touched[fieldName] === true && !errors[fieldName] && value.trim().length > 0;
    }
    if (Array.isArray(value)) {
      return touched[fieldName] === true && !errors[fieldName] && value.length > 0;
    }
    return touched[fieldName] === true && !errors[fieldName];
  };

  // Check if form is valid for submission
  const isFormValid = useMemo(() => {
    const requiredErrors = [
      errors.firstName,
      errors.lastName,
      errors.workEmail,
      errors.mobileNumber,
      errors.companyName,
      errors.seniorityLevel,
      errors.selectedServices,
      errors.problemStatement,
      errors.projectObjective,
      errors.projectTimeline,
      errors.consentGiven,
      errors.driveLink,
    ];
    
    // Also check other requirement if other is selected
    if (formData.selectedServices.includes("other")) {
      requiredErrors.push(errors.otherRequirement);
    }
    
    // Check custom fields when "Other" is selected
    if (formData.industry === "Other") {
      requiredErrors.push(errors.customIndustry);
    }
    if (formData.targetGeography === "Other") {
      requiredErrors.push(errors.customGeography);
    }
    
    return requiredErrors.every((err) => !err);
  }, [errors, formData.selectedServices, formData.industry, formData.targetGeography]);

  // Count completed required fields
  const completedFields = useMemo(() => {
    let completed = 0;
    const total = 8; // Number of required sections/fields
    
    // User details (firstName, lastName, email, mobile, company, seniority)
    const userDetailsComplete = 
      !validateName(formData.firstName, "First name") &&
      !validateName(formData.lastName, "Last name") &&
      !validateEmail(formData.workEmail) &&
      !validatePhone(formData.mobileNumber, formData.countryCode) &&
      !validateCompanyName(formData.companyName) &&
      !!formData.seniorityLevel;
    
    if (userDetailsComplete) completed += 1;
    
    if (formData.selectedServices.length > 0) {
      completed += 1; // Service type
    }
    if (formData.problemStatement.trim().length >= 30 && formData.projectObjective.trim()) {
      completed += 1; // Project description
    }
    if (formData.expectedOutcomes.length > 0) {
      completed += 1; // Expected outcomes
    }
    if (formData.projectTimeline) {
      completed += 1; // Timeline
    }
    if (formData.budgetRange) {
      completed += 1; // Budget
    }
    if (formData.consentGiven) {
      completed += 1; // Consent
    }
    // Attachments/notes are optional
    if (formData.attachments.length > 0 || formData.driveLink.trim() || formData.additionalNotes.trim()) {
      completed += 1;
    }
    
    return { completed, total };
  }, [formData]);

  // Get first error field for scrolling
  const getFirstErrorField = (): string | null => {
    const fieldOrder = [
      "firstName", "lastName", "workEmail", "mobileNumber", "companyName",
      "seniorityLevel", "customIndustry", "selectedServices", "otherRequirement",
      "problemStatement", "projectObjective", "customGeography", "projectTimeline",
      "driveLink", "consentGiven"
    ];
    
    for (const field of fieldOrder) {
      if (errors[field]) {
        return field;
      }
    }
    return null;
  };

  return {
    errors,
    showError,
    isFieldValid,
    isFormValid,
    completedFields,
    getFirstErrorField,
  };
}
