// Shaders for the SaaS template's liquid iridescent form.

/**
 * 3D simplex noise by Ian McEwan and Stefan Gustavson (Ashima Arts).
 * Copyright (C) 2011 Ashima Arts. Distributed under the MIT License.
 * https://github.com/ashima/webgl-noise
 */
const SIMPLEX_NOISE = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;

export const blobVertexShader = /* glsl */ `
uniform float uTime;
uniform float uAmplitude;
uniform float uFrequency;
uniform float uTwist;
uniform float uBulge;
uniform vec3 uPointer;
uniform float uSeed;

varying vec3 vViewNormal;
varying vec3 vViewPosition;
varying vec3 vObjectNormal;
varying float vField;

${SIMPLEX_NOISE}

float field(vec3 n) {
  vec3 flow = vec3(uTime * 0.22, uTime * 0.17, -uTime * 0.19) + uSeed;
  float value = snoise(n * uFrequency + flow) + 0.12 * snoise(n * uFrequency * 2.0 - flow * 1.3);
  // A soft swelling on the side facing the cursor.
  float bulge = uBulge * pow(max(dot(n, uPointer), 0.0), 5.0);
  return value * uAmplitude + bulge;
}

vec3 twist(vec3 p) {
  float a = p.y * uTwist;
  float c = cos(a);
  float s = sin(a);
  return vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z);
}

vec3 shape(vec3 n) { return twist(n * (1.0 + field(n))); }

void main() {
  vec3 n = normalize(position);
  // Rebuild the normal from two nearby displaced points so lighting follows the deformation.
  vec3 tangent = normalize(cross(n, abs(n.y) > 0.99 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
  vec3 bitangent = cross(n, tangent);
  float e = 0.012;
  vec3 p0 = shape(n);
  vec3 p1 = shape(normalize(n + tangent * e));
  vec3 p2 = shape(normalize(n + bitangent * e));
  vec3 normal = normalize(cross(p1 - p0, p2 - p0));
  if (dot(normal, p0) < 0.0) normal = -normal;

  vField = field(n);
  vObjectNormal = normal;
  vViewNormal = normalize(normalMatrix * normal);
  vec4 viewPosition = modelViewMatrix * vec4(p0, 1.0);
  vViewPosition = -viewPosition.xyz;
  gl_Position = projectionMatrix * viewPosition;
}
`;

export const blobFragmentShader = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform float uTime;
uniform float uIridescence;

varying vec3 vViewNormal;
varying vec3 vViewPosition;
varying vec3 vObjectNormal;
varying float vField;

// Thin-film style rainbow: a cosine palette walked by viewing angle and surface flow.
vec3 spectrum(float t) {
  return 0.55 + 0.45 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67)));
}

void main() {
  vec3 n = normalize(vViewNormal);
  vec3 v = normalize(vViewPosition);
  float facing = clamp(dot(n, v), 0.0, 1.0);
  float fresnel = pow(1.0 - facing, 2.4);

  float g = clamp(vObjectNormal.y * 0.45 + 0.5 + vField * 0.9, 0.0, 1.0);
  vec3 base = mix(uColorA, uColorB, smoothstep(0.15, 0.65, g));
  base = mix(base, uColorC, smoothstep(0.62, 1.0, g) * 0.85);

  vec3 film = spectrum(fresnel * 0.85 + vField * 0.6 + uTime * 0.025);
  vec3 color = mix(base, film, uIridescence * (0.25 + fresnel * 0.6));

  vec3 key = normalize(vec3(0.45, 0.8, 0.55));
  vec3 fill = normalize(vec3(-0.7, -0.2, 0.4));
  float diffuse = clamp(dot(n, key), 0.0, 1.0) * 0.75 + clamp(dot(n, fill), 0.0, 1.0) * 0.2;
  color *= 0.42 + diffuse;

  // Glossy studio reflections: a soft overhead softbox and a thin side strip, mirrored in the surface.
  vec3 r = reflect(-v, n);
  color += smoothstep(0.55, 0.95, r.y) * 0.32;
  color += smoothstep(0.86, 0.98, abs(r.x)) * smoothstep(-0.2, 0.4, r.y) * 0.22;

  vec3 halfway = normalize(key + v);
  color += pow(clamp(dot(n, halfway), 0.0, 1.0), 120.0) * 0.9;
  color += fresnel * 0.18;

  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
`;
