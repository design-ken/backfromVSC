import { useCallback, useRef } from "react";

// Field progression map for auto-scroll
const FIELD_PROGRESSION: Record<string, string> = {
  firstName: "lastName",
  lastName: "workEmail",
  workEmail: "mobileNumber",
  mobileNumber: "companyName",
  companyName: "seniorityLevel",
  seniorityLevel: "services-section",
  problemStatement: "projectObjective",
  projectObjective: "expectedDeliverables",
  expectedDeliverables: "targetGeography",
  targetGeography: "targetIndustry",
  targetIndustry: "outcomes-section",
  projectTimeline: "budget",
  budget: "attachments-section",
};

// Fields where auto-scroll should NOT trigger (multi-select sections, etc.)
const SKIP_AUTO_SCROLL = new Set([
  "services-section",
  "outcomes-section",
  "specifications-section",
]);

export function useAutoScrollForm(isFieldValid: (field: string) => boolean) {
  const lastScrollTime = useRef(0);
  const isKeyboardNavigation = useRef(false);

  // Track if user is using keyboard navigation
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Tab") {
      isKeyboardNavigation.current = true;
      // Reset after a short delay
      setTimeout(() => {
        isKeyboardNavigation.current = false;
      }, 100);
    }
  }, []);

  // Attach listener
  if (typeof window !== "undefined") {
    window.addEventListener("keydown", handleKeyDown, { passive: true });
  }

  const handleFieldComplete = useCallback(
    (field: string) => {
      // Don't auto-scroll if using keyboard navigation
      if (isKeyboardNavigation.current) return;
      
      // Don't auto-scroll for skipped sections
      if (SKIP_AUTO_SCROLL.has(field)) return;
      
      // Only auto-scroll if field is valid
      if (!isFieldValid(field)) return;

      const nextField = FIELD_PROGRESSION[field];
      if (!nextField) return;

      // Throttle scrolls (min 600ms between auto-scrolls)
      const now = Date.now();
      if (now - lastScrollTime.current < 600) return;
      lastScrollTime.current = now;

      // Check for reduced motion preference
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // Wait for mobile keyboard to potentially close
      setTimeout(
        () => {
          const element = document.getElementById(nextField);
          if (element) {
            element.scrollIntoView({
              behavior: prefersReducedMotion ? "auto" : "smooth",
              block: "center",
            });

            // Focus the next field if it's an input/textarea/select
            const focusableElements = element.querySelectorAll(
              'input, textarea, select, [tabindex="0"]'
            );
            if (focusableElements.length > 0) {
              (focusableElements[0] as HTMLElement).focus();
            } else if (
              element.tagName === "INPUT" ||
              element.tagName === "TEXTAREA" ||
              element.tagName === "SELECT"
            ) {
              element.focus();
            }
          }
        },
        prefersReducedMotion ? 50 : 400
      );
    },
    [isFieldValid]
  );

  return { handleFieldComplete };
}
