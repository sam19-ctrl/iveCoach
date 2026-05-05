import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CATEGORY_LABELS } from "@/types";
import type { InstructorProfile } from "@/types";
import { Link } from "@tanstack/react-router";
import { IndianRupee, MapPin, Monitor } from "lucide-react";
import { BadgeVerified } from "./BadgeVerified";
import { StarRating } from "./StarRating";

interface InstructorCardProps {
  instructor: InstructorProfile;
  index?: number;
  className?: string;
  variant?: "default" | "browse";
}

export function InstructorCard({
  instructor,
  index = 1,
  variant = "default",
}: InstructorCardProps) {
  return (
    <div
      className="card-surface relative flex flex-col overflow-hidden group"
      data-ocid={`instructor.item.${index}`}
    >
      {/* Verified badge top-right */}
      {instructor.verificationStatus === "verified" && (
        <div className="absolute top-3 right-3 z-10">
          <BadgeVerified size="md" />
        </div>
      )}

      {/* Top accent border */}
      <div className="h-1 w-full bg-gradient-to-r from-primary via-primary/60 to-accent transition-all duration-500 group-hover:from-accent group-hover:to-primary" />

      <div className="p-4 flex flex-col gap-3 flex-1">
        {/* Avatar + name */}
        <div className="flex items-start gap-3">
          <div className="relative flex-shrink-0">
            <img
              src={instructor.photoUrl}
              alt={instructor.name}
              className="w-14 h-14 rounded-full object-cover border-2 border-border bg-muted"
              loading="lazy"
            />
            {instructor.verificationStatus === "verified" && (
              <div className="absolute -bottom-1 -right-1">
                <BadgeVerified size="sm" />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-0.5 min-w-0 flex-1">
            <p className="font-display font-semibold text-foreground text-sm leading-tight truncate pr-6">
              {instructor.name}
            </p>
            <span className="category-pill text-[10px]">
              {CATEGORY_LABELS[instructor.category]}
            </span>
            <StarRating
              rating={instructor.rating}
              reviewCount={instructor.reviewCount}
              size="sm"
            />
          </div>
        </div>

        {/* Specialization tags */}
        <div className="flex flex-wrap gap-1">
          {instructor.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs py-0 px-2">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Rate + session modes */}
        <div className="flex items-center justify-between mt-auto pt-1">
          <div className="flex items-center gap-0.5 text-foreground font-semibold text-sm">
            <IndianRupee className="w-3.5 h-3.5" />
            <span>{instructor.hourlyRate.toLocaleString()}</span>
            <span className="text-xs text-muted-foreground font-normal">
              /hr
            </span>
          </div>
          <div className="flex items-center gap-2">
            {instructor.supportsOnline && (
              <span className="flex items-center gap-0.5 text-xs text-primary font-medium bg-primary/8 px-2 py-0.5 rounded-full">
                <Monitor className="w-3 h-3" /> Online
              </span>
            )}
            {instructor.supportsOffline && (
              <span className="flex items-center gap-0.5 text-xs text-accent font-medium bg-accent/8 px-2 py-0.5 rounded-full">
                <MapPin className="w-3 h-3" /> Visit
              </span>
            )}
          </div>
        </div>

        {/* CTA */}
        <Link to="/instructor/$id" params={{ id: instructor.id }}>
          <Button
            className="w-full font-semibold transition-smooth"
            data-ocid={`instructor.${variant === "browse" ? "view_profile" : "book"}_button.${index}`}
          >
            {variant === "browse" ? "View Profile" : "Book Now"}
          </Button>
        </Link>
      </div>
    </div>
  );
}
