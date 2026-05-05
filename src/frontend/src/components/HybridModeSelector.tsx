import { cn } from "@/lib/utils";
import type { SessionMode } from "@/types";
import { MapPin, Monitor } from "lucide-react";

interface HybridModeSelectorProps {
  value: SessionMode;
  onChange: (mode: SessionMode) => void;
  supportsOnline?: boolean;
  supportsOffline?: boolean;
  className?: string;
}

export function HybridModeSelector({
  value,
  onChange,
  supportsOnline = true,
  supportsOffline = true,
  className,
}: HybridModeSelectorProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 p-1 rounded-lg bg-muted border border-border",
        className,
      )}
      data-ocid="hybrid_mode.toggle"
    >
      <button
        type="button"
        disabled={!supportsOnline}
        onClick={() => onChange("online")}
        data-ocid="hybrid_mode.online_button"
        className={cn(
          "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-smooth",
          value === "online"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-primary/10 hover:text-primary",
          !supportsOnline && "opacity-40 cursor-not-allowed",
        )}
      >
        <Monitor className="w-3.5 h-3.5" />
        Online
      </button>
      <button
        type="button"
        disabled={!supportsOffline}
        onClick={() => onChange("offline")}
        data-ocid="hybrid_mode.offline_button"
        className={cn(
          "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-smooth",
          value === "offline"
            ? "bg-accent text-accent-foreground"
            : "text-muted-foreground hover:bg-accent/10 hover:text-accent",
          !supportsOffline && "opacity-40 cursor-not-allowed",
        )}
      >
        <MapPin className="w-3.5 h-3.5" />
        Home Visit
      </button>
    </div>
  );
}
