"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useSeen, useStill } from "./hooks";

const SCREENS = [
  ["today", "Today’s tasks"], ["field", "Which crop is in this field?"], ["ask", "Ask by voice"],
  ["plan", "Crop plan by stage"], ["pest", "Pest and disease watch"], ["market", "Market prices"],
  ["schemes", "Government schemes"], ["farm", "My farm"],
];
const N = SCREENS.length, HOLD = 2800;
/** Steps from the front screen to screen i, the short way round. */
const away = (i: number, at: number) => { const d = (((i - at) % N) + N) % N; return d > N / 2 ? d - N : d; };

/** SmartAgri's own screens in a 3D arc. It turns by itself; swipe it to look through. */
export function Phones() {
  const still = useStill();
  const [ref, seen] = useSeen<HTMLUListElement>(0.35);
  const from = useRef<number | null>(null);
  const [at, setAt] = useState(0);
  const [choice, setHeld] = useState<boolean | null>(null);
  const [over, setOver] = useState(false);
  const held = choice ?? still;
  const turn = (n: number) => setAt((a) => (a + n + N) % N);

  useEffect(() => {
    if (!seen || held || over) return;
    const t = setTimeout(() => setAt((at + 1) % N), HOLD);
    return () => clearTimeout(t);
  }, [at, seen, held, over]);

  const drop = (e: React.PointerEvent) => {
    if (from.current === null) return;
    const dx = e.clientX - from.current;
    from.current = null;
    if (Math.abs(dx) > 40) { turn(dx < 0 ? 1 : -1); return; }
    const li = (e.target as Element).closest("li");
    if (li) turn(away(Number(li.dataset.i), at));
  };

  return (
    <div className="phones" role="group" aria-roledescription="carousel" aria-label="SmartAgri app screens">
      <ul
        ref={ref}
        onPointerEnter={(e) => { if (e.pointerType === "mouse") setOver(true); }}
        onPointerLeave={() => { setOver(false); from.current = null; }}
        onPointerDown={(e) => { from.current = e.clientX; }}
        onPointerUp={drop}
        onPointerCancel={() => { from.current = null; }}
      >
        {SCREENS.map(([f, c], i) => {
          const d = away(i, at), a = Math.abs(d);
          return (
            <li key={f} data-i={i} aria-hidden={d !== 0 || undefined} style={{ ["--d" as string]: d, ["--a" as string]: a, zIndex: N - a, opacity: a > 2 ? 0 : 1, pointerEvents: a > 2 ? "none" : undefined }}>
              <Image src={`/smartagri/${f}.webp`} alt={`SmartAgri app screen: ${c}`} width={360} height={800} sizes="220px" draggable={false} />
            </li>
          );
        })}
      </ul>
      <div className="phones__bar">
        <p aria-live={held ? "polite" : "off"}>{SCREENS[at][1]}</p>
        <div>
          <button type="button" className="pick" onClick={() => turn(-1)}>Previous</button>
          <button type="button" className="pick" onClick={() => setHeld(!held)}>{held ? "Play" : "Pause"}</button>
          <button type="button" className="pick" onClick={() => turn(1)}>Next</button>
        </div>
      </div>
    </div>
  );
}
