"use client";

import { useEffect, useRef } from "react";

/** The PALKI drawing: move over it to steer the satellite. It flies one lap by itself when the page opens. */
export function Parcels() {
  const host = useRef<HTMLDivElement>(null), read = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let end = () => {}, gone = false;
    import("./hairline/parcels.js").then(({ HL, mount, REACH, TOUR }) => {
      const stage = host.current;
      if (gone || !stage) return;
      HL.inject(document);
      const svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage);
      const figure = mount({ stage, svg, read: read.current }, REACH);
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lap = still ? null : HL.tour(stage, TOUR, (i: number) => { if (i === TOUR.length - 1) lap?.stop(); });
      end = () => { lap?.stop(); figure.destroy(); svg.remove(); };
    });
    return () => { gone = true; end(); };
  }, []);
  return (
    <div className="parcels" data-hairline="" ref={host} role="img" aria-label="Line drawing of a radar satellite reading one small field through a cloud. The field beneath it rises and lights up.">
      <span ref={read} hidden />
    </div>
  );
}
