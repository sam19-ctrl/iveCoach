import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, D as shimExports, P as Primitive, b as cn, u as useAuth, a as useNavigate, h as Skeleton, k as Separator, g as BookOpen, E as Settings, F as User, B as Button, H as LogIn, d as ue } from "./index-CD_fkJFy.js";
import { u as useCallbackRef, C as CreditCard, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, e as DialogDescription, d as DialogFooter } from "./dialog-CgJWinks.js";
import { u as useLayoutEffect2 } from "./index-ZZ_jr6Do.js";
import { I as Input } from "./input-BPxw0kpn.js";
import { L as Label } from "./label-BxAzD1QG.js";
import { T as Textarea } from "./textarea-Dmzv_uqs.js";
import { S as SAMPLE_INSTRUCTORS } from "./use-backend-gtfiTuJu.js";
import { C as CATEGORY_LABELS } from "./types-DQ34FOzX.js";
import { C as Calendar } from "./calendar-B-1VPz0F.js";
import { C as ChevronRight, a as Clock } from "./clock-BMdkQ5lB.js";
import { V as Video } from "./video-C7rdhlTD.js";
import { M as MapPin } from "./map-pin-CLsgEjaJ.js";
import { M as MessageSquare } from "./message-square-DiXr1vjA.js";
import { T as Trash2, C as CircleX } from "./trash-2-CBk75Gwg.js";
import { C as CircleCheck } from "./circle-check-BMf6Meqe.js";
import { S as Star } from "./star-BOxfWbii.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode);
function createContextScope(scopeName, createContextScopeDeps = []) {
  let defaultContexts = [];
  function createContext3(rootComponentName, defaultContext) {
    const BaseContext = reactExports.createContext(defaultContext);
    BaseContext.displayName = rootComponentName + "Context";
    const index = defaultContexts.length;
    defaultContexts = [...defaultContexts, defaultContext];
    const Provider = (props) => {
      var _a;
      const { scope, children, ...context } = props;
      const Context = ((_a = scope == null ? void 0 : scope[scopeName]) == null ? void 0 : _a[index]) || BaseContext;
      const value = reactExports.useMemo(() => context, Object.values(context));
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Context.Provider, { value, children });
    };
    Provider.displayName = rootComponentName + "Provider";
    function useContext2(consumerName, scope) {
      var _a;
      const Context = ((_a = scope == null ? void 0 : scope[scopeName]) == null ? void 0 : _a[index]) || BaseContext;
      const context = reactExports.useContext(Context);
      if (context) return context;
      if (defaultContext !== void 0) return defaultContext;
      throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
    }
    return [Provider, useContext2];
  }
  const createScope = () => {
    const scopeContexts = defaultContexts.map((defaultContext) => {
      return reactExports.createContext(defaultContext);
    });
    return function useScope(scope) {
      const contexts = (scope == null ? void 0 : scope[scopeName]) || scopeContexts;
      return reactExports.useMemo(
        () => ({ [`__scope${scopeName}`]: { ...scope, [scopeName]: contexts } }),
        [scope, contexts]
      );
    };
  };
  createScope.scopeName = scopeName;
  return [createContext3, composeContextScopes(createScope, ...createContextScopeDeps)];
}
function composeContextScopes(...scopes) {
  const baseScope = scopes[0];
  if (scopes.length === 1) return baseScope;
  const createScope = () => {
    const scopeHooks = scopes.map((createScope2) => ({
      useScope: createScope2(),
      scopeName: createScope2.scopeName
    }));
    return function useComposedScopes(overrideScopes) {
      const nextScopes = scopeHooks.reduce((nextScopes2, { useScope, scopeName }) => {
        const scopeProps = useScope(overrideScopes);
        const currentScope = scopeProps[`__scope${scopeName}`];
        return { ...nextScopes2, ...currentScope };
      }, {});
      return reactExports.useMemo(() => ({ [`__scope${baseScope.scopeName}`]: nextScopes }), [nextScopes]);
    };
  };
  createScope.scopeName = baseScope.scopeName;
  return createScope;
}
function useIsHydrated() {
  return shimExports.useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}
function subscribe() {
  return () => {
  };
}
var AVATAR_NAME = "Avatar";
var [createAvatarContext] = createContextScope(AVATAR_NAME);
var [AvatarProvider, useAvatarContext] = createAvatarContext(AVATAR_NAME);
var Avatar$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAvatar, ...avatarProps } = props;
    const [imageLoadingStatus, setImageLoadingStatus] = reactExports.useState("idle");
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      AvatarProvider,
      {
        scope: __scopeAvatar,
        imageLoadingStatus,
        onImageLoadingStatusChange: setImageLoadingStatus,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Primitive.span, { ...avatarProps, ref: forwardedRef })
      }
    );
  }
);
Avatar$1.displayName = AVATAR_NAME;
var IMAGE_NAME = "AvatarImage";
var AvatarImage$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAvatar, src, onLoadingStatusChange = () => {
    }, ...imageProps } = props;
    const context = useAvatarContext(IMAGE_NAME, __scopeAvatar);
    const imageLoadingStatus = useImageLoadingStatus(src, imageProps);
    const handleLoadingStatusChange = useCallbackRef((status) => {
      onLoadingStatusChange(status);
      context.onImageLoadingStatusChange(status);
    });
    useLayoutEffect2(() => {
      if (imageLoadingStatus !== "idle") {
        handleLoadingStatusChange(imageLoadingStatus);
      }
    }, [imageLoadingStatus, handleLoadingStatusChange]);
    return imageLoadingStatus === "loaded" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Primitive.img, { ...imageProps, ref: forwardedRef, src }) : null;
  }
);
AvatarImage$1.displayName = IMAGE_NAME;
var FALLBACK_NAME = "AvatarFallback";
var AvatarFallback$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAvatar, delayMs, ...fallbackProps } = props;
    const context = useAvatarContext(FALLBACK_NAME, __scopeAvatar);
    const [canRender, setCanRender] = reactExports.useState(delayMs === void 0);
    reactExports.useEffect(() => {
      if (delayMs !== void 0) {
        const timerId = window.setTimeout(() => setCanRender(true), delayMs);
        return () => window.clearTimeout(timerId);
      }
    }, [delayMs]);
    return canRender && context.imageLoadingStatus !== "loaded" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Primitive.span, { ...fallbackProps, ref: forwardedRef }) : null;
  }
);
AvatarFallback$1.displayName = FALLBACK_NAME;
function resolveLoadingStatus(image, src) {
  if (!image) {
    return "idle";
  }
  if (!src) {
    return "error";
  }
  if (image.src !== src) {
    image.src = src;
  }
  return image.complete && image.naturalWidth > 0 ? "loaded" : "loading";
}
function useImageLoadingStatus(src, { referrerPolicy, crossOrigin }) {
  const isHydrated = useIsHydrated();
  const imageRef = reactExports.useRef(null);
  const image = (() => {
    if (!isHydrated) return null;
    if (!imageRef.current) {
      imageRef.current = new window.Image();
    }
    return imageRef.current;
  })();
  const [loadingStatus, setLoadingStatus] = reactExports.useState(
    () => resolveLoadingStatus(image, src)
  );
  useLayoutEffect2(() => {
    setLoadingStatus(resolveLoadingStatus(image, src));
  }, [image, src]);
  useLayoutEffect2(() => {
    const updateStatus = (status) => () => {
      setLoadingStatus(status);
    };
    if (!image) return;
    const handleLoad = updateStatus("loaded");
    const handleError = updateStatus("error");
    image.addEventListener("load", handleLoad);
    image.addEventListener("error", handleError);
    if (referrerPolicy) {
      image.referrerPolicy = referrerPolicy;
    }
    if (typeof crossOrigin === "string") {
      image.crossOrigin = crossOrigin;
    }
    return () => {
      image.removeEventListener("load", handleLoad);
      image.removeEventListener("error", handleError);
    };
  }, [image, crossOrigin, referrerPolicy]);
  return loadingStatus;
}
var Root = Avatar$1;
var Image = AvatarImage$1;
var Fallback = AvatarFallback$1;
function Avatar({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "avatar",
      className: cn(
        "relative flex size-8 shrink-0 overflow-hidden rounded-full",
        className
      ),
      ...props
    }
  );
}
function AvatarImage({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Image,
    {
      "data-slot": "avatar-image",
      className: cn("aspect-square size-full", className),
      ...props
    }
  );
}
function AvatarFallback({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Fallback,
    {
      "data-slot": "avatar-fallback",
      className: cn(
        "bg-muted flex size-full items-center justify-center rounded-full",
        className
      ),
      ...props
    }
  );
}
const NOW = Date.now();
const DAY = 864e5;
const MOCK_BOOKINGS = [
  {
    id: "b1",
    studentId: "me",
    instructorId: "10",
    slotId: "s5",
    sessionMode: "online",
    status: "confirmed",
    createdAt: NOW - 2 * DAY,
    notes: "Focus on breathing techniques and reducing stress.",
    instructorName: "Sunita Devi",
    instructorPhoto: SAMPLE_INSTRUCTORS.find((i) => i.id === "10").photoUrl,
    category: "yoga_wellness",
    startTime: NOW + 3 * DAY + 10 * 36e5,
    endTime: NOW + 3 * DAY + 11 * 36e5,
    totalAmount: 600,
    coachProfile: SAMPLE_INSTRUCTORS.find((i) => i.id === "10")
  },
  {
    id: "b2",
    studentId: "me",
    instructorId: "1",
    slotId: "s1",
    sessionMode: "online",
    status: "confirmed",
    createdAt: NOW - 5 * DAY,
    notes: "JEE Advanced Integration chapter",
    instructorName: "Rajesh Kumar",
    instructorPhoto: SAMPLE_INSTRUCTORS.find((i) => i.id === "1").photoUrl,
    category: "academic",
    startTime: NOW + 1 * DAY + 14 * 36e5,
    endTime: NOW + 1 * DAY + 15 * 36e5,
    totalAmount: 1200,
    coachProfile: SAMPLE_INSTRUCTORS.find((i) => i.id === "1")
  },
  {
    id: "b3",
    studentId: "me",
    instructorId: "7",
    slotId: "sx",
    sessionMode: "offline",
    status: "pending",
    createdAt: NOW - 1 * DAY,
    notes: "",
    instructorName: "Pooja Krishnan",
    instructorPhoto: SAMPLE_INSTRUCTORS.find((i) => i.id === "7").photoUrl,
    category: "dance",
    startTime: NOW + 6 * DAY + 17 * 36e5,
    endTime: NOW + 6 * DAY + 18 * 36e5,
    totalAmount: 700,
    coachProfile: SAMPLE_INSTRUCTORS.find((i) => i.id === "7")
  },
  {
    id: "b4",
    studentId: "me",
    instructorId: "14",
    slotId: "s9",
    sessionMode: "online",
    status: "completed",
    createdAt: NOW - 14 * DAY,
    notes: "Raga Bhairav practice session",
    instructorName: "Ananya Iyer",
    instructorPhoto: SAMPLE_INSTRUCTORS.find((i) => i.id === "14").photoUrl,
    category: "music",
    startTime: NOW - 7 * DAY + 11 * 36e5,
    endTime: NOW - 7 * DAY + 12 * 36e5,
    totalAmount: 900,
    coachProfile: SAMPLE_INSTRUCTORS.find((i) => i.id === "14"),
    reviewGiven: true
  },
  {
    id: "b5",
    studentId: "me",
    instructorId: "16",
    slotId: "s10",
    sessionMode: "offline",
    status: "completed",
    createdAt: NOW - 21 * DAY,
    notes: "Chest and back day with compound lifts.",
    instructorName: "Karan Khanna",
    instructorPhoto: SAMPLE_INSTRUCTORS.find((i) => i.id === "16").photoUrl,
    category: "fitness_gym",
    startTime: NOW - 10 * DAY + 8 * 36e5,
    endTime: NOW - 10 * DAY + 9 * 36e5,
    totalAmount: 1500,
    coachProfile: SAMPLE_INSTRUCTORS.find((i) => i.id === "16"),
    reviewGiven: false
  },
  {
    id: "b6",
    studentId: "me",
    instructorId: "5",
    slotId: "s11",
    sessionMode: "offline",
    status: "cancelled",
    createdAt: NOW - 30 * DAY,
    notes: "",
    instructorName: "Arjun Singh",
    instructorPhoto: SAMPLE_INSTRUCTORS.find((i) => i.id === "5").photoUrl,
    category: "sports",
    startTime: NOW - 20 * DAY + 16 * 36e5,
    endTime: NOW - 20 * DAY + 17 * 36e5,
    totalAmount: 900,
    coachProfile: SAMPLE_INSTRUCTORS.find((i) => i.id === "5"),
    cancelReason: "Coach unavailable due to tournament schedule"
  }
];
const PAYMENT_HISTORY = [
  {
    id: "p1",
    date: new Date(NOW - 2 * DAY),
    coach: "Sunita Devi",
    type: "Yoga & Wellness",
    amount: 600,
    status: "Paid"
  },
  {
    id: "p2",
    date: new Date(NOW - 5 * DAY),
    coach: "Rajesh Kumar",
    type: "Academic",
    amount: 1200,
    status: "Paid"
  },
  {
    id: "p3",
    date: new Date(NOW - 14 * DAY),
    coach: "Ananya Iyer",
    type: "Music",
    amount: 900,
    status: "Paid"
  },
  {
    id: "p4",
    date: new Date(NOW - 21 * DAY),
    coach: "Karan Khanna",
    type: "Fitness & Gym",
    amount: 1500,
    status: "Paid"
  },
  {
    id: "p5",
    date: new Date(NOW - 30 * DAY),
    coach: "Arjun Singh",
    type: "Sports",
    amount: 900,
    status: "Refunded"
  }
];
function StarRating({
  value,
  onChange
}) {
  const [hovered, setHovered] = reactExports.useState(0);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      className: "transition-transform hover:scale-110",
      onMouseEnter: () => setHovered(n),
      onMouseLeave: () => setHovered(0),
      onClick: () => onChange(n),
      "aria-label": `Rate ${n} star`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Star,
        {
          className: `w-7 h-7 ${n <= (hovered || value) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`
        }
      )
    },
    n
  )) });
}
function StatusBadge({ status }) {
  const map = {
    confirmed: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    pending: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    completed: "bg-primary/10 text-primary border-primary/20",
    cancelled: "bg-destructive/10 text-destructive border-destructive/20"
  };
  const labels = {
    confirmed: "Confirmed",
    pending: "Pending",
    completed: "Completed",
    cancelled: "Cancelled"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full border ${map[status]}`,
      children: labels[status]
    }
  );
}
function ModeBadge({ mode }) {
  return mode === "online" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 border border-blue-500/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-3 h-3" }),
    " Online"
  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-600 border border-orange-500/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3" }),
    " Offline"
  ] });
}
function formatDateTime(ts) {
  const d = new Date(ts);
  return {
    date: d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric"
    }),
    time: d.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    })
  };
}
function UpcomingCard({
  booking,
  index,
  onCancel,
  onJoin
}) {
  const { date, time } = formatDateTime(booking.startTime);
  const [showCancel, setShowCancel] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": `session.item.${index}`,
        className: "group bg-card border border-border rounded-2xl p-5 flex flex-col sm:flex-row gap-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-14 h-14 ring-2 ring-border shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                AvatarImage,
                {
                  src: booking.instructorPhoto,
                  alt: booking.instructorName
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary font-bold", children: booking.instructorName.split(" ").map((n) => n[0]).join("") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground truncate", children: booking.instructorName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: CATEGORY_LABELS[booking.category] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: booking.status }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ModeBadge, { mode: booking.sessionMode })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 shrink-0 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 text-primary" }),
              date
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary" }),
              time,
              " • 1 hr"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 font-semibold text-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4 text-primary" }),
              "₹",
              booking.totalAmount
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-row sm:flex-col gap-2 shrink-0 justify-end", children: [
            booking.sessionMode === "online" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                className: "gap-1.5",
                onClick: () => onJoin(booking.id),
                "data-ocid": `session.join_button.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-4 h-4" }),
                  " Join Session"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "gap-1.5 text-destructive border-destructive/30 hover:bg-destructive/10",
                onClick: () => setShowCancel(true),
                "data-ocid": `session.cancel_button.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }),
                  " Cancel"
                ]
              }
            )
          ] })
        ]
      }
    ),
    booking.notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "-mt-3 ml-4 mr-4 mb-1 px-4 py-2 bg-muted/40 rounded-b-xl text-xs text-muted-foreground flex gap-2 items-start border border-t-0 border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-3.5 h-3.5 mt-0.5 shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: booking.notes })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showCancel, onOpenChange: setShowCancel, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "cancel.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Cancel this session?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogDescription, { children: [
          "Are you sure you want to cancel your session with",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: booking.instructorName }),
          " on ",
          date,
          "? Cancellations within 24 hours may not be eligible for a refund."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: () => setShowCancel(false),
            "data-ocid": "cancel.cancel_button",
            children: "Keep Session"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "destructive",
            onClick: () => {
              onCancel(booking.id);
              setShowCancel(false);
            },
            "data-ocid": "cancel.confirm_button",
            children: "Yes, Cancel"
          }
        )
      ] })
    ] }) })
  ] });
}
function CompletedCard({
  booking,
  index
}) {
  const { date, time } = formatDateTime(booking.startTime);
  const [showReview, setShowReview] = reactExports.useState(false);
  const [rating, setRating] = reactExports.useState(5);
  const [reviewText, setReviewText] = reactExports.useState("");
  const [submitted, setSubmitted] = reactExports.useState(booking.reviewGiven ?? false);
  function handleSubmitReview() {
    if (!reviewText.trim()) {
      ue.error("Please write a review.");
      return;
    }
    setSubmitted(true);
    setShowReview(false);
    ue.success("Review submitted! Thank you.");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": `completed.item.${index}`,
        className: "group bg-card border border-border rounded-2xl p-5 flex flex-col sm:flex-row gap-4 hover:shadow-md transition-all duration-200",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-14 h-14 ring-2 ring-border shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                AvatarImage,
                {
                  src: booking.instructorPhoto,
                  alt: booking.instructorName
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary font-bold", children: booking.instructorName.split(" ").map((n) => n[0]).join("") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: booking.instructorName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: CATEGORY_LABELS[booking.category] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: "completed" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ModeBadge, { mode: booking.sessionMode })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 shrink-0 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 text-primary" }),
              date
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary" }),
              time,
              " • 1 hr"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 font-semibold text-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4 text-primary" }),
              "₹",
              booking.totalAmount
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2 shrink-0 justify-center", children: submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-xs text-emerald-600 font-medium", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }),
            " Review Submitted"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "gap-1.5",
              onClick: () => setShowReview(true),
              "data-ocid": `completed.review_button.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4" }),
                " Leave a Review"
              ]
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showReview, onOpenChange: setShowReview, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "review.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Rate your session" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogDescription, { children: [
          "How was your experience with ",
          booking.instructorName,
          "?"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { value: rating, onChange: setRating }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "review-text", children: "Your Review" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              id: "review-text",
              rows: 4,
              placeholder: "Share your experience — what did you learn?",
              value: reviewText,
              onChange: (e) => setReviewText(e.target.value),
              "data-ocid": "review.textarea"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: () => setShowReview(false),
            "data-ocid": "review.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleSubmitReview,
            "data-ocid": "review.submit_button",
            children: "Submit Review"
          }
        )
      ] })
    ] }) })
  ] });
}
function CancelledCard({
  booking,
  index
}) {
  const { date, time } = formatDateTime(booking.startTime);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `cancelled.item.${index}`,
      className: "bg-card border border-border rounded-2xl p-5 flex flex-col sm:flex-row gap-4 opacity-80",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-14 h-14 ring-2 ring-border shrink-0 grayscale", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AvatarImage,
              {
                src: booking.instructorPhoto,
                alt: booking.instructorName
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { children: booking.instructorName.slice(0, 2) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: booking.instructorName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: CATEGORY_LABELS[booking.category] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 mt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: "cancelled" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ModeBadge, { mode: booking.sessionMode })
            ] }),
            booking.cancelReason && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-xs text-muted-foreground flex gap-1.5 items-start", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-3.5 h-3.5 mt-0.5 text-destructive shrink-0" }),
              booking.cancelReason
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 shrink-0 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4" }),
            date
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4" }),
            time
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 font-medium text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4" }),
            "₹",
            booking.totalAmount
          ] })
        ] })
      ]
    }
  );
}
function EmptyState({
  icon: Icon,
  title,
  description,
  cta,
  ctaLabel
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "sessions.empty_state",
      className: "flex flex-col items-center justify-center py-16 px-6 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-8 h-8 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-foreground mb-1", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs mb-5", children: description }),
        cta && ctaLabel && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: cta, "data-ocid": "sessions.empty_cta", children: ctaLabel })
      ]
    }
  );
}
function AuthGate({ onLogin }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center min-h-[60vh] px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "auth.gate_card",
      className: "bg-card border border-border rounded-2xl p-10 max-w-md w-full text-center shadow-lg",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-8 h-8 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground mb-2", children: "Sign in to view your sessions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Access your booking history, manage upcoming sessions, and track your learning progress." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            className: "w-full",
            size: "lg",
            onClick: onLogin,
            "data-ocid": "auth.login_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-4 h-4 mr-2" }),
              " Sign In with Internet Identity"
            ]
          }
        )
      ]
    }
  ) });
}
function PaymentsTab() {
  const total = PAYMENT_HISTORY.filter((p) => p.status === "Paid").reduce(
    (a, b) => a + b.amount,
    0
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Total Spent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-bold text-primary", children: [
          "₹",
          total.toLocaleString("en-IN")
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Sessions Paid" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground", children: PAYMENT_HISTORY.filter((p) => p.status === "Paid").length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4 col-span-2 sm:col-span-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Refunds" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground", children: PAYMENT_HISTORY.filter((p) => p.status === "Refunded").length })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-2xl overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", "data-ocid": "payments.table", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/40 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wide", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wide", children: "Coach" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wide hidden sm:table-cell", children: "Type" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-5 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wide", children: "Amount" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wide", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-5 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wide hidden md:table-cell", children: "Receipt" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: PAYMENT_HISTORY.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          "data-ocid": `payments.row.${i + 1}`,
          className: "border-b border-border last:border-0 hover:bg-muted/20 transition-colors",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-muted-foreground whitespace-nowrap", children: p.date.toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric"
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 font-medium text-foreground", children: p.coach }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-muted-foreground hidden sm:table-cell", children: p.type }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-5 py-3.5 text-right font-semibold tabular-nums", children: [
              "₹",
              p.amount.toLocaleString("en-IN")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full ${p.status === "Paid" ? "bg-emerald-500/10 text-emerald-600" : "bg-blue-500/10 text-blue-600"}`,
                children: p.status
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-right hidden md:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "gap-1.5 text-xs h-7",
                onClick: () => ue.info("Receipt downloading..."),
                "data-ocid": `payments.receipt_button.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5" }),
                  " PDF"
                ]
              }
            ) })
          ]
        },
        p.id
      )) })
    ] }) }) })
  ] });
}
const LEARNING_GOALS = [
  "Academic Excellence",
  "Fitness & Health",
  "Dance & Arts",
  "Music Mastery",
  "Sports Training",
  "Yoga & Mindfulness",
  "Career Growth",
  "Hobby Development"
];
function ProfileTab({ userEmail }) {
  const [name, setName] = reactExports.useState("Aryan Kapoor");
  const [phone, setPhone] = reactExports.useState("+91 98765 43210");
  const [city, setCity] = reactExports.useState("Mumbai");
  const [bio, setBio] = reactExports.useState(
    "Passionate learner exploring music, fitness, and academic excellence."
  );
  const [goals, setGoals] = reactExports.useState([
    "Academic Excellence",
    "Music Mastery"
  ]);
  const [saving, setSaving] = reactExports.useState(false);
  function toggleGoal(g) {
    setGoals(
      (prev) => prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]
    );
  }
  function handleSave() {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      ue.success("Profile saved successfully!");
    }, 1e3);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-6 space-y-6 max-w-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground text-base mb-0.5", children: "Personal Information" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Update your profile details and learning preferences." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "p-name", children: "Full Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "p-name",
            value: name,
            onChange: (e) => setName(e.target.value),
            "data-ocid": "profile.name_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "p-email", children: "Email Address" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "p-email",
            value: userEmail,
            disabled: true,
            className: "opacity-60",
            "data-ocid": "profile.email_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "p-phone", children: "Phone Number" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "p-phone",
            value: phone,
            onChange: (e) => setPhone(e.target.value),
            "data-ocid": "profile.phone_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "p-city", children: "City" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "p-city",
            value: city,
            onChange: (e) => setCity(e.target.value),
            "data-ocid": "profile.city_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2 space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "p-bio", children: "Bio" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "p-bio",
            rows: 3,
            value: bio,
            onChange: (e) => setBio(e.target.value),
            placeholder: "Tell coaches a bit about yourself...",
            "data-ocid": "profile.bio_textarea"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "mb-2 block", children: "Learning Goals" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: LEARNING_GOALS.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => toggleGoal(g),
          "data-ocid": "profile.goal_toggle",
          className: `text-xs px-3 py-1.5 rounded-full border font-medium transition-all ${goals.includes(g) ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground hover:border-primary/50"}`,
          children: g
        },
        g
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        onClick: handleSave,
        disabled: saving,
        "data-ocid": "profile.save_button",
        children: saving ? "Saving..." : "Save Changes"
      }
    ) })
  ] });
}
const SESSION_TABS = [
  { id: "upcoming", label: "Upcoming" },
  { id: "completed", label: "Completed" },
  { id: "cancelled", label: "Cancelled" }
];
function SessionsTab({
  onBrowse,
  onJoin
}) {
  const [activeTab, setActiveTab] = reactExports.useState("upcoming");
  const [bookings, setBookings] = reactExports.useState(MOCK_BOOKINGS);
  const upcoming = bookings.filter(
    (b) => b.status === "confirmed" || b.status === "pending"
  );
  const completed = bookings.filter((b) => b.status === "completed");
  const cancelled = bookings.filter((b) => b.status === "cancelled");
  function handleCancel(id) {
    setBookings(
      (prev) => prev.map(
        (b) => b.id === id ? {
          ...b,
          status: "cancelled",
          cancelReason: "Cancelled by student"
        } : b
      )
    );
    ue.success("Session cancelled successfully.");
  }
  const currentList = { upcoming, completed, cancelled }[activeTab];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 bg-muted/40 p-1 rounded-xl w-fit", children: SESSION_TABS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setActiveTab(t.id),
        "data-ocid": `sessions.${t.id}_tab`,
        className: `px-4 py-1.5 text-sm font-medium rounded-lg transition-all ${activeTab === t.id ? "bg-card shadow text-foreground" : "text-muted-foreground hover:text-foreground"}`,
        children: [
          t.label,
          t.id === "upcoming" && upcoming.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 text-xs bg-primary text-primary-foreground rounded-full px-1.5 py-0.5", children: upcoming.length })
        ]
      },
      t.id
    )) }),
    currentList.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: Calendar,
        title: activeTab === "upcoming" ? "No upcoming sessions" : activeTab === "completed" ? "No completed sessions" : "No cancelled sessions",
        description: activeTab === "upcoming" ? "Browse our expert coaches and book your first session!" : activeTab === "completed" ? "Your completed sessions will show up here." : "You haven't cancelled any sessions.",
        cta: activeTab === "upcoming" ? onBrowse : void 0,
        ctaLabel: "Browse Experts"
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      activeTab === "upcoming" && upcoming.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        UpcomingCard,
        {
          booking: b,
          index: i + 1,
          onCancel: handleCancel,
          onJoin
        },
        b.id
      )),
      activeTab === "completed" && completed.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(CompletedCard, { booking: b, index: i + 1 }, b.id)),
      activeTab === "cancelled" && cancelled.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(CancelledCard, { booking: b, index: i + 1 }, b.id))
    ] })
  ] });
}
const SIDE_ITEMS = [
  { id: "sessions", label: "My Sessions", icon: BookOpen },
  { id: "payments", label: "Payment History", icon: CreditCard },
  { id: "profile", label: "Profile Settings", icon: Settings }
];
function MySessionsPage() {
  var _a;
  const { isAuthenticated, isLoading, login } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = reactExports.useState("sessions");
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-4 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-60 rounded-2xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 rounded-2xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 rounded-2xl" })
      ] })
    ] }) });
  }
  if (!isAuthenticated) return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthGate, { onLogin: login });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-8", "data-ocid": "my_sessions.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground", children: "My Dashboard" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Manage your sessions, payments, and profile settings." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5 flex flex-col items-center text-center shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-20 h-20 ring-4 ring-primary/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                AvatarImage,
                {
                  src: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=200&h=200&fit=crop&crop=face",
                  alt: "Aryan Kapoor"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary text-primary-foreground font-bold text-lg", children: "AK" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-card" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-bold text-foreground", children: "Aryan Kapoor" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "aryan.kapoor@example.com" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-1 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3 h-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Member since Jan 2024" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 w-full text-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm", children: MOCK_BOOKINGS.filter((b) => b.status !== "cancelled").length }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Sessions" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm", children: "4.9" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Avg Rating" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm", children: "3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Coaches" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "bg-card border border-border rounded-2xl p-2 shadow-sm", children: SIDE_ITEMS.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab(item.id),
            "data-ocid": `sidebar.${item.id}_nav`,
            className: `w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === item.id ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "w-4 h-4" }),
              item.label,
              activeTab === item.id && /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 ml-auto" })
            ]
          },
          item.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5 shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3", children: "Quick Stats" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-4 h-4" }),
                " Online Sessions"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: MOCK_BOOKINGS.filter((b) => b.sessionMode === "online").length })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4" }),
                " Offline Sessions"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: MOCK_BOOKINGS.filter((b) => b.sessionMode === "offline").length })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-4 h-4" }),
                " Reviews Given"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: MOCK_BOOKINGS.filter((b) => b.reviewGiven).length })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold text-foreground", children: (_a = SIDE_ITEMS.find((s) => s.id === activeTab)) == null ? void 0 : _a.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Aryan Kapoor" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Student Account" })
            ] })
          ] }),
          activeTab === "sessions" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-1.5",
              onClick: () => navigate({ to: "/browse" }),
              "data-ocid": "sessions.browse_button",
              children: [
                "Browse Experts ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
              ]
            }
          )
        ] }),
        activeTab === "sessions" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          SessionsTab,
          {
            onBrowse: () => navigate({ to: "/browse" }),
            onJoin: (id) => navigate({
              to: "/session/$bookingId",
              params: { bookingId: id }
            })
          }
        ),
        activeTab === "payments" && /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentsTab, {}),
        activeTab === "profile" && /* @__PURE__ */ jsxRuntimeExports.jsx(ProfileTab, { userEmail: "aryan.kapoor@example.com" })
      ] })
    ] })
  ] });
}
export {
  MySessionsPage as default
};
