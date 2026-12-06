// 3D scene behind content: scroll-driven camera, pointer parallax, capped DPR, paused when hidden,
// static frame under reduced motion, CSS fallback without WebGL.
import * as THREE from 'three';

const canvas = document.getElementById('scene');
const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

function hasWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

if (!hasWebGL()) {
  root.dataset.webgl = 'off';
} else {
  root.dataset.webgl = 'on';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setClearColor(0x08080b, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x08080b, 6, 16);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);

  // Hero object: a faceted knot with a physical material, plus a ring of small satellites.
  const group = new THREE.Group();
  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.1, 0.34, 220, 32),
    new THREE.MeshPhysicalMaterial({ color: 0x8b5cf6, metalness: 0.35, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.15, flatShading: false })
  );
  group.add(knot);
  const satGeo = new THREE.IcosahedronGeometry(0.12, 0);
  const satMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.4, metalness: 0.2 });
  for (let i = 0; i < 18; i++) {
    const s = new THREE.Mesh(satGeo, satMat);
    const a = (i / 18) * Math.PI * 2;
    s.position.set(Math.cos(a) * 2.6, Math.sin(a * 2) * 0.4, Math.sin(a) * 2.6);
    group.add(s);
  }
  scene.add(group);
  scene.add(new THREE.HemisphereLight(0xc7d2fe, 0x1e1b4b, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 5); scene.add(key);
  const rim = new THREE.PointLight(0xec4899, 30, 20); rim.position.set(-4, -1, -2); scene.add(rim);

  // Camera stops per section (data-step 0..n). Desktop pushes the object right; phones keep it centered and smaller.
  const stops = [
    { pos: [0, 0, 7], look: [-1.6, 0, 0], rotY: 0 },
    { pos: [2.5, 1.2, 6], look: [0.8, 0, 0], rotY: Math.PI * 0.5 },
    { pos: [-2, -0.5, 5.2], look: [-0.4, 0, 0], rotY: Math.PI },
    { pos: [0, 2.2, 8], look: [0, 0, 0], rotY: Math.PI * 1.5 },
  ];
  const panels = [...document.querySelectorAll('[data-step]')];
  const cur = { pos: new THREE.Vector3(...stops[0].pos), look: new THREE.Vector3(...stops[0].look), rotY: 0 };
  const tgt = { pos: new THREE.Vector3(), look: new THREE.Vector3(), rotY: 0 };
  const pointer = { x: 0, y: 0 };

  function progress() {
    // Continuous section index from scroll position (0 .. panels-1).
    const mid = window.scrollY + window.innerHeight / 2;
    let idx = 0;
    for (let i = 0; i < panels.length; i++) {
      const top = panels[i].offsetTop, h = panels[i].offsetHeight;
      if (mid >= top) idx = i + Math.min(1, (mid - top) / h) - 0.5;
    }
    return Math.max(0, Math.min(stops.length - 1, idx));
  }
  function setTarget() {
    const p = progress(); const i = Math.floor(p); const f = p - i; const a = stops[i], b = stops[Math.min(i + 1, stops.length - 1)];
    tgt.pos.set(...a.pos).lerp(new THREE.Vector3(...b.pos), f);
    tgt.look.set(...a.look).lerp(new THREE.Vector3(...b.look), f);
    tgt.rotY = a.rotY + (b.rotY - a.rotY) * f;
    if (window.innerWidth < 700) { tgt.look.x *= 0.15; tgt.look.y += 1.6; tgt.pos.z += 5; } // phones: smaller, lower, behind the text
  }

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    setTarget();
    if (!running) render(0);
  }

  let running = false, raf = 0, last = performance.now(), frames = 0;
  function render(dt) {
    const k = reduce.matches ? 1 : 1 - Math.pow(0.001, dt); // frame-rate independent easing
    cur.pos.lerp(tgt.pos, k); cur.look.lerp(tgt.look, k); cur.rotY += (tgt.rotY - cur.rotY) * k;
    camera.position.copy(cur.pos).add(new THREE.Vector3(pointer.x * 0.3, pointer.y * 0.2, 0));
    camera.lookAt(cur.look);
    group.rotation.y = cur.rotY;
    if (!reduce.matches) { knot.rotation.x += dt * 0.15; knot.rotation.z += dt * 0.08; }
    renderer.render(scene, camera);
    canvas.dataset.frames = String(++frames);
  }
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    render(dt);
    if (running) raf = requestAnimationFrame(loop);
  }
  function start() { if (running || reduce.matches || document.hidden) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  window.addEventListener('resize', resize);
  window.addEventListener('scroll', () => { setTarget(); if (!running) render(1); }, { passive: true });
  window.addEventListener('pointermove', (e) => { pointer.x = (e.clientX / window.innerWidth) * 2 - 1; pointer.y = -((e.clientY / window.innerHeight) * 2 - 1); }, { passive: true });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  reduce.addEventListener('change', () => { if (reduce.matches) { stop(); render(1); } else start(); });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); stop(); root.dataset.webgl = 'off'; });

  resize();
  render(1);
  start();
  root.dataset.scene = 'ready';
}
