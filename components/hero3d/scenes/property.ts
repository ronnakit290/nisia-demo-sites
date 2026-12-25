/** Two-storey modern house with garden and pool; scrolling separates the floors to show the rooms. */
import * as THREE from "three";
import type { Kit, Diorama, Parent } from "../kit";

const WHITE = "#f6f8f7", GREEN = "#1f9d73", WOOD = "#c89465", GREY = "#cfd8d5", FRAME = "#2c4a63";

export default function build(k: Kit): Diorama {
  const { box, cyl, ball, mat, part, base, torus } = k;
  base(4.4, 3.9, "#aab9b6", "#dbe6e2");
  const lawn = part(0.05);
  box(lawn, 4.1, 0.02, 1.3, "#8cc572", 0, 0, 1.15, 0.008);
  box(lawn, 1.1, 0.02, 2.2, "#8cc572", -1.5, 0.001, -0.6, 0.008);
  box(lawn, 0.6, 0.025, 1.3, "#eee7da", -0.35, 0.002, 1.2, 0.008);

  const glass = mat("#7fbbe4", { rough: 0.12, glow: "#1d5f8a", glowI: 0.2, own: true });
  const rail = mat("#cdeaf7", { opacity: 0.45, rough: 0.05 });
  const win = (p: Parent, w: number, h: number, x: number, y: number, z: number, side = false) => {
    box(p, side ? 0.05 : w + 0.06, h + 0.06, side ? w + 0.06 : 0.05, FRAME, x, y - 0.03, z, 0.008);
    box(p, side ? 0.065 : w, h, side ? w : 0.065, glass, x, y, z, 0.004);
    box(p, side ? 0.075 : 0.025, h, side ? 0.025 : 0.075, FRAME, x, y, z, 0.002);
  };
  /** A floor shell: slab, back and left walls, front and right walls with glazing. */
  const shell = (p: Parent, floor: string) => {
    box(p, 2.2, 0.08, 1.6, floor, 0, 0, 0);
    box(p, 2.2, 0.66, 0.08, WHITE, 0, 0.08, -0.76);
    box(p, 0.08, 0.66, 1.6, WHITE, -1.06, 0.08, 0);
    for (const x of [-1.04, 0.05, 1.04]) box(p, 0.12, 0.66, 0.1, WHITE, x, 0.08, 0.75);
    box(p, 0.1, 0.66, 0.12, WHITE, 1.04, 0.08, -0.74);
    win(p, 0.9, 0.52, -0.5, 0.14, 0.73);
    win(p, 0.84, 0.52, 0.55, 0.14, 0.73);
    win(p, 1.2, 0.46, 1.04, 0.18, 0, true);
    box(p, 2.2, 0.07, 0.1, WHITE, 0, 0.68, 0.75);
    box(p, 0.1, 0.07, 1.6, WHITE, 1.05, 0.68, 0);
  };

  const ground = part(0.2, 0.15, 0, -0.35);
  shell(ground, GREY);
  box(ground, 0.8, 0.18, 0.36, GREEN, -0.45, 0.08, -0.45);
  box(ground, 0.8, 0.16, 0.1, "#167a59", -0.45, 0.26, -0.6);
  box(ground, 0.4, 0.14, 0.3, WOOD, -0.45, 0.08, 0.05);
  box(ground, 0.5, 0.3, 0.3, WOOD, 0.6, 0.08, -0.5);
  for (const x of [0.45, 0.78]) cyl(ground, 0.08, 0.08, 0.18, FRAME, x, 0.08, -0.12, 12);

  const upper = new THREE.Group();
  const second = part(0.45, 0.15, 0.75, -0.35);
  second.add(upper);
  shell(upper, WHITE);
  box(upper, 0.75, 0.16, 0.9, "#ffffff", -0.55, 0.08, -0.2);
  box(upper, 0.75, 0.12, 0.26, GREEN, -0.55, 0.2, -0.52);
  box(upper, 0.3, 0.4, 0.3, WOOD, 0.6, 0.08, -0.55);
  box(upper, 0.28, 0.82, 1.7, GREEN, 0.2, 0, -0.05);
  // balcony
  box(upper, 1.15, 0.07, 0.45, WHITE, -0.55, 0, 1.0);
  box(upper, 1.15, 0.22, 0.02, rail, -0.55, 0.07, 1.21, 0.004);
  box(upper, 0.02, 0.22, 0.42, rail, -1.12, 0.07, 1.0, 0.004);
  box(upper, 1.17, 0.03, 0.035, FRAME, -0.55, 0.29, 1.21, 0.008);

  const lid = new THREE.Group();
  const top = part(0.7, 0.15, 1.5, -0.35);
  top.add(lid);
  box(lid, 2.36, 0.1, 1.76, WHITE, 0, 0, 0);
  box(lid, 2.36, 0.09, 0.08, WHITE, 0, 0.1, -0.84);
  box(lid, 2.36, 0.09, 0.08, WHITE, 0, 0.1, 0.84);
  box(lid, 0.08, 0.09, 1.76, WHITE, -1.14, 0.1, 0);
  box(lid, 0.08, 0.09, 1.76, WHITE, 1.14, 0.1, 0);
  box(lid, 0.7, 0.16, 0.6, GREEN, 0.5, 0.1, -0.3);
  for (let i = 0; i < 3; i++) box(lid, 0.42, 0.03, 0.62, mat("#274b86", { rough: 0.25 }), -0.8 + i * 0.47, 0.14, 0.2, 0.006).rotation.x = 0.25;

  const pergola = part(0.55, -1.45, 0, 0.55);
  for (const x of [-0.35, 0.35]) for (const z of [-0.28, 0.28]) box(pergola, 0.06, 0.68, 0.06, GREEN, x, 0, z, 0.012);
  for (let i = 0; i < 6; i++) box(pergola, 0.07, 0.05, 0.75, GREEN, -0.35 + i * 0.14, 0.68, 0, 0.012);
  box(pergola, 0.36, 0.14, 0.36, WOOD, 0, 0, 0);

  const door = part(0.6, 0.2, 0, 0.45);
  box(door, 0.26, 0.5, 0.04, WOOD, 0, 0.02, 0, 0.012);
  const lamp = mat("#fff0c0", { glow: "#ffb437", glowI: 0, own: true });
  box(door, 0.1, 0.07, 0.07, lamp, 0, 0.58, 0.02, 0.02);

  const pool = part(0.75, 0.95, 0, 1.3);
  box(pool, 1.45, 0.08, 0.82, "#ffffff", 0, 0, 0);
  box(pool, 1.27, 0.03, 0.64, mat("#4fc0e8", { rough: 0.12, glow: "#1479a8", glowI: 0.2 }), 0, 0.062, 0, 0.01);
  const ripples = [0, 1].map((i) => {
    const r = torus(pool, 0.14, 0.007, mat("#eefcff", { opacity: 0.8, own: true }), -0.25 + i * 0.5, 0.1, 0);
    r.rotation.x = -Math.PI / 2;
    return r;
  });

  const garden = part(0.9);
  const trees = [[-1.85, -1.45, 1.35], [-1.4, -1.55, 1.0], [1.85, -0.9, 1.1], [1.85, -0.3, 0.85], [-1.85, 1.45, 0.8], [-0.95, 1.6, 0.6]].map(([x, z, s]) => k.tree(garden, x, z, s));
  for (let i = 0; i < 6; i++) ball(garden, 0.09, "#4f9f55", 1.7 - i * 0.02, 0.05, 0.25 + i * 0.13);

  return {
    root: k.root,
    update({ t, scroll }) {
      const open = THREE.MathUtils.smoothstep(scroll, 0.08, 0.8);
      upper.position.y = open * 0.7;
      lid.position.y = open * 1.3;
      trees.forEach((tr, i) => { tr.rotation.z = Math.sin(t * 0.9 + i * 1.3) * 0.045; });
      lamp.emissiveIntensity = t % 6 > 1.8 ? 1.4 : 0.1;
      ripples.forEach((r, i) => {
        const u = (t * 0.4 + i / 2) % 1;
        r.scale.setScalar(0.3 + u * 1.5);
        (r.material as THREE.MeshStandardMaterial).opacity = 0.85 * (1 - u);
      });
    },
  };
}
