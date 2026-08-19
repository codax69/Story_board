---
name: lottie-flourish-integrator
description: Adds small Lottie/Bodymovin flourish animations to Ek Chhoti Si Kitaab. Use for the music-toggle icon, moon twinkle, handwritten squiggle, and page-corner flip hints. Never use for full scenes or character art.
---

# Lottie Flourish Integrator

Drops in small vector flourish animations via Lottie.

## Trigger

Called when adding any of the identified small UI/flourish elements.

## Approved Flourishes

| Element | Scene | Description |
|---------|-------|-------------|
| Music toggle icon | Persistent | On/off state micro-animation |
| Moon twinkle | 01 | Subtle twinkle loop on moon icon (separate from the shader starfield) |
| Handwritten squiggle | 02 | Underline squiggle under "Pata nahi kyun…" |
| Page corner flip hint | 10–11 | Soft page-corner flip icon |

## What it does

1. Drops the Bodymovin JSON into `src/ui/lottie/`.
2. Mounts via `lottie-web` or `@lottiefiles/react-lottie-player`.
3. Sized and positioned as a DOM overlay (not inside the Three.js canvas).

## Constraint

**Never use this skill for full-scene backgrounds or character art** — those stay in the Three.js/shader pipeline. If asked to Lottie-animate something larger than a small icon-scale flourish, flag it back to the agent.

## Reference

TRD §3.8 in @spec for where Lottie earns its place.
@agent-skills section 2.7 for the full skill specification.
