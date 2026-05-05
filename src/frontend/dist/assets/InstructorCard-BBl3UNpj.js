import { j as jsxRuntimeExports, L as Link, B as Button } from "./index-CD_fkJFy.js";
import { B as Badge } from "./badge-DtIs1NZB.js";
import { C as CATEGORY_LABELS } from "./types-DQ34FOzX.js";
import { B as BadgeVerified, S as StarRating } from "./StarRating-DNtSnW6l.js";
import { I as IndianRupee } from "./indian-rupee-BcOTuCwR.js";
import { M as Monitor } from "./monitor-BoCwyTxn.js";
import { M as MapPin } from "./map-pin-CLsgEjaJ.js";
function InstructorCard({
  instructor,
  index = 1,
  variant = "default"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-surface relative flex flex-col overflow-hidden group",
      "data-ocid": `instructor.item.${index}`,
      children: [
        instructor.verificationStatus === "verified" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeVerified, { size: "md" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-full bg-gradient-to-r from-primary via-primary/60 to-accent transition-all duration-500 group-hover:from-accent group-hover:to-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col gap-3 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: instructor.photoUrl,
                  alt: instructor.name,
                  className: "w-14 h-14 rounded-full object-cover border-2 border-border bg-muted",
                  loading: "lazy"
                }
              ),
              instructor.verificationStatus === "verified" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-1 -right-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeVerified, { size: "sm" }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5 min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm leading-tight truncate pr-6", children: instructor.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "category-pill text-[10px]", children: CATEGORY_LABELS[instructor.category] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StarRating,
                {
                  rating: instructor.rating,
                  reviewCount: instructor.reviewCount,
                  size: "sm"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1", children: instructor.tags.slice(0, 3).map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs py-0 px-2", children: tag }, tag)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-auto pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5 text-foreground font-semibold text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: instructor.hourlyRate.toLocaleString() }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-normal", children: "/hr" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              instructor.supportsOnline && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-0.5 text-xs text-primary font-medium bg-primary/8 px-2 py-0.5 rounded-full", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Monitor, { className: "w-3 h-3" }),
                " Online"
              ] }),
              instructor.supportsOffline && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-0.5 text-xs text-accent font-medium bg-accent/8 px-2 py-0.5 rounded-full", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3" }),
                " Visit"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/instructor/$id", params: { id: instructor.id }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "w-full font-semibold transition-smooth",
              "data-ocid": `instructor.${variant === "browse" ? "view_profile" : "book"}_button.${index}`,
              children: variant === "browse" ? "View Profile" : "Book Now"
            }
          ) })
        ] })
      ]
    }
  );
}
export {
  InstructorCard as I
};
