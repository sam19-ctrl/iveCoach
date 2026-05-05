import { cn } from "@/lib/utils";
import { BadgeCheck } from "lucide-react";

interface BadgeVerifiedProps {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

export function BadgeVerified({
  size = "md",
  label,
  className,
}: BadgeVerifiedProps) {
  const sizeClasses = { sm: "w-4 h-4", md: "w-5 h-5", lg: "w-6 h-6" };
  const pillSizeClasses = {
    sm: "text-xs px-1.5 py-0.5 gap-0.5",
    md: "text-xs px-2 py-1 gap-1",
    lg: "text-sm px-2.5 py-1 gap-1",
  };

  if (label) {
    return (
      <span
        className={cn(
          "inline-flex items-center rounded-full font-semibold bg-primary/15 text-primary",
          pillSizeClasses[size],
          className,
        )}
      >
        <BadgeCheck className={cn(sizeClasses[size], "flex-shrink-0")} />
        {label}
      </span>
    );
  }

  return (
    <BadgeCheck
      className={cn(sizeClasses[size], "text-primary flex-shrink-0", className)}
      aria-label="Verified expert"
    />
  );
}
