import * as THREE from "three";

// Procedural marble (decorative — not a photograph of client work), generated once on the GPU.
// Simplex noise by Ian McEwan / Ashima Arts (MIT).

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uSeed;
  uniform vec3 uBase;
  uniform vec3 uVein;
  uniform vec3 uGold;
  uniform float uSharp;

  vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m; m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }
  float fbm(vec2 x) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * snoise(x); x = mat2(0.8, 0.6, -0.6, 0.8) * x * 2.0 + 3.1; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 p = vUv * 1.6 + uSeed;
    float w = fbm(p * 0.7);
    float w2 = fbm(p * 0.7 + w * 0.6 + vec2(4.1, 2.3));
    float t = p.x * 0.8 + p.y * 1.6 + 0.9 * w2;
    float vein = pow(1.0 - abs(sin(t * 1.5)), uSharp);
    float fine = pow(1.0 - abs(sin((p.x * 1.6 - p.y * 0.6 + 0.7 * w) * 3.2)), uSharp * 3.6);
    float cloud = fbm(p * 1.5 + 11.0);
    float goldMask = smoothstep(0.2, 0.5, fbm(p * 0.5 + 23.0));

    vec3 col = uBase + cloud * 0.03;
    vec3 vc = mix(uVein, uGold, goldMask);
    col = mix(col, vc, clamp(vein * 0.75 + fine * 0.35, 0.0, 1.0));
    gl_FragColor = vec4(col, 1.0);
  }
`;

const PRESETS = {
  calacatta: { base: [0.953, 0.941, 0.914], vein: [0.40, 0.385, 0.37], sharp: 10 },
  nero: { base: [0.075, 0.08, 0.086], vein: [0.86, 0.84, 0.8], sharp: 14 },
};

/**
 * Renders a marble texture into a render target once and returns its texture.
 * @param {THREE.WebGLRenderer} gl
 * @param {"calacatta"|"nero"} kind
 */
export function createMarbleTexture(gl, kind = "calacatta", seed = 7, size = 1024) {
  const preset = PRESETS[kind];
  const target = new THREE.WebGLRenderTarget(size, size, {
    generateMipmaps: true,
    minFilter: THREE.LinearMipmapLinearFilter,
    wrapS: THREE.MirroredRepeatWrapping,
    wrapT: THREE.MirroredRepeatWrapping,
  });
  target.texture.colorSpace = THREE.SRGBColorSpace;
  target.texture.anisotropy = gl.capabilities.getMaxAnisotropy?.() ?? 4;

  const material = new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms: {
      uSeed: { value: seed },
      uBase: { value: new THREE.Vector3(...preset.base) },
      uVein: { value: new THREE.Vector3(...preset.vein) },
      uGold: { value: new THREE.Vector3(0.773, 0.643, 0.427) },
      uSharp: { value: preset.sharp },
    },
    depthTest: false,
    depthWrite: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  const scene = new THREE.Scene();
  quad.frustumCulled = false;
  scene.add(quad);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const prevTarget = gl.getRenderTarget();
  const prevTone = gl.toneMapping;
  gl.toneMapping = THREE.NoToneMapping;
  gl.setRenderTarget(target);
  gl.render(scene, camera);
  gl.setRenderTarget(prevTarget);
  gl.toneMapping = prevTone;

  quad.geometry.dispose();
  material.dispose();
  return target;
}
