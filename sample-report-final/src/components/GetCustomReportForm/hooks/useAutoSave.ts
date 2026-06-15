import { useEffect, useCallback, useRef, useState } from "react";
import { CustomReportFormData, AutosaveData } from "../types";

const AUTOSAVE_KEY = "ken_research_custom_report_draft";
const DRAFT_DISMISSED_KEY = "ken_research_draft_dismissed";
const NEVER_SHOW_DRAFT_KEY = "ken_research_never_show_draft";
const AUTOSAVE_INTERVAL = 15000; // 15 seconds
const AUTOSAVE_VERSION = 1;

interface UseAutoSaveReturn {
  hasDraft: boolean;
  lastSaved: Date | null;
  restoreDraft: () => CustomReportFormData | null;
  clearDraft: (neverShowAgain?: boolean) => void;
  isSaving: boolean;
}

export function useAutoSave(
  formData: CustomReportFormData,
  isFormDirty: boolean
): UseAutoSaveReturn {
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [hasDraft, setHasDraft] = useState(false);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hasCheckedRef = useRef(false);

  // Check for existing draft on mount (only once)
  useEffect(() => {
    if (hasCheckedRef.current) return;
    hasCheckedRef.current = true;
    
    // Check if user has permanently disabled draft modal
    const neverShow = localStorage.getItem(NEVER_SHOW_DRAFT_KEY);
    if (neverShow === "true") return;

    // Check if draft was already dismissed this session
    const wasDismissed = sessionStorage.getItem(DRAFT_DISMISSED_KEY);
    if (wasDismissed) return;

    const savedData = localStorage.getItem(AUTOSAVE_KEY);
    if (savedData) {
      try {
        const parsed: AutosaveData = JSON.parse(savedData);
        if (parsed.version === AUTOSAVE_VERSION && parsed.formData) {
          // Check if draft is not too old (7 days)
          const savedDate = new Date(parsed.lastSaved);
          const now = new Date();
          const daysDiff = (now.getTime() - savedDate.getTime()) / (1000 * 60 * 60 * 24);
          
          if (daysDiff < 7) {
            setHasDraft(true);
            setLastSaved(savedDate);
          } else {
            // Draft too old, clear it
            localStorage.removeItem(AUTOSAVE_KEY);
          }
        }
      } catch {
        localStorage.removeItem(AUTOSAVE_KEY);
      }
    }
  }, []);

  // Save function
  const saveToLocalStorage = useCallback(() => {
    if (!isFormDirty) return;
    
    setIsSaving(true);
    
    const dataToSave: AutosaveData = {
      formData: {
        ...formData,
        attachments: [], // Don't save file objects
      },
      lastSaved: new Date().toISOString(),
      version: AUTOSAVE_VERSION,
    };
    
    try {
      localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(dataToSave));
      setLastSaved(new Date());
      // Clear dismissed flag when new data is saved
      sessionStorage.removeItem(DRAFT_DISMISSED_KEY);
    } catch (e) {
      console.error("Failed to save draft:", e);
    }
    
    setIsSaving(false);
  }, [formData, isFormDirty]);

  // Auto-save interval
  useEffect(() => {
    if (isFormDirty) {
      saveTimeoutRef.current = setInterval(saveToLocalStorage, AUTOSAVE_INTERVAL);
    }
    
    return () => {
      if (saveTimeoutRef.current) {
        clearInterval(saveTimeoutRef.current);
      }
    };
  }, [isFormDirty, saveToLocalStorage]);

  // Save on unmount if dirty
  useEffect(() => {
    return () => {
      if (isFormDirty) {
        saveToLocalStorage();
      }
    };
  }, [isFormDirty, saveToLocalStorage]);

  const restoreDraft = useCallback((): CustomReportFormData | null => {
    const savedData = localStorage.getItem(AUTOSAVE_KEY);
    if (!savedData) return null;
    
    try {
      const parsed: AutosaveData = JSON.parse(savedData);
      if (parsed.version === AUTOSAVE_VERSION) {
        // Mark as dismissed so it doesn't show again
        sessionStorage.setItem(DRAFT_DISMISSED_KEY, "true");
        setHasDraft(false);
        return parsed.formData;
      }
    } catch {
      localStorage.removeItem(AUTOSAVE_KEY);
    }
    return null;
  }, []);

  const clearDraft = useCallback((neverShowAgain?: boolean) => {
    localStorage.removeItem(AUTOSAVE_KEY);
    sessionStorage.setItem(DRAFT_DISMISSED_KEY, "true");
    if (neverShowAgain) {
      localStorage.setItem(NEVER_SHOW_DRAFT_KEY, "true");
    }
    setHasDraft(false);
    setLastSaved(null);
  }, []);

  return {
    hasDraft,
    lastSaved,
    restoreDraft,
    clearDraft,
    isSaving,
  };
}