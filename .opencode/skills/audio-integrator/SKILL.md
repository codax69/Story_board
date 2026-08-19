---
name: audio-integrator
description: Wires audio playback and per-scene volume automation for Ek Chhoti Si Kitaab. Use when adding the single instrumental track's volume curves or building the music on/off toggle.
---

# Audio Integrator

Sets up Howler.js playback with per-scene volume automation and the on/off toggle.

## Trigger

Called by kitaab-builder for any scene that needs audio ducking (all scenes with a `musicCue` in sceneConfig).

## What it does

1. Sets up Howler.js playback with a `GainNode`-driven volume curve keyed to `sceneConfig.ts` music cue values.
2. Volume automation per scene:
   - `soft-piano` → gentle, quiet piano
   - `piano-ambient` → piano + ambient layers
   - `near-silent` → near silence (Scenes 04, 06, 09)
   - `ambient-waves` → ambient/ocean textures (Scenes 07, 08)
   - `piano-return` → piano returns (Scenes 10, 11, 12)
3. Builds the persistent on/off toggle UI — small, unobtrusive.
4. Ensures autoplay is never aggressive: track starts only after a user gesture (first scroll or Scene 01 click), never on page load.

## Implementation

- Single continuous instrumental track (mp3/ogg).
- Volume ducking tied to scroll progress via `sceneConfig.ts` music cue per scene.
- Toggle persists across scroll.

## Reference

TRD §3.1 (Howler.js choice) in @spec.
@spec Part 1 for per-scene music notes.
@agent-skills section 2.6 for the full skill specification.
