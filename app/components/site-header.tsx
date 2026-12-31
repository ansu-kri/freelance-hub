"use client";
import Link from "next/link";
import { useState } from "react";
const links = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link
          className="brand"
          href="/"
          onClick={() => setOpen(false)}
          aria-label="Anshu Dev Studio home"
        >
          <span className="brand-mark" aria-hidden="true">
            AD
          </span>
          <span>Anshu Dev Studio</span>
        </Link>
        <nav
          id="primary-navigation"
          className="nav-links"
          data-open={open}
          aria-label="Main navigation"
        >
          {links.map(([label, href]) => (
            <Link key={label} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
        <Link className="nav-cta" href="/contact">
          Get in Touch
        </Link>
        <button
          className="menu-button"
          type="button"
          aria-controls="primary-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
      </div>
    </header>
  );
}
