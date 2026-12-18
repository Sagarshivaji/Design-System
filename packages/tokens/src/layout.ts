import { SPACING_SCALE } from "./spacing";

export const GRID_SYSTEM = {
  defaultColumns: 12,
  columnOptions: [1, 2, 3, 4, 6, 8, 12] as const,
  gutterStep: 4,
  outerMarginStep: 6,
  defaultContainerWidth: 1200,
  minimumContainerWidth: 640,
  maximumContainerWidth: 1600,
  containerWidthStep: 40,
  previewBorderWidth: 1,
} as const;

export const GRID_GUTTER_OPTIONS = SPACING_SCALE;

export const LAYOUT_BREAKPOINTS = [
  { id: "mobile", name: "Mobile", range: "0–767px", min: 0, max: 767, previewWidth: 375 },
  { id: "tablet", name: "Tablet", range: "768–1023px", min: 768, max: 1023, previewWidth: 768 },
  { id: "desktop", name: "Desktop", range: "1024–1439px", min: 1024, max: 1439, previewWidth: 1360 },
  { id: "large-desktop", name: "Large desktop", range: "1440px and above", min: 1440, max: null, previewWidth: 1600 },
] as const;

export const GRID_CSS_VARIABLES = [
  { name: "--grid-columns", value: String(GRID_SYSTEM.defaultColumns) },
  { name: "--grid-gutter", value: `var(--spacing-${GRID_SYSTEM.gutterStep})` },
  { name: "--grid-outer-margin", value: `var(--spacing-${GRID_SYSTEM.outerMarginStep})` },
  { name: "--container-max", value: `${GRID_SYSTEM.defaultContainerWidth}px` },
  { name: "--container-fixed", value: "960px" },
  { name: "--container-wide", value: "1440px" },
] as const;

export const CONTAINER_PATTERNS = [
  {
    id: "full-width",
    name: "Full-width container",
    description: "Use when content should span the available viewport, such as a data-heavy canvas.",
    width: "100%",
    maxWidth: "100%",
    alignment: "stretch",
    preview: "full",
    css: "width: 100%;",
  },
  {
    id: "fixed-width",
    name: "Fixed-width container",
    description: "Use for fixed-size work areas when a stable canvas is part of the task.",
    width: "var(--container-fixed)",
    maxWidth: "100%",
    alignment: "center",
    preview: "fixed",
    css: "width: min(100%, var(--container-fixed));",
  },
  {
    id: "centered",
    name: "Centered container",
    description: "Use a shared maximum width and automatic side margins for editorial content.",
    width: "100%",
    maxWidth: "var(--container-max)",
    alignment: "center",
    preview: "centered",
    css: "width: 100%; max-width: var(--container-max); margin-inline: auto;",
  },
  {
    id: "fluid",
    name: "Fluid container",
    description: "Use when content should grow with the viewport while preserving responsive insets.",
    width: "100%",
    maxWidth: "100%",
    alignment: "fluid",
    preview: "fluid",
    css: "width: 100%; padding-inline: var(--grid-outer-margin);",
  },
  {
    id: "max-width",
    name: "Maximum-width container",
    description: "Use to cap line lengths and keep wide screens aligned to a common content edge.",
    width: "100%",
    maxWidth: "var(--container-wide)",
    alignment: "center",
    preview: "max-width",
    css: "width: 100%; max-width: var(--container-wide); margin-inline: auto;",
  },
] as const;

export const LAYOUT_PATTERNS = [
  {
    id: "single-column",
    name: "Single-column",
    description: "Reading flows, forms and focused tasks.",
    columns: "minmax(0, 1fr)",
    blocks: 1,
  },
  {
    id: "two-column",
    name: "Two-column",
    description: "Paired content, settings pages and comparison views.",
    columns: "repeat(2, minmax(0, 1fr))",
    blocks: 2,
  },
  {
    id: "three-column",
    name: "Three-column",
    description: "Card collections and balanced summary groups.",
    columns: "repeat(3, minmax(0, 1fr))",
    blocks: 3,
  },
  {
    id: "sidebar-content",
    name: "Sidebar + content",
    description: "Persistent navigation alongside a flexible content area.",
    columns: "minmax(150px, 1fr) minmax(0, 3fr)",
    blocks: 2,
  },
  {
    id: "dashboard",
    name: "Dashboard",
    description: "Metric cards and modular panels on a shared grid.",
    columns: "repeat(4, minmax(0, 1fr))",
    blocks: 4,
  },
  {
    id: "split-view",
    name: "Split view",
    description: "Two synchronized work areas, such as a list and detail pane.",
    columns: "minmax(0, 1fr) minmax(0, 1fr)",
    blocks: 2,
  },
] as const;

export const RESPONSIVE_LAYOUT_GUIDANCE = [
  {
    name: "Desktop",
    behavior: "Multi-column layouts, persistent navigation and wider content areas.",
    preview: "desktop",
  },
  {
    name: "Tablet",
    behavior: "Reduce columns, allow flexible content widths and collapse navigation when needed.",
    preview: "tablet",
  },
  {
    name: "Mobile",
    behavior: "Stack content, use drawer navigation and make controls full width where appropriate.",
    preview: "mobile",
  },
] as const;

export const LAYOUT_ALIGNMENT_GUIDANCE = [
  { name: "Horizontal alignment", description: "Align related content to consistent grid columns and shared container edges.", spacingToken: "spacing.6" },
  { name: "Vertical alignment", description: "Use grid or flex alignment to keep related controls and content on a common axis.", spacingToken: "spacing.3" },
  { name: "Content distribution", description: "Choose space distribution based on content relationships, not visual gaps alone.", spacingToken: "spacing.4" },
  { name: "Flex layouts", description: "Use flexbox for one-dimensional alignment, navigation and toolbars.", spacingToken: "spacing.3" },
  { name: "Grid layouts", description: "Use CSS Grid for two-dimensional page structures and column-based content.", spacingToken: "spacing.4" },
  { name: "Consistent page margins", description: "Use the shared spacing scale for container insets across breakpoints.", spacingToken: "spacing.6" },
] as const;

export const LAYOUT_GUIDELINES = {
  do: [
    "Use the defined grid system.",
    "Maintain consistent container widths.",
    "Design responsively.",
    "Keep alignment predictable.",
  ],
  dont: [
    "Use arbitrary container widths.",
    "Create unnecessary horizontal scrolling.",
    "Ignore mobile behavior.",
    "Mix inconsistent grid gutters.",
  ],
} as const;

export const LAYOUT_CODE_EXAMPLES = [
  {
    title: "CSS Grid",
    description: "Use the shared column and gutter variables.",
    code: `.grid {\n  display: grid;\n  grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr));\n  gap: var(--grid-gutter);\n}`,
  },
  {
    title: "Flexbox",
    description: "Use flexbox for one-dimensional alignment.",
    code: `.toolbar {\n  display: flex;\n  align-items: center;\n  gap: var(--spacing-3);\n}`,
  },
  {
    title: "Responsive breakpoints",
    description: "These breakpoint values are proposed defaults.",
    code: `@media (max-width: ${LAYOUT_BREAKPOINTS[0].max}px) {\n  .layout { grid-template-columns: minmax(0, 1fr); }\n}\n\n@media (min-width: ${LAYOUT_BREAKPOINTS[1].min}px) {\n  .layout { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n}`,
  },
  {
    title: "Container utility",
    description: "Center content within the shared maximum width.",
    code: `.container {\n  width: 100%;\n  max-width: var(--container-max);\n  margin-inline: auto;\n  padding-inline: var(--grid-outer-margin);\n}`,
  },
] as const;
