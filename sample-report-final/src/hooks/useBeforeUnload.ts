import { useEffect, useCallback } from "react";

interface UseBeforeUnloadOptions {
  enabled: boolean;
  message?: string;
}

export function useBeforeUnload({ enabled, message = "You have unsaved changes. Are you sure you want to leave?" }: UseBeforeUnloadOptions) {
  const handleBeforeUnload = useCallback(
    (e: BeforeUnloadEvent) => {
      if (enabled) {
        e.preventDefault();
        e.returnValue = message;
        return message;
      }
    },
    [enabled, message]
  );

  useEffect(() => {
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [handleBeforeUnload]);
}