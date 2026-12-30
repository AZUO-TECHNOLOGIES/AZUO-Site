/** Every shape is the same number of dots, so any one can become any other. Coordinates run about -1 to 1. */
type P = [number, number, number];
export const SHAPES = ["question", "tangle", "voice", "block", "field", "twin", "dot", "phone", "air"] as const;

const TAU = Math.PI * 2;
/** Small seeded generator: the same dots on every visit. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A random point on the surface of a box. */
function onBox(r: () => number, cx: number, cy: number, cz: number, w: number, h: number, d: number): P {
  const a = w * h, b = w * d, c = h * d, k = r() * (a + b + c), s = r() < 0.5 ? -0.5 : 0.5, u = r() - 0.5, v = r() - 0.5;
  if (k < a) return [cx + u * w, cy + v * h, cz + s * d];
  if (k < a + b) return [cx + u * w, cy + s * h, cz + v * d];
  return [cx + s * w, cy + u * h, cz + v * d];
}

/** The question mark: a tube bent round the hook, and a ball for its dot. */
function question(r: () => number): P {
  if (r() < 0.13) {
    const z = r() * 2 - 1, a = r() * TAU, q = Math.sqrt(1 - z * z) * 0.17;
    return [q * Math.cos(a), -0.9 + q * Math.sin(a), z * 0.17];
  }
  const R = 0.45, cy = 0.5, arc = R * TAU * 0.68, bend = 0.3, len = arc + bend + 0.2, at = r() * len;
  let x: number, y: number, tx: number, ty: number;
  const from = Math.PI * 1.02, end = from - TAU * 0.68;
  if (at < arc) {
    const t = from - (at / arc) * TAU * 0.68;
    x = R * Math.cos(t); y = cy + R * Math.sin(t); tx = Math.sin(t); ty = -Math.cos(t);
  } else {
    // from the end of the arc, ease into the stem
    const k = Math.min(1, (at - arc) / bend), x0 = R * Math.cos(end), y0 = cy + R * Math.sin(end);
    const e = 1 - (1 - k) * (1 - k);
    x = x0 * (1 - e); y = y0 + (-0.2 - y0) * k; tx = -x0 * 2 * (1 - k); ty = -0.2 - y0;
    if (at > arc + bend) { x = 0; y = -0.2 - (at - arc - bend); tx = 0; ty = -1; }
    const n = Math.hypot(tx, ty) || 1; tx /= n; ty /= n;
  }
  const a = r() * TAU, q = 0.135;
  return [x - ty * q * Math.cos(a), y + tx * q * Math.cos(a), q * Math.sin(a)];
}

/** A problem nobody has untangled yet. */
function tangle(r: () => number): P {
  const t = r() * TAU, a = r() * TAU, q = 0.07;
  const f = (u: number): P => {
    const k = 0.62 + 0.26 * Math.cos(5 * u);
    return [k * Math.cos(3 * u) * 1.05, k * Math.sin(3 * u), 0.5 * Math.sin(5 * u) + 0.16 * Math.sin(7 * u)];
  };
  const p = f(t);
  return [p[0] + q * Math.cos(a) * Math.sin(t * 9), p[1] + q * Math.sin(a), p[2] + q * Math.cos(a)];
}

const BARS = [0.16, 0.3, 0.22, 0.52, 0.8, 0.44, 1, 0.66, 0.9, 0.38, 0.72, 0.3, 0.5, 0.2, 0.34, 0.14];
/** A spoken sentence, as bars. Tall bars get more dots so all look equally dense. */
function voice(r: () => number): P {
  const total = BARS.reduce((s, h) => s + h, 0);
  let k = r() * total, i = 0;
  while (k > BARS[i]) { k -= BARS[i]; i++; }
  const a = r() * TAU, h = BARS[i] * 0.95;
  return [(i - 7.5) * 0.15 + 0.045 * Math.cos(a), (r() * 2 - 1) * h, 0.045 * Math.sin(a)];
}

/** Ten slabs, one block. Only the faces turned to the viewer have dots, so it reads as solid. */
function block(r: () => number): P {
  const S = 1.16, k = r(), u = (r() - 0.5) * S, i = Math.floor(r() * 10);
  if (k < 0.34) return [u, 4.5 * 0.142 + 0.052, (r() - 0.5) * S];
  const y = (i - 4.5) * 0.142 + (r() - 0.5) * 0.104;
  return k < 0.67 ? [u, y, S / 2] : [-S / 2, y, u];
}

/** Furrows, with a satellite looking down. */
function field(r: () => number): P {
  const k = r();
  if (k < 0.05) return onBox(r, 0.1, 0.95, 0, 0.16, 0.16, 0.16);
  if (k < 0.12) return onBox(r, r() < 0.5 ? -0.2 : 0.4, 0.95, 0, 0.32, 0.015, 0.16);
  if (k < 0.2) {
    const h = r(), a = r() * TAU;
    return [0.1 + Math.cos(a) * 0.42 * h, 0.85 - 1.15 * h, Math.sin(a) * 0.42 * h];
  }
  const x = (Math.floor(r() * 17) - 8) * 0.128 + (r() - 0.5) * 0.045, z = (r() * 2 - 1) * 0.85;
  return [x, -0.42 + 0.13 * Math.sin(x * 2.2 + 0.6) * Math.cos(z * 1.8) + r() * 0.045, z];
}

const TEETH = 10;
/** The gear's outline at angle a: tooth, flank, gap. */
const rim = (a: number) => {
  const k = (((a * TEETH) / TAU) % 1 + 1) % 1;
  return 0.64 + 0.2 * Math.max(0, Math.min(1, (0.3 - Math.abs(k - 0.5)) / 0.06));
};
/** One gear, and its twin above it: top faces, crisp rims, and the sides that face the viewer. */
function twin(r: () => number): P {
  const y = r() < 0.5 ? 0.46 : -0.46, h = 0.11, k = r();
  let a = r() * TAU;
  if (k < 0.3) return [Math.cos(a) * rim(a), y + h, Math.sin(a) * rim(a)];
  if (k < 0.37) return [Math.cos(a) * 0.24, y + h, Math.sin(a) * 0.24];
  if (k < 0.72) {
    a = r() * Math.PI;
    return [Math.cos(a) * rim(a), y + (r() * 2 - 1) * h, Math.sin(a) * rim(a)];
  }
  const o = rim(a), q = Math.sqrt(0.058 + r() * (o * o - 0.058));
  return [Math.cos(a) * q, y + h, Math.sin(a) * q];
}

/** The full stop. */
function dot(r: () => number): P {
  const z = r() * 2 - 1, a = r() * TAU, q = Math.sqrt(1 - z * z);
  return [q * Math.cos(a) * 0.78, q * Math.sin(a) * 0.78, z * 0.78];
}

/** What is on the phone's screen: x, y, width, height of each panel. */
const PANELS = [[-0.13, 0.7, 0.36, 0.07], [0, 0.37, 0.62, 0.42], [0, 0.03, 0.62, 0.11], [0, -0.17, 0.62, 0.11], [0, -0.37, 0.62, 0.11], [0, -0.66, 0.34, 0.15]];
/** A phone with an app open. */
function phone(r: () => number): P {
  const W = 0.4, H = 0.88, c = 0.13;
  if (r() < 0.42) {
    // round the case: two long sides, two short ones and four corners
    const a = r() * TAU, long = H - c, wide = W - c, k = r() * (long + wide + c * 1.57), s = r() < 0.5 ? -1 : 1, t = r() < 0.5 ? -1 : 1, z = (r() - 0.5) * 0.12;
    if (k < long) return [s * W, t * k, z];
    if (k < long + wide) return [s * (k - long), t * H, z];
    return [Math.sign(Math.cos(a)) * wide + Math.cos(a) * c, Math.sign(Math.sin(a)) * long + Math.sin(a) * c, z];
  }
  const total = PANELS.reduce((s, p) => s + p[2] * p[3], 0);
  let k = r() * total, i = 0;
  while (i < PANELS.length - 1 && k > PANELS[i][2] * PANELS[i][3]) { k -= PANELS[i][2] * PANELS[i][3]; i++; }
  const [x, y, w, h] = PANELS[i];
  return [x + (r() - 0.5) * w, y + (r() - 0.5) * h, 0.06];
}

/** Moving air: streams that slide over one another. */
function air(r: () => number): P {
  const i = Math.floor(r() * 11), x = r() * 2 - 1, a = r() * TAU, q = 0.022 * (1 - 0.6 * x * x);
  const y = (i - 5) * 0.14 + 0.17 * Math.sin(x * 3.1 + i * 0.42) * (1 - 0.3 * x), z = 0.42 * Math.cos(x * 2.3 + i * 0.55);
  return [x * 1.02, y + q * Math.cos(a), z + q * Math.sin(a)];
}

const MAKE = { question, tangle, voice, block, field, twin, dot, phone, air };
const made = new Map<string, Float32Array>();

/** The dots of one shape, worked out the first time it is needed. */
export function build(i: number, count: number): Float32Array {
  const key = `${i} ${count}`, done = made.get(key);
  if (done) return done;
  const r = seeded(i + 11), out = new Float32Array(count * 3);
  for (let n = 0; n < count; n++) out.set(MAKE[SHAPES[i]](r), n * 3);
  made.set(key, out);
  return out;
}
/** Forward tilt of each shape, in radians. */
export const TILT = [0, 0.3, 0, 0.5, 0.42, 0.62, 0, 0.12, 0.2];
/** The angle each shape swings around. */
export const TURN = [0, 0, 0, 0.75, 0.1, 0, 0, -0.45, 0.2];
