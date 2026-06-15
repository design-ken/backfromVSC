import { CheckCircle, Clock, ArrowRight, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ServiceCategoryKey, SUCCESS_MESSAGES } from "../types";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedServices: ServiceCategoryKey[];
}

export function SuccessModal({ isOpen, onClose, selectedServices }: SuccessModalProps) {
  // Get the primary service message (first selected service)
  const primaryService = selectedServices[0] || "other";
  const message = SUCCESS_MESSAGES[primaryService] || SUCCESS_MESSAGES.other;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </button>

        <div className="flex flex-col items-center text-center py-4">
          {/* Success icon */}
          <div className="w-16 h-16 rounded-full bg-progress-fill/10 flex items-center justify-center mb-4 animate-scale-in">
            <CheckCircle className="w-10 h-10 text-progress-fill" />
          </div>

          <DialogHeader className="space-y-2">
            <DialogTitle className="text-xl font-semibold text-foreground">
              Request Submitted Successfully
            </DialogTitle>
          </DialogHeader>

          <div className="mt-4 space-y-4">
            <p className="text-muted-foreground">{message.message}</p>

            {/* Response time */}
            <div className="flex items-center justify-center gap-2 py-3 px-4 bg-muted/50 rounded-lg">
              <Clock className="w-5 h-5 text-ken-purple" />
              <span className="text-sm font-medium text-foreground">
                Expected response: 30–60 minutes
              </span>
            </div>

            {/* Team assignment */}
            <div className="text-sm">
              <span className="text-muted-foreground">Assigned to: </span>
              <span className="font-medium text-foreground">{message.team}</span>
            </div>

            {/* Multiple services note */}
            {selectedServices.length > 1 && (
              <p className="text-xs text-muted-foreground">
                Your request covers {selectedServices.length} service areas. Our team will
                coordinate internally to provide a comprehensive response.
              </p>
            )}
          </div>

          {/* Close button */}
          <Button onClick={onClose} className="mt-6 w-full">
            Done
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
