---
name: scene-scaffolder
description: Scaffolds a new scene component for Ek Chhoti Si Kitaab. Use when starting work on any scene (01–12) from the Story Bible. Creates the TSX file, registers in sceneConfig.ts, and stubs ScrollTrigger boilerplate.
---

# Scene Scaffolder

Creates the scene component file and registers it in the shared scene configuration.

## Trigger

Called once per scene when the kitaab-builder agent begins work on a new scene.

## What it does

1. Creates `src/scenes/Scene{NN}{Name}.tsx` following the pattern of prior scenes (if any exist).
2. Registers the scene in `src/scenes/sceneConfig.ts` with:
   - `id`: scene number string ("01" .. "12")
   - `name`: scene name
   - `pinHeightVh`: scroll distance in viewport-heights (from sceneConfig in @agent-skills)
   - `layers`: array of required layer types (BG, MID, FG-ATMO, CHAR)
   - `hasCustomShader`: shader keys needed
   - `isHingeTransition`: true only for scenes 01, 09, 12
   - `isQuietScene`: true for scenes 04, 06, 09, 12
   - `musicCue`: from the scene config spec
3. Stubs `ScrollTrigger.create()` with `start`, `end`, `scrub: true`, `pin: true` — values left as `TODO` for `scroll-choreographer` to fill.
4. Adds a basic React component that imports the scene's layers and sets up the scroll trigger skeleton.

## What it does NOT do

- Does not write shader code.
- Does not write final animation timing.
- Does not touch `content/poetry.ts`.

## Reference

See @agent-skills section 4 for the full `sceneConfig.ts` schema and data.
See @spec Part 1 for the shot-bible entry per scene.
