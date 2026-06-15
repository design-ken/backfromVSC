import { useState, useEffect, useCallback } from "react";
import { Mail, Smartphone, RefreshCw, CheckCircle2, ArrowLeft, AlertCircle, WifiOff } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { cn } from "@/lib/utils";

interface OTPVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerified: () => void;
  onGoBack: () => void;
  onResendOTP?: () => Promise<boolean>;
  email: string;
  mobile: string;
  verificationId: string;
  expiresAt: string;
  demoOtp?: string;
}

const OTPVerificationModal = ({
  isOpen,
  onClose,
  onVerified,
  onGoBack,
  onResendOTP,
  email,
  mobile,
  verificationId,
  expiresAt,
  demoOtp,
}: OTPVerificationModalProps) => {
  const [otpValue, setOtpValue] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [remainingTime, setRemainingTime] = useState(600); // 10 minutes
  const [isResending, setIsResending] = useState(false);
  const [verified, setVerified] = useState(false);
  const [retryCountdown, setRetryCountdown] = useState(0);
  const [showRetry, setShowRetry] = useState(false);
  const isOnline = useOnlineStatus();

  // Countdown timer
  useEffect(() => {
    if (!isOpen || verified) return;

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const expiry = new Date(expiresAt).getTime();
      const diff = Math.max(0, Math.floor((expiry - now) / 1000));
      setRemainingTime(diff);

      if (diff === 0) {
        setError("OTP has expired. Please request a new one.");
        setShowRetry(true);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, expiresAt, verified]);

  // Retry countdown
  useEffect(() => {
    if (retryCountdown <= 0) return;
    
    const timer = setTimeout(() => {
      setRetryCountdown(retryCountdown - 1);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [retryCountdown]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleVerify = async () => {
    if (!isOnline) {
      setError("You're offline. Please check your connection.");
      return;
    }

    if (otpValue.length !== 6) {
      setError("Please enter all 6 digits");
      return;
    }

    setIsVerifying(true);
    setError(null);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000);

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/verify-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({
            verificationId,
            otpCode: otpValue,
            channel: "combined",
          }),
          signal: controller.signal,
        }
      );

      clearTimeout(timeoutId);
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Verification failed");
        if (data.remainingAttempts !== undefined) {
          setError(`${data.error}. ${data.remainingAttempts} attempts remaining.`);
        }
        setOtpValue("");
        setShowRetry(true);
        setRetryCountdown(5);
        return;
      }

      setVerified(true);
      setTimeout(() => {
        onVerified();
      }, 1500);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        setError("Taking longer than expected. Please check your connection and try again.");
      } else if (!navigator.onLine) {
        setError("You appear to be offline. Please check your connection.");
      } else {
        setError("Unable to connect. Please check your network and try again.");
      }
      setShowRetry(true);
      setRetryCountdown(5);
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResendOTP = async () => {
    if (!isOnline) {
      setError("You're offline. Please check your connection.");
      return;
    }

    setIsResending(true);
    setError(null);
    
    try {
      if (onResendOTP) {
        const success = await onResendOTP();
        if (success) {
          setError("New OTP sent to your email and mobile.");
          setShowRetry(false);
        }
      } else {
        // Fallback demo behavior
        setTimeout(() => {
          setError("New OTP sent to your email and mobile.");
          setShowRetry(false);
        }, 1500);
      }
    } catch (err) {
      setError("Failed to resend OTP. Please try again.");
    } finally {
      setIsResending(false);
    }
  };

  const handleRetry = useCallback(() => {
    setError(null);
    setShowRetry(false);
    setOtpValue("");
    handleVerify();
  }, []);

  const maskEmail = (email: string) => {
    const [local, domain] = email.split("@");
    const masked = local.substring(0, 2) + "***" + local.substring(local.length - 1);
    return `${masked}@${domain}`;
  };

  const maskMobile = (mobile: string) => {
    if (mobile.length < 4) return mobile;
    return mobile.substring(0, 4) + "****" + mobile.substring(mobile.length - 2);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">
            {verified ? "Verified!" : "Verify Your Identity"}
          </DialogTitle>
          <DialogDescription className="text-center">
            {verified
              ? "Your identity has been verified successfully."
              : "We've sent a 6-digit OTP to both your email and mobile. Enter the code from either to verify."}
          </DialogDescription>
        </DialogHeader>

        {/* Offline Banner */}
        {!isOnline && (
          <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-800">
            <WifiOff className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">You're offline. Please check your connection.</span>
          </div>
        )}

        {verified ? (
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center animate-scale-in">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <p className="text-muted-foreground">Redirecting to download...</p>
          </div>
        ) : (
          <div className="space-y-6 py-4">
            {/* Contact info display */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
                <Mail className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{maskEmail(email)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
                <Smartphone className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Mobile</p>
                  <p className="font-medium">{maskMobile(mobile)}</p>
                </div>
              </div>
            </div>

            {/* Demo OTP display - remove in production */}
            {demoOtp && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm text-amber-800">
                  <strong>Demo Mode:</strong> Your OTP is <span className="font-mono font-bold">{demoOtp}</span>
                </p>
              </div>
            )}

            {/* OTP Input */}
            <div className="flex flex-col items-center gap-4">
              <InputOTP
                maxLength={6}
                value={otpValue}
                onChange={(value) => {
                  setOtpValue(value);
                  setError(null);
                  setShowRetry(false);
                }}
                disabled={!isOnline}
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>

              {/* Timer with visual indicator */}
              <div className="flex items-center gap-2">
                <div className="w-32 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full rounded-full transition-all duration-1000",
                      remainingTime > 120 ? "bg-emerald-500" : remainingTime > 60 ? "bg-amber-500" : "bg-destructive"
                    )}
                    style={{ width: `${(remainingTime / 600) * 100}%` }}
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className={remainingTime < 60 ? "text-destructive font-medium" : ""}>
                    {formatTime(remainingTime)}
                  </span>
                </p>
              </div>
            </div>

            {/* Error message with retry */}
            {error && (
              <div className={cn(
                "flex items-center gap-2 p-3 rounded-lg text-sm",
                error.includes("sent") 
                  ? "bg-emerald-50 border border-emerald-200 text-emerald-700"
                  : "bg-destructive/10 border border-destructive/20 text-destructive"
              )}>
                {error.includes("sent") ? (
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                )}
                <span className="flex-1">{error}</span>
                {showRetry && !error.includes("sent") && retryCountdown === 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleRetry}
                    className="h-7 px-2 text-xs"
                  >
                    Retry
                  </Button>
                )}
                {showRetry && retryCountdown > 0 && (
                  <span className="text-xs opacity-70">Retry in {retryCountdown}s</span>
                )}
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col gap-3">
              <Button
                onClick={handleVerify}
                disabled={otpValue.length !== 6 || isVerifying || remainingTime === 0 || !isOnline}
                className="w-full"
              >
                {isVerifying ? (
                  <span className="flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Verifying...
                  </span>
                ) : (
                  "Verify OTP"
                )}
              </Button>

              <Button
                variant="ghost"
                onClick={handleResendOTP}
                disabled={isResending || remainingTime > 540 || !isOnline}
                className="w-full flex items-center gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${isResending ? "animate-spin" : ""}`} />
                {isResending ? "Sending..." : remainingTime > 540 ? `Resend in ${formatTime(remainingTime - 540)}` : "Resend OTP"}
              </Button>
            </div>

            <div className="pt-2 border-t">
              <button
                type="button"
                onClick={onGoBack}
                className="w-full flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Edit email or mobile number
              </button>
            </div>

            <p className="text-xs text-center text-muted-foreground">
              Same OTP code works for both email and mobile verification
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default OTPVerificationModal;