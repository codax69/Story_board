---
name: shader-author
description: Writes GLSL shader code for Ek Chhoti Si Kitaab scenes. Use when a scene requires a custom shader effect: starfield, rain, ripple, wave, page-curl, blur-focus, bloom/glow, film-grain.
---

# Shader Author

Writes vertex and fragment shaders and wraps them as reusable Three.js materials.

## Trigger

Called by kitaab-builder when a scene brief specifies a GLSL effect not yet implemented.

## What it does

1. Writes `.vert.glsl` / `.frag.glsl` pairs (or single fragment shaders for simple effects).
2. Exposes exactly the uniforms the narrative needs — no more, no fewer. Every exposed uniform must map to something GSAP will actually animate.
3. Wraps each shader as a reusable `@react-three/drei` `shaderMaterial`.
4. Documents uniform bindings so `scroll-choreographer` knows what to tween.

## Required Shader Catalog

| Shader | Key | Scenes | Key Uniforms |
|--------|-----|--------|--------------|
| Starfield | `starfield` | 01, 04 | `uTime`, `uDensity` |
| Rain + Ripple | `rain` | 03 | `uTime`, `uSpeed`, `uPointer` |
| Wave/Ocean | `wave` | 07 | `uTime`, `uPhase`, `uAmplitude` |
| Page Curl | `pageCurl` | 05, 10, 11 | `uTurn` (0=flat, 1=turned) |
| Blur/Rack-Focus | `blurFocus` | 06 | `uBlurAmount` (driven by scroll) |
| Bloom/Glow | `bloom` | 01, 08, 12 | `uIntensity` |
| Film Grain | `grain` | 02 | `uTime`, `uIntensity` |

## Constraint

Once a shader exists for an effect (e.g. rain), **reuse it** across scenes — do not write a second rain shader. Check `src/three/shaders/` first.

## Example: Rain Shader (from TRD §3.5)

```glsl
uniform float uTime;
uniform float uSpeed;      // GSAP-driven: slows to ~0.2 on "par ek tum ho" beat
uniform vec2  uPointer;    // mouse/touch for ripple interaction
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  uv.y += uTime * uSpeed;
  float streak = fract(uv.y * 40.0 + sin(uv.x * 80.0) * 0.1);
  float rain = smoothstep(0.98, 1.0, streak);
  float distToPointer = distance(vUv, uPointer);
  float ripple = smoothstep(0.15, 0.0, distToPointer) * 0.4;
  gl_FragColor = vec4(vec3(0.8, 0.85, 0.95), rain + ripple);
}
```

## Reference

TRD §3.5 in @spec for shader conventions.
@agent-skills section 2.3 for the full skill specification.
