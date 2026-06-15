import { useState } from "react";
import { Download, Shield, User, ChevronDown } from "lucide-react";
import { COUNTRY_CODES } from "../SampleReportForm/countryData";
import OTPVerificationModal from "../SampleReportForm/OTPVerificationModal";
import { useToast } from "@/hooks/use-toast";

interface SampleReportDownloadFormProps {
  reportTitle?: string;
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  height: 44,
  padding: "0 14px",
  border: "1px solid #d9d5d1",
  borderRadius: 6,
  fontFamily: "'DM Sans', sans-serif",
  fontSize: 14,
  color: "#000000",
  backgroundColor: "#ffffff",
  outline: "none",
  boxSizing: "border-box",
  transition: "border-color 0.15s",
};

const FieldGroup = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
    <label
      style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 500,
        fontSize: 14,
        color: "#000000",
        lineHeight: "20px",
      }}
    >
      {label}
    </label>
    {children}
  </div>
);

const SampleReportDownloadForm = ({
  reportTitle = "Indian Used Two Wheeler Market Outlook To FY 2028",
}: SampleReportDownloadFormProps) => {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    fullName: "",
    workEmail: "",
    organisation: "",
    countryCode: "+1",
    mobileNumber: "",
    requirement: "",
    consent: false,
  });

  const [showOTPModal, setShowOTPModal] = useState(false);
  const [otpVerificationId, setOtpVerificationId] = useState("");
  const [otpExpiresAt, setOtpExpiresAt] = useState("");
  const [demoOtp, setDemoOtp] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const isFormValid = Boolean(
    formData.fullName.trim() &&
    formData.workEmail.trim() &&
    formData.organisation.trim() &&
    formData.mobileNumber.trim() &&
    formData.consent
  );

  const handleSendOTP = async () => {
    if (!formData.mobileNumber.trim()) return;
    setIsSubmitting(true);
    try {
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
        }
      );
      const data = await response.json();
      if (!response.ok) {
        toast({ title: "Error", description: data.error || "Could not send OTP", variant: "destructive" });
        return;
      }
      setOtpVerificationId(data.verificationId);
      setOtpExpiresAt(data.expiresAt);
      setDemoOtp(data.demoOtp || "");
      setOtpSent(true);
      toast({ title: "OTP Sent", description: "Check your mobile for the verification code" });
    } catch {
      toast({ title: "Error", description: "Connection failed", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    setIsSubmitting(true);
    try {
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
        }
      );
      const data = await response.json();
      if (!response.ok) {
        toast({ title: "Error", description: data.error || "Something went wrong", variant: "destructive" });
        return;
      }
      setOtpVerificationId(data.verificationId);
      setOtpExpiresAt(data.expiresAt);
      setDemoOtp(data.demoOtp || "");
      setShowOTPModal(true);
    } catch {
      toast({ title: "Error", description: "Connection failed", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOTPVerified = () => {
    setShowOTPModal(false);
    toast({ title: "Success!", description: "Your download will start shortly" });
    const link = document.createElement("a");
    link.href = "/sample-reports/sample-report.pdf";
    link.download = "Ken-Research-Sample-Report.pdf";
    link.click();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#fefcfc",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* ── Header ─────────────────────────────────────────── */}
      <header
        style={{
          width: "100%",
          height: 50,
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #d9d5d1",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 16px",
          flexShrink: 0,
        }}
      >
        <img
          src="https://www.kenresearch.com/assets/ken_research_logo.png"
          alt="Ken Research"
          style={{ height: 24, width: "auto", objectFit: "contain" }}
          onError={(e) => {
            const img = e.currentTarget as HTMLImageElement;
            img.style.display = "none";
            const fallback = img.nextSibling as HTMLElement | null;
            if (fallback) fallback.style.display = "flex";
          }}
        />
        <div
          style={{
            display: "none",
            alignItems: "center",
            gap: 8,
          }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <rect width="22" height="22" rx="3" fill="#b01f24" />
            <text x="5" y="16" fontFamily="DM Sans" fontSize="12" fontWeight="700" fill="white">K</text>
          </svg>
          <span style={{ fontWeight: 700, fontSize: 13, letterSpacing: "0.08em", color: "#000" }}>
            KEN RESEARCH
          </span>
        </div>
      </header>

      {/* ── Main content ───────────────────────────────────── */}
      <main
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 16px",
        }}
      >
        <div
          style={{
            width: 565,
            maxWidth: "100%",
            backgroundColor: "#ffffff",
            border: "1px solid #d9d5d1",
            borderRadius: 12,
            padding: "28px 25px 16px 25px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            boxShadow:
              "inset 0 1px 2px rgba(0,0,0,0.06), 0 1px 33px rgba(0,0,0,0.10)",
          }}
        >
          {/* ── Card Header ────────────────────────────────── */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              paddingBottom: 20,
              borderBottom: "1px solid rgba(0,0,0,0.08)",
            }}
          >
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
                fontSize: 12.8,
                textTransform: "uppercase",
                letterSpacing: "0.6px",
                color: "#d41840",
                lineHeight: "18px",
              }}
            >
              SAMPLE REPORT DOWNLOAD
            </span>

            <h1
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
                fontSize: "1.75rem",
                lineHeight: 1.25,
                color: "#000000",
                margin: 0,
              }}
            >
              {reportTitle}
            </h1>

            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 400,
                fontSize: 14,
                color: "rgba(0,0,0,0.5)",
                margin: 0,
                lineHeight: 1.5,
              }}
            >
              Submit your details to instantly access the sample report.
            </p>
          </div>

          {/* ── Form ───────────────────────────────────────── */}
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
          >
            {/* Full Name */}
            <FieldGroup label="Full Name">
              <div style={{ position: "relative" }}>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => setFormData((p) => ({ ...p, fullName: e.target.value }))}
                  style={inputStyle}
                />
                <User
                  size={16}
                  style={{
                    position: "absolute",
                    right: 14,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "rgba(0,0,0,0.35)",
                    pointerEvents: "none",
                  }}
                />
              </div>
            </FieldGroup>

            {/* Work Email */}
            <FieldGroup label="Work Email">
              <input
                type="email"
                placeholder="email@company.com"
                value={formData.workEmail}
                onChange={(e) => setFormData((p) => ({ ...p, workEmail: e.target.value }))}
                style={inputStyle}
              />
            </FieldGroup>

            {/* Organisation */}
            <FieldGroup label="Organisation">
              <input
                type="text"
                placeholder="Enter your company name"
                value={formData.organisation}
                onChange={(e) => setFormData((p) => ({ ...p, organisation: e.target.value }))}
                style={inputStyle}
              />
            </FieldGroup>

            {/* Mobile Number */}
            <FieldGroup label="Mobile Number">
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                {/* Country selector */}
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <select
                    value={formData.countryCode}
                    onChange={(e) => setFormData((p) => ({ ...p, countryCode: e.target.value }))}
                    style={{
                      ...inputStyle,
                      width: 92,
                      paddingLeft: 10,
                      paddingRight: 26,
                      appearance: "none",
                      WebkitAppearance: "none",
                      cursor: "pointer",
                    }}
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={`${c.code}-${c.iso}`} value={c.code}>
                        {c.flag} {c.code}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={12}
                    style={{
                      position: "absolute",
                      right: 8,
                      top: "50%",
                      transform: "translateY(-50%)",
                      pointerEvents: "none",
                      color: "rgba(0,0,0,0.4)",
                    }}
                  />
                </div>

                {/* Phone input */}
                <input
                  type="tel"
                  placeholder="Enter mobile number"
                  value={formData.mobileNumber}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, mobileNumber: e.target.value.replace(/\D/g, "") }))
                  }
                  style={{ ...inputStyle, flex: 1 }}
                />

                {/* Send OTP */}
                <button
                  type="button"
                  onClick={handleSendOTP}
                  disabled={isSubmitting || !formData.mobileNumber.trim()}
                  style={{
                    height: 44,
                    padding: "0 14px",
                    border: "1.5px solid #b01f24",
                    borderRadius: 5,
                    backgroundColor: "#ffffff",
                    color: "#b01f24",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: formData.mobileNumber.trim() ? "pointer" : "not-allowed",
                    opacity: formData.mobileNumber.trim() ? 1 : 0.5,
                    whiteSpace: "nowrap",
                    transition: "background-color 0.2s, color 0.2s",
                    flexShrink: 0,
                  }}
                  onMouseEnter={(e) => {
                    if (!formData.mobileNumber.trim()) return;
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#b01f24";
                    (e.currentTarget as HTMLButtonElement).style.color = "#ffffff";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#ffffff";
                    (e.currentTarget as HTMLButtonElement).style.color = "#b01f24";
                  }}
                >
                  {otpSent ? "Resend OTP" : "Send OTP"}
                </button>
              </div>
            </FieldGroup>

            {/* Requirement textarea */}
            <FieldGroup label="What is your requirement?">
              <textarea
                placeholder="Tell us about your business needs"
                value={formData.requirement}
                onChange={(e) => setFormData((p) => ({ ...p, requirement: e.target.value }))}
                style={{
                  ...inputStyle,
                  height: 96,
                  resize: "vertical",
                  paddingTop: 12,
                  paddingBottom: 12,
                }}
              />
            </FieldGroup>

            {/* Consent */}
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <input
                type="checkbox"
                id="consent"
                checked={formData.consent}
                onChange={(e) => setFormData((p) => ({ ...p, consent: e.target.checked }))}
                style={{
                  width: 16,
                  height: 16,
                  marginTop: 2,
                  flexShrink: 0,
                  accentColor: "#b01f24",
                  cursor: "pointer",
                }}
              />
              <label
                htmlFor="consent"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13,
                  color: "rgba(0,0,0,0.6)",
                  lineHeight: 1.6,
                  cursor: "pointer",
                }}
              >
                I agree to be contacted by Ken Research and accept the{" "}
                <a
                  href="#"
                  style={{ color: "#b01f24", textDecoration: "none", fontWeight: 500 }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.textDecoration = "underline")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.textDecoration = "none")}
                >
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a
                  href="#"
                  style={{ color: "#b01f24", textDecoration: "none", fontWeight: 500 }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.textDecoration = "underline")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.textDecoration = "none")}
                >
                  Terms.
                </a>
              </label>
            </div>

            {/* ── CTA ────────────────────────────────────────── */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 2 }}>
              <button
                type="submit"
                disabled={!isFormValid || isSubmitting}
                style={{
                  width: "100%",
                  height: 44,
                  borderRadius: 5,
                  border: "none",
                  backgroundColor: isFormValid ? "#b01f24" : "#e0e0e0",
                  color: isFormValid ? "#ffffff" : "#9e9e9e",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: isFormValid ? "pointer" : "not-allowed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  transition: "background-color 0.2s, box-shadow 0.2s",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  if (!isFormValid) return;
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#8f181d";
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 16px rgba(176,31,36,0.3)";
                }}
                onMouseLeave={(e) => {
                  if (!isFormValid) return;
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#b01f24";
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
                }}
              >
                {isFormValid && (
                  <span
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)",
                      backgroundSize: "200% 100%",
                      animation: "shimmer 2s infinite",
                    }}
                  />
                )}
                <Download size={15} />
                Download Sample Report
              </button>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                }}
              >
                <Shield size={13} style={{ color: "rgba(0,0,0,0.35)" }} />
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 12,
                    color: "rgba(0,0,0,0.4)",
                  }}
                >
                  Your data is secure and never shared.
                </span>
              </div>
            </div>
          </form>
        </div>
      </main>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer
        style={{
          width: "100%",
          backgroundColor: "#ffffff",
          borderTop: "1px solid #d9d5d1",
          padding: "16px 36px 10px 36px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 14,
            color: "rgb(138,127,120)",
            lineHeight: "21px",
          }}
        >
          © 2026 Ken Research. All rights reserved.
        </span>
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 14,
            color: "rgb(138,127,120)",
            lineHeight: "21px",
          }}
        >
          Global Strategy Consulting Firm
        </span>
      </footer>

      <style>{`
        @keyframes shimmer {
          0%   { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        input:focus, textarea:focus, select:focus {
          border-color: #b01f24 !important;
          box-shadow: 0 0 0 2px rgba(176,31,36,0.12);
        }
      `}</style>

      <OTPVerificationModal
        isOpen={showOTPModal}
        onClose={() => setShowOTPModal(false)}
        onVerified={handleOTPVerified}
        onGoBack={() => setShowOTPModal(false)}
        email={formData.workEmail}
        mobile={`${formData.countryCode} ${formData.mobileNumber}`}
        verificationId={otpVerificationId}
        expiresAt={otpExpiresAt}
        demoOtp={demoOtp}
      />
    </div>
  );
};

export default SampleReportDownloadForm;
