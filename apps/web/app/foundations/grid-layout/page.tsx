"use client";

import { useMemo, useState } from "react";
import { AppShell, Icon } from "../../components/app-shell";
import {
  CONTAINER_PATTERNS,
  GRID_CSS_VARIABLES,
  GRID_GUTTER_OPTIONS,
  GRID_SYSTEM,
  LAYOUT_ALIGNMENT_GUIDANCE,
  LAYOUT_BREAKPOINTS,
  LAYOUT_CODE_EXAMPLES,
  LAYOUT_GUIDELINES,
  LAYOUT_PATTERNS,
  RESPONSIVE_LAYOUT_GUIDANCE,
  SPACING_SCALE,
} from "@techgene/tokens";

const pageSections = [
  { id: "grid-system", title: "Grid system" },
  { id: "breakpoints", title: "Breakpoints" },
  { id: "containers", title: "Containers" },
  { id: "layout-patterns", title: "Layout patterns" },
  { id: "responsive-behavior", title: "Responsive behavior" },
  { id: "alignment", title: "Alignment" },
  { id: "usage-guidelines", title: "Usage guidelines" },
  { id: "developer-reference", title: "Developer reference" },
];

const outerMargin = SPACING_SCALE.find((item) => item.step === GRID_SYSTEM.outerMarginStep) ?? SPACING_SCALE[0];
const defaultGutter = SPACING_SCALE.find((item) => item.step === GRID_SYSTEM.gutterStep) ?? SPACING_SCALE[0];

function spacingCssVariables() {
  return SPACING_SCALE.map((token) => `${token.cssVariable}: ${token.cssValue};`);
}

function breakpointCssVariables() {
  return LAYOUT_BREAKPOINTS.flatMap((breakpoint) => [
    `--breakpoint-${breakpoint.id}-min: ${breakpoint.min}px;`,
    ...(breakpoint.max === null ? [] : [`--breakpoint-${breakpoint.id}-max: ${breakpoint.max}px;`]),
  ]);
}

function columnWidth(containerWidth: number, columns: number, gutter: number) {
  const contentWidth = Math.max(0, containerWidth - outerMargin.value * 2 - GRID_SYSTEM.previewBorderWidth * 2);
  return Math.max(0, (contentWidth - gutter * Math.max(0, columns - 1)) / columns);
}

export default function GridLayoutPage() {
  const [copyStatus, setCopyStatus] = useState("");
  const [gridVisible, setGridVisible] = useState(true);
  const [columns, setColumns] = useState<number>(GRID_SYSTEM.defaultColumns);
  const [gutterStep, setGutterStep] = useState<number>(GRID_SYSTEM.gutterStep);
  const [containerWidth, setContainerWidth] = useState<number>(GRID_SYSTEM.defaultContainerWidth);
  const [breakpointId, setBreakpointId] = useState<string>("desktop");

  const selectedGutter = GRID_GUTTER_OPTIONS.find((item) => item.step === gutterStep) ?? defaultGutter;
  const selectedBreakpoint = LAYOUT_BREAKPOINTS.find((item) => item.id === breakpointId) ?? LAYOUT_BREAKPOINTS[2];
  const previewWidth = Math.min(containerWidth, selectedBreakpoint.previewWidth);
  const measuredColumnWidth = columnWidth(previewWidth, columns, selectedGutter.value);
  const layoutCssVariables = useMemo(
    () => [
      ...spacingCssVariables(),
      ...GRID_CSS_VARIABLES.map((token) => `${token.name}: ${token.value};`),
      ...breakpointCssVariables(),
    ].join("\n"),
    [],
  );
  const gridVariablesCode = `:root {\n${[
    ...GRID_CSS_VARIABLES.map((token) => `  ${token.name}: ${token.value};`),
    ...breakpointCssVariables().map((token) => `  ${token}`),
  ].join("\n")}\n}`;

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
      <style>{`.grid-layout-docs {\n${layoutCssVariables}\n}`}</style>
      <div className="docs-layout grid-layout-docs">
        <article className="docs-article">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Overview</a>
            <span aria-hidden="true">/</span>
            <a href="/foundations/colors">Foundations</a>
            <span aria-hidden="true">/</span>
            <span>Grid &amp; Layout</span>
          </nav>

          <header className="docs-header">
            <p className="eyebrow">Foundations</p>
            <div className="docs-title-row">
              <div>
                <h1>Grid &amp; Layout</h1>
                <p className="docs-description">
                  Our grid and layout system provides a consistent structure for organizing content, creating balanced interfaces and adapting experiences across different screen sizes.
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

          <section className="docs-section" id="grid-system">
            <div className="docs-section-heading">
              <div>
                <h2>Grid system</h2>
                <p>Twelve flexible columns align content inside a shared container, with gutter and margin values drawn from spacing tokens.</p>
              </div>
            </div>
            <div className="grid-system-facts">
              <div><strong>{GRID_SYSTEM.defaultColumns}</strong><span>columns</span></div>
              <div><strong>{selectedGutter.cssValue}</strong><span>gutter · {selectedGutter.token}</span></div>
              <div><strong>{outerMargin.cssValue}</strong><span>outer margin · {outerMargin.token}</span></div>
              <div><strong>{GRID_SYSTEM.defaultContainerWidth}px</strong><span>default max container</span></div>
              <div><strong>{measuredColumnWidth.toFixed(1)}px</strong><span>current column width</span></div>
              <div><strong>Center</strong><span>default alignment</span></div>
            </div>

            <div className="grid-playground">
              <div className="grid-playground-controls">
                <div className="grid-controls-heading">
                  <div>
                    <h3>Grid playground</h3>
                    <p>Adjust the layout and preview it at a selected viewport size.</p>
                  </div>
                  <label className="grid-visibility-control">
                    <input type="checkbox" checked={gridVisible} onChange={(event) => setGridVisible(event.target.checked)} />
                    <span>Show grid</span>
                  </label>
                </div>
                <div className="grid-control-grid">
                  <label className="grid-control">
                    <span>Columns</span>
                    <select value={columns} onChange={(event) => setColumns(Number(event.target.value))}>
                      {GRID_SYSTEM.columnOptions.map((option) => <option value={option} key={option}>{option} {option === 1 ? "column" : "columns"}</option>)}
                    </select>
                  </label>
                  <label className="grid-control">
                    <span>Gutter spacing</span>
                    <select value={gutterStep} onChange={(event) => setGutterStep(Number(event.target.value))}>
                      {GRID_GUTTER_OPTIONS.map((option) => <option value={option.step} key={option.token}>{option.token} · {option.cssValue}</option>)}
                    </select>
                  </label>
                  <label className="grid-control grid-width-control">
                    <span>Container max width <output>{containerWidth}px</output></span>
                    <input
                      type="range"
                      min={GRID_SYSTEM.minimumContainerWidth}
                      max={GRID_SYSTEM.maximumContainerWidth}
                      step={GRID_SYSTEM.containerWidthStep}
                      value={containerWidth}
                      onChange={(event) => setContainerWidth(Number(event.target.value))}
                    />
                  </label>
                  <label className="grid-control">
                    <span>Preview breakpoint</span>
                    <select value={breakpointId} onChange={(event) => setBreakpointId(event.target.value)}>
                      {LAYOUT_BREAKPOINTS.map((breakpoint) => <option value={breakpoint.id} key={breakpoint.id}>{breakpoint.name} · {breakpoint.range}</option>)}
                    </select>
                  </label>
                </div>
              </div>
              <div className={`grid-playground-stage ${gridVisible ? "grid-on" : "grid-off"}`}>
                <div className="grid-preview-caption">
                  <span>{selectedBreakpoint.name} preview</span>
                  <span>Viewport {selectedBreakpoint.previewWidth}px · container {previewWidth}px</span>
                </div>
                <div className="grid-preview-container" style={{ maxWidth: `${previewWidth}px`, paddingInline: `var(${outerMargin.cssVariable})` }}>
                  <div
                    className="grid-preview-columns"
                    role="img"
                    aria-label={`${columns} column grid, ${selectedGutter.cssValue} gutter`}
                    style={{
                      gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                      gap: `var(${selectedGutter.cssVariable})`,
                    }}
                  >
                    {Array.from({ length: columns }, (_, index) => (
                      <span key={index} aria-hidden="true">{gridVisible ? index + 1 : ""}</span>
                    ))}
                  </div>
                </div>
                <div className="grid-preview-measure">
                  <span>Column width</span>
                  <strong>{measuredColumnWidth.toFixed(1)}px</strong>
                  <span>Gutter</span>
                  <strong>{selectedGutter.cssValue}</strong>
                </div>
              </div>
            </div>
          </section>

          <section className="docs-section" id="breakpoints">
            <div className="docs-section-heading">
              <div>
                <h2>Responsive breakpoints</h2>
                <p>Initial proposed defaults. Confirm and adjust these values in the shared layout token package as product needs evolve.</p>
              </div>
              <span className="proposed-defaults-badge">Proposed defaults</span>
            </div>
            <div className="breakpoint-reference-grid">
              {LAYOUT_BREAKPOINTS.map((breakpoint) => (
                <article className={`breakpoint-reference-card ${breakpoint.id}`} key={breakpoint.id}>
                  <div className="breakpoint-card-heading">
                    <h3>{breakpoint.name}</h3>
                    <span>{breakpoint.range}</span>
                  </div>
                  <div className="breakpoint-visual-frame">
                    <div className={`breakpoint-visual-viewport ${breakpoint.id}`}>
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                  <p>{breakpoint.min}px{breakpoint.max === null ? "+" : `–${breakpoint.max}px`}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="containers">
            <div className="docs-section-heading">
              <div>
                <h2>Container system</h2>
                <p>Choose the container behavior that best fits the content and the available viewport.</p>
              </div>
            </div>
            <div className="container-pattern-grid">
              {CONTAINER_PATTERNS.map((pattern) => (
                <article className="container-pattern-card" key={pattern.id}>
                  <h3>{pattern.name}</h3>
                  <p>{pattern.description}</p>
                  <div className={`container-pattern-stage ${pattern.preview}`}>
                    <div
                      className="container-pattern-example"
                      style={{
                        width: pattern.width,
                        maxWidth: pattern.maxWidth,
                        marginInline: pattern.alignment === "center" ? "auto" : undefined,
                      }}
                    >
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                  <button type="button" className="inline-code-copy" onClick={() => void copy(pattern.css, `${pattern.name} CSS`)}>
                    <code>{pattern.css}</code><span>Copy CSS</span>
                  </button>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="layout-patterns">
            <div className="docs-section-heading">
              <div>
                <h2>Layout patterns</h2>
                <p>Start from a proven structure, then adapt it to content and breakpoint needs.</p>
              </div>
            </div>
            <div className="layout-pattern-grid">
              {LAYOUT_PATTERNS.map((pattern) => (
                <article className="layout-pattern-card" key={pattern.id}>
                  <h3>{pattern.name}</h3>
                  <p>{pattern.description}</p>
                  <div className={`grid-pattern-preview ${pattern.id}`} style={{ gridTemplateColumns: pattern.columns }}>
                    {Array.from({ length: pattern.blocks }, (_, index) => <span key={index} />)}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="responsive-behavior">
            <div className="docs-section-heading">
              <div>
                <h2>Responsive behavior</h2>
                <p>Keep navigation and content useful at every width by changing structure, not just reducing scale.</p>
              </div>
            </div>
            <div className="responsive-layout-grid">
              {RESPONSIVE_LAYOUT_GUIDANCE.map((guidance) => (
                <article className="responsive-layout-card" key={guidance.name}>
                  <h3>{guidance.name}</h3>
                  <p>{guidance.behavior}</p>
                  <div className={`responsive-layout-demo ${guidance.preview}`}>
                    <span className="responsive-nav">Navigation</span>
                    <span className="responsive-content">Content</span>
                    <span className="responsive-detail">Related panel</span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="alignment">
            <div className="docs-section-heading">
              <div>
                <h2>Alignment and spacing</h2>
                <p>Use grid and flex intentionally, and align content to shared spacing and container tokens.</p>
              </div>
            </div>
            <div className="alignment-guidance-grid">
              {LAYOUT_ALIGNMENT_GUIDANCE.map((guidance) => {
                const spacingToken = SPACING_SCALE.find((token) => token.token === guidance.spacingToken) ?? SPACING_SCALE[0];
                return (
                  <article className="alignment-guidance-card" key={guidance.name}>
                    <div className="alignment-guidance-heading">
                      <h3>{guidance.name}</h3>
                      <code>{spacingToken.token}</code>
                    </div>
                    <p>{guidance.description}</p>
                    <div className="alignment-visual">
                      <span style={{ width: `var(${spacingToken.cssVariable})` }} />
                      <i />
                      <i />
                      <i />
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
                <p>Prefer predictable structure, shared tokens and deliberate responsive behavior.</p>
              </div>
            </div>
            <div className="layout-do-dont-grid">
              <article className="layout-guideline-card do">
                <h3>Do</h3>
                <ul>{LAYOUT_GUIDELINES.do.map((guideline) => <li key={guideline}>{guideline}</li>)}</ul>
              </article>
              <article className="layout-guideline-card dont">
                <h3>Don’t</h3>
                <ul>{LAYOUT_GUIDELINES.dont.map((guideline) => <li key={guideline}>{guideline}</li>)}</ul>
              </article>
            </div>
          </section>

          <section className="docs-section" id="developer-reference">
            <div className="docs-section-heading">
              <div>
                <h2>Developer reference</h2>
                <p>Shared layout and breakpoint defaults are exported from <code>@techgene/tokens</code>.</p>
              </div>
            </div>
            <article className="layout-token-reference">
              <div className="layout-token-reference-heading">
                <div>
                  <h3>CSS custom properties</h3>
                  <p>Grid variables reference the shared spacing scale.</p>
                </div>
                <button type="button" onClick={() => void copy(gridVariablesCode, "Grid CSS variables")}>Copy variables</button>
              </div>
              <pre><code>{gridVariablesCode}</code></pre>
            </article>
            <div className="layout-code-grid">
              {LAYOUT_CODE_EXAMPLES.map((example) => (
                <article className="layout-code-card" key={example.title}>
                  <div className="layout-code-heading">
                    <div>
                      <h3>{example.title}</h3>
                      <p>{example.description}</p>
                    </div>
                    <button type="button" onClick={() => void copy(example.code, `${example.title} example`)}>Copy CSS</button>
                  </div>
                  <pre><code>{example.code}</code></pre>
                </article>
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
