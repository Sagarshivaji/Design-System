"use client";

import { useMemo, useState } from "react";
import { AppShell, Icon } from "../../components/app-shell";
import {
  LAYOUT_SPACING_GUIDELINES,
  RESPONSIVE_SPACING_GUIDANCE,
  SPACING_APPLICATIONS,
  SPACING_BASE_UNIT_PX,
  SPACING_CODE_EXAMPLES,
  SPACING_SCALE,
} from "@techgene/tokens";

type Axis = "horizontal" | "vertical";

const pageSections = [
  { id: "spacing-scale", title: "Spacing scale" },
  { id: "spacing-playground", title: "Spacing playground" },
  { id: "component-spacing", title: "Component spacing" },
  { id: "layout-spacing", title: "Layout spacing" },
  { id: "responsive-spacing", title: "Responsive spacing" },
  { id: "usage-guidelines", title: "Usage guidelines" },
  { id: "developer-reference", title: "Developer reference" },
];

const documentationUrl = "/foundations/spacing";

function getSpacingValue(step: number) {
  return SPACING_SCALE.find((item) => item.step === step) ?? SPACING_SCALE[0];
}

function applicationPreview(kind: string, steps: readonly number[]) {
  const first = getSpacingValue(steps[0]);
  const second = getSpacingValue(steps[1] ?? steps[0]);

  if (kind === "button") {
    return <button className="spacing-example-button" type="button" style={{ padding: `var(${first.cssVariable}) var(${second.cssVariable})` }}>Continue</button>;
  }
  if (kind === "input") {
    return <input className="spacing-example-input" aria-label="Example input" value="Your email address" readOnly style={{ padding: `var(${first.cssVariable}) var(${second.cssVariable})` }} />;
  }
  if (kind === "card") {
    return (
      <div className="spacing-example-card" style={{ padding: `var(${first.cssVariable})` }}>
        <strong>Project summary</strong>
        <span>Card content sits within a consistent inset.</span>
      </div>
    );
  }
  if (kind === "form") {
    return (
      <div className="spacing-example-form" style={{ gap: `var(${first.cssVariable})` }}>
        <strong>Work email</strong>
        <div className="spacing-example-input">name@company.com</div>
        <span>We’ll use this for account updates.</span>
      </div>
    );
  }
  if (kind === "table") {
    return (
      <div className="spacing-example-table">
        <div style={{ padding: `var(${first.cssVariable}) var(${second.cssVariable})` }}>Component</div>
        <div style={{ padding: `var(${first.cssVariable}) var(${second.cssVariable})` }}>Status</div>
        <div style={{ padding: `var(${first.cssVariable}) var(${second.cssVariable})` }}>Button</div>
        <div style={{ padding: `var(${first.cssVariable}) var(${second.cssVariable})` }}>Ready</div>
      </div>
    );
  }
  if (kind === "section") {
    return (
      <div className="spacing-example-sections" style={{ gap: `var(${first.cssVariable})` }}>
        <span>Section A</span>
        <span>Section B</span>
      </div>
    );
  }
  if (kind === "page") {
    return (
      <div className="spacing-example-page" style={{ paddingInline: `var(${first.cssVariable})` }}>
        <span>Page content</span>
      </div>
    );
  }
  return (
    <div className="spacing-example-sidebar" style={{ gap: `var(${first.cssVariable})` }}>
      <span>Overview</span>
      <span>Components</span>
      <span>Foundations</span>
    </div>
  );
}

export default function SpacingPage() {
  const [copyStatus, setCopyStatus] = useState("");
  const [selectedStep, setSelectedStep] = useState(4);
  const [axis, setAxis] = useState<Axis>("horizontal");
  const selectedSpacing = getSpacingValue(selectedStep);
  const spacingVariables = useMemo(
    () => SPACING_SCALE.map((token) => `${token.cssVariable}: ${token.cssValue};`).join("\n"),
    [],
  );
  const tokenExample = SPACING_CODE_EXAMPLES.map((step) => getSpacingValue(step));
  const tokenCss = `:root {\n${tokenExample.map((token) => `  ${token.cssVariable}: ${token.cssValue};`).join("\n")}\n}`;
  const usageCss = `.stack {\n  display: flex;\n  gap: var(${getSpacingValue(4).cssVariable});\n}`;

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
      <style>{`.spacing-docs {\n${spacingVariables}\n}`}</style>
      <div className="docs-layout spacing-docs">
        <article className="docs-article">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Overview</a>
            <span aria-hidden="true">/</span>
            <a href="/foundations/colors">Foundations</a>
            <span aria-hidden="true">/</span>
            <span>Spacing</span>
          </nav>

          <header className="docs-header">
            <p className="eyebrow">Foundations</p>
            <div className="docs-title-row">
              <div>
                <h1>Spacing</h1>
                <p className="docs-description">
                  Our spacing system establishes consistent relationships between elements, improving readability, hierarchy and layout consistency across all Techgene applications.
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

          <section className="docs-section" id="spacing-scale">
            <div className="docs-section-heading">
              <div>
                <h2>Spacing scale</h2>
                <p>A configurable, 4px-base scale. Each step is available as a token and CSS custom property.</p>
              </div>
              <span className="spacing-base-badge">{SPACING_BASE_UNIT_PX}px base unit</span>
            </div>
            <div className="spacing-scale-list">
              {SPACING_SCALE.map((token) => (
                <article className="spacing-scale-row" key={token.token}>
                  <div className="spacing-scale-identity">
                    <strong>{token.token}</strong>
                    <code>{token.cssVariable}</code>
                  </div>
                  <span className="spacing-value">{token.cssValue}</span>
                  <div className="spacing-bar-track" aria-label={`${token.cssValue} visual spacing width`}>
                    <span
                      className={`spacing-bar-fill ${token.value === 0 ? "zero" : ""}`}
                      style={{ width: `var(${token.cssVariable})` }}
                    />
                  </div>
                  <div className="spacing-copy-actions">
                    <button type="button" onClick={() => void copy(token.token, token.token)}>Copy token</button>
                    <button type="button" onClick={() => void copy(token.cssValue, `${token.token} CSS value`)}>Copy CSS value</button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="spacing-playground">
            <div className="docs-section-heading">
              <div>
                <h2>Spacing playground</h2>
                <p>Choose a token and compare its horizontal or vertical effect between related elements.</p>
              </div>
            </div>
            <div className="spacing-playground">
              <div className="spacing-playground-controls">
                <label className="spacing-select-control">
                  <span>Spacing token</span>
                  <select value={selectedStep} onChange={(event) => setSelectedStep(Number(event.target.value))}>
                    {SPACING_SCALE.map((token) => (
                      <option key={token.token} value={token.step}>{token.token} · {token.cssValue}</option>
                    ))}
                  </select>
                </label>
                <div className="spacing-axis-control" role="group" aria-label="Spacing direction">
                  <span>Direction</span>
                  <div>
                    {(["horizontal", "vertical"] as const).map((direction) => (
                      <button
                        type="button"
                        key={direction}
                        className={axis === direction ? "selected" : ""}
                        aria-pressed={axis === direction}
                        onClick={() => setAxis(direction)}
                      >
                        {direction === "horizontal" ? "Horizontal" : "Vertical"}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="spacing-measurement">
                  <span>Selected measurement</span>
                  <strong>{selectedSpacing.token}</strong>
                  <b>{selectedSpacing.cssValue}</b>
                  <button type="button" onClick={() => void copy(selectedSpacing.token, selectedSpacing.token)}>Copy token</button>
                </div>
              </div>
              <div className="spacing-playground-stage">
                <p>{axis === "horizontal" ? "Horizontal gap between elements" : "Vertical gap between elements"}</p>
                <div
                  className={`spacing-playground-samples ${axis}`}
                  style={{ gap: `var(${selectedSpacing.cssVariable})` }}
                >
                  <span>Element A</span>
                  <span>Element B</span>
                  <span>Element C</span>
                </div>
                <div className="spacing-playground-ruler" aria-hidden="true">
                  <span style={{ width: `var(${selectedSpacing.cssVariable})` }} />
                  <strong>{selectedSpacing.cssValue}</strong>
                </div>
              </div>
            </div>
          </section>

          <section className="docs-section" id="component-spacing">
            <div className="docs-section-heading">
              <div>
                <h2>Component spacing</h2>
                <p>Use consistent tokens for component insets and relationships inside familiar UI patterns.</p>
              </div>
            </div>
            <div className="spacing-applications-grid">
              {SPACING_APPLICATIONS.map((application) => (
                <article className="spacing-application-card" key={application.title}>
                  <div className="spacing-application-heading">
                    <h3>{application.title}</h3>
                    <code>{application.token}</code>
                  </div>
                  <p>{application.description}</p>
                  <div className={`spacing-application-preview usage-${application.kind}`}>
                    {applicationPreview(application.kind, application.steps)}
                  </div>
                  <code className="spacing-application-css">{application.css}</code>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="layout-spacing">
            <div className="docs-section-heading">
              <div>
                <h2>Layout spacing</h2>
                <p>Increase spacing as the relationship between elements becomes less direct.</p>
              </div>
            </div>
            <div className="layout-spacing-guides">
              {LAYOUT_SPACING_GUIDELINES.map((guideline) => (
                <article className="layout-spacing-guide" key={guideline.title}>
                  <div className="layout-spacing-guide-copy">
                    <h3>{guideline.title}</h3>
                    <span>{guideline.token}</span>
                    <p>{guideline.description}</p>
                  </div>
                  <div className="layout-spacing-visual" aria-label={`${guideline.title} spacing visual`}>
                    {guideline.steps.map((step, index) => {
                      const token = getSpacingValue(step);
                      return (
                        <div className="layout-spacing-visual-item" key={`${token.token}-${index}`}>
                          <span style={{ width: `var(${token.cssVariable})` }} />
                          <code>{token.token}</code>
                        </div>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="responsive-spacing">
            <div className="docs-section-heading">
              <div>
                <h2>Responsive spacing</h2>
                <p>Adapt page insets and section gaps by choosing the nearest approved token at each breakpoint.</p>
              </div>
            </div>
            <div className="responsive-spacing-grid">
              {RESPONSIVE_SPACING_GUIDANCE.map((guidance) => {
                const pageInset = getSpacingValue(guidance.pageInset);
                const sectionGap = getSpacingValue(guidance.sectionGap);
                return (
                  <article className="responsive-spacing-card" key={guidance.name}>
                    <div className="responsive-spacing-heading">
                      <strong>{guidance.name}</strong>
                      <span>{guidance.width}</span>
                    </div>
                    <div className="responsive-spacing-measure">
                      <span>Page inset</span>
                      <code>{pageInset.token}</code>
                      <b>{pageInset.cssValue}</b>
                    </div>
                    <div className="responsive-spacing-measure">
                      <span>Section gap</span>
                      <code>{sectionGap.token}</code>
                      <b>{sectionGap.cssValue}</b>
                    </div>
                    <div className="responsive-spacing-demo" style={{ paddingInline: `var(${pageInset.cssVariable})`, gap: `var(${sectionGap.cssVariable})` }}>
                      <span />
                      <span />
                      <span />
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="docs-section usage-section" id="usage-guidelines">
            <div className="docs-section-heading">
              <div>
                <h2>Usage guidelines</h2>
                <p>Build rhythm with the shared scale rather than one-off values.</p>
              </div>
            </div>
            <div className="spacing-do-dont">
              <article className="spacing-guideline-card do-card">
                <h3>Do</h3>
                <ul>
                  <li>Use defined spacing tokens from the shared scale.</li>
                  <li>Maintain consistent gaps between related elements.</li>
                  <li>Use larger spacing to separate major sections.</li>
                  <li>Use smaller spacing for closely related content.</li>
                </ul>
              </article>
              <article className="spacing-guideline-card dont-card">
                <h3>Don’t</h3>
                <ul>
                  <li>Introduce arbitrary spacing values.</li>
                  <li>Mix inconsistent padding values in similar components.</li>
                  <li>Use spacing to compensate for incorrect alignment.</li>
                </ul>
              </article>
            </div>
          </section>

          <section className="docs-section" id="developer-reference">
            <div className="docs-section-heading">
              <div>
                <h2>Developer reference</h2>
                <p>Spacing tokens are exported from the shared <code>@techgene/tokens</code> workspace package.</p>
              </div>
            </div>
            <div className="spacing-developer-grid">
              <article className="spacing-developer-card">
                <div className="spacing-developer-heading">
                  <div>
                    <h3>CSS custom properties</h3>
                    <p>Generated directly from the shared scale.</p>
                  </div>
                  <button type="button" onClick={() => void copy(tokenCss, "CSS variables")}>Copy CSS</button>
                </div>
                <pre><code>{tokenCss}</code></pre>
              </article>
              <article className="spacing-developer-card">
                <div className="spacing-developer-heading">
                  <div>
                    <h3>Usage</h3>
                    <p>Reference a token in layout CSS.</p>
                  </div>
                  <button type="button" onClick={() => void copy(usageCss, "Usage example")}>Copy example</button>
                </div>
                <pre><code>{usageCss}</code></pre>
              </article>
            </div>
            <div className="spacing-token-reference">
              {SPACING_CODE_EXAMPLES.map((step) => {
                const token = getSpacingValue(step);
                return (
                  <div className="spacing-token-reference-row" key={token.token}>
                    <code>{token.token}</code>
                    <span>{token.cssVariable}: {token.cssValue};</span>
                    <button type="button" onClick={() => void copy(token.token, token.token)}>Copy token</button>
                    <button type="button" onClick={() => void copy(`${token.cssVariable}: ${token.cssValue};`, `${token.token} CSS`)}>Copy CSS</button>
                  </div>
                );
              })}
            </div>
            <p className="spacing-extension-note">
              The base unit and step list are configurable in the shared token package. Add approved extensions there so every consuming application uses the same source of truth.
            </p>
          </section>
        </article>

        <aside className="on-this-page">
          <p>On this page</p>
          <nav aria-label="On this page">
            {pageSections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>{section.title}</a>
            ))}
          </nav>
        </aside>
      </div>
    </AppShell>
  );
}
