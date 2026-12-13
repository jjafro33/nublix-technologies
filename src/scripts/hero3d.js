// Hero scene, rendered like a studio shot: HDR bloom, light sweeps, depth-of-field dust and a flowing backdrop.
import {
  WebGLRenderer, Scene, PerspectiveCamera, InstancedMesh, BoxGeometry, MeshStandardMaterial, InstancedBufferAttribute,
  Object3D, Color, Group, PointLight, DirectionalLight, PMREMGenerator, Vector3, Raycaster, Plane, Vector2,
  Mesh, MeshBasicMaterial, IcosahedronGeometry, TorusGeometry, OctahedronGeometry, ShaderMaterial, PlaneGeometry,
  BufferGeometry, Float32BufferAttribute, Points, AdditiveBlending, WebGLRenderTarget, HalfFloatType, ACESFilmicToneMapping,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { LOGO_MASK } from './logo-mask.js';

const rand = (a) => (Math.random() - .5) * a;
const smooth = (t) => t * t * (3 - 2 * t);
const clamp = (v) => Math.min(1, Math.max(0, v));

const BG_FRAG = /* glsl */`
  varying vec2 vUv; uniform float uTime; uniform vec2 uPointer; uniform float uAspect;
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
    return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
  float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++) { v += a*n(p); p *= 2.02; a *= .5; } return v; }
  void main(){
    vec2 p = (vUv - .5) * vec2(uAspect, 1.);
    float t = uTime * .05;
    float f = fbm(p*1.6 + vec2(t, -t*.6));
    float f2 = fbm(p*3.2 - vec2(t*1.3, t) + f);
    vec2 c1 = vec2(.26*uAspect, .04) + (uPointer - .5) * .18;
    vec2 c2 = vec2(-.46*uAspect, -.42);
    vec3 col = vec3(.003, .0035, .008);
    col += vec3(.005, .016, .06) * exp(-dot(p-c1, p-c1) * 3.0) * (.55 + f2);
    col += vec3(.011, .005, .034) * exp(-dot(p-c2, p-c2) * 2.8) * (.5 + f);
    float ray = pow(abs(sin((p.x*.9 + p.y*.6)*9. + f*4. + uTime*.08)), 40.);
    col += vec3(.01, .018, .05) * ray * exp(-dot(p-c1, p-c1) * 1.5) * .4;
    col *= 1. - dot(p, p) * .55;
    gl_FragColor = vec4(col, 1.);
  }`;

const DUST_VERT = /* glsl */`
  attribute float aSize; attribute float aSeed; uniform float uTime; uniform float uScale;
  varying float vA; varying vec3 vC;
  void main(){
    vec3 p = position;
    p.y = mod(p.y + uTime * .35 * (.4 + aSeed) + 13., 26.) - 13.;
    p.x += sin(uTime * .2 + aSeed * 20.) * .6;
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    float dist = -mv.z;
    float coc = abs(dist - 24.) / 24.;
    gl_PointSize = aSize * uScale / max(dist, 1.) * (1. + coc * 4.5);
    vA = .9 / (1. + coc*coc*10.) * smoothstep(1., 4., dist);
    vC = aSeed > .92 ? vec3(1.) : aSeed > .66 ? vec3(.62,.5,1.) : vec3(.35,.58,1.);
    gl_Position = projectionMatrix * mv;
  }`;
const DUST_FRAG = /* glsl */`
  varying float vA; varying vec3 vC;
  void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., .15, r) * vA; gl_FragColor = vec4(vC * a, a); }`;

export function createHero(canvas, { reduced }) {
  const small = innerWidth < 700;
  const renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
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

  // Flowing backdrop (full-screen shader)
  const bgMat = new ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uPointer: { value: new Vector2(.5, .5) }, uAspect: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 1., 1.); }',
    fragmentShader: BG_FRAG,
  });
  const bg = new Mesh(new PlaneGeometry(2, 2), bgMat);
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  // Out-of-focus dust: points blur with distance from the focal plane
  const DUST = small ? 220 : 520;
  const dpos = new Float32Array(DUST * 3), dsize = new Float32Array(DUST), dseed = new Float32Array(DUST);
  for (let i = 0; i < DUST; i++) {
    dpos.set([rand(46), rand(26), -14 + Math.random() * 24], i * 3);
    dsize[i] = .05 + Math.random() * .09; dseed[i] = Math.random();
  }
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute('position', new Float32BufferAttribute(dpos, 3));
  dustGeo.setAttribute('aSize', new Float32BufferAttribute(dsize, 1));
  dustGeo.setAttribute('aSeed', new Float32BufferAttribute(dseed, 1));
  const dustMat = new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uTime: { value: 0 }, uScale: { value: 1000 } }, vertexShader: DUST_VERT, fragmentShader: DUST_FRAG });
  const dust = new Points(dustGeo, dustMat); dust.frustumCulled = false; scene.add(dust);

  // Voxel layout sampled from the Nublix logo
  const CELL = .125, targets = [];
  const half = LOGO_MASK.length / 2;
  LOGO_MASK.forEach((row, r) => [...row].forEach((c, x) => {
    if (c !== '#') return;
    for (let z = 0; z < 2; z++) targets.push(new Vector3((x - half + .5) * CELL, (half - r - .5) * CELL, (z - .5) * CELL));
  }));
  const group = new Group(); scene.add(group);

  // Per-block glow (added as emissive so bloom picks it up)
  const material = new MeshStandardMaterial({ metalness: .85, roughness: .28 });
  material.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aGlow;\nvarying float vGlow;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = aGlow;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGlow;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(.32, .52, 1.) * vGlow * 1.5;');
  };
  const geo = new BoxGeometry(.11, .11, .11);
  const glowAttr = new InstancedBufferAttribute(new Float32Array(targets.length), 1);
  geo.setAttribute('aGlow', glowAttr);
  const mesh = new InstancedMesh(geo, material, targets.length);
  const palette = [new Color(0xdfe3f5), new Color(0x555b73), new Color(0x2f6bff), new Color(0x8b6cff)];
  const SWEEP = .6, sx = Math.cos(SWEEP), sy = Math.sin(SWEEP);
  const blocks = targets.map((t, i) => {
    const r = Math.random(), kind = r < .74 ? 0 : r < .85 ? 1 : r < .94 ? 2 : 3;
    mesh.setColorAt(i, palette[kind]);
    return { t, kind, proj: t.x * sx + t.y * sy, from: new Vector3(rand(34), rand(22), rand(16) - 3), spin: new Vector3(rand(8), rand(8), rand(8)), delay: Math.random() * .45, push: new Vector3() };
  });
  group.add(mesh);

  const wire = (g, color) => { const m = new Mesh(g, new MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: .26 })); scene.add(m); return m; };
  const shapes = [wire(new IcosahedronGeometry(1.1, 0), 0x2f6bff), wire(new TorusGeometry(.8, .22, 8, 28), 0x8b6cff), wire(new OctahedronGeometry(.7, 0), 0xffffff)];
  const anchors = [[.82, .72, -3], [-.2, .62, -5], [.9, -.15, 1]];

  // Post-processing: HDR render target (with MSAA) + bloom
  let composer = null;
  try {
    const target = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: small ? 2 : 4 });
    composer = new EffectComposer(renderer, target);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new Vector2(256, 256), small ? .28 : .34, .5, .92));
    composer.addPass(new OutputPass());
  } catch (err) { composer = null; console.warn('Bloom unavailable:', err.message); }
  const render = () => (composer ? composer.render() : renderer.render(scene, camera));

  const pointer = new Vector2(), eased = new Vector2(), ray = new Raycaster(), plane = new Plane(new Vector3(0, 0, 1), 0);
  const hit = new Vector3(), local = new Vector3(), d = new Vector3(), dummy = new Object3D();
  let go = window.__nublixReady === true || reduced;
  addEventListener('nublix:ready', () => { go = true; });
  let hovering = false, visible = true, scroll = 0, start = null, frame = 0, halfW = 10, halfH = 7;

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    composer?.setSize(w, h);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z; halfW = halfH * camera.aspect;
    dustMat.uniforms.uScale.value = renderer.domElement.height / (2 * Math.tan((camera.fov * Math.PI) / 360));
    bgMat.uniforms.uAspect.value = camera.aspect;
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

    // Slow camera drift, like a slider shot
    camera.position.x = eased.x * .9 + (reduced ? 0 : Math.sin(time * .15) * .4);
    camera.position.y = eased.y * .55;
    camera.position.z = 24 - scroll * 3;
    camera.lookAt(0, 0, 0);
    blue.position.x = 7 + eased.x * 4;
    bgMat.uniforms.uTime.value = reduced ? 3 : time;
    bgMat.uniforms.uPointer.value.set(eased.x * .5 + .5, eased.y * .5 + .5);
    dustMat.uniforms.uTime.value = reduced ? 3 : time;

    group.rotation.y = -.22 + eased.x * .35 + (reduced ? 0 : Math.sin(time * .35) * .12) + scroll * 1.2;
    group.rotation.x = .1 - eased.y * .18;
    group.updateMatrixWorld();
    let active = hovering && !reduced;
    if (active) { ray.setFromCamera(pointer, camera); active = !!ray.ray.intersectPlane(plane, hit); }
    if (active) local.copy(group.worldToLocal(hit));
    const sweepAt = -6 + ((time % 8) / 8) * 18;
    const settled = intro > .97 && !reduced;
    blocks.forEach((b, i) => {
      const p = smooth(clamp((intro - b.delay) / .55)) * (1 - smooth(clamp(scroll * 1.15 - b.delay * .3)));
      d.set(0, 0, 0);
      let glow = Math.sin(Math.PI * p) * .7;            // blocks flare while flying in
      if (active) {
        d.set(b.t.x - local.x, b.t.y - local.y, 0);
        const dist = d.length();
        if (dist < 1.5) { glow += (1 - dist / 1.5) * .8; d.setLength((1.5 - dist) * .8).setZ((1.5 - dist) * 1.1); } else d.set(0, 0, 0);
      }
      if (settled) {
        const k = b.proj - sweepAt;
        glow += Math.exp(-(k * k) / .4) * .45;          // light sweep across the logo
        if (b.kind >= 2) glow += .18 + .12 * Math.sin(time * 2 + i);
      }
      glowAttr.array[i] = glow;
      b.push.lerp(d, .09);
      dummy.position.lerpVectors(b.from, b.t, p).add(b.push);
      if (!reduced) dummy.position.y += Math.sin(time * 1.1 + i) * .025;
      const q = 1 - p;
      dummy.rotation.set(b.spin.x * q + b.push.y * .3, b.spin.y * q + b.push.x * .3, b.spin.z * q);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    glowAttr.needsUpdate = true;
    if (!reduced) shapes.forEach((s, i) => {
      s.rotation.x = time * (.14 + i * .05); s.rotation.y = time * (.2 - i * .04);
      s.position.x = anchors[i][0] * halfW - eased.x * (i + 1) * .35;
      s.position.y = anchors[i][1] * halfH + Math.sin(time * .6 + i * 2) * .35 - eased.y * (i + 1) * .25 + scroll * (i + 2) * 2;
    });
    render();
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
