/** Renderer, camera, light, intro, pointer, scroll and drag for one hero diorama. */
import * as THREE from "three";
import { makeKit, type Diorama, type Kit, type View } from "./kit";

const clamp = THREE.MathUtils.clamp;
const damp = THREE.MathUtils.damp;
const back = (u: number) => 1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2;

export type Build = (kit: Kit) => Diorama;

export function mount(host: HTMLElement, build: Build, hooks: { ready: () => void; lost: () => void }) {
  const canvas = document.createElement("canvas");
  const mobile = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 700;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab";
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const hemi = new THREE.HemisphereLight("#ffffff", "#cdbfae", 1.7);
  const sun = new THREE.DirectionalLight("#fff4e2", 2.2);
  sun.position.set(3, 7, 4.5);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(mobile ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 18 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 4;
  scene.add(hemi, sun);

  const kit = makeKit();
  const diorama = build(kit);
  const turn = new THREE.Group();
  turn.add(diorama.root);
  scene.add(turn);

  // Fit the whole diorama whatever way it is turned.
  diorama.update({ t: 0, dt: 0, scroll: 0 });
  scene.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(diorama.root);
  const radius = Math.max(Math.abs(bounds.min.x), Math.abs(bounds.max.x), Math.abs(bounds.min.z), Math.abs(bounds.max.z)) * 1.3;
  // Corners of every mesh, used to frame the model tightly.
  const points: THREE.Vector3[] = [];
  // Both the resting and the fully scrolled pose have to stay inside the frame.
  for (const at of [1, 0]) {
    diorama.update({ t: 0, dt: 0, scroll: at });
    scene.updateMatrixWorld(true);
    diorama.root.traverse((o) => {
      if (!(o instanceof THREE.Mesh) || o.userData.loose) return;
      o.geometry.computeBoundingBox();
      const g = o.geometry.boundingBox as THREE.Box3;
      for (let i = 0; i < 8; i++) points.push(new THREE.Vector3(i & 1 ? g.max.x : g.min.x, i & 2 ? g.max.y : g.min.y, i & 4 ? g.max.z : g.min.z).applyMatrix4(o.matrixWorld));
    });
  }
  let fit = { el: 99, x: 0, y: 0, w: 1, h: 1 };
  const fitAt = (el: number) => {
    if (Math.abs(el - fit.el) < 0.004) return fit;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const turned of [-0.18, 0, 0.18]) {
      const az = Math.PI / 4 - turned;
      const sin = Math.sin(az), cos = Math.cos(az), se = Math.sin(el), ce = Math.cos(el);
      for (const p of points) {
        const x = p.x * cos - p.z * sin;
        const y = p.y * ce - (p.x * sin + p.z * cos) * se;
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      }
    }
    return (fit = { el, x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: (x1 - x0) / 2, h: (y1 - y0) / 2 });
  };

  const soft = document.createElement("canvas");
  soft.width = soft.height = 128;
  const ctx = soft.getContext("2d")!;
  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 64);
  grad.addColorStop(0, "rgba(60,40,30,.30)");
  grad.addColorStop(1, "rgba(60,40,30,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2, radius * 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(soft), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = bounds.min.y - 0.12;
  scene.add(shadow);

  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 60);
  let width = 1, height = 1;
  const resize = () => {
    width = host.clientWidth || 1;
    height = host.clientHeight || 1;
    renderer.setSize(width, height, false);
  };
  const frame = (view: View) => {
    const el = view.elevation ?? 0.56;
    const az = Math.PI / 4;
    camera.position.set(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)).multiplyScalar(20);
    camera.lookAt(0, 0, 0);
    const f = fitAt(el);
    const half = (Math.max(f.h, f.w * (height / width)) * 1.07) / (view.zoom ?? 1);
    camera.top = f.y + half;
    camera.bottom = f.y - half;
    camera.right = f.x + half * (width / height);
    camera.left = f.x - half * (width / height);
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  let targetScroll = 0, scroll = 0, px = 0, py = 0, spin = 0, dragging = false, lastX = 0;
  const onScroll = () => {
    const r = host.getBoundingClientRect();
    const reach = Math.max(220, (r.top + window.scrollY + r.height * 0.5) * 0.8);
    targetScroll = clamp(window.scrollY / reach, 0, 1);
  };
  const onMove = (e: PointerEvent) => {
    if (dragging) {
      spin = clamp(spin + (e.clientX - lastX) * 0.008, -0.9, 0.9);
      lastX = e.clientX;
    }
    if (e.pointerType === "mouse") {
      const r = host.getBoundingClientRect();
      px = clamp((e.clientX - r.left - r.width / 2) / (r.width / 2), -1, 1);
      py = clamp((e.clientY - r.top - r.height / 2) / (r.height / 2), -1, 1);
    }
  };
  const onDown = (e: PointerEvent) => { dragging = true; lastX = e.clientX; canvas.style.cursor = "grabbing"; };
  const onUp = () => { dragging = false; canvas.style.cursor = "grab"; };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  canvas.addEventListener("pointerdown", onDown);
  onScroll();

  let raf = 0, seen = true, last = 0, t = 0, frames = 0, since = 0, first = true;
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
    last = now;
    t += dt;
    scroll = damp(scroll, targetScroll, 5, dt);
    if (!dragging) spin = damp(spin, 0, 3, dt);
    // Intro: the base rises, then each part pops in.
    const rise = clamp(t / 0.6, 0, 1);
    diorama.root.position.y = -0.9 * (1 - back(rise));
    for (const p of kit.parts) {
      const u = clamp((t - 0.3 - p.at) / 0.55, 0, 1);
      p.o.visible = u > 0;
      if (u > 0) p.o.scale.setScalar(Math.max(0.001, back(u)));
    }
    const view = diorama.update({ t, dt, scroll }) ?? {};
    turn.rotation.y = damp(turn.rotation.y, spin + px * 0.105 + Math.sin(t * 0.25) * 0.05, 6, dt);
    turn.rotation.x = damp(turn.rotation.x, py * 0.04, 5, dt);
    turn.rotation.z = damp(turn.rotation.z, -py * 0.04, 5, dt);
    const dusk = view.light ?? 0;
    sun.color.set("#fff4e2").lerp(new THREE.Color("#ffb06a"), dusk);
    sun.position.set(3 - 7 * dusk, 7 - 3.5 * dusk, 4.5);
    hemi.intensity = 1.7 - 0.55 * dusk;
    frame(view);
    renderer.render(scene, camera);
    if (first) { first = false; hooks.ready(); }
    frames++;
    if (now - since >= 1000) {
      if (since) canvas.dataset.fps = String(Math.round((frames * 1000) / (now - since)));
      frames = 0;
      since = now;
    }
  };
  const run = () => {
    const should = seen && !document.hidden;
    if (should && !raf) { last = 0; since = 0; frames = 0; raf = requestAnimationFrame(tick); }
    if (!should && raf) { cancelAnimationFrame(raf); raf = 0; }
    canvas.dataset.running = should ? "1" : "0";
  };
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
  io.observe(host);
  document.addEventListener("visibilitychange", run);
  const onLost = (e: Event) => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; hooks.lost(); };
  canvas.addEventListener("webglcontextlost", onLost);
  run();

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    document.removeEventListener("visibilitychange", run);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
    canvas.removeEventListener("webglcontextlost", onLost);
    scene.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        const m = o.material as THREE.MeshBasicMaterial;
        m.map?.dispose();
        m.dispose();
      }
    });
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
