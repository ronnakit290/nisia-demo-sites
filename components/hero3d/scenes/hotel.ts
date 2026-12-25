/** Thai timber mountain lodge: pool, palms, pines and lanterns; scrolling moves the light from morning to dusk. */
import * as THREE from "three";
import type { Kit, Diorama } from "../kit";

const WOOD = "#9a5f38", DARK = "#6e4027", ROOF = "#8a4a2a", TRIM = "#d9a441", CREAM = "#efe0c2", STONE = "#cbb99c";

export default function build(k: Kit): Diorama {
  const { box, cyl, ball, mat, part, base, slab, torus } = k;
  base(4.4, 3.8, "#b08b62", "#86ad5a");
  const window_ = mat("#ffd98a", { glow: "#ffae34", glowI: 0.35, own: true });
  const lantern = mat("#ffe3a3", { glow: "#ffa726", glowI: 0.7, own: true });

  /** Thai gable roof with a gentle concave slope, ridge and curled finials. */
  const roof = (p: THREE.Object3D, w: number, h: number, len: number, y: number) => {
    const shape = () => {
      const s = new THREE.Shape();
      s.moveTo(-w / 2, 0);
      s.quadraticCurveTo(-w / 6, h * 0.22, 0, h);
      s.quadraticCurveTo(w / 6, h * 0.22, w / 2, 0);
      s.lineTo(w / 2 - 0.07, -0.02);
      s.quadraticCurveTo(w / 7, h * 0.12, 0, h - 0.13);
      s.quadraticCurveTo(-w / 7, h * 0.12, -w / 2 + 0.07, -0.02);
      return s;
    };
    slab(p, `roof${w},${h},${len}`, shape, len, ROOF, 0, y, 0, 0.025);
    const gable = () => new THREE.Shape([new THREE.Vector2(-w * 0.32, 0), new THREE.Vector2(0, h * 0.72), new THREE.Vector2(w * 0.32, 0)]);
    slab(p, `gable${w},${h},${len}`, gable, len - 0.22, WOOD, 0, y, 0, 0);
    box(p, 0.06, 0.06, len + 0.04, TRIM, 0, y + h - 0.02, 0, 0.02);
    for (const z of [-len / 2, len / 2]) {
      const horn = cyl(p, 0.004, 0.035, 0.26, TRIM, 0, y + h - 0.02, z, 8);
      horn.rotation.x = Math.sign(z) * 0.55;
      for (const x of [-w / 2, w / 2]) {
        const tip = cyl(p, 0.004, 0.028, 0.14, TRIM, x, y - 0.03, z, 8);
        tip.rotation.z = -Math.sign(x) * 0.9;
      }
    }
  };

  const house = (g: THREE.Object3D, w: number, d: number) => {
    box(g, w + 0.14, 0.16, d + 0.14, STONE, 0, 0, 0);
    box(g, w - 0.1, 0.52, d - 0.1, CREAM, 0, 0.16, 0);
    for (const x of [-w / 2, -w / 6, w / 6, w / 2]) for (const z of [-d / 2, d / 2]) box(g, 0.07, 0.54, 0.07, DARK, x * 0.93, 0.16, z * 0.93, 0.015);
    for (const x of [-w / 3, 0, w / 3]) box(g, w * 0.2, 0.3, 0.03, window_, x, 0.24, d / 2 - 0.04);
    for (const z of [-d / 4, d / 4]) box(g, 0.03, 0.3, d * 0.28, window_, w / 2 - 0.04, 0.24, z);
    box(g, w + 0.18, 0.08, d + 0.18, DARK, 0, 0.68, 0);
    box(g, w - 0.2, 0.46, d - 0.2, WOOD, 0, 0.76, 0);
    for (const x of [-w / 4, w / 4]) box(g, w * 0.26, 0.26, 0.03, window_, x, 0.86, d / 2 - 0.09);
    box(g, 0.03, 0.26, d * 0.4, window_, w / 2 - 0.09, 0.86, 0);
    // balcony rail
    for (let i = 0; i <= 10; i++) box(g, 0.025, 0.16, 0.025, TRIM, -w / 2 + (i * w) / 10, 0.76, d / 2 + 0.05, 0.008);
    box(g, w + 0.06, 0.03, 0.035, DARK, 0, 0.92, d / 2 + 0.05, 0.01);
    for (let i = 0; i <= 7; i++) box(g, 0.025, 0.16, 0.025, TRIM, w / 2 + 0.05, 0.76, -d / 2 + (i * d) / 7, 0.008);
    box(g, 0.035, 0.03, d + 0.06, DARK, w / 2 + 0.05, 0.92, 0, 0.01);
  };

  const main = part(0.1, -0.65, 0, -0.55);
  house(main, 1.55, 1.15);
  const r1 = new THREE.Group();
  r1.rotation.y = Math.PI / 2;
  main.add(r1);
  roof(r1, 1.55, 0.5, 1.9, 1.22);
  roof(r1, 1.05, 0.55, 1.35, 1.48);

  const wing = part(0.28, 1.12, 0, -0.72);
  house(wing, 0.95, 0.85);
  roof(wing, 1.3, 0.44, 1.12, 1.22);
  roof(wing, 0.85, 0.46, 0.78, 1.44);

  const deck = part(0.45);
  for (let i = 0; i < 4; i++) box(deck, 0.46, 0.05, 0.14, STONE, -0.65, i * 0.045, 0.42 - i * 0.13, 0.012);
  for (let i = 0; i < 7; i++) box(deck, 0.24, 0.025, 0.2, "#d8cbb0", -0.65 + Math.sin(i * 1.4) * 0.07, 0, 0.66 + i * 0.17, 0.01);
  // little arched bridge
  for (let i = 0; i < 9; i++) {
    const a = (i / 8) * Math.PI;
    box(deck, 0.12, 0.045, 0.34, DARK, -0.15 + i * 0.09, Math.sin(a) * 0.12, 1.05, 0.01);
    if (i % 2 === 0) box(deck, 0.025, 0.17, 0.025, TRIM, -0.15 + i * 0.09, Math.sin(a) * 0.12, 1.2, 0.006);
  }
  torus(deck, 0.37, 0.016, DARK, 0.21, 0.04, 1.2, Math.PI).scale.y = 0.75;

  const pool = part(0.55, 1.15, 0, 0.62);
  box(pool, 1.34, 0.07, 1.02, "#e7dcc4", 0, 0, 0);
  box(pool, 1.14, 0.03, 0.82, mat("#4fc3d9", { rough: 0.15, glow: "#1b7f93", glowI: 0.15 }), 0, 0.055, 0, 0.01);
  const ripples = [0, 1, 2].map((i) => {
    const r = torus(pool, 0.16, 0.007, mat("#e8fbff", { opacity: 0.8, own: true }), -0.25 + i * 0.27, 0.092, (i - 1) * 0.14);
    r.rotation.x = -Math.PI / 2;
    return r;
  });
  for (const x of [-0.34, 0.2]) {
    box(pool, 0.2, 0.06, 0.42, "#fdf6e6", x, 0.07, -0.68);
    box(pool, 0.2, 0.05, 0.1, "#d98c5f", x, 0.12, -0.82);
  }

  const green = part(0.7);
  const fronds: THREE.Group[] = [];
  const palm = (x: number, z: number, h: number) => {
    for (let i = 0; i < 6; i++) cyl(green, 0.04 - i * 0.002, 0.05 - i * 0.002, h / 6, i % 2 ? "#a7794e" : "#96683f", x + (i * i) * 0.003, (i * h) / 6, z, 8);
    const top = new THREE.Group();
    top.position.set(x + 0.09, h, z);
    green.add(top);
    for (let i = 0; i < 7; i++) {
      const leaf = new THREE.Group();
      leaf.rotation.y = (i / 7) * Math.PI * 2;
      top.add(leaf);
      const blade = ball(leaf, 0.11, "#3f8f4e", 0.22, 0, 0);
      blade.scale.set(2.4, 0.16, 0.6);
      blade.rotation.z = -0.38;
    }
    ball(top, 0.06, "#c8a04a");
    fronds.push(top);
  };
  palm(1.92, 0.05, 1.15);
  palm(-1.85, 1.3, 0.85);
  const pine = (x: number, z: number, s: number) => {
    cyl(green, 0.04 * s, 0.05 * s, 0.18 * s, DARK, x, 0, z, 8);
    for (let i = 0; i < 4; i++) cyl(green, 0.02 * s, (0.3 - i * 0.055) * s, 0.3 * s, i % 2 ? "#3d7a4a" : "#336b41", x, (0.14 + i * 0.2) * s, z, 12);
  };
  pine(-1.85, -1.4, 1.5);
  pine(-1.9, -0.6, 1.0);
  pine(0.3, -1.55, 1.25);
  pine(1.9, -1.5, 0.9);
  for (const [x, z] of [[-1.55, 0.35], [-1.3, 0.6], [-1.2, 1.55], [0.25, 0.35], [-1.9, 0.75], [0.1, 1.6], [1.95, 1.4], [1.7, 1.55]]) {
    ball(green, 0.13, "#5f9c4e", x, 0.06, z).scale.y = 0.75;
    ball(green, 0.08, "#7ab35c", x + 0.12, 0.04, z + 0.05);
  }

  const lamps = part(0.85);
  for (const [x, z] of [[-1.02, 0.7], [-0.28, 0.7], [-1.0, 1.45], [0.72, 1.45], [0.3, -0.05]]) {
    cyl(lamps, 0.018, 0.025, 0.2, DARK, x, 0, z, 8);
    box(lamps, 0.09, 0.11, 0.09, lantern, x, 0.2, z, 0.02);
    cyl(lamps, 0.005, 0.085, 0.07, DARK, x, 0.31, z, 4);
  }

  const mist = [0, 1, 2, 3].map((i) => {
    const m = ball(k.root, 0.26, mat("#ffffff", { opacity: 0.3, own: true, rough: 1 }), 0, 0, 0);
    m.scale.set(1.8, 0.42, 1);
    return m;
  });

  return {
    root: k.root,
    update({ t, scroll }) {
      const dusk = THREE.MathUtils.smoothstep(scroll, 0.05, 0.95);
      window_.emissiveIntensity = 0.25 + dusk * 1.1 + Math.sin(t * 2.3) * 0.04;
      lantern.emissiveIntensity = 0.5 + dusk * 1.4 + Math.sin(t * 5) * 0.08;
      ripples.forEach((r, i) => {
        const u = (t * 0.35 + i / 3) % 1;
        r.scale.setScalar(0.25 + u * 1.25);
        (r.material as THREE.MeshStandardMaterial).opacity = 0.85 * (1 - u);
      });
      fronds.forEach((f, i) => { f.rotation.z = Math.sin(t * 1.1 + i) * 0.07; f.rotation.x = Math.cos(t * 0.8 + i) * 0.05; });
      mist.forEach((m, i) => {
        const u = (t * 0.035 + i / 4) % 1;
        m.position.set(-2.4 + u * 4.8, 0.2 + (i % 2) * 0.16 + Math.sin(t * 0.4 + i) * 0.05, i % 2 ? 1.65 : -1.5);
        (m.material as THREE.MeshStandardMaterial).opacity = 0.34 * Math.sin(Math.PI * u);
      });
      return { light: dusk };
    },
  };
}
