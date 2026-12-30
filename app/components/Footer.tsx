import Link from "next/link";
import { hrefOf, ITEMS } from "./items";
import { gmail, LINKEDIN, MAIL } from "./mail";

export function Footer() {
  return (
    <footer className="foot">
      <div className="container foot__grid">
        <div>
          <Link href="/" className="mark" aria-label="azuo, home">azuo<span aria-hidden="true" /></Link>
          <p>An engineering studio. You imagine it, we engineer it.</p>
        </div>
        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            <li><Link href="/#about">About</Link></li>
            <li><Link href="/#services">Services</Link></li>
            <li><Link href="/#industries">Industries</Link></li>
            <li><Link href="/#process">How we work</Link></li>
            <li><Link href="/#questions">Questions</Link></li>
          </ul>
        </nav>
        <nav aria-label="Products">
          <h2>Products</h2>
          <ul>{ITEMS.map((p) => <li key={p.id}><Link href={hrefOf(p)}>{p.name}</Link></li>)}</ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ul><li><a href={gmail()} target="_blank" rel="noopener">{MAIL}</a></li><li><a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a></li></ul>
        </div>
      </div>
      <div className="container foot__end">
        <p>© {new Date().getFullYear()} AZUO Technologies, Coimbatore, India</p>
      </div>
    </footer>
  );
}
