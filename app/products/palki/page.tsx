import { Activity, ClipboardList, CloudRain, Grid2x2, HelpCircle, Map as MapIcon, Mountain, Radar, Route, ShieldCheck, Sun, Wheat } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AskLink } from "../../components/AskLink";
import { homeGraph, PALKI_ABOUT, PALKI_QUESTIONS, palkiGraph, SHARE } from "../../components/company";
import { Contact } from "../../components/Contact";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { JsonLd } from "../../components/JsonLd";
import { Motion } from "../../components/Motion";
import { PalkiLook } from "../../components/PalkiLook";
import { Parcels } from "../../components/Parcels";
import { Together } from "../../components/Together";

export const metadata: Metadata = {
  title: "PALKI: satellite crop intelligence software",
  description: PALKI_ABOUT,
  alternates: { canonical: "/products/palki" },
  openGraph: { title: "PALKI turns satellite data into decisions", description: PALKI_ABOUT, url: "/products/palki", images: SHARE, siteName: "AZUO", type: "website", locale: "en_IN" },
};

const SIGNALS = [
  { Icon: CloudRain, name: "Radar goes through cloud", text: "Ordinary satellite photos show only cloud for much of the monsoon. Radar still reaches the ground, so PALKI starts there." },
  { Icon: Radar, name: "A crop has a pattern", text: "A flooded paddy field sends back little radar. As the plants grow, it sends back more. That change over the season gives paddy away." },
  { Icon: Sun, name: "Photos on clear days", text: "When the sky opens, optical images add how green and how wet each field is." },
  { Icon: Mountain, name: "The lie of the land", text: "Height and the fields around a parcel help explain what the satellite sees there." },
  { Icon: Grid2x2, name: "Tied to real land", text: "Each answer belongs to a survey-number parcel, the unit land records use, and not to a loose patch of pixels." },
  { Icon: HelpCircle, name: "It can say “uncertain”", text: "Some fields are too small to read from orbit. PALKI says so and sends them to people." },
];
const STEPS = [
  ["The satellite passes", "Radar images of the whole village come in through the season, cloud or no cloud."],
  ["PALKI estimates", "Each parcel gets a crop and a confidence, or an honest “uncertain”."],
  ["People confirm", "Farmers answer in SmartAgri, or an officer records the answer for them."],
  ["Your team decides", "All the evidence sits side by side. Nothing is confirmed automatically, and every step is recorded."],
];
const USES = [
  { Icon: ClipboardList, name: "Keep crop records", text: "A register of what is growing on each survey number, with the evidence behind every entry.", who: "Agriculture departments" },
  { Icon: Route, name: "Plan field visits", text: "Send people only to the fields that are unclear or disputed, with the reason for each visit.", who: "Field teams" },
  { Icon: Wheat, name: "Prepare for buying", text: "See the paddy area that is verified or estimated, and when the harvest may arrive.", who: "Procurement teams" },
  { Icon: ShieldCheck, name: "Back up a claim", text: "One report per field showing what was seen, who decided and when. If the case changes later, it shows.", who: "Crop insurers" },
  { Icon: Activity, name: "Spot unusual fields", text: "Flags fields that look different from their neighbours, so someone can go and look. An early version.", who: "Crop advisers" },
  { Icon: MapIcon, name: "Understand an area", text: "Crops, area and progress for a village or a mandal, on a map and in reports.", who: "Planners" },
];

export default function Palki() {
  return (
    <>
      <JsonLd graph={[...homeGraph.slice(0, 2), ...palkiGraph]} />
      <Header />
      <main>
        <section className="orbit">
          <div className="container orbit__grid">
            <div className="orbit__words">
              <p className="orbit__path"><Link href="/products">Products</Link> / PALKI</p>
              <h1>PALKI turns satellite data into decisions.</h1>
              <p className="lead">Crop intelligence software for teams that work with farmland. Use it by itself, or together with SmartAgri, our app for farmers.</p>
              <div className="acts">
                <AskLink about="PALKI" className="btn btn--accent" />
                <a href="#uses" className="btn btn--line">See what it can do</a>
              </div>
            </div>
            <Parcels />
          </div>
        </section>

        <section id="uses" className="band band--tint">
          <div className="top"><div className="container"><h2>What you can use PALKI for</h2></div></div>
          <div className="container">
            <ul className="services">
              {USES.map(({ Icon, name, text, who }) => <li key={name}><h3><Icon size={32} strokeWidth={1.75} aria-hidden="true" />{name}</h3><p>{text}</p><p className="services__parts">{who}</p></li>)}
            </ul>
          </div>
        </section>

        <section id="ways" className="band">
          <div className="top"><div className="container"><h2>Use it alone, or with SmartAgri</h2></div></div>
          <div className="container"><Together /></div>
        </section>

        <section id="how" className="band band--dark">
          <div className="top"><div className="container"><h2>From orbit to a decision</h2></div></div>
          <div className="container">
            <ol className="steps steps--four">{STEPS.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ol>
          </div>
        </section>

        <section id="console" className="prod on--palki">
          <div className="top"><div className="container"><h2>Inside PALKI</h2></div></div>
          <div className="container prod__grid">
            <div className="prod__words">
              <p className="ch__hook">Nobody can walk every field. <strong>PALKI shows which ones need you, and why.</strong></p>
              <dl>
                <div><dt>What this is</dt><dd>The console, built for an agriculture officer’s day, with the cases already sorted.</dd></div>
                <div><dt>Works with</dt><dd><Link href="/products#smartagri">SmartAgri</Link>, where farmers confirm their own crop.</dd></div>
                <div><dt>Built with</dt><dd>Sentinel-1 radar, Sentinel-2 optical data, Python, FastAPI and PostGIS.</dd></div>
              </dl>
            </div>
            <div className="prod__art"><PalkiLook /></div>
          </div>
        </section>

        <section id="satellite" className="band band--tint">
          <div className="top"><div className="container"><h2>What the satellite knows about a field</h2></div></div>
          <div className="container">
            <ul className="services">
              {SIGNALS.map(({ Icon, name, text }) => <li key={name}><h3><Icon size={32} strokeWidth={1.75} aria-hidden="true" />{name}</h3><p>{text}</p></li>)}
            </ul>
          </div>
        </section>

        <section id="questions" className="band">
          <div className="top"><div className="container"><h2>Questions about PALKI</h2></div></div>
          <div className="container">
            <dl className="asks">{PALKI_QUESTIONS.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
