/**
 * AMPUL // Cosmic Gene Universe WebGL Engine (v7.0 — Victory Artwork Edition)
 * Visual Mastery Upgrades:
 *  - Seamless Tapered-End Fresnel Plasma DNA Ribbons (zero blunt caps, flowing transcription pulses)
 *  - Curved Harmonic Hydrogen-Bond Arcs + Complementary Base-Pair Crystal Doublets
 *  - 2 Distant Tilted Spiral Galaxies + 36 4-Point Diffraction Herald Stars + Shallow-DOF Foreground Bokeh
 *  - 4-Octave JWST Domain-Warped FBM Nebula Vault + Dynamic HDR UnrealBloomPass
 *  - Continuous 2,600-Star Quantum Story River + Dyson Capsid + Engraved GLSL Clinical Astrolabe
 *  - Pearl Silk Harmonic Wave Horizon + Interactive Benchmark-Reactive Monolith
 *  - Optical Lens Entry Rush + Live 3D->2D Spatial Anchor Projections
 */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { EffectComposer } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/postprocessing/UnrealBloomPass.js';

const NOOP = {
  ready: false,
  bloom: false,
  triggerShock: () => false,
  setProgress: () => {},
  nudgeOrbit: () => {},
  emitPulse: () => {},
  setBenchmarkMood: () => {},
  getProjectedAnchors: () => ({}),
  getTelemetry: () => ({ fps: 0, tier: 'STATIC', dpr: 1, bloom: false })
};

(function bootUniverseV7() {
  const canvas = document.getElementById('gene-world-canvas');
  if (!canvas) {
    window.AMPUL_WORLD = NOOP;
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    console.warn('WebGL unavailable:', err);
    window.AMPUL_WORLD = NOOP;
    return;
  }

  const W = window.innerWidth;
  const H = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(W, H);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  const initialBg = new THREE.Color(0x01030a);
  scene.background = initialBg.clone();
  scene.fog = new THREE.FogExp2(0x01030a, 0.0068);

  const camera = new THREE.PerspectiveCamera(52, W / H, 0.1, 1400);

  let composer = null;
  let bloomPass = null;
  try {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    bloomPass = new UnrealBloomPass(new THREE.Vector2(W, H), 0.68, 0.52, 0.45);
    composer.addPass(bloomPass);
  } catch (e) {
    composer = null;
  }

  // ---------------------------------------------------------------------------
  // SHARED 4-OCTAVE FBM NOISE CHUNK
  // ---------------------------------------------------------------------------
  const GLSL_NOISE = `
    float hash3(vec3 p) {
      p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
      p *= 17.0;
      return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
    }
    float vnoise(vec3 x) {
      vec3 i = floor(x);
      vec3 f = fract(x);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(mix(hash3(i + vec3(0,0,0)), hash3(i + vec3(1,0,0)), f.x),
            mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
        mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
            mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y),
        f.z
      );
    }
    float fbm(vec3 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        v += a * vnoise(p);
        p = p * 2.04 + vec3(1.9, 8.7, 4.1);
        a *= 0.5;
      }
      return v;
    }
  `;

  // ---------------------------------------------------------------------------
  // SHADER 1: HIGH-CONTRAST JWST DEEP-SPACE NEBULA VAULT
  // ---------------------------------------------------------------------------
  const cosmosUniforms = {
    uTime: { value: 0 },
    uDaylight: { value: 0 },
    uShock: { value: 0 }
  };

  const cosmosDomeMat = new THREE.ShaderMaterial({
    uniforms: cosmosUniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uDaylight;
      uniform float uShock;
      varying vec3 vDir;
      ${GLSL_NOISE}

      void main() {
        vec3 q = vDir * 2.9 + vec3(uTime * 0.011, -uTime * 0.007, uTime * 0.009);
        float f1 = fbm(q);
        float f2 = fbm(q + vec3(f1 * 2.2, -f1 * 1.4, f1 * 1.8));
        float ridge = pow(smoothstep(0.42, 0.88, f2), 2.4);
        float pillar = smoothstep(0.26, 0.74, f1);
        float band = exp(-abs(vDir.y + vDir.x * 0.34) * 3.1);

        vec3 abyssVoid = vec3(0.002, 0.005, 0.018);
        vec3 oiiiCyan = vec3(0.02, 0.28, 0.46);
        vec3 ultraviolet = vec3(0.18, 0.06, 0.36);
        vec3 carinaRose = vec3(0.38, 0.07, 0.22);
        vec3 stellarAmber = vec3(0.50, 0.29, 0.09);

        vec3 cloudCol = mix(ultraviolet, oiiiCyan, smoothstep(0.3, 0.75, f1));
        cloudCol = mix(cloudCol, mix(carinaRose, stellarAmber, smoothstep(0.5, 0.86, f2)), smoothstep(0.48, 0.84, f2));

        vec3 deepCosmos = mix(abyssVoid, cloudCol, ridge * (0.34 + 0.66 * band));
        deepCosmos *= (0.45 + 0.65 * pillar);

        // Act IV-V Sovereign Astral Sapphire Sanctuary (keeps Deep Cosmos & Stars Alive!)
        vec3 astralNavy = vec3(0.012, 0.024, 0.075);
        vec3 astralSapphire = vec3(0.03, 0.22, 0.48);
        vec3 astralGold = vec3(0.36, 0.24, 0.08);
        vec3 sanctumCosmos = mix(astralNavy, mix(astralSapphire, astralGold, pillar), ridge * 0.72);

        vec3 col = mix(deepCosmos, sanctumCosmos, uDaylight);
        vec3 shockFlare = vec3(0.64, 0.04, 0.14);
        col = mix(col, shockFlare, uShock * ridge * (1.0 - uDaylight) * 0.86);

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });

  const cosmosDome = new THREE.Mesh(new THREE.SphereGeometry(520, 48, 32), cosmosDomeMat);
  scene.add(cosmosDome);

  // ---------------------------------------------------------------------------
  // SHADER 2: STARFIELDS, HERALD DIFFRACTION STARS & SHALLOW-DOF BOKEH
  // ---------------------------------------------------------------------------
  const starUniforms = {
    uTime: { value: 0 },
    uDaylight: { value: 0 },
    uShock: { value: 0 },
    uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    uMouse: { value: new THREE.Vector2(0, 0) }
  };

  function createPointStarMaterial(baseSize, dayFade, opacityScale = 1.0, softBokeh = false) {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: starUniforms.uTime,
        uDaylight: starUniforms.uDaylight,
        uShock: starUniforms.uShock,
        uPixelRatio: starUniforms.uPixelRatio,
        uMouse: starUniforms.uMouse,
        uBaseSize: { value: baseSize },
        uDayFade: { value: dayFade },
        uOpacityScale: { value: opacityScale },
        uSoft: { value: softBokeh ? 1.0 : 0.0 }
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute float aSize;
        attribute float aPhase;
        attribute vec3 aColor;
        uniform float uTime;
        uniform float uPixelRatio;
        uniform float uBaseSize;
        uniform vec2 uMouse;
        varying vec3 vColor;
        varying float vTwinkle;
        varying float vMouseGlow;
        void main() {
          vColor = aColor;
          vTwinkle = 0.66 + 0.34 * sin(uTime * 2.3 + aPhase);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vec4 clipPos = projectionMatrix * mvPos;
          vec2 ndc = clipPos.xy / max(clipPos.w, 0.001);
          vMouseGlow = exp(-length(ndc - uMouse) * 4.2);
          float boost = 1.0 + vMouseGlow * 0.55;
          gl_PointSize = clamp((uBaseSize * aSize * vTwinkle * boost * uPixelRatio) / max(-mvPos.z, 1.6), 1.4, 58.0);
          gl_Position = clipPos;
        }
      `,
      fragmentShader: `
        uniform float uDaylight;
        uniform float uShock;
        uniform float uDayFade;
        uniform float uOpacityScale;
        uniform float uSoft;
        varying vec3 vColor;
        varying float vTwinkle;
        varying float vMouseGlow;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float core = uSoft > 0.5 ? smoothstep(0.5, 0.0, d) : smoothstep(0.45, 0.02, d);
          float halo = pow(1.0 - d * 2.0, uSoft > 0.5 ? 1.4 : 2.8);
          vec3 col = mix(vColor, vec3(1.0, 0.88, 0.55), vMouseGlow * 0.65);
          col = mix(col, vec3(1.0, 0.25, 0.42), uShock * 0.55);
          col = mix(col, vec3(0.65, 0.90, 1.0), uDaylight * 0.35);
          float alpha = (core * 0.85 + halo * 0.42) * (vTwinkle + vMouseGlow * 0.3) * (1.0 - uDaylight * 0.15) * uOpacityScale;
          gl_FragColor = vec4(col + vec3(core * (1.0 - uSoft) * 0.3), clamp(alpha, 0.0, 1.0));
        }
      `
    });
  }

  const flareStarMat = new THREE.ShaderMaterial({
    uniforms: starUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float aSize;
      attribute float aPhase;
      attribute vec3 aColor;
      uniform float uTime;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vTwinkle;
      void main() {
        vColor = aColor;
        vTwinkle = 0.82 + 0.18 * sin(uTime * 1.9 + aPhase);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp((210.0 * aSize * vTwinkle * uPixelRatio) / max(-mvPos.z, 3.0), 14.0, 108.0);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform float uDaylight;
      varying vec3 vColor;
      varying float vTwinkle;
      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float d = length(uv);
        if (d > 0.5) discard;
        float spikeH = exp(-abs(uv.y) * 36.0) * exp(-abs(uv.x) * 6.5);
        float spikeV = exp(-abs(uv.x) * 36.0) * exp(-abs(uv.y) * 6.5);
        float core = exp(-d * 13.5);
        float lum = clamp(core + (spikeH + spikeV) * 0.9, 0.0, 1.0);
        vec3 col = mix(vColor, vec3(1.0), core * 0.88);
        gl_FragColor = vec4(col, lum * vTwinkle * (1.0 - uDaylight * 0.15));
      }
    `
  });

  const specCols = [
    new THREE.Color(0x93c5fd),
    new THREE.Color(0xfef08a),
    new THREE.Color(0xf9a8d4),
    new THREE.Color(0x67e8f9),
    new THREE.Color(0xffffff)
  ];

  // 3,400 Deep Spectral Stars
  const bgStarCount = 3400;
  const bgPos = new Float32Array(bgStarCount * 3);
  const bgCol = new Float32Array(bgStarCount * 3);
  const bgSize = new Float32Array(bgStarCount);
  const bgPhase = new Float32Array(bgStarCount);
  for (let i = 0; i < bgStarCount; i++) {
    const i3 = i * 3;
    const r = 12 + Math.random() * 115;
    const th = Math.random() * Math.PI * 2;
    bgPos[i3] = Math.cos(th) * r;
    bgPos[i3 + 1] = Math.sin(th) * r;
    bgPos[i3 + 2] = 65 - Math.random() * 390;
    const sc = specCols[i % specCols.length];
    bgCol[i3] = sc.r; bgCol[i3 + 1] = sc.g; bgCol[i3 + 2] = sc.b;
    bgSize[i] = 0.5 + Math.random() * 1.7;
    bgPhase[i] = Math.random() * 6.283;
  }
  const bgGeo = new THREE.BufferGeometry();
  bgGeo.setAttribute('position', new THREE.BufferAttribute(bgPos, 3));
  bgGeo.setAttribute('aColor', new THREE.BufferAttribute(bgCol, 3));
  bgGeo.setAttribute('aSize', new THREE.BufferAttribute(bgSize, 1));
  bgGeo.setAttribute('aPhase', new THREE.BufferAttribute(bgPhase, 1));
  const bgStarField = new THREE.Points(bgGeo, createPointStarMaterial(36.0, 0.92));
  scene.add(bgStarField);

  // 36 Diffraction-Spike Herald Stars
  const heraldCount = 36;
  const hPos = new Float32Array(heraldCount * 3);
  const hCol = new Float32Array(heraldCount * 3);
  const hSize = new Float32Array(heraldCount);
  const hPhase = new Float32Array(heraldCount);
  for (let i = 0; i < heraldCount; i++) {
    const i3 = i * 3;
    const r = 15 + Math.random() * 52;
    const th = Math.random() * Math.PI * 2;
    hPos[i3] = Math.cos(th) * r;
    hPos[i3 + 1] = Math.sin(th) * r * 0.72;
    hPos[i3 + 2] = 24 - Math.random() * 270;
    const sc = specCols[i % specCols.length];
    hCol[i3] = sc.r; hCol[i3 + 1] = sc.g; hCol[i3 + 2] = sc.b;
    hSize[i] = 0.8 + Math.random() * 0.95;
    hPhase[i] = Math.random() * 6.283;
  }
  const hGeo = new THREE.BufferGeometry();
  hGeo.setAttribute('position', new THREE.BufferAttribute(hPos, 3));
  hGeo.setAttribute('aColor', new THREE.BufferAttribute(hCol, 3));
  hGeo.setAttribute('aSize', new THREE.BufferAttribute(hSize, 1));
  hGeo.setAttribute('aPhase', new THREE.BufferAttribute(hPhase, 1));
  scene.add(new THREE.Points(hGeo, flareStarMat));

  // 180 Foreground Shallow-DOF Tactile Micro-Bokeh Dust Motes
  const bokehCount = 180;
  const bkPos = new Float32Array(bokehCount * 3);
  const bkCol = new Float32Array(bokehCount * 3);
  const bkSize = new Float32Array(bokehCount);
  const bkPhase = new Float32Array(bokehCount);
  for (let i = 0; i < bokehCount; i++) {
    const i3 = i * 3;
    bkPos[i3] = (Math.random() - 0.5) * 26;
    bkPos[i3 + 1] = (Math.random() - 0.5) * 16;
    bkPos[i3 + 2] = 44 - Math.random() * 270;
    const sc = specCols[i % specCols.length];
    bkCol[i3] = sc.r; bkCol[i3 + 1] = sc.g; bkCol[i3 + 2] = sc.b;
    bkSize[i] = 1.4 + Math.random() * 2.2;
    bkPhase[i] = Math.random() * 6.283;
  }
  const bkGeo = new THREE.BufferGeometry();
  bkGeo.setAttribute('position', new THREE.BufferAttribute(bkPos, 3));
  bkGeo.setAttribute('aColor', new THREE.BufferAttribute(bkCol, 3));
  bkGeo.setAttribute('aSize', new THREE.BufferAttribute(bkSize, 1));
  bkGeo.setAttribute('aPhase', new THREE.BufferAttribute(bkPhase, 1));
  const bokehField = new THREE.Points(bkGeo, createPointStarMaterial(92.0, 0.82, 0.24, true));
  scene.add(bokehField);

  // ---------------------------------------------------------------------------
  // 2 DISTANT ROTATING SPIRAL GALAXIES FOR ASTRONOMICAL SCALE
  // ---------------------------------------------------------------------------
  function buildDistantGalaxy(pos, rotEuler, radius, count, colInHex, colOutHex) {
    const gPos = new Float32Array(count * 3);
    const gCol = new Float32Array(count * 3);
    const gSize = new Float32Array(count);
    const gPhase = new Float32Array(count);
    const cIn = new THREE.Color(colInHex);
    const cOut = new THREE.Color(colOutHex);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const arm = (i % 2) * Math.PI;
      const r = Math.pow(Math.random(), 0.9) * radius;
      const th = arm + r * 0.55 + (Math.random() - 0.5) * 0.65;
      gPos[i3] = Math.cos(th) * r;
      gPos[i3 + 1] = (Math.random() - 0.5) * 1.1 * (1.0 - r / (radius * 1.1));
      gPos[i3 + 2] = Math.sin(th) * r;
      const mc = new THREE.Color().copy(cIn).lerp(cOut, r / radius);
      gCol[i3] = mc.r; gCol[i3 + 1] = mc.g; gCol[i3 + 2] = mc.b;
      gSize[i] = 0.7 + Math.random() * 1.4;
      gPhase[i] = Math.random() * 6.283;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(gPos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(gCol, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(gSize, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(gPhase, 1));
    const pts = new THREE.Points(geo, createPointStarMaterial(48.0, 0.9, 0.72));
    pts.position.copy(pos);
    pts.rotation.copy(rotEuler);
    scene.add(pts);
    return pts;
  }

  const distGalaxy1 = buildDistantGalaxy(new THREE.Vector3(-28, 16, -72), new THREE.Euler(0.9, 0.3, 0.4), 16, 1100, 0xfde047, 0x60a5fa);
  const distGalaxy2 = buildDistantGalaxy(new THREE.Vector3(32, -14, -180), new THREE.Euler(1.1, -0.4, -0.3), 18, 1100, 0xf472b6, 0x34d399);

  // ---------------------------------------------------------------------------
  // CONTINUOUS QUANTUM STORY RIVER (2,600 PARTICLES INVENTION -> APPROVAL)
  // ---------------------------------------------------------------------------
  const riverPathCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(3.4, -0.3, 34),
    new THREE.Vector3(1.5, 0.4, -20),
    new THREE.Vector3(-2.6, 0.2, -88),
    new THREE.Vector3(0.0, -0.8, -125),
    new THREE.Vector3(2.4, 0.2, -165),
    new THREE.Vector3(0.6, 0.4, -205),
    new THREE.Vector3(0.0, 0.6, -245)
  ]);

  const cCyan = new THREE.Color(0x38bdf8);
  const cGold = new THREE.Color(0xfbbf24);
  const cMagenta = new THREE.Color(0xe879f9);
  const cEmerald = new THREE.Color(0x34d399);

  const riverCount = 2600;
  const rvPos = new Float32Array(riverCount * 3);
  const rvCol = new Float32Array(riverCount * 3);
  const rvSize = new Float32Array(riverCount);
  const rvPhase = new Float32Array(riverCount);
  for (let i = 0; i < riverCount; i++) {
    const i3 = i * 3;
    const t = i / riverCount;
    const pt = riverPathCurve.getPointAt(t);
    const spiralAng = t * 52.0 + (i % 5);
    const spiralRad = 0.35 + Math.random() * 2.1;
    rvPos[i3] = pt.x + Math.cos(spiralAng) * spiralRad;
    rvPos[i3 + 1] = pt.y + Math.sin(spiralAng) * spiralRad * 0.72;
    rvPos[i3 + 2] = pt.z + (Math.random() - 0.5) * 2.0;

    let col = new THREE.Color().copy(cCyan);
    if (t < 0.35) col.lerp(cEmerald, t / 0.35);
    else if (t < 0.7) col.copy(cEmerald).lerp(cGold, (t - 0.35) / 0.35);
    else col.copy(cGold).lerp(cCyan, (t - 0.7) / 0.3);
    rvCol[i3] = col.r; rvCol[i3 + 1] = col.g; rvCol[i3 + 2] = col.b;
    rvSize[i] = 0.6 + Math.random() * 1.4;
    rvPhase[i] = Math.random() * 6.283;
  }
  const riverGeo = new THREE.BufferGeometry();
  riverGeo.setAttribute('position', new THREE.BufferAttribute(rvPos, 3));
  riverGeo.setAttribute('aColor', new THREE.BufferAttribute(rvCol, 3));
  riverGeo.setAttribute('aSize', new THREE.BufferAttribute(rvSize, 1));
  riverGeo.setAttribute('aPhase', new THREE.BufferAttribute(rvPhase, 1));
  scene.add(new THREE.Points(riverGeo, createPointStarMaterial(40.0, 0.72)));

  // ---------------------------------------------------------------------------
  // LIGHTING RIG
  // ---------------------------------------------------------------------------
  scene.add(new THREE.AmbientLight(0xdbeafe, 1.0));
  const keyLight = new THREE.DirectionalLight(0x93c5fd, 1.8);
  keyLight.position.set(14, 24, 30);
  scene.add(keyLight);

  const crystalSun = new THREE.DirectionalLight(0xffffff, 0.4);
  crystalSun.position.set(8, 35, -220);
  scene.add(crystalSun);

  // ---------------------------------------------------------------------------
  // ACT I: TAPERED FRESNEL PLASMA DNA RIBBONS + CURVED H-BOND ARCS
  // Zero blunt caps · Travelling harmonic waves · Complementary Nucleotide Pairs
  // ---------------------------------------------------------------------------
  const plasmaTimeUniform = { value: 0 };
  const plasmaShockUniform = { value: 0 };

  function createPlasmaRibbonMat(colCoreHex, colEdgeHex, phaseOffset) {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: plasmaTimeUniform,
        uShock: plasmaShockUniform,
        uCore: { value: new THREE.Color(colCoreHex) },
        uEdge: { value: new THREE.Color(colEdgeHex) },
        uPhase: { value: phaseOffset }
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNorm;
        varying vec3 vView;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vNorm = normalize(mat3(modelMatrix) * normal);
          vView = normalize(cameraPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uShock;
        uniform vec3 uCore;
        uniform vec3 uEdge;
        uniform float uPhase;
        varying vec2 vUv;
        varying vec3 vNorm;
        varying vec3 vView;
        void main() {
          // Seamless taper at both strand ends (no flat blunt cutoffs!)
          float taper = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
          // Optical Fresnel tube glow (bright white-hot center -> luminous corona edge)
          float centerDot = abs(dot(normalize(vNorm), normalize(vView)));
          float wave = 0.58 + 0.42 * sin(vUv.x * 54.0 - uTime * 2.6 + uPhase);
          vec3 col = mix(uEdge, mix(uCore, vec3(1.0), 0.45), pow(centerDot, 1.4));
          col = mix(col, vec3(0.98, 0.25, 0.42), uShock * 0.72);
          float alpha = taper * (0.38 + 0.62 * centerDot) * wave;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
        }
      `
    });
  }

  const dnaGalaxy = new THREE.Group();
  dnaGalaxy.position.set(3.4, -0.3, 0);
  dnaGalaxy.rotation.z = -0.24;

  const helixPtsA = [];
  const helixPtsB = [];
  const segCount = 220;
  const hRadius = 5.6;

  for (let i = 0; i <= segCount; i++) {
    const u = i / segCount;
    const z = 34 - u * 90;
    const ang = i * 0.132;
    const driftX = Math.sin(u * Math.PI * 1.8) * 2.0;
    const driftY = Math.cos(u * Math.PI * 1.4) * 1.2;
    helixPtsA.push(new THREE.Vector3(Math.cos(ang) * hRadius + driftX, Math.sin(ang) * hRadius + driftY, z));
    helixPtsB.push(new THREE.Vector3(Math.cos(ang + Math.PI) * hRadius + driftX, Math.sin(ang + Math.PI) * hRadius + driftY, z));
  }

  const dnaCurveA = new THREE.CatmullRomCurve3(helixPtsA);
  const dnaCurveB = new THREE.CatmullRomCurve3(helixPtsB);

  dnaGalaxy.add(new THREE.Mesh(
    new THREE.TubeGeometry(dnaCurveA, 260, 0.085, 12, false),
    createPlasmaRibbonMat(0xa5f3fc, 0x0284c7, 0.0)
  ));
  dnaGalaxy.add(new THREE.Mesh(
    new THREE.TubeGeometry(dnaCurveB, 260, 0.085, 12, false),
    createPlasmaRibbonMat(0xfef08a, 0xd97706, 2.2)
  ));

  // Complementary Base-Pair Doublets + Organic Curved Hydrogen-Bond Arcs
  const bondArcPts = [];
  const basePairDoublets = [];
  for (let i = 14; i < segCount - 14; i += 5) {
    const pA = helixPtsA[i];
    const pB = helixPtsB[i];
    const mid = new THREE.Vector3().addVectors(pA, pB).multiplyScalar(0.5);
    // Subtle graceful 3D arc offset so H-bonds bow delicately rather than flat chords
    mid.z += 0.65 * Math.sin(i * 0.4);
    const arcCurve = new THREE.QuadraticBezierCurve3(pA, mid, pB);
    const sampled = arcCurve.getPoints(10);
    for (let s = 0; s < sampled.length - 1; s++) {
      bondArcPts.push(sampled[s].x, sampled[s].y, sampled[s].z, sampled[s + 1].x, sampled[s + 1].y, sampled[s + 1].z);
    }
    basePairDoublets.push({ p1: arcCurve.getPoint(0.42), p2: arcCurve.getPoint(0.58), isAlt: i % 10 === 0 });
  }
  const bondGeo = new THREE.BufferGeometry();
  bondGeo.setAttribute('position', new THREE.Float32BufferAttribute(bondArcPts, 3));
  dnaGalaxy.add(new THREE.LineSegments(
    bondGeo,
    new THREE.LineBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending })
  ));

  const nucGeo = new THREE.SphereGeometry(0.11, 10, 10);
  const nucCyan = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });
  const nucRose = new THREE.MeshBasicMaterial({ color: 0xf472b6 });
  const nucGold = new THREE.MeshBasicMaterial({ color: 0xfde047 });
  basePairDoublets.forEach(bp => {
    const n1 = new THREE.Mesh(nucGeo, bp.isAlt ? nucRose : nucCyan);
    n1.position.copy(bp.p1);
    const n2 = new THREE.Mesh(nucGeo, bp.isAlt ? nucGold : nucRose);
    n2.position.copy(bp.p2);
    dnaGalaxy.add(n1, n2);
  });

  // 4,400 Starlight Nucleotides swarming around plasma helices
  const dnaStarCount = 4400;
  const dPos = new Float32Array(dnaStarCount * 3);
  const dCol = new Float32Array(dnaStarCount * 3);
  const dSize = new Float32Array(dnaStarCount);
  const dPhase = new Float32Array(dnaStarCount);
  for (let i = 0; i < dnaStarCount; i++) {
    const i3 = i * 3;
    const u = 0.06 + Math.random() * 0.88;
    const isBridge = (i % 7 === 0);
    const ptA = dnaCurveA.getPointAt(u);
    const ptB = dnaCurveB.getPointAt(u);
    let px, py, pz, colPick;
    if (isBridge) {
      const tb = Math.random();
      px = THREE.MathUtils.lerp(ptA.x, ptB.x, tb) + (Math.random() - 0.5) * 0.28;
      py = THREE.MathUtils.lerp(ptA.y, ptB.y, tb) + (Math.random() - 0.5) * 0.28;
      pz = THREE.MathUtils.lerp(ptA.z, ptB.z, tb) + (Math.random() - 0.5) * 0.28;
      colPick = tb < 0.5 ? cCyan : cMagenta;
      dSize[i] = 0.6 + Math.random() * 0.9;
    } else {
      const basePt = (i % 2 === 0) ? ptA : ptB;
      const spread = Math.pow(Math.random(), 2.0) * 1.85;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.random() * Math.PI * 2;
      px = basePt.x + Math.sin(th) * Math.cos(ph) * spread;
      py = basePt.y + Math.sin(th) * Math.sin(ph) * spread;
      pz = basePt.z + Math.cos(th) * spread;
      colPick = (i % 2 === 0) ? (i % 6 === 0 ? cEmerald : cCyan) : (i % 8 === 0 ? cMagenta : cGold);
      dSize[i] = 0.65 + Math.random() * 1.85;
    }
    dPos[i3] = px; dPos[i3 + 1] = py; dPos[i3 + 2] = pz;
    dCol[i3] = colPick.r; dCol[i3 + 1] = colPick.g; dCol[i3 + 2] = colPick.b;
    dPhase[i] = Math.random() * 6.283;
  }
  const dnaGeo = new THREE.BufferGeometry();
  dnaGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
  dnaGeo.setAttribute('aColor', new THREE.BufferAttribute(dCol, 3));
  dnaGeo.setAttribute('aSize', new THREE.BufferAttribute(dSize, 1));
  dnaGeo.setAttribute('aPhase', new THREE.BufferAttribute(dPhase, 1));
  dnaGalaxy.add(new THREE.Points(dnaGeo, createPointStarMaterial(48.0, 0.78)));
  scene.add(dnaGalaxy);

  // ---------------------------------------------------------------------------
  // ACT II: DYSON-CRYO CAPSID & SPIRAL GALAXY VORTEX (Z: -90)
  // ---------------------------------------------------------------------------
  const capsidUniforms = { uTime: { value: 0 }, uShock: { value: 0 } };
  const dysonMembraneMat = new THREE.ShaderMaterial({
    uniforms: capsidUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      uniform float uTime;
      uniform float uShock;
      varying vec3 vNorm;
      varying vec3 vView;
      varying float vNoise;
      ${GLSL_NOISE}
      void main() {
        float n = fbm(position * 0.42 + vec3(uTime * 0.24, -uTime * 0.18, uTime * 0.2));
        float disp = (n - 0.5) * (0.9 + uShock * 1.35);
        vec3 p = position + normal * disp;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vNorm = normalize(mat3(modelMatrix) * normal);
        vView = normalize(cameraPosition - wp.xyz);
        vNoise = n;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uShock;
      varying vec3 vNorm;
      varying vec3 vView;
      varying float vNoise;
      void main() {
        float fresnel = pow(1.0 - max(dot(normalize(vNorm), normalize(vView)), 0.0), 2.55);
        vec3 teal = vec3(0.08, 0.85, 0.74);
        vec3 violet = vec3(0.58, 0.36, 0.98);
        vec3 gold = vec3(0.98, 0.80, 0.30);
        vec3 irid = mix(teal, mix(violet, gold, vNoise), smoothstep(0.22, 0.85, vNoise));
        vec3 col = mix(irid, vec3(0.98, 0.2, 0.38), uShock * 0.82);
        gl_FragColor = vec4(col, clamp(0.06 + fresnel * 0.92, 0.0, 0.94));
      }
    `
  });

  const capsidSanctuary = new THREE.Group();
  capsidSanctuary.position.set(-2.6, 0.2, -90);
  capsidSanctuary.add(new THREE.Mesh(new THREE.IcosahedronGeometry(7.2, 4), dysonMembraneMat));

  const sacredCage = new THREE.Mesh(
    new THREE.IcosahedronGeometry(7.85, 2),
    new THREE.MeshBasicMaterial({ color: 0x6ee7b7, wireframe: true, transparent: true, opacity: 0.15, blending: THREE.AdditiveBlending })
  );
  capsidSanctuary.add(sacredCage);

  const goldenCage = new THREE.Mesh(
    new THREE.DodecahedronGeometry(8.55, 1),
    new THREE.MeshBasicMaterial({ color: 0xfde68a, wireframe: true, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending })
  );
  capsidSanctuary.add(goldenCage);

  const coreGalCount = 1800;
  const cgPos = new Float32Array(coreGalCount * 3);
  const cgCol = new Float32Array(coreGalCount * 3);
  const cgSize = new Float32Array(coreGalCount);
  const cgPhase = new Float32Array(coreGalCount);
  for (let i = 0; i < coreGalCount; i++) {
    const i3 = i * 3;
    const branch = (i % 3) * ((Math.PI * 2) / 3);
    const rad = Math.pow(Math.random(), 0.75) * 4.9;
    const spin = rad * 1.48;
    const spread = (Math.random() - 0.5) * 0.62;
    cgPos[i3] = Math.cos(branch + spin) * rad + spread;
    cgPos[i3 + 1] = ((Math.random() - 0.5) * 1.35) * (1.0 - rad / 5.6);
    cgPos[i3 + 2] = Math.sin(branch + spin) * rad + spread;
    const mixCol = new THREE.Color().copy(cGold).lerp(cEmerald, rad / 4.9);
    cgCol[i3] = mixCol.r; cgCol[i3 + 1] = mixCol.g; cgCol[i3 + 2] = mixCol.b;
    cgSize[i] = 0.75 + Math.random() * 1.6;
    cgPhase[i] = Math.random() * 6.283;
  }
  const coreGalGeo = new THREE.BufferGeometry();
  coreGalGeo.setAttribute('position', new THREE.BufferAttribute(cgPos, 3));
  coreGalGeo.setAttribute('aColor', new THREE.BufferAttribute(cgCol, 3));
  coreGalGeo.setAttribute('aSize', new THREE.BufferAttribute(cgSize, 1));
  coreGalGeo.setAttribute('aPhase', new THREE.BufferAttribute(cgPhase, 1));
  const innerGalaxy = new THREE.Points(coreGalGeo, createPointStarMaterial(56.0, 0.72));
  innerGalaxy.rotation.x = 0.55;
  capsidSanctuary.add(innerGalaxy);
  scene.add(capsidSanctuary);

  // ---------------------------------------------------------------------------
  // ACT III: CELESTIAL CLINICAL ASTROLABE & ACCRETION RADAR SHADER (Z: -165)
  // ---------------------------------------------------------------------------
  const discUniforms = { uTime: { value: 0 }, uShock: { value: 0 } };
  const accretionDiscMat = new THREE.ShaderMaterial({
    uniforms: discUniforms,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      varying vec3 vPos;
      void main() {
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uShock;
      varying vec3 vPos;
      void main() {
        float r = length(vPos.xy);
        float normR = clamp((r - 4.2) / 14.5, 0.0, 1.0);
        float angle = atan(vPos.y, vPos.x);
        float bands = smoothstep(0.92, 0.99, sin(r * 4.2 - uTime * (1.2 + uShock * 3.0)));
        float sweep = pow(max(0.0, cos(angle - uTime * (0.9 + uShock * 2.2))), 6.0);
        float ticks = smoothstep(0.94, 1.0, abs(sin(angle * 36.0))) * smoothstep(0.0, 0.15, abs(sin(r * 1.4)));
        vec3 baseCol = mix(vec3(0.22, 0.78, 0.98), vec3(0.98, 0.78, 0.25), normR);
        baseCol = mix(baseCol, vec3(0.99, 0.18, 0.36), uShock * 0.85);
        float edgeFade = smoothstep(0.0, 0.12, normR) * (1.0 - smoothstep(0.8, 1.0, normR));
        float intensity = (bands * 0.45 + sweep * 0.55 + ticks * 0.35 + 0.07) * edgeFade;
        gl_FragColor = vec4(baseCol, clamp(intensity, 0.0, 0.88));
      }
    `
  });

  const astrolabeOrrery = new THREE.Group();
  astrolabeOrrery.position.set(2.4, 0.2, -165);
  const accretionDisc = new THREE.Mesh(new THREE.RingGeometry(4.2, 18.8, 128), accretionDiscMat);
  accretionDisc.rotation.x = Math.PI * 0.38;
  astrolabeOrrery.add(accretionDisc);
  astrolabeOrrery.add(new THREE.Mesh(new THREE.SphereGeometry(2.9, 36, 36), dysonMembraneMat));

  const orbitRadii = [7.4, 10.6, 13.8, 17.0];
  const orbitHues = [0x38bdf8, 0x34d399, 0xa78bfa, 0xfbbf24];
  const orreryRings = [];
  const orreryBeacons = [];
  for (let i = 0; i < 4; i++) {
    const rMat = new THREE.MeshBasicMaterial({
      color: orbitHues[i],
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(orbitRadii[i], 0.045, 12, 180), rMat);
    ring.rotation.x = 0.52 + i * 0.38;
    ring.rotation.y = -0.3 + i * 0.42;
    astrolabeOrrery.add(ring);
    orreryRings.push({ ring, rMat, baseCol: new THREE.Color(orbitHues[i]) });

    for (let k = 0; k < 2; k++) {
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      ring.add(orb);
      orreryBeacons.push({ orb, r: orbitRadii[i], off: k * Math.PI + i, spd: 0.45 + i * 0.14 });
    }
  }
  for (let a = 0; a < 7; a++) {
    const th = (a / 7) * Math.PI * 2;
    const p1 = new THREE.Vector3(Math.cos(th) * 6.5, Math.sin(th) * 2.2, Math.sin(th) * 6.5);
    const pMid = new THREE.Vector3(Math.cos(th + 0.85) * 15.5, (a % 2 === 0 ? 6.2 : -6.2), Math.sin(th + 0.85) * 15.5);
    const p2 = new THREE.Vector3(Math.cos(th + 1.9) * 10.0, -Math.cos(th) * 3.0, Math.sin(th + 1.9) * 10.0);
    astrolabeOrrery.add(new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p1, pMid, p2]), 48, 0.025, 8, false),
      new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending })
    ));
  }
  scene.add(astrolabeOrrery);

  // ---------------------------------------------------------------------------
  // ACTS IV & V: PEARL SILK WAVE HORIZON & BENCHMARK-REACTIVE CRYSTAL MONOLITH
  // ---------------------------------------------------------------------------
  const silkUniforms = { uTime: { value: 0 }, uDaylight: { value: 0 } };
  const silkHorizonMat = new THREE.ShaderMaterial({
    uniforms: silkUniforms,
    transparent: true,
    wireframe: true,
    vertexShader: `
      uniform float uTime;
      varying float vElev;
      void main() {
        vec3 p = position;
        float w = sin(p.x * 0.085 + uTime * 0.55) * cos(p.y * 0.075 - uTime * 0.42) * 2.6;
        w += sin((p.x + p.y) * 0.045 + uTime * 0.35) * 1.4;
        p.z += w;
        vElev = w;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uDaylight;
      varying float vElev;
      void main() {
        float t = clamp((vElev + 3.5) / 7.0, 0.0, 1.0);
        vec3 col = mix(vec3(0.14, 0.76, 0.96), vec3(0.98, 0.80, 0.28), t);
        gl_FragColor = vec4(col, uDaylight * 0.42);
      }
    `
  });

  const silkHorizon = new THREE.Mesh(new THREE.PlaneGeometry(240, 240, 80, 80), silkHorizonMat);
  silkHorizon.rotation.x = -Math.PI / 2;
  silkHorizon.position.set(0, -11.5, -245);
  scene.add(silkHorizon);

  const monolithGroup = new THREE.Group();
  monolithGroup.position.set(0, 0.6, -245);

  const prismMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    emissive: 0x0284c7,
    emissiveIntensity: 0.18,
    metalness: 0.08,
    roughness: 0.04,
    transparent: true,
    opacity: 0.85,
    clearcoat: 1.0
  });
  const monolithSpire = new THREE.Mesh(new THREE.OctahedronGeometry(4.8, 0), prismMat);
  monolithSpire.scale.set(0.75, 1.65, 0.75);
  monolithGroup.add(monolithSpire);

  const starCoreMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    emissive: 0xd97706,
    emissiveIntensity: 0.48,
    metalness: 0.9,
    roughness: 0.1
  });
  const monolithStar = new THREE.Mesh(new THREE.OctahedronGeometry(1.9, 0), starCoreMat);
  monolithStar.scale.set(0.8, 1.4, 0.8);
  monolithGroup.add(monolithStar);

  const halo1Mat = new THREE.MeshBasicMaterial({ color: 0x0284c7, transparent: true, opacity: 0.5 });
  const halo1 = new THREE.Mesh(new THREE.TorusGeometry(9.2, 0.045, 16, 180), halo1Mat);
  halo1.rotation.x = Math.PI * 0.42;
  monolithGroup.add(halo1);

  const halo2Mat = new THREE.MeshBasicMaterial({ color: 0xd97706, transparent: true, opacity: 0.42 });
  const halo2 = new THREE.Mesh(new THREE.TorusGeometry(12.0, 0.035, 16, 180), halo2Mat);
  halo2.rotation.x = -Math.PI * 0.35;
  monolithGroup.add(halo2);
  scene.add(monolithGroup);

  // Einstein Gravitational Lensing Halos (Astronomical Refraction Rings)
  const einsteinMat = new THREE.ShaderMaterial({
    uniforms: { uTime: starUniforms.uTime },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        float d = length(vUv - vec2(0.5)) * 2.0;
        float ring = exp(-abs(d - 0.72) * 26.0);
        float glow = exp(-d * 3.8) * 0.18;
        float shimmer = 0.82 + 0.18 * sin(atan(vUv.y - 0.5, vUv.x - 0.5) * 3.0 + uTime * 1.4);
        vec3 col = mix(vec3(0.22, 0.78, 0.98), vec3(0.99, 0.82, 0.32), shimmer);
        gl_FragColor = vec4(col, (ring * 0.52 + glow) * shimmer);
      }
    `
  });
  const lensCapsid = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), einsteinMat);
  lensCapsid.position.copy(capsidSanctuary.position);
  scene.add(lensCapsid);
  const lensMonolith = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), einsteinMat);
  lensMonolith.position.copy(monolithGroup.position);
  scene.add(lensMonolith);

  // Peripheral Shooting Comet Meteors
  const meteors = [];
  for (let m = 0; m < 8; m++) {
    const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(-4.5, 2.2, 0)]);
    const mat = new THREE.LineBasicMaterial({ color: m % 2 === 0 ? 0xbae6fd : 0xfde68a, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending });
    const line = new THREE.Line(geo, mat);
    line.userData = {
      speed: 24 + Math.random() * 20,
      phase: Math.random() * 14,
      cycle: 8 + Math.random() * 7,
      startX: (Math.random() > 0.5 ? 28 : -28),
      startY: 10 + (Math.random() - 0.5) * 18,
      z: 10 - Math.random() * 250,
      dirX: (Math.random() > 0.5 ? -1 : 1),
      dirY: -(0.35 + Math.random() * 0.35)
    };
    scene.add(line);
    meteors.push(line);
  }

  const BENCHMARK_MOODS = {
    'AAV9-CARDIAC': { prism: 0x0284c7, star: 0xf43f5e },
    'AAV1-PEDIATRIC': { prism: 0x10b981, star: 0x38bdf8 },
    'AAV-OCULAR': { prism: 0x2563eb, star: 0xfbbf24 },
    'AAV-BLA': { prism: 0x059669, star: 0xfde047 },
    'CART-AUTOLOGOUS': { prism: 0x7c3aed, star: 0xf472b6 }
  };
  let targetPrismCol = new THREE.Color(0x0284c7);
  let targetStarCol = new THREE.Color(0xd97706);

  // ---------------------------------------------------------------------------
  // INTERACTIVE 3D CLICK-TO-RIPPLE QUANTUM WAVE
  // ---------------------------------------------------------------------------
  const rippleUniforms = { uProgress: { value: 1.0 }, uColor: { value: new THREE.Color(0x38bdf8) } };
  const rippleMat = new THREE.ShaderMaterial({
    uniforms: rippleUniforms,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uProgress;
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        float d = length(vUv - vec2(0.5)) * 2.0;
        float ring = smoothstep(0.08, 0.0, abs(d - uProgress));
        float fade = (1.0 - uProgress);
        gl_FragColor = vec4(uColor, ring * fade * 0.88);
      }
    `
  });
  const rippleMesh = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), rippleMat);
  rippleMesh.visible = false;
  scene.add(rippleMesh);
  let rippleAge = 1.0;

  // ---------------------------------------------------------------------------
  // CINEMATIC FLIGHT SPLINE + OPTICAL LENS ENTRY RUSH
  // ---------------------------------------------------------------------------
  const camCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-3.4, 1.4, 38),
    new THREE.Vector3(-1.2, -0.5, 4),
    new THREE.Vector3(4.2, 2.5, -42),
    new THREE.Vector3(4.4, 1.8, -68),
    new THREE.Vector3(-4.2, 1.4, -124),
    new THREE.Vector3(-4.4, 3.2, -142),
    new THREE.Vector3(2.4, 2.0, -198),
    new THREE.Vector3(0, 2.2, -221),
    new THREE.Vector3(0, 3.0, -228)
  ]);

  const lookCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(3.2, 0, -6),
    new THREE.Vector3(2.6, -0.2, -30),
    new THREE.Vector3(-2.6, 0.2, -90),
    new THREE.Vector3(-2.6, 0.2, -90),
    new THREE.Vector3(2.4, 0.2, -165),
    new THREE.Vector3(2.4, 0.2, -165),
    new THREE.Vector3(0, 0.6, -245),
    new THREE.Vector3(0, 0.6, -245),
    new THREE.Vector3(0, 0.6, -258)
  ]);

  // Real-time 3D Anchor Points for Optical Reticle Projections
  const ANCHOR_POINTS = {
    dna: new THREE.Vector3(5.6, 2.2, 11.0),
    capsid: new THREE.Vector3(-4.2, 5.4, -90.0),
    astrolabe: new THREE.Vector3(2.4, 6.2, -165.0)
  };
  const projVec = new THREE.Vector3();

  const colDarkFog = new THREE.Color(0x01030a);
  const colCmcFog = new THREE.Color(0x020e1e);
  const colTrialFog = new THREE.Color(0x06122e);
  const colPearlFog = new THREE.Color(0x040b1f);
  const colShockFog = new THREE.Color(0x280512);
  const liveFog = new THREE.Color(0x01030a);

  const tCamPos = new THREE.Vector3();
  const sCamPos = new THREE.Vector3(-3.8, 1.8, 50); // Begins slightly back for soft optical arrival rush
  const tLookPos = new THREE.Vector3();
  const sLookPos = new THREE.Vector3(3.2, 0, -6);

  let targetProgress = 0;
  let smoothProgress = 0;
  let smoothFov = 52.0;
  let prevSmoothX = -3.8;
  let smoothBank = 0;
  let pX = 0;
  let pY = 0;
  let dragYaw = 0;
  let dragPitch = 0;
  let isDragging = false;
  let lastDragX = 0;
  let lastDragY = 0;
  let shockMode = false;
  let shockAmt = 0;

  window.addEventListener('mousemove', (e) => {
    pX = (e.clientX / window.innerWidth) * 2 - 1;
    pY = (e.clientY / window.innerHeight) * 2 - 1;
    if (isDragging) {
      dragYaw += (e.clientX - lastDragX) * 0.0045;
      dragPitch = Math.max(-0.35, Math.min(0.35, dragPitch + (e.clientY - lastDragY) * 0.003));
      lastDragX = e.clientX;
      lastDragY = e.clientY;
    }
  });

  window.addEventListener('mousedown', (e) => {
    if (e.target.closest('a, button, pre, code')) return;
    isDragging = true;
    lastDragX = e.clientX;
    lastDragY = e.clientY;
  });

  window.addEventListener('mouseup', () => { isDragging = false; });

  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    if (composer) composer.setSize(w, h);
    if (bloomPass) bloomPass.resolution.set(w, h);
  });

  // ---------------------------------------------------------------------------
  // ANIMATION LOOP
  // ---------------------------------------------------------------------------
  const prefersReducedMotion = Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const clock = new THREE.Clock();
  let currentDpr = Math.min(window.devicePixelRatio || 1, 2);
  let qualityTier = prefersReducedMotion ? 'CALM' : 'ULTRA';
  let lastPerfMs = performance.now();
  let ewmaFps = 60;
  let lowFpsWindows = 0;
  let frameCounter = 0;

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      lastPerfMs = performance.now();
      clock.getDelta();
    }
  });

  function tick() {
    requestAnimationFrame(tick);
    if (document.hidden) return;
    const nowMs = performance.now();
    const rawFrameMs = Math.max(1, Math.min(250, nowMs - lastPerfMs));
    lastPerfMs = nowMs;
    const instFps = Math.min(144, 1000 / rawFrameMs);
    ewmaFps = ewmaFps * 0.92 + instFps * 0.08;
    frameCounter++;
    if (frameCounter % 90 === 0 && !prefersReducedMotion) {
      if (ewmaFps < 42) {
        lowFpsWindows++;
        if (lowFpsWindows >= 2 && currentDpr > 1) {
          currentDpr = 1;
          renderer.setPixelRatio(1);
          if (bloomPass) {
            bloomPass.setSize(Math.floor(window.innerWidth * 0.5), Math.floor(window.innerHeight * 0.5));
          }
          qualityTier = 'ADAPTIVE';
        }
      } else if (ewmaFps >= 54) {
        lowFpsWindows = 0;
      }
    }

    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.getElapsedTime();

    smoothProgress += (targetProgress - smoothProgress) * Math.min(1, dt * 4.4);
    const scrollGap = Math.abs(targetProgress - smoothProgress);
    const desiredFov = 52.0 + (prefersReducedMotion ? 0 : Math.min(9.5, scrollGap * 68.0));
    smoothFov += (desiredFov - smoothFov) * Math.min(1, dt * 4.8);
    if (Math.abs(camera.fov - smoothFov) > 0.03) {
      camera.fov = smoothFov;
      camera.updateProjectionMatrix();
    }

    const u = Math.max(0, Math.min(1, smoothProgress));
    shockAmt += ((shockMode ? 1 : 0) - shockAmt) * Math.min(1, dt * 3.6);

    if (!isDragging) {
      dragYaw *= 0.968;
      dragPitch *= 0.968;
    }

    camCurve.getPointAt(u, tCamPos);
    lookCurve.getPointAt(u, tLookPos);

    tCamPos.x += pX * 1.25 + Math.sin(dragYaw) * 2.8;
    tCamPos.y -= pY * 0.85 + dragPitch * 2.2;

    sCamPos.lerp(tCamPos, Math.min(1, dt * 4.6));
    sLookPos.lerp(tLookPos, Math.min(1, dt * 4.6));

    const latVel = (sCamPos.x - prevSmoothX) / Math.max(dt, 0.008);
    prevSmoothX = sCamPos.x;
    smoothBank += (THREE.MathUtils.clamp(-latVel * 0.014, -0.09, 0.09) - smoothBank) * Math.min(1, dt * 4.5);

    camera.position.copy(sCamPos);
    camera.lookAt(sLookPos);
    camera.rotateZ(smoothBank);
    cosmosDome.position.copy(camera.position);

    const dayShift = Math.max(0, Math.min(1, (u - 0.67) / 0.22));
    cosmosUniforms.uTime.value = elapsed;
    cosmosUniforms.uDaylight.value = dayShift;
    cosmosUniforms.uShock.value = shockAmt;
    starUniforms.uTime.value = elapsed;
    starUniforms.uDaylight.value = dayShift;
    starUniforms.uShock.value = shockAmt;
    starUniforms.uMouse.value.set(pX, -pY);
    plasmaTimeUniform.value = elapsed;
    plasmaShockUniform.value = shockAmt;
    capsidUniforms.uTime.value = elapsed;
    capsidUniforms.uShock.value = shockAmt;
    discUniforms.uTime.value = elapsed;
    discUniforms.uShock.value = shockAmt;
    silkUniforms.uTime.value = elapsed;
    silkUniforms.uDaylight.value = dayShift;

    if (bloomPass) {
      bloomPass.strength = THREE.MathUtils.lerp(0.68 + shockAmt * 0.22, 0.56, dayShift);
      bloomPass.threshold = THREE.MathUtils.lerp(0.45, 0.48, dayShift);
    }

    if (u < 0.34) {
      liveFog.copy(colDarkFog).lerp(colCmcFog, u / 0.34);
    } else if (u < 0.67) {
      liveFog.copy(colCmcFog).lerp(colTrialFog, (u - 0.34) / 0.33);
    } else {
      liveFog.copy(colTrialFog).lerp(colPearlFog, dayShift);
    }
    if (shockAmt > 0.01 && u < 0.84) {
      liveFog.lerp(colShockFog, shockAmt * 0.65);
    }
    scene.background.copy(liveFog);
    scene.fog.color.copy(liveFog);
    scene.fog.density = 0.0068 - dayShift * 0.0028;
    crystalSun.intensity = 0.4 + dayShift * 2.2;

    dnaGalaxy.rotation.z = -0.24 + Math.sin(elapsed * 0.22) * 0.035;
    bgStarField.rotation.z = elapsed * 0.006;
    bokehField.rotation.z = -elapsed * 0.01;
    distGalaxy1.rotation.y = elapsed * 0.04;
    distGalaxy2.rotation.y = -elapsed * 0.035;

    sacredCage.rotation.y = elapsed * (0.14 + shockAmt * 0.38);
    goldenCage.rotation.y = -elapsed * 0.11;
    innerGalaxy.rotation.z = elapsed * 0.28;

    const redFlare = new THREE.Color(0xf43f5e);
    for (let i = 0; i < orreryRings.length; i++) {
      const or = orreryRings[i];
      or.ring.rotation.z = elapsed * (0.08 + i * 0.03) * (i % 2 === 0 ? 1 : -1);
      or.rMat.color.copy(or.baseCol).lerp(redFlare, shockAmt);
    }
    for (let i = 0; i < orreryBeacons.length; i++) {
      const ob = orreryBeacons[i];
      const a = ob.off + elapsed * (ob.spd + shockAmt * 1.4);
      ob.orb.position.set(Math.cos(a) * ob.r, Math.sin(a) * ob.r, 0);
    }

    prismMat.emissive.lerp(targetPrismCol, Math.min(1, dt * 4.0));
    halo1Mat.color.lerp(targetPrismCol, Math.min(1, dt * 4.0));
    starCoreMat.emissive.lerp(targetStarCol, Math.min(1, dt * 4.0));
    halo2Mat.color.lerp(targetStarCol, Math.min(1, dt * 4.0));

    monolithSpire.rotation.y = elapsed * 0.28;
    monolithSpire.position.y = Math.sin(elapsed * 1.0) * 0.42;
    monolithStar.rotation.y = -elapsed * 0.42;
    monolithStar.position.y = monolithSpire.position.y;
    halo1.rotation.z = elapsed * 0.24;
    halo2.rotation.z = -elapsed * 0.18;
    lensCapsid.lookAt(camera.position);
    lensMonolith.lookAt(camera.position);

    for (let i = 0; i < meteors.length; i++) {
      const m = meteors[i];
      const ud = m.userData;
      const tLoc = (elapsed + ud.phase) % ud.cycle;
      if (tLoc < 1.35) {
        m.visible = true;
        const dist = tLoc * ud.speed;
        m.position.set(ud.startX + ud.dirX * dist, ud.startY + ud.dirY * dist, ud.z);
        m.material.opacity = Math.sin((tLoc / 1.35) * Math.PI) * 0.72;
      } else {
        m.visible = false;
      }
    }

    if (rippleAge < 1.0) {
      rippleAge += dt * 0.95;
      rippleUniforms.uProgress.value = rippleAge;
      if (rippleAge >= 1.0) rippleMesh.visible = false;
    }

    if (composer) {
      composer.render();
    } else {
      renderer.render(scene, camera);
    }
  }

  tick();

  window.AMPUL_WORLD = {
    ready: true,
    bloom: Boolean(composer),
    setProgress(p) {
      targetProgress = Math.max(0, Math.min(1, p));
    },
    triggerShock(state) {
      shockMode = Boolean(state);
      return shockMode;
    },
    nudgeOrbit(dx, dy) {
      dragYaw += dx;
      dragPitch = Math.max(-0.35, Math.min(0.35, dragPitch + dy));
    },
    emitPulse(ndcX, ndcY) {
      const vec = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera);
      const dir = vec.sub(camera.position).normalize();
      rippleMesh.position.copy(camera.position).add(dir.multiplyScalar(22));
      rippleMesh.lookAt(camera.position);
      rippleUniforms.uColor.value.setHex(shockMode ? 0xf43f5e : 0x38bdf8);
      rippleAge = 0.0;
      rippleUniforms.uProgress.value = 0.0;
      rippleMesh.visible = true;
    },
    setBenchmarkMood(key) {
      const m = BENCHMARK_MOODS[key];
      if (!m) return;
      targetPrismCol.setHex(m.prism);
      targetStarCol.setHex(m.star);
    },
    getProjectedAnchors() {
      const out = {};
      const w = window.innerWidth;
      const h = window.innerHeight;
      for (const [k, pt] of Object.entries(ANCHOR_POINTS)) {
        projVec.copy(pt).project(camera);
        const visible = projVec.z > -1 && projVec.z < 1 && Math.abs(projVec.x) < 0.92 && Math.abs(projVec.y) < 0.85;
        out[k] = {
          x: (projVec.x * 0.5 + 0.5) * w,
          y: (-projVec.y * 0.5 + 0.5) * h,
          visible
        };
      }
      return out;
    },
    getTelemetry() {
      return {
        fps: Math.max(1, Math.round(ewmaFps)),
        tier: qualityTier,
        dpr: currentDpr,
        bloom: Boolean(composer)
      };
    }
  };
})();
