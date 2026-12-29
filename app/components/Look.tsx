"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const W = 1200, H = 750;
/** x and y are pixels on the 1200 x 750 screenshot. */
type Point = { x: number; y: number; zoom: number; title: string; text: string };

/** A real screen to look round: each number moves in on one part and says what it is. */
export function Look({ src, alt, name, points, note = "This is the real screen." }: { src: string; alt: string; name: string; points: Point[]; note?: string }) {
  const [at, setAt] = useState<number | null>(null);
  const next = useRef<HTMLButtonElement>(null);
  const p = at === null ? null : points[at];
  const vars = (x: number, y: number) => ({ ["--x" as string]: x / W, ["--y" as string]: y / H });
  return (
    <div className={p ? "look look--near" : "look"} role="group" aria-label={`Look round ${name}`}>
      <div className="look__frame">
        <div className="look__pan" style={{ ...vars(p?.x ?? 0, p?.y ?? 0), ["--z" as string]: p?.zoom ?? 1 }}>
          <Image src={src} alt={alt} width={W} height={H} sizes="1200px" />
        </div>
        {points.map((q, i) => (
          // The numbers hide once it moves in, so the keyboard carries on from Next.
          <button key={q.title} type="button" className="look__pin" style={vars(q.x, q.y)} aria-label={`${i + 1}: ${q.title}`} onClick={() => { setAt(i); next.current?.focus({ preventScroll: true }); }}>{i + 1}</button>
        ))}
      </div>
      <div className="look__bar">
        <p aria-live="polite">{p ? <><b>{p.title}</b>{p.text}</> : <><b>Look closer</b>{note} Pick a number.</>}</p>
        <div>
          <button type="button" className="pick" disabled={!p} onClick={() => setAt(null)}>Whole screen</button>
          <button type="button" className="pick" ref={next} onClick={() => setAt(at === null ? 0 : (at + 1) % points.length)}>Next</button>
        </div>
      </div>
    </div>
  );
}
