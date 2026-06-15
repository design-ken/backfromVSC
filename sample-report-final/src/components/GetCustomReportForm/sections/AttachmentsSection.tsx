import React, { useRef, useEffect, useCallback, useState } from "react";
import { Upload, X, FileText, Link } from "lucide-react";
import { cn } from "@/lib/utils";
import FloatingInput from "@/components/SampleReportForm/FloatingInput";
import { CustomReportFormData, FormErrors } from "../types";

interface AttachmentsSectionProps {
  formData: CustomReportFormData;
  errors?: FormErrors;
  onFilesChange: (files: File[]) => void;
  onDriveLinkChange: (link: string) => void;
  onBlur?: (field: string) => void;
  showError?: (field: string) => boolean;
}

const ACCEPTED_TYPES = [
  "application/pdf",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/zip",
];

const MAX_FILE_SIZE = 10 * 1024 * 1024;

export const AttachmentsSection = React.memo(function AttachmentsSection({
  formData,
  errors,
  onFilesChange,
  onDriveLinkChange,
  onBlur,
  showError,
}: AttachmentsSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileUrlsRef = useRef<Map<string, string>>(new Map());

  useEffect(() => {
    return () => {
      fileUrlsRef.current.forEach(url => URL.revokeObjectURL(url));
      fileUrlsRef.current.clear();
    };
  }, []);

  const processFiles = useCallback((files: File[]) => {
    const validFiles = files.filter((file) => {
      if (!ACCEPTED_TYPES.includes(file.type)) return false;
      if (file.size > MAX_FILE_SIZE) return false;
      return true;
    });
    if (validFiles.length > 0) {
      onFilesChange([...formData.attachments, ...validFiles]);
    }
  }, [formData.attachments, onFilesChange]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    processFiles(files);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [processFiles]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    processFiles(files);
  }, [processFiles]);

  const removeFile = useCallback((index: number) => {
    const file = formData.attachments[index];
    const urlKey = `${file.name}-${file.size}`;
    const existingUrl = fileUrlsRef.current.get(urlKey);
    if (existingUrl) {
      URL.revokeObjectURL(existingUrl);
      fileUrlsRef.current.delete(urlKey);
    }
    onFilesChange(formData.attachments.filter((_, i) => i !== index));
  }, [formData.attachments, onFilesChange]);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const driveLinkError = showError?.("driveLink") ? errors?.driveLink : undefined;

  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">
        Have briefs, RFPs, or references? Share them to help us understand better.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Drag & Drop Upload Area */}
        <div
          className={cn(
            "border border-dashed rounded-lg p-4 text-center cursor-pointer transition-all duration-200",
            "flex items-center justify-center gap-3",
            isDragging
              ? "border-primary bg-primary/10 scale-[1.02]"
              : "border-border hover:border-primary/50 hover:bg-muted/30"
          )}
          onClick={() => fileInputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          aria-label="Upload files by clicking or dragging"
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.ppt,.pptx,.doc,.docx,.xls,.xlsx,.zip"
            onChange={handleFileSelect}
            className="hidden"
          />
          <Upload className={cn(
            "w-5 h-5 flex-shrink-0 transition-colors",
            isDragging ? "text-primary" : "text-muted-foreground"
          )} />
          <div className="text-left">
            <p className={cn(
              "text-sm font-medium transition-colors",
              isDragging ? "text-primary" : "text-foreground"
            )}>
              {isDragging ? "Drop files here" : "Drop files or click"}
            </p>
            <p className="text-xs text-muted-foreground">PDF, DOC, PPT, XLS, ZIP • 10MB max</p>
          </div>
        </div>

        {/* Drive Link */}
        <div className="flex items-center gap-2">
          <Link className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
          <FloatingInput
            id="driveLink"
            label="Or paste Drive/Dropbox link"
            type="url"
            value={formData.driveLink}
            onChange={(e) => onDriveLinkChange(e.target.value)}
            onBlur={() => onBlur?.("driveLink")}
            error={driveLinkError}
            touched={!!formData.driveLink}
            maxLength={500}
          />
        </div>
      </div>

      {/* File Pills */}
      {formData.attachments.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {formData.attachments.map((file, index) => (
            <div
              key={`${file.name}-${index}`}
              className="inline-flex items-center gap-1.5 px-2 py-1 bg-muted/50 rounded text-xs"
            >
              <FileText className="w-3 h-3 text-muted-foreground" />
              <span className="font-medium truncate max-w-[120px]">{file.name}</span>
              <span className="text-muted-foreground">({formatFileSize(file.size)})</span>
              <button
                type="button"
                onClick={() => removeFile(index)}
                className="p-0.5 hover:bg-muted rounded"
                aria-label={`Remove ${file.name}`}
              >
                <X className="w-3 h-3 text-muted-foreground hover:text-destructive" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
});
