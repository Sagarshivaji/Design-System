"use client";

import { useState, type CSSProperties } from "react";
import { AppShell, Icon } from "../../components/app-shell";
import {
  CUSTOM_FONT_TOKENS,
  FONT_FAMILIES,
  FONT_METRICS,
  FONT_WEIGHTS,
  FONT_WEIGHT_SENTENCE,
  PLAYGROUND_DEFAULTS,
  RESPONSIVE_BREAKPOINTS,
  TYPE_SCALE,
  type FontFamilyId,
  type TypeStyle,
} from "./tokens";

const pageSections = [
  { id: "font-families", title: "Font families" },
  { id: "type-scale", title: "Type scale" },
  { id: "font-weights", title: "Font weights" },
  { id: "text-styles", title: "Text styles" },
  { id: "typography-playground", title: "Typography playground" },
  { id: "responsive-typography", title: "Responsive typography" },
  { id: "usage-guidelines", title: "Usage guidelines" },
];

const alphabetPreview = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercasePreview = "abcdefghijklmnopqrstuvwxyz";
const characterPreview = "0123456789  !?&@#$%()[]{}";

function specimenStyle(style: TypeStyle): CSSProperties {
  return {
    fontFamily: FONT_FAMILIES[style.family].cssValue,
    fontSize: style.fontSize,
    fontWeight: style.fontWeight,
    lineHeight: style.lineHeight,
    letterSpacing: style.letterSpacing,
  };
}

function cssDeclarations(style: TypeStyle) {
  return [
    `font-family: ${FONT_FAMILIES[style.family].cssValue};`,
    `font-size: ${style.fontSize};`,
    `font-weight: ${style.fontWeight};`,
    `line-height: ${style.lineHeight};`,
    `letter-spacing: ${style.letterSpacing};`,
  ].join("\n");
}

export default function TypographyPage() {
  const [copyStatus, setCopyStatus] = useState("");
  const [sample, setSample] = useState(PLAYGROUND_DEFAULTS.sample);
  const [family, setFamily] = useState<FontFamilyId>(PLAYGROUND_DEFAULTS.family);
  const [fontSize, setFontSize] = useState(PLAYGROUND_DEFAULTS.fontSize);
  const [fontWeight, setFontWeight] = useState(PLAYGROUND_DEFAULTS.fontWeight);
  const [lineHeight, setLineHeight] = useState(PLAYGROUND_DEFAULTS.lineHeight);
  const [styleId, setStyleId] = useState(PLAYGROUND_DEFAULTS.styleId);

  const selectedStyle = TYPE_SCALE.find((style) => style.id === styleId) ?? TYPE_SCALE[8];
  const familyToken = FONT_FAMILIES[family];
  const weightToken = FONT_WEIGHTS.find((weight) => weight.value === fontWeight)?.token ?? CUSTOM_FONT_TOKENS.weight;
  const lineHeightToken = Object.values(FONT_METRICS.lineHeight).find((metric) => Number(metric.value) === lineHeight)?.token ?? CUSTOM_FONT_TOKENS.lineHeight;
  const playgroundTokens = [
    familyToken.token,
    selectedStyle.token,
    weightToken,
    lineHeightToken,
  ];
  const playgroundCss = [
    `font-family: ${familyToken.cssValue};`,
    `font-size: ${fontSize}px;`,
    `font-weight: ${fontWeight};`,
    `line-height: ${lineHeight};`,
    `letter-spacing: ${selectedStyle.letterSpacing};`,
  ].join("\n");

  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(`${label} copied`);
    } catch {
      setCopyStatus(`Could not copy ${label}. Check clipboard permissions and try again.`);
    }
  }

  function chooseStyle(id: string) {
    const style = TYPE_SCALE.find((item) => item.id === id);
    if (!style) return;
    setStyleId(id);
    setFamily(style.family);
    setFontSize(parseInt(style.fontSize, 10));
    setFontWeight(style.fontWeight);
    setLineHeight(parseFloat(style.lineHeight));
  }

  function copyPageLink() {
    void copy(window.location.href, "Page link");
  }

  return (
    <AppShell>
      <div className="docs-layout">
        <article className="docs-article typography-docs">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Overview</a>
            <span aria-hidden="true">/</span>
            <a href="/foundations/colors">Foundations</a>
            <span aria-hidden="true">/</span>
            <span>Typography</span>
          </nav>

          <header className="docs-header">
            <p className="eyebrow">Foundations</p>
            <div className="docs-title-row">
              <div>
                <h1>Typography</h1>
                <p className="docs-description">
                  Our typography system establishes a clear visual hierarchy and ensures readable, consistent communication across all Techgene products.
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

          <section className="docs-section" id="font-families">
            <div className="docs-section-heading">
              <div>
                <h2>Font families</h2>
                <p>Inter is the initial primary-family placeholder; font stacks are configurable from typography tokens.</p>
              </div>
            </div>
            <div className="font-family-grid">
              {Object.values(FONT_FAMILIES).map((font) => (
                <article className="font-family-card" key={font.id}>
                  <div className="font-family-heading">
                    <div>
                      <h3>{font.name}</h3>
                      <p>{font.purpose}</p>
                    </div>
                    <span className="family-kind">{font.id}</span>
                  </div>
                  <div className="font-character-preview" style={{ fontFamily: font.cssValue }}>
                    <p>{alphabetPreview}</p>
                    <p>{lowercasePreview}</p>
                    <p>{characterPreview}</p>
                  </div>
                  <code className="font-family-css">{font.cssValue}</code>
                  <div className="token-action-row">
                    <code>{font.token}</code>
                    <button type="button" onClick={() => void copy(font.token, `${font.name} token`)}>Copy token</button>
                    <button type="button" onClick={() => void copy(`font-family: ${font.cssValue};`, `${font.name} CSS`)}>Copy CSS</button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="type-scale">
            <div className="docs-section-heading">
              <div>
                <h2>Type scale</h2>
                <p>Each style pairs a live specimen with its size, weight, line height and letter spacing.</p>
              </div>
            </div>
            <div className="type-scale-list">
              {TYPE_SCALE.map((style) => (
                <article className="type-specimen" key={style.id}>
                  <div className="type-specimen-meta">
                    <strong>{style.name}</strong>
                    <code>{style.token}</code>
                    <div className="type-metrics">
                      <span>{style.fontSize}</span>
                      <span>Weight {style.fontWeight}</span>
                      <span>Line {style.lineHeight}</span>
                      <span>Tracking {style.letterSpacing}</span>
                    </div>
                  </div>
                  <p className="type-specimen-preview" style={specimenStyle(style)}>{style.preview}</p>
                  <div className="type-specimen-actions">
                    <button type="button" onClick={() => void copy(style.token, `${style.name} token`)}>Copy token</button>
                    <button type="button" onClick={() => void copy(cssDeclarations(style), `${style.name} CSS`)}>Copy CSS</button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="font-weights">
            <div className="docs-section-heading">
              <div>
                <h2>Font weights</h2>
                <p>Use weight to distinguish hierarchy without reducing readability.</p>
              </div>
            </div>
            <div className="font-weight-list">
              {FONT_WEIGHTS.map((weight) => (
                <article className="font-weight-row" key={weight.value}>
                  <span className="font-weight-label">
                    <strong>{weight.name}</strong>
                    <code>{weight.value} · {weight.token}</code>
                  </span>
                  <p style={{ fontFamily: FONT_FAMILIES.primary.cssValue, fontWeight: weight.value }}>{FONT_WEIGHT_SENTENCE}</p>
                  <button type="button" onClick={() => void copy(weight.token, `${weight.name} token`)}>Copy token</button>
                  <button type="button" onClick={() => void copy(`font-weight: ${weight.value};`, `${weight.name} CSS`)}>Copy CSS</button>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="text-styles">
            <div className="docs-section-heading">
              <div>
                <h2>Text styles</h2>
                <p>Apply a consistent type role to each kind of interface content.</p>
              </div>
            </div>
            <div className="text-style-list">
              {[
                { label: "Headings", ids: ["heading-1", "heading-2", "heading-3"] },
                { label: "Body text", ids: ["body-large", "body-medium"] },
                { label: "Labels", ids: ["label-large", "label-medium"] },
                { label: "Supporting text", ids: ["body-small"] },
                { label: "Captions", ids: ["caption"] },
              ].map((group) => (
                <article className="text-style-row" key={group.label}>
                  <h3>{group.label}</h3>
                  <div>
                    {group.ids.map((id) => {
                      const style = TYPE_SCALE.find((item) => item.id === id);
                      if (!style) return null;
                      return (
                        <div className="text-style-sample" key={style.id}>
                          <span className="text-style-name">{style.name}</span>
                          <p style={specimenStyle(style)}>{style.preview}</p>
                          <button type="button" onClick={() => void copy(style.token, `${style.name} token`)}>Copy token</button>
                        </div>
                      );
                    })}
                  </div>
                </article>
              ))}
              <article className="text-style-row">
                <h3>Links</h3>
                <div className="text-style-sample">
                  <span className="text-style-name">Body Medium · Interactive</span>
                  <a className="typography-link-sample" href="#typography-playground" style={specimenStyle(TYPE_SCALE[8])}>Explore the typography playground</a>
                  <button type="button" onClick={() => void copy(TYPE_SCALE[8].token, "Link style token")}>Copy token</button>
                </div>
              </article>
              <article className="text-style-row">
                <h3>Code snippets</h3>
                <div className="text-style-sample">
                  <span className="text-style-name">Monospace · Inline code</span>
                  <code className="code-sample" style={{ fontFamily: FONT_FAMILIES.monospace.cssValue }}>font.size.body.medium</code>
                  <button type="button" onClick={() => void copy(FONT_FAMILIES.monospace.token, "Monospace token")}>Copy token</button>
                </div>
              </article>
            </div>
          </section>

          <section className="docs-section" id="typography-playground">
            <div className="docs-section-heading">
              <div>
                <h2>Typography playground</h2>
                <p>Adjust the sample to explore the system and inspect the resulting tokens and CSS.</p>
              </div>
            </div>
            <div className="playground-layout">
              <div className="playground-controls">
                <label className="playground-control">
                  <span>Sample text</span>
                  <textarea value={sample} onChange={(event) => setSample(event.target.value)} rows={3} />
                </label>
                <label className="playground-control">
                  <span>Text style</span>
                  <select value={styleId} onChange={(event) => chooseStyle(event.target.value)}>
                    {TYPE_SCALE.map((style) => <option value={style.id} key={style.id}>{style.name}</option>)}
                  </select>
                </label>
                <label className="playground-control">
                  <span>Font family</span>
                  <select value={family} onChange={(event) => setFamily(event.target.value as FontFamilyId)}>
                    {Object.values(FONT_FAMILIES).map((font) => <option value={font.id} key={font.id}>{font.name}</option>)}
                  </select>
                </label>
                <label className="playground-control">
                  <span>Font size <output>{fontSize}px</output></span>
                  <input type="range" min="11" max="64" step="1" value={fontSize} onChange={(event) => setFontSize(Number(event.target.value))} />
                </label>
                <label className="playground-control">
                  <span>Font weight <output>{fontWeight}</output></span>
                  <select value={fontWeight} onChange={(event) => setFontWeight(Number(event.target.value))}>
                    {FONT_WEIGHTS.map((weight) => <option value={weight.value} key={weight.value}>{weight.name} ({weight.value})</option>)}
                  </select>
                </label>
                <label className="playground-control">
                  <span>Line height <output>{lineHeight.toFixed(2)}</output></span>
                  <input type="range" min="1" max="2" step="0.05" value={lineHeight} onChange={(event) => setLineHeight(Number(event.target.value))} />
                </label>
              </div>
              <div className="playground-result">
                <div className="playground-preview" style={{
                  fontFamily: familyToken.cssValue,
                  fontSize: `${fontSize}px`,
                  fontWeight,
                  lineHeight,
                  letterSpacing: selectedStyle.letterSpacing,
                }}>
                  {sample || "Your text preview will appear here."}
                </div>
                <p className="playground-preview-hint">Live preview · {familyToken.name} · {selectedStyle.name}</p>
                <div className="generated-tokens">
                  <div className="generated-tokens-heading">
                    <strong>Generated token references</strong>
                    <button type="button" onClick={() => void copy(playgroundTokens.join("\n"), "Token names")}>Copy tokens</button>
                  </div>
                  <div className="generated-token-list">
                    {playgroundTokens.map((token) => <code key={token}>{token}</code>)}
                  </div>
                  <div className="generated-tokens-heading css-heading">
                    <strong>CSS values</strong>
                    <button type="button" onClick={() => void copy(playgroundCss, "CSS values")}>Copy CSS</button>
                  </div>
                  <pre className="generated-css"><code>{playgroundCss}</code></pre>
                </div>
              </div>
            </div>
          </section>

          <section className="docs-section" id="responsive-typography">
            <div className="docs-section-heading">
              <div>
                <h2>Responsive typography</h2>
                <p>Scale display and heading styles with the available reading space; body sizes remain comfortably readable.</p>
              </div>
            </div>
            <div className="responsive-breakpoints">
              {RESPONSIVE_BREAKPOINTS.map((breakpoint) => (
                <article className="responsive-breakpoint" key={breakpoint.name}>
                  <strong>{breakpoint.name}</strong>
                  <span>{breakpoint.width}</span>
                  <p>{breakpoint.note}</p>
                </article>
              ))}
            </div>
            <div className="responsive-table-wrap">
              <table className="responsive-type-table">
                <thead>
                  <tr><th>Style</th><th>Desktop</th><th>Tablet</th><th>Mobile</th></tr>
                </thead>
                <tbody>
                  {TYPE_SCALE.map((style) => (
                    <tr key={style.id}>
                      <th scope="row">{style.name}</th>
                      <td>{style.responsive?.desktop ?? style.fontSize}</td>
                      <td>{style.responsive?.tablet ?? style.fontSize}</td>
                      <td>{style.responsive?.mobile ?? style.fontSize}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="docs-section usage-section" id="usage-guidelines">
            <div className="docs-section-heading">
              <div>
                <h2>Usage guidelines</h2>
                <p>Choose type styles by role, preserve readability, and use the shared tokens in product UI.</p>
              </div>
            </div>
            <div className="typography-guideline-grid">
              <article className="typography-guideline">
                <h3>Hierarchy</h3>
                <p>Use one clear page title, then step down through section and subsection headings. Avoid skipping heading levels for visual effect.</p>
              </article>
              <article className="typography-guideline">
                <h3>Readability & line length</h3>
                <p>Prefer familiar sentence case and generous line height. Keep long-form paragraphs around 45–75 characters per line where practical.</p>
              </article>
              <article className="typography-guideline">
                <h3>Accessibility</h3>
                <p>Allow zoom and text resizing, avoid relying on tiny text for essential information, maintain WCAG AA text contrast, and use semantic heading markup.</p>
              </article>
              <article className="typography-guideline">
                <h3>Do</h3>
                <p>Use typography tokens, consistent weights, and responsive sizes that preserve hierarchy on smaller screens.</p>
              </article>
              <article className="typography-guideline dont-guideline">
                <h3>Don’t</h3>
                <p>Don’t use many typefaces at once, use weight alone to signal meaning, or set long passages in all caps or overly tight line spacing.</p>
              </article>
              <article className="typography-guideline">
                <h3>Design tokens</h3>
                <p>Use named family, size, weight, line-height and letter-spacing tokens. They keep type consistent and make system-wide updates manageable.</p>
              </article>
            </div>
            <div className="typography-token-reference">
              <div className="docs-section-heading">
                <div>
                  <h3>Token reference</h3>
                  <p>Examples below are the same token identifiers used by the live specimens and playground.</p>
                </div>
              </div>
              <div className="token-reference-list">
                {[
                  FONT_FAMILIES.primary.token,
                  FONT_FAMILIES.monospace.token,
                  TYPE_SCALE[0].token,
                  TYPE_SCALE[3].token,
                  TYPE_SCALE[8].token,
                  FONT_WEIGHTS[2].token,
                  FONT_METRICS.lineHeight.normal.token,
                  FONT_METRICS.letterSpacing.tight.token,
                ].map((token) => (
                  <button type="button" key={token} onClick={() => void copy(token, "Token name")}>
                    <code>{token}</code><span>Copy</span>
                  </button>
                ))}
              </div>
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
        </aside>
      </div>
    </AppShell>
  );
}
