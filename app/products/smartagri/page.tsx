import { Bug, CalendarDays, IndianRupee, Landmark, Leaf, Mic } from "lucide-react";
import { productMeta } from "../../components/company";
import { Phones } from "../../components/Phones";
import { Cards, ProductPage, Steps } from "../../components/ProductPage";
import { Together } from "../../components/Together";

export const metadata = productMeta("smartagri");

const USES = [
  { Icon: Mic, name: "Ask by voice", text: "Farmers ask in their own words, spoken or typed, in Telugu or English." },
  { Icon: CalendarDays, name: "Follow a crop plan", text: "What to do at each stage of the crop, counted from the day it was sown." },
  { Icon: Bug, name: "Watch for pests", text: "Which pests and diseases to look for at this stage, how to spot them and what to do." },
  { Icon: IndianRupee, name: "Check market prices", text: "Mandi prices for the farmer’s district from government data, beside the support price." },
  { Icon: Landmark, name: "Find schemes", text: "State and central schemes, who can get them and how to apply." },
  { Icon: Leaf, name: "Try natural farming", text: "Step-by-step guides from official government material." },
];
const STEPS: [string, string][] = [
  ["It works without a network", "Answers and photos are saved on the phone and sent when the signal returns."],
  ["It names its sources", "Crop, pest and scheme advice comes from official Telangana and Government of India material, with the source shown."],
  ["It speaks the farmer’s language", "The app is in Telugu and English, with large pictures and few words to type."],
  ["It asks first", "The farmer chooses whether to share a voice recording or location, and can say no."],
];

export default function SmartAgri() {
  return (
    <ProductPage id="smartagri" title="SmartAgri is a farm adviser in your pocket." lead="A phone app that gives farmers a crop plan, pest watch, market prices and answers by voice." art={<Phones />}>
      <Cards id="uses" title="What farmers can do with SmartAgri" items={USES} />
      <section id="ways" className="band">
        <div className="top"><div className="container"><h2>Use it alone, or with PALKI</h2></div></div>
        <div className="container"><Together from="smartagri" /></div>
      </section>
      <Steps title="Made for real fields" steps={STEPS} />
    </ProductPage>
  );
}
