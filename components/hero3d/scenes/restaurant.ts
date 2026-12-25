/** Thai kitchen counter: clay pot, bamboo steamer, banana leaves and embers; scrolling looks down and brings plates in. */
import * as THREE from "three";
import type { Kit, Diorama } from "../kit";

const WOOD = "#d9b184", WOOD_D = "#b4875a", CREAM = "#f4e6cc", CLAY = "#c4663f", BAMBOO = "#d9ab62";

export default function build(k: Kit): Diorama {
  const { box, cyl, ball, mat, part, base, torus, lathe, geo, mesh, puffs, root } = k;
  base(3.8, 3, "#e6d2b4", "#f6ead4");

  const counter = part(0.15, -0.1, 0, -0.1);
  for (const x of [-1.12, 1.12]) for (const z of [-0.55, 0.55]) box(counter, 0.14, 0.82, 0.14, WOOD_D, x, 0, z, 0.02);
  box(counter, 2.16, 0.62, 0.96, CREAM, 0, 0.14, -0.04);
  for (let i = 0; i < 3; i++) {
    box(counter, 0.62, 0.48, 0.03, "#ead7b6", -0.7 + i * 0.7, 0.21, 0.45, 0.012);
    ball(counter, 0.028, "#8a6237", -0.7 + i * 0.7 + 0.2, 0.46, 0.485);
  }
  box(counter, 2.5, 0.12, 1.36, WOOD, 0, 0.82, 0, 0.03);
  const TOP = 0.94;

  const stove = part(0.35, -0.92, TOP, -0.25);
  box(stove, 0.74, 0.07, 0.66, "#4a4440", 0, 0, 0);
  const ember = mat("#ff8a3c", { glow: "#ff5a14", glowI: 1, own: true });
  for (let i = 0; i < 9; i++) ball(stove, 0.035, ember, Math.cos(i * 0.7) * 0.25, 0.085, Math.sin(i * 0.7) * 0.25);
  const clay = mat(CLAY, { rough: 0.55 });
  lathe(stove, "pot", [[0, 0], [0.2, 0], [0.33, 0.09], [0.36, 0.2], [0.3, 0.33], [0.24, 0.37], [0.27, 0.4], [0.2, 0.4]], clay, 0, 0.1, 0);
  for (const x of [-0.37, 0.37]) torus(stove, 0.07, 0.022, clay, x, 0.33, 0).rotation.x = Math.PI / 2;
  const lid = new THREE.Group();
  lid.position.y = 0.5;
  stove.add(lid);
  ball(lid, 0.26, clay, 0, 0, 0).scale.y = 0.32;
  cyl(lid, 0.055, 0.04, 0.08, WOOD_D, 0, 0.07, 0, 12);
  const steam = puffs(stove, 7, 0, 0.62, 0, 0.85, 0.11);

  const steamer = part(0.5, -0.12, TOP, -0.36);
  for (let i = 0; i < 3; i++) {
    cyl(steamer, 0.3, 0.3, 0.14, BAMBOO, 0, i * 0.15, 0, 32);
    torus(steamer, 0.3, 0.018, "#b98a45", 0, i * 0.15 + 0.135, 0).rotation.x = Math.PI / 2;
  }
  ball(steamer, 0.29, "#e4bd79", 0, 0.45, 0).scale.y = 0.28;
  for (let i = -2; i <= 2; i++) box(steamer, 0.02, 0.02, Math.sqrt(0.25 - (i * 0.1) ** 2), "#b98a45", i * 0.1, 0.52 - Math.abs(i) * 0.012, 0, 0.004);

  const leafGeo = () => geo("banana", () => new THREE.SphereGeometry(0.5, 24, 10).scale(0.34, 0.025, 0.82));
  const leaves = part(0.65, 0.05, TOP, 0.34);
  for (let i = 0; i < 3; i++) {
    const l = new THREE.Group();
    l.position.set(i * 0.1 - 0.1, i * 0.022 + 0.012, i * 0.02);
    l.rotation.y = 1.35 + i * 0.17;
    leaves.add(l);
    mesh(l, leafGeo(), i % 2 ? "#4f9a43" : "#3f8636");
    box(l, 0.012, 0.012, 0.76, "#a9cd6a", 0, 0.008, 0, 0.003);
  }

  const bowls = part(0.8, 0.55, TOP, -0.2);
  const bowl = (x: number, z: number, food: string[]) => {
    lathe(bowls, "bowl", [[0, 0], [0.1, 0], [0.19, 0.07], [0.22, 0.14], [0.19, 0.14], [0.14, 0.06], [0, 0.04]], mat("#f7f1e6", { rough: 0.3, side: THREE.DoubleSide }), x, 0, z);
    for (let i = 0; i < 12; i++) ball(bowls, 0.045, food[i % food.length], x + Math.cos(i * 2.4) * 0.11 * Math.sqrt(i / 12), 0.1 + (i % 3) * 0.012, z + Math.sin(i * 2.4) * 0.11 * Math.sqrt(i / 12));
  };
  bowl(0, 0.12, ["#d8402f", "#5f9e45", "#d8402f", "#8fc060"]);
  lathe(bowls, "mortar", [[0, 0], [0.12, 0], [0.1, 0.05], [0.18, 0.2], [0.14, 0.21], [0.08, 0.09], [0, 0.08]], mat("#a8a29a", { rough: 0.9, side: THREE.DoubleSide }), 0.08, 0, -0.32);
  cyl(bowls, 0.028, 0.045, 0.34, WOOD_D, 0.13, 0.1, -0.34, 10).rotation.z = -0.5;

  const stack = part(0.9, 0.98, TOP, 0.06);
  const china = mat("#dfeee6", { rough: 0.25 });
  for (let i = 0; i < 5; i++) cyl(stack, 0.21, 0.16, 0.03, china, 0, i * 0.036, 0, 32);

  const lamps = part(1.0, 0.2, 0, 0.82);
  const glow = mat("#ffe0a0", { glow: "#ff9d1f", glowI: 1, own: true });
  for (const x of [0.45, 0.78]) {
    cyl(lamps, 0.09, 0.1, 0.04, "#8a6a3a", x, 0, 0, 16);
    cyl(lamps, 0.065, 0.065, 0.17, glow, x, 0.04, 0, 16);
    cyl(lamps, 0.02, 0.095, 0.08, "#8a6a3a", x, 0.21, 0, 16);
    torus(lamps, 0.05, 0.01, "#8a6a3a", x, 0.3, 0);
  }

  const plant = part(1.05, 1.55, 0, -0.55);
  cyl(plant, 0.2, 0.15, 0.36, CLAY, 0, 0, 0);
  const fronds = Array.from({ length: 8 }, (_, i) => {
    const s = new THREE.Group();
    s.position.y = 0.36;
    s.rotation.y = (i / 8) * Math.PI * 2;
    plant.add(s);
    const arm = new THREE.Group();
    arm.rotation.z = -0.3 - (i % 3) * 0.22;
    s.add(arm);
    const h = 0.42 + (i % 2) * 0.2;
    cyl(arm, 0.01, 0.014, h, "#4f8f3e", 0, 0, 0, 6);
    ball(arm, 0.13, i % 2 ? "#4f9a43" : "#66ac52", 0, h + 0.1, 0).scale.set(0.75, 1.5, 0.18);
    return arm;
  });

  const served = [0, 1].map((i) => {
    const g = part(1.1 + i * 0.1);
    const p = new THREE.Group();
    g.add(p);
    cyl(p, 0.3, 0.22, 0.05, mat("#fdfaf3", { rough: 0.25 }), 0, 0, 0, 32);
    mesh(p, leafGeo(), "#4f9a43", 0, 0.062, 0).scale.set(1, 1, 0.55);
    for (let j = 0; j < 7; j++) ball(p, 0.07, i ? (j % 2 ? "#f0a23c" : "#f7c55a") : j % 2 ? "#d8502f" : "#e88a3a", Math.cos(j * 2.4) * 0.11 * Math.sqrt(j / 7), 0.1, Math.sin(j * 2.4) * 0.11 * Math.sqrt(j / 7));
    p.traverse((o) => { o.userData.loose = true; });
    return p;
  });

  return {
    root,
    update({ t, scroll }) {
      const near = THREE.MathUtils.smoothstep(scroll, 0.05, 0.85);
      lid.position.y = 0.5 + Math.max(0, Math.sin(t * 11) * Math.sin(t * 1.7)) * 0.022;
      lid.rotation.z = Math.sin(t * 13) * 0.02 * Math.max(0, Math.sin(t * 1.7));
      steam(t);
      ember.emissiveIntensity = 0.9 + Math.sin(t * 6) * 0.25 + Math.sin(t * 13) * 0.15;
      glow.emissiveIntensity = 0.9 + Math.sin(t * 4.3) * 0.15;
      fronds.forEach((f, i) => { f.rotation.x = Math.sin(t * 0.9 + i) * 0.05; });
      served.forEach((p, i) => {
        const u = THREE.MathUtils.clamp(near * 1.4 - i * 0.35, 0, 1);
        p.position.set(-1.1 + i * 0.85, 0.02, 1.05 + (1 - u) * 0.9);
        p.visible = u > 0.02;
        p.scale.setScalar(THREE.MathUtils.smoothstep(u, 0, 0.6) + 0.001);
      });
      return { elevation: 0.56 + near * 0.3 };
    },
  };
}
