"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DotFigure } from "./DotFigure";
import { useSeen, useStill } from "./hooks";
import { hrefOf, ITEMS as items } from "./items";

const HOLD = 3400;

/** The products, tried on: choosing one turns the dots into it and the screen its colour. */
export function Explorer() {
  const still = useStill();
  const [ref, seen] = useSeen<HTMLElement>(0.4);
  const [at, setAt] = useState<number | null>(null);
  const [mine, setMine] = useState(false);
  const [choice, setHeld] = useState<boolean | null>(null);
  const tapped = useRef(false);
  const held = choice ?? still;
  const item = at === null ? null : items[at];

  // It shows itself round until the visitor takes over.
  useEffect(() => {
    if (!seen || held || mine) return;
    const t = setTimeout(() => setAt(at === null ? 0 : (at + 1) % items.length), HOLD);
    return () => clearTimeout(t);
  }, [at, seen, held, mine]);
  const pick = (i: number) => { setMine(true); setAt(i); };

  return (
    <section id="products" ref={ref} className={`index on--${item?.id ?? "start"}`}>
      <div className="container">
        <div className="index__grid">
          <div>
            <h1>What we&rsquo;re building</h1>
            <ul className="index__list">
              {items.map((p, i) => (
                <li key={p.id}>
                  <Link
                    href={hrefOf(p)}
                    aria-current={at === i || undefined}
                    onPointerEnter={(e) => { if (e.pointerType === "mouse") pick(i); }}
                    onPointerDown={(e) => { tapped.current = e.pointerType !== "mouse" && at !== i; }}
                    onFocus={() => pick(i)}
                    // With no hover on a phone, the first tap shows the product and the second goes to it.
                    onClick={(e) => { if (tapped.current) { e.preventDefault(); pick(i); } tapped.current = false; }}
                  ><span>{p.name}</span></Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="index__stage">
            <DotFigure shape={item?.shape ?? "question"} label={item ? `${item.name}, drawn in dots` : "A question mark made of dots"} held={held} />
            <div className="index__say">
              <p>{item?.tag ?? "Pick one and have a look round."}</p>
              <div className="acts">
                <button type="button" className="pick" onClick={() => { setHeld(!held); setMine(false); }}>{held ? "Play" : "Pause"}</button>
                <Link href={hrefOf(item ?? items[0])} className="btn">See {(item ?? items[0]).name}</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
