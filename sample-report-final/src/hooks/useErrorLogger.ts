import { useCallback, useRef } from "react";

type LogLevel = "info" | "warn" | "error";
type LogCategory = "validation" | "network" | "form" | "otp" | "general";

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  category: LogCategory;
  message: string;
  details?: Record<string, unknown>;
}

const MAX_LOG_ENTRIES = 100;

export function useErrorLogger() {
  const logBuffer = useRef<LogEntry[]>([]);
  
  const log = useCallback((
    level: LogLevel,
    category: LogCategory,
    message: string,
    details?: Record<string, unknown>
  ) => {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level,
      category,
      message,
      details,
    };
    
    // Add to buffer
    logBuffer.current.push(entry);
    if (logBuffer.current.length > MAX_LOG_ENTRIES) {
      logBuffer.current.shift();
    }
    
    // Console output with styling
    const styles = {
      info: "color: #3b82f6",
      warn: "color: #f59e0b",
      error: "color: #ef4444; font-weight: bold",
    };
    
    console.log(
      `%c[${entry.timestamp}] [${category.toUpperCase()}] ${message}`,
      styles[level],
      details || ""
    );
  }, []);
  
  const logValidationError = useCallback((fieldName: string, errorMessage: string) => {
    log("warn", "validation", `Field validation failed: ${fieldName}`, {
      field: fieldName,
      error: errorMessage,
    });
  }, [log]);
  
  const logNetworkError = useCallback((operation: string, error: unknown) => {
    const errorMessage = error instanceof Error ? error.message : String(error);
    const errorName = error instanceof Error ? error.name : "Unknown";
    
    log("error", "network", `Network error during ${operation}`, {
      operation,
      errorName,
      errorMessage,
      isTimeout: errorName === "AbortError",
      isOffline: !navigator.onLine,
    });
  }, [log]);
  
  const logFormSubmit = useCallback((success: boolean, fieldErrors?: string[]) => {
    if (success) {
      log("info", "form", "Form submitted successfully");
    } else {
      log("warn", "form", "Form submission blocked due to validation errors", {
        errorCount: fieldErrors?.length || 0,
        fields: fieldErrors,
      });
    }
  }, [log]);
  
  const logOTPEvent = useCallback((event: "sent" | "verified" | "failed" | "expired" | "resent", details?: Record<string, unknown>) => {
    const level: LogLevel = event === "verified" || event === "sent" || event === "resent" ? "info" : "error";
    log(level, "otp", `OTP ${event}`, details);
  }, [log]);
  
  const getRecentLogs = useCallback((count = 20): LogEntry[] => {
    return logBuffer.current.slice(-count);
  }, []);
  
  return {
    log,
    logValidationError,
    logNetworkError,
    logFormSubmit,
    logOTPEvent,
    getRecentLogs,
  };
}
