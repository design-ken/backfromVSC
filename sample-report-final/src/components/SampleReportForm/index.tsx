import { useState, useMemo, useEffect, useRef } from "react";
import { Lock, Info, ChevronRight, RotateCcw, AlertTriangle, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ReportHeader from "./ReportHeader";
import FormProgress from "./FormProgress";
import OTPVerificationModal from "./OTPVerificationModal";
import FloatingInput from "./FloatingInput";
import FloatingTextarea from "./FloatingTextarea";
import FloatingSelect from "./FloatingSelect";
import CountryCodePicker from "./CountryCodePicker";
import { COUNTRY_CODES, CountryCode } from "./countryData";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

const SENIORITY_LEVELS = [
  "C-Level / Executive",
  "Vice President",
  "Director",
  "Senior Manager",
  "Manager",
  "Senior Associate",
  "Associate",
  "Entry Level",
  "Intern / Student",
];

// Ken Research Industries (matching website navigation)
const INDUSTRIES = [
  "Agriculture and Animal Care",
  "Automotive, Transportation and Warehousing",
  "Banking, Financial Services and Insurance",
  "Consumer Products and Retail",
  "Defense and Security",
  "Education and Recruitment",
  "Energy and Utilities",
  "Food, Beverage and Tobacco",
  "Healthcare",
  "Manufacturing and Construction",
  "Media and Entertainment",
  "Metal, Mining and Chemicals",
  "Public Sector and Administration",
  "Technology and Telecom",
  "Other",
];

// Country codes are now imported from countryData.ts

const BUDGET_RANGES = [
  "Less than $5,000",
  "$5,000 - $10,000",
  "$10,000 - $25,000",
  "$25,000 - $50,000",
  "$50,000 - $100,000",
  "More than $100,000",
  "Not sure / Need guidance",
];

const PROJECT_TIMELINES = [
  "Immediate (Within 1 week)",
  "Short-term (1-4 weeks)",
  "Medium-term (1-3 months)",
  "Long-term (3-6 months)",
  "Planning phase (6+ months)",
  "Ongoing / Recurring need",
];

// Blocked email domains (free/personal emails)
const BLOCKED_EMAIL_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "aol.com",
  "icloud.com",
  "mail.com",
  "protonmail.com",
  "yandex.com",
  "zoho.com",
  "live.com",
  "msn.com",
  "me.com",
  "qq.com",
  "163.com",
  "126.com",
  "sina.com",
  "rediffmail.com",
];

// Suspicious patterns for spam detection
const SPAM_PATTERNS = [
  /test@/i,
  /demo@/i,
  /example@/i,
  /fake@/i,
  /asdf/i,
  /qwerty/i,
  /1234/,
  /admin@/i,
  /no-?reply/i,
];

interface FormData {
  firstName: string;
  lastName: string;
  designation: string;
  roleType: string;
  email: string;
  companyName: string;
  countryCode: string;
  mobileNumber: string;
  requirements: string;
  industry: string;
  customIndustry: string;
  budgetRange: string;
  projectTimeline: string;
  consent: boolean;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  designation?: string;
  roleType?: string;
  email?: string;
  companyName?: string;
  mobileNumber?: string;
  requirements?: string;
  consent?: string;
}

interface SampleReportFormProps {
  reportTitle?: string;
}

const SampleReportForm = ({ 
  reportTitle = "Bahrain Pea Flakes Market Size, Share, Growth Drivers, Trends, Opportunities & Forecast 2025-2030" 
}: SampleReportFormProps) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isCompanyManuallyEdited, setIsCompanyManuallyEdited] = useState(false);
  const [highlightContactFields, setHighlightContactFields] = useState(false);
  const firstNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    designation: "",
    roleType: "",
    email: "",
    companyName: "",
    countryCode: "+91",
    mobileNumber: "",
    requirements: "",
    industry: "",
    customIndustry: "",
    budgetRange: "",
    projectTimeline: "",
    consent: false,
  });

  // Auto-focus first field on mount
  useEffect(() => {
    setTimeout(() => firstNameRef.current?.focus(), 300);
  }, []);

  // Auto-detect company name from email domain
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

  const handleEmailChange = (email: string) => {
    handleInputChange("email", email);
    const detectedCompany = extractCompanyFromEmail(email);
    if (detectedCompany && !isCompanyManuallyEdited) {
      setFormData(prev => ({ ...prev, companyName: detectedCompany }));
    }
  };

  const handleCompanyNameChange = (value: string) => {
    setIsCompanyManuallyEdited(true);
    handleInputChange("companyName", value);
  };

  // OTP verification state
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [otpVerificationId, setOtpVerificationId] = useState("");
  const [otpExpiresAt, setOtpExpiresAt] = useState("");
  const [demoOtp, setDemoOtp] = useState("");

  // Validation functions (defined before completedFields useMemo)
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

  // Completed fields for progress tracking
  const completedFields = useMemo(() => {
    const fields = new Set<string>();
    if (formData.firstName.trim()) fields.add("firstName");
    if (formData.lastName.trim()) fields.add("lastName");
    if (formData.email.trim() && !validateEmail(formData.email)) fields.add("email");
    if (formData.companyName.trim()) fields.add("companyName");
    if (formData.mobileNumber.trim() && !validatePhone(formData.mobileNumber, formData.countryCode)) fields.add("mobileNumber");
    if (formData.designation.trim()) fields.add("designation");
    if (formData.roleType) fields.add("roleType");
    if (formData.requirements.trim() && formData.requirements.trim().length >= 10) fields.add("requirements");
    return fields;
  }, [formData]);

  const filledFields = completedFields.size;

  const validateName = (name: string, field: string): string | undefined => {
    if (!name.trim()) return `${field} is required`;
    if (name.trim().length < 2) return "Min 2 characters";
    if (name.trim().length > 50) return "Max 50 characters";
    if (!/^[a-zA-Z\s'-]+$/.test(name.trim())) return "Invalid characters";
    if (/(.)\1{3,}/.test(name)) return "Invalid input";
    return undefined;
  };

  const validateCompanyName = (company: string): string | undefined => {
    if (!company.trim()) return undefined;
    if (company.trim().length < 2) return "Min 2 characters";
    if (company.trim().length > 100) return "Max 100 characters";
    if (SPAM_PATTERNS.some(pattern => pattern.test(company))) return "Invalid company";
    return undefined;
  };

  const validateRequirements = (requirements: string): string | undefined => {
    if (!requirements.trim()) return "Requirements needed";
    if (requirements.trim().length < 10) return "Min 10 characters";
    if (requirements.trim().length > 2000) return "Max 2000 characters";
    return undefined;
  };

  // Real-time validation
  const errors: FormErrors = useMemo(() => ({
    firstName: validateName(formData.firstName, "First name"),
    lastName: validateName(formData.lastName, "Last name"),
    designation: !formData.designation.trim() 
      ? "Designation required" 
      : formData.designation.trim().length < 2 
        ? "Min 2 characters" 
        : formData.designation.trim().length > 100
          ? "Max 100 characters"
          : undefined,
    roleType: !formData.roleType ? "Select seniority" : undefined,
    email: validateEmail(formData.email),
    companyName: validateCompanyName(formData.companyName),
    mobileNumber: validatePhone(formData.mobileNumber, formData.countryCode),
    requirements: validateRequirements(formData.requirements),
    consent: !formData.consent ? "Consent required" : undefined,
  }), [formData]);

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const showError = (field: keyof FormErrors) => touched[field] && errors[field];
  const isFieldValid = (field: keyof FormErrors) => touched[field] && !errors[field];

  const sendOTP = async () => {
    setIsSubmitting(true);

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
            email: formData.email.trim().toLowerCase(),
            mobile: formData.mobileNumber.trim(),
            countryCode: formData.countryCode,
          }),
          signal: controller.signal,
        }
      );

      clearTimeout(timeoutId);
      const data = await response.json();

      if (!response.ok) {
        let errorType = "unknown";
        if (response.status === 429) errorType = "rate_limit";
        else if (response.status === 409) errorType = "duplicate";
        else if (response.status >= 500) errorType = "server";
        else if (response.status === 400) errorType = "validation";

        toast({ 
          title: "Error", 
          description: data.error || "Something went wrong", 
          variant: "destructive" 
        });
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
      toast({
        title: "Error",
        description: err instanceof Error && err.name === "AbortError" 
          ? "Request timeout" 
          : "Connection failed",
        variant: "destructive",
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setTouched({
      firstName: true,
      lastName: true,
      designation: true,
      roleType: true,
      email: true,
      mobileNumber: true,
      requirements: true,
      consent: true,
    });

    const hasErrors = Object.values(errors).some((error) => error !== undefined);
    
    if (hasErrors) {
      toast({
        title: "Please fix errors",
        description: "Some fields need attention",
        variant: "destructive",
      });
      return;
    }

    const otpSent = await sendOTP();
    if (otpSent) {
      setShowOTPModal(true);
    }
  };

  const handleOTPVerified = () => {
    setShowOTPModal(false);
    
    toast({
      title: "Success!",
      description: "Your download will start shortly",
    });

    const downloadLink = document.createElement("a");
    downloadLink.href = "/sample-reports/sample-report.pdf";
    downloadLink.download = "Ken-Research-Sample-Report.pdf";
    downloadLink.click();
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8">
      <div className="bg-card rounded-2xl shadow-2xl overflow-hidden animate-scale-in border border-border/50">
        <ReportHeader reportTitle={reportTitle} />
        <FormProgress 
          filledFields={filledFields} 
          totalFields={8} 
          completedFields={completedFields}
        />

        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
          {/* Name Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FloatingInput
              ref={firstNameRef}
              label="First Name"
              required
              value={formData.firstName}
              onChange={(e) => handleInputChange("firstName", e.target.value)}
              onBlur={() => handleBlur("firstName")}
              error={errors.firstName}
              isValid={!errors.firstName && !!formData.firstName.trim()}
              touched={touched.firstName}
            />
            <FloatingInput
              label="Last Name"
              required
              value={formData.lastName}
              onChange={(e) => handleInputChange("lastName", e.target.value)}
              onBlur={() => handleBlur("lastName")}
              error={errors.lastName}
              isValid={!errors.lastName && !!formData.lastName.trim()}
              touched={touched.lastName}
            />
          </div>

          {/* Email */}
          <div className={cn(
            "transition-all duration-500 rounded-lg",
            highlightContactFields && "ring-2 ring-primary ring-offset-2 ring-offset-background"
          )}>
            <FloatingInput
              ref={emailRef}
              label="Official Email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => handleEmailChange(e.target.value)}
              onBlur={() => handleBlur("email")}
              error={errors.email}
              isValid={!errors.email && !!formData.email.trim()}
              touched={touched.email}
            />
          </div>

          {/* Company Name - Auto-detected */}
          <div className="relative">
            <FloatingInput
              label="Company / Organization"
              value={formData.companyName}
              onChange={(e) => handleCompanyNameChange(e.target.value)}
              error={errors.companyName}
              isValid={!errors.companyName && !!formData.companyName.trim()}
              touched={touched.companyName}
            />
            {isCompanyManuallyEdited && formData.email.includes("@") && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      const detectedCompany = extractCompanyFromEmail(formData.email);
                      if (detectedCompany) {
                        setFormData(prev => ({ ...prev, companyName: detectedCompany }));
                        setIsCompanyManuallyEdited(false);
                      }
                    }}
                    className="absolute right-12 top-4 h-6 w-6 text-muted-foreground hover:text-foreground"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Re-detect from email</TooltipContent>
              </Tooltip>
            )}
            {!isCompanyManuallyEdited && formData.companyName && (
              <span className="absolute right-12 top-4 text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
                Auto-detected
              </span>
            )}
          </div>

          {/* Mobile Number with Country Code */}
          <div className={cn(
            "space-y-2 transition-all duration-500 rounded-lg p-2 -m-2",
            highlightContactFields && "ring-2 ring-primary ring-offset-2 ring-offset-background"
          )}>
            <Label className="text-sm font-medium flex items-center gap-1">
              <Phone className="w-4 h-4" />
              Mobile Number<span className="text-destructive">*</span>
            </Label>
            <div className="flex gap-2">
              <CountryCodePicker
                value={formData.countryCode}
                onValueChange={(value: string, country: CountryCode) => handleInputChange("countryCode", value)}
              />
              <div className="flex-1">
                <FloatingInput
                  label="Mobile Number"
                  type="tel"
                  required
                  value={formData.mobileNumber}
                  onChange={(e) => handleInputChange("mobileNumber", e.target.value.replace(/\D/g, ""))}
                  onBlur={() => handleBlur("mobileNumber")}
                  error={errors.mobileNumber}
                  isValid={!errors.mobileNumber && !!formData.mobileNumber.trim()}
                  touched={touched.mobileNumber}
                />
              </div>
            </div>
          </div>

          {/* Designation & Role Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FloatingInput
              label="Designation"
              required
              value={formData.designation}
              onChange={(e) => handleInputChange("designation", e.target.value)}
              onBlur={() => handleBlur("designation")}
              error={errors.designation}
              isValid={!errors.designation && !!formData.designation.trim()}
              touched={touched.designation}
            />
            <FloatingSelect
              label="Seniority Level"
              required
              value={formData.roleType}
              onValueChange={(value) => {
                handleInputChange("roleType", value);
                handleBlur("roleType");
              }}
              options={SENIORITY_LEVELS.map(level => ({ value: level, label: level }))}
              error={errors.roleType}
              isValid={!errors.roleType && !!formData.roleType}
              touched={touched.roleType}
            />
          </div>

          {/* Requirements */}
          <FloatingTextarea
            label="Tell us about your requirements"
            required
            value={formData.requirements}
            onChange={(e) => handleInputChange("requirements", e.target.value)}
            onBlur={() => handleBlur("requirements")}
            error={errors.requirements}
            isValid={!errors.requirements && formData.requirements.trim().length >= 10}
            touched={touched.requirements}
            charCount={formData.requirements.length}
            maxChars={2000}
          />

          {/* Additional Details - Collapsible */}
          <Collapsible className="group rounded-xl border-2 border-border/30 overflow-hidden transition-all hover:border-border/50">
            <CollapsibleTrigger className="flex items-center justify-between w-full p-4 bg-secondary/20 hover:bg-secondary/40 transition-colors">
              <span className="font-medium text-foreground text-sm">Additional Details (Optional)</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-90" />
            </CollapsibleTrigger>
            <CollapsibleContent className="p-4 pt-2 space-y-4 animate-fade-in">
              <FloatingSelect
                label="Industry"
                value={formData.industry}
                onValueChange={(value) => {
                  handleInputChange("industry", value);
                  if (value !== "Other") handleInputChange("customIndustry", "");
                }}
                options={INDUSTRIES.map(industry => ({ value: industry, label: industry }))}
              />
              {formData.industry === "Other" && (
                <FloatingInput
                  label="Specify your industry"
                  value={formData.customIndustry}
                  onChange={(e) => handleInputChange("customIndustry", e.target.value)}
                  className="animate-fade-in"
                />
              )}

              <FloatingSelect
                label="Budget Range"
                value={formData.budgetRange}
                onValueChange={(value) => handleInputChange("budgetRange", value)}
                options={BUDGET_RANGES.map(range => ({ value: range, label: range }))}
              />
              {formData.budgetRange === "Less than $5,000" && (
                <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg animate-fade-in">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <p className="text-sm text-amber-800">
                    We typically work with budgets of $5,000+
                  </p>
                </div>
              )}

              <FloatingSelect
                label="Project Timeline"
                value={formData.projectTimeline}
                onValueChange={(value) => handleInputChange("projectTimeline", value)}
                options={PROJECT_TIMELINES.map(timeline => ({ value: timeline, label: timeline }))}
              />
            </CollapsibleContent>
          </Collapsible>

          {/* Consent */}
          <div className={cn(
            "flex items-start gap-3 p-4 rounded-xl transition-all duration-200",
            showError("consent") 
              ? "bg-destructive/10 border-2 border-destructive/50" 
              : "bg-secondary/20 border-2 border-transparent hover:border-border/30"
          )}>
            <Checkbox
              id="consent"
              checked={formData.consent}
              onCheckedChange={(checked) => {
                handleInputChange("consent", checked as boolean);
                handleBlur("consent");
              }}
              className="mt-0.5"
            />
            <div className="flex-1">
              <Label htmlFor="consent" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                I agree to be contacted by Ken Research and accept the{" "}
                <a href="#" className="text-primary hover:underline font-medium">Privacy Policy</a> and{" "}
                <a href="#" className="text-primary hover:underline font-medium">Terms</a>
              </Label>
              {showError("consent") && (
                <p className="text-sm text-destructive mt-1 animate-fade-in">{errors.consent}</p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className={cn(
              "w-full text-base font-semibold py-6 rounded-xl transition-all duration-300",
              "bg-gradient-to-r from-ken-purple to-ken-purple-dark hover:shadow-lg hover:shadow-ken-purple/25",
              "hover:scale-[1.02] active:scale-[0.98]"
            )}
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Processing...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Submit & Download Report
              </span>
            )}
          </Button>

          {/* Security Note */}
          <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-2">
            <Lock className="w-3 h-3" />
            Your data is secure and never shared
          </p>
        </form>
      </div>

      {/* OTP Verification Modal */}
      <OTPVerificationModal
        isOpen={showOTPModal}
        onClose={() => setShowOTPModal(false)}
        onVerified={handleOTPVerified}
        onGoBack={() => {
          setShowOTPModal(false);
          setHighlightContactFields(true);
          setTimeout(() => {
            emailRef.current?.focus();
            emailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 100);
          setTimeout(() => setHighlightContactFields(false), 3000);
        }}
        email={formData.email}
        mobile={`${formData.countryCode} ${formData.mobileNumber}`}
        verificationId={otpVerificationId}
        expiresAt={otpExpiresAt}
        demoOtp={demoOtp}
      />
    </div>
  );
};

export default SampleReportForm;
