import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { AskLink } from "./AskLink";
import { homeGraph, productGraph, STORIES } from "./company";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ITEMS } from "./items";
import { JsonLd } from "./JsonLd";
import { Motion } from "./Motion";

export type CardItem = { Icon: LucideIcon; name: string; text: string; who?: string };

/** The frame every product's own page shares: its first screen, its questions, the form and the facts for search engines. */
export function ProductPage({ id, title, lead, art, children }: { id: keyof typeof STORIES; title: string; lead: string; art: ReactNode; children: ReactNode }) {
  const item = ITEMS.find((p) => p.id === id)!;
  return (
    <>
      <JsonLd graph={[...homeGraph.slice(0, 2), ...productGraph(id)]} />
      <Header />
      <main>
        <section className={`orbit orbit--${id}`}>
          <div className="container orbit__grid">
            <div className="orbit__words">
              <p className="orbit__path"><Link href="/products">Products</Link> / {item.name}</p>
              <h1>{title}</h1>
              <p className="lead">{lead}</p>
              <div className="acts">
                <AskLink about={item.name} className="btn btn--accent" />
                <a href="#uses" className="btn btn--line">See what it can do</a>
              </div>
            </div>
            <div className="orbit__art">{art}</div>
          </div>
        </section>
        {children}
        <section id="questions" className="band">
          <div className="top"><div className="container"><h2>Questions about {item.name}</h2></div></div>
          <div className="container">
            <dl className="asks">{STORIES[id].questions.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}

export function Cards({ id, title, items }: { id: string; title: string; items: CardItem[] }) {
  return (
    <section id={id} className="band band--tint">
      <div className="top"><div className="container"><h2>{title}</h2></div></div>
      <div className="container">
        <ul className="services">
          {items.map(({ Icon, name, text, who }) => <li key={name}><h3><Icon size={32} strokeWidth={1.75} aria-hidden="true" />{name}</h3><p>{text}</p>{who && <p className="services__parts">{who}</p>}</li>)}
        </ul>
      </div>
    </section>
  );
}

export function Steps({ title, steps }: { title: string; steps: [string, string][] }) {
  return (
    <section id="how" className="band band--dark">
      <div className="top"><div className="container"><h2>{title}</h2></div></div>
      <div className="container">
        <ol className="steps steps--four">{steps.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ol>
      </div>
    </section>
  );
}
