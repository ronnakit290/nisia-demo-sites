/** Two glass speech bubbles around a wire globe; document sheets orbit and scrolling passes them across. */
import * as THREE from "three";
import type { Kit, Diorama } from "../kit";

const VIOLET = "#8b6be8", LILAC = "#cbbcf6", PINK = "#f08fb4", WHITE = "#fbfaff";

export default function build(k: Kit): Diorama {
  const { box, cyl, ball, mat, part, torus, slab, root } = k;
  const plinth = part(0.05);
  cyl(plinth, 1.55, 1.65, 0.16, "#e4defa", 0, -0.3, 0, 64);
  cyl(plinth, 1.3, 1.36, 0.1, WHITE, 0, -0.14, 0, 64);

  const globe = part(0.25, 0.25, 1.35, -0.55);
  const spin = new THREE.Group();
  globe.add(spin);
  ball(spin, 0.66, mat("#e9e3ff", { opacity: 0.32, rough: 0.05, metal: 0.2 }));
  const wire = mat("#9b86e0", { rough: 0.3 });
  for (let i = 0; i < 6; i++) torus(spin, 0.665, 0.009, wire).rotation.y = (i / 6) * Math.PI;
  for (const a of [-0.7, -0.33, 0, 0.33, 0.7]) {
    const r = torus(spin, 0.665 * Math.cos(a), 0.009, wire, 0, Math.sin(a) * 0.665, 0);
    r.rotation.x = Math.PI / 2;
  }

  const bubbleShape = (tail: number) => () => {
    const w = 0.62, h = 0.44, r = 0.14;
    const s = new THREE.Shape();
    s.moveTo(-w + r, -h);
    if (tail < 0) { s.lineTo(-0.4, -h); s.lineTo(-0.46, -h - 0.28); s.lineTo(-0.12, -h); }
    if (tail > 0) { s.lineTo(0.12, -h); s.lineTo(0.46, -h - 0.28); s.lineTo(0.4, -h); }
    s.lineTo(w - r, -h);
    s.quadraticCurveTo(w, -h, w, -h + r);
    s.lineTo(w, h - r);
    s.quadraticCurveTo(w, h, w - r, h);
    s.lineTo(-w + r, h);
    s.quadraticCurveTo(-w, h, -w, h - r);
    s.lineTo(-w, -h + r);
    s.quadraticCurveTo(-w, -h, -w + r, -h);
    return s;
  };
  const bubble = (at: number, side: number, color: string, x: number, y: number, z: number) => {
    const g = part(at, x, y, z);
    const inner = new THREE.Group();
    inner.rotation.y = Math.PI / 4;
    g.add(inner);
    slab(inner, `bub${side}`, bubbleShape(side), 0.12, mat(color, { opacity: 0.68, rough: 0.08, metal: 0.15 }), 0, 0, 0, 0.045);
    for (let i = 0; i < 3; i++) ball(inner, 0.07, mat(WHITE, { rough: 0.3, glow: "#ffffff", glowI: 0.25 }), -0.24 + i * 0.24, 0, 0.14);
    return inner;
  };
  const left = bubble(0.45, -1, VIOLET, -0.8, 1.2, 0.35);
  const right = bubble(0.65, 1, "#a78bfa", 0.75, 0.6, 0.55);

  const ring = part(0.85, 0, 0.9, 0);
  const tilt = new THREE.Group();
  tilt.rotation.set(0.16, 0, 0.12);
  ring.add(tilt);
  torus(tilt, 1.55, 0.02, mat(PINK, { rough: 0.25 })).rotation.x = Math.PI / 2;

  const sheets = [0, 1, 2, 3].map((i) => {
    const g = part(0.9 + i * 0.1);
    const s = new THREE.Group();
    g.add(s);
    g.scale.setScalar(1);
    s.scale.setScalar(1.25);
    box(s, 0.34, 0.44, 0.025, mat(WHITE, { rough: 0.5 }), 0, -0.22, 0, 0.012);
    box(s, 0.12, 0.05, 0.03, i % 2 ? PINK : VIOLET, -0.06, 0.1, 0, 0.008);
    for (let j = 0; j < 4; j++) box(s, j === 3 ? 0.15 : 0.24, 0.022, 0.03, LILAC, j === 3 ? -0.045 : 0, 0.02 - j * 0.065, 0, 0.005);
    return s;
  });

  const beads = [[-1.3, 1.9, -0.3, 0.13], [1.35, 1.75, 0.2, 0.09], [-1.45, 0.4, 0.55, 0.1], [1.5, 0.2, -0.2, 0.15], [0.1, 2.3, 0.3, 0.07], [-0.3, 0.2, 1.4, 0.08]].map(([x, y, z, r], i) => {
    const g = part(1 + i * 0.07);
    return { o: ball(g, r, mat(i % 2 ? PINK : LILAC, { opacity: 0.8, rough: 0.05, metal: 0.25 }), x, y, z), y };
  });

  return {
    root,
    update({ t, scroll }) {
      spin.rotation.y = t * 0.35;
      spin.rotation.z = 0.2;
      left.position.y = Math.sin(t * 1.1) * 0.06;
      right.position.y = Math.sin(t * 1.1 + Math.PI) * 0.06;
      const pass = THREE.MathUtils.smoothstep(scroll, 0.05, 0.9);
      sheets.forEach((s, i) => {
        const a = t * 0.32 + (i / 4) * Math.PI * 2;
        const orbit = new THREE.Vector3(Math.cos(a) * 1.55, 0.9 - Math.cos(a) * 0.19 + Math.sin(a) * 0.25, Math.sin(a) * 1.55);
        const u = THREE.MathUtils.clamp(pass * 1.6 - i * 0.18, 0, 1);
        const from = new THREE.Vector3(-0.8 - i * 0.02, 1.2, 0.7), to = new THREE.Vector3(0.75 + i * 0.02, 0.6, 0.9);
        const hand = from.lerp(to, u);
        hand.y += Math.sin(u * Math.PI) * 0.9;
        s.position.copy(orbit).lerp(hand, THREE.MathUtils.smoothstep(pass, 0, 0.25));
        s.rotation.set(Math.sin(a) * 0.15, Math.PI / 4 + Math.sin(a) * 0.5 * (1 - pass), Math.sin(u * Math.PI * 2) * 0.25);
      });
      beads.forEach((b, i) => { b.o.position.y = b.y + Math.sin(t * 0.8 + i) * 0.08; });
    },
  };
}
