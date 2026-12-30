"use client";

import { Pause, Play } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSeen, useStill } from "./hooks";
import { PHOTOS } from "./photos";

const PLACES = [
  { name: "Farms", photo: PHOTOS.farm, title: "AZUO engineers software that doesn’t exist yet.", text: "We’re an engineering studio building AI systems for problems no template fits.", to: "/#services", label: "What we do" },
  { name: "City air", photo: PHOTOS.city, title: "Turning a city’s air readings into decisions.", text: "AREE maps air-quality breaches across Delhi-NCR to official action stages.", to: "/products/aree", label: "See AREE" },
  { name: "Factories", photo: PHOTOS.factory, title: "Helping factories see a failure coming.", text: "We’re building Digital Twin to follow a machine through its sensors and simulate what comes next.", to: "/products#digital-twin", label: "See Digital Twin" },
];
const OPENING = 1100;

/**
 * The first screen. The logo's dot is a round window onto the next place: drag it to look through,
 * tap it and it grows until that place is the whole screen. The ring round it fills, then it opens by itself.
 */
export function Lens() {
  const still = useStill();
  const [ref, seen] = useSeen<HTMLElement>(0.4);
  const [at, setAt] = useState(0);
  const [phase, setPhase] = useState<"rest" | "open" | "fresh">("rest");
  const [choice, setHeld] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const grip = useRef<{ x: number; y: number; left: number; top: number; moved: boolean } | null>(null);
  const held = choice ?? still;
  const next = (at + 1) % PLACES.length;
  const shown = phase === "open" ? next : at;

  useEffect(() => {
    if (phase === "rest") return;
    const t = setTimeout(() => {
      if (phase === "open") { setAt((a) => (a + 1) % PLACES.length); setPhase("fresh"); } else setPhase("rest");
    }, phase === "fresh" ? 60 : still ? 20 : OPENING);
    return () => clearTimeout(t);
  }, [phase, still]);

  // A new window size puts the dot back where the design has it.
  useEffect(() => {
    const el = ref.current;
    const home = () => { el?.style.removeProperty("--x"); el?.style.removeProperty("--y"); };
    window.addEventListener("resize", home);
    return () => window.removeEventListener("resize", home);
  }, [ref]);

  /** Keeps the dot off the words: right of them on wide screens, above them on narrow ones. */
  const place = (x: number, y: number, r: number) => {
    const el = ref.current;
    if (!el) return;
    const { width: W, height: H } = el.getBoundingClientRect(), wide = W > 768;
    const fit = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
    el.style.setProperty("--x", `${fit(x, wide ? W * 0.5 + r : r + 8, W - r - 8)}px`);
    el.style.setProperty("--y", `${fit(y, r + 8, wide ? H - r - 48 : Math.max(r + 8, H * 0.4 - r))}px`);
  };
  const centre = (dot: HTMLElement) => {
    const d = dot.getBoundingClientRect(), s = ref.current!.getBoundingClientRect();
    return { left: d.left - s.left + d.width / 2, top: d.top - s.top + d.height / 2, r: d.width / 2 };
  };
  const open = () => { if (phase === "rest") setPhase("open"); };
  const nudge = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const step = { ArrowLeft: [-40, 0], ArrowRight: [40, 0], ArrowUp: [0, -40], ArrowDown: [0, 40] }[e.key];
    if (!step) return;
    e.preventDefault();
    const c = centre(e.currentTarget);
    place(c.left + step[0], c.top + step[1], c.r);
  };

  return (
    <section ref={ref} className="lens" data-phase={phase} data-drag={busy || undefined} aria-label="What AZUO does">
      {PLACES.map((p, i) => (
        <div key={p.name} className="lens__place" data-role={i === at ? "base" : i === next ? "next" : undefined} aria-hidden={i !== at || undefined}>
          <picture>
            {/* Phones get the middle of the same photo; the first one loads ahead of the rest. */}
            <source media="(max-aspect-ratio: 3/5)" srcSet={p.photo.src.replace(".webp", "-phone.webp")} />
            <img src={p.photo.src} alt={p.photo.alt} width={1920} height={1280} decoding="async" fetchPriority={i ? "low" : "high"} />
          </picture>
        </div>
      ))}
      {PLACES.map((p, i) => {
        const Title = i === 0 ? "h1" : "h2";
        return (
          <div key={p.name} className="container lens__words" data-off={i !== shown || undefined} inert={i !== shown}>
            <Title>{p.title}</Title>
            <p className="lead">{p.text}</p>
            <div className="acts">
              <a href="#contact" className="btn btn--accent">Start a project</a>
              <Link href={p.to} className="btn btn--line">{p.label}</Link>
            </div>
          </div>
        );
      })}
      <button
        type="button" className="lens__dot" aria-label={`Open ${PLACES[next].name}. Arrow keys move this window.`}
        onKeyDown={nudge}
        onPointerDown={(e) => {
          const c = centre(e.currentTarget);
          grip.current = { x: e.clientX, y: e.clientY, left: c.left, top: c.top, moved: false };
          e.currentTarget.setPointerCapture(e.pointerId);
          setBusy(true);
        }}
        onPointerMove={(e) => {
          const g = grip.current;
          if (!g) return;
          const dx = e.clientX - g.x, dy = e.clientY - g.y;
          if (Math.hypot(dx, dy) > 6) g.moved = true;
          if (g.moved) place(g.left + dx, g.top + dy, e.currentTarget.offsetWidth / 2);
        }}
        onPointerUp={() => setBusy(false)}
        onPointerCancel={() => { grip.current = null; setBusy(false); }}
        onClick={() => { const dragged = grip.current?.moved; grip.current = null; if (!dragged) open(); }}
      >
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="48.5" />
          {!held && phase === "rest" && <circle key={at} className="lens__time" cx="50" cy="50" r="48.5" pathLength={1} style={{ animationPlayState: busy || !seen ? "paused" : "running" }} onAnimationEnd={open} />}
        </svg>
        <span className="lens__name"><b>{PLACES[next].name}</b>Drag to look, tap to open</span>
      </button>
      <button type="button" className="lens__hold" aria-label={held ? "Play the slides" : "Pause the slides"} onClick={() => setHeld(!held)}>
        {held ? <Play size={20} aria-hidden="true" /> : <Pause size={20} aria-hidden="true" />}
      </button>
    </section>
  );
}
