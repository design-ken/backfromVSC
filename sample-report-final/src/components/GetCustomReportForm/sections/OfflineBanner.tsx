import { WifiOff } from "lucide-react";

export function OfflineBanner() {
  return (
    <div className="sticky top-0 z-50 flex items-center justify-center gap-2 py-2 px-4 bg-amber-500 text-white text-sm font-medium animate-fade-in">
      <WifiOff className="w-4 h-4" />
      <span>You're offline. Some features may be unavailable.</span>
    </div>
  );
}