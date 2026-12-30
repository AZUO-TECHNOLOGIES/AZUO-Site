"use client";

import { useEffect, useRef, useState } from "react";
import { build, SHAPES, TILT, TURN } from "./shapes";
import { useStill } from "./hooks";

const VERT = `
attribute vec3 a; attribute vec3 b; attribute vec4 seed;
uniform float mixv, time, dpr, scale; uniform vec2 tilt, view, place; uniform float turn;
varying float accent;
void main() {
  float t = clamp((mixv - seed.x * 0.4) / 0.6, 0.0, 1.0);
  t = t * t * (3.0 - 2.0 * t);
  vec3 p = mix(a, b, t);
  float loose = sin(t * 3.14159);
  p += (seed.yzw - 0.5) * loose * 1.5;
  p += 0.008 * sin(time * 1.4 + seed.yzw * 40.0);
  float c = cos(turn), s = sin(turn);
  p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
  float k = mix(tilt.x, tilt.y, smoothstep(0.0, 1.0, mixv));
  c = cos(k); s = sin(k);
  p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
  float d = 4.2 / (4.2 - p.z);
  vec2 q = p.xy * d * scale;
  gl_Position = vec4(place.x + q.x * view.y / view.x, place.y + q.y, 0.0, 1.0);
  gl_PointSize = (1.7 + 2.5 * smoothstep(-0.9, 0.9, p.z)) * dpr * (0.75 + 0.55 * scale);
  accent = step(0.86, seed.w);
}`;
// Each dot takes its colour from the section it is over, so a shape crossing two sections stays clear on both.
const FRAG = `
precision mediump float;
uniform vec3 up, upA, low, lowA; uniform float edge; varying float accent;
void main() {
  float r = length(gl_PointCoord - 0.5);
  if (r > 0.5) discard;
  vec3 c = gl_FragCoord.y > edge ? mix(up, upA, accent) : mix(low, lowA, accent);
  gl_FragColor = vec4(c, 1.0) * smoothstep(0.5, 0.4, r);
}`;

const rgb = (v: string) => {
  // The build shortens #ffffff to #fff, so both lengths arrive here.
  const h = v.trim().slice(1), n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] as const;
};

/** Seconds one shape takes to become another when it stands alone. */
const MORPH = 1.1;

/**
 * One cloud of dots. Behind the story, scrolling turns each chapter's shape into the next.
 * `alone`, it follows its own `data-shape` as that changes, and can be dragged round.
 */
export function Dots({ held, alone = false }: { held: boolean; alone?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useStill();
  const stop = useRef(false);
  const [near, setNear] = useState(false);
  useEffect(() => { stop.current = held || still; }, [held, still]);

  // Drawing starts when the figure is about to come on screen, so a page opens without waiting for the ones below.
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    const canvas = ref.current, story = canvas?.closest(".story");
    const gl = canvas?.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
    if (!canvas || !story || !gl) return;
    const chapters = [...story.querySelectorAll<HTMLElement>("[data-shape]")];
    const small = window.matchMedia("(max-width: 64rem)");

    const shader = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src); gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const count = small.matches ? 5200 : 9500;
    const store = (data: Float32Array) => {
      const buf = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      return buf;
    };
    const shapes: WebGLBuffer[] = [];
    const shapeBuf = (i: number) => (shapes[i] ??= store(build(i, count)));
    const seeds = store(Float32Array.from({ length: count * 4 }, (_, i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); }));
    const feed = (name: string, buf: WebGLBuffer, size: number) => {
      const at = gl.getAttribLocation(prog, name);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, size, gl.FLOAT, false, 0, 0);
    };
    feed("seed", seeds, 4);
    const u = (name: string) => gl.getUniformLocation(prog, name);
    const U = { mix: u("mixv"), time: u("time"), dpr: u("dpr"), scale: u("scale"), tilt: u("tilt"), view: u("view"), place: u("place"), turn: u("turn"), up: u("up"), upA: u("upA"), low: u("low"), lowA: u("lowA"), edge: u("edge") };
    const ink = (c: Element) => { const s = getComputedStyle(c); return [rgb(s.getPropertyValue("--dot")), rgb(s.getPropertyValue("--dot-2"))]; };
    const inks: (readonly number[])[][] = chapters.map(ink);
    const shapeOf = (c: HTMLElement) => SHAPES.indexOf(c.dataset.shape as never);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    let frame = 0, time = 0, last = 0, seen = true, aim = 0, lean = 0;
    // Standing alone: the shape it was, the one it is becoming, and how far along.
    let was = shapeOf(chapters[0]), next = was, gone = 1, goal = inks[0];
    // Dragging: the angle so far, and the speed it keeps after letting go.
    let spin = 0, speed = 0, grip: number | null = null;
    const draw = (now: number) => {
      frame = 0;
      const step = Math.min(0.05, (now - last) / 1000); last = now;
      if (!stop.current) { time += step; lean += (aim - lean) * 0.06; }
      if (grip === null) { spin += speed; speed = stop.current || Math.abs(speed) < 0.0005 ? 0 : speed * 0.94; }
      const W = canvas.clientWidth, H = canvas.clientHeight, dpr = Math.min(1.75, window.devicePixelRatio || 1);
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);

      // Where the middle of the screen sits between the middles of two chapters.
      const top = canvas.getBoundingClientRect().top;
      const boxes = chapters.map((c) => c.getBoundingClientRect());
      const mid = top + H / 2;
      let i = 0;
      while (i < boxes.length - 1 && (boxes[i + 1].top + boxes[i + 1].bottom) / 2 <= mid) i++;
      const j = Math.min(i + 1, boxes.length - 1), ci = (boxes[i].top + boxes[i].bottom) / 2, cj = (boxes[j].top + boxes[j].bottom) / 2;
      const raw = j === i ? 0 : Math.max(0, Math.min(1, (mid - ci) / (cj - ci)));
      let m = Math.max(0, Math.min(1, (raw - 0.2) / 0.6)), a = shapeOf(chapters[i]), b = shapeOf(chapters[j]);
      if (alone) {
        const want = a;
        // Asked for something else half way: finish quickly, then go there.
        gone = stop.current ? 1 : Math.min(1, gone + (step / MORPH) * (want === next ? 1 : 3));
        if (stop.current) next = want;
        if (gone === 1) { was = next; if (want !== was) { next = want; gone = 0; } }
        a = was; b = next; m = gone === 1 ? 0 : gone;
        const pull = stop.current ? 1 : 0.14;
        inks[0] = inks[0].map((c, n) => c.map((v, q) => v + (goal[n][q] - v) * pull));
      }
      feed("a", shapeBuf(a), 3); feed("b", shapeBuf(b), 3);
      gl.uniform1f(U.mix, m); gl.uniform1f(U.time, time); gl.uniform1f(U.dpr, dpr);
      gl.uniform2f(U.tilt, TILT[a], TILT[b]); gl.uniform2f(U.view, W, H);
      const tall = small.matches;
      gl.uniform1f(U.scale, alone ? Math.min(0.74, (0.9 * W) / H / 1.35) : tall ? Math.min(0.33, (0.8 * W) / H / 1.25) : Math.min(0.72, (0.46 * W) / H / 1.2));
      gl.uniform2f(U.place, alone || tall ? 0 : 0.43, alone ? 0 : tall ? 0.52 : 0.02);
      gl.uniform1f(U.turn, 0.42 * Math.sin(time * 0.45) + lean + spin + TURN[a] + (TURN[b] - TURN[a]) * m);
      // The boundary between the two sections on screen.
      let k = boxes.findIndex((x) => x.bottom > top + 1); if (k < 0) k = boxes.length - 1;
      const n = Math.min(k + 1, boxes.length - 1);
      gl.uniform1f(U.edge, (H - (boxes[k].bottom - top)) * dpr);
      gl.uniform3fv(U.up, inks[k][0]); gl.uniform3fv(U.upA, inks[k][1]); gl.uniform3fv(U.low, inks[n][0]); gl.uniform3fv(U.lowA, inks[n][1]);
      gl.drawArrays(gl.POINTS, 0, count);
      canvas.dataset.at = `${SHAPES[a]} ${m.toFixed(2)} ${SHAPES[b]}`;
      if (alone) canvas.dataset.spin = spin.toFixed(2);
      if (seen && !stop.current) ask();
    };
    const ask = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) ask(); });
    io.observe(story);
    const point = (e: PointerEvent) => { if (grip === null) aim = (e.clientX / window.innerWidth - 0.5) * 0.7; };
    const wake = () => { if (seen) ask(); };
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    window.addEventListener("pointermove", point, { passive: true });
    canvas.addEventListener("wake", wake);
    const changed = new MutationObserver(() => { goal = ink(chapters[0]); wake(); });
    const grab = (e: PointerEvent) => { grip = e.clientX; speed = 0; canvas.setPointerCapture(e.pointerId); };
    const pull = (e: PointerEvent) => {
      if (grip === null) return;
      speed = ((e.clientX - grip) / canvas.clientWidth) * 4; spin += speed; grip = e.clientX;
      ask();
    };
    const drop = () => { grip = null; };
    if (alone) {
      changed.observe(chapters[0], { attributeFilter: ["data-shape"] });
      canvas.addEventListener("pointerdown", grab); canvas.addEventListener("pointermove", pull);
      canvas.addEventListener("pointerup", drop); canvas.addEventListener("pointercancel", drop);
    }
    ask();
    return () => {
      cancelAnimationFrame(frame); io.disconnect(); changed.disconnect();
      window.removeEventListener("scroll", wake); window.removeEventListener("resize", wake); window.removeEventListener("pointermove", point);
      canvas.removeEventListener("wake", wake);
      canvas.removeEventListener("pointerdown", grab); canvas.removeEventListener("pointermove", pull);
      canvas.removeEventListener("pointerup", drop); canvas.removeEventListener("pointercancel", drop);
    };
  }, [alone, near]);

  useEffect(() => { ref.current?.dispatchEvent(new Event("wake")); }, [held, still]);
  return <div className="dots" aria-hidden="true"><canvas ref={ref} /></div>;
}
