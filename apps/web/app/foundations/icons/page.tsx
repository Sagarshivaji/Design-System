"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { AppShell, Icon } from "../../components/app-shell";
import { BarChart3, CheckCircle2, Info, LayoutDashboard, Plus, Search } from "lucide-react";
import {
  ICON_ACCESSIBILITY_GUIDELINES,
  ICON_COLOR_OPTIONS,
  ICON_DO_DONT,
  ICON_PLAYGROUND_DEFAULTS,
  ICON_PRINCIPLES,
  ICON_SIZE_SCALE,
  ICON_SOURCE,
  ICON_STROKE,
  ICON_USAGE_EXAMPLES,
} from "@techgene/tokens";
import { ICON_CATALOG, ICON_CATEGORIES, type IconCategory } from "./icon-registry";

const pageSections = [
  { id: "icon-principles", title: "Principles" },
  { id: "icon-library", title: "Icon Library" },
  { id: "icon-sizes", title: "Icon Sizes" },
  { id: "stroke-weight", title: "Stroke Weight" },
  { id: "usage-guidelines", title: "Usage Guidelines" },
  { id: "accessibility", title: "Accessibility" },
  { id: "icon-playground", title: "Playground" },
  { id: "developer-implementation", title: "Developer Implementation" },
  { id: "design-tokens", title: "Design Tokens" },
];

function getSizeToken(id: string) {
  return ICON_SIZE_SCALE.find((size) => size.id === id) ?? ICON_SIZE_SCALE[2];
}

const defaultSize = getSizeToken(ICON_PLAYGROUND_DEFAULTS.size);
const smallSize = getSizeToken("sm");
const largeSize = getSizeToken("xl");

const developerExamples = [
  {
    title: "Inline icon",
    code: `<Search size={${defaultSize.value}} strokeWidth={${ICON_STROKE.default}} aria-hidden="true" />`,
  },
  {
    title: "Icon button",
    code: `<button type="button" aria-label="Search">\n  <Search size={${defaultSize.value}} strokeWidth={${ICON_STROKE.default}} aria-hidden="true" />\n</button>`,
  },
  {
    title: "Navigation icon",
    code: `<a href="/overview">\n  <LayoutDashboard size={${defaultSize.value}} strokeWidth={${ICON_STROKE.default}} aria-hidden="true" /> Overview\n</a>`,
  },
  {
    title: "Status icon",
    code: `<span role="status">\n  <CheckCircle2 size={${smallSize.value}} strokeWidth={${ICON_STROKE.default}} aria-hidden="true" /> Complete\n</span>`,
  },
];

export default function IconsPage() {
  const [copyStatus, setCopyStatus] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"All categories" | IconCategory>("All categories");
  const [selectedName, setSelectedName] = useState("Search");
  const [sizeId, setSizeId] = useState<string>(ICON_PLAYGROUND_DEFAULTS.size);
  const [color, setColor] = useState<string>(ICON_PLAYGROUND_DEFAULTS.color);
  const [theme, setTheme] = useState<"light" | "dark">(ICON_PLAYGROUND_DEFAULTS.theme);

  const filteredIcons = useMemo(() => {
    const query = search.trim().toLowerCase();
    return ICON_CATALOG.filter((entry) => (
      (category === "All categories" || entry.category === category)
      && (!query || entry.name.toLowerCase().includes(query))
    ));
  }, [category, search]);
  const selectedIcon = ICON_CATALOG.find((entry) => entry.name === selectedName) ?? ICON_CATALOG[0];
  const selectedSize = getSizeToken(sizeId);

  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(`${label} copied`);
    } catch {
      setCopyStatus(`Could not copy ${label}. Check clipboard permissions and try again.`);
    }
  }

  function copyReactSnippet(name: string) {
    void copy(`import { ${name} } from "${ICON_SOURCE.packageName}";\n\n<${name} size={${selectedSize.value}} strokeWidth={${ICON_STROKE.default}} aria-label="${name}" />`, `${name} React snippet`);
  }

  return (
    <AppShell>
      <style>{`.icons-docs {\n${ICON_SIZE_SCALE.map((size) => `${size.cssVariable}: ${size.cssValue};`).join("\n")}\n  --icon-stroke-default: ${ICON_STROKE.default};\n  --icon-stroke-active: ${ICON_STROKE.active};\n  --icon-disabled-opacity: ${ICON_STROKE.disabledOpacity};\n}`}</style>
      <div className="docs-layout icons-docs">
        <article className="docs-article">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Overview</a>
            <span aria-hidden="true">/</span>
            <a href="/foundations/colors">Foundations</a>
            <span aria-hidden="true">/</span>
            <span>Icons</span>
          </nav>

          <header className="docs-header">
            <p className="eyebrow">Foundations</p>
            <div className="docs-title-row">
              <div>
                <h1>Icons</h1>
                <p className="docs-description">
                  A consistent icon system helps users recognize actions, understand information and navigate applications. This page defines how icons should be selected, sized, styled and used across Techgene products.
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

          <section className="docs-section" id="icon-principles">
            <div className="docs-section-heading">
              <div>
                <h2>Icon principles</h2>
                <p>Use a shared set of principles to make icon choices useful and predictable.</p>
              </div>
            </div>
            <div className="icon-principle-grid">
              {ICON_PRINCIPLES.map((principle) => (
                <article className="icon-principle-card" key={principle.title}>
                  <span className="icon-principle-mark" aria-hidden="true"><Icon name="sparkles" size={16} /></span>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="icon-library">
            <div className="docs-section-heading">
              <div>
                <h2>Icon Library</h2>
                <p>Explore the initial {ICON_SOURCE.name} collection. The source is configured centrally and can be replaced by an approved company library.</p>
              </div>
              <span className="proposed-defaults-badge">Initial source</span>
            </div>
            <div className="icon-library-controls">
              <label>
                <span>Search icons</span>
                <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by icon name" />
              </label>
              <label>
                <span>Category</span>
                <select value={category} onChange={(event) => setCategory(event.target.value as "All categories" | IconCategory)}>
                  <option>All categories</option>
                  {ICON_CATEGORIES.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <span className="icon-result-count" aria-live="polite">{filteredIcons.length} icons</span>
            </div>
            {filteredIcons.length ? (
              <div className="icon-library-grid">
                {filteredIcons.map(({ name, category: iconCategory, Icon: LucideIcon }) => (
                  <article className={`icon-library-card ${selectedName === name ? "selected" : ""}`} key={name}>
                    <button className="icon-library-select" type="button" onClick={() => setSelectedName(name)} aria-label={`Preview ${name}`} aria-pressed={selectedName === name}>
                      <span className="icon-library-glyph"><LucideIcon size={defaultSize.value} strokeWidth={ICON_STROKE.default} aria-hidden="true" /></span>
                      <strong>{name}</strong>
                      <span>{iconCategory}</span>
                    </button>
                    <div className="icon-library-actions">
                      <button type="button" onClick={() => void copy(name, `${name} icon name`)}>Copy name</button>
                      <button type="button" onClick={() => copyReactSnippet(name)}>Copy React import</button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="icon-empty-state">No icons match your search. Try another name or category.</div>
            )}
          </section>

          <section className="docs-section" id="icon-sizes">
            <div className="docs-section-heading">
              <div>
                <h2>Icon sizes</h2>
                <p>Use the proposed sizing scale as a configurable starting point pending design-system approval.</p>
              </div>
              <span className="proposed-defaults-badge">Proposed values</span>
            </div>
            <div className="icon-size-grid">
              {ICON_SIZE_SCALE.map((size) => (
                <article className="icon-size-card" key={size.token}>
                  <span className="icon-size-preview"><selectedIcon.Icon size={size.value} strokeWidth={ICON_STROKE.default} aria-hidden="true" /></span>
                  <strong>{size.token}</strong>
                  <code>{size.cssValue}</code>
                  <button type="button" onClick={() => void copy(size.token, size.token)}>Copy token</button>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="stroke-weight">
            <div className="docs-section-heading">
              <div>
                <h2>Stroke weight and appearance</h2>
                <p>Keep stroke treatment consistent and let icons inherit the surrounding text color by default.</p>
              </div>
              <span className="proposed-defaults-badge">Proposed defaults</span>
            </div>
            <div className="icon-appearance-grid">
              <article className="icon-appearance-card">
                <span className="icon-appearance-sample"><selectedIcon.Icon size={largeSize.value} strokeWidth={ICON_STROKE.default} aria-hidden="true" /></span>
                <div><strong>Default stroke</strong><p>{ICON_STROKE.default} · {ICON_STROKE.lineCap} caps · {ICON_STROKE.lineJoin} joins</p></div>
              </article>
              <article className="icon-appearance-card">
                <span className="icon-appearance-sample active"><selectedIcon.Icon size={largeSize.value} strokeWidth={ICON_STROKE.active} aria-hidden="true" /></span>
                <div><strong>Active</strong><p>Use the same stroke family with a clear state cue.</p></div>
              </article>
              <article className="icon-appearance-card">
                <span className="icon-appearance-sample disabled"><selectedIcon.Icon size={largeSize.value} strokeWidth={ICON_STROKE.default} aria-hidden="true" /></span>
                <div><strong>Disabled</strong><p>Reduce emphasis, and retain sufficient contrast for the context.</p></div>
              </article>
              <article className="icon-appearance-card">
                <span className="icon-appearance-sample inherited"><selectedIcon.Icon size={largeSize.value} strokeWidth={ICON_STROKE.default} aria-hidden="true" /></span>
                <div><strong>Inherited color</strong><p>Prefer currentColor so the icon follows its parent text state.</p></div>
              </article>
            </div>
            <p className="icon-note">Use the same icon treatment in light and dark themes. Validate contrast against the actual surface and do not rely on shadows or color alone to convey state.</p>
          </section>

          <section className="docs-section" id="usage-guidelines">
            <div className="docs-section-heading">
              <div>
                <h2>Icon usage guidelines</h2>
                <p>Use labels whenever an icon's meaning or action would otherwise be unclear.</p>
              </div>
            </div>
            <div className="icon-usage-grid">
              {ICON_USAGE_EXAMPLES.map((example, index) => {
                const UsageIcon = [Plus, Search, Info, LayoutDashboard, CheckCircle2, BarChart3][index];
                const usageSize = ICON_SIZE_SCALE.find((size) => size.token === example.token) ?? smallSize;
                return (
                  <article className="icon-usage-card" key={example.title}>
                    <span className="icon-usage-example">
                      {index === 0 ? <button type="button"><UsageIcon size={usageSize.value} strokeWidth={ICON_STROKE.default} aria-hidden="true" /> Add item</button>
                        : index === 1 ? <button type="button" aria-label="Search"><UsageIcon size={usageSize.value} strokeWidth={ICON_STROKE.default} aria-hidden="true" /></button>
                          : <><UsageIcon size={usageSize.value} strokeWidth={ICON_STROKE.default} aria-hidden="true" /><span>{example.title === "Beside text" ? "More details" : example.title === "Navigation" ? "Overview" : example.title === "Status badges" ? "Complete" : "Quarterly trend"}</span></>}
                    </span>
                    <h3>{example.title}</h3>
                    <p>{example.description}</p>
                    <code>{example.token}</code>
                  </article>
                );
              })}
            </div>
            <div className="icon-do-dont">
              <article className="icon-guideline-panel do">
                <h3>Do</h3>
                <ul>{ICON_DO_DONT.do.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
              <article className="icon-guideline-panel dont">
                <h3>Don’t</h3>
                <ul>{ICON_DO_DONT.dont.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            </div>
            <p className="icon-note">Use visible text alongside an icon when the action is uncommon, ambiguous, or important to understand at a glance. An accessible name is sufficient for a familiar icon-only control when its purpose is clear in context and the control has a visible focus state.</p>
          </section>

          <section className="docs-section" id="accessibility">
            <div className="docs-section-heading">
              <div>
                <h2>Accessibility</h2>
                <p>Ensure icons remain understandable to people using assistive technology and varied display settings.</p>
              </div>
            </div>
            <div className="icon-accessibility-card">
              <span className="icon-accessibility-mark" aria-hidden="true"><Icon name="shield" size={20} /></span>
              <ul>{ICON_ACCESSIBILITY_GUIDELINES.map((guideline) => <li key={guideline}>{guideline}</li>)}</ul>
            </div>
          </section>

          <section className="docs-section" id="icon-playground">
            <div className="docs-section-heading">
              <div>
                <h2>Interactive icon playground</h2>
                <p>Select any library icon and experiment with its proposed size, color and background theme.</p>
              </div>
            </div>
            <div className="icon-playground">
              <div className="icon-playground-controls">
                <label>
                  <span>Selected icon</span>
                  <select value={selectedName} onChange={(event) => setSelectedName(event.target.value)}>
                    {ICON_CATALOG.map((entry) => <option value={entry.name} key={entry.name}>{entry.name} · {entry.category}</option>)}
                  </select>
                </label>
                <label>
                  <span>Icon size</span>
                  <select value={sizeId} onChange={(event) => setSizeId(event.target.value)}>
                    {ICON_SIZE_SCALE.map((size) => <option value={size.id} key={size.id}>{size.token} · {size.cssValue}</option>)}
                  </select>
                </label>
                <fieldset className="icon-color-picker">
                  <legend>Preview color</legend>
                  <div>
                    {ICON_COLOR_OPTIONS.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        className={color === option.value ? "selected" : ""}
                        style={{ "--icon-swatch-color": option.value } as CSSProperties}
                        aria-label={`Use ${option.name} icon color`}
                        aria-pressed={color === option.value}
                        onClick={() => setColor(option.value)}
                      />
                    ))}
                    <label className="icon-custom-color" title="Choose custom icon color">
                      <input type="color" aria-label="Choose custom icon color" value={color} onChange={(event) => setColor(event.target.value)} />
                    </label>
                  </div>
                </fieldset>
                <fieldset className="icon-theme-picker">
                  <legend>Preview background</legend>
                  <div>
                    {(["light", "dark"] as const).map((themeName) => (
                      <button key={themeName} type="button" className={theme === themeName ? "selected" : ""} aria-pressed={theme === themeName} onClick={() => setTheme(themeName)}>
                        {themeName === "light" ? "Light" : "Dark"}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>
              <div className={`icon-playground-preview theme-${theme}`}>
                <div className="icon-playground-visual">
                  <selectedIcon.Icon size={selectedSize.value} strokeWidth={ICON_STROKE.default} color={color} aria-hidden="true" />
                  <strong>{selectedIcon.name}</strong>
                  <span>{selectedIcon.category}</span>
                </div>
                <div className="icon-playground-readout">
                  <code>{selectedSize.token}</code>
                  <code>{selectedSize.cssValue}</code>
                  <code>stroke {ICON_STROKE.default}</code>
                  <div>
                    <button type="button" onClick={() => void copy(selectedIcon.name, `${selectedIcon.name} icon name`)}>Copy icon name</button>
                    <button type="button" onClick={() => copyReactSnippet(selectedIcon.name)}>Copy React import</button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="docs-section" id="developer-implementation">
            <div className="docs-section-heading">
              <div>
                <h2>Developer implementation</h2>
                <p>Import icons from the configured {ICON_SOURCE.packageName} source and use the shared size and stroke tokens.</p>
              </div>
            </div>
            <div className="icon-import-example">
              <code>import &#123; Search &#125; from &quot;{ICON_SOURCE.packageName}&quot;;</code>
              <pre><code>{`<Search size={${defaultSize.value}} strokeWidth={${ICON_STROKE.default}} aria-label="Search" />`}</code></pre>
            </div>
            <div className="icon-code-grid">
              {developerExamples.map((example) => (
                <article className="icon-code-card" key={example.title}>
                  <h3>{example.title}</h3>
                  <pre><code>{example.code}</code></pre>
                </article>
              ))}
            </div>
          </section>

          <section className="docs-section" id="design-tokens">
            <div className="docs-section-heading">
              <div>
                <h2>Design tokens</h2>
                <p>These proposed values are centralized in the shared token package and can be updated after review.</p>
              </div>
              <span className="proposed-defaults-badge">Proposed values</span>
            </div>
            <div className="icon-token-reference">
              <div className="icon-token-list">
                {ICON_SIZE_SCALE.map((size) => (
                  <div className="icon-token-row" key={size.token}>
                    <code>{size.token}</code>
                    <code>{size.cssVariable}</code>
                    <span>{size.cssValue}</span>
                    <button type="button" onClick={() => void copy(size.token, size.token)}>Copy token</button>
                  </div>
                ))}
                <div className="icon-token-row">
                  <code>icon.stroke.default</code>
                  <code>--icon-stroke-default</code>
                  <span>{ICON_STROKE.default}</span>
                  <button type="button" onClick={() => void copy("icon.stroke.default", "Stroke token")}>Copy token</button>
                </div>
              </div>
              <pre><code>{`:root {\n${ICON_SIZE_SCALE.map((size) => `  ${size.cssVariable}: ${size.cssValue};`).join("\n")}\n  --icon-stroke-default: ${ICON_STROKE.default};\n}`}</code></pre>
            </div>
            <p className="icon-note">The initial library uses Lucide’s standard stroke appearance. Keep icon sizing and stroke configuration centralized so an approved company icon source can be adopted without changing individual page components.</p>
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
