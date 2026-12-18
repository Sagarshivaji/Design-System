export type IconSizeToken = {
  id: string;
  token: string;
  cssVariable: string;
  value: number;
  cssValue: string;
};

const ICON_SIZE_DEFAULTS = [
  { id: "xs", value: 12 },
  { id: "sm", value: 16 },
  { id: "md", value: 20 },
  { id: "lg", value: 24 },
  { id: "xl", value: 32 },
  { id: "2xl", value: 40 },
] as const;

export const ICON_SIZE_SCALE: IconSizeToken[] = ICON_SIZE_DEFAULTS.map((size) => ({
  ...size,
  token: `icon.size.${size.id}`,
  cssVariable: `--icon-size-${size.id}`,
  cssValue: `${size.value}px`,
}));

export const ICON_STROKE = {
  default: 2,
  active: 2.25,
  disabledOpacity: 0.45,
  lineCap: "round",
  lineJoin: "round",
} as const;

export const ICON_SOURCE = {
  name: "Lucide",
  packageName: "lucide-react",
  sourceKey: "lucide",
} as const;

export const ICON_PLAYGROUND_DEFAULTS = {
  size: "md",
  color: "#2563EB",
  theme: "light",
} as const;

export const ICON_COLOR_OPTIONS = [
  { name: "Brand blue", value: "#2563EB" },
  { name: "Success", value: "#15803D" },
  { name: "Warning", value: "#B45309" },
  { name: "Error", value: "#DC2626" },
  { name: "Violet", value: "#7C3AED" },
  { name: "Neutral", value: "#64748B" },
] as const;

export const ICON_PRINCIPLES = [
  { title: "Clarity", description: "Choose icons with recognizable, unambiguous meanings." },
  { title: "Consistency", description: "Use a consistent visual style, stroke and proportion." },
  { title: "Simplicity", description: "Prefer simple forms that remain legible at their intended size." },
  { title: "Accessibility", description: "Give meaningful interactive icons an accessible name." },
  { title: "Purpose", description: "Use icons to support information and actions, not as unnecessary decoration." },
] as const;

export const ICON_USAGE_EXAMPLES = [
  { title: "Inside buttons", description: "Pair an icon with a clear action label when space allows.", token: "icon.size.sm" },
  { title: "Icon-only buttons", description: "Provide an accessible name and a visible focus indicator.", token: "icon.size.md" },
  { title: "Beside text", description: "Use a decorative icon to reinforce a nearby label.", token: "icon.size.sm" },
  { title: "Navigation", description: "Keep icon meaning and placement consistent across destinations.", token: "icon.size.md" },
  { title: "Status badges", description: "Pair the symbol with text; never communicate status by color alone.", token: "icon.size.xs" },
  { title: "Tables and dashboards", description: "Use icons sparingly to support scanning and avoid visual noise.", token: "icon.size.sm" },
] as const;

export const ICON_ACCESSIBILITY_GUIDELINES = [
  "Interactive icons need an accessible name, usually through the control's aria-label.",
  "Hide decorative icons from assistive technology with aria-hidden=\"true\".",
  "Never rely only on color to communicate meaning; include a label or another visual cue.",
  "Avoid ambiguous icons without a supporting text label or tooltip.",
] as const;

export const ICON_DO_DONT = {
  do: [
    "Use recognizable icons from the approved icon source.",
    "Keep size, stroke and alignment consistent.",
    "Add accessible names to icon-only controls.",
  ],
  dont: [
    "Use icons as the only cue for an unclear action.",
    "Mix unrelated icon styles or stroke weights.",
    "Use color alone to communicate status.",
  ],
} as const;
