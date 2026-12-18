"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { AppShell, Icon } from "../../components/app-shell";
import {
  TECHGENE_THEME,
  TECHGENE_THEME_COLOR_CATEGORIES,
  type ThemeColorToken,
} from "@techgene/tokens";
import { FONT_FAMILIES, FONT_WEIGHTS, TYPE_SCALE } from "../../foundations/typography/tokens";

const pageSections = [
  { id: "brand-overview", title: "Brand Overview" },
  { id: "brand-color-palette", title: "Color Palette" },
  { id: "theme-preview", title: "Theme Preview" },
  { id: "theme-typography", title: "Typography" },
  { id: "component-theming", title: "Component Theming" },
  { id: "token-architecture", title: "Token Architecture" },
  { id: "application-usage", title: "Application Usage" },
  { id: "theme-developer", title: "Developer Implementation" },
  { id: "theme-governance", title: "Governance" },
];

const allThemeColors = TECHGENE_THEME_COLOR_CATEGORIES.flatMap((category) => category.colors);

function colorValue(hex: string) {
  const value = hex.replace("#", "");
  const expanded = value.length === 3 ? value.split("").map((part) => part + part).join("") : value;
  const channels = expanded.match(/.{2}/g);
  if (!channels || channels.length !== 3) return "RGB unavailable";
  return `RGB ${channels.map((channel) => parseInt(channel, 16)).join(", ")}`;
}

function themeColor(token: string, values: Record<string, string>) {
  return values[token] ?? allThemeColors.find((item) => item.token === token)?.hex ?? "";
}

function ColorTokenCard({
  color,
  value,
  onChange,
  onCopy,
}: {
  color: ThemeColorToken;
  value: string;
  onChange: (token: string, value: string) => void;
  onCopy: (value: string, label: string) => void;
}) {
  return (
    <article className="techgene-color-card">
      <div className="techgene-color-preview" style={{ backgroundColor: value }} aria-label={`${color.name} placeholder preview`} />
      <div className="techgene-color-details">
        <div className="techgene-color-name">
          <strong>{color.name}</strong>
          <span>{color.status}</span>
        </div>
        <code>{color.token}</code>
        <p>{color.usage}</p>
        <div className="techgene-color-values">
          <span>{value.toUpperCase()}</span>
          <span>{colorValue(value)}</span>
        </div>
        <label className="techgene-color-editor">
          <span>Edit placeholder color</span>
          <input type="color" aria-label={`Edit ${color.name} placeholder color`} value={value} onChange={(event) => onChange(color.token, event.target.value)} />
        </label>
        <div className="techgene-color-actions">
          <button type="button" onClick={() => onCopy(value.toUpperCase(), `${color.name} HEX`)}>Copy HEX</button>
          <button type="button" onClick={() => onCopy(color.token, color.token)}>Copy token</button>
        </div>
      </div>
    </article>
  );
}

export default function TechgeneThemePage() {
  const [copyStatus, setCopyStatus] = useState("");
  const [previewMode, setPreviewMode] = useState<"light" | "dark">("light");
  const [editedColors, setEditedColors] = useState<Record<string, string>>(() => (
    Object.fromEntries(allThemeColors.map((color) => [color.token, color.hex]))
  ));

  const primary = themeColor("brand.techgene.blue", editedColors);
  const paletteVariables = useMemo(() => ({
    "--techgene-action": previewMode === "dark" ? themeColor("brand.techgene.blue-400", editedColors) : primary,
    "--techgene-action-hover": previewMode === "dark" ? primary : themeColor("brand.techgene.interactive.hover", editedColors),
    "--techgene-action-text": themeColor("brand.techgene.text.inverse", editedColors),
    "--techgene-background": previewMode === "dark" ? themeColor("brand.techgene.background.dark", editedColors) : themeColor("brand.techgene.background.primary", editedColors),
    "--techgene-surface": previewMode === "dark" ? themeColor("brand.techgene.surface.dark", editedColors) : themeColor("brand.techgene.surface.elevated", editedColors),
    "--techgene-subtle-surface": previewMode === "dark" ? themeColor("brand.techgene.surface.dark", editedColors) : themeColor("brand.techgene.surface.subtle", editedColors),
    "--techgene-text": previewMode === "dark" ? themeColor("brand.techgene.text.dark", editedColors) : themeColor("brand.techgene.text.primary", editedColors),
    "--techgene-muted": previewMode === "dark" ? themeColor("brand.techgene.text.dark-muted", editedColors) : themeColor("brand.techgene.text.secondary", editedColors),
    "--techgene-border": previewMode === "dark" ? themeColor("brand.techgene.border.dark", editedColors) : themeColor("brand.techgene.border.default", editedColors),
    "--techgene-success": previewMode === "dark" ? themeColor("brand.techgene.semantic.success-dark", editedColors) : themeColor("brand.techgene.semantic.success", editedColors),
    "--techgene-success-text": previewMode === "dark" ? themeColor("brand.techgene.semantic.success", editedColors) : themeColor("brand.techgene.semantic.success-dark", editedColors),
  }) as CSSProperties, [editedColors, previewMode, primary]);

  const architectureExample = `:root {\n  --techgene-primary: ${primary}; /* temporary sample · pending approval */\n}\n\n[data-theme="techgene"] {\n  --brand-primary: var(--techgene-primary);\n  --color-action-primary: var(--brand-primary);\n  --button-primary-background: var(--color-action-primary);\n}`;

  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(`${label} copied`);
    } catch {
      setCopyStatus(`Could not copy ${label}. Check clipboard permissions and try again.`);
    }
  }

  function updateColor(token: string, value: string) {
    setEditedColors((current) => ({ ...current, [token]: value }));
  }

  return (
    <AppShell>
      <div className="docs-layout techgene-theme-docs">
        <article className="docs-article">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Overview</a>
            <span aria-hidden="true">/</span>
            <span>Brand Themes</span>
            <span aria-hidden="true">/</span>
            <span>Techgene</span>
          </nav>

          <header className="docs-header">
            <p className="eyebrow">Brand Themes</p>
            <div className="docs-title-row">
              <div>
                <h1>Techgene Theme</h1>
                <p className="docs-description">
                  The Techgene theme defines the visual identity and brand-specific design tokens used across Techgene applications. It extends the shared design system while maintaining a consistent experience across products.
                </p>
              </div>
              <button className="button copy-page-button" type="button" onClick={() => void copy(window.location.href, "Page link")}>
                <Icon name="arrow" size={15} /> Copy page link
              </button>
            </div>
            <div className="docs-meta">
              <span className="version">{TECHGENE_THEME.status}</span>
              <span>Version: {TECHGENE_THEME.version}</span>
              <span className="docs-meta-dot" aria-hidden="true">·</span>
              <span>Last updated {TECHGENE_THEME.lastUpdated}</span>
            </div>
            <div className="copy-status" role="status" aria-live="polite">{copyStatus}</div>
          </header>

          <section className="docs-section" id="brand-overview">
            <div className="docs-section-heading">
              <div>
                <h2>Brand overview</h2>
                <p>Brand assets and identity guidance are placeholders until reviewed and supplied by the appropriate owners.</p>
              </div>
              <span className="techgene-status-badge">Draft · not approved</span>
            </div>
            <div className="techgene-brand-overview">
              <div className="techgene-logo-placeholder">
                <span>Logo asset</span>
                <strong>Pending approval</strong>
                <p>{TECHGENE_THEME.logoPlaceholder}</p>
              </div>
              <div className="techgene-brand-details">
                <div>
                  <span className="techgene-detail-label">Brand name</span>
                  <strong>{TECHGENE_THEME.name}</strong>
                </div>
                <div>
                  <span className="techgene-detail-label">Brand description</span>
                  <p>{TECHGENE_THEME.descriptionPlaceholder}</p>
                </div>
                <div>
                  <span className="techgene-detail-label">Identity principles</span>
                  <p>{TECHGENE_THEME.identityPrinciplesPlaceholder}</p>
                </div>
                <div className="techgene-review-state">
                  <span>Theme status</span>
                  <strong>{TECHGENE_THEME.status}</strong>
                  <span>Approval state has not been confirmed.</span>
                </div>
              </div>
            </div>
            <p className="techgene-placeholder-note">No official logo, brand story or approved brand guidelines have been supplied. This page does not represent an approved identity.</p>
          </section>

          <section className="docs-section" id="brand-color-palette">
            <div className="docs-section-heading">
              <div>
                <h2>Brand color palette</h2>
                <p>Values below reuse existing temporary samples where available; every value remains pending approval.</p>
              </div>
              <span className="proposed-defaults-badge">Pending approval</span>
            </div>
            <p className="techgene-placeholder-note">Edit any swatch to explore a draft palette. Changes are local to this preview and are not saved or published as official tokens.</p>
            <div className="techgene-color-groups">
              {TECHGENE_THEME_COLOR_CATEGORIES.map((category) => (
                <section className="techgene-color-group" key={category.name} aria-label={category.name}>
                  <div className="techgene-color-group-heading">
                    <h3>{category.name}</h3>
                    <span>Pending approval</span>
                  </div>
                  <div className="techgene-color-grid">
                    {category.colors.map((color) => (
                      <ColorTokenCard
                        key={color.token}
                        color={color}
                        value={editedColors[color.token]}
                        onChange={updateColor}
                        onCopy={(value, label) => void copy(value, label)}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </section>

          <section className="docs-section" id="theme-preview">
            <div className="docs-section-heading">
              <div>
                <h2>Theme preview</h2>
                <p>Preview sample components with editable placeholder tokens in light and dark modes.</p>
              </div>
              <div className="techgene-preview-toggle" role="group" aria-label="Theme preview mode">
                {(["light", "dark"] as const).map((mode) => (
                  <button key={mode} type="button" className={previewMode === mode ? "active" : ""} aria-pressed={previewMode === mode} onClick={() => setPreviewMode(mode)}>
                    {mode === "light" ? "Light" : "Dark"}
                  </button>
                ))}
              </div>
            </div>
            <p className="techgene-placeholder-note">Sample UI is illustrative only and does not imply these colors are approved brand standards.</p>
            <div className={`techgene-theme-preview theme-${previewMode}`} data-theme="techgene" style={paletteVariables}>
              <div className="techgene-preview-nav">
                <strong>Product workspace</strong>
                <nav aria-label="Theme navigation preview"><span className="active">Overview</span><span>Projects</span><span>Settings</span></nav>
                <span className="techgene-preview-avatar" aria-hidden="true">U</span>
              </div>
              <div className="techgene-preview-component-grid">
                <article className="techgene-preview-component">
                  <span>Buttons</span>
                  <div className="techgene-preview-buttons">
                    <button className="techgene-button-primary" type="button">Primary action</button>
                    <button className="techgene-button-secondary" type="button">Secondary</button>
                  </div>
                </article>
                <article className="techgene-preview-component">
                  <span>Input fields</span>
                  <label className="techgene-preview-label">Work email<input type="email" placeholder="name@example.com" /></label>
                </article>
                <article className="techgene-preview-component">
                  <span>Dropdowns</span>
                  <label className="techgene-preview-label">Workspace<select defaultValue="Design team"><option>Design team</option><option>Product team</option></select></label>
                </article>
                <article className="techgene-preview-component">
                  <span>Cards</span>
                  <div className="techgene-mini-card"><strong>Project overview</strong><p>Shared surfaces inherit semantic theme tokens.</p></div>
                </article>
                <article className="techgene-preview-component">
                  <span>Tabs</span>
                  <div className="techgene-preview-tabs"><button className="active" type="button">Details</button><button type="button">Activity</button></div>
                </article>
                <article className="techgene-preview-component">
                  <span>Badges</span>
                  <div className="techgene-preview-badges"><span className="success">Ready</span><span className="neutral">Draft</span></div>
                </article>
                <article className="techgene-preview-component techgene-preview-table-wrap">
                  <span>Tables</span>
                  <table className="techgene-preview-table">
                    <thead><tr><th>Component</th><th>Status</th></tr></thead>
                    <tbody><tr><td>Buttons</td><td>Preview</td></tr><tr><td>Forms</td><td>Preview</td></tr></tbody>
                  </table>
                </article>
                <article className="techgene-preview-component">
                  <span>Modal</span>
                  <div className="techgene-mini-modal"><strong>Confirm update</strong><p>Modal surface example</p><button className="techgene-button-primary" type="button">Continue</button></div>
                </article>
              </div>
            </div>
          </section>

          <section className="docs-section" id="theme-typography">
            <div className="docs-section-heading">
              <div>
                <h2>Typography</h2>
                <p>The theme inherits the shared typography foundation. Brand-specific overrides require approval.</p>
              </div>
              <span className="techgene-status-badge">Shared foundation</span>
            </div>
            <div className="techgene-type-summary">
              <div>
                <span>Primary font family</span>
                <strong>{FONT_FAMILIES.primary.name}</strong>
                <code>{FONT_FAMILIES.primary.token}</code>
                <p>{TECHGENE_THEME.typography.overrideStatus}</p>
              </div>
              <div className="techgene-font-weights">
                <span>Shared font weights</span>
                {FONT_WEIGHTS.map((weight) => (
                  <p key={weight.token} style={{ fontWeight: weight.value }}>
                    {weight.name} {weight.value} <code>{weight.token}</code>
                  </p>
                ))}
              </div>
            </div>
            <div className="techgene-typography-specimens">
              {TYPE_SCALE.filter((style) => ["heading-1", "heading-2", "body-medium", "label-medium", "caption"].includes(style.id)).map((style) => (
                <article className="techgene-type-specimen" key={style.id}>
                  <span>{style.name}</span>
                  <strong style={{
                    fontFamily: FONT_FAMILIES[style.family].cssValue,
                    fontSize: style.fontSize,
                    fontWeight: style.fontWeight,
                    lineHeight: style.lineHeight,
                    letterSpacing: style.letterSpacing,
                  }}>{style.preview}</strong>
                  <code>{style.token}</code>
                </article>
              ))}
            </div>
            <p className="techgene-placeholder-note">Inter and the specimens above are inherited from the current shared typography foundation; brand-specific status remains subject to approval.</p>
          </section>

          <section className="docs-section" id="component-theming">
            <div className="docs-section-heading">
              <div>
                <h2>Component theming</h2>
                <p>Shared component structure stays consistent while semantic tokens supply brand-specific visual styling.</p>
              </div>
            </div>
            <div className={`techgene-component-theming theme-${previewMode}`} data-theme="techgene" style={paletteVariables}>
              <div className="techgene-component-example">
                <span>Primary and secondary buttons</span>
                <div><button className="techgene-button-primary" type="button">Primary</button><button className="techgene-button-secondary" type="button">Secondary</button></div>
              </div>
              <div className="techgene-component-example">
                <span>Form controls</span>
                <input aria-label="Form control example" placeholder="Shared input structure" />
              </div>
              <div className="techgene-component-example">
                <span>Navigation</span>
                <div className="techgene-component-nav"><span className="active">Active item</span><span>Other item</span></div>
              </div>
              <div className="techgene-component-example">
                <span>Data tables</span>
                <table className="techgene-preview-table"><tbody><tr><td>Shared table row</td><td>Theme color</td></tr></tbody></table>
              </div>
              <div className="techgene-component-example">
                <span>Cards</span>
                <div className="techgene-mini-card"><strong>Shared card</strong><p>Surface styling from semantic tokens.</p></div>
              </div>
              <div className="techgene-component-example">
                <span>Feedback</span>
                <div className="techgene-preview-badges"><span className="success">Success</span><span className="neutral">Information</span></div>
              </div>
            </div>
            <div className="techgene-inheritance-note">
              <strong>Shared structure</strong><span>Component APIs, behavior, spacing and accessibility remain consistent across themes.</span>
              <strong>Brand styling</strong><span>Theme tokens provide colors and other approved visual values without forking component structure.</span>
            </div>
          </section>

          <section className="docs-section" id="token-architecture">
            <div className="docs-section-heading">
              <div>
                <h2>Design token architecture</h2>
                <p>Resolve component styling through semantic layers so brand changes do not require component rewrites.</p>
              </div>
            </div>
            <div className="techgene-token-hierarchy">
              {[
                { title: "Global tokens", description: "Primitive color values" },
                { title: "Semantic tokens", description: "Meaning and intent" },
                { title: "Techgene theme tokens", description: "Brand-specific mappings" },
                { title: "Component tokens", description: "Component implementation" },
              ].map((layer, index) => (
                <div className="techgene-token-layer" key={layer.title}>
                  <span>0{index + 1}</span><strong>{layer.title}</strong><p>{layer.description}</p>
                  {index < 3 && <b aria-hidden="true">→</b>}
                </div>
              ))}
            </div>
            <pre className="techgene-code-block"><code>{architectureExample}</code></pre>
            <p className="techgene-placeholder-note">The current primary color shown in the example is an editable temporary sample. Do not ship it as an approved brand value.</p>
          </section>

          <section className="docs-section" id="application-usage">
            <div className="docs-section-heading">
              <div>
                <h2>Application usage</h2>
                <p>Application assignments are listed only after they are confirmed by the owning teams.</p>
              </div>
            </div>
            <div className="techgene-application-table-wrap">
              <table className="techgene-application-table">
                <thead><tr><th>Application</th><th>Description</th><th>Theme assignment</th><th>Version</th><th>Status</th></tr></thead>
                <tbody>
                  {TECHGENE_THEME.applicationAssignments.length === 0 ? (
                    <tr><td colSpan={5} className="techgene-empty-assignment">{TECHGENE_THEME.applicationStatus}</td></tr>
                  ) : TECHGENE_THEME.applicationAssignments.map((application) => (
                    <tr key={application.name}>
                      <td>{application.name}</td><td>{application.description}</td><td>{application.theme}</td><td>{application.version}</td><td>{application.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <span className="techgene-example-label">No sample application assignments are shown.</span>
          </section>

          <section className="docs-section" id="theme-developer">
            <div className="docs-section-heading">
              <div>
                <h2>Developer implementation</h2>
                <p>Activate the theme on a root element and consume semantic variables in shared component styles.</p>
              </div>
            </div>
            <div className="techgene-implementation-example">
              <pre><code>{`<div data-theme="techgene">\n  <button className="button-primary">\n    Primary Action\n  </button>\n</div>`}</code></pre>
              <pre><code>{`[data-theme="techgene"] {\n  --brand-primary: var(--techgene-primary);\n  --color-action-primary: var(--brand-primary);\n}\n\n.button-primary {\n  background: var(--color-action-primary);\n}`}</code></pre>
            </div>
            <div className="techgene-developer-guidance">
              <article><strong>Activation</strong><p>Set <code>data-theme=&quot;techgene&quot;</code> on the application or feature root.</p></article>
              <article><strong>Inheritance</strong><p>Shared components read semantic variables rather than brand-specific literals.</p></article>
              <article><strong>Configuration</strong><p>Update centralized theme tokens only after the values are reviewed and approved.</p></article>
              <article><strong>Safe extension</strong><p>Add semantic mappings first; avoid one-off component overrides and preserve shared accessibility behavior.</p></article>
            </div>
          </section>

          <section className="docs-section" id="theme-governance">
            <div className="docs-section-heading">
              <div>
                <h2>Theme governance</h2>
                <p>Roles and approval steps below are configurable placeholders; the actual governance structure is unconfirmed.</p>
              </div>
              <span className="proposed-defaults-badge">Roles to confirm</span>
            </div>
            <div className="techgene-governance-grid">
              {[
                { label: "Theme ownership", value: TECHGENE_THEME.governance.owner },
                { label: "Who can propose", value: TECHGENE_THEME.governance.proposer },
                { label: "Review process", value: TECHGENE_THEME.governance.reviewer },
                { label: "Approval authority", value: TECHGENE_THEME.governance.approver },
                { label: "Deprecation process", value: TECHGENE_THEME.governance.deprecation },
              ].map((item) => <article key={item.label}><span>{item.label}</span><strong>{item.value}</strong></article>)}
            </div>
            <div className="techgene-version-history">
              <h3>Version history and change log</h3>
              <div className="techgene-version-row techgene-version-heading"><span>Version</span><span>Date</span><span>Change</span><span>Status</span></div>
              {TECHGENE_THEME.governance.history.map((entry) => (
                <div className="techgene-version-row" key={entry.version}>
                  <strong>{entry.version}</strong><span>{entry.date}</span><span>{entry.change}</span><span>{entry.status}</span>
                </div>
              ))}
            </div>
            <p className="techgene-placeholder-note">Before approval, confirm the owner, proposer eligibility, review and approval path, release versioning and deprecation notice period.</p>
          </section>
        </article>

        <aside className="on-this-page">
          <p>On This Page</p>
          <nav aria-label="On this page">
            {pageSections.map((section) => <a href={`#${section.id}`} key={section.id}>{section.title}</a>)}
          </nav>
        </aside>
      </div>
    </AppShell>
  );
}
