export type MotionDuration = {
  id: string;
  token: string;
  cssVariable: string;
  value: number;
  cssValue: string;
  usage: string;
};

const MOTION_DURATION_DEFAULTS = [
  { id: "instant", value: 0, usage: "No animation" },
  { id: "fast", value: 100, usage: "Small state changes" },
  { id: "quick", value: 150, usage: "Hover and focus" },
  { id: "normal", value: 200, usage: "Standard transitions" },
  { id: "moderate", value: 300, usage: "Drawers and panels" },
  { id: "slow", value: 500, usage: "Larger transitions" },
] as const;

export const MOTION_DURATIONS: MotionDuration[] = MOTION_DURATION_DEFAULTS.map((duration) => ({
  ...duration,
  token: `motion.duration.${duration.id}`,
  cssVariable: `--motion-duration-${duration.id}`,
  cssValue: `${duration.value}ms`,
}));

export type MotionEasing = {
  id: string;
  token: string;
  cssVariable: string;
  name: string;
  cssValue: string;
  description: string;
  controlPoints: [number, number, number, number];
};

export const MOTION_EASINGS: MotionEasing[] = [
  {
    id: "linear",
    token: "motion.ease.linear",
    cssVariable: "--motion-ease-linear",
    name: "Linear",
    cssValue: "linear",
    description: "Constant movement from start to finish.",
    controlPoints: [0, 0, 1, 1],
  },
  {
    id: "ease",
    token: "motion.ease.ease",
    cssVariable: "--motion-ease-ease",
    name: "Ease",
    cssValue: "ease",
    description: "A general-purpose curve for simple transitions.",
    controlPoints: [0.25, 0.1, 0.25, 1],
  },
  {
    id: "in",
    token: "motion.ease.in",
    cssVariable: "--motion-ease-in",
    name: "Ease-in",
    cssValue: "ease-in",
    description: "Accelerates into movement.",
    controlPoints: [0.42, 0, 1, 1],
  },
  {
    id: "out",
    token: "motion.ease.out",
    cssVariable: "--motion-ease-out",
    name: "Ease-out",
    cssValue: "ease-out",
    description: "Slows at the end of movement.",
    controlPoints: [0, 0, 0.58, 1],
  },
  {
    id: "standard",
    token: "motion.ease.standard",
    cssVariable: "--motion-ease-standard",
    name: "Ease-in-out",
    cssValue: "ease-in-out",
    description: "Starts and finishes smoothly for balanced transitions.",
    controlPoints: [0.42, 0, 0.58, 1],
  },
];

export type MotionPattern = {
  id: string;
  title: string;
  description: string;
  durationId: string;
  easingId: string;
  animationName: string;
  exitAnimationName?: string;
};

export const MOTION_PATTERNS: MotionPattern[] = [
  { id: "hover-focus", title: "Hover and focus", description: "Use a quick color or outline response to confirm an interactive target.", durationId: "quick", easingId: "out", animationName: "motion-fade" },
  { id: "button", title: "Button feedback", description: "Give a subtle pressed response without delaying the action.", durationId: "fast", easingId: "out", animationName: "motion-press" },
  { id: "dropdown", title: "Dropdown", description: "Reveal and dismiss a menu with a short fade and small vertical movement.", durationId: "normal", easingId: "out", animationName: "motion-dropdown", exitAnimationName: "motion-dropdown-exit" },
  { id: "modal", title: "Modal", description: "Bring a dialog into focus and dismiss it with restrained scale and opacity.", durationId: "moderate", easingId: "out", animationName: "motion-modal", exitAnimationName: "motion-modal-exit" },
  { id: "drawer", title: "Drawer and sidebar", description: "Slide a panel in and out from its edge while preserving orientation.", durationId: "moderate", easingId: "standard", animationName: "motion-drawer", exitAnimationName: "motion-drawer-exit" },
  { id: "tooltip", title: "Tooltip", description: "Show and dismiss contextual help quickly, without obstructing the task.", durationId: "quick", easingId: "out", animationName: "motion-tooltip", exitAnimationName: "motion-tooltip-exit" },
  { id: "tabs", title: "Tabs", description: "Use a brief indicator movement to reinforce the active tab.", durationId: "quick", easingId: "standard", animationName: "motion-tabs" },
  { id: "accordion", title: "Accordion", description: "Expand or collapse content with a controlled height and opacity change.", durationId: "normal", easingId: "standard", animationName: "motion-accordion", exitAnimationName: "motion-accordion-exit" },
  { id: "toast", title: "Toast notification", description: "Enter from the edge and dismiss after feedback has been understood.", durationId: "moderate", easingId: "out", animationName: "motion-toast", exitAnimationName: "motion-toast-exit" },
  { id: "loading", title: "Loading indicator", description: "Use a calm, continuous indicator while work is in progress.", durationId: "slow", easingId: "linear", animationName: "motion-spin" },
  { id: "skeleton", title: "Skeleton loading", description: "Use a low-contrast shimmer sparingly to suggest pending content.", durationId: "slow", easingId: "standard", animationName: "motion-shimmer" },
  { id: "page", title: "Page transition", description: "Keep navigation transitions in and out subtle so content remains the focus.", durationId: "moderate", easingId: "standard", animationName: "motion-page", exitAnimationName: "motion-page-exit" },
];

export const MOTION_PRINCIPLES = [
  { title: "Purposeful", description: "Every animation should communicate a state change, relationship or response." },
  { title: "Subtle", description: "Avoid unnecessary or distracting movement." },
  { title: "Consistent", description: "Use shared durations and easing curves across products." },
  { title: "Responsive", description: "Keep movement smooth and predictable across devices." },
  { title: "Accessible", description: "Respect reduced-motion preferences and provide calmer alternatives." },
  { title: "Performance", description: "Prefer efficient properties that do not compromise usability." },
] as const;

export const MOTION_ACCESSIBILITY_GUIDELINES = [
  "Respect the prefers-reduced-motion system preference.",
  "Avoid excessive movement, flashing and large parallax effects.",
  "Never communicate important information through animation alone.",
  "Provide reduced-motion alternatives, such as an immediate state change or a brief fade.",
  "Avoid animations that interfere with reading, focus or task completion.",
] as const;

export const MOTION_PERFORMANCE_GUIDELINES = [
  "Prefer transform and opacity, which are generally more efficient to animate.",
  "Avoid unnecessary layout-triggering animations such as animating width, height or position.",
  "Keep animations short and purposeful.",
  "Avoid animating too many elements simultaneously.",
  "Test motion on lower-powered devices and with real content.",
] as const;

export const MOTION_PLAYGROUND_DEFAULTS = {
  patternId: "button",
  durationId: "normal",
  durationMinimum: 0,
  durationMaximum: 500,
  durationStep: 10,
  easingId: "standard",
  theme: "light",
  comparisonDurationId: "normal",
} as const;

export const MOTION_PREVIEW_DURATIONS = {
  spinner: "var(--motion-duration-slow)",
  skeleton: "calc(var(--motion-duration-slow) * 3)",
} as const;

export const MOTION_CODE_EXAMPLES = [
  {
    title: "Token-based transition",
    code: `.button {\n  transition:\n    background-color var(--motion-duration-fast) var(--motion-ease-ease),\n    transform var(--motion-duration-fast) var(--motion-ease-ease);\n}`,
  },
  {
    title: "Reduced-motion alternative",
    code: `@media (prefers-reduced-motion: reduce) {\n  *,\n  *::before,\n  *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}`,
  },
] as const;
