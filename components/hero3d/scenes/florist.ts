/** A purple vase with a full bouquet on a round plinth; flowers open as the page scrolls. */
import * as THREE from "three";
import type { Kit, Diorama } from "../kit";

export default function build(k: Kit): Diorama {
  const { box, cyl, ball, mat, part, torus, lathe, geo, mesh, root } = k;
  const plinth = part(0.05);
  cyl(plinth, 1.38, 1.44, 0.2, "#f4d8d6", 0, -0.32, 0, 64);
  cyl(plinth, 1.34, 1.38, 0.08, "#fdf0ee", 0, -0.12, 0, 64);

  const vase = part(0.2, 0, -0.04, 0);
  lathe(vase, "vase", [[0, 0], [0.3, 0], [0.46, 0.14], [0.55, 0.38], [0.5, 0.62], [0.32, 0.82], [0.23, 0.94], [0.25, 1.04], [0.31, 1.1], [0.27, 1.11], [0.2, 1.0]], mat("#6d4a9e", { rough: 0.22, metal: 0.08, side: THREE.DoubleSide }));

  const petal = (key: string, w: number, len: number) => geo(key, () => new THREE.SphereGeometry(0.5, 14, 10).scale(w, len, w * 0.26).translate(0, len * 0.46, 0));
  const blooms: { petals: { g: THREE.Group; closed: number; open: number }[]; head: THREE.Group; delay: number }[] = [];
  const leafGeo = petal("leaf", 0.13, 0.36);
  const flower = (at: number, x: number, y: number, z: number, color: string, inner: string, kind: "rose" | "lily", size: number) => {
    const g = part(at, 0, 0.95, 0);
    const to = new THREE.Vector3(x, y - 0.95, z);
    const stem = cyl(g, 0.014, 0.018, to.length(), "#4d8a5a", 0, 0, 0, 6);
    stem.position.copy(to).multiplyScalar(0.5);
    stem.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().normalize());
    for (const u of [0.45, 0.68]) {
      const leaf = mesh(g, leafGeo, u > 0.5 ? "#6fa56f" : "#4f8f5c");
      leaf.position.copy(to).multiplyScalar(u);
      leaf.rotation.set(0.4, at * 9 + u * 7, x > 0 ? -1.1 : 1.1);
    }
    const head = new THREE.Group();
    head.position.copy(to);
    head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(x * 0.8, 0.8, z * 0.8 + 0.25).normalize());
    head.scale.setScalar(size);
    g.add(head);
    const petals: { g: THREE.Group; closed: number; open: number }[] = [];
    const ring = (n: number, col: string, pw: number, len: number, closed: number, open: number, offset: number, r: number) => {
      for (let i = 0; i < n; i++) {
        const spin = new THREE.Group();
        spin.rotation.y = (i / n) * Math.PI * 2 + offset;
        head.add(spin);
        const hinge = new THREE.Group();
        hinge.position.z = r;
        spin.add(hinge);
        mesh(hinge, petal(`p${pw},${len}`, pw, len), mat(col, { rough: 0.55 }));
        petals.push({ g: hinge, closed, open });
      }
    };
    if (kind === "rose") {
      ball(head, 0.09, inner, 0, 0.07, 0);
      ring(4, inner, 0.2, 0.19, 0.05, 0.3, 0, 0.04);
      ring(5, color, 0.26, 0.23, 0.12, 0.72, 0.5, 0.06);
      ring(6, color, 0.3, 0.26, 0.3, 1.15, 0.1, 0.08);
    } else {
      ball(head, 0.055, "#f2b93b", 0, 0.06, 0);
      ring(6, color, 0.17, 0.34, 0.15, 1.2, 0, 0.02);
      ring(3, inner, 0.13, 0.28, 0.05, 0.75, 0.5, 0.02);
    }
    blooms.push({ petals, head, delay: at });
  };
  flower(0.4, 0.02, 2.3, 0.02, "#e0527a", "#c13a63", "rose", 1.15);
  flower(0.5, 0.05, 1.8, 0.52, "#ee7a96", "#d9557a", "rose", 1.2);
  flower(0.55, -0.58, 1.75, 0.18, "#e96b8b", "#cf4a70", "rose", 1.05);
  flower(0.6, 0.6, 1.92, -0.05, "#d94470", "#b92f59", "rose", 1.0);
  flower(0.65, -0.3, 2.08, -0.32, "#fff6e4", "#ffe9bd", "lily", 1.05);
  flower(0.7, -0.45, 1.48, 0.45, "#fffaf0", "#ffedc2", "lily", 0.95);
  flower(0.75, 0.55, 1.5, 0.4, "#f8c654", "#f0ab32", "rose", 0.8);
  flower(0.8, 0.34, 2.2, -0.36, "#f6a8bd", "#ee8aa6", "rose", 0.85);
  flower(0.85, -0.75, 1.98, -0.1, "#f9d46a", "#efb93a", "rose", 0.6);
  flower(0.9, 0.8, 1.55, -0.25, "#fff6e4", "#ffe2a8", "lily", 0.8);

  const green = part(0.95, 0, 0.95, 0);
  const sprigs: THREE.Group[] = [];
  for (let i = 0; i < 7; i++) {
    const s = new THREE.Group();
    s.rotation.set(0, (i / 7) * Math.PI * 2 + 0.3, 0);
    green.add(s);
    const arm = new THREE.Group();
    arm.rotation.z = -0.75 - (i % 3) * 0.14;
    s.add(arm);
    const h = 0.85 + (i % 2) * 0.22;
    cyl(arm, 0.008, 0.012, h, "#5c8f6b", 0, 0, 0, 6);
    for (let j = 0; j < 7; j++) {
      const leaf = ball(arm, 0.065, j % 2 ? "#8fb89a" : "#78a886", j % 2 ? 0.07 : -0.07, h * (0.35 + j * 0.1), 0);
      leaf.scale.set(1, 1.25, 0.3);
    }
    sprigs.push(arm);
  }

  const desk = part(0.6);
  const spool = new THREE.Group();
  spool.position.set(-0.95, -0.04, 0.35);
  desk.add(spool);
  cyl(spool, 0.13, 0.13, 0.04, "#d9b48a", 0, 0, 0);
  cyl(spool, 0.11, 0.11, 0.22, "#ee8aa6", 0, 0.04, 0);
  cyl(spool, 0.13, 0.13, 0.04, "#d9b48a", 0, 0.26, 0);
  for (let i = 0; i < 8; i++) box(desk, 0.16, 0.012, 0.06, "#ee8aa6", -0.83 + i * 0.085, -0.04, 0.55 + Math.sin(i * 0.9) * 0.1, 0.004).rotation.y = -Math.cos(i * 0.9) * 0.6;
  const shears = new THREE.Group();
  shears.position.set(0.72, -0.02, 0.8);
  shears.rotation.y = 0.5;
  desk.add(shears);
  for (const d of [-1, 1]) {
    const blade = box(shears, 0.42, 0.022, 0.045, mat("#c9a24d", { metal: 0.6, rough: 0.3 }), 0.08, 0, 0, 0.008);
    blade.rotation.y = d * 0.22;
    torus(shears, 0.07, 0.018, mat("#c9a24d", { metal: 0.6, rough: 0.3 }), -0.19, 0.015, d * 0.085).rotation.x = Math.PI / 2;
  }
  cyl(desk, 0.14, 0.11, 0.22, "#e9ded2", 1.0, -0.04, -0.15);
  for (let i = 0; i < 7; i++) ball(desk, 0.07, i % 2 ? "#6d9f70" : "#87b587", 1.0 + Math.cos(i * 1.8) * 0.07, 0.22 + (i % 3) * 0.05, -0.15 + Math.sin(i * 1.8) * 0.07).scale.y = 1.3;

  const petals = Array.from({ length: 14 }, (_, i) => {
    const o = ball(root, 0.06, mat(i % 3 ? "#f29bb2" : "#f7c6a0", { side: THREE.DoubleSide }), 0, 0, 0);
    o.scale.set(1, 0.2, 0.7);
    o.userData.loose = true;
    return o;
  });

  return {
    root,
    update({ t, scroll }) {
      const full = 0.45 + 0.55 * THREE.MathUtils.smoothstep(scroll, 0.02, 0.8);
      for (const b of blooms) {
        const grow = THREE.MathUtils.clamp((t - 0.6 - b.delay) / 1.2, 0, 1);
        for (const p of b.petals) p.g.rotation.x = THREE.MathUtils.lerp(p.closed, p.open, grow * full) + Math.sin(t * 1.3 + b.delay * 9) * 0.025;
      }
      sprigs.forEach((s, i) => { s.rotation.x = Math.sin(t * 0.9 + i) * 0.06; });
      petals.forEach((p, i) => {
        const u = (t * 0.075 + i / 14) % 1;
        const a = i * 2.4 + u * 1.6;
        p.position.set(Math.cos(a) * (0.7 + (i % 4) * 0.18), 2.25 - u * 2.25, Math.sin(a) * (0.7 + (i % 4) * 0.18));
        p.rotation.set(t * 1.1 + i, t * 0.7 + i, 0.4);
        p.visible = t > 1.2;
      });
    },
  };
}
