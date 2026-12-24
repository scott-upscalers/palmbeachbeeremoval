"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Brand } from "./Brand";
import { BUSINESS, telHref } from "@/content/business";
import { PATHS } from "@/lib/paths";

export interface NavLink {
  name: string;
  href: string;
}

type PanelKey = "services" | "areas";

interface Props {
  services: NavLink[];
  areas: NavLink[];
}

const LINKS: NavLink[] = [
  { name: "Pricing", href: PATHS.cost },
  { name: "Guides", href: PATHS.guides },
  { name: "In the Media", href: PATHS.media },
  { name: "About", href: PATHS.about },
  { name: "Contact", href: PATHS.contact },
];

export function Header({ services, areas }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [panel, setPanel] = useState<PanelKey | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setPanel(null);
        setMobileOpen(false);
      }
    }
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setPanel(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const close = () => {
    setPanel(null);
    setMobileOpen(false);
  };

  const dropdown = (key: PanelKey, label: string, items: NavLink[], all: NavLink, cols = false) => {
    const open = panel === key;
    return (
      <li
        style={{ position: "relative" }}
        onMouseEnter={() => window.matchMedia("(min-width: 1201px)").matches && setPanel(key)}
        onMouseLeave={() => window.matchMedia("(min-width: 1201px)").matches && setPanel(null)}
      >
        <button
          type="button"
          className="menu-trigger"
          aria-expanded={open}
          aria-controls={`panel-${key}`}
          onClick={() => setPanel(open ? null : key)}
        >
          {label}
          <span aria-hidden="true" style={{ fontSize: "0.7em", transform: open ? "rotate(180deg)" : undefined }}>
            ▼
          </span>
        </button>
        <div id={`panel-${key}`} className={`menu-panel ${cols ? "cols" : ""}`} hidden={!open}>
          <div className="panel-links">
            {items.map((it) => (
              <Link key={it.href} href={it.href} onClick={close}>
                {it.name}
              </Link>
            ))}
          </div>
          <Link className="all" href={all.href} onClick={close}>
            {all.name} →
          </Link>
        </div>
      </li>
    );
  };

  return (
    <header className="site-header">
      <nav className="nav-inner" ref={navRef} aria-label="Main">
        <Brand eager />
        <ul className={`menu ${mobileOpen ? "show" : ""}`} id="main-menu">
          {dropdown("services", "Services", services, { name: "All 11 services", href: PATHS.services })}
          {dropdown("areas", "Service Areas", areas, { name: `All ${areas.length} areas`, href: PATHS.areas }, true)}
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={close}>
                {l.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="nav-cta">
          <a className="btn btn-call" href={telHref}>
            <span className="call-label">Call</span>
            {BUSINESS.phone}
          </a>
          <button
            type="button"
            className="hamburger"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="main-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>
    </header>
  );
}
