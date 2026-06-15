import { useState, forwardRef, TextareaHTMLAttributes, useId, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Check, AlertCircle } from "lucide-react";

interface FloatingTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  isValid?: boolean;
  required?: boolean;
  touched?: boolean;
  charCount?: number;
  maxChars?: number;
}

const DEBOUNCE_DELAY = 400;

const FloatingTextarea = forwardRef<HTMLTextAreaElement, FloatingTextareaProps>(
  ({ label, error, isValid, required, touched, charCount, maxChars, className, value, onFocus, onBlur, id, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showDebouncedError, setShowDebouncedError] = useState(false);
    const [shouldShake, setShouldShake] = useState(false);
    const debounceTimer = useRef<NodeJS.Timeout | null>(null);
    const prevError = useRef<string | undefined>(error);
    const generatedId = useId();
    const textareaId = id || generatedId;
    const errorId = `${textareaId}-error`;
    
    const hasValue = value && String(value).length > 0;
    const isFloating = isFocused || hasValue;
    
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

    return (
      <div className={cn("relative group", shouldShake && "animate-shake-field")}>
        <textarea
          ref={ref}
          id={textareaId}
          value={value}
          aria-invalid={showError ? "true" : "false"}
          aria-describedby={showError ? errorId : undefined}
          onFocus={(e) => {
            setIsFocused(true);
            setShowDebouncedError(false);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          className={cn(
            "peer w-full min-h-[120px] px-4 pt-7 pb-3 rounded-xl border-2 bg-secondary/30 text-foreground resize-none",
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
          htmlFor={textareaId}
          className={cn(
            "absolute left-4 transition-all duration-200 ease-out pointer-events-none",
            "text-muted-foreground",
            isFloating 
              ? "top-2 text-xs font-medium" 
              : "top-4 text-sm",
            isFocused && !showError && "text-primary",
            showError && "text-destructive",
            showSuccess && "text-emerald-600"
          )}
        >
          {label}
          {required && <span className="text-destructive ml-0.5">*</span>}
        </label>
        
        {/* Status indicator */}
        <div className="absolute right-4 top-4">
          {showError && (
            <AlertCircle className="w-5 h-5 text-destructive animate-fade-in" />
          )}
          {showSuccess && (
            <Check className="w-5 h-5 text-emerald-500 animate-scale-in" />
          )}
        </div>

        {/* Character count */}
        {maxChars && (
          <div className="absolute right-4 bottom-3 text-xs text-muted-foreground">
            {charCount || 0}/{maxChars}
          </div>
        )}

        {/* Error message */}
        {showError && (
          <p 
            id={errorId}
            role="alert"
            className="mt-1.5 text-sm text-destructive animate-fade-in flex items-center gap-1"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

FloatingTextarea.displayName = "FloatingTextarea";

export default FloatingTextarea;