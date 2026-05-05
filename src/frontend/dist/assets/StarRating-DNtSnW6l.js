import { j as jsxRuntimeExports, b as cn } from "./index-CD_fkJFy.js";
import { B as BadgeCheck } from "./badge-check-BrH0JWCC.js";
import { S as Star } from "./star-BOxfWbii.js";
function BadgeVerified({
  size = "md",
  label,
  className
}) {
  const sizeClasses = { sm: "w-4 h-4", md: "w-5 h-5", lg: "w-6 h-6" };
  const pillSizeClasses = {
    sm: "text-xs px-1.5 py-0.5 gap-0.5",
    md: "text-xs px-2 py-1 gap-1",
    lg: "text-sm px-2.5 py-1 gap-1"
  };
  if (label) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: cn(
          "inline-flex items-center rounded-full font-semibold bg-primary/15 text-primary",
          pillSizeClasses[size],
          className
        ),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: cn(sizeClasses[size], "flex-shrink-0") }),
          label
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    BadgeCheck,
    {
      className: cn(sizeClasses[size], "text-primary flex-shrink-0", className),
      "aria-label": "Verified expert"
    }
  );
}
function StarRating({
  rating,
  reviewCount,
  size = "sm",
  showCount = true,
  className
}) {
  const starSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
  const textSize = size === "sm" ? "text-xs" : "text-sm";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("flex items-center gap-1", className), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Star,
      {
        className: cn(starSize, "fill-amber-400 text-amber-400"),
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn(textSize, "font-semibold text-foreground"), children: rating.toFixed(1) }),
    showCount && reviewCount !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: cn(textSize, "text-muted-foreground"), children: [
      "· ",
      reviewCount,
      " reviews"
    ] })
  ] });
}
export {
  BadgeVerified as B,
  StarRating as S
};
