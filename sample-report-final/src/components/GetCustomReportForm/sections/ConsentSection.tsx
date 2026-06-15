import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Loader2, Send, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

interface ConsentSectionProps {
  consentGiven: boolean;
  onConsentChange: (checked: boolean) => void;
  isSubmitting: boolean;
  isFormValid: boolean;
  showError: boolean;
  errorMessage?: string;
}

export const ConsentSection = React.memo(function ConsentSection({
  consentGiven,
  onConsentChange,
  isSubmitting,
  isFormValid,
  showError,
  errorMessage,
}: ConsentSectionProps) {
  return (
    <section id="consent-section" className="space-y-3">
      {/* Consent checkbox - matching Sample Report form */}
      <div className={cn(
        "flex items-start gap-3 p-4 rounded-xl transition-all duration-200",
        showError && !consentGiven
          ? "bg-destructive/10 border-2 border-destructive/50" 
          : "bg-secondary/20 border-2 border-transparent hover:border-border/30"
      )}>
        <Checkbox
          id="consent"
          checked={consentGiven}
          onCheckedChange={(checked) => onConsentChange(!!checked)}
          className="mt-0.5"
        />
        <div className="flex-1">
          <Label htmlFor="consent" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
            I agree to register with Ken Research, be contacted about this request, and accept the{" "}
            <a href="#" className="text-primary hover:underline font-medium">Privacy Policy</a> &{" "}
            <a href="#" className="text-primary hover:underline font-medium">Terms</a>.
          </Label>
          {showError && errorMessage && (
            <p className="text-sm text-destructive mt-1 animate-fade-in">{errorMessage}</p>
          )}
        </div>
      </div>

      {/* Submit button */}
      <Button
        type="submit"
        disabled={isSubmitting || !isFormValid}
        className={cn(
          "w-full h-12 text-base font-semibold rounded-xl transition-all duration-300",
          "bg-gradient-to-r from-ken-purple to-ken-purple-dark",
          "hover:shadow-lg hover:shadow-ken-purple/25 hover:scale-[1.01]",
          "active:scale-[0.99]",
          "disabled:from-muted disabled:to-muted disabled:text-muted-foreground disabled:cursor-not-allowed disabled:shadow-none disabled:opacity-60",
          "whitespace-nowrap"
        )}
      >
        {isSubmitting ? (
          <span className="inline-flex items-center justify-center gap-2 w-full">
            <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
            <span>Verifying...</span>
          </span>
        ) : (
          <span className="inline-flex items-center justify-center gap-2 w-full">
            <Send className="w-5 h-5" aria-hidden="true" />
            <span>Submit Request</span>
          </span>
        )}
      </Button>

      {/* Security note - more compact */}
      <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5">
        <Lock className="w-3 h-3" aria-hidden="true" />
        Your data is secure and never shared
      </p>
    </section>
  );
});
