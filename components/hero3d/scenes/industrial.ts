/** Modern plant: tanks, chimneys, turning gears and a conveyor; scrolling lifts the hall roof. */
import * as THREE from "three";
import type { Kit, Diorama, Parent } from "../kit";

const WHITE = "#eef1f5", GREY = "#b9c2cf", BLUE = "#2f67d8", GLASS = "#8fc3ee", GOLD = "#f2a93b", DARK = "#5c6676";

export default function build(k: Kit): Diorama {
  const { box, cyl, ball, mat, part, base, slab, torus, puffs } = k;
  base(4.6, 4, "#c3cbd7", "#dfe4ea");
  const road = part(0.05);
  box(road, 4.4, 0.012, 0.42, "#aab3bf", 0, 0, 1.2, 0.004);
  for (let i = 0; i < 10; i++) box(road, 0.2, 0.014, 0.035, "#ffffff", -2 + i * 0.44, 0.002, 1.2, 0.004);

  const glass = mat(GLASS, { rough: 0.2, glow: "#2a6fb0", glowI: 0.18 });
  // Main hall: walls stay, roof lifts to show the line inside.
  const hall = part(0.15, 0.1, 0, -0.05);
  box(hall, 2.2, 0.06, 1.35, GREY, 0, 0, 0);
  box(hall, 2.2, 0.56, 0.08, WHITE, 0, 0.06, -0.65);
  box(hall, 0.08, 0.56, 1.35, WHITE, -1.06, 0.06, 0);
  box(hall, 0.08, 0.34, 1.35, WHITE, 1.06, 0.06, 0);
  box(hall, 2.2, 0.2, 0.08, WHITE, 0, 0.06, 0.65);
  for (let i = 0; i < 9; i++) {
    box(hall, 0.035, 0.36, 0.035, WHITE, -0.95 + i * 0.237, 0.26, 0.65, 0.008);
    if (i < 8) box(hall, 0.2, 0.34, 0.015, mat(GLASS, { opacity: 0.35 }), -0.83 + i * 0.237, 0.26, 0.65, 0.004);
  }
  const arms: THREE.Group[] = [];
  for (const x of [-0.6, 0.05, 0.7]) {
    box(hall, 0.34, 0.2, 0.3, "#d5dbe4", x, 0.06, -0.3);
    const arm = new THREE.Group();
    arm.position.set(x, 0.26, -0.3);
    hall.add(arm);
    cyl(arm, 0.06, 0.08, 0.1, GOLD, 0, 0, 0, 12);
    box(arm, 0.06, 0.3, 0.06, GOLD, 0, 0.05, 0, 0.02).rotation.z = 0.35;
    box(arm, 0.05, 0.05, 0.3, GOLD, -0.05, 0.32, 0.13, 0.02);
    arms.push(arm);
  }
  const roof = new THREE.Group();
  hall.add(roof);
  box(roof, 2.3, 0.09, 1.45, WHITE, 0, 0.62, 0);
  for (let i = 0; i < 4; i++) {
    const tooth = () => new THREE.Shape([new THREE.Vector2(-0.27, 0), new THREE.Vector2(0.27, 0), new THREE.Vector2(0.27, 0.27)]);
    slab(roof, "saw", tooth, 1.34, BLUE, -0.82 + i * 0.545, 0.71, 0, 0.012);
    box(roof, 0.02, 0.2, 1.2, glass, -0.53 + i * 0.545, 0.72, 0, 0.004);
  }

  const office = part(0.3, -1.45, 0, 0.45);
  box(office, 0.8, 0.62, 0.72, WHITE, 0, 0, 0);
  for (let i = 0; i < 3; i++) box(office, 0.82, 0.08, 0.74, glass, 0, 0.1 + i * 0.17, 0, 0.01);
  box(office, 0.88, 0.07, 0.8, BLUE, 0, 0.62, 0);
  box(office, 0.16, 0.24, 0.02, DARK, 0.1, 0, 0.37, 0.006);

  const tanks = part(0.45, 1.55, 0, -0.85);
  for (const [x, z, h] of [[-0.25, -0.35, 1.15], [0.3, -0.35, 1.35], [0.28, 0.25, 0.95]]) {
    cyl(tanks, 0.23, 0.23, h, "#d8dee7", x, 0, z, 28);
    ball(tanks, 0.23, "#d8dee7", x, h, z).scale.y = 0.5;
    for (const y of [0.22, h - 0.2]) torus(tanks, 0.232, 0.014, BLUE, x, y, z).rotation.x = Math.PI / 2;
    box(tanks, 0.03, h, 0.02, DARK, x + 0.16, 0, z + 0.175, 0.004);
  }

  const stacks = part(0.55, -1.35, 0, -1.15);
  const smoke = [0, 1].map((i) => {
    const x = i * 0.46, h = i ? 1.75 : 1.5;
    cyl(stacks, 0.11, 0.15, h, WHITE, x, 0, 0, 20);
    cyl(stacks, 0.123, 0.126, 0.14, BLUE, x, h - 0.34, 0, 20);
    cyl(stacks, 0.13, 0.13, 0.06, DARK, x, h, 0, 20);
    return puffs(stacks, 5, x, h + 0.08, 0, 0.75, 0.1);
  });

  const gearShape = (r: number, n: number) => () => {
    const s = new THREE.Shape();
    for (let i = 0; i < n * 4; i++) {
      const a = (i / (n * 4)) * Math.PI * 2;
      const rr = i % 4 < 2 ? r : r * 0.78;
      s[i ? "lineTo" : "moveTo"](Math.cos(a) * rr, Math.sin(a) * rr);
    }
    s.holes.push(new THREE.Path().absarc(0, 0, r * 0.34, 0, Math.PI * 2, true));
    return s;
  };
  const gearWall = part(0.7, 0.1, 0, 0.72);
  const big = slab(gearWall, "gearA", gearShape(0.3, 10), 0.07, GOLD, 0.55, 0.42, 0, 0.012);
  const small = slab(gearWall, "gearB", gearShape(0.19, 7), 0.07, "#f7c163", 0.94, 0.19, 0, 0.012);

  const line = part(0.8, 0, 0, 1.6);
  box(line, 3.4, 0.1, 0.34, DARK, 0.1, 0.07, 0, 0.03);
  for (let i = 0; i < 12; i++) {
    const r = cyl(line, 0.05, 0.05, 0.36, "#cfd6df", -1.55 + i * 0.3, 0.07, 0, 10);
    r.rotation.x = Math.PI / 2;
    r.position.y = 0.14;
  }
  for (const x of [-1.62, 1.82]) box(line, 0.3, 0.42, 0.46, BLUE, x, 0, 0);
  const crates = [0, 1, 2, 3].map((i) => {
    const c = new THREE.Group();
    line.add(c);
    box(c, 0.22, 0.2, 0.22, i % 2 ? "#d99a55" : "#c98844", 0, 0.19, 0, 0.02);
    box(c, 0.05, 0.205, 0.225, "#f0d6a8", 0, 0.19, 0, 0.004);
    return c;
  });

  const yard = part(0.95);
  const panel = (p: Parent, x: number, z: number) => { box(p, 0.3, 0.025, 0.2, mat("#244a8f", { rough: 0.25 }), x, 0.07, z, 0.004).rotation.x = 0.4; };
  for (let i = 0; i < 4; i++) panel(yard, 0.55 + i * 0.36, 0.86 + 0);
  for (const [x, z] of [[-2.05, -0.2], [-2.05, -0.65], [2.05, 0.2], [2.05, 0.65], [-0.45, -1.7], [0.1, -1.7], [0.65, -1.7], [-2.05, 1.75]]) k.tree(yard, x, z, 0.62);

  return {
    root: k.root,
    update({ t, scroll }) {
      const open = THREE.MathUtils.smoothstep(scroll, 0.08, 0.8);
      roof.position.set(-open * 0.15, open * 0.95, -open * 0.25);
      arms.forEach((a, i) => { a.rotation.y = Math.sin(t * 1.4 + i * 1.7) * 0.7; });
      big.rotation.z = t * 0.6;
      small.rotation.z = -t * 0.86 + 0.22;
      crates.forEach((c, i) => { c.position.x = -1.45 + ((t * 0.3 + i * 0.8) % 3.1); });
      smoke.forEach((s, i) => s(t + i * 0.4));
    },
  };
}
