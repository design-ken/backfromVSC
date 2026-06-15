import { useState, useCallback, useEffect, useRef } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  CustomReportFormData,
  ServiceCategoryKey,
  DynamicSpecifications,
  INITIAL_FORM_DATA,
  SERVICE_EXPECTED_OUTCOMES,
} from "./types";
import { useAutoSave } from "./hooks/useAutoSave";
import { useFormValidation } from "./hooks/useFormValidation";
import { useCountryDetection } from "./hooks/useCountryDetection";
import { useFormContext } from "./hooks/useFormContext";
import { useFormAnalytics } from "./hooks/useFormAnalytics";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { useBeforeUnload } from "@/hooks/useBeforeUnload";
import { useAutoScrollForm } from "@/hooks/useAutoScrollForm";
import { calculateLeadScore, getDefaultBehavior } from "./utils/leadScoring";
import OTPVerificationModal from "@/components/SampleReportForm/OTPVerificationModal";

// Section components
import { FormHeader } from "./sections/FormHeader";
import { UserDetailsSection } from "./sections/UserDetailsSection";
import { ServiceTypeSection } from "./sections/ServiceTypeSection";
import { ServiceConflictPrompt } from "./sections/ServiceConflictPrompt";
import { ProjectDescriptionSection } from "./sections/ProjectDescriptionSection";
import { ExpectedOutcomesSection } from "./sections/ExpectedOutcomesSection";
import { DynamicSpecsSection } from "./sections/DynamicSpecsSection";
import { TimelineBudgetSection } from "./sections/TimelineBudgetSection";
import { AttachmentsSection } from "./sections/AttachmentsSection";
import { AdditionalNotesSection } from "./sections/AdditionalNotesSection";
import { ConsentSection } from "./sections/ConsentSection";
import { TrustElements } from "./sections/TrustElements";
import { SuccessModal } from "./sections/SuccessModal";
import { DraftRestoreModal } from "./sections/DraftRestoreModal";
import { ErrorSummary } from "./sections/ErrorSummary";
import { OfflineBanner } from "./sections/OfflineBanner";
import { cn } from "@/lib/utils";

// Rate limiting constants
const SUBMIT_COOLDOWN_MS = 30000; // 30 seconds between submissions

// Haptic feedback helper
const triggerHaptic = () => {
  if (navigator.vibrate) {
    navigator.vibrate([50, 30, 50]);
  }
};

// Field ID mapping for scroll-to-error
const FIELD_ELEMENT_MAP: Record<string, string> = {
  firstName: "firstName",
  lastName: "lastName",
  workEmail: "workEmail",
  mobileNumber: "mobileNumber",
  companyName: "companyName",
  seniorityLevel: "seniorityLevel",
  selectedServices: "services-section",
  problemStatement: "problemStatement",
  projectObjective: "projectObjective",
  projectTimeline: "projectTimeline",
  consentGiven: "consent-section",
};

export default function GetCustomReportForm() {
  const { toast } = useToast();
  const countryInfo = useCountryDetection();
  const isOnline = useOnlineStatus();
  const emailRef = useRef<HTMLInputElement>(null);
  const firstNameRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const formStartTimeRef = useRef<Date>(new Date());
  
  // Context-aware system
  const { context, sessionId, abVariants, isLoading: contextLoading } = useFormContext();
  
  // Form state
  const [formData, setFormData] = useState<CustomReportFormData>({
    ...INITIAL_FORM_DATA,
    countryCode: countryInfo.phoneCode,
    country: countryInfo.country,
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showDraftModal, setShowDraftModal] = useState(false);
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [hasSubmitAttempt, setHasSubmitAttempt] = useState(false);
  const [formShake, setFormShake] = useState(false);
  const [lastSubmitTime, setLastSubmitTime] = useState(0);
  
  // Context-related state
  const [showServiceConflict, setShowServiceConflict] = useState(false);
  const [userOverrodeService, setUserOverrodeService] = useState(false);
  const [originalPreselectedService, setOriginalPreselectedService] = useState<ServiceCategoryKey | null>(null);
  
  // OTP verification state
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [otpVerificationId, setOtpVerificationId] = useState("");
  const [otpExpiresAt, setOtpExpiresAt] = useState("");
  const [demoOtp, setDemoOtp] = useState("");
  const [highlightContactFields, setHighlightContactFields] = useState(false);
  
  // OTP send retry state
  const [otpSendFailed, setOtpSendFailed] = useState(false);
  const [otpSendError, setOtpSendError] = useState("");
  const [retryCountdown, setRetryCountdown] = useState(0);

  // Analytics tracking
  const analytics = useFormAnalytics(context, sessionId);

  // Hooks
  const { hasDraft, lastSaved, restoreDraft, clearDraft, isSaving } = useAutoSave(
    formData,
    isFormDirty
  );
  const { errors, showError, isFieldValid, isFormValid, completedFields, getFirstErrorField } =
    useFormValidation(formData, touched);
  const { handleFieldComplete } = useAutoScrollForm(isFieldValid);

  // Warn before leaving with unsaved changes
  useBeforeUnload({
    enabled: isFormDirty && !showSuccessModal,
    message: "You have unsaved changes. Are you sure you want to leave?",
  });

  // Initialize form with context pre-selection
  useEffect(() => {
    if (!contextLoading && context.preselectedService && formData.selectedServices.length === 0) {
      setFormData(prev => ({
        ...prev,
        selectedServices: [context.preselectedService!],
        expectedOutcomes: context.preselectedOutcomes || [],
      }));
      setOriginalPreselectedService(context.preselectedService);
    }
  }, [contextLoading, context.preselectedService, context.preselectedOutcomes]);

  // Autofocus first field on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      firstNameRef.current?.focus();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Autofocus first field on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      firstNameRef.current?.focus();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Update country info when detected
  useEffect(() => {
    if (countryInfo.country && !formData.country) {
      setFormData((prev) => ({
        ...prev,
        countryCode: countryInfo.phoneCode,
        country: countryInfo.country,
      }));
    }
  }, [countryInfo]);

  // Check for draft on mount
  useEffect(() => {
    if (hasDraft) {
      setShowDraftModal(true);
    }
  }, [hasDraft]);

  // Retry countdown timer
  useEffect(() => {
    if (retryCountdown > 0) {
      const timer = setTimeout(() => setRetryCountdown(retryCountdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [retryCountdown]);

  // Scroll to first error field
  const scrollToFirstError = useCallback(() => {
    const firstErrorField = getFirstErrorField();
    if (firstErrorField) {
      const elementId = FIELD_ELEMENT_MAP[firstErrorField] || firstErrorField;
      const element = document.getElementById(elementId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        element.focus();
      }
    }
  }, [getFirstErrorField]);

  // Handle error field click from summary
  const handleErrorFieldClick = useCallback((fieldId: string) => {
    const elementId = FIELD_ELEMENT_MAP[fieldId] || fieldId;
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
      element.focus();
    }
  }, []);

  // Input change handler with analytics
  const handleInputChange = useCallback(
    (field: keyof CustomReportFormData, value: string | boolean) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      setIsFormDirty(true);
      analytics.trackFieldInteraction(field);
    },
    [analytics]
  );

  // Blur handler with auto-scroll
  const handleBlur = useCallback((field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setTimeout(() => handleFieldComplete(field), 50);
  }, [handleFieldComplete]);

  // Service toggle handler with conflict detection
  const handleServiceToggle = useCallback((serviceKey: ServiceCategoryKey) => {
    setFormData((prev) => {
      const isSelected = prev.selectedServices.includes(serviceKey);
      const newServices = isSelected
        ? prev.selectedServices.filter((s) => s !== serviceKey)
        : [...prev.selectedServices, serviceKey];
      
      // Detect conflict with pre-selected service
      if (originalPreselectedService && !newServices.includes(originalPreselectedService)) {
        setShowServiceConflict(true);
        setUserOverrodeService(true);
        analytics.trackServiceChange(prev.selectedServices, newServices, true);
      }
      
      // Compute available outcomes for new service selection
      const newAvailableOutcomes = newServices.length === 0
        ? [...SERVICE_EXPECTED_OUTCOMES.marketResearch]
        : [...new Set(newServices.flatMap(s => SERVICE_EXPECTED_OUTCOMES[s] || []))];
      
      // Filter out orphaned outcomes
      const validOutcomes = prev.expectedOutcomes.filter(
        outcome => newAvailableOutcomes.includes(outcome) || outcome === "Other"
      );
      
      return {
        ...prev,
        selectedServices: newServices,
        expectedOutcomes: validOutcomes,
      };
    });
    setTouched((prev) => ({ ...prev, selectedServices: true }));
    setIsFormDirty(true);
  }, [originalPreselectedService, analytics]);

  // Service conflict handlers
  const handleKeepOriginalService = useCallback(() => {
    if (originalPreselectedService) {
      setFormData(prev => ({
        ...prev,
        selectedServices: [originalPreselectedService],
      }));
      setShowServiceConflict(false);
      setUserOverrodeService(false);
    }
  }, [originalPreselectedService]);

  const handleAddBothServices = useCallback(() => {
    if (originalPreselectedService) {
      setFormData(prev => ({
        ...prev,
        selectedServices: [...new Set([...prev.selectedServices, originalPreselectedService])],
      }));
      setShowServiceConflict(false);
    }
  }, [originalPreselectedService]);

  const handleKeepCurrentService = useCallback(() => {
    setShowServiceConflict(false);
  }, []);

  // Outcome toggle handler
  const handleOutcomeToggle = useCallback((outcome: string) => {
    setFormData((prev) => {
      const isSelected = prev.expectedOutcomes.includes(outcome);
      const newOutcomes = isSelected
        ? prev.expectedOutcomes.filter((o) => o !== outcome)
        : [...prev.expectedOutcomes, outcome];
      return { ...prev, expectedOutcomes: newOutcomes };
    });
    setIsFormDirty(true);
  }, []);

  // Specification change handler
  const handleSpecChange = useCallback(
    (field: keyof DynamicSpecifications, value: string) => {
      setFormData((prev) => ({
        ...prev,
        specifications: { ...prev.specifications, [field]: value },
      }));
      setIsFormDirty(true);
    },
    []
  );

  // Files change handler
  const handleFilesChange = useCallback((files: File[]) => {
    setFormData((prev) => ({ ...prev, attachments: files }));
    setIsFormDirty(true);
  }, []);

  // Draft restore handler
  const handleRestoreDraft = useCallback(() => {
    const draft = restoreDraft();
    if (draft) {
      setFormData(draft);
      setIsFormDirty(false);
    }
    setShowDraftModal(false);
  }, [restoreDraft]);

  // Draft discard handler
  const handleDiscardDraft = useCallback((neverShowAgain: boolean) => {
    clearDraft(neverShowAgain);
    setShowDraftModal(false);
  }, [clearDraft]);

  // Send OTP function
  const sendOTP = async () => {
    setIsSubmitting(true);
    setOtpSendFailed(false);
    setOtpSendError("");

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000);

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({
            email: formData.workEmail.trim().toLowerCase(),
            mobile: formData.mobileNumber.trim(),
            countryCode: formData.countryCode,
          }),
          signal: controller.signal,
        }
      );

      clearTimeout(timeoutId);
      const data = await response.json();

      if (!response.ok) {
        const errorMsg = data.error || "Something went wrong";
        setOtpSendFailed(true);
        setOtpSendError(errorMsg);
        setRetryCountdown(5);
        return false;
      }

      setOtpVerificationId(data.verificationId);
      setOtpExpiresAt(data.expiresAt);
      setDemoOtp(data.demoOtp || "");
      
      toast({
        title: "OTP Sent",
        description: "Check your email and mobile for the code",
      });
      
      return true;
    } catch (err) {
      let errorMessage = "Connection failed. Please try again.";
      
      if (err instanceof Error) {
        if (err.name === "AbortError") {
          errorMessage = "Request timed out. Please check your connection.";
        } else if (!navigator.onLine) {
          errorMessage = "You appear to be offline.";
        }
      }
      
      setOtpSendFailed(true);
      setOtpSendError(errorMessage);
      setRetryCountdown(5);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  // Retry OTP handler
  const handleRetryOTP = async () => {
    const otpSent = await sendOTP();
    if (otpSent) {
      setShowOTPModal(true);
    }
  };

  // Form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Offline check
    if (!isOnline) {
      toast({
        title: "You're offline",
        description: "Please check your internet connection and try again",
        variant: "destructive",
        duration: 6000,
      });
      return;
    }
    
    // Rate limiting check
    const now = Date.now();
    if (now - lastSubmitTime < SUBMIT_COOLDOWN_MS && lastSubmitTime > 0) {
      const remainingSeconds = Math.ceil((SUBMIT_COOLDOWN_MS - (now - lastSubmitTime)) / 1000);
      toast({
        title: "Please wait",
        description: `Try again in ${remainingSeconds} seconds`,
        variant: "destructive",
        duration: 5000,
      });
      return;
    }
    
    setHasSubmitAttempt(true);
    
    // Mark all required fields as touched
    const allTouched = {
      firstName: true,
      lastName: true,
      workEmail: true,
      mobileNumber: true,
      companyName: true,
      seniorityLevel: true,
      selectedServices: true,
      problemStatement: true,
      projectObjective: true,
      projectTimeline: true,
      consentGiven: true,
      otherRequirement: true,
      customIndustry: true,
      customGeography: true,
      driveLink: true,
    };
    setTouched(allTouched);

    if (!isFormValid) {
      // Trigger shake animation
      setFormShake(true);
      setTimeout(() => setFormShake(false), 500);
      
      // Haptic feedback on mobile
      triggerHaptic();
      
      toast({
        title: "Please fix errors",
        description: "Some fields need attention",
        variant: "destructive",
        duration: 5000,
      });
      
      // Scroll to first error
      setTimeout(scrollToFirstError, 100);
      return;
    }

    setLastSubmitTime(now);
    analytics.trackFormSubmitAttempt(true);
    
    const otpSent = await sendOTP();
    if (otpSent) {
      setShowOTPModal(true);
    }
  };

  // OTP verified handler with lead scoring
  const handleOTPVerified = () => {
    setShowOTPModal(false);
    
    // Calculate lead score
    const behavior = {
      ...getDefaultBehavior(),
      formStartTime: formStartTimeRef.current,
      previousVisits: context.previousVisits,
    };
    const leadScore = calculateLeadScore(formData, context, behavior);
    
    // Track successful submission with lead score
    analytics.trackFormSubmitSuccess(leadScore);
    
    // Log CRM payload enrichment (in production, this would be sent to CRM)
    console.log('[CRM Payload]', {
      ...formData,
      // Context data
      referrerType: context.referrerType,
      referrerName: context.referrerName,
      referrerId: context.referrerId,
      formTitleGenerated: context.formTitle,
      preselectedService: originalPreselectedService,
      userOverrodeService,
      // Attribution
      utmSource: context.utmSource,
      utmMedium: context.utmMedium,
      utmCampaign: context.utmCampaign,
      utmContent: context.utmContent,
      utmTerm: context.utmTerm,
      gclid: context.gclid,
      fbclid: context.fbclid,
      // Lead intelligence
      leadScore: leadScore.overall,
      leadGrade: leadScore.qualityGrade,
      intentSignals: leadScore.intentSignals.map(s => s.signal),
      estimatedDealValue: leadScore.estimatedDealValue,
      recommendedAction: leadScore.recommendedAction,
      routingTeam: leadScore.routingTeam,
      priorityLevel: leadScore.priorityLevel,
      // Session
      sessionId,
      landingPage: context.landingPage,
      abVariant: context.abVariant,
      abTests: abVariants,
    });
    
    // Clear draft on success
    clearDraft();
    
    // Show success modal
    setShowSuccessModal(true);
    
    // Reset form
    setFormData({
      ...INITIAL_FORM_DATA,
      countryCode: countryInfo.phoneCode,
      country: countryInfo.country,
    });
    setTouched({});
    setIsFormDirty(false);
    setHasSubmitAttempt(false);
    setLastSubmitTime(0);
    setUserOverrodeService(false);
    setShowServiceConflict(false);
  };

  // Go back from OTP modal to edit contact info
  const handleGoBackFromOTP = () => {
    setShowOTPModal(false);
    setHighlightContactFields(true);
    setTimeout(() => {
      emailRef.current?.focus();
      emailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
    setTimeout(() => setHighlightContactFields(false), 3000);
  };

  // Resend OTP handler for modal
  const handleResendOTP = useCallback(async (): Promise<boolean> => {
    return await sendOTP();
  }, [formData.workEmail, formData.mobileNumber, formData.countryCode]);

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-0">
      {/* Offline Banner */}
      {!isOnline && <OfflineBanner />}

      <form 
        ref={formRef}
        onSubmit={handleSubmit} 
        className="space-y-6"
        aria-label="Custom report request form"
        noValidate
      >
        {/* Header with progress and context */}
        <FormHeader
          completedFields={completedFields}
          lastSaved={lastSaved}
          isSaving={isSaving}
          context={context}
        />

        {/* Error Summary - shows after failed submit */}
        {hasSubmitAttempt && (
          <ErrorSummary 
            errors={errors} 
            touched={touched} 
            onFieldClick={handleErrorFieldClick}
          />
        )}

        {/* All form sections in a single card */}
        <div className={cn(
          "form-card-gradient rounded-xl border border-border card-shadow-lg",
          "p-4 md:p-6 space-y-4 md:space-y-6",
          formShake && "animate-shake"
        )}>
          <UserDetailsSection
            formData={formData}
            errors={errors}
            touched={touched}
            onInputChange={handleInputChange}
            onBlur={handleBlur}
            showError={showError}
            isFieldValid={isFieldValid}
            highlightContactFields={highlightContactFields}
            emailRef={emailRef}
            firstNameRef={firstNameRef}
            countryLoading={countryInfo.isLoading}
          />

          <div id="services-section">
            <ServiceTypeSection
              formData={formData}
              errors={errors}
              touched={touched}
              onServiceToggle={handleServiceToggle}
              onInputChange={handleInputChange}
              onBlur={handleBlur}
              showError={showError}
            />
            
            {/* Service Conflict Prompt */}
            {originalPreselectedService && (
              <ServiceConflictPrompt
                originalService={originalPreselectedService}
                currentServices={formData.selectedServices}
                referrerName={context.referrerName}
                onKeepOriginal={handleKeepOriginalService}
                onKeepCurrent={handleKeepCurrentService}
                onAddBoth={handleAddBothServices}
                isVisible={showServiceConflict}
              />
            )}
          </div>

          <ProjectDescriptionSection
            formData={formData}
            errors={errors}
            touched={touched}
            onInputChange={handleInputChange}
            onBlur={handleBlur}
            showError={showError}
            isFieldValid={isFieldValid}
          />

          <ExpectedOutcomesSection
            selectedServices={formData.selectedServices}
            selectedOutcomes={formData.expectedOutcomes}
            onOutcomeToggle={handleOutcomeToggle}
            customOutcome={formData.customOutcome}
            onCustomOutcomeChange={(value) => handleInputChange("customOutcome", value)}
          />

          <DynamicSpecsSection
            selectedServices={formData.selectedServices}
            specifications={formData.specifications}
            onSpecChange={handleSpecChange}
          />

          <TimelineBudgetSection
            formData={formData}
            errors={errors}
            touched={touched}
            onInputChange={handleInputChange}
            onBlur={handleBlur}
            showError={showError}
          />

          <AttachmentsSection
            formData={formData}
            errors={errors}
            onFilesChange={handleFilesChange}
            onDriveLinkChange={(link) => handleInputChange("driveLink", link)}
            onBlur={handleBlur}
            showError={showError}
          />

          <AdditionalNotesSection
            value={formData.additionalNotes}
            onChange={(value) => handleInputChange("additionalNotes", value)}
          />

          <div id="consent-section">
            <ConsentSection
              consentGiven={formData.consentGiven}
              onConsentChange={(checked) => handleInputChange("consentGiven", checked)}
              isSubmitting={isSubmitting}
              isFormValid={isFormValid}
              showError={showError("consentGiven")}
              errorMessage={errors.consentGiven}
            />
          </div>

          {/* OTP Send Retry Banner */}
          {otpSendFailed && (
            <div className="flex items-center justify-between gap-4 p-4 rounded-lg border border-destructive/50 bg-destructive/5">
              <div className="flex items-center gap-3 text-sm text-destructive">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <span>{otpSendError}</span>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleRetryOTP}
                disabled={retryCountdown > 0 || isSubmitting}
                className="shrink-0 gap-2"
              >
                <RefreshCw className={cn("h-4 w-4", isSubmitting && "animate-spin")} />
                {isSubmitting ? "Sending..." : retryCountdown > 0 ? `Retry in ${retryCountdown}s` : "Retry"}
              </Button>
            </div>
          )}
        </div>
      </form>

      {/* Trust Elements */}
      <TrustElements />

      {/* Success Modal */}
      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        selectedServices={formData.selectedServices}
      />

      {/* Draft Restore Modal */}
      <DraftRestoreModal
        isOpen={showDraftModal}
        lastSaved={lastSaved}
        onRestore={handleRestoreDraft}
        onDiscard={handleDiscardDraft}
      />

      {/* OTP Verification Modal */}
      <OTPVerificationModal
        isOpen={showOTPModal}
        onClose={() => setShowOTPModal(false)}
        onVerified={handleOTPVerified}
        onGoBack={handleGoBackFromOTP}
        onResendOTP={handleResendOTP}
        email={formData.workEmail}
        mobile={`${formData.countryCode} ${formData.mobileNumber}`}
        verificationId={otpVerificationId}
        expiresAt={otpExpiresAt}
        demoOtp={demoOtp}
      />
    </div>
  );
}