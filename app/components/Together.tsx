"use client";

import Image from "next/image";
import { useState } from "react";

const WAYS = [
  {
    name: "PALKI alone", title: "Your team runs it, start to finish.",
    text: "For organisations that have their own people in the field.",
    points: ["See each parcel on a map with its satellite estimate", "Record a farmer’s answer for them, or log a field visit", "Download registers and reports as PDF, Excel or CSV"],
  },
  {
    name: "PALKI with SmartAgri", title: "Farmers become part of it.",
    text: "SmartAgri is our app for farmers. What they answer goes straight into PALKI.",
    points: ["Farmers confirm their crop with a photo, even with no network", "They can ask questions by voice, in Telugu or English", "They get a crop plan, pest watch, market prices and schemes in return"],
  },
];

/** The two ways to use PALKI. Choosing the second brings the farmer's phone in beside the console. */
export function Together() {
  const [at, setAt] = useState(1);
  const way = WAYS[at];
  return (
    <div className="ways">
      <div className="ways__words">
        <div className="picks" role="group" aria-label="Ways to use PALKI">
          {WAYS.map((w, i) => <button key={w.name} type="button" className="pick" aria-pressed={at === i} onClick={() => setAt(i)}>{w.name}</button>)}
        </div>
        <div className="ways__say" aria-live="polite">
          <h3>{way.title}</h3>
          <p>{way.text}</p>
          <ul>{way.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      </div>
      <div className="ways__art" data-both={at === 1 || undefined}>
        <Image src="/smartagri/console.webp" alt="The PALKI console" width={1200} height={750} sizes="700px" />
        <Image src="/smartagri/field.webp" alt="SmartAgri asking a farmer which crop is in the field" width={360} height={800} sizes="220px" aria-hidden={at === 0} />
      </div>
    </div>
  );
}
