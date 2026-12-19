"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const links = nav.map((item) => (
    <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
      {item.label}
    </Link>
  ));

  return (
    <header className="site-header gutter">
      <Link href="/" className="wordmark" aria-label={`${site.name}, home`}>
        <span className="wordmark-name">{site.name}</span>
        <span className="wordmark-role">{site.role}</span>
      </Link>
      <nav className="nav-desktop" aria-label="Main">{links}</nav>
      <button
        type="button"
        id="menu-button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav id="mobile-menu" className="nav-mobile" data-open={open} aria-label="Main">{links}</nav>
    </header>
  );
}
