import { useId, useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Check, AlertCircle, ChevronDown } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FloatingSelectProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  options: { value: string; label: string; icon?: React.ReactNode }[];
  placeholder?: string;
  error?: string;
  isValid?: boolean;
  required?: boolean;
  touched?: boolean;
  className?: string;
  id?: string;
}

const FloatingSelect = ({
  label,
  value,
  onValueChange,
  options,
  placeholder,
  error,
  isValid,
  required,
  touched,
  className,
  id,
}: FloatingSelectProps) => {
  const [shouldShake, setShouldShake] = useState(false);
  const prevError = useRef<string | undefined>(error);
  const generatedId = useId();
  const selectId = id || generatedId;
  const errorId = `${selectId}-error`;
  
  const hasValue = value && value.length > 0;
  const showError = touched && error;
  const showSuccess = touched && isValid && !error;

  // Trigger shake when error first appears
  useEffect(() => {
    if (touched && error && error !== prevError.current) {
      setShouldShake(true);
      setTimeout(() => setShouldShake(false), 300);
    }
    prevError.current = error;
  }, [error, touched]);

  return (
    <div className={cn("relative group", shouldShake && "animate-shake-field")}>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger
          id={selectId}
          aria-invalid={showError ? "true" : "false"}
          aria-describedby={showError ? errorId : undefined}
          className={cn(
            "w-full h-14 px-4 pt-5 pb-2 rounded-xl border-2 bg-secondary/30",
            "transition-all duration-200 ease-out",
            "focus:outline-none focus:ring-0 focus:shadow-[0_0_0_3px_hsl(var(--primary)/0.1)] focus:-translate-y-0.5",
            "data-[state=open]:shadow-[0_0_0_3px_hsl(var(--primary)/0.1)] data-[state=open]:-translate-y-0.5",
            !showError && !showSuccess && "border-border/50 focus:border-primary data-[state=open]:border-primary focus:bg-background data-[state=open]:bg-background",
            showError && "border-destructive/50 bg-destructive/5 focus:border-destructive focus:shadow-[0_0_0_3px_hsl(var(--destructive)/0.1)]",
            showSuccess && "border-emerald-500/50 bg-emerald-50/30 focus:border-emerald-500 focus:shadow-[0_0_0_3px_hsl(152_69%_45%/0.1)]",
            "[&>svg]:hidden",
            className
          )}
        >
          <div className="w-full text-left">
            <SelectValue placeholder="" />
          </div>
        </SelectTrigger>
        <SelectContent className="max-h-[300px] bg-popover z-50">
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value} className="cursor-pointer">
              <span className="flex items-center gap-2">
                {option.icon}
                {option.label}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Floating label */}
      <label
        htmlFor={selectId}
        className={cn(
          "absolute left-4 transition-all duration-200 ease-out pointer-events-none",
          "text-muted-foreground",
          hasValue 
            ? "top-2 text-xs font-medium" 
            : "top-1/2 -translate-y-1/2 text-sm",
          showError && "text-destructive",
          showSuccess && "text-emerald-600"
        )}
      >
        {label}
        {required && <span className="text-destructive ml-0.5">*</span>}
      </label>

      {/* Custom chevron */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 pointer-events-none">
        <ChevronDown className="w-4 h-4 text-muted-foreground" />
      </div>
      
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
};

export default FloatingSelect;