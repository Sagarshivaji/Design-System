export type ShadowValues = {
  x: number;
  y: number;
  blur: number;
  spread: number;
  opacity: number;
};

export type ElevationToken = {
  id: string;
  token: string;
  cssVariable: string;
  usage: string;
  shadow: ShadowValues;
  cssValue: string;
  darkCssValue: string;
};

const ELEVATION_DEFAULTS = [
  {
    id: "0",
    usage: "Flat surfaces",
    shadow: { x: 0, y: 0, blur: 0, spread: 0, opacity: 0 },
    cssValue: "none",
    darkCssValue: "none",
  },
  {
    id: "1",
    usage: "Subtle cards",
    shadow: { x: 0, y: 1, blur: 3, spread: -1, opacity: 0.08 },
    cssValue: "0 1px 3px -1px rgba(23, 44, 67, 0.08)",
    darkCssValue: "0 2px 6px -1px rgba(0, 0, 0, 0.28)",
  },
  {
    id: "2",
    usage: "Raised cards",
    shadow: { x: 0, y: 4, blur: 10, spread: -2, opacity: 0.12 },
    cssValue: "0 4px 10px -2px rgba(23, 44, 67, 0.12)",
    darkCssValue: "0 5px 14px -2px rgba(0, 0, 0, 0.36)",
  },
  {
    id: "3",
    usage: "Dropdowns and popovers",
    shadow: { x: 0, y: 8, blur: 20, spread: -4, opacity: 0.16 },
    cssValue: "0 8px 20px -4px rgba(23, 44, 67, 0.16)",
    darkCssValue: "0 9px 24px -4px rgba(0, 0, 0, 0.44)",
  },
  {
    id: "4",
    usage: "Sticky navigation",
    shadow: { x: 0, y: 10, blur: 24, spread: -5, opacity: 0.18 },
    cssValue: "0 10px 24px -5px rgba(23, 44, 67, 0.18)",
    darkCssValue: "0 11px 28px -5px rgba(0, 0, 0, 0.5)",
  },
  {
    id: "5",
    usage: "Dialogs and modals",
    shadow: { x: 0, y: 18, blur: 42, spread: -10, opacity: 0.22 },
    cssValue: "0 18px 42px -10px rgba(23, 44, 67, 0.22)",
    darkCssValue: "0 20px 48px -10px rgba(0, 0, 0, 0.58)",
  },
] as const;

export const ELEVATION_SCALE: ElevationToken[] = ELEVATION_DEFAULTS.map((elevation) => ({
  ...elevation,
  token: `elevation.${elevation.id}`,
  cssVariable: `--elevation-${elevation.id}`,
}));

export const SHADOW_CONTROL_LIMITS = {
  x: { min: -16, max: 16, step: 1 },
  y: { min: -4, max: 32, step: 1 },
  blur: { min: 0, max: 48, step: 1 },
  spread: { min: -16, max: 16, step: 1 },
  opacity: { min: 0, max: 0.6, step: 0.01 },
} as const;

export const SHADOW_COLORS = {
  light: "23, 44, 67",
  dark: "0, 0, 0",
} as const;

export const ELEVATION_COMPONENT_MAPPINGS = [
  { name: "Page surfaces", token: "elevation.0", description: "Keep the main canvas flat and uncluttered." },
  { name: "Cards", token: "elevation.1", description: "Use subtle depth to distinguish a contained surface." },
  { name: "Raised cards", token: "elevation.2", description: "Add emphasis to interactive or selected cards." },
  { name: "Dropdowns", token: "elevation.3", description: "Separate floating menus from surrounding content." },
  { name: "Sticky navigation", token: "elevation.4", description: "Mark persistent navigation above scrolling content." },
  { name: "Modals", token: "elevation.5", description: "Give focused dialogs the highest surface elevation." },
] as const;

export const Z_INDEX_TOKENS = [
  { token: "z-index.base", value: 0, layer: "Base content", description: "Default document and page surfaces." },
  { token: "z-index.dropdown", value: 100, layer: "Dropdown", description: "Menus and popovers above local content." },
  { token: "z-index.sticky", value: 200, layer: "Sticky", description: "Persistent headers and navigation." },
  { token: "z-index.overlay", value: 300, layer: "Overlay", description: "Scrims and non-modal page overlays." },
  { token: "z-index.modal", value: 400, layer: "Modal", description: "Dialog surfaces and modal content." },
  { token: "z-index.toast", value: 500, layer: "Toast", description: "Temporary system feedback." },
  { token: "z-index.tooltip", value: 600, layer: "Tooltip", description: "Contextual help above other floating UI." },
] as const;

export const ELEVATION_LAYERS = [
  { name: "Background", token: "elevation.0", zIndex: "z-index.base", description: "Canvas and page background." },
  { name: "Content surfaces", token: "elevation.1", zIndex: "z-index.base", description: "Cards and grouped content." },
  { name: "Floating elements", token: "elevation.3", zIndex: "z-index.dropdown", description: "Dropdowns, menus and popovers." },
  { name: "Sticky navigation", token: "elevation.4", zIndex: "z-index.sticky", description: "Pinned headers above scrollable content." },
  { name: "Overlays", token: "elevation.4", zIndex: "z-index.overlay", description: "Scrims that focus attention." },
  { name: "Modal layers", token: "elevation.5", zIndex: "z-index.modal", description: "Dialogs above the overlay." },
] as const;

export const ELEVATION_THEME_PREVIEW = {
  light: {
    name: "Light",
    background: "#F6F8FB",
    surface: "#FFFFFF",
    text: "#172C43",
    muted: "#68758A",
    border: "#E2E8F0",
  },
  dark: {
    name: "Dark",
    background: "#111B25",
    surface: "#1B2835",
    text: "#EDF3F8",
    muted: "#AAB6C4",
    border: "#2A3A4B",
  },
} as const;

export const ELEVATION_DO_DONT = {
  do: [
    "Use approved elevation tokens.",
    "Maintain a consistent stacking order.",
    "Use elevation to communicate interaction and hierarchy.",
  ],
  dont: [
    "Apply random shadows.",
    "Use excessive blur.",
    "Create conflicting z-index values.",
    "Depend only on shadows for visual separation.",
  ],
} as const;

export const ELEVATION_CODE_EXAMPLES = [
  {
    title: "CSS",
    description: "Apply a shared elevation custom property.",
    code: `.card {\n  box-shadow: var(--elevation-1);\n}`,
  },
  {
    title: "React",
    description: "Use the token variable rather than an inline shadow value.",
    code: `const elevation = "var(--elevation-2)";\n\n<Card style={{ boxShadow: elevation }} />`,
  },
] as const;
