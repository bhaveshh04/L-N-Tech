"use client";

import Link from "next/link";
import { useState } from "react";
import { nav } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bar">
      <div className="wrap bar-in">
        <Link href="/" className="logo" aria-label="L & N Tech home" onClick={() => setOpen(false)}>
          <b>L&amp;N</b> Tech
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((o) => !o)}
        >
          MENU
        </button>
        <nav id="primary-nav" className={`links${open ? " open" : ""}`} aria-label="Main">
          {nav
            .filter((n) => n.href !== "/contact")
            .map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            ))}
          <Link className="btn" href="/contact" onClick={() => setOpen(false)}>
            Get a quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
