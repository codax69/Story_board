---
name: scroll-choreographer
description: Wires GSAP ScrollTrigger pin/scrub and text reveal timing for Ek Chhoti Si Kitaab scenes. Use after scene layers, shaders, and text exist and need to be sequenced against scroll progress.
---

# Scroll Choreographer

Sequences all scene elements (layers, text, shader uniforms) against scroll progress.

## Trigger

Called by kitaab-builder after parallax-layer-builder, shader-author, and poetry content are in place for a scene.

## What it does

1. Fills in the `ScrollTrigger.create()` values stubbed by `scene-scaffolder`.
2. Times text-line reveals against scroll progress per the Story Bible pacing:
   - Scene 02: line-by-line reveal on scroll pin
   - Scene 07: wave-triggered word reveals (Khamoshi → Ehsaas → Tum)
   - Other scenes: per their specific beat descriptions
3. Maps narrative shader beats to GSAP tweens on the relevant uniform:
   - Scene 03: `uRainSpeed` slows to ~0.2 on "par ek tum ho"
   - Scene 06: `uBlurAmount` driven by scroll (rack-focus simulation)
   - Scene 10–11: `uTurn` per page turned
4. Sanity-checks that pin height gives each poetry line enough scroll-distance to breathe — no line should flash past in under ~1 second of scroll.
5. Wires Lenis ↔ ScrollTrigger integration per TRD §3.3.

## Key Pattern

```ts
// Each scene's ScrollTrigger drives both DOM text and Three.js uniforms
ScrollTrigger.create({
  trigger: sceneElement,
  start: "top top",
  end: `+=${pinHeightVh}vh`,
  scrub: true,
  pin: true,
  onUpdate: (self) => {
    const progress = self.progress;
    // Drive text reveals, shader uniforms, layer offsets
  }
});
```

## Reference

TRD §3.3 in @spec for Lenis + ScrollTrigger wiring.
@spec Part 1 for per-scene beat descriptions.
@agent-skills section 2.4 for the full skill specification.
