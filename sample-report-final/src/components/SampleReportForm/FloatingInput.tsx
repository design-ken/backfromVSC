import { useState, forwardRef, InputHTMLAttributes, useId, useRef, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Check, AlertCircle } from "lucide-react";

interface FloatingInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  isValid?: boolean;
  required?: boolean;
  touched?: boolean;
}

const DEBOUNCE_DELAY = 400; // ms delay before showing error after typing stops

const FloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(
  ({ label, error, isValid, required, touched, className, value, onFocus, onBlur, id, type, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showDebouncedError, setShowDebouncedError] = useState(false);
    const [shouldShake, setShouldShake] = useState(false);
    const debounceTimer = useRef<NodeJS.Timeout | null>(null);
    const prevError = useRef<string | undefined>(error);
    const generatedId = useId();
    const inputId = id || generatedId;
    const errorId = `${inputId}-error`;
    
    const hasValue = value && String(value).length > 0;
    const isFloating = isFocused || hasValue;

    // Determine if this is a phone/numeric field
    const isPhoneField = type === "tel" || props.inputMode === "numeric";
    
    // Debounce error display while typing
    useEffect(() => {
      if (isFocused && error) {
        setShowDebouncedError(false);
        if (debounceTimer.current) clearTimeout(debounceTimer.current);
        debounceTimer.current = setTimeout(() => {
          setShowDebouncedError(true);
        }, DEBOUNCE_DELAY);
      } else if (!isFocused && touched && error) {
        setShowDebouncedError(true);
      } else if (!error) {
        setShowDebouncedError(false);
      }
      
      return () => {
        if (debounceTimer.current) clearTimeout(debounceTimer.current);
      };
    }, [isFocused, error, touched]);
    
    // Trigger shake when error appears on blur
    useEffect(() => {
      if (!isFocused && touched && error && error !== prevError.current) {
        setShouldShake(true);
        setTimeout(() => setShouldShake(false), 300);
      }
      prevError.current = error;
    }, [error, isFocused, touched]);
    
    const showError = touched && error && (!isFocused || showDebouncedError);
    const showSuccess = touched && isValid && !error;

    // Smart scroll on focus for mobile keyboards
    const handleFocus = useCallback((e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      setShowDebouncedError(false);
      onFocus?.(e);
      
      // Smart scroll after mobile keyboard appears
      setTimeout(() => {
        e.target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 300);
    }, [onFocus]);

    const handleBlur = useCallback((e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      onBlur?.(e);
    }, [onBlur]);

    return (
      <div className={cn("relative group", shouldShake && "animate-shake-field")}>
        <input
          ref={ref}
          id={inputId}
          type={type}
          value={value}
          aria-invalid={showError ? "true" : "false"}
          aria-describedby={showError ? errorId : undefined}
          onFocus={handleFocus}
          onBlur={handleBlur}
          // Mobile-optimized attributes for phone fields
          inputMode={isPhoneField ? "numeric" : props.inputMode}
          pattern={isPhoneField ? "[0-9]*" : props.pattern}
          autoComplete={isPhoneField ? "tel-national" : props.autoComplete}
          className={cn(
            "peer w-full h-14 px-4 pt-5 pb-2 rounded-xl border-2 bg-secondary/30 text-foreground",
            "transition-all duration-200 ease-out",
            "placeholder:text-transparent",
            "focus:outline-none focus:ring-0 focus:shadow-[0_0_0_3px_hsl(var(--primary)/0.1)] focus:-translate-y-0.5",
            !showError && !showSuccess && "border-border/50 focus:border-primary focus:bg-background",
            showError && "border-destructive/50 bg-destructive/5 focus:border-destructive focus:shadow-[0_0_0_3px_hsl(var(--destructive)/0.1)]",
            showSuccess && "border-emerald-500/50 bg-emerald-50/30 focus:border-emerald-500 focus:shadow-[0_0_0_3px_hsl(152_69%_45%/0.1)]",
            className
          )}
          placeholder={label}
          {...props}
        />
        <label
          htmlFor={inputId}
          className={cn(
            "absolute left-4 transition-all duration-200 ease-out pointer-events-none",
            "text-muted-foreground",
            isFloating 
              ? "top-2 text-xs font-medium" 
              : "top-1/2 -translate-y-1/2 text-sm",
            isFocused && !showError && "text-primary",
            showError && "text-destructive",
            showSuccess && "text-emerald-600"
          )}
        >
          {label}
          {required && <span className="text-destructive ml-0.5">*</span>}
        </label>
        
        {/* Status indicator */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          {showError && (
            <AlertCircle className="w-5 h-5 text-destructive animate-fade-in" />
          )}
          {showSuccess && (
            <Check className="w-5 h-5 text-emerald-500 animate-scale-in" />
          )}
        </div>

        {/* Error message */}
        {showError && (
          <p 
            id={errorId}
            role="alert"
            className="mt-1.5 text-sm text-destructive error-message-transition flex items-center gap-1"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

FloatingInput.displayName = "FloatingInput";

export default FloatingInput;
