export type RadiusToken = {
  id: string;
  token: string;
  cssVariable: string;
  value: number;
  cssValue: string;
  usage: string;
};

const RADIUS_DEFAULTS = [
  { id: "none", value: 0, usage: "Square corners" },
  { id: "xs", value: 2, usage: "Subtle corner treatment" },
  { id: "sm", value: 4, usage: "Compact controls" },
  { id: "md", value: 8, usage: "Default component radius" },
  { id: "lg", value: 12, usage: "Large surfaces and dialogs" },
  { id: "xl", value: 16, usage: "Emphasized surfaces" },
  { id: "2xl", value: 24, usage: "Large display surfaces" },
  { id: "3xl", value: 32, usage: "Oversized feature surfaces" },
  { id: "full", value: 9999, usage: "Circular and pill shapes" },
] as const;

export const RADIUS_SCALE: RadiusToken[] = RADIUS_DEFAULTS.map((radius) => ({
  ...radius,
  token: `radius.${radius.id}`,
  cssVariable: `--radius-${radius.id}`,
  cssValue: `${radius.value}px`,
}));

export const RADIUS_CUSTOMIZATION = {
  minimum: 0,
  maximum: 48,
  step: 1,
  defaultValue: 8,
} as const;

export type RadiusComponentMapping = {
  name: string;
  recommendation: string;
  tokenNames: string[];
  previewToken: string;
  note: string;
  shape?: "drawer" | "circle" | "pill";
};

export const RADIUS_COMPONENT_MAPPINGS: RadiusComponentMapping[] = [
  {
    name: "Buttons",
    recommendation: "Small to medium radius",
    tokenNames: ["radius.sm", "radius.md"],
    previewToken: "radius.sm",
    note: "Keep interactive controls consistent within a product.",
  },
  {
    name: "Input fields",
    recommendation: "Small to medium radius",
    tokenNames: ["radius.sm", "radius.md"],
    previewToken: "radius.sm",
    note: "Match related form controls and buttons.",
  },
  {
    name: "Cards",
    recommendation: "Medium to large radius",
    tokenNames: ["radius.md", "radius.lg"],
    previewToken: "radius.md",
    note: "Use a radius that feels proportional to the surface.",
  },
  {
    name: "Modals",
    recommendation: "Large radius",
    tokenNames: ["radius.lg"],
    previewToken: "radius.lg",
    note: "Apply the same treatment across dialog surfaces.",
  },
  {
    name: "Drawers",
    recommendation: "Large radius on exposed edges",
    tokenNames: ["radius.lg"],
    previewToken: "radius.lg",
    note: "Round only the edges that meet the page canvas.",
    shape: "drawer",
  },
  {
    name: "Avatars",
    recommendation: "Full radius",
    tokenNames: ["radius.full"],
    previewToken: "radius.full",
    note: "Use full radius for circular avatar crops.",
    shape: "circle",
  },
  {
    name: "Pills and badges",
    recommendation: "Full radius where appropriate",
    tokenNames: ["radius.full"],
    previewToken: "radius.full",
    note: "Reserve pill shapes for compact labels and status markers.",
    shape: "pill",
  },
];

export const RADIUS_GUIDELINES = [
  "Use consistent radius tokens across related components.",
  "Choose a radius proportional to the size and purpose of the component.",
  "Avoid excessive rounding on large surfaces.",
  "Use full radius for circular or pill-shaped elements.",
  "Maintain consistent corner treatments across brand themes.",
] as const;

export const RADIUS_DO_DONT = {
  do: [
    "Use predefined radius tokens.",
    "Maintain consistent corner treatments.",
    "Use full radius intentionally.",
  ],
  dont: [
    "Apply random radius values.",
    "Mix inconsistent corner styles.",
    "Overuse fully rounded cards and buttons.",
  ],
} as const;

export const RADIUS_CODE_EXAMPLES = [
  {
    title: "CSS",
    description: "Use the shared radius custom property in component styles.",
    code: `.card {\n  border-radius: var(--radius-md);\n}`,
  },
  {
    title: "React",
    description: "Reference the token variable in a component style.",
    code: `const radius = "var(--radius-md)";\n\n<Card style={{ borderRadius: radius }} />`,
  },
] as const;
