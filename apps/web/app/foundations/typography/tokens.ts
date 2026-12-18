export type FontFamilyId = "primary" | "secondary" | "monospace";

export type FontFamilyToken = {
  id: FontFamilyId;
  name: string;
  token: string;
  cssValue: string;
  purpose: string;
};

export const FONT_FAMILIES: Record<FontFamilyId, FontFamilyToken> = {
  primary: {
    id: "primary",
    name: "Inter",
    token: "font.family.primary",
    cssValue: 'Inter, "Segoe UI", system-ui, sans-serif',
    purpose: "Primary interface and product typography",
  },
  secondary: {
    id: "secondary",
    name: "System sans-serif",
    token: "font.family.secondary",
    cssValue: '"Segoe UI", Arial, sans-serif',
    purpose: "Fallback and system-native UI",
  },
  monospace: {
    id: "monospace",
    name: "System monospace",
    token: "font.family.monospace",
    cssValue: 'ui-monospace, "SFMono-Regular", Consolas, monospace',
    purpose: "Code, identifiers and technical values",
  },
};

export type TypeStyle = {
  id: string;
  name: string;
  token: string;
  family: FontFamilyId;
  fontSize: string;
  fontWeight: number;
  lineHeight: string;
  letterSpacing: string;
  preview: string;
  responsive?: {
    desktop: string;
    tablet: string;
    mobile: string;
  };
};

export const TYPE_SCALE: TypeStyle[] = [
  {
    id: "display-large",
    name: "Display Large",
    token: "font.size.display.large",
    family: "primary",
    fontSize: "56px",
    fontWeight: 700,
    lineHeight: "1.08",
    letterSpacing: "-0.04em",
    preview: "Ideas made clear.",
    responsive: { desktop: "56px", tablet: "48px", mobile: "40px" },
  },
  {
    id: "display-medium",
    name: "Display Medium",
    token: "font.size.display.medium",
    family: "primary",
    fontSize: "48px",
    fontWeight: 700,
    lineHeight: "1.1",
    letterSpacing: "-0.035em",
    preview: "Build with clarity.",
    responsive: { desktop: "48px", tablet: "40px", mobile: "36px" },
  },
  {
    id: "display-small",
    name: "Display Small",
    token: "font.size.display.small",
    family: "primary",
    fontSize: "40px",
    fontWeight: 700,
    lineHeight: "1.12",
    letterSpacing: "-0.03em",
    preview: "Designed to scale.",
    responsive: { desktop: "40px", tablet: "36px", mobile: "32px" },
  },
  {
    id: "heading-1",
    name: "Heading 1",
    token: "font.size.heading.h1",
    family: "primary",
    fontSize: "36px",
    fontWeight: 700,
    lineHeight: "1.2",
    letterSpacing: "-0.025em",
    preview: "A clear page heading",
    responsive: { desktop: "36px", tablet: "32px", mobile: "30px" },
  },
  {
    id: "heading-2",
    name: "Heading 2",
    token: "font.size.heading.h2",
    family: "primary",
    fontSize: "30px",
    fontWeight: 600,
    lineHeight: "1.25",
    letterSpacing: "-0.02em",
    preview: "A useful section heading",
    responsive: { desktop: "30px", tablet: "28px", mobile: "26px" },
  },
  {
    id: "heading-3",
    name: "Heading 3",
    token: "font.size.heading.h3",
    family: "primary",
    fontSize: "24px",
    fontWeight: 600,
    lineHeight: "1.3",
    letterSpacing: "-0.015em",
    preview: "A supporting heading",
    responsive: { desktop: "24px", tablet: "22px", mobile: "20px" },
  },
  {
    id: "heading-4",
    name: "Heading 4",
    token: "font.size.heading.h4",
    family: "primary",
    fontSize: "20px",
    fontWeight: 600,
    lineHeight: "1.35",
    letterSpacing: "-0.01em",
    preview: "A compact heading",
    responsive: { desktop: "20px", tablet: "19px", mobile: "18px" },
  },
  {
    id: "body-large",
    name: "Body Large",
    token: "font.size.body.large",
    family: "primary",
    fontSize: "18px",
    fontWeight: 400,
    lineHeight: "1.65",
    letterSpacing: "0",
    preview: "Readable text makes complex ideas easier to understand.",
  },
  {
    id: "body-medium",
    name: "Body Medium",
    token: "font.size.body.medium",
    family: "primary",
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "1.6",
    letterSpacing: "0",
    preview: "Use consistent body copy for everyday product experiences.",
  },
  {
    id: "body-small",
    name: "Body Small",
    token: "font.size.body.small",
    family: "primary",
    fontSize: "14px",
    fontWeight: 400,
    lineHeight: "1.55",
    letterSpacing: "0",
    preview: "Supporting copy stays clear and comfortably readable.",
  },
  {
    id: "label-large",
    name: "Label Large",
    token: "font.size.label.large",
    family: "primary",
    fontSize: "14px",
    fontWeight: 600,
    lineHeight: "1.35",
    letterSpacing: "0.01em",
    preview: "FORM LABEL",
  },
  {
    id: "label-medium",
    name: "Label Medium",
    token: "font.size.label.medium",
    family: "primary",
    fontSize: "12px",
    fontWeight: 600,
    lineHeight: "1.35",
    letterSpacing: "0.015em",
    preview: "Navigation item",
  },
  {
    id: "label-small",
    name: "Label Small",
    token: "font.size.label.small",
    family: "primary",
    fontSize: "11px",
    fontWeight: 600,
    lineHeight: "1.3",
    letterSpacing: "0.02em",
    preview: "COMPACT LABEL",
  },
  {
    id: "caption",
    name: "Caption",
    token: "font.size.caption",
    family: "primary",
    fontSize: "12px",
    fontWeight: 400,
    lineHeight: "1.4",
    letterSpacing: "0.005em",
    preview: "A concise caption for additional context.",
  },
];

export const FONT_WEIGHTS = [
  { name: "Regular", value: 400, token: "font.weight.regular" },
  { name: "Medium", value: 500, token: "font.weight.medium" },
  { name: "Semibold", value: 600, token: "font.weight.semibold" },
  { name: "Bold", value: 700, token: "font.weight.bold" },
] as const;

export const FONT_WEIGHT_SENTENCE = "Clear type makes every interaction easier.";

export const FONT_METRICS = {
  lineHeight: {
    normal: { token: "font.line-height.normal", value: "1.5" },
    tight: { token: "font.line-height.tight", value: "1.2" },
    reading: { token: "font.line-height.reading", value: "1.65" },
  },
  letterSpacing: {
    tight: { token: "font.letter-spacing.tight", value: "-0.02em" },
    normal: { token: "font.letter-spacing.normal", value: "0" },
    wide: { token: "font.letter-spacing.wide", value: "0.04em" },
  },
};

export const CUSTOM_FONT_TOKENS = {
  weight: "font.weight.custom",
  lineHeight: "font.line-height.custom",
} as const;

export const RESPONSIVE_BREAKPOINTS = [
  { name: "Desktop", width: "≥ 1024px", note: "Full scale and comfortable line lengths." },
  { name: "Tablet", width: "768–1023px", note: "Reduce display sizes while preserving hierarchy." },
  { name: "Mobile", width: "< 768px", note: "Use compact headings and avoid horizontal overflow." },
];

export const PLAYGROUND_DEFAULTS = {
  sample: "The quick brown fox jumps over the lazy dog.",
  fontSize: 16,
  fontWeight: 400,
  lineHeight: 1.6,
  family: "primary" as FontFamilyId,
  styleId: "body-medium",
};
