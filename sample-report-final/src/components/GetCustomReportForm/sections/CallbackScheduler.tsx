import React from "react";
import { Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getEstimatedResponseTime } from "../utils/industryDefaults";

interface CallbackSchedulerProps {
  urgency: string;
  className?: string;
}

export const CallbackScheduler = React.memo(function CallbackScheduler({ 
  urgency, 
  className 
}: CallbackSchedulerProps) {
  const estimatedTime = getEstimatedResponseTime(urgency);

  return (
    <div className={cn(
      "mt-4 p-4 bg-secondary/30 rounded-lg border border-border/50",
      className
    )}>
      <div className="flex items-center gap-2 mb-3">
        <Clock className="w-4 h-4 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">
          Expected response: <span className="font-medium text-foreground">{estimatedTime}</span>
        </p>
      </div>
      
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <p className="text-sm font-medium">Prefer a scheduled callback?</p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => window.open('https://calendly.com/ken-research', '_blank')}
          className="flex items-center gap-2 whitespace-nowrap min-h-[44px]"
        >
          <Calendar className="w-4 h-4" />
          Schedule a Call
        </Button>
      </div>
    </div>
  );
});
