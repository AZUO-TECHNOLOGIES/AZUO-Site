import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="container lost">
        <h1>This page doesn&rsquo;t exist</h1>
        <p className="lead">The link may be old. Start from the home page, or see what we&rsquo;re building.</p>
        <div className="acts"><Link href="/" className="btn">Go to the home page</Link><Link href="/products" className="btn btn--line">See our products</Link></div>
      </main>
      <Footer />
    </>
  );
}
