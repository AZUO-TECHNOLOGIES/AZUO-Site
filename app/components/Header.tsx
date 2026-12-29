"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [["/#about", "About"], ["/#services", "Services"], ["/#industries", "Industries"], ["/products", "Products"], ["/#process", "How we work"]];

/** The bar at the top of every page. On small screens the links fold into a menu. */
export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const close = () => setOpen(false);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);
  return (
    <header className="head">
      <div className="container head__row">
        <Link href="/" className="mark" aria-label="azuo, home" onClick={close}>azuo<span aria-hidden="true" /></Link>
        <button type="button" className="pick head__toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <nav id="menu" className="head__nav" aria-label="Main" data-open={open || undefined}>
          {LINKS.map(([to, label]) => <Link key={to} href={to} aria-current={path.startsWith(to) ? "page" : undefined} onClick={close}>{label}</Link>)}
          <Link href={path === "/" ? "/#contact" : `${path}#contact`} className="btn" onClick={close}>Start a project</Link>
        </nav>
      </div>
    </header>
  );
}
