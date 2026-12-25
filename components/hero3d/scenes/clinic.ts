/** Glass dome garden with floating water drops; scrolling brings the camera closer and lifts the dome. */
import * as THREE from "three";
import type { Kit, Diorama } from "../kit";

const MINT = "#bfead9", MINT_D = "#6fcdaa", WHITE = "#f7fbfa", LEAF = "#4fae79";

export default function build(k: Kit): Diorama {
  const { box, cyl, ball, mat, part, base, torus, lathe, slab, geo, mesh } = k;
  base(4, 3.4, "#b9ded1", "#eaf7f2");
  const glass = mat("#d6fbef", { opacity: 0.2, rough: 0.05, metal: 0.1, side: THREE.DoubleSide, own: true });

  const stand = part(0.1);
  cyl(stand, 0.92, 0.98, 0.16, WHITE, 0, 0, 0, 48);
  cyl(stand, 0.84, 0.86, 0.14, MINT, 0, 0.16, 0, 48);
  cyl(stand, 0.76, 0.76, 0.03, "#8a6a4d", 0, 0.3, 0, 40);
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4, r = 0.66 * Math.sqrt((i + 0.5) / 26);
    ball(stand, 0.1, i % 3 ? "#79bf6d" : "#5ba95c", Math.cos(a) * r, 0.32, Math.sin(a) * r).scale.y = 0.55;
  }

  const leafGeo = () => geo("leaf", () => new THREE.SphereGeometry(0.1, 14, 8).scale(1.5, 0.14, 0.6).translate(0.13, 0, 0));
  const stems: THREE.Group[] = [];
  const garden = part(0.35, 0, 0.3, 0);
  [[0, 0, 1.25], [-0.34, 0.14, 0.9], [0.36, -0.08, 0.98], [0.1, 0.38, 0.62], [-0.18, -0.34, 1.02]].forEach(([x, z, h], n) => {
    const stem = new THREE.Group();
    stem.position.set(x, 0, z);
    garden.add(stem);
    cyl(stem, 0.012, 0.022, h, "#3f8f62", 0, 0, 0, 8);
    for (let i = 0; i < 9; i++) {
      const leaf = mesh(stem, leafGeo(), i % 2 ? LEAF : "#7cc98e", 0, h * (0.25 + i * 0.085), 0);
      leaf.rotation.set(0, i * 2.2 + n, 0.45);
      leaf.scale.setScalar(1.1 - i * 0.07);
    }
    ball(stem, 0.035, mat("#fff0b8", { glow: "#ffd34d", glowI: 0.6 }), 0, h + 0.03, 0);
    stems.push(stem);
  });

  const dome = part(0.75, 0, 0.3, 0);
  const lid = new THREE.Group();
  dome.add(lid);
  mesh(lid, geo("wall", () => new THREE.CylinderGeometry(0.8, 0.8, 0.95, 48, 1, true)), glass, 0, 0.475, 0);
  mesh(lid, geo("cap", () => new THREE.SphereGeometry(0.8, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2)), glass, 0, 0.95, 0);
  torus(lid, 0.8, 0.028, mat(WHITE, { rough: 0.3 }), 0, 0.02, 0).rotation.x = Math.PI / 2;
  torus(lid, 0.8, 0.012, mat("#e9fff8", { opacity: 0.8 }), 0, 0.95, 0).rotation.x = Math.PI / 2;
  torus(lid, 0.62, 0.014, mat("#ffffff", { opacity: 0.75 }), 0, 0.95, 0, 1.1).rotation.set(0, 0.2, 0.45);
  ball(lid, 0.07, mat(MINT_D, { rough: 0.25 }), 0, 1.78, 0);

  const steps = part(0.5, -1.35, 0, 0.35);
  for (let i = 0; i < 4; i++) box(steps, 0.26, 0.11 * (i + 1), 0.62, i % 2 ? WHITE : MINT, i * 0.23 - 0.3, 0, 0, 0.03);
  const arch = part(0.6, -0.55, 0, -1.2);
  for (const x of [-0.55, 0.55]) cyl(arch, 0.07, 0.08, 0.95, WHITE, x, 0, 0, 20);
  torus(arch, 0.55, 0.075, WHITE, 0, 0.95, 0, Math.PI);

  const cross = part(0.9, 1.2, 0, -0.65);
  const shape = () => {
    const a = 0.13, b = 0.4;
    const s = new THREE.Shape();
    [[-a, -b], [a, -b], [a, -a], [b, -a], [b, a], [a, a], [a, b], [-a, b], [-a, a], [-b, a], [-b, -a], [-a, -a]].forEach(([x, y], i) => s[i ? "lineTo" : "moveTo"](x, y));
    return s;
  };
  const plus = slab(cross, "plus", shape, 0.17, mat(MINT_D, { rough: 0.2, opacity: 0.9 }), 0, 1.25, 0, 0.05);
  cyl(cross, 0.22, 0.26, 0.16, WHITE, 0, 0, 0, 32);

  const drop: [number, number][] = [[0, 0], [0.09, 0.015], [0.13, 0.08], [0.11, 0.17], [0.05, 0.25], [0, 0.34]];
  const water = mat("#8fe6cf", { opacity: 0.75, rough: 0.05, metal: 0.15 });
  const bubble = mat("#c9f4ff", { opacity: 0.4, rough: 0.05, metal: 0.2 });
  const floaters: { o: THREE.Object3D; y: number }[] = [];
  const float = (at: number, x: number, y: number, z: number, s: number, isDrop: boolean) => {
    const g = part(at);
    const o = isDrop ? lathe(g, "drop", drop, water, x, y, z) : ball(g, 0.16, bubble, x, y, z);
    o.scale.setScalar(s);
    floaters.push({ o, y });
  };
  float(1.0, 1.35, 0.35, 0.8, 1.5, true);
  float(1.1, 1.45, 1.05, 0.15, 0.9, true);
  float(1.2, -1.25, 0.95, 0.9, 0.8, true);
  float(1.05, -1.4, 1.4, -0.2, 1.3, false);
  float(1.15, 0.85, 0.3, 1.25, 1.1, false);
  float(1.25, -0.5, 1.85, 0.3, 0.6, false);
  float(1.3, 1.0, 1.9, 0.2, 0.55, false);

  const ribbon = part(0.95);
  const curve = new THREE.CatmullRomCurve3(Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return new THREE.Vector3(Math.cos(a) * 1.22, 0.75 + Math.sin(a * 2) * 0.22, Math.sin(a) * 1.22);
  }), true);
  const band = mesh(ribbon, geo("ribbon", () => new THREE.TubeGeometry(curve, 160, 0.022, 8, true)), mat("#d9c9f5", { rough: 0.3, opacity: 0.85 }));

  return {
    root: k.root,
    update({ t, scroll }) {
      const near = THREE.MathUtils.smoothstep(scroll, 0.05, 0.9);
      lid.position.y = near * 0.32;
      stems.forEach((s, i) => { s.rotation.z = Math.sin(t * 0.9 + i) * 0.055; s.rotation.x = Math.cos(t * 0.7 + i * 2) * 0.04; });
      floaters.forEach((f, i) => { f.o.position.y = f.y + Math.sin(t * 0.9 + i * 1.4) * 0.09; });
      plus.rotation.y = Math.PI / 4 + Math.sin(t * 0.6) * 0.3;
      band.rotation.y = t * 0.16;
      water.opacity = 0.7 + Math.sin(t * 2) * 0.1;
      return { zoom: 1 + near * 0.05 };
    },
  };
}
