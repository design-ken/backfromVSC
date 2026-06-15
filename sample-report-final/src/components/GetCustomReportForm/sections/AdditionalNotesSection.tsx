import React from "react";
import FloatingTextarea from "@/components/SampleReportForm/FloatingTextarea";

interface AdditionalNotesSectionProps {
  value: string;
  onChange: (value: string) => void;
}

const MAX_CHARS = 2000;

export const AdditionalNotesSection = React.memo(function AdditionalNotesSection({ 
  value, 
  onChange 
}: AdditionalNotesSectionProps) {
  return (
    <FloatingTextarea
      label="Additional Notes (optional)"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={2}
      maxLength={MAX_CHARS}
      charCount={value.length}
      maxChars={MAX_CHARS}
      className="min-h-[80px]"
    />
  );
});
