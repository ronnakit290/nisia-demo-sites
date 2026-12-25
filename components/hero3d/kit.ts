/** Small builders shared by the seven hero dioramas. All geometry is made in code (no downloaded models). */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type Frame = { t: number; dt: number; scroll: number };
export type View = { zoom?: number; elevation?: number; light?: number };
export type Diorama = { root: THREE.Group; update: (f: Frame) => View | void };

export type Parent = THREE.Object3D;
type MatOpts = { rough?: number; metal?: number; opacity?: number; glow?: string; glowI?: number; own?: boolean; side?: THREE.Side };

export function makeKit() {
  const mats = new Map<string, THREE.MeshStandardMaterial>();
  const geos = new Map<string, THREE.BufferGeometry>();
  const root = new THREE.Group();
  const parts: { o: THREE.Object3D; at: number }[] = [];

  const mat = (color: string, o: MatOpts = {}) => {
    const key = color + JSON.stringify(o);
    let m = o.own ? undefined : mats.get(key);
    if (!m) {
      m = new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? 0.72, metalness: o.metal ?? 0, side: o.side ?? THREE.FrontSide });
      if (o.opacity !== undefined) { m.transparent = true; m.opacity = o.opacity; m.depthWrite = o.opacity > 0.6; }
      if (o.glow) { m.emissive = new THREE.Color(o.glow); m.emissiveIntensity = o.glowI ?? 0.6; }
      mats.set(key + (o.own ? Math.random() : ""), m);
    }
    return m;
  };
  const geo = <T extends THREE.BufferGeometry>(key: string, make: () => T): T => {
    let g = geos.get(key) as T | undefined;
    if (!g) geos.set(key, (g = make()));
    return g;
  };
  const mesh = (parent: Parent, g: THREE.BufferGeometry, m: THREE.Material | string, x = 0, y = 0, z = 0) => {
    const o = new THREE.Mesh(g, typeof m === "string" ? mat(m) : m);
    o.position.set(x, y, z);
    const clear = (o.material as THREE.Material).transparent;
    o.castShadow = !clear;
    o.receiveShadow = !clear;
    parent.add(o);
    return o;
  };
  /** Rounded box sitting with its bottom at y. */
  const box = (p: Parent, w: number, h: number, d: number, m: THREE.Material | string, x = 0, y = 0, z = 0, r = 0.04) =>
    mesh(p, geo(`b${w},${h},${d},${r}`, () => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01))), m, x, y + h / 2, z);
  /** Cylinder or cone sitting with its bottom at y. */
  const cyl = (p: Parent, rTop: number, rBot: number, h: number, m: THREE.Material | string, x = 0, y = 0, z = 0, seg = 24) =>
    mesh(p, geo(`c${rTop},${rBot},${h},${seg}`, () => new THREE.CylinderGeometry(rTop, rBot, h, seg)), m, x, y + h / 2, z);
  const ball = (p: Parent, r: number, m: THREE.Material | string, x = 0, y = 0, z = 0) =>
    mesh(p, geo(`s${r}`, () => new THREE.SphereGeometry(r, r > 0.3 ? 32 : 14, r > 0.3 ? 20 : 10)), m, x, y, z);
  const torus = (p: Parent, r: number, tube: number, m: THREE.Material | string, x = 0, y = 0, z = 0, arc = Math.PI * 2) =>
    mesh(p, geo(`t${r},${tube},${arc}`, () => new THREE.TorusGeometry(r, tube, 10, 56, arc)), m, x, y, z);
  const lathe = (p: Parent, key: string, pts: [number, number][], m: THREE.Material | string, x = 0, y = 0, z = 0) =>
    mesh(p, geo(`l${key}`, () => new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), 40)), m, x, y, z);
  /** Extruded flat shape, centred on its depth. */
  const slab = (p: Parent, key: string, shape: () => THREE.Shape, depth: number, m: THREE.Material | string, x = 0, y = 0, z = 0, bevel = 0.02) =>
    mesh(p, geo(`e${key}`, () => new THREE.ExtrudeGeometry(shape(), { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 10 }).translate(0, 0, -depth / 2)), m, x, y, z);

  /** A group that pops in during the intro, `at` seconds after the base arrives. */
  const part = (at: number, x = 0, y = 0, z = 0, parent: Parent = root) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    parent.add(g);
    parts.push({ o: g, at });
    return g;
  };

  /** Floating rounded base: soil slab with a coloured top, top surface at y = 0. */
  const base = (w: number, d: number, side: string, top: string) => {
    box(root, w, 0.34, d, side, 0, -0.42, 0, 0.12);
    box(root, w - 0.04, 0.1, d - 0.04, top, 0, -0.1, 0, 0.05);
  };

  const tree = (p: Parent, x: number, z: number, s = 1, leaf = "#4f9a5a") => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.scale.setScalar(s);
    p.add(g);
    cyl(g, 0.035, 0.05, 0.3, "#7a5233", 0, 0, 0, 8);
    ball(g, 0.2, leaf, 0, 0.42, 0);
    ball(g, 0.14, leaf, 0.09, 0.57, 0.04);
    ball(g, 0.12, leaf, -0.1, 0.53, -0.03);
    return g;
  };

  /** Soft puffs that rise and fade, used for steam and mist. */
  const puffs = (p: Parent, n: number, x: number, y: number, z: number, rise: number, size: number, color = "#ffffff") => {
    ball(p, size, color, x, y + rise * 0.8, z).visible = false; // keeps the rising steam inside the frame
    const list = Array.from({ length: n }, (_, i) => {
      const o = ball(p, size, mat(color, { opacity: 0.5, own: true, rough: 1 }), x, y, z);
      o.userData.loose = true;
      return { o, k: i / n };
    });
    return (t: number, speed = 0.22) => {
      for (const { o, k } of list) {
        const u = (t * speed + k) % 1;
        o.position.set(x + Math.sin((u + k) * 7) * size * 0.9, y + u * rise, z + Math.cos((u + k) * 5) * size * 0.7);
        o.scale.setScalar(0.45 + u);
        (o.material as THREE.MeshStandardMaterial).opacity = 0.55 * Math.sin(Math.PI * u);
      }
    };
  };

  return { root, parts, mat, geo, mesh, box, cyl, ball, torus, lathe, slab, part, base, tree, puffs };
}
export type Kit = ReturnType<typeof makeKit>;
