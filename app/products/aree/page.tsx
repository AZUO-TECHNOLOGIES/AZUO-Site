import { FileText, Hourglass, MapPin, MessageCircleQuestion, Scale, Wind } from "lucide-react";
import { AreeLook } from "../../components/AreeLook";
import { productMeta } from "../../components/company";
import { DotFigure } from "../../components/DotFigure";
import { Cards, ProductPage, Steps } from "../../components/ProductPage";

export const metadata = productMeta("aree");

const USES = [
  { Icon: MapPin, name: "See every station", text: "More than 100 monitoring stations across Delhi-NCR on one live map." },
  { Icon: Scale, name: "Know the action stage", text: "Each reading is matched to GRAP, the official action plan for Delhi’s air." },
  { Icon: Wind, name: "Look ahead", text: "The weather forecast shows when still air is likely to trap pollution over the city." },
  { Icon: Hourglass, name: "Know how long you have", text: "An estimate of the hours left before the air stops clearing, so people can act early." },
  { Icon: MessageCircleQuestion, name: "Ask why", text: "Every suggestion comes with the readings and the rule behind it." },
  { Icon: FileText, name: "Share a report", text: "A PDF brief for any station, ready to pass on." },
];
const STEPS: [string, string][] = [
  ["Readings come in", "Air-quality data from government monitoring stations, with its age shown."],
  ["Weather is added", "Wind and mixing height show whether the air can clear. Satellite fire detections add context."],
  ["Fixed rules decide the stage", "The same readings always give the same answer. AI only helps explain it."],
  ["People act", "AREE suggests. The authority makes the decision."],
];

export default function Aree() {
  return (
    <ProductPage id="aree" title="AREE sees bad air coming." lead="Air-quality intelligence for Delhi-NCR. It reads live stations, looks ahead at the weather and shows which official action stage applies." art={<DotFigure shape="air" label="Layers of moving air, drawn in dots" />}>
      <Cards id="uses" title="What you can use AREE for" items={USES} />
      <Steps title="From a reading to a decision" steps={STEPS} />
      <section id="console" className="prod on--aree">
        <div className="top"><div className="container"><h2>Inside AREE</h2></div></div>
        <div className="container prod__grid">
          <div className="prod__words">
            <p className="ch__hook">Most dashboards tell you the air is bad. <strong>AREE tells you what that means, and what may come next.</strong></p>
            <dl>
              <div><dt>For</dt><dd>Pollution-control and disaster-management teams, and anyone who follows Delhi&rsquo;s air.</dd></div>
              <div><dt>Built with</dt><dd>Python, FastAPI, Next.js and Leaflet, on open weather and government air-quality data.</dd></div>
            </dl>
            <div className="acts"><a href="https://aree.vercel.app/" className="btn" target="_blank" rel="noopener">Open AREE</a></div>
          </div>
          <div className="prod__art"><AreeLook /></div>
        </div>
      </section>
    </ProductPage>
  );
}
