import { TECHGENE_BRAND_PALETTE } from "@techgene/tokens";

export type ColorToken = {
  name: string;
  token: string;
  hex: string;
  note?: string;
};

export type BrandPalette = {
  name: string;
  status: string;
  colors: ColorToken[];
};

export const BRAND_PALETTES: BrandPalette[] = [
  TECHGENE_BRAND_PALETTE,
  {
    name: "Winrubic",
    status: "Temporary sample · pending brand approval",
    colors: [
      { name: "Charcoal", token: "brand.winrubic.charcoal", hex: "#252A39" },
      { name: "Plum", token: "brand.winrubic.plum", hex: "#9C4A8B" },
      { name: "Rose", token: "brand.winrubic.rose", hex: "#C66EA9" },
      { name: "Rose 100", token: "brand.winrubic.rose-100", hex: "#E8D6E3" },
      { name: "Canvas", token: "brand.winrubic.canvas", hex: "#FAF7FA" },
    ],
  },
  {
    name: "Vensiti",
    status: "Temporary sample · pending brand approval",
    colors: [
      { name: "Forest", token: "brand.vensiti.forest", hex: "#183D3D" },
      { name: "Teal", token: "brand.vensiti.teal", hex: "#2D7A78" },
      { name: "Teal 400", token: "brand.vensiti.teal-400", hex: "#58A6A3" },
      { name: "Teal 100", token: "brand.vensiti.teal-100", hex: "#D9ECEB" },
      { name: "Canvas", token: "brand.vensiti.canvas", hex: "#F5FAFA" },
    ],
  },
];

export const NEUTRAL_COLORS: ColorToken[] = [
  { name: "White", token: "neutral.white", hex: "#FFFFFF" },
  { name: "Gray 50", token: "neutral.gray-50", hex: "#F8FAFC" },
  { name: "Gray 100", token: "neutral.gray-100", hex: "#F1F5F9" },
  { name: "Gray 200", token: "neutral.gray-200", hex: "#E2E8F0" },
  { name: "Gray 300", token: "neutral.gray-300", hex: "#CBD5E1" },
  { name: "Gray 400", token: "neutral.gray-400", hex: "#94A3B8" },
  { name: "Gray 500", token: "neutral.gray-500", hex: "#64748B" },
  { name: "Gray 600", token: "neutral.gray-600", hex: "#475569" },
  { name: "Gray 700", token: "neutral.gray-700", hex: "#334155" },
  { name: "Gray 800", token: "neutral.gray-800", hex: "#1E293B" },
  { name: "Gray 900", token: "neutral.gray-900", hex: "#0F172A" },
  { name: "Black", token: "neutral.black", hex: "#000000" },
];

export const SEMANTIC_COLORS: { name: string; light: ColorToken; dark: ColorToken }[] = [
  {
    name: "Success",
    light: { name: "Light", token: "semantic.success.light", hex: "#DCFCE7" },
    dark: { name: "Dark", token: "semantic.success.dark", hex: "#166534" },
  },
  {
    name: "Warning",
    light: { name: "Light", token: "semantic.warning.light", hex: "#FEF3C7" },
    dark: { name: "Dark", token: "semantic.warning.dark", hex: "#B45309" },
  },
  {
    name: "Error",
    light: { name: "Light", token: "semantic.error.light", hex: "#FEE2E2" },
    dark: { name: "Dark", token: "semantic.error.dark", hex: "#B91C1C" },
  },
  {
    name: "Information",
    light: { name: "Light", token: "semantic.information.light", hex: "#DBEAFE" },
    dark: { name: "Dark", token: "semantic.information.dark", hex: "#1D4ED8" },
  },
];

export const BACKGROUND_COLORS: ColorToken[] = [
  { name: "Primary background", token: "background.primary", hex: "#FFFFFF" },
  { name: "Secondary background", token: "background.secondary", hex: "#F8FAFC" },
  { name: "Elevated surface", token: "background.elevated", hex: "#FFFFFF" },
  { name: "Subtle surface", token: "background.subtle", hex: "#F1F5F9" },
  { name: "Inverse background", token: "background.inverse", hex: "#172C43" },
];

export const TEXT_COLORS: ColorToken[] = [
  { name: "Primary text", token: "text.primary", hex: "#172033" },
  { name: "Secondary text", token: "text.secondary", hex: "#68758A" },
  { name: "Tertiary text", token: "text.tertiary", hex: "#8995A6" },
  { name: "Disabled text", token: "text.disabled", hex: "#AAB3BF" },
  { name: "Inverse text", token: "text.inverse", hex: "#FFFFFF" },
  { name: "Link text", token: "text.link", hex: "#2865A8" },
];

export const BORDER_COLORS: ColorToken[] = [
  { name: "Default", token: "border.default", hex: "#E2E8F0" },
  { name: "Subtle", token: "border.subtle", hex: "#F1F5F9" },
  { name: "Strong", token: "border.strong", hex: "#94A3B8" },
  { name: "Focus", token: "border.focus", hex: "#2865A8" },
  { name: "Disabled", token: "border.disabled", hex: "#E2E8F0" },
];

export const INTERACTIVE_COLORS: ColorToken[] = [
  { name: "Default", token: "interactive.default", hex: "#2865A8" },
  { name: "Hover", token: "interactive.hover", hex: "#1F527F" },
  { name: "Active", token: "interactive.active", hex: "#173D61" },
  { name: "Focus", token: "interactive.focus", hex: "#4F86C6" },
  { name: "Disabled", token: "interactive.disabled", hex: "#CBD5E1" },
];

export const THEME_PREVIEW = {
  light: {
    background: "#F8FAFC",
    surface: "#FFFFFF",
    text: "#172033",
    muted: "#68758A",
    border: "#E2E8F0",
    action: "#2865A8",
    actionText: "#FFFFFF",
  },
  dark: {
    background: "#111B25",
    surface: "#1B2835",
    text: "#EDF3F8",
    muted: "#AAB6C4",
    border: "#2A3A4B",
    action: "#4F86C6",
    actionText: "#FFFFFF",
  },
} as const;
