import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AskLink } from "../components/AskLink";
import { homeGraph, PRODUCTS_ABOUT, productsGraph, SHARE } from "../components/company";
import { Contact } from "../components/Contact";
import { DotFigure } from "../components/DotFigure";
import { Explorer } from "../components/Explorer";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { ITEMS, type Item } from "../components/items";
import { JsonLd } from "../components/JsonLd";
import { Look } from "../components/Look";
import { Phones } from "../components/Phones";
import { SYSTEMS } from "../components/systems-data";

export const metadata: Metadata = {
  title: "AI products for farming, air quality and industry",
  description: PRODUCTS_ABOUT,
  alternates: { canonical: "/products" },
  openGraph: { title: "The products AZUO is building", description: PRODUCTS_ABOUT, url: "/products", images: SHARE, siteName: "AZUO", type: "website", locale: "en_IN" },
};

const sys = (id: string) => SYSTEMS.find((s) => s.id === id)!;
type Product = Item & { text: ReactNode; flow?: string[]; facts: [string, string][]; art: ReactNode; open?: [string, string] };

/** A system from the home page, in its own words. */
const fromSystem = (id: string, art: ReactNode): Product => {
  const s = sys(id);
  return {
    ...ITEMS.find((i) => i.name === s.name)!, flow: s.flow, art,
    text: <>{s.hook[0]} <strong>{s.hook[1]}</strong></>,
    facts: [["The problem", s.problem.join(" ")], ["Built with", `${s.stack.join(", ")}.`]],
  };
};

const HINT = <p className="figure__hint">Drag it to spin it.</p>;

const PRODUCTS: Product[] = [
  {
    ...ITEMS[0],
    text: <>It classifies the crop on every land parcel from radar, <strong>so monsoon cloud doesn&rsquo;t hide the field.</strong></>,
    facts: [
      ["For", "Agriculture officers, who see which survey numbers need them, review the satellite evidence and track each farmer’s reply."],
      ["Built with", "Sentinel-1 radar, Sentinel-2 optical data on clear days, Python, FastAPI and PostGIS."],
    ],
    art: (
      <Look src="/smartagri/console.webp" alt="The PALKI officer console, showing today’s cases" name="PALKI" note="This is the real screen, with land details hidden." points={[
        { x: 463, y: 248, zoom: 1.9, title: "Sorted before the officer sits down", text: "“Needs you” holds the cases where the farmer disagrees, the satellite is uncertain or nobody replied." },
        { x: 505, y: 540, zoom: 1.8, title: "Every case says why", text: "Each case carries its reason, like “Farmer disagrees” or “Needs farmer verification”." },
        { x: 973, y: 505, zoom: 2.2, title: "How far the season has got", text: "Here, 4 of 33 cases are decided. This screen replays Kharif 2023." },
        { x: 1092, y: 30, zoom: 2.4, title: "Telugu or English", text: "One switch at the top changes the language." },
      ]} />
    ),
  },
  {
    ...fromSystem("agri", <Phones />),
  },
  {
    ...ITEMS[2],
    text: <>It maps air-quality breaches across Delhi-NCR to official action stages, <strong>and projects the next one.</strong></>,
    facts: [
      ["How it works", "Sustained AQI breaches are matched to GRAP stages, and every decision is logged in a hash-chained audit log."],
      ["Built with", "Python, SQLite and Leaflet."],
    ],
    art: (
      <Look src="/aree.webp" alt="The AREE dashboard: a map of Delhi-NCR stations beside the current GRAP stage" name="AREE" points={[
        { x: 470, y: 73, zoom: 2, title: "Critical stations come up top", text: "The bar names the station, its AQI and its stage. This one read 431." },
        { x: 500, y: 360, zoom: 1.9, title: "Every station on one map", text: "108 stations across Delhi-NCR, coloured by how bad the air is." },
        { x: 990, y: 330, zoom: 2, title: "Readings become a stage", text: "The highest GRAP stage any station has reached. It’s AREE’s reading, not an official order." },
        { x: 1015, y: 680, zoom: 2.1, title: "Can you trust the data?", text: "Each source shows its own state, so a missing one is plain to see." },
      ]} />
    ),
    open: ["Open AREE", "https://aree.vercel.app/"],
  },
  fromSystem("voice", <><DotFigure shape="voice" label="A voice wave made of dots" />{HINT}</>),
  fromSystem("work", <><DotFigure shape="block" label="Ten layers of dots joined into one block" />{HINT}</>),
  fromSystem("twin", <><DotFigure shape="twin" label="A gear made of dots, with its twin above it" />{HINT}</>),
];

export default function Products() {
  return (
    <>
      {/* The company and the site first, so the products can point to who makes them. */}
      <JsonLd graph={[...homeGraph.slice(0, 2), ...productsGraph]} />
      <Header />
      <main>
        <Explorer />

        {PRODUCTS.map((p) => (
          <section key={p.id} id={p.id} className={`prod on--${p.id}`}>
            <div className="top"><div className="container"><h2>{p.name}</h2></div></div>
            <div className="container prod__grid">
              <div className="prod__words">
                <p className="prod__what">{p.what}</p>
                <p className="ch__hook">{p.text}</p>
                {p.flow && <ol className="flow" aria-label={`How ${p.name} works`}>{p.flow.map((f) => <li key={f}>{f}</li>)}</ol>}
                <dl>{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                <div className="acts">
                  {p.open && <a href={p.open[1]} className="btn" target="_blank" rel="noopener">{p.open[0]}</a>}
                  <AskLink about={p.name} className={p.open ? "btn btn--line" : "btn"} />
                </div>
              </div>
              <div className="prod__art">{p.art}</div>
            </div>
          </section>
        ))}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
