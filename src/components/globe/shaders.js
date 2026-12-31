/**
 * Photo cards: rounded corners, an opening "burst" from the globe's core, and no far side in the
 * close-up. While its photo loads a card is a skeleton: deep green, with light passing over it.
 */
export const cardVertex = /* glsl */ `
  uniform float uOpen;
  attribute vec3 aCenter;
  attribute vec2 aLocal;
  attribute vec2 aHalf;
  attribute float aDelay;
  varying vec2 vUv;
  varying vec2 vLocal;
  varying vec2 vHalf;

  void main() {
    vUv = uv;
    vLocal = aLocal;
    vHalf = aHalf;
    float t = clamp(uOpen * 1.7 - aDelay * 0.7, 0.0, 1.0);
    t = 1.0 - pow(1.0 - t, 4.0);
    vec3 p = aCenter * t + (position - aCenter) * t;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

export const cardFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uDive;
  uniform float uRadius;
  uniform float uLoaded;
  uniform float uTime;
  varying vec2 vUv;
  varying vec2 vLocal;
  varying vec2 vHalf;

  void main() {
    vec2 q = abs(vLocal) - vHalf + uRadius;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
    float edge = fwidth(d);
    float alpha = 1.0 - smoothstep(-edge, 0.0, d);
    if (!gl_FrontFacing) alpha *= 1.0 - smoothstep(0.0, 0.6, uDive);
    if (alpha < 0.01) discard;
    float sweep = 1.0 - smoothstep(0.0, 0.5, abs(vUv.x - fract(uTime * 0.55) * 2.4 + 0.7));
    vec3 skeleton = mix(vec3(0.353, 0.576, 0.2), vec3(0.55, 0.74, 0.42), sweep); // --color-green-deep, lit
    gl_FragColor = vec4(mix(skeleton, texture2D(uMap, vUv).rgb, uLoaded), alpha);
  }
`;

/** White latitude / longitude lines of constant width, fading out towards the horizon */
export const gridVertex = /* glsl */ `
  varying vec2 vGrid;

  void main() {
    vGrid = uv * vec2(36.0, 18.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const gridFragment = /* glsl */ `
  uniform float uDive;
  uniform float uLine;
  varying vec2 vGrid;

  void main() {
    vec2 width = fwidth(vGrid);
    vec2 d = abs(fract(vGrid - 0.5) - 0.5) / width;
    vec2 line = (1.0 - smoothstep(uLine * 0.5, uLine * 0.5 + 1.0, d)) * (1.0 - smoothstep(0.06, 0.3, width));
    float alpha = max(line.x, line.y) * smoothstep(0.25, 1.0, uDive);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(1.0, 1.0, 1.0, alpha);
  }
`;
