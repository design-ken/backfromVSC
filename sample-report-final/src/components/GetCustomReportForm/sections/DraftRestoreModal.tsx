import { useState } from "react";
import { FileText, Trash2, RotateCcw } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface DraftRestoreModalProps {
  isOpen: boolean;
  lastSaved: Date | null;
  onRestore: () => void;
  onDiscard: (neverShowAgain: boolean) => void;
}

export function DraftRestoreModal({
  isOpen,
  lastSaved,
  onRestore,
  onDiscard,
}: DraftRestoreModalProps) {
  const [dontShowAgain, setDontShowAgain] = useState(false);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md">
        <div className="flex flex-col items-center text-center py-2">
          {/* Icon */}
          <div className="w-14 h-14 rounded-full bg-ken-purple/10 flex items-center justify-center mb-4">
            <FileText className="w-7 h-7 text-ken-purple" />
          </div>

          <DialogHeader className="space-y-2">
            <DialogTitle className="text-lg font-semibold text-foreground">
              Resume Previous Request?
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              You have an unfinished request from{" "}
              {lastSaved ? formatDate(lastSaved) : "earlier"}. Would you like to continue
              where you left off?
            </DialogDescription>
          </DialogHeader>

          {/* Don't show again checkbox */}
          <div className="flex items-center gap-2 mt-4">
            <Checkbox
              id="dont-show-again"
              checked={dontShowAgain}
              onCheckedChange={(checked) => setDontShowAgain(checked === true)}
            />
            <Label
              htmlFor="dont-show-again"
              className="text-sm text-muted-foreground cursor-pointer"
            >
              Don't show this again
            </Label>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 mt-6 w-full">
            <Button
              variant="outline"
              onClick={() => onDiscard(dontShowAgain)}
              className="flex-1 gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Start Fresh
            </Button>
            <Button onClick={onRestore} className="flex-1 gap-2">
              <RotateCcw className="w-4 h-4" />
              Resume
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
