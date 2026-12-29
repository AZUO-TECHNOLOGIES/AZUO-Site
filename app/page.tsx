import { Bot, Cloud, Cpu, Eye, Layers, Mic, Target, Users, Workflow } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Contact } from "./components/Contact";
import { DotFigure } from "./components/DotFigure";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { ITEMS } from "./components/items";
import { Lens } from "./components/Lens";
import { Motion } from "./components/Motion";
import { PHOTOS } from "./components/photos";

const VALUES = [
  { Icon: Target, name: "The problem comes first", text: "We start with what you’re trying to solve. Software is only one of the answers." },
  { Icon: Layers, name: "No templates", text: "Each system is designed around the work it has to do." },
  { Icon: Users, name: "No outsourcing", text: "The engineering stays with us, from the first question to deployment." },
];
const SERVICES = [
  { Icon: Bot, name: "AI and agents", text: "Assistants, agents and models built around your own data and work.", parts: ["Agents", "language models", "knowledge search"] },
  { Icon: Mic, name: "Voice interfaces", text: "Software people can talk to, from speech to a finished action.", parts: ["Speech recognition", "intent", "realtime response"] },
  { Icon: Eye, name: "Computer vision", text: "Systems that read images, from phone cameras to satellites.", parts: ["Satellite imagery", "inspection", "recognition"] },
  { Icon: Cloud, name: "Backend and cloud", text: "The services, data and hosting that keep a product running.", parts: ["APIs", "security", "DevOps"] },
  { Icon: Cpu, name: "IoT and digital twins", text: "Live models of machines, fed by their own sensors.", parts: ["Sensors", "streaming data", "simulation"] },
  { Icon: Workflow, name: "Automation", text: "Repeated work handed to software, with people in control.", parts: ["Workflows", "integrations", "dashboards"] },
];
const INDUSTRIES = [
  { photo: PHOTOS.paddy, name: "Agriculture", text: "Crop identification from radar, and advice that reaches the farmer’s phone.", links: [["PALKI", "palki"], ["SmartAgri", "smartagri"]] },
  { photo: PHOTOS.city, name: "Climate and cities", text: "Air-quality readings matched to the action stage they call for.", links: [["AREE", "aree"]] },
  { photo: PHOTOS.factory, name: "Manufacturing", text: "Machines modelled from their sensors, so trouble shows early.", links: [["Digital Twin", "digital-twin"]] },
  { photo: PHOTOS.servers, name: "Enterprise", text: "Business software you can talk to, and one place for the work.", links: [["VoiceNav", "voicenav"], ["Workspace", "workspace"]] },
  { photo: PHOTOS.surgery, name: "Healthcare", text: "Voice, vision and AI for teams whose hands are already full.", links: [] },
];
const STEPS = [
  ["Problem", "You tell us what isn’t working, in your own words."],
  ["Discovery", "We study the people, the data and the limits around it."],
  ["Solution blueprint", "We set out what to build, and what not to."],
  ["System architecture", "We decide how the parts fit, scale and stay secure."],
  ["Engineering", "We build it, and you see it working as it grows."],
  ["Deployment", "We put it into real use, where the work happens."],
  ["Continuous evolution", "We keep improving it from what real use shows."],
];
const QUESTIONS = [
  ["What does AZUO do?", "We design and engineer complete software systems: AI, voice, vision, IoT and the platforms around them. We also build products of our own."],
  ["Who do you work with?", "Startups, teams and businesses with a problem existing software can’t handle. Besides the industries above, we build for education, logistics and developer tools."],
  ["Do we need to know what software we want?", "No. Bring the problem. Working out the right answer is part of our job."],
  ["How do we start?", "Send us a message below. Tell us what you’re trying to solve, and add a budget or timeline if you have one."],
];

/** Real screens where there are some; the product's shape in dots where there are none yet. */
const SCREENS: Record<string, ReactNode> = {
  palki: <Image src="/smartagri/console.webp" alt="The PALKI officer console" width={1200} height={750} sizes="440px" />,
  aree: <Image src="/aree.webp" alt="The AREE air-quality dashboard" width={1200} height={750} sizes="440px" />,
  smartagri: (
    <div className="card__phones">
      {["field", "plan"].map((f) => <Image key={f} src={`/smartagri/${f}.webp`} alt="A screen from the SmartAgri app" width={360} height={800} sizes="200px" />)}
    </div>
  ),
};

/** In the order a newcomer asks: what AZUO is, its goal, what we do, for whom, what we've made, how it runs, how to reach us. */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Lens />

        <section id="about" className="band">
          <div className="top"><div className="container"><h2>About AZUO</h2></div></div>
          <div className="container about">
            <div className="about__photo"><Image src={PHOTOS.code.src} alt={PHOTOS.code.alt} fill sizes="(max-width: 64rem) 100vw, 620px" /></div>
            <div className="stack">
              <p className="lead">Most companies ask, &ldquo;What software do you need?&rdquo; We ask, &ldquo;What problem are you trying to solve?&rdquo;</p>
              <p className="goal"><strong>Our goal is your problem, solved.</strong> AI isn&rsquo;t the product. The solution is.</p>
              <ul className="values">
                {VALUES.map(({ Icon, name, text }) => <li key={name}><Icon size={24} strokeWidth={1.75} aria-hidden="true" /><div><h3>{name}</h3><p>{text}</p></div></li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="services" className="band band--tint">
          <div className="top"><div className="container"><h2>Our services</h2></div></div>
          <div className="container">
            <ul className="services">
              {SERVICES.map(({ Icon, name, text, parts }) => (
                <li key={name}>
                  <h3><Icon size={32} strokeWidth={1.75} aria-hidden="true" />{name}</h3>
                  <p>{text}</p>
                  <p className="services__parts">{parts.join(", ")}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="industries" className="band">
          <div className="top"><div className="container"><h2>Industries we build for</h2></div></div>
          <div className="container">
            <ul className="fields">
              {INDUSTRIES.map((f) => (
                <li key={f.name}>
                  <Image src={f.photo.src} alt={f.photo.alt} fill sizes="(max-width: 48rem) 100vw, 640px" />
                  <div>
                    <h3>{f.name}</h3>
                    <p>{f.text}</p>
                    {f.links.length > 0 && <p className="fields__links">{f.links.map(([n, id]) => <Link key={id} href={`/products#${id}`}>{n}</Link>)}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="work" className="band band--tint">
          <div className="top"><div className="container"><h2>Products we&rsquo;re building</h2><Link href="/products" className="btn">Explore all</Link></div></div>
          <div className="container">
            <ul className="cards">
              {ITEMS.map((p) => (
                <li key={p.id} className="card">
                  <div className={`card__art on--${p.id}`}>{SCREENS[p.id] ?? <DotFigure shape={p.shape} label={`${p.name}, drawn in dots`} held />}</div>
                  <h3><Link href={`/products#${p.id}`}>{p.name}</Link></h3>
                  <p>{p.tag}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="process" className="band band--dark">
          <div className="top"><div className="container"><h2>How a project runs</h2></div></div>
          <div className="container">
            <ol className="steps">
              {STEPS.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
              <li className="steps__go"><a href="#contact" className="btn btn--accent">Start with your problem</a></li>
            </ol>
          </div>
        </section>

        <section id="questions" className="band">
          <div className="top"><div className="container"><h2>Common questions</h2></div></div>
          <div className="container">
            <dl className="asks">{QUESTIONS.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
