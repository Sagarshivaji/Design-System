import { AppShell, Icon, type IconName } from "./components/app-shell";
import { BRAND_PALETTES } from "./foundations/colors/tokens";

const quickCards = [
  { title: "Foundations", description: "Tokens, typography, spacing and visual language.", icon: "colors" as IconName, href: "/foundations/colors" },
  { title: "Components", description: "Reusable building blocks for consistent products.", icon: "components" as IconName, href: "#ecosystem" },
  { title: "Patterns", description: "Proven workflows and interaction guidance.", icon: "pattern" as IconName, href: "#ecosystem" },
  { title: "Developer Resources", description: "React APIs, setup guides and implementation tools.", icon: "code" as IconName, href: "#updates" },
];

const updates = [
  { name: "Data Table", detail: "Components · Data Display", version: "v2.4.0", date: "Dec 18", icon: "grid" as IconName },
  { name: "Color Tokens", detail: "Foundations · Brand & semantic colors", version: "v3.1.2", date: "Dec 16", icon: "colors" as IconName },
  { name: "Navigation Pattern", detail: "Patterns · Application shell", version: "v1.8.0", date: "Dec 12", icon: "pattern" as IconName },
];

export default function HomePage() {
  return (
    <AppShell>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Techgene Design System</p>
          <h1>One system. Every experience.</h1>
          <p className="hero-description">
            Your central workspace for consistent design, reusable components and scalable product experiences across Techgene.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#ecosystem">Explore Components <Icon name="arrow" size={15} /></a>
            <a className="button" href="/foundations/colors">View Foundations</a>
            <a className="button" href="#ai"><Icon name="sparkles" size={15} /> Ask AI</a>
          </div>
        </div>
      </section>

      <section className="section" id="foundations">
        <div className="section-heading">
          <h2>Quick access</h2>
          <a href="#ecosystem">View all resources</a>
        </div>
        <div className="quick-grid">
          {quickCards.map((card) => (
            <a className="quick-card" href={card.href} key={card.title}>
              <span className="card-icon"><Icon name={card.icon} /></span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <span className="card-arrow">Explore <span aria-hidden="true">→</span></span>
            </a>
          ))}
        </div>
      </section>

      <section className="section" id="ecosystem">
        <div className="section-heading">
          <h2>Brand ecosystem</h2>
          <a href="/foundations/colors">View color tokens</a>
        </div>
        <div className="ecosystem-grid">
          {BRAND_PALETTES.map((brand) => (
            <a className="brand-card" href={brand.name === "Techgene" ? "/themes/techgene" : "/foundations/colors"} key={brand.name}>
              <div className="brand-card-top">
                <h3>{brand.name}</h3>
                <span>Sample palette</span>
              </div>
              <div className="swatches" aria-label={`${brand.name} temporary sample colors`}>
                {brand.colors.map((color) => (
                  <span className="swatch" style={{ background: color.hex }} key={color.token} />
                ))}
              </div>
              <p className="brand-card-note">{brand.status}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="section" id="updates">
        <div className="section-heading">
          <h2>Recently updated</h2>
          <a href="#updates">View changelog</a>
        </div>
        <div className="updates-layout">
          <div className="updates-table">
            {updates.map((update) => (
              <a className="update-row" href="#updates" key={update.name}>
                <span className="update-icon"><Icon name={update.icon} /></span>
                <span>
                  <strong>{update.name}</strong>
                  <p>{update.detail}</p>
                </span>
                <span className="update-meta">
                  <span className="version">{update.version}</span>
                  <time>{update.date}</time>
                </span>
              </a>
            ))}
          </div>

          <aside className="ai-panel" id="ai">
            <span className="ai-mark"><Icon name="ai" /></span>
            <h2>How can I help you build with Techgene Design System?</h2>
            <div className="ai-search">
              <input type="text" placeholder="Ask the design system..." aria-label="Ask the design system" />
              <button className="ai-submit" type="button" aria-label="Send prompt"><Icon name="arrow" size={16} /></button>
            </div>
            <div className="prompt-grid">
              {["Find a component", "Explain a design token", "Generate React code", "Understand guidelines"].map((prompt) => (
                <button className="prompt" type="button" key={prompt}>{prompt}</button>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </AppShell>
  );
}
