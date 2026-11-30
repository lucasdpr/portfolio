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

// Faixa de cores que percorre o chão: ciano → violeta → magenta → âmbar → ciano.
fn ramp(t: f32) -> vec3f {
  let c0 = vec3f(0.24, 0.81, 0.90);
  let c1 = vec3f(0.55, 0.36, 0.96);
  let c2 = vec3f(0.85, 0.27, 0.94);
  let c3 = vec3f(0.96, 0.62, 0.20);
  let x = fract(t) * 4.0;
  let i = floor(x);
  let f = smoothstep(0.0, 1.0, fract(x));
  let a = select(select(select(c3, c2, i < 2.5), c1, i < 1.5), c0, i < 0.5);
  let b = select(select(select(c0, c3, i < 2.5), c2, i < 1.5), c1, i < 0.5);
  return mix(a, b, f);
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
  var energy = 0.44 + 0.3 * w1 + 0.16 * w2;

  // O mouse vira um ponto no chão: acende os pontos por perto e solta ondas.
  let mdir = rayDir(u.mouse, horizon);
  let mt = CAM_H / max(-mdir.y, 0.02);
  let mground = vec2f(mdir.x * mt, mdir.z * mt + u.time * SPEED);
  let dm = length(center - mground);
  let spot = exp(-dm * dm * 1.6);
  let ripple = sin(dm * 7.0 - u.time * 3.2) * exp(-dm * 1.1);
  energy = clamp(energy + u.mouseStrength * (spot * 0.9 + ripple * 0.3), 0.0, 1.5);

  let radius = mix(0.08, 0.28, clamp(energy, 0.0, 1.0));
  let dotMask = 1.0 - smoothstep(radius - aa, radius + aa, length(local));
  // Some antes de virar moiré perto do horizonte.
  let lod = 1.0 - smoothstep(0.16, 0.42, aa);
  let fog = exp(-t * 0.15);
  let below = step(dir.y, 0.0);
  let alpha = dotMask * lod * fog * below * mix(0.42, 1.0, clamp(energy, 0.0, 1.0)) * u.ink.w;

  // Tema claro (tinta escura): cores mais fechadas, para contrastar com o fundo.
  let lightTheme = step(dot(u.ink.rgb, vec3f(0.333)), 0.5);
  let tone = mix(1.0, 0.72, lightTheme);
  let hue = ramp(center.x * 0.035 + center.y * 0.02 + u.time * 0.03) * tone;
  let hot = smoothstep(0.4, 0.95, energy);
  let dotColor = mix(mix(u.ink.rgb, hue, 0.6), hue, hot);

  // Linha de luz no horizonte e uma aurora colorida logo acima dela.
  let p = toScreen(px);
  let dh = p.y - horizon;
  let h = abs(dh);
  let side = 1.0 - smoothstep(0.2, 1.3, abs(p.x));
  let sky = ramp(p.x * 0.22 + u.time * 0.02) * tone;
  let line = (exp(-h * 16.0) * 0.16 + exp(-h * 70.0) * 0.22) * side * u.accent.w;
  let aurora = smoothstep(0.0, 0.04, dh) * exp(-max(dh, 0.0) * 4.0) * 0.2 * side * u.accent.w;
  let glow = line + aurora;

  let a = clamp(alpha + glow, 0.0, 1.0);
  let color = min(dotColor * alpha + mix(u.accent.rgb, sky, 0.6) * line + sky * aurora, vec3f(a));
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

vec3 ramp(float t) {
  vec3 c0 = vec3(0.24, 0.81, 0.90);
  vec3 c1 = vec3(0.55, 0.36, 0.96);
  vec3 c2 = vec3(0.85, 0.27, 0.94);
  vec3 c3 = vec3(0.96, 0.62, 0.20);
  float x = fract(t) * 4.0;
  float i = floor(x);
  float f = smoothstep(0.0, 1.0, fract(x));
  vec3 a = i < 0.5 ? c0 : (i < 1.5 ? c1 : (i < 2.5 ? c2 : c3));
  vec3 b = i < 0.5 ? c1 : (i < 1.5 ? c2 : (i < 2.5 ? c3 : c0));
  return mix(a, b, f);
}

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
  float energy = 0.44 + 0.3 * w1 + 0.16 * w2;

  vec3 mdir = rayDir(uMouse, horizon);
  float mt = CAM_H / max(-mdir.y, 0.02);
  vec2 mground = vec2(mdir.x * mt, mdir.z * mt + uTime * SPEED);
  float dm = length(center - mground);
  float spot = exp(-dm * dm * 1.6);
  float ripple = sin(dm * 7.0 - uTime * 3.2) * exp(-dm * 1.1);
  energy = clamp(energy + uMouseStrength * (spot * 0.9 + ripple * 0.3), 0.0, 1.5);

  float radius = mix(0.08, 0.28, clamp(energy, 0.0, 1.0));
  float dotMask = 1.0 - smoothstep(radius - aa, radius + aa, length(local));
  float lod = 1.0 - smoothstep(0.16, 0.42, aa);
  float fog = exp(-t * 0.15);
  float below = step(dir.y, 0.0);
  float alpha = dotMask * lod * fog * below * mix(0.42, 1.0, clamp(energy, 0.0, 1.0)) * uInk.w;

  float lightTheme = step(dot(uInk.rgb, vec3(0.333)), 0.5);
  float tone = mix(1.0, 0.72, lightTheme);
  vec3 hue = ramp(center.x * 0.035 + center.y * 0.02 + uTime * 0.03) * tone;
  float hot = smoothstep(0.4, 0.95, energy);
  vec3 dotColor = mix(mix(uInk.rgb, hue, 0.6), hue, hot);

  vec2 p = screenCoord(px);
  float dh = p.y - horizon;
  float h = abs(dh);
  float side = 1.0 - smoothstep(0.2, 1.3, abs(p.x));
  vec3 sky = ramp(p.x * 0.22 + uTime * 0.02) * tone;
  float line = (exp(-h * 16.0) * 0.16 + exp(-h * 70.0) * 0.22) * side * uAccent.w;
  float aurora = smoothstep(0.0, 0.04, dh) * exp(-max(dh, 0.0) * 4.0) * 0.2 * side * uAccent.w;
  float glow = line + aurora;

  float a = clamp(alpha + glow, 0.0, 1.0);
  vec3 color = min(dotColor * alpha + mix(uAccent.rgb, sky, 0.6) * line + sky * aurora, vec3(a));
  float fade = 1.0 - uScroll * 0.9;
  outColor = vec4(color, a) * fade;
}
`;
