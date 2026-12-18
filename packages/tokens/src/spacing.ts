export type SpacingToken = {
  step: number;
  token: string;
  cssVariable: string;
  value: number;
  cssValue: string;
};

export const SPACING_BASE_UNIT_PX = 4;

export const STANDARD_SPACING_STEPS = [
  0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24,
] as const;

export function createSpacingScale(
  baseUnitPx = SPACING_BASE_UNIT_PX,
  steps: readonly number[] = STANDARD_SPACING_STEPS,
): SpacingToken[] {
  return steps.map((step) => {
    const value = step * baseUnitPx;
    return {
      step,
      token: `spacing.${step}`,
      cssVariable: `--spacing-${step}`,
      value,
      cssValue: `${value}px`,
    };
  });
}

export const SPACING_SCALE = createSpacingScale();

export const SPACING_APPLICATIONS = [
  {
    title: "Button padding",
    token: "spacing.1 / spacing.3",
    css: "padding: var(--spacing-1) var(--spacing-3);",
    description: "Compact vertical padding with a comfortable horizontal hit area.",
    kind: "button",
    steps: [1, 3],
  },
  {
    title: "Input padding",
    token: "spacing.2 / spacing.3",
    css: "padding: var(--spacing-2) var(--spacing-3);",
    description: "Keep field content aligned and easy to scan.",
    kind: "input",
    steps: [2, 3],
  },
  {
    title: "Card padding",
    token: "spacing.4",
    css: "padding: var(--spacing-4);",
    description: "Provide breathing room around related content.",
    kind: "card",
    steps: [4],
  },
  {
    title: "Form field gap",
    token: "spacing.4",
    css: "gap: var(--spacing-4);",
    description: "Separate labels, controls and helper text consistently.",
    kind: "form",
    steps: [4],
  },
  {
    title: "Table cell padding",
    token: "spacing.2 / spacing.3",
    css: "padding: var(--spacing-2) var(--spacing-3);",
    description: "Balance readable rows with information density.",
    kind: "table",
    steps: [2, 3],
  },
  {
    title: "Section spacing",
    token: "spacing.12",
    css: "margin-block-start: var(--spacing-12);",
    description: "Create clear separation between major content groups.",
    kind: "section",
    steps: [12],
  },
  {
    title: "Page margins",
    token: "spacing.6",
    css: "padding-inline: var(--spacing-6);",
    description: "Give page content a consistent edge inset.",
    kind: "page",
    steps: [6],
  },
  {
    title: "Sidebar spacing",
    token: "spacing.2",
    css: "gap: var(--spacing-2);",
    description: "Group related navigation links without crowding.",
    kind: "sidebar",
    steps: [2],
  },
] as const;

export const LAYOUT_SPACING_GUIDELINES = [
  {
    title: "Internal component spacing",
    token: "spacing.2 – spacing.4",
    description: "Use compact tokens for icon-to-label relationships, control padding and tightly related content.",
    steps: [2, 3, 4],
  },
  {
    title: "Between-component spacing",
    token: "spacing.4 – spacing.8",
    description: "Use a consistent medium gap between sibling components in a group.",
    steps: [4, 6, 8],
  },
  {
    title: "Section spacing",
    token: "spacing.8 – spacing.16",
    description: "Increase separation between distinct content sections to strengthen hierarchy.",
    steps: [8, 12, 16],
  },
  {
    title: "Container spacing",
    token: "spacing.4 – spacing.8",
    description: "Use shared container insets to align content across cards, panels and layouts.",
    steps: [4, 6, 8],
  },
  {
    title: "Page-level spacing",
    token: "spacing.6 – spacing.16",
    description: "Apply responsive page insets and generous margins around major experiences.",
    steps: [6, 8, 12, 16],
  },
] as const;

export const RESPONSIVE_SPACING_GUIDANCE = [
  { name: "Desktop", width: "≥ 1024px", pageInset: 8, sectionGap: 16 },
  { name: "Tablet", width: "768–1023px", pageInset: 6, sectionGap: 12 },
  { name: "Mobile", width: "< 768px", pageInset: 4, sectionGap: 8 },
] as const;

export const SPACING_CODE_EXAMPLES = [1, 2, 3, 4, 6, 8, 12, 16] as const;
