import Link from "next/link";
import { ITEMS } from "./items";
import { gmail, MAIL } from "./mail";
import { PHOTOS } from "./photos";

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
          <ul>{ITEMS.map((p) => <li key={p.id}><Link href={`/products#${p.id}`}>{p.name}</Link></li>)}</ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ul><li><a href={gmail()} target="_blank" rel="noopener">{MAIL}</a></li></ul>
        </div>
      </div>
      <div className="container foot__end">
        <p>© {new Date().getFullYear()} AZUO</p>
        <p data-credits>
          Photographs, cropped: {Object.values(PHOTOS).map((p, i) => <span key={p.src}>{i > 0 && ", "}<a href={p.page}>{p.by}</a> (<a href={p.terms}>{p.licence}</a>)</span>)}
        </p>
      </div>
    </footer>
  );
}
