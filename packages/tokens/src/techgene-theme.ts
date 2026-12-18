export type ThemeColorToken = {
  name: string;
  token: string;
  cssVariable: string;
  hex: string;
  usage: string;
  status: "Pending approval";
};

export type ThemeColorCategory = {
  name: string;
  colors: ThemeColorToken[];
};

export type ThemeApplicationAssignment = {
  name: string;
  description: string;
  theme: string;
  version: string;
  status: string;
};

export type ThemeHistoryEntry = {
  version: string;
  date: string;
  change: string;
  status: string;
};

export type BrandThemeConfig = {
  id: string;
  name: string;
  route: string;
  status: "Draft" | "In Review" | "Approved";
  version: string;
  lastUpdated: string;
  descriptionPlaceholder: string;
  logoPlaceholder: string;
  identityPrinciplesPlaceholder: string;
  colorsStatus: string;
  colorCategories: ThemeColorCategory[];
  typography: { familyToken: string; overrideStatus: string };
  applicationAssignments: ThemeApplicationAssignment[];
  applicationStatus: string;
  governance: {
    owner: string;
    proposer: string;
    reviewer: string;
    approver: string;
    deprecation: string;
    history: ThemeHistoryEntry[];
  };
};

function color(name: string, token: string, hex: string, usage: string): ThemeColorToken {
  return {
    name,
    token,
    cssVariable: `--${token.replace(/\./g, "-")}`,
    hex,
    usage,
    status: "Pending approval",
  };
}

export const TECHGENE_THEME_COLOR_CATEGORIES: ThemeColorCategory[] = [
  {
    name: "Primary colors",
    colors: [
      color("Navy", "brand.techgene.navy", "#172C43", "Illustrative primary dark tone; confirm intended brand role."),
      color("Blue", "brand.techgene.blue", "#2865A8", "Illustrative primary action tone; pending brand approval."),
    ],
  },
  {
    name: "Secondary colors",
    colors: [
      color("Blue 400", "brand.techgene.blue-400", "#4F86C6", "Illustrative secondary tone; pending brand approval."),
      color("Blue 100", "brand.techgene.blue-100", "#DCE8F3", "Illustrative supporting tone; pending brand approval."),
    ],
  },
  {
    name: "Accent colors",
    colors: [
      color("Accent sample", "brand.techgene.accent", "#4F86C6", "Temporary placeholder only; no approved accent value supplied."),
    ],
  },
  {
    name: "Neutral colors",
    colors: [
      color("White", "brand.techgene.neutral.white", "#FFFFFF", "Shared neutral sample; validate for the Techgene theme."),
      color("Gray 50", "brand.techgene.neutral.gray-50", "#F8FAFC", "Shared neutral sample; validate for the Techgene theme."),
      color("Gray 100", "brand.techgene.neutral.gray-100", "#F1F5F9", "Shared neutral sample; validate for the Techgene theme."),
      color("Gray 300", "brand.techgene.neutral.gray-300", "#CBD5E1", "Shared neutral sample; validate for the Techgene theme."),
      color("Gray 500", "brand.techgene.neutral.gray-500", "#64748B", "Shared neutral sample; validate for the Techgene theme."),
      color("Gray 900", "brand.techgene.neutral.gray-900", "#0F172A", "Shared neutral sample; validate for the Techgene theme."),
      color("Black", "brand.techgene.neutral.black", "#000000", "Shared neutral sample; validate for the Techgene theme."),
    ],
  },
  {
    name: "Background colors",
    colors: [
      color("Canvas", "brand.techgene.canvas", "#F7F9FC", "Temporary canvas sample; pending approval."),
      color("Primary background", "brand.techgene.background.primary", "#F8FAFC", "Shared background sample; validate for the Techgene theme."),
      color("Inverse background", "brand.techgene.background.inverse", "#172C43", "Shared background sample; validate for the Techgene theme."),
      color("Dark canvas", "brand.techgene.background.dark", "#111B25", "Shared dark preview sample; validate for the Techgene theme."),
    ],
  },
  {
    name: "Surface colors",
    colors: [
      color("Elevated surface", "brand.techgene.surface.elevated", "#FFFFFF", "Shared surface sample; validate for the Techgene theme."),
      color("Subtle surface", "brand.techgene.surface.subtle", "#F1F5F9", "Shared surface sample; validate for the Techgene theme."),
      color("Dark surface", "brand.techgene.surface.dark", "#1B2835", "Shared dark preview sample; validate for the Techgene theme."),
    ],
  },
  {
    name: "Text colors",
    colors: [
      color("Primary text", "brand.techgene.text.primary", "#172033", "Shared text sample; validate for the Techgene theme."),
      color("Secondary text", "brand.techgene.text.secondary", "#68758A", "Shared text sample; validate for the Techgene theme."),
      color("Inverse text", "brand.techgene.text.inverse", "#FFFFFF", "Shared text sample; validate for the Techgene theme."),
      color("Dark theme text", "brand.techgene.text.dark", "#EDF3F8", "Shared dark preview sample; validate for the Techgene theme."),
      color("Dark secondary text", "brand.techgene.text.dark-muted", "#AAB6C4", "Shared dark preview sample; validate for the Techgene theme."),
      color("Link text", "brand.techgene.text.link", "#2865A8", "Illustrative link tone; pending brand approval."),
    ],
  },
  {
    name: "Border colors",
    colors: [
      color("Default border", "brand.techgene.border.default", "#E2E8F0", "Shared border sample; validate for the Techgene theme."),
      color("Strong border", "brand.techgene.border.strong", "#94A3B8", "Shared border sample; validate for the Techgene theme."),
      color("Focus border", "brand.techgene.border.focus", "#2865A8", "Illustrative focus tone; pending brand approval."),
      color("Dark border", "brand.techgene.border.dark", "#2A3A4B", "Shared dark preview sample; validate for the Techgene theme."),
    ],
  },
  {
    name: "Interactive states",
    colors: [
      color("Default", "brand.techgene.interactive.default", "#2865A8", "Illustrative action state; pending brand approval."),
      color("Hover", "brand.techgene.interactive.hover", "#1F527F", "Illustrative action state; pending brand approval."),
      color("Active", "brand.techgene.interactive.active", "#173D61", "Illustrative action state; pending brand approval."),
      color("Focus", "brand.techgene.interactive.focus", "#4F86C6", "Illustrative focus state; pending brand approval."),
      color("Disabled", "brand.techgene.interactive.disabled", "#CBD5E1", "Shared disabled sample; validate for the Techgene theme."),
    ],
  },
  {
    name: "Semantic colors",
    colors: [
      color("Success", "brand.techgene.semantic.success", "#DCFCE7", "Shared semantic sample; validate for the Techgene theme."),
      color("Success dark", "brand.techgene.semantic.success-dark", "#166534", "Shared semantic sample; validate for the Techgene theme."),
      color("Warning", "brand.techgene.semantic.warning", "#FEF3C7", "Shared semantic sample; validate for the Techgene theme."),
      color("Warning dark", "brand.techgene.semantic.warning-dark", "#B45309", "Shared semantic sample; validate for the Techgene theme."),
      color("Error", "brand.techgene.semantic.error", "#FEE2E2", "Shared semantic sample; validate for the Techgene theme."),
      color("Error dark", "brand.techgene.semantic.error-dark", "#B91C1C", "Shared semantic sample; validate for the Techgene theme."),
      color("Information", "brand.techgene.semantic.information", "#DBEAFE", "Shared semantic sample; validate for the Techgene theme."),
      color("Information dark", "brand.techgene.semantic.information-dark", "#1D4ED8", "Shared semantic sample; validate for the Techgene theme."),
    ],
  },
];

export const TECHGENE_BRAND_PALETTE = {
  name: "Techgene",
  status: "Temporary sample · pending brand approval",
  colors: [
    ...TECHGENE_THEME_COLOR_CATEGORIES[0].colors,
    ...TECHGENE_THEME_COLOR_CATEGORIES[1].colors,
    TECHGENE_THEME_COLOR_CATEGORIES[4].colors[0],
  ].map(({ name, token, hex }) => ({ name, token, hex })),
};

const TECHGENE_APPLICATION_ASSIGNMENTS: ThemeApplicationAssignment[] = [];

export const TECHGENE_THEME: BrandThemeConfig = {
  id: "techgene",
  name: "Techgene",
  route: "/themes/techgene",
  status: "Draft",
  version: "Unassigned",
  lastUpdated: "Dec 18, 2026 · documentation draft",
  descriptionPlaceholder: "Official brand description and story are pending approval.",
  logoPlaceholder: "Official Techgene logo asset pending approval.",
  identityPrinciplesPlaceholder: "Official brand identity principles have not been provided.",
  colorsStatus: "Pending approval",
  colorCategories: TECHGENE_THEME_COLOR_CATEGORIES,
  typography: {
    familyToken: "font.family.primary",
    overrideStatus: "No approved Techgene-specific typography overrides have been provided.",
  },
  applicationAssignments: TECHGENE_APPLICATION_ASSIGNMENTS,
  applicationStatus: "No confirmed Techgene application assignments have been provided.",
  governance: {
    owner: "Theme owner role to be confirmed",
    proposer: "Proposal eligibility role to be confirmed",
    reviewer: "Reviewing role to be confirmed",
    approver: "Approving role to be confirmed",
    deprecation: "Deprecation owner and policy to be confirmed",
    history: [
      {
        version: "Unassigned draft",
        date: "Dec 18, 2026",
        change: "Documentation scaffold and temporary sample tokens; not an approved release.",
        status: "Draft",
      },
    ],
  },
};
