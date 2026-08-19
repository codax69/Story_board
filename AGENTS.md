# Ek Chhoti Si Kitaab — Context Rules

## Project Overview

A single-recipient, scroll-driven cinematic web experience presenting original Hindi poetry as a 12-scene animated motion-comic. This is a personal gift, not a product for scale. Success is emotional impact, not metrics.

**Stack:** React 18 + Vite, Lenis smooth-scroll, GSAP + ScrollTrigger, Three.js (@react-three/fiber), GLSL shaders, Howler.js, Lottie.

**Source files:**
- `@spec` → `ek-chhoti-si-kitaab-spec.md` (Story Bible + PRD + TRD + Art Spec)
- `@agent-skills` → `kitaab-agent-and-skills.md` (Agent workflow + sceneConfig)

## Code Conventions

### File Structure
```
src/
  App.tsx                    — Lenis init, global ScrollTrigger config
  scenes/Scene{NN}{Name}.tsx — one file per scene
  scenes/sceneConfig.ts      — single source of truth for scene metadata
  three/
    Canvas.tsx               — ONE persistent <Canvas> for all scenes
    layers/ParallaxLayer.tsx — reusable parallax mesh component
    shaders/*.glsl           — all GLSL shaders live here
  content/poetry.ts          — ALL Hindi text, keyed by scene ID
  audio/AudioManager.ts      — Howler.js + volume automation
  ui/lottie/*.json           — Bodymovin exports
  transitions/               — hinge transition hooks
```

### Rules
1. **Never create a new `<Canvas>`** — all Three.js content goes into the single shared canvas.
2. **Never hardcode Hindi text in components** — always import from `content/poetry.ts`.
3. **One shader per effect** — check `src/three/shaders/` before writing new GLSL. Reuse existing shaders.
4. **Build scenes in order** (01→12). Transitions depend on the previous scene's exit state.
5. **Always include fallbacks** — `prefers-reduced-motion` CSS path + no-WebGL static-image path for every scene.
6. **Respect quiet scenes** (04, 06, 09, 12) — these are deliberately minimal. No extra particles, shaders, or animation beyond what the brief specifies.

### Parallax Speed Factors
- `BG` ≈ 0.2 (far background, slowest)
- `MID` ≈ 0.5 (midground)
- `FG-ATMO` ≈ 1.0–1.3 (foreground, fastest)

### Asset Naming
- Scene art: `/assets/scene{NN}/{layer}.png` (e.g. `scene03_fg-atmo.png`)
- Shaders: `src/three/shaders/{name}.frag.glsl` + `{name}.vert.glsl`

### Git Conventions
- Commit messages: `scene(nn): description` for scene work
- Commit messages: `feat: description` for infrastructure

## Emotional Pacing Rules

| Scene | Tone | Rule |
|-------|------|------|
| 01 | Hook/curiosity | Cinematic opening, starfield shader, text types in on load |
| 02 | Intimate warmth | Film-grain dissolve, slow push-in, handwritten note parallax |
| 03 | Romantic longing | Rain shader with pointer interaction, rain slows on punchline |
| 04 | **Quiet** | Text-only, high-contrast, stars thin to one point → her face |
| 05 | Playful warmth | Photobook pages in 3D, personality beat on photo 3 |
| 06 | **Quiet** | Rack-focus blur, single highest-impact frame — do not over-animate |
| 07 | Vast presence | Ocean/wave shader, word-by-word reveal synced to waves |
| 08 | Distance/longing | Sparsest scene — two glowing points, connecting light-thread |
| 09 | **Quiet** | Text only, black BG, no shader/particles/music — a held breath |
| 10 | Return | 3D book with page-turn shader, orbit camera |
| 11 | Writing | Book reopens, words written on blank pages, identical close to 10 |
| 12 | **Quiet** | Moon callback to Scene 01, "Close Book" reverses intro |

## Performance Rules
- Texture cap: 1x on `devicePixelRatio ≤ 1`, max 2x (never 3x/4x).
- Lazy-load each scene's textures ~1 scene ahead of scroll position.
- Target 60fps on iPhone 12-class hardware, never below 30fps.
- Lighthouse mobile ≥ 80, total initial payload < 3–4MB.

## Privacy Rules
- Unlisted/unindexed deployment (`robots.txt: Disallow: /`).
- Unguessable URL slug.
- No analytics beyond optional "did she open it" ping (opt-in, explainable).
