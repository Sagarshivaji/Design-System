"use client";

import { useState } from "react";
import { AppShell, Icon } from "../../components/app-shell";
import {
  BACKGROUND_COLORS,
  BORDER_COLORS,
  BRAND_PALETTES,
  INTERACTIVE_COLORS,
  NEUTRAL_COLORS,
  SEMANTIC_COLORS,
  TEXT_COLORS,
  THEME_PREVIEW,
  type ColorToken,
} from "./tokens";

const pageSections = [
  { id: "brand-colors", title: "Brand colors" },
  { id: "neutral-colors", title: "Neutral colors" },
  { id: "semantic-colors", title: "Semantic colors" },
  { id: "background-colors", title: "Background" },
  { id: "text-colors", title: "Text" },
  { id: "border-colors", title: "Borders" },
  { id: "interactive-states", title: "Interactive states" },
  { id: "usage-guidelines", title: "Usage guidelines" },
];

function rgbValue(hex: string) {
  const value = hex.replace("#", "");
  const expanded = value.length === 3 ? value.split("").map((part) => part + part).join("") : value;
  const channels = expanded.match(/.{2}/g);
  if (!channels || channels.length !== 3) return "RGB unavailable";
  return `RGB ${channels.map((channel) => parseInt(channel, 16)).join(", ")}`;
}

function ColorTile({
  color,
  onCopy,
}: {
  color: ColorToken;
  onCopy: (value: string, label: string) => void;
}) {
  return (
    <article className="color-tile">
      <div className="color-tile-preview" style={{ backgroundColor: color.hex }} aria-label={`${color.name} color preview`} />
      <div className="color-tile-details">
        <div className="color-name-row">
          <strong>{color.name}</strong>
          <span className="color-rgb">{rgbValue(color.hex)}</span>
        </div>
        <code className="color-token">{color.token}</code>
        <div className="color-copy-row">
          <button type="button" onClick={() => onCopy(color.hex, `${color.name} HEX`)}>
            {color.hex}
          </button>
          <button type="button" onClick={() => onCopy(color.token, `${color.name} token`)} aria-label={`Copy token name ${color.token}`}>
            Copy token
          </button>
        </div>
      </div>
    </article>
  );
}

function ColorGrid({
  colors,
  onCopy,
  className = "",
}: {
  colors: ColorToken[];
  onCopy: (value: string, label: string) => void;
  className?: string;
}) {
  return (
    <div className={`color-grid ${className}`}>
      {colors.map((color) => (
        <ColorTile color={color} key={color.token} onCopy={onCopy} />
      ))}
    </div>
  );
}

export default function ColorsPage() {
  const [copyStatus, setCopyStatus] = useState("");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const activeTheme = THEME_PREVIEW[theme];

  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(`${label} copied`);
    } catch {
      setCopyStatus(`Could not copy ${label}. Check clipboard permissions and try again.`);
    }
  }

  function copyPageLink() {
    void copy(window.location.href, "Page link");
  }

  return (
    <AppShell>
      <div className="docs-layout">
        <article className="docs-article">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Overview</a>
            <span aria-hidden="true">/</span>
            <a href="/foundations/colors">Foundations</a>
            <span aria-hidden="true">/</span>
            <span>Colors</span>
          </nav>

          <header className="docs-header">
            <p className="eyebrow">Foundations</p>
            <div className="docs-title-row">
              <div>
                <h1>Colors</h1>
                <p className="docs-description">
                  Our color system creates consistent, accessible and meaningful visual experiences across Techgene products.
                </p>
              </div>
              <button className="button copy-page-button" type="button" onClick={copyPageLink}>
                <Icon name="arrow" size={15} /> Copy page link
              </button>
            </div>
            <div className="docs-meta">
              <span className="version">v3.1.2</span>
              <span>Last updated Dec 18, 2026</span>
              <span className="docs-meta-dot" aria-hidden="true">·</span>
              <span>Foundations</span>
            </div>
            <div className="copy-status" role="status" aria-live="polite">{copyStatus}</div>
          </header>

          <section className="docs-section" id="brand-colors">
            <div className="docs-section-heading">
              <div>
                <h2>Brand colors</h2>
                <p>Brand palette samples are for preview only and are not approved production values.</p>
              </div>
              <span className="sample-badge">Temporary samples</span>
            </div>
            <div className="brand-token-groups">
              {BRAND_PALETTES.map((brand) => (
                <section className="brand-token-group" key={brand.name} aria-labelledby={`brand-${brand.name.toLowerCase()}`}>
                  <div className="brand-token-heading">
                    <h3 id={`brand-${brand.name.toLowerCase()}`}>{brand.name}</h3>
                    <span>{brand.status}</span>
                  </div>
                  <ColorGrid colors={brand.colors} onCopy={copy} />
                </section>
              ))}
            </div>
          </section>

          <section className="docs-section" id="neutral-colors">
            <div className="docs-section-heading">
              <div>
                <h2>Neutral colors</h2>
                <p>A complete neutral scale for surfaces, content and structure.</p>
              </div>
            </div>
            <ColorGrid colors={NEUTRAL_COLORS} onCopy={copy} className="neutral-grid" />
          </section>

          <section className="docs-section" id="semantic-colors">
            <div className="docs-section-heading">
              <div>
                <h2>Semantic colors</h2>
                <p>Use semantic colors to communicate status consistently across products.</p>
              </div>
            </div>
            <div className="semantic-grid">
              {SEMANTIC_COLORS.map((group) => (
                <section className="semantic-card" key={group.name}>
                  <h3>{group.name}</h3>
                  <ColorGrid colors={[group.light, group.dark]} onCopy={copy} />
                </section>
              ))}
            </div>
          </section>

          <section className="docs-section" id="background-colors">
            <div className="docs-section-heading">
              <div>
                <h2>Background colors</h2>
                <p>Build hierarchy with intentional surface and page backgrounds.</p>
              </div>
            </div>
            <ColorGrid colors={BACKGROUND_COLORS} onCopy={copy} />
          </section>

          <section className="docs-section" id="text-colors">
            <div className="docs-section-heading">
              <div>
                <h2>Text colors</h2>
                <p>Establish clear content hierarchy while maintaining readable contrast.</p>
              </div>
            </div>
            <ColorGrid colors={TEXT_COLORS} onCopy={copy} />
          </section>

          <section className="docs-section" id="border-colors">
            <div className="docs-section-heading">
              <div>
                <h2>Border colors</h2>
                <p>Use borders to define relationships, affordances and interaction focus.</p>
              </div>
            </div>
            <ColorGrid colors={BORDER_COLORS} onCopy={copy} />
          </section>

          <section className="docs-section" id="interactive-states">
            <div className="docs-section-heading">
              <div>
                <h2>Interactive states</h2>
                <p>Keep interactive feedback predictable and perceivable for every control.</p>
              </div>
            </div>
            <ColorGrid colors={INTERACTIVE_COLORS} onCopy={copy} />
            <div className="state-preview">
              {INTERACTIVE_COLORS.map((color) => (
                <div className="state-preview-item" key={color.token}>
                  <button type="button" style={{ background: color.hex }} disabled={color.name === "Disabled"}>
                    {color.name}
                  </button>
                  <code>{color.token}</code>
                </div>
              ))}
            </div>
          </section>

          <section className="docs-section" id="theme-preview">
            <div className="docs-section-heading">
              <div>
                <h2>Theme preview</h2>
                <p>Switch themes to preview a sample surface, text hierarchy and primary action together.</p>
              </div>
              <div className="theme-toggle" role="group" aria-label="Preview theme">
                <button type="button" className={theme === "light" ? "selected" : ""} onClick={() => setTheme("light")}>Light</button>
                <button type="button" className={theme === "dark" ? "selected" : ""} onClick={() => setTheme("dark")}>Dark</button>
              </div>
            </div>
            <div className="theme-preview" style={{ backgroundColor: activeTheme.background, color: activeTheme.text, borderColor: activeTheme.border }}>
              <div className="theme-preview-card" style={{ backgroundColor: activeTheme.surface, borderColor: activeTheme.border }}>
                <div className="theme-preview-topline">
                  <span className="theme-preview-dot" style={{ backgroundColor: activeTheme.action }} />
                  <strong>Sample product surface</strong>
                  <span className="theme-label">{theme} theme</span>
                </div>
                <p style={{ color: activeTheme.muted }}>A realistic combination of surfaces, content and interactive color tokens.</p>
                <button type="button" style={{ backgroundColor: activeTheme.action, color: activeTheme.actionText }}>Primary action</button>
              </div>
            </div>
          </section>

          <section className="docs-section usage-section" id="usage-guidelines">
            <div className="docs-section-heading">
              <div>
                <h2>Usage guidelines</h2>
                <p>Apply color with intent. Use tokens instead of one-off values in product interfaces.</p>
              </div>
            </div>
            <div className="guideline-grid">
              <article className="guideline-card">
                <h3>Brand colors</h3>
                <p>Reserve brand colors for identity, primary actions and moments that reinforce a product’s theme. Samples above are temporary and must not be treated as approved brand values.</p>
              </article>
              <article className="guideline-card">
                <h3>Neutral colors</h3>
                <p>Use the neutral scale for page surfaces, dividers, secondary content and layout structure. Create hierarchy through consistent token steps.</p>
              </article>
              <article className="guideline-card">
                <h3>Semantic colors</h3>
                <p>Use success, warning, error and information colors only when their meaning applies. Pair status colors with a label or icon rather than color alone.</p>
              </article>
              <article className="guideline-card">
                <h3>Background, text and borders</h3>
                <p>Choose role-based tokens to support clear content hierarchy. Keep essential text legible against its actual background and retain visible focus indicators.</p>
              </article>
            </div>
            <div className="accessibility-note">
              <strong>Accessibility check</strong>
              <p>For WCAG 2.2 AA, target at least 4.5:1 contrast for normal text and 3:1 for large text and meaningful UI boundaries. Verify each foreground/background pairing in its final context, support keyboard-visible focus, and never communicate meaning through color alone.</p>
            </div>
          </section>
        </article>

        <aside className="on-this-page">
          <p>On this page</p>
          <nav aria-label="On this page">
            {pageSections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>{section.title}</a>
            ))}
          </nav>
          <a className="toc-theme-link" href="#theme-preview">Theme preview</a>
        </aside>
      </div>
    </AppShell>
  );
}
