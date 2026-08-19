uniform float uTime;
uniform float uOpacity;
uniform vec3 uGlowColor;
uniform float uIntensity;
uniform float uRadius;

varying vec2 vUv;

void main() {
  vec2 p = vUv - 0.5;
  float d = length(p);

  // Crescent calculation: outer circle minus shifted inner circle
  float outerDisc = smoothstep(uRadius, uRadius - 0.01, d);
  
  // Cutout circle slightly shifted to create crescent
  vec2 cutoutCenter = vec2(0.045, 0.025);
  float cutoutDist = length(p - cutoutCenter);
  float innerCutout = smoothstep(uRadius * 0.96 - 0.01, uRadius * 0.96, cutoutDist);

  // Solid crescent body
  float crescent = outerDisc * innerCutout;

  // Layered soft bloom / atmospheric glow
  float glow1 = exp(-d * 8.0) * 0.6;
  float glow2 = exp(-d * 18.0) * 0.9;
  float glow3 = (0.015 / (d + 0.01)) * 0.3;

  // Gentle breathing shimmer
  float pulse = 0.95 + 0.05 * sin(uTime * 1.5);
  float totalGlow = (glow1 + glow2 + glow3) * uIntensity * pulse;

  vec3 coreColor = vec3(1.0, 0.98, 0.92);
  vec3 glowColor = uGlowColor;

  vec3 finalColor = crescent * coreColor + totalGlow * glowColor;
  float alpha = clamp(crescent + totalGlow * 0.8, 0.0, 1.0) * uOpacity;

  gl_FragColor = vec4(finalColor, alpha);
}
