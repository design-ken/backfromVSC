import React from "react";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface LiveChatButtonProps {
  className?: string;
}

export const LiveChatButton = React.memo(function LiveChatButton({ className }: LiveChatButtonProps) {
  return (
    <a
      href="https://wa.me/919876543210" // Replace with actual WhatsApp number
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed bottom-6 right-6 z-50",
        "flex items-center justify-center",
        "w-14 h-14 min-h-[44px] min-w-[44px]",
        "bg-[#25D366] text-white rounded-full",
        "shadow-lg hover:shadow-xl",
        "hover:scale-105 active:scale-95",
        "transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2",
        className
      )}
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
});
