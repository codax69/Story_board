---
name: parallax-layer-builder
description: Builds parallax layer components for Ek Chhoti Si Kitaab scenes. Use when a scene requires BG/MID/FG-ATMO layers moving at different scroll speeds (primarily Scenes 03, 05, 07).
---

# Parallax Layer Builder

Implements the `ParallaxLayer` component instances for layered parallax scenes.

## Trigger

Called by kitaab-builder after scene-scaffolder, for any scene with BG/MID/FG-ATMO layers.

## What it does

1. Implements `ParallaxLayer` component instances per TRD §3.4 (see @spec).
2. Sets `depth` (Z position) and `speedFactor` per layer role:
   - `BG` ≈ 0.2 (slowest, far background)
   - `MID` ≈ 0.5 (midground)
   - `FG-ATMO` ≈ 1.0–1.3 (foreground atmosphere, fastest)
3. Wires each layer's texture load from `/assets/scene{NN}/{layer}.png`.
4. Uses solid-color placeholder fallback if the art asset isn't generated yet.
5. Ensures the layer meshes are added to the shared Three.js scene graph (not a new Canvas).

## Speed Factor Convention

Keep these consistent across all scenes so parallax feels like one coherent visual language:
- Far BG elements drift slowly (0.2x scroll speed)
- Midground elements move at moderate speed (0.5x)
- Foreground atmosphere layers move at or slightly faster than scroll (1.0–1.3x)

## Reference

TRD §3.4 in @spec for the exact parallax layer pattern.
@agent-skills section 2.2 for the full skill specification.
