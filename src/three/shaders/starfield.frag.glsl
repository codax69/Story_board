uniform float uTime;
uniform float uOpacity;
uniform vec2 uResolution;
uniform vec2 uPointer;

varying vec2 vUv;

// Pseudo-random hash
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// 2D Noise
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// Star layer generator
float starLayer(vec2 uv, float scale, float speed, float time) {
  vec2 id = floor(uv * scale);
  vec2 gv = fract(uv * scale) - 0.5;

  float n = hash21(id);
  // Random position offset in grid cell
  vec2 offset = vec2(sin(n * 6.28 + time * 0.1), cos(n * 6.28 + time * 0.1)) * 0.35;
  float d = length(gv - offset);

  // Twinkle variation
  float twinkle = sin(time * speed + n * 62.83) * 0.5 + 0.5;
  twinkle = pow(twinkle, 3.0);

  // Soft glowing point star
  float star = (0.006 / (d + 0.008)) * smoothstep(0.7, 0.99, n) * (0.4 + 0.6 * twinkle);
  
  // Occasional diffraction spike for bright stars
  if (n > 0.97) {
    float ray = max(0.0, 1.0 - abs(gv.x - offset.x) * 20.0) * max(0.0, 1.0 - abs(gv.y - offset.y) * 20.0);
    star += ray * 0.3 * twinkle;
  }
  
  return star;
}

void main() {
  vec2 uv = vUv;
  
  // Parallax subtle drift from pointer
  uv += (uPointer - 0.5) * 0.02;

  // Background deep gradient: near-black charcoal with subtle midnight blue
  vec3 bgCol = mix(vec3(0.02, 0.02, 0.035), vec3(0.008, 0.008, 0.012), length(uv - 0.5) * 1.3);
  
  // Soft ambient cosmic dust / nebula haze
  float neb = noise(uv * 3.0 + uTime * 0.02) * noise(uv * 6.0 - uTime * 0.01);
  vec3 nebulaCol = mix(vec3(0.04, 0.03, 0.07), vec3(0.08, 0.05, 0.03), uv.y);
  bgCol += nebulaCol * neb * 0.45;

  // Layered stars at different depths
  float stars1 = starLayer(uv, 35.0, 2.5, uTime);
  float stars2 = starLayer(uv + vec2(0.35, 0.72), 65.0, 4.0, uTime);
  float stars3 = starLayer(uv + vec2(0.81, 0.19), 110.0, 1.8, uTime);

  vec3 starColor1 = vec3(0.98, 0.94, 0.85); // warm gold-white
  vec3 starColor2 = vec3(0.88, 0.92, 1.0);  // cool white
  vec3 starColor3 = vec3(1.0, 0.88, 0.65);  // warm amber

  vec3 finalColor = bgCol + stars1 * starColor1 + stars2 * starColor2 * 0.8 + stars3 * starColor3 * 0.6;

  // Soft vignette
  float vignette = smoothstep(1.3, 0.2, length(vUv - 0.5));
  finalColor *= vignette;

  gl_FragColor = vec4(finalColor, uOpacity);
}
