import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { gsap } from "@/lib/gsap";

/**
 * Scène d'ouverture de l'accueil, entièrement procédurale (aucun fichier 3D à charger) :
 * une cabosse s'ouvre, ses fèves flottent puis se fondent en un ruban de chocolat
 * qui dessine une courbe et prend la forme d'une tablette.
 *
 * Le module ne fait que la 3D. Le texte (slogan) et la sortie vers le site sont
 * orchestrés par IntroOverlay, qui place ses tweens sur les repères de la timeline.
 */

export interface IntroScene {
  timeline: gsap.core.Timeline;
  /** Repères (en secondes) pour caler le texte et la sortie. */
  marks: { slogan: number; end: number };
  dispose: () => void;
}

/* ── Utilitaires ─────────────────────────────────────────────────────── */

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash3(x: number, y: number, z: number) {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
}

function noise3(x: number, y: number, z: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const c = (dx: number, dy: number, dz: number) => hash3(xi + dx, yi + dy, zi + dz);
  return lerp(
    lerp(lerp(c(0, 0, 0), c(1, 0, 0), u), lerp(c(0, 1, 0), c(1, 1, 0), u), v),
    lerp(lerp(c(0, 0, 1), c(1, 0, 1), u), lerp(c(0, 1, 1), c(1, 1, 1), u), v),
    w,
  );
}

function fbm(x: number, y: number, z: number) {
  return noise3(x, y, z) * 0.55 + noise3(x * 2.1, y * 2.1, z * 2.1) * 0.3 + noise3(x * 4.3, y * 4.3, z * 4.3) * 0.15;
}

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Petite texture de grain pour le relief de la cabosse et de la tablette. */
function grainTexture(size: number, scale: number, rand: () => number) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = fbm(x / scale, y / scale, 0.5) * 0.7 + rand() * 0.3;
      const v = Math.round(n * 255);
      const i = (y * size + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function dotTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.45, "rgba(255,255,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function shadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(58,36,24,0.55)");
  g.addColorStop(0.5, "rgba(58,36,24,0.18)");
  g.addColorStop(1, "rgba(58,36,24,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/* ── La cabosse ──────────────────────────────────────────────────────── */

const POD_LEN = 1.75; // demi-longueur
const POD_R = 0.98;

/** Rayon du profil de la cabosse : bout arrondi côté tige, pointe de l'autre. */
function podRadius(u: number) {
  const e = 0.5 + 0.32 * Math.max(u, 0);
  return POD_R * Math.pow(Math.max(0, 1 - u * u), e) * (1 - 0.07 * u);
}

/** Une demi-coque de cabosse, avec ses côtes, ses bosses et ses couleurs. */
function podHalf(phiStart: number) {
  const pts: THREE.Vector2[] = [];
  const N = 72;
  for (let i = 0; i <= N; i++) {
    const u = -1 + (2 * i) / N;
    pts.push(new THREE.Vector2(Math.max(podRadius(u), 0.0005), u * POD_LEN));
  }
  const geo = new THREE.LatheGeometry(pts, 80, phiStart, Math.PI);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);
  const deep = new THREE.Color("#4a1c0b");
  const ochre = new THREE.Color("#a9481a");
  const light = new THREE.Color("#d9862c");
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const r = Math.hypot(x, z);
    const u = y / POD_LEN;
    const phi = Math.atan2(x, z) + 0.22 * u; // côtes légèrement vrillées
    // Dix côtes, avec un sillon plus marqué une fois sur deux.
    const rib = Math.pow(0.5 + 0.5 * Math.cos(10 * phi), 0.7);
    const furrow = Math.pow(0.5 + 0.5 * Math.cos(5 * phi + Math.PI), 6);
    const n = fbm(x * 2.4 + 3, y * 2.4, z * 2.4);
    const warts = Math.max(0, noise3(x * 7, y * 7, z * 7) - 0.66) * 0.14;
    const k = 1 + 0.09 * rib - 0.05 * furrow + 0.035 * (n - 0.5) + warts - 0.04;
    if (r > 1e-4) {
      pos.setX(i, (x / r) * r * k);
      pos.setZ(i, (z / r) * r * k);
    }
    // Couleur : sillons sombres, côtes orangées, reflets ocre, extrémités brunies.
    const ends = smooth(0.55, 1, Math.abs(u));
    const t = clamp01(rib * 0.55 + n * 0.6 - furrow * 0.45);
    tmp.copy(deep).lerp(ochre, t);
    tmp.lerp(light, Math.max(0, n - 0.62) * 1.4 * (1 - ends));
    tmp.lerp(deep, ends * 0.55 + warts * 2.5);
    colors.set([tmp.r, tmp.g, tmp.b], i * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  // L'axe de la cabosse passe à l'horizontale (axe X).
  geo.rotateZ(Math.PI / 2);
  return geo;
}

/** Matière de coque : l'intérieur (faces arrière) prend la couleur crème de la pulpe. */
function podMaterial(bump: THREE.Texture) {
  const mat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.55,
    clearcoat: 0.3,
    clearcoatRoughness: 0.45,
    sheen: 0.12,
    sheenColor: new THREE.Color("#e9a85a"),
    envMapIntensity: 0.55,
    bumpMap: bump,
    bumpScale: 1.2,
    side: THREE.DoubleSide,
    transparent: true,
  });
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <color_fragment>",
      `#include <color_fragment>
       if (!gl_FrontFacing) { diffuseColor.rgb = vec3(0.78, 0.62, 0.42); }`,
    );
  };
  return mat;
}

/* ── Les fèves ───────────────────────────────────────────────────────── */

function beanGeometry() {
  const geo = new THREE.SphereGeometry(1, 30, 20);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    // Un bout plus pointu que l'autre.
    const pinch = 1 - 0.22 * Math.max(0, x) * Math.max(0, x);
    y *= pinch;
    z *= pinch;
    // Sillon central sur une face.
    if (z > 0) z -= 0.16 * Math.exp(-(y * y) / 0.018) * z;
    // Légères irrégularités.
    const n = noise3(x * 3 + 1, y * 3, z * 3) - 0.5;
    x *= 1 + n * 0.05;
    y *= 1 + n * 0.08;
    pos.setXYZ(i, x * 0.34, y * 0.21, z * 0.16);
  }
  geo.computeVertexNormals();
  return geo;
}

/* ── Le ruban de chocolat ────────────────────────────────────────────── */

class Ribbon {
  readonly mesh: THREE.Mesh;
  private readonly geo: THREE.BufferGeometry;
  private readonly S = 220; // pas le long du ruban
  private readonly R = 14; // pas autour de la section
  private readonly frames: { p: THREE.Vector3; n: THREE.Vector3; b: THREE.Vector3 }[] = [];
  private readonly FR = 900;

  constructor(curve: THREE.CatmullRomCurve3, material: THREE.Material) {
    // Repères le long de la courbe par transport parallèle (pas de vrille parasite).
    const tangents: THREE.Vector3[] = [];
    for (let i = 0; i <= this.FR; i++) {
      const t = i / this.FR;
      tangents.push(curve.getTangentAt(t).normalize());
    }
    let n = new THREE.Vector3(0, 1, 0);
    n.sub(tangents[0].clone().multiplyScalar(n.dot(tangents[0]))).normalize();
    for (let i = 0; i <= this.FR; i++) {
      const t = tangents[i];
      if (i > 0) {
        n = n.clone().sub(t.clone().multiplyScalar(n.dot(t))).normalize();
      }
      const b = new THREE.Vector3().crossVectors(t, n).normalize();
      this.frames.push({ p: curve.getPointAt(i / this.FR), n: n.clone(), b });
    }

    const verts = (this.S + 1) * (this.R + 1);
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(verts * 3), 3));
    this.geo.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(verts * 3), 3));
    const idx: number[] = [];
    for (let i = 0; i < this.S; i++) {
      for (let j = 0; j < this.R; j++) {
        const a = i * (this.R + 1) + j;
        const b = (i + 1) * (this.R + 1) + j;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    this.geo.setIndex(idx);
    this.mesh = new THREE.Mesh(this.geo, material);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
  }

  private frameAt(s: number) {
    const f = s * this.FR;
    const i = Math.min(this.FR - 1, Math.floor(f));
    const k = f - i;
    const A = this.frames[i], B = this.frames[i + 1];
    return {
      p: A.p.clone().lerp(B.p, k),
      n: A.n.clone().lerp(B.n, k).normalize(),
      b: A.b.clone().lerp(B.b, k).normalize(),
    };
  }

  /** Redessine la portion visible [tail, head] de la courbe. */
  update(tail: number, head: number, time: number) {
    if (head - tail < 0.004) {
      this.mesh.visible = false;
      return;
    }
    this.mesh.visible = true;
    const pos = this.geo.attributes.position as THREE.BufferAttribute;
    const off = new THREE.Vector3();
    for (let i = 0; i <= this.S; i++) {
      const v = i / this.S;
      const s = tail + (head - tail) * v;
      const { p, n, b } = this.frameAt(s);
      // Extrémités : la tête est arrondie, la queue s'effile.
      const taper = Math.sqrt(clamp01((1 - v) / 0.05)) * smooth(0, 0.22, v);
      const swell = 0.82 + 0.3 * Math.sin(Math.PI * s);
      const w = 0.25 * taper * swell + 0.004;
      const h = 0.075 * taper + 0.004;
      const twist = s * 7.5 + Math.sin(time * 0.9 + s * 6) * 0.35;
      const ct = Math.cos(twist), st = Math.sin(twist);
      // Ondulation lente, comme un liquide en mouvement.
      const wave = Math.sin(s * 14 - time * 2.2) * 0.035;
      for (let j = 0; j <= this.R; j++) {
        const th = (j / this.R) * Math.PI * 2;
        const ex = Math.cos(th) * w, ey = Math.sin(th) * h;
        const a = ex * ct - ey * st;
        const c = ex * st + ey * ct;
        off.copy(n).multiplyScalar(a + wave).addScaledVector(b, c);
        const k = (i * (this.R + 1) + j) * 3;
        pos.array[k] = p.x + off.x;
        pos.array[k + 1] = p.y + off.y;
        pos.array[k + 2] = p.z + off.z;
      }
    }
    pos.needsUpdate = true;
    this.geo.computeVertexNormals();
  }

  dispose() {
    this.geo.dispose();
  }
}

/* ── La tablette ─────────────────────────────────────────────────────── */

function tabletGeometry() {
  const cols = 3, rows = 6;
  const pw = 0.6, ph = 0.56, gap = 0.07;
  const W = cols * pw + (cols - 1) * gap;
  const H = rows * ph + (rows - 1) * gap;
  const parts: THREE.BufferGeometry[] = [];
  const base = new RoundedBoxGeometry(W + 0.2, H + 0.2, 0.2, 4, 0.06);
  base.translate(0, 0, -0.06);
  parts.push(base);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const g = new RoundedBoxGeometry(pw, ph, 0.18, 4, 0.06);
      // Flancs en biais, comme un carré sorti du moule.
      const p = g.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) {
        if (p.getZ(i) > 0) {
          p.setX(i, p.getX(i) * 0.86);
          p.setY(i, p.getY(i) * 0.86);
        }
      }
      g.computeVertexNormals();
      g.translate(-W / 2 + pw / 2 + c * (pw + gap), -H / 2 + ph / 2 + r * (ph + gap), 0.1);
      parts.push(g);
    }
  }
  const merged = mergeGeometries(parts)!;
  parts.forEach((g) => g.dispose());
  return merged;
}

/* ── La scène ────────────────────────────────────────────────────────── */

export function createIntroScene(canvas: HTMLCanvasElement): IntroScene {
  const rand = mulberry32(7);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  const mobile = window.matchMedia("(max-width: 48rem)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.75 : 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.75;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const camTarget = new THREE.Vector3(0, 0.15, 0);

  // Éclairage de studio : une clé chaude, un contre-jour doré, un débouché doux.
  const key = new THREE.DirectionalLight("#fff1dc", 2.4);
  key.position.set(-4, 5, 6);
  const rim = new THREE.DirectionalLight("#ffd9a8", 2.2);
  rim.position.set(5, 2.5, -5);
  const fill = new THREE.HemisphereLight("#fffaf0", "#cdb898", 0.7);
  scene.add(key, rim, fill);

  // Mise en page selon l'orientation de l'écran.
  let sx = 1, sy = 1;
  const layout = () => {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    const aspect = w / h;
    const portrait = aspect < 0.9;
    sx = portrait ? 0.6 : 1;
    sy = portrait ? 1.3 : 1;
    const needW = portrait ? 4.6 : 7.4;
    const needH = portrait ? 7.4 : 5.6;
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const dist = Math.max(needH / (2 * tan), needW / (2 * tan * aspect));
    camera.aspect = aspect;
    camera.userData.dist = dist;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };

  const disposables: { dispose: () => void }[] = [envRT, pmrem];
  const track = <T extends { dispose: () => void }>(o: T) => (disposables.push(o), o);

  /* Cabosse */
  const bump = track(grainTexture(256, 18, rand));
  bump.repeat.set(3, 2);
  const pod = new THREE.Group();
  const lidMat = track(podMaterial(bump));
  const baseMat = track(podMaterial(bump));
  const lidGeo = track(podHalf(0));
  const baseGeo = track(podHalf(Math.PI));
  // Le couvercle pivote autour d'une charnière à l'arrière de la cabosse.
  const hinge = new THREE.Group();
  hinge.position.set(0, 0, -POD_R * 0.92);
  const lid = new THREE.Mesh(lidGeo, lidMat);
  lid.position.set(0, 0, POD_R * 0.92);
  hinge.add(lid);
  const base = new THREE.Mesh(baseGeo, baseMat);
  const stemMat = track(new THREE.MeshStandardMaterial({ color: "#5b4425", roughness: 0.8, transparent: true }));
  const stem = new THREE.Mesh(track(new THREE.CylinderGeometry(0.07, 0.1, 0.42, 12)), stemMat);
  stem.rotation.z = Math.PI / 2;
  stem.position.set(-POD_LEN * 1.02 - 0.12, 0, 0);
  pod.add(hinge, base, stem);
  scene.add(pod);

  /* Fèves, rangées dans la cabosse autour de l'axe */
  const beanGeo = track(beanGeometry());
  const beanMats = ["#5a2e1c", "#6b3a22", "#4c2618"].map((c) =>
    track(new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.35, bumpMap: bump, bumpScale: 0.6 })),
  );
  interface Bean { holder: THREE.Object3D; mesh: THREE.Mesh; spin: THREE.Vector3; phase: number; t: number }
  const beans: Bean[] = [];
  const COLS = 6, RING = 5;
  for (let c = 0; c < COLS; c++) {
    const x = -1.18 + (2.36 * c) / (COLS - 1);
    const ring = podRadius(-x / POD_LEN) * 0.47;
    const s = 0.72 + 0.4 * (podRadius(-x / POD_LEN) / POD_R);
    for (let k = 0; k < RING; k++) {
      const a = (k / RING) * Math.PI * 2 + c * 0.63;
      const dir = new THREE.Vector3(0, Math.cos(a), Math.sin(a));
      const holder = new THREE.Object3D();
      holder.position.set(x, 0, 0).addScaledVector(dir, ring);
      holder.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir);
      holder.rotateX(rand() * Math.PI);
      holder.scale.setScalar(s * 0.92);
      const mesh = new THREE.Mesh(beanGeo, beanMats[(c + k) % 3]);
      holder.add(mesh);
      pod.add(holder);
      beans.push({
        holder,
        mesh,
        spin: new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(2.2),
        phase: rand() * Math.PI * 2,
        t: 0,
      });
    }
  }

  /* Ruban : une courbe ample qui s'enroule vers le centre, où naît la tablette */
  const ribbonPts = [
    [-2.9, -0.3, 0.5], [-2.0, 1.25, -0.3], [-0.5, 1.75, 0.4], [1.3, 1.25, -0.2], [2.5, 0.1, 0.3],
    [1.9, -1.35, -0.4], [0.2, -1.6, 0.5], [-1.15, -0.7, 0.2], [-0.7, 0.45, -0.2], [0.15, 0.55, 0.1], [0, 0.05, 0],
  ];
  const ribbonMat = track(
    new THREE.MeshPhysicalMaterial({
      color: "#3a1a0e",
      roughness: 0.2,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      sheen: 0.3,
      sheenColor: new THREE.Color("#a86a3c"),
    }),
  );
  let curve: THREE.CatmullRomCurve3;
  let ribbon: Ribbon | null = null;
  const buildRibbon = () => {
    curve = new THREE.CatmullRomCurve3(ribbonPts.map(([x, y, z]) => new THREE.Vector3(x * sx, y * sy, z)), false, "catmullrom", 0.5);
    if (ribbon) {
      scene.remove(ribbon.mesh);
      ribbon.dispose();
    }
    const r = new Ribbon(curve, ribbonMat);
    scene.add(r.mesh);
    ribbon = r;
  };

  /* Tablette */
  const tabletMat = track(
    new THREE.MeshPhysicalMaterial({
      color: "#120603",
      roughness: 0.1,
      envMapIntensity: 0.5,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      bumpMap: bump,
      bumpScale: 0.15,
    }),
  );
  const tablet = new THREE.Mesh(track(tabletGeometry()), tabletMat);
  const tabletPivot = new THREE.Group();
  tabletPivot.add(tablet);
  tabletPivot.scale.setScalar(0.001);
  tabletPivot.visible = false;
  scene.add(tabletPivot);

  /* Touches dorées : un fil d'or qui se trace et quelques poussières */
  const ringPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 256; i++) {
    const a = (i / 256) * Math.PI * 2 + Math.PI / 2;
    ringPts.push(new THREE.Vector3(Math.cos(a), Math.sin(a), 0));
  }
  const ringGeo = track(new THREE.BufferGeometry().setFromPoints(ringPts));
  ringGeo.setDrawRange(0, 0);
  const ringMat = track(new THREE.LineBasicMaterial({ color: "#b48c56", transparent: true, opacity: 0.75 }));
  const ring = new THREE.Line(ringGeo, ringMat);
  scene.add(ring);

  const DUST = 70;
  const dustPos = new Float32Array(DUST * 3);
  const dustSeed = new Float32Array(DUST);
  for (let i = 0; i < DUST; i++) {
    dustPos.set([(rand() - 0.5) * 8, (rand() - 0.5) * 6, (rand() - 0.5) * 3], i * 3);
    dustSeed[i] = rand() * 10;
  }
  const dustGeo = track(new THREE.BufferGeometry());
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dotTex = track(dotTexture());
  const dustMat = track(
    new THREE.PointsMaterial({ color: "#b48c56", size: 0.045, map: dotTex, transparent: true, opacity: 0, depthWrite: false }),
  );
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  /* Ombre de contact, très douce */
  const shadowTex = track(shadowTexture());
  const shadowMat = track(new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0 }));
  const shadow = new THREE.Mesh(track(new THREE.PlaneGeometry(1, 1)), shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  scene.add(shadow);

  /* État animé par la timeline, lu à chaque image */
  const st = {
    dolly: 1.08,
    float: 0, // amplitude de la flottaison des fèves
    spin: 0,
    head: 0,
    tail: 0,
    sweep: 0, // balayage de la lumière sur la tablette
    ring: 0,
    tabletSpin: 0,
  };

  const place = () => {
    layout();
    buildRibbon();
    const portrait = sx < 1;
    pod.position.set(0, portrait ? 0.3 : 0.05, 0);
    pod.scale.setScalar(portrait ? 0.82 : 1);
    tablet.position.set(0, 0, 0);
    tabletPivot.position.set(0, portrait ? 0.7 : 0.55, 0);
    ring.position.copy(tabletPivot.position).add(new THREE.Vector3(0, 0, -0.6));
    ring.scale.setScalar(portrait ? 1.85 : 2.05);
    shadow.position.set(0, portrait ? -2.6 : -2.1, 0);
    shadow.scale.set(portrait ? 3 : 4, portrait ? 1.6 : 2, 1);
  };
  place();

  /* Positions de flottaison des fèves, puis leur place sur le ruban */
  const floatTargets = beans.map(() =>
    new THREE.Vector3((rand() - 0.5) * 5.2, (rand() - 0.35) * 3.4, (rand() - 0.5) * 1.8),
  );
  // Ordre d'arrivée sur le ruban : selon la position de chaque fève autour du centre.
  const order = floatTargets
    .map((p, i) => ({ i, a: Math.atan2(p.y, p.x) }))
    .sort((a, b) => b.a - a.a);
  order.forEach(({ i }, rank) => {
    beans[i].t = 0.04 + (rank / (beans.length - 1)) * 0.6;
  });

  /* ── Timeline (≈ 7 s jusqu'au slogan) ── */
  const tl = gsap.timeline({ paused: true });
  const P = pod.rotation;
  P.set(0.5, -1.25, 0.1);
  pod.scale.multiplyScalar(0.86);
  const podScale = pod.scale.x / 0.86;

  tl.to(st, { dolly: 1, duration: 7.4, ease: "sine.inOut" }, 0)
    .to(pod.scale, { x: podScale, y: podScale, z: podScale, duration: 1.6, ease: "expo.out" }, 0)
    .to(P, { y: -0.32, duration: 1.8, ease: "power3.out" }, 0)
    .to(shadowMat, { opacity: 0.5, duration: 1.2 }, 0.1)
    .to(dustMat, { opacity: 0.55, duration: 2 }, 0.3)
    // La cabosse s'ouvre.
    .to(hinge.rotation, { x: -2.05, duration: 1.3, ease: "power3.inOut" }, 0.95)
    .to(P, { x: 0.82, duration: 1.3, ease: "power2.inOut" }, 0.95)
    .to(hinge.position, { y: 0.9, z: -2.2, duration: 1.4, ease: "power2.in" }, 1.75)
    // Une fois invisibles, les demi-coques ne doivent plus masquer le reste (tampon de profondeur).
    .to(lidMat, { opacity: 0, duration: 0.7, ease: "power1.in", onComplete: () => void (hinge.visible = false) }, 2.05)
    // Les fèves se détachent et flottent.
    .call(() => beans.forEach((b) => scene.attach(b.holder)), undefined, 1.85)
    .to(st, { float: 1, spin: 1, duration: 1.2, ease: "sine.inOut" }, 1.85)
    .to(base.position, { y: -0.9, duration: 1.2, ease: "power2.in" }, 2.15)
    .to([baseMat, stemMat], {
      opacity: 0,
      duration: 0.8,
      ease: "power1.in",
      onComplete: () => void ((base.visible = false), (stem.visible = false)),
    }, 2.35)
    .to(shadowMat, { opacity: 0.18, duration: 1 }, 2.4);

  beans.forEach((b, i) => {
    const target = floatTargets[i];
    tl.to(b.holder.position, { x: target.x * sx, y: target.y * sy + (sx < 1 ? 0.2 : 0), z: target.z, duration: 1.6, ease: "power2.out" }, 1.9 + i * 0.018);
  });

  // Les fèves rejoignent la courbe et s'y fondent, le ruban se dessine.
  const HEAD0 = 3.45, HEAD_DUR = 1.45;
  tl.to(st, { head: 1, duration: HEAD_DUR, ease: "power1.inOut" }, HEAD0);
  beans.forEach((b) => {
    const reach = HEAD0 + b.t * HEAD_DUR;
    const holder = b.holder;
    const proxy = { k: 0 };
    let from: THREE.Vector3 | null = null;
    tl.to(
      proxy,
      {
        k: 1,
        duration: Math.max(0.5, reach - 3.0),
        ease: "power2.inOut",
        onStart: () => {
          from = holder.position.clone();
        },
        onUpdate: () => {
          if (!from) from = holder.position.clone();
          holder.position.lerpVectors(from, curve.getPointAt(b.t), proxy.k);
        },
      },
      3.0,
    ).to(holder.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 0.22, ease: "power2.in" }, reach - 0.06);
  });

  // Le ruban s'enroule et se résorbe dans la tablette qui prend forme.
  const TABLET0 = 4.75;
  tl.to(st, { tail: 1, duration: 1.05, ease: "power2.in" }, 4.45)
    .set(tabletPivot, { visible: true }, TABLET0)
    .to(tabletPivot.scale, { x: 0.74, y: 0.74, z: 0.74, duration: 1.3, ease: "expo.out" }, TABLET0)
    .fromTo(tabletPivot.rotation, { x: 1.2, y: -2.4, z: 0.7 }, { x: -0.5, y: 0.62, z: -0.16, duration: 1.6, ease: "expo.out" }, TABLET0)
    .to(st, { float: 0, spin: 0, duration: 0.6 }, TABLET0)
    // Le chocolat fige : du brillant liquide au satiné.
    .to(tabletMat, { roughness: 0.36, clearcoat: 0.4, clearcoatRoughness: 0.2, duration: 1.4, ease: "power1.inOut" }, TABLET0 + 0.45)
    .to(shadowMat, { opacity: 0.42, duration: 1 }, TABLET0 + 0.2)
    // Balayage de lumière et fil d'or.
    .to(st, { sweep: 1, duration: 1.8, ease: "power2.inOut" }, 5.25)
    .to(st, { ring: 1, duration: 1.6, ease: "power2.inOut" }, 5.6)
    .to(st, { tabletSpin: 1, duration: 3, ease: "none" }, 6);

  const marks = { slogan: 5.85, end: 7.4 };

  /* Boucle de rendu */
  const timer = new THREE.Timer();
  const onResize = () => place();
  window.addEventListener("resize", onResize);

  renderer.setAnimationLoop(() => {
    timer.update();
    const dt = Math.min(timer.getDelta(), 0.05);
    const t = timer.getElapsed();

    const dist = (camera.userData.dist as number) * st.dolly;
    camera.position.set(Math.sin(t * 0.15) * 0.25, 1.1 + Math.sin(t * 0.2) * 0.08, dist);
    camera.lookAt(camTarget);

    for (const b of beans) {
      b.mesh.position.y = Math.sin(t * 1.3 + b.phase) * 0.07 * st.float;
      b.mesh.position.x = Math.cos(t * 0.9 + b.phase) * 0.04 * st.float;
      b.mesh.rotation.x += b.spin.x * dt * st.spin;
      b.mesh.rotation.y += b.spin.y * dt * st.spin;
      b.mesh.rotation.z += b.spin.z * dt * st.spin;
    }

    ribbon?.update(st.tail, st.head, t);

    tablet.rotation.y = Math.sin(st.tabletSpin * Math.PI * 0.5) * 0.12;
    tablet.position.y = Math.sin(t * 0.8) * 0.04;
    key.position.set(-5 + st.sweep * 9, 5 - st.sweep * 1.5, 6);
    ringGeo.setDrawRange(0, Math.floor(st.ring * 257));

    const dp = dustGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < DUST; i++) {
      dp.array[i * 3 + 1] += Math.sin(t * 0.3 + dustSeed[i]) * 0.0009;
      dp.array[i * 3] += Math.cos(t * 0.25 + dustSeed[i]) * 0.0007;
    }
    dp.needsUpdate = true;

    renderer.render(scene, camera);
  });

  return {
    timeline: tl,
    marks,
    dispose: () => {
      tl.kill();
      renderer.setAnimationLoop(null);
      window.removeEventListener("resize", onResize);
      ribbon?.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    },
  };
}
