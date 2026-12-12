// Hero scene: loose blocks assemble into the Nublix "N" (ideas becoming a product).
import {
  WebGLRenderer, Scene, PerspectiveCamera, InstancedMesh, BoxGeometry, MeshStandardMaterial,
  Object3D, Color, Group, PointLight, DirectionalLight, PMREMGenerator, Vector3, Raycaster, Plane, Vector2,
  Mesh, MeshBasicMaterial, IcosahedronGeometry, TorusGeometry, OctahedronGeometry,
} from 'three';
import { LOGO_MASK } from './logo-mask.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const rand = (a) => (Math.random() - .5) * a;
const smooth = (t) => t * t * (3 - 2 * t);
const clamp = (v) => Math.min(1, Math.max(0, v));

export function createHero(canvas, { reduced }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  const small = innerWidth < 700;
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, .1, 100);
  camera.position.z = 24;

  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
  scene.environmentIntensity = .35;
  const key = new DirectionalLight(0xffffff, 1.4); key.position.set(-4, 6, 8);
  const blue = new PointLight(0x2f6bff, 260); blue.position.set(7, -2, 5);
  const violet = new PointLight(0x8b6cff, 160); violet.position.set(-7, 4, 2);
  scene.add(key, blue, violet);

  // Voxel layout sampled from the Nublix logo
  const CELL = .125, targets = [];
  const half = LOGO_MASK.length / 2;
  LOGO_MASK.forEach((row, r) => [...row].forEach((c, x) => {
    if (c !== '#') return;
    for (let z = 0; z < 2; z++) targets.push(new Vector3((x - half + .5) * CELL, (half - r - .5) * CELL, (z - .5) * CELL));
  }));
  const group = new Group(); scene.add(group);
  const material = new MeshStandardMaterial({ metalness: .85, roughness: .28 });
  const mesh = new InstancedMesh(new BoxGeometry(.11, .11, .11), material, targets.length);
  const palette = [new Color(0xdfe3f5), new Color(0x555b73), new Color(0x2f6bff), new Color(0x8b6cff)];
  const blocks = targets.map((t, i) => {
    const r = Math.random();
    mesh.setColorAt(i, palette[r < .74 ? 0 : r < .85 ? 1 : r < .94 ? 2 : 3]);
    return { t, from: new Vector3(rand(34), rand(22), rand(16) - 3), spin: new Vector3(rand(8), rand(8), rand(8)), delay: Math.random() * .45, push: new Vector3() };
  });
  group.add(mesh);

  const wire = (geo, color, x, y, z) => {
    const m = new Mesh(geo, new MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: .26 }));
    m.position.set(x, y, z); scene.add(m); return m;
  };
  const shapes = [
    wire(new IcosahedronGeometry(1.1, 0), 0x2f6bff, 0, 0, 0),
    wire(new TorusGeometry(.8, .22, 8, 28), 0x8b6cff, 0, 0, 0),
    wire(new OctahedronGeometry(.7, 0), 0xffffff, 0, 0, 0),
  ];
  const anchors = [[.82, .72, -3], [-.2, .62, -5], [.9, -.15, 1]]; // fractions of half the view

  const pointer = new Vector2(), eased = new Vector2(), ray = new Raycaster(), plane = new Plane(new Vector3(0, 0, 1), 0);
  const hit = new Vector3(), local = new Vector3(), d = new Vector3(), dummy = new Object3D();
  let go = window.__nublixReady === true || reduced; addEventListener('nublix:ready', () => { go = true; });
  let hovering = false, visible = true, scroll = 0, start = null, frame = 0, halfW = 10, halfH = 7;

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z; halfW = halfH * camera.aspect;
    const wide = camera.aspect > 1;
    group.position.set(wide ? halfW * .5 : halfW * .18, wide ? halfH * .16 : halfH * .42, 0);
    group.scale.setScalar(wide ? Math.min(1.05, halfW / 10.5) : Math.min(.8, halfW / 5));
    shapes.forEach((s, i) => s.position.set(anchors[i][0] * halfW, anchors[i][1] * halfH, anchors[i][2]));
    if (reduced) draw(1e6);
  }

  function draw(now) {
    if (go) start ??= now;
    const time = now / 1000;
    const intro = reduced ? 1 : go && start !== null ? clamp((now - start) / 2600) : 0;
    eased.lerp(pointer, .06);
    group.rotation.y = -.22 + eased.x * .35 + (reduced ? 0 : Math.sin(time * .35) * .12) + scroll * 1.2;
    group.rotation.x = .1 - eased.y * .18;
    group.updateMatrixWorld();
    let active = hovering && !reduced;
    if (active) { ray.setFromCamera(pointer, camera); active = !!ray.ray.intersectPlane(plane, hit); }
    if (active) local.copy(group.worldToLocal(hit));
    blocks.forEach((b, i) => {
      const p = smooth(clamp((intro - b.delay) / .55)) * (1 - smooth(clamp(scroll * 1.15 - b.delay * .3)));
      d.set(0, 0, 0);
      if (active) {
        d.set(b.t.x - local.x, b.t.y - local.y, 0);
        const dist = d.length();
        if (dist < 1.5) d.setLength((1.5 - dist) * .8).setZ((1.5 - dist) * 1.1); else d.set(0, 0, 0);
      }
      b.push.lerp(d, .09);
      dummy.position.lerpVectors(b.from, b.t, p).add(b.push);
      if (!reduced) dummy.position.y += Math.sin(time * 1.1 + i) * .025;
      const q = 1 - p;
      dummy.rotation.set(b.spin.x * q + b.push.y * .3, b.spin.y * q + b.push.x * .3, b.spin.z * q);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (!reduced) shapes.forEach((s, i) => {
      s.rotation.x = time * (.14 + i * .05); s.rotation.y = time * (.2 - i * .04);
      s.position.x = anchors[i][0] * halfW - eased.x * (i + 1) * .35;
      s.position.y = anchors[i][1] * halfH + Math.sin(time * .6 + i * 2) * .35 - eased.y * (i + 1) * .25 + scroll * (i + 2) * 2;
    });
    renderer.render(scene, camera);
  }

  const loop = (now) => { frame = requestAnimationFrame(loop); draw(now); };
  const run = () => {
    cancelAnimationFrame(frame);
    if (!reduced && visible && !document.hidden) frame = requestAnimationFrame(loop);
  };
  addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
    hovering = e.pointerType === 'mouse' && e.clientY < r.bottom;
  }, { passive: true });
  addEventListener('scroll', () => { scroll = reduced ? 0 : clamp(scrollY / (canvas.clientHeight || 1)); }, { passive: true });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(canvas);
  document.addEventListener('visibilitychange', run);
  new ResizeObserver(resize).observe(canvas);
  resize(); run();
}
