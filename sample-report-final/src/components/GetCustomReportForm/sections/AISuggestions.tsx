import React, { useState, useCallback } from "react";
import { Sparkles, Loader2, RefreshCw, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { useIsMobile } from "@/hooks/use-mobile";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

interface AISuggestionsProps {
  industry: string;
  services: string[];
  geography: string;
  currentText: string;
  onSelectSuggestion: (suggestion: string) => void;
  suggestionType?: "problem" | "objective" | "deliverable";
  /** Problem statement context for objective/deliverable suggestions */
  problemStatement?: string;
  /** Project objective context for deliverable suggestions */
  projectObjective?: string;
}

export const AISuggestions = React.memo(function AISuggestions({
  industry,
  services,
  geography,
  currentText,
  onSelectSuggestion,
  suggestionType = "problem",
  problemStatement = "",
  projectObjective = "",
}: AISuggestionsProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [refining, setRefining] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const isMobile = useIsMobile();

  const fetchSuggestions = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const { data, error: fnError } = await supabase.functions.invoke(
        'suggest-problem-statement',
        {
          body: { 
            industry, 
            services, 
            geography, 
            currentText, 
            type: suggestionType, 
            mode: "suggest",
            problemStatement: suggestionType !== "problem" ? problemStatement : undefined,
            projectObjective: suggestionType === "deliverable" ? projectObjective : undefined,
          }
        }
      );
      
      if (fnError) throw fnError;
      if (data?.error) throw new Error(data.error);
      
      setSuggestions(data.suggestions || []);
    } catch (err) {
      console.error("AI suggestion error:", err);
      setError("Couldn't generate suggestions. Try again.");
    } finally {
      setLoading(false);
    }
  }, [industry, services, geography, currentText, suggestionType, problemStatement, projectObjective]);

  const handleRefine = useCallback(async () => {
    if (!currentText || currentText.trim().length < 20) return;
    
    setRefining(true);
    setError(null);
    
    try {
      const { data, error: fnError } = await supabase.functions.invoke(
        'suggest-problem-statement',
        {
          body: { 
            industry, 
            services, 
            geography, 
            currentText, 
            type: suggestionType, 
            mode: "refine",
            problemStatement: suggestionType !== "problem" ? problemStatement : undefined,
            projectObjective: suggestionType === "deliverable" ? projectObjective : undefined,
          }
        }
      );
      
      if (fnError) throw fnError;
      if (data?.error) throw new Error(data.error);
      
      if (data.refinedText) {
        onSelectSuggestion(data.refinedText);
        setOpen(false);
      }
    } catch (err) {
      console.error("AI refine error:", err);
      setError("Couldn't refine text. Try again.");
    } finally {
      setRefining(false);
    }
  }, [industry, services, geography, currentText, suggestionType, onSelectSuggestion, problemStatement, projectObjective]);

  const handleOpen = (isOpen: boolean) => {
    setOpen(isOpen);
    if (isOpen && suggestions.length === 0 && !loading) {
      fetchSuggestions();
    }
  };

  const handleSelectSuggestion = (suggestion: string) => {
    onSelectSuggestion(suggestion);
    setOpen(false);
  };

  const canRefine = currentText && currentText.trim().length >= 20;

  // Check if AI is using context from previous fields
  const hasContext = (suggestionType === "objective" && problemStatement?.trim()) ||
                     (suggestionType === "deliverable" && (problemStatement?.trim() || projectObjective?.trim()));
  
  const contextLabel = suggestionType === "deliverable" 
    ? (problemStatement?.trim() && projectObjective?.trim() ? "problem & objective" : problemStatement?.trim() ? "problem statement" : "objective")
    : "problem statement";

  const SuggestionsContent = (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-foreground">AI Suggestions</p>
        <div className="flex items-center gap-1">
          {canRefine && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleRefine}
              disabled={refining}
              className="h-7 px-2 text-muted-foreground hover:text-primary gap-1"
            >
              {refining ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Wand2 className="h-3.5 w-3.5" />
              )}
              <span className="text-xs">Refine</span>
            </Button>
          )}
          {!loading && suggestions.length > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={fetchSuggestions}
              className="h-7 px-2 text-muted-foreground hover:text-foreground"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>
      
      {/* Context indicator badge */}
      {hasContext && (
        <div className="flex items-center gap-1.5 text-xs text-primary bg-primary/10 px-2.5 py-1 rounded-full w-fit">
          <Sparkles className="h-3 w-3" />
          <span>Using your {contextLabel}</span>
        </div>
      )}
      
      {loading ? (
        <div className="flex items-center justify-center py-6">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
          <span className="ml-2 text-sm text-muted-foreground">Generating suggestions...</span>
        </div>
      ) : error ? (
        <div className="space-y-2 py-2">
          <p className="text-sm text-destructive">{error}</p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={fetchSuggestions}
            className="w-full"
          >
            <RefreshCw className="h-3.5 w-3.5 mr-2" />
            Try Again
          </Button>
        </div>
      ) : suggestions.length === 0 ? (
        <p className="text-sm text-muted-foreground py-4 text-center">
          No suggestions available.
        </p>
      ) : (
        <div className="space-y-2">
          {suggestions.map((suggestion, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelectSuggestion(suggestion)}
              className={cn(
                "w-full text-left p-3 rounded-lg text-sm leading-relaxed",
                "bg-secondary/50 hover:bg-secondary transition-colors",
                "border border-border/50 hover:border-primary/30",
                "focus:outline-none focus:ring-2 focus:ring-primary/20"
              )}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
      
      <p className="text-xs text-muted-foreground pt-1">
        {canRefine ? "Use 'Refine' to improve your text, or click a suggestion." : "Click a suggestion to use it. You can edit it after."}
      </p>
    </div>
  );

  const TriggerButton = (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className="h-8 px-2.5 text-muted-foreground hover:text-primary gap-1.5"
    >
      <Sparkles className="h-3.5 w-3.5" />
      <span className="text-xs font-medium">AI Suggest</span>
    </Button>
  );

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={handleOpen}>
        <DrawerTrigger asChild>
          {TriggerButton}
        </DrawerTrigger>
        <DrawerContent className="px-4 pb-8 pt-4">
          {SuggestionsContent}
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Popover open={open} onOpenChange={handleOpen}>
      <PopoverTrigger asChild>
        {TriggerButton}
      </PopoverTrigger>
      <PopoverContent className="w-80 p-4" align="start" side="bottom">
        {SuggestionsContent}
      </PopoverContent>
    </Popover>
  );
});
