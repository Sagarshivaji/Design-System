"use client";

import { useMemo, useState } from "react";
import { AppShell, Icon } from "../../components/app-shell";
import {
  RADIUS_CODE_EXAMPLES,
  RADIUS_COMPONENT_MAPPINGS,
  RADIUS_CUSTOMIZATION,
  RADIUS_DO_DONT,
  RADIUS_GUIDELINES,
  RADIUS_SCALE,
} from "@techgene/tokens";

const pageSections = [
  { id: "radius-scale", title: "Radius scale" },
  { id: "radius-playground", title: "Radius playground" },
  { id: "component-mapping", title: "Component mapping" },
  { id: "usage-guidelines", title: "Usage guidelines" },
  { id: "developer-reference", title: "Developer reference" },
];

function getRadiusToken(tokenName: string) {
  return RADIUS_SCALE.find((token) => token.token === tokenName) ?? RADIUS_SCALE[0];
}

export default function BorderRadiusPage() {
  const [copyStatus, setCopyStatus] = useState("");
  const [selectedId, setSelectedId] = useState("md");
  const [customEnabled, setCustomEnabled] = useState(false);
  const [customValue, setCustomValue] = useState<number>(RADIUS_CUSTOMIZATION.defaultValue);
  const selectedToken = RADIUS_SCALE.find((token) => token.id === selectedId) ?? RADIUS_SCALE[3];
  const selectedValue = customEnabled ? customValue : selectedToken.value;
  const selectedCssValue = `${selectedValue}px`;

  const cssVariables = useMemo(
    () => RADIUS_SCALE.map((token) => `${token.cssVariable}: ${token.cssValue};`).join("\n"),
    [],
  );
  const cssVariablesCode = `:root {\n${RADIUS_SCALE.map((token) => `  ${token.cssVariable}: ${token.cssValue};`).join("\n")}\n}`;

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
      <style>{`.radius-docs {\n${cssVariables}\n}`}</style>
      <div className="docs-layout radius-docs">
        <article className="docs-article">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Overview</a>
            <span aria-hidden="true">/</span>
            <a href="/foundations/colors">Foundations</a>
            <span aria-hidden="true">/</span>
            <span>Border Radius</span>
          </nav>

          <header className="docs-header">
            <p className="eyebrow">Foundations</p>
            <div className="docs-title-row">
              <div>
                <h1>Border Radius</h1>
                <p className="docs-description">
                  Our border radius system creates consistent corner treatments across interface elements, helping establish visual hierarchy and a recognizable design language.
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

          <section className="docs-section" id="radius-scale">
            <div className="docs-section-heading">
              <div>
                <h2>Radius scale</h2>
                <p>A shared set of corner treatments for clear, consistent component shapes.</p>
              </div>
              <span className="proposed-defaults-badge">Proposed defaults</span>
            </div>
            <p className="radius-proposed-note">These values are proposed defaults pending approval by the design-system team.</p>
            <div className="radius-scale-grid">
              {RADIUS_SCALE.map((token) => (
                <article className="radius-scale-card" key={token.token}>
                  <div className="radius-scale-heading">
                    <strong>{token.token}</strong>
                    <span>{token.cssValue}</span>
                  </div>
                  <div className="radius-scale-preview" aria-label={`${token.token} visual preview`}>
                    <span style={{ borderRadius: `var(${token.cssVariable})` }} />
                  </div>
                  <p>{token.usage}</p>
                  <code>{token.cssVariable}</code>
                  <div className="radius-copy-actions">
                    <button type="button" onClick={() => void copy(token.token, token.token)}>Copy token</button>
                    <button type="button" onClick={() => void copy(token.cssValue, `${token.token} CSS value`)}>Copy CSS value</button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="radius-playground">
            <div className="docs-section-heading">
              <div>
                <h2>Radius playground</h2>
                <p>Select a token or enable a custom value to compare corner treatments on common UI elements.</p>
              </div>
            </div>
            <div className="radius-playground">
              <div className="radius-playground-controls">
                <label className="radius-playground-control">
                  <span>Radius token</span>
                  <select value={selectedId} onChange={(event) => setSelectedId(event.target.value)}>
                    {RADIUS_SCALE.map((token) => <option value={token.id} key={token.id}>{token.token} · {token.cssValue}</option>)}
                  </select>
                </label>
                <label className="radius-custom-toggle">
                  <input type="checkbox" checked={customEnabled} onChange={(event) => setCustomEnabled(event.target.checked)} />
                  <span>Use custom radius value</span>
                </label>
                <label className="radius-playground-control">
                  <span>Custom value <output>{customEnabled ? `${customValue}px` : "Use token value"}</output></span>
                  <input
                    type="range"
                    min={RADIUS_CUSTOMIZATION.minimum}
                    max={RADIUS_CUSTOMIZATION.maximum}
                    step={RADIUS_CUSTOMIZATION.step}
                    value={customValue}
                    disabled={!customEnabled}
                    onChange={(event) => {
                      setCustomValue(Number(event.target.value));
                      setCustomEnabled(true);
                    }}
                  />
                </label>
                <div className="radius-selected-value">
                  <span>Selected value</span>
                  <strong>{customEnabled ? "Custom override" : selectedToken.token}</strong>
                  <b>{selectedCssValue}</b>
                  <div>
                    <button type="button" onClick={() => void copy(selectedToken.token, selectedToken.token)}>Copy token</button>
                    <button type="button" onClick={() => void copy(selectedCssValue, "CSS value")}>Copy CSS value</button>
                  </div>
                </div>
              </div>
              <div className="radius-preview-grid">
                <article className="radius-component-preview">
                  <span>Card</span>
                  <div className="radius-preview-card" style={{ borderRadius: selectedCssValue }}>
                    <strong>Project overview</strong>
                    <p>Card surfaces use a consistent, proportional corner radius.</p>
                  </div>
                </article>
                <article className="radius-component-preview">
                  <span>Button</span>
                  <button className="radius-preview-button" style={{ borderRadius: selectedCssValue }} type="button">Continue</button>
                </article>
                <article className="radius-component-preview">
                  <span>Input</span>
                  <input className="radius-preview-input" style={{ borderRadius: selectedCssValue }} aria-label="Preview input field" readOnly value="Search settings" />
                </article>
                <article className="radius-component-preview">
                  <span>Image container</span>
                  <div className="radius-preview-image" style={{ borderRadius: selectedCssValue }} role="img" aria-label="Abstract image preview" />
                </article>
                <article className="radius-component-preview radius-modal-preview">
                  <span>Modal</span>
                  <div className="radius-preview-modal" style={{ borderRadius: selectedCssValue }}>
                    <strong>Save changes?</strong>
                    <p>Your updates are ready to apply.</p>
                    <button type="button">Save</button>
                  </div>
                </article>
              </div>
            </div>
          </section>

          <section className="docs-section" id="component-mapping">
            <div className="docs-section-heading">
              <div>
                <h2>Component mapping</h2>
                <p>Use these recommendations as a starting point for component-specific radius choices.</p>
              </div>
            </div>
            <div className="radius-mapping-grid">
              {RADIUS_COMPONENT_MAPPINGS.map((mapping) => {
                const token = getRadiusToken(mapping.previewToken);
                const shapeStyle = mapping.shape === "drawer"
                  ? { borderTopLeftRadius: `var(${token.cssVariable})`, borderBottomLeftRadius: `var(${token.cssVariable})` }
                  : { borderRadius: `var(${token.cssVariable})` };
                return (
                  <article className="radius-mapping-card" key={mapping.name}>
                    <div className="radius-mapping-header">
                      <h3>{mapping.name}</h3>
                      <span>{mapping.recommendation}</span>
                    </div>
                    <div className="radius-mapping-preview">
                      <span className={`radius-mapping-shape ${mapping.shape ?? ""}`} style={shapeStyle} />
                    </div>
                    <code>{mapping.tokenNames.join(" / ")}</code>
                    <p>{mapping.note}</p>
                  </article>
                );
              })}
            </div>
            <p className="radius-exception-note">
              These mappings are recommendations. Individual components may have approved exceptions documented with their component specifications.
            </p>
          </section>

          <section className="docs-section usage-section" id="usage-guidelines">
            <div className="docs-section-heading">
              <div>
                <h2>Radius guidelines</h2>
                <p>Apply corner treatments consistently and intentionally across all brand themes.</p>
              </div>
            </div>
            <div className="radius-guideline-list">
              {RADIUS_GUIDELINES.map((guideline, index) => {
                const token = RADIUS_SCALE[index + 2] ?? RADIUS_SCALE[3];
                return (
                  <div className="radius-guideline-row" key={guideline}>
                    <span className="radius-guideline-swatch" style={{ borderRadius: `var(${token.cssVariable})` }} />
                    <p>{guideline}</p>
                    <code>{token.token}</code>
                  </div>
                );
              })}
            </div>
            <div className="radius-do-dont">
              <article className="radius-guideline-card do">
                <h3>Do</h3>
                <ul>{RADIUS_DO_DONT.do.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
              <article className="radius-guideline-card dont">
                <h3>Don’t</h3>
                <ul>{RADIUS_DO_DONT.dont.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            </div>
          </section>

          <section className="docs-section" id="developer-reference">
            <div className="docs-section-heading">
              <div>
                <h2>Developer reference</h2>
                <p>Radius tokens are exported from the shared <code>@techgene/tokens</code> workspace package.</p>
              </div>
            </div>
            <article className="radius-token-reference">
              <div className="radius-code-header">
                <div>
                  <h3>CSS custom properties</h3>
                  <p>Generated from the proposed radius scale.</p>
                </div>
                <button type="button" onClick={() => void copy(cssVariablesCode, "Radius CSS variables")}>Copy CSS</button>
              </div>
              <pre><code>{cssVariablesCode}</code></pre>
            </article>
            <div className="radius-code-grid">
              {RADIUS_CODE_EXAMPLES.map((example) => (
                <article className="radius-code-card" key={example.title}>
                  <div className="radius-code-header">
                    <div>
                      <h3>{example.title}</h3>
                      <p>{example.description}</p>
                    </div>
                    <button type="button" onClick={() => void copy(example.code, `${example.title} example`)}>Copy code</button>
                  </div>
                  <pre><code>{example.code}</code></pre>
                </article>
              ))}
            </div>
            <div className="radius-token-list">
              {RADIUS_SCALE.map((token) => (
                <div className="radius-token-row" key={token.token}>
                  <code>{token.token}</code>
                  <span>{token.cssVariable}: {token.cssValue};</span>
                  <button type="button" onClick={() => void copy(token.token, token.token)}>Copy token</button>
                  <button type="button" onClick={() => void copy(`${token.cssVariable}: ${token.cssValue};`, `${token.token} CSS`)}>Copy CSS</button>
                </div>
              ))}
            </div>
          </section>
        </article>

        <aside className="on-this-page">
          <p>On this page</p>
          <nav aria-label="On this page">
            {pageSections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}
          </nav>
        </aside>
      </div>
    </AppShell>
  );
}
