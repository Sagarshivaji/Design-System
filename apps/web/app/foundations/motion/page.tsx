"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { AppShell, Icon } from "../../components/app-shell";
import {
  MOTION_ACCESSIBILITY_GUIDELINES,
  MOTION_CODE_EXAMPLES,
  MOTION_DURATIONS,
  MOTION_EASINGS,
  MOTION_PATTERNS,
  MOTION_PERFORMANCE_GUIDELINES,
  MOTION_PLAYGROUND_DEFAULTS,
  MOTION_PREVIEW_DURATIONS,
  MOTION_PRINCIPLES,
} from "@techgene/tokens";

const pageSections = [
  { id: "motion-principles", title: "Principles" },
  { id: "duration-scale", title: "Duration Scale" },
  { id: "easing-curves", title: "Easing Curves" },
  { id: "motion-patterns", title: "Motion Patterns" },
  { id: "motion-playground", title: "Playground" },
  { id: "motion-accessibility", title: "Accessibility" },
  { id: "motion-performance", title: "Performance" },
  { id: "motion-developer", title: "Developer Implementation" },
  { id: "motion-tokens", title: "Design Tokens" },
];

function getDuration(id: string) {
  return MOTION_DURATIONS.find((duration) => duration.id === id) ?? MOTION_DURATIONS[3];
}

function getEasing(id: string) {
  return MOTION_EASINGS.find((easing) => easing.id === id) ?? MOTION_EASINGS[4];
}

function getPattern(id: string) {
  return MOTION_PATTERNS.find((pattern) => pattern.id === id) ?? MOTION_PATTERNS[1];
}

function curvePath(points: [number, number, number, number]) {
  const [x1, y1, x2, y2] = points;
  const mapX = (value: number) => 4 + value * 92;
  const mapY = (value: number) => 43 - value * 36;
  return `M 4 43 C ${mapX(x1)} ${mapY(y1)} ${mapX(x2)} ${mapY(y2)} 96 7`;
}

function getPatternPreview(id: string) {
  switch (id) {
    case "hover-focus":
      return <button className="motion-demo-button" type="button">Focus</button>;
    case "button":
      return <button className="motion-demo-button" type="button">Save changes</button>;
    case "dropdown":
      return <div className="motion-demo-dropdown"><span>Actions</span><span>Open menu</span></div>;
    case "modal":
      return <div className="motion-demo-modal"><strong>Confirm change</strong><span>Dialog surface</span></div>;
    case "drawer":
      return <div className="motion-demo-drawer"><span>Navigation</span><span>Panel</span></div>;
    case "tooltip":
      return <div className="motion-demo-tooltip">Helpful hint</div>;
    case "tabs":
      return <div className="motion-demo-tabs"><span>Overview</span><span className="active">Details</span></div>;
    case "accordion":
      return <div className="motion-demo-accordion"><strong>Section title</strong><span>Expanded content</span></div>;
    case "toast":
      return <div className="motion-demo-toast"><span className="motion-toast-dot" />Changes saved</div>;
    case "loading":
      return <span className="motion-demo-spinner" aria-label="Loading" />;
    case "skeleton":
      return <div className="motion-demo-skeleton"><span /><span /></div>;
    default:
      return <div className="motion-demo-page"><span /><strong>New page</strong></div>;
  }
}

export default function MotionPage() {
  const [copyStatus, setCopyStatus] = useState("");
  const [durationReplay, setDurationReplay] = useState<Record<string, number>>({});
  const [patternReplay, setPatternReplay] = useState<Record<string, number>>({});
  const [patternExit, setPatternExit] = useState<Record<string, boolean>>({});
  const [playgroundReplay, setPlaygroundReplay] = useState(0);
  const [comparisonReplay, setComparisonReplay] = useState(0);
  const [selectedPatternId, setSelectedPatternId] = useState<string>(MOTION_PLAYGROUND_DEFAULTS.patternId);
  const [duration, setDuration] = useState<number>(getDuration(MOTION_PLAYGROUND_DEFAULTS.durationId).value);
  const [easingId, setEasingId] = useState<string>(MOTION_PLAYGROUND_DEFAULTS.easingId);
  const [theme, setTheme] = useState<"light" | "dark">(MOTION_PLAYGROUND_DEFAULTS.theme);
  const [forceReducedMotion, setForceReducedMotion] = useState(false);
  const [systemReducedMotion, setSystemReducedMotion] = useState(false);

  const selectedPattern = getPattern(selectedPatternId);
  const selectedEasing = getEasing(easingId);
  const reducedMotion = forceReducedMotion || systemReducedMotion;
  const previewDuration = reducedMotion ? 0.01 : duration;
  const playgroundAnimationStyle: CSSProperties = {
    animationName: selectedPattern.animationName,
    animationDuration: `${previewDuration}ms`,
    animationTimingFunction: selectedEasing.cssValue,
    animationFillMode: "both",
  };
  const playgroundCss = `.preview {\n  animation: ${selectedPattern.animationName} ${duration}ms ${selectedEasing.cssValue} both;\n}`;
  const cssVariables = [
    ...MOTION_DURATIONS.map((token) => `  ${token.cssVariable}: ${token.cssValue};`),
    ...MOTION_EASINGS.map((token) => `  ${token.cssVariable}: ${token.cssValue};`),
  ].join("\n");

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setSystemReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(`${label} copied`);
    } catch {
      setCopyStatus(`Could not copy ${label}. Check clipboard permissions and try again.`);
    }
  }

  function replayDuration(id: string) {
    setDurationReplay((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));
  }

  function replayPattern(id: string, exit = false) {
    setPatternExit((current) => ({ ...current, [id]: exit }));
    setPatternReplay((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));
  }

  return (
    <AppShell>
      <style>{`.motion-docs {\n${cssVariables}\n  --motion-duration-preview: ${getDuration("normal").cssValue};\n  --motion-preview-spinner-duration: ${MOTION_PREVIEW_DURATIONS.spinner};\n  --motion-preview-skeleton-duration: ${MOTION_PREVIEW_DURATIONS.skeleton};\n}`}</style>
      <div className={`docs-layout motion-docs ${reducedMotion ? "motion-reduced" : ""}`}>
        <article className="docs-article">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Overview</a>
            <span aria-hidden="true">/</span>
            <a href="/foundations/colors">Foundations</a>
            <span aria-hidden="true">/</span>
            <span>Motion</span>
          </nav>

          <header className="docs-header">
            <p className="eyebrow">Foundations</p>
            <div className="docs-title-row">
              <div>
                <h1>Motion</h1>
                <p className="docs-description">
                  Motion provides meaningful feedback, communicates changes in interface states and helps users understand interactions. This page defines consistent animation principles and motion standards across Techgene applications.
                </p>
              </div>
              <button className="button copy-page-button" type="button" onClick={() => void copy(window.location.href, "Page link")}>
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

          <section className="docs-section" id="motion-principles">
            <div className="docs-section-heading">
              <div>
                <h2>Motion principles</h2>
                <p>Motion should make changes easier to follow without competing with the task.</p>
              </div>
            </div>
            <div className="motion-principle-grid">
              {MOTION_PRINCIPLES.map((principle) => (
                <article className="motion-principle-card" key={principle.title}>
                  <span className="motion-principle-icon" aria-hidden="true"><Icon name="sparkles" size={16} /></span>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="duration-scale">
            <div className="docs-section-heading">
              <div>
                <h2>Duration scale</h2>
                <p>Use the shared time scale for transitions that need motion. Instant represents a state change without animation.</p>
              </div>
              <span className="proposed-defaults-badge">Proposed values</span>
            </div>
            <p className="motion-proposed-note">These are proposed defaults pending approval by the design-system team.</p>
            <div className="motion-duration-grid">
              {MOTION_DURATIONS.map((token) => (
                <article className="motion-duration-card" key={token.token}>
                  <div className="motion-duration-heading">
                    <strong>{token.token}</strong>
                    <span>{token.cssValue}</span>
                  </div>
                  <p>{token.usage}</p>
                  <div className="motion-duration-demo">
                    <span key={durationReplay[token.id] ?? 0} style={{ animationDuration: reducedMotion ? "0.01ms" : token.cssValue }} />
                  </div>
                  <button type="button" onClick={() => replayDuration(token.id)}>Replay {token.id}</button>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="easing-curves">
            <div className="docs-section-heading">
              <div>
                <h2>Easing curves</h2>
                <p>Select the curve that fits the movement. Use CSS timing functions rather than custom keyframe math for standard transitions.</p>
              </div>
              <span className="proposed-defaults-badge">Proposed values</span>
            </div>
            <div className="motion-easing-grid">
              {MOTION_EASINGS.map((easing) => (
                <article className="motion-easing-card" key={easing.id}>
                  <div className="motion-easing-curve">
                    <svg viewBox="0 0 100 48" role="img" aria-label={`${easing.name} easing curve`}>
                      <path className="motion-curve-guide" d="M 4 43 L 96 7" />
                      <path className="motion-curve-line" d={curvePath(easing.controlPoints)} />
                    </svg>
                  </div>
                  <h3>{easing.name}</h3>
                  <p>{easing.description}</p>
                  <code>{easing.cssValue}</code>
                  <div className="motion-easing-meta">
                    <span>{easing.token}</span>
                    <button type="button" onClick={() => void copy(easing.cssValue, `${easing.name} CSS value`)}>Copy CSS</button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="motion-patterns">
            <div className="docs-section-heading">
              <div>
                <h2>Motion patterns</h2>
                <p>Each pattern previews a practical interface movement and its suggested duration/easing pairing.</p>
              </div>
            </div>
            <div className="motion-pattern-grid">
              {MOTION_PATTERNS.map((pattern) => {
                const patternDuration = getDuration(pattern.durationId);
                const patternEasing = getEasing(pattern.easingId);
                return (
                  <article className="motion-pattern-card" key={pattern.id}>
                    <div className={`motion-pattern-preview theme-${theme}`}>
                      <div
                        key={patternReplay[pattern.id] ?? 0}
                        className="motion-pattern-object"
                        style={{
                          animationName: patternExit[pattern.id] && pattern.exitAnimationName ? pattern.exitAnimationName : pattern.animationName,
                          animationDuration: reducedMotion ? "0.01ms" : patternDuration.cssValue,
                          animationTimingFunction: patternEasing.cssValue,
                          animationFillMode: "both",
                        }}
                      >
                        {getPatternPreview(pattern.id)}
                      </div>
                    </div>
                    <div className="motion-pattern-heading">
                      <h3>{pattern.title}</h3>
                      <div className="motion-pattern-actions">
                        <button type="button" aria-label={`Replay ${pattern.title} entrance`} onClick={() => replayPattern(pattern.id)}>In</button>
                        {pattern.exitAnimationName && <button type="button" aria-label={`Replay ${pattern.title} exit`} onClick={() => replayPattern(pattern.id, true)}>Out</button>}
                      </div>
                    </div>
                    <p>{pattern.description}</p>
                    <div className="motion-pattern-tokens">
                      <code>{patternDuration.token}</code>
                      <code>{patternEasing.name}</code>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="docs-section" id="motion-playground">
            <div className="docs-section-heading">
              <div>
                <h2>Motion playground</h2>
                <p>Adjust motion settings and compare the selected configuration with a normal-duration baseline.</p>
              </div>
            </div>
            <div className="motion-playground">
              <div className="motion-playground-controls">
                <label>
                  <span>Animation type</span>
                  <select value={selectedPatternId} onChange={(event) => setSelectedPatternId(event.target.value)}>
                    {MOTION_PATTERNS.map((pattern) => <option value={pattern.id} key={pattern.id}>{pattern.title}</option>)}
                  </select>
                </label>
                <label className="motion-range-control">
                  <span>Duration <output>{duration}ms</output></span>
                  <input
                    type="range"
                    min={MOTION_PLAYGROUND_DEFAULTS.durationMinimum}
                    max={MOTION_PLAYGROUND_DEFAULTS.durationMaximum}
                    step={MOTION_PLAYGROUND_DEFAULTS.durationStep}
                    value={duration}
                    onChange={(event) => setDuration(Number(event.target.value))}
                  />
                </label>
                <label>
                  <span>Easing curve</span>
                  <select value={easingId} onChange={(event) => setEasingId(event.target.value)}>
                    {MOTION_EASINGS.map((easing) => <option value={easing.id} key={easing.id}>{easing.name} · {easing.cssValue}</option>)}
                  </select>
                </label>
                <fieldset className="motion-theme-picker">
                  <legend>Preview background</legend>
                  <div>
                    {(["light", "dark"] as const).map((themeName) => (
                      <button key={themeName} type="button" className={theme === themeName ? "selected" : ""} aria-pressed={theme === themeName} onClick={() => setTheme(themeName)}>
                        {themeName === "light" ? "Light" : "Dark"}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <button className="motion-replay-button" type="button" onClick={() => setPlaygroundReplay((current) => current + 1)}>Replay preview</button>
              </div>
              <div className="motion-playground-content">
                <div className="motion-comparison-grid">
                  <article className={`motion-comparison-card theme-${theme}`}>
                    <span>Selected settings</span>
                    <div key={`selected-${playgroundReplay}`} className="motion-comparison-object" style={playgroundAnimationStyle}>
                      {getPatternPreview(selectedPattern.id)}
                    </div>
                    <code>{duration}ms · {selectedEasing.name}</code>
                  </article>
                  <article className={`motion-comparison-card theme-${theme}`}>
                    <span>Baseline</span>
                    <div key={`baseline-${comparisonReplay}`} className="motion-comparison-object" style={{
                      animationName: selectedPattern.animationName,
                      animationDuration: reducedMotion ? "0.01ms" : getDuration(MOTION_PLAYGROUND_DEFAULTS.comparisonDurationId).cssValue,
                      animationTimingFunction: getEasing(MOTION_PLAYGROUND_DEFAULTS.easingId).cssValue,
                      animationFillMode: "both",
                    }}>
                      {getPatternPreview(selectedPattern.id)}
                    </div>
                    <code>{getDuration(MOTION_PLAYGROUND_DEFAULTS.comparisonDurationId).cssValue} · {getEasing(MOTION_PLAYGROUND_DEFAULTS.easingId).name}</code>
                    <button className="motion-baseline-replay" type="button" onClick={() => setComparisonReplay((current) => current + 1)}>Replay baseline</button>
                  </article>
                </div>
                <div className="motion-css-preview">
                  <div className="motion-css-heading">
                    <strong>Generated CSS</strong>
                    <button type="button" onClick={() => void copy(playgroundCss, "Generated CSS")}>Copy CSS</button>
                  </div>
                  <pre><code>{playgroundCss}</code></pre>
                </div>
              </div>
            </div>
          </section>

          <section className="docs-section" id="motion-accessibility">
            <div className="docs-section-heading">
              <div>
                <h2>Accessibility</h2>
                <p>Reduce or remove nonessential motion for people who prefer a calmer experience.</p>
              </div>
            </div>
            <div className="motion-accessibility-panel">
              <div className="motion-reduced-toggle">
                <span className="motion-accessibility-icon" aria-hidden="true"><Icon name="shield" size={18} /></span>
                <label>
                  <input type="checkbox" checked={forceReducedMotion} onChange={(event) => setForceReducedMotion(event.target.checked)} />
                  <span>Force reduced-motion preview</span>
                </label>
                <span className={`motion-preference-status ${reducedMotion ? "active" : ""}`}>
                  {systemReducedMotion ? "System preference: reduced motion" : reducedMotion ? "Reduced motion preview is active" : "System preference: no reduction"}
                </span>
              </div>
              <ul>{MOTION_ACCESSIBILITY_GUIDELINES.map((guideline) => <li key={guideline}>{guideline}</li>)}</ul>
              <p>With reduced motion active, previews resolve almost immediately rather than playing a full movement. The interface state and information remain available without animation.</p>
            </div>
          </section>

          <section className="docs-section" id="motion-performance">
            <div className="docs-section-heading">
              <div>
                <h2>Performance guidelines</h2>
                <p>Keep motion smooth without making the interface feel slower or less responsive.</p>
              </div>
            </div>
            <div className="motion-performance-grid">
              {MOTION_PERFORMANCE_GUIDELINES.map((guideline, index) => (
                <article className="motion-performance-card" key={guideline}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{guideline}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="motion-developer">
            <div className="docs-section-heading">
              <div>
                <h2>Developer implementation</h2>
                <p>Reference CSS variables rather than repeating timing values in component styles.</p>
              </div>
            </div>
            <div className="motion-code-grid">
              {MOTION_CODE_EXAMPLES.map((example) => (
                <article className="motion-code-card" key={example.title}>
                  <div className="motion-code-heading">
                    <h3>{example.title}</h3>
                    <button type="button" onClick={() => void copy(example.code, `${example.title} code`)}>Copy CSS</button>
                  </div>
                  <pre><code>{example.code}</code></pre>
                </article>
              ))}
            </div>
            <p className="motion-note">Prefer animating <code>transform</code> and <code>opacity</code>. If animating other properties, validate layout and paint costs in the target application.</p>
          </section>

          <section className="docs-section" id="motion-tokens">
            <div className="docs-section-heading">
              <div>
                <h2>Design tokens</h2>
                <p>All durations and easing values are centrally managed in the shared token package.</p>
              </div>
              <span className="proposed-defaults-badge">Proposed standards</span>
            </div>
            <p className="motion-proposed-note">These values are proposals only and are not official standards until approved by the design-system team.</p>
            <div className="motion-token-reference">
              <div className="motion-token-group">
                <h3>Durations</h3>
                {MOTION_DURATIONS.map((token) => (
                  <div className="motion-token-row" key={token.token}>
                    <code>{token.token}</code>
                    <code>{token.cssVariable}</code>
                    <span>{token.cssValue}</span>
                    <button type="button" onClick={() => void copy(token.token, token.token)}>Copy token</button>
                  </div>
                ))}
              </div>
              <div className="motion-token-group">
                <h3>Easing</h3>
                {MOTION_EASINGS.map((token) => (
                  <div className="motion-token-row" key={token.token}>
                    <code>{token.token}</code>
                    <code>{token.cssVariable}</code>
                    <span>{token.cssValue}</span>
                    <button type="button" onClick={() => void copy(token.token, token.token)}>Copy token</button>
                  </div>
                ))}
              </div>
              <pre><code>{`:root {\n${cssVariables}\n}`}</code></pre>
            </div>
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
