/* eslint-disable */
// @ts-nocheck
import HL from "./kernel.js";
/**
 * Parcels: a village of small, uneven fields under broken cloud, and a radar
 * satellite above both. The pointer steers the satellite; the beam goes through
 * the cloud, the fields beneath it rise, and the one parcel being read is bright.
 */
const {
  Cam, clamp, facing, fit, prism, proj, rings, seg, spring, stepS,
  disposer, mk, pointer, put, register, solid, unproj,
} = HL;

const W = 156, SKY = 104, PB = 6, HOME = [58, 98];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let reach = value, lit = null;
  const C = Cam(45, 0.5, 1.4);
  fit(C, [[-6, -6, -PB], [W + 6, W + 6, -PB], [W + 6, -6, -PB], [-6, W + 6, -PB], [24, 24, SKY + 14]], 200, 164);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg), fields = [];
  const [pr, pi] = rings(-6, -6, W + 6, W + 6, 10, 2.2);
  put(solid(g), prism(P, front, pr, pi, -PB, 0));

  // land divided the way families divide it: each block cut again, never evenly
  const cuts = [];
  (function cut(x0, y0, x1, y1, n) {
    const w = x1 - x0, d = y1 - y0, k = 0.36 + ((n * 7) % 11) / 38;
    if (Math.max(w, d) < 27 || (w * d < 720 && n % 3 === 0)) return void cuts.push([x0, y0, x1, y1, n]);
    if (w > d) { cut(x0, y0, x0 + w * k, y1, n * 2 + 1); cut(x0 + w * k, y0, x1, y1, n * 2 + 2); }
    else { cut(x0, y0, x1, y0 + d * k, n * 2 + 1); cut(x0, y0 + d * k, x1, y1, n * 2 + 2); }
  })(0, 0, W, W, 1);
  // back to front: a field waits until every field behind it is drawn
  const behind = (a, b) => (a[2] <= b[0] + 0.01 && a[1] < b[3] - 0.01) || (a[3] <= b[1] + 0.01 && a[0] < b[2] - 0.01);
  while (cuts.length) {
    const i = Math.max(0, cuts.findIndex((c) => !cuts.some((o) => o !== c && behind(o, c))));
    const [a, b, c, d, n] = cuts.splice(i, 1)[0], [x0, y0, x1, y1] = [a + 0.9, b + 0.9, c - 0.9, d - 0.9];
    const [ring, inner] = rings(x0, y0, x1, y1, 2, 1), el = solid(g), rest = 2 + ((n * 5) % 7) * 0.8;
    fields.push({ x0, y0, x1, y1, ring, inner, el, rest, rows: mk("path", { class: "nf" }, el.g), sp: spring(rest, { eps: 0.04 }), drawn: NaN });
  }

  function draw(f) {
    const h = Math.max(1, f.sp.x);
    if (h === f.drawn) return;
    f.drawn = h;
    put(f.el, prism(P, front, f.ring, f.inner, 0, h));
    // furrows run along the longer side
    const long = f.x1 - f.x0 > f.y1 - f.y0, across = long ? f.y1 - f.y0 : f.x1 - f.x0, rows = Math.max(1, Math.round(across / 6) - 1);
    let d = "";
    for (let i = 1; i <= rows; i++) {
      const k = i / (rows + 1), u = f.x0 + across * k, v = f.y0 + across * k;
      d += long ? seg(P(f.x0 + 2.5, v, h), P(f.x1 - 2.5, v, h)) : seg(P(u, f.y0 + 2.5, h), P(u, f.y1 - 2.5, h));
    }
    f.rows.setAttribute("d", d);
  }

  // broken cloud, between the land and the sky
  const cloud = (x, y, s) => {
    const [a, b] = P(x, y, 54), n = (...v) => v.map((q) => (q * s).toFixed(1)).join(" ");
    const at = `M${(a - 27 * s).toFixed(1)} ${(b + 9 * s).toFixed(1)}`;
    mk("path", { class: "sil", d: `${at}a${n(9, 9)} 0 0 1 ${n(1, -17.5)}a${n(13, 13)} 0 0 1 ${n(22, -9)}a${n(11, 11)} 0 0 1 ${n(18, 6)}a${n(10.3, 10.3)} 0 0 1 ${n(13, 20.5)}z` }, g);
    mk("path", { class: "nf", d: `M${(a - 9 * s).toFixed(1)} ${(b - 6 * s).toFixed(1)}a${n(9, 9)} 0 0 1 ${n(10, -7)}` }, g);
  };
  cloud(112, 22, 0.9);
  cloud(HOME[0] + 2, HOME[1] - 2, 1.12);

  // the satellite: a body, its long radar panels, and the dashed edges of what it reads
  const sky = mk("g", {}, g), beam = mk("path", { class: "nf dash" }, sky);
  const parts = [[-33, -5.5, -8, 5.5, 1, 4, 5.4], [-6, -6, 6, 6, 2.4, 0, 11], [8, -5.5, 33, 5.5, 1, 4, 5.4]]
    .map(([x0, y0, x1, y1, r, z0, z1]) => ({ box: rings(x0, y0, x1, y1, r, 1), x0, x1, z0, z1, el: solid(sky) }));
  const cells = mk("path", { class: "nf" }, sky);
  const sx = spring(HOME[0], { k: 60, c: 15 }), sy = spring(HOME[1], { k: 60, c: 15 });

  function fly() {
    const x = sx.x, y = sy.x, move = (ring) => ring.map((q) => ({ ...q, u: q.u + x, v: q.v + y }));
    for (const p of parts) put(p.el, prism(P, front, move(p.box[0]), move(p.box[1]), SKY + p.z0, SKY + p.z1));
    cells.setAttribute("d", [parts[0], parts[2]].map((p) => [1 / 3, 2 / 3].map((k) => { const u = x + p.x0 + (p.x1 - p.x0) * k; return seg(P(u, y - 4.5, SKY + p.z1), P(u, y + 4.5, SKY + p.z1)); }).join("")).join(""));
    beam.setAttribute("d", [[-15, 15], [15, 15], [15, -15]].map(([a, b]) => seg(P(x + a / 4, y + b / 4, SKY), P(x + a, y + b, 0))).join(""));
  }
  const near = (f, x, y) => Math.hypot(Math.max(f.x0 - x, 0, x - f.x1), Math.max(f.y0 - y, 0, y - f.y1));

  const B = register(stage, (dt) => {
    const a = stepS(sx, dt), b = stepS(sy, dt);
    let moving = a || b;
    if (moving || !cells.hasAttribute("d")) fly();
    for (const f of fields) {
      const u = clamp(near(f, sx.x, sy.x) / reach, 0, 1);
      f.sp.t = f.rest + 11 * (1 - u * u) ** 2 + (f === lit ? 9 : 0);
      if (stepS(f.sp, dt)) moving = true;
      draw(f);
    }
    return moving;
  });
  bag.add(B.unregister);

  function steer(x, y, rest) {
    sx.t = clamp(x, 8, W - 8); sy.t = clamp(y, 8, W - 8);
    const under = lit = fields.reduce((m, f) => (near(f, sx.t, sy.t) < near(m, sx.t, sy.t) ? f : m));
    for (const f of fields) f.el.sil.classList.toggle("hi", f === under);
    read.textContent = rest ? "rest" : `parcel ${fields.indexOf(under) + 1}`;
    B.wake();
  }
  steer(HOME[0], HOME[1], true);

  bag.add(pointer(stage, {
    move: (p) => { const [x, y] = unproj(C, p[0], p[1], 0); steer(x, y); },
    leave: () => steer(HOME[0], HOME[1], true),
  }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { reach = v; B.wake(); }, destroy: bag.dispose };
}

export const REACH = 34;
export const TOUR = [[240, 150], [310, 200], [190, 250], null];
export { HL, mount };
