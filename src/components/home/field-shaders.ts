/**
 * Shaders do fundo do topo: um campo de pontos em perspectiva (um "chão"
 * que some no horizonte), atravessado por ondas e que reage ao mouse.
 *
 * A mesma conta está escrita duas vezes — WGSL para WebGPU e GLSL ES 3.0
 * para o plano B em WebGL2. Ao mudar uma, mude a outra.
 *
 * Uniforms (16 floats = 64 bytes, nesta ordem):
 *   resolution.xy, mouse.xy (pixels, y para cima), time, mouseStrength,
 *   scroll, horizon, accent.rgb + glow, ink.rgb + dotAlpha
 */

export const UNIFORM_FLOATS = 16;

const constants = {
  CAM_H: "1.0",
  FOCAL: "1.35",
  SPACING: "0.24",
  SPEED: "0.28",
};

export const WGSL = /* wgsl */ `
struct Uniforms {
  resolution: vec2f,
  mouse: vec2f,
  time: f32,
  mouseStrength: f32,
  scroll: f32,
  horizon: f32,
  accent: vec4f,
  ink: vec4f,
};

@group(0) @binding(0) var<uniform> u: Uniforms;

const CAM_H: f32 = ${constants.CAM_H};
const FOCAL: f32 = ${constants.FOCAL};
const SPACING: f32 = ${constants.SPACING};
const SPEED: f32 = ${constants.SPEED};

@vertex
fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  var pos = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
  return vec4f(pos[i], 0.0, 1.0);
}

fn toScreen(px: vec2f) -> vec2f {
  return (px - 0.5 * u.resolution) / u.resolution.y;
}

fn rayDir(px: vec2f, horizon: f32) -> vec3f {
  let p = toScreen(px);
  return normalize(vec3f(p.x, p.y - horizon, FOCAL));
}

@fragment
fn fs(@builtin(position) fragPos: vec4f) -> @location(0) vec4f {
  let px = vec2f(fragPos.x, u.resolution.y - fragPos.y);
  let horizon = u.horizon + u.scroll * 0.3;
  let dir = rayDir(px, horizon);

  // Distância até o chão (y = 0). Acima do horizonte vira "infinito" e some.
  let dy = min(dir.y, -0.0001);
  let t = CAM_H / -dy;
  let ground = vec2f(dir.x * t, dir.z * t + u.time * SPEED);

  let grid = ground / SPACING;
  let cell = floor(grid);
  let local = fract(grid) - 0.5;
  // Derivadas antes de qualquer desvio (exigência do WGSL): quantas células cabem num pixel.
  let fw = fwidth(grid);
  let aa = max(fw.x, fw.y) + 0.0001;

  let center = (cell + 0.5) * SPACING;
  let w1 = sin(center.x * 1.1 + u.time * 0.8) * cos(center.y * 0.7 - u.time * 0.55);
  let w2 = sin((center.x - center.y) * 0.45 + u.time * 1.2);
  var energy = 0.4 + 0.3 * w1 + 0.16 * w2;

  // O mouse vira um ponto no chão: acende os pontos por perto e solta ondas.
  let mdir = rayDir(u.mouse, horizon);
  let mt = CAM_H / max(-mdir.y, 0.02);
  let mground = vec2f(mdir.x * mt, mdir.z * mt + u.time * SPEED);
  let dm = length(center - mground);
  let spot = exp(-dm * dm * 1.6);
  let ripple = sin(dm * 7.0 - u.time * 3.2) * exp(-dm * 1.1);
  energy = clamp(energy + u.mouseStrength * (spot * 0.9 + ripple * 0.3), 0.0, 1.5);

  let radius = mix(0.07, 0.25, clamp(energy, 0.0, 1.0));
  let dotMask = 1.0 - smoothstep(radius - aa, radius + aa, length(local));
  // Some antes de virar moiré perto do horizonte.
  let lod = 1.0 - smoothstep(0.16, 0.42, aa);
  let fog = exp(-t * 0.15);
  let below = step(dir.y, 0.0);
  let alpha = dotMask * lod * fog * below * mix(0.3, 1.0, clamp(energy, 0.0, 1.0)) * u.ink.w;

  let hot = smoothstep(0.55, 1.1, energy);
  let dotColor = mix(u.ink.rgb, u.accent.rgb, hot);

  // Linha de luz no horizonte, mais forte no centro.
  let p = toScreen(px);
  let h = abs(p.y - horizon);
  let side = 1.0 - smoothstep(0.2, 1.3, abs(p.x));
  let glow = (exp(-h * 16.0) * 0.16 + exp(-h * 70.0) * 0.2) * side * u.accent.w;

  let a = clamp(alpha + glow, 0.0, 1.0);
  let color = min(dotColor * alpha + u.accent.rgb * glow, vec3f(a));
  let fade = 1.0 - u.scroll * 0.9;
  return vec4f(color, a) * fade;
}
`;

export const GLSL_VERTEX = /* glsl */ `#version 300 es
void main() {
  float x = float((gl_VertexID & 1) << 2) - 1.0;
  float y = float((gl_VertexID & 2) << 1) - 1.0;
  gl_Position = vec4(x, y, 0.0, 1.0);
}
`;

export const GLSL_FRAGMENT = /* glsl */ `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uTime;
uniform float uMouseStrength;
uniform float uScroll;
uniform float uHorizon;
uniform vec4 uAccent;
uniform vec4 uInk;

out vec4 outColor;

const float CAM_H = ${constants.CAM_H};
const float FOCAL = ${constants.FOCAL};
const float SPACING = ${constants.SPACING};
const float SPEED = ${constants.SPEED};

vec2 screenCoord(vec2 px) {
  return (px - 0.5 * uResolution) / uResolution.y;
}

vec3 rayDir(vec2 px, float horizon) {
  vec2 p = screenCoord(px);
  return normalize(vec3(p.x, p.y - horizon, FOCAL));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  float horizon = uHorizon + uScroll * 0.3;
  vec3 dir = rayDir(px, horizon);

  float dy = min(dir.y, -0.0001);
  float t = CAM_H / -dy;
  vec2 ground = vec2(dir.x * t, dir.z * t + uTime * SPEED);

  vec2 grid = ground / SPACING;
  vec2 cell = floor(grid);
  vec2 local = fract(grid) - 0.5;
  vec2 fw = fwidth(grid);
  float aa = max(fw.x, fw.y) + 0.0001;

  vec2 center = (cell + 0.5) * SPACING;
  float w1 = sin(center.x * 1.1 + uTime * 0.8) * cos(center.y * 0.7 - uTime * 0.55);
  float w2 = sin((center.x - center.y) * 0.45 + uTime * 1.2);
  float energy = 0.4 + 0.3 * w1 + 0.16 * w2;

  vec3 mdir = rayDir(uMouse, horizon);
  float mt = CAM_H / max(-mdir.y, 0.02);
  vec2 mground = vec2(mdir.x * mt, mdir.z * mt + uTime * SPEED);
  float dm = length(center - mground);
  float spot = exp(-dm * dm * 1.6);
  float ripple = sin(dm * 7.0 - uTime * 3.2) * exp(-dm * 1.1);
  energy = clamp(energy + uMouseStrength * (spot * 0.9 + ripple * 0.3), 0.0, 1.5);

  float radius = mix(0.07, 0.25, clamp(energy, 0.0, 1.0));
  float dotMask = 1.0 - smoothstep(radius - aa, radius + aa, length(local));
  float lod = 1.0 - smoothstep(0.16, 0.42, aa);
  float fog = exp(-t * 0.15);
  float below = step(dir.y, 0.0);
  float alpha = dotMask * lod * fog * below * mix(0.3, 1.0, clamp(energy, 0.0, 1.0)) * uInk.w;

  float hot = smoothstep(0.55, 1.1, energy);
  vec3 dotColor = mix(uInk.rgb, uAccent.rgb, hot);

  vec2 p = screenCoord(px);
  float h = abs(p.y - horizon);
  float side = 1.0 - smoothstep(0.2, 1.3, abs(p.x));
  float glow = (exp(-h * 16.0) * 0.16 + exp(-h * 70.0) * 0.2) * side * uAccent.w;

  float a = clamp(alpha + glow, 0.0, 1.0);
  vec3 color = min(dotColor * alpha + uAccent.rgb * glow, vec3(a));
  float fade = 1.0 - uScroll * 0.9;
  outColor = vec4(color, a) * fade;
}
`;
