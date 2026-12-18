"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export type IconName =
  | "search"
  | "sparkles"
  | "sun"
  | "moon"
  | "menu"
  | "grid"
  | "colors"
  | "type"
  | "spacing"
  | "icons"
  | "layers"
  | "components"
  | "pattern"
  | "code"
  | "automation"
  | "app"
  | "shield"
  | "admin"
  | "arrow"
  | "ai";

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></>,
    sparkles: <><path d="m12 3 1.3 3.7L17 8l-3.7 1.3L12 13l-1.3-3.7L7 8l3.7-1.3L12 3Z" /><path d="m18.5 13 .7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3Z" /></>,
    sun: <><circle cx="12" cy="12" r="3.5" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
    moon: <path d="M20 15.1A8 8 0 0 1 8.9 4a8.1 8.1 0 1 0 11.1 11.1Z" />,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    grid: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></>,
    colors: <><circle cx="12" cy="12" r="8" /><path d="M12 4a8 8 0 0 1 0 16V4Z" /></>,
    type: <><path d="M5 5h14M12 5v14M8 19h8" /></>,
    spacing: <><path d="M4 7h16M4 17h16M8 5v4M16 15v4" /></>,
    icons: <><circle cx="12" cy="12" r="8" /><path d="m9 12 2 2 4-5" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    components: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    pattern: <><path d="M4 4h16v16H4zM4 10h16M10 4v16" /></>,
    code: <><path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" /></>,
    automation: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
    app: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 9v12" /></>,
    shield: <><path d="M12 3 20 6v5c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-3Z" /><path d="m9 12 2 2 4-4" /></>,
    admin: <><circle cx="12" cy="8" r="3" /><path d="M5 20c.7-4 3-6 7-6s6.3 2 7 6" /></>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5" /></>,
    ai: <><path d="m12 2 2.2 5.8L20 10l-5.8 2.2L12 18l-2.2-5.8L4 10l5.8-2.2L12 2Z" /></>,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const foundationLinks = [
  { title: "Colors", icon: "colors" as IconName, href: "/foundations/colors" },
  { title: "Typography", icon: "type" as IconName, href: "/foundations/typography" },
  { title: "Spacing", icon: "spacing" as IconName, href: "/foundations/spacing" },
  { title: "Grid & Layout", icon: "grid" as IconName, href: "/foundations/grid-layout" },
  { title: "Border Radius", icon: "layers" as IconName, href: "/foundations/border-radius" },
  { title: "Icons", icon: "icons" as IconName, href: "/foundations/icons" },
  { title: "Motion", icon: "sparkles" as IconName, href: "/foundations/motion" },
  { title: "Elevation & Shadows", icon: "layers" as IconName, href: "/foundations/elevation-shadows" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className={`app-shell ${dark ? "dark" : ""}`} id="top">
      <header className="topbar">
        <button className="mobile-menu" type="button" aria-label="Toggle navigation" onClick={() => setMenuOpen((open) => !open)}>
          <Icon name="menu" />
        </button>
        <Link className="brand" href="/" aria-label="Techgene Design System home">
          <span className="brand-mark">TG</span>
          <span className="brand-name">
            <strong>Techgene</strong>
            <span>Design System</span>
          </span>
        </Link>

        <label className="search">
          <Icon name="search" size={16} />
          <input type="search" placeholder="Search documentation..." aria-label="Search documentation" />
          <span className="shortcut">⌘ K</span>
        </label>

        <div className="top-actions">
          <Link className="header-button primary" href="/#ai">
            <Icon name="sparkles" size={15} />
            AI Assistant
          </Link>
          <button className="header-button version" type="button">v3.1</button>
          <button className="icon-button" type="button" aria-label="Toggle light and dark mode" onClick={() => setDark((value) => !value)}>
            <Icon name={dark ? "sun" : "moon"} size={17} />
          </button>
          <button className="profile-button" type="button" aria-label="Open employee profile">
            <span className="avatar">SS</span>
          </button>
        </div>
      </header>

      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <p className="nav-section">Workspace</p>
        <Link className={`nav-link ${pathname === "/" ? "active" : ""}`} href="/">
          <Icon name="grid" size={16} /> Overview
        </Link>

        <p className="nav-section">Foundations</p>
        {foundationLinks.map((item) => (
          <Link
            key={item.title}
            className={`nav-link ${pathname === item.href ? "active" : ""}`}
            href={item.href}
            onClick={() => setMenuOpen(false)}
          >
            <Icon name={item.icon} size={16} /> {item.title}
          </Link>
        ))}

        <p className="nav-section">Brand Themes</p>
        {[
          { name: "Techgene", href: "/themes/techgene" },
          { name: "Winrubic", href: "/#ecosystem" },
          { name: "Vensiti", href: "/#ecosystem" },
        ].map((brand) => (
          <Link
            className={`nav-link ${pathname === brand.href ? "active" : ""}`}
            href={brand.href}
            key={brand.name}
            onClick={() => setMenuOpen(false)}
          >
            <Icon name="grid" size={16} /> {brand.name}
          </Link>
        ))}

        <p className="nav-section">Library</p>
        {[
          ["Components", "components", "/#ecosystem"],
          ["Patterns", "pattern", "/#ecosystem"],
          ["AI & Automation", "automation", "/#ai"],
          ["Applications", "app", "/#ecosystem"],
          ["Developer Hub", "code", "/#updates"],
          ["Governance", "shield", "/#updates"],
          ["Admin", "admin", "/"],
        ].map(([title, icon, href]) => (
          <Link className="nav-link" href={href} key={title} onClick={() => setMenuOpen(false)}>
            <Icon name={icon as IconName} size={16} /> {title}
          </Link>
        ))}
      </aside>

      <main className="main">
        <div className="content">{children}</div>
      </main>
    </div>
  );
}
