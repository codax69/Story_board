# Ek Chhoti Si Kitaab — Agent & Skills Spec

This defines a **build agent** (the orchestrator that turns Part 1–3 of the main spec into a
working repo) and a set of **individual skills** it calls along the way. Written in a
portable `SKILL.md`-style format so it works whether you run it through Claude Code, a Gemini
CLI agent, or any harness that supports named skills with trigger conditions.

Two tracks of work, two different tools, one shared source of truth (`sceneConfig.ts` +
`poetry.ts` from the TRD):

- **Art track** → Gemini model (image generation) — produces layered PNG assets
- **Build track** → coding agent (Claude Code, Cursor, etc.) — produces the React/Three.js/GSAP app

---

## 1. AGENT — `kitaab-builder`

### Role
A build agent responsible for turning the Story Bible + PRD + TRD (main spec doc) into a working,
deployable repo, scene by scene, without losing the emotional pacing/restraint called out for
Scenes 04, 06, 09, 12.

### Inputs it needs at start
1. The main spec doc (`ek-chhoti-si-kitaab-spec.md`) — source of truth for all requirements
2. `sceneConfig.ts` schema (defined below in 1.3) — it should create this first, before any scene
3. Generated art assets from the `gemini-art-generator` skill (can proceed with placeholder
   colored rectangles per layer if art isn't ready yet — do not block scene-building on art)
4. One instrumental audio track (mp3/ogg) — placeholder silence is fine until final track is ready

### Operating principles (the agent should hold itself to these)
- **Scene order matters.** Build and test scenes in story order (01→12), never out of order —
  transitions depend on the previous scene's exit state.
- **Respect the quiet scenes.** Scenes 04, 06, 09, 12 are specified as minimal/restrained. If the
  agent finds itself adding extra shader flourish, particle effects, or animation to these scenes
  "to make them feel complete," that is a signal to stop and re-read the brief — restraint is the
  requirement, not a placeholder state.
- **One persistent Canvas.** Never let a scene implementation spin up its own `<Canvas>` — all
  Three.js content mounts into the single shared canvas established in `App.tsx` (TRD §3.2).
- **Ship a reduced-motion + no-WebGL fallback path for every scene**, not just as a final pass —
  build each scene with the fallback from the start so it's never bolted on afterward.
- **Never hardcode Hindi poetry strings inside component files.** Every scene pulls its text from
  `content/poetry.ts`. This keeps text edits (which will happen right up until send-day) from
  requiring a code review of animation logic.
- **Checkpoint after every scene**, not just at the end: run it in isolation (mobile viewport +
  desktop), confirm scroll pacing feels right, before moving to the next scene.

### Workflow (loop, run once per scene 01–12)
1. Read that scene's entry from the Story Bible (Part 1 of main spec).
2. Confirm required art layers exist in `/assets/scene{NN}/`; if missing, flag for the
   `gemini-art-generator` skill rather than blocking (use placeholder solid-color planes).
3. Invoke `scene-scaffolder` skill to generate the scene's file + register it in `sceneConfig.ts`.
4. Invoke `parallax-layer-builder` skill for any BG/MID/FG-ATMO layers in that scene.
5. Invoke `shader-author` skill for any custom GLSL called for in that scene's brief.
6. Invoke `scroll-choreographer` skill to wire GSAP ScrollTrigger pin/scrub + text reveal timing.
7. If the scene is one of the 4 hinge transitions (01→02, 09→10, 12→close): invoke
   `transition-hook-builder` skill.
8. If the scene needs audio ducking: invoke `audio-integrator` skill.
9. Invoke `qa-pass` skill (mobile perf check, reduced-motion fallback check, restraint check on
   quiet scenes).
10. Mark scene complete in `sceneConfig.ts`, move to next scene.

### Stopping conditions / escalate to human
- Any scene where the "restraint vs. spectacle" call is ambiguous (agent should describe the
  tradeoff and ask, rather than default to "more animation").
- Any asset that fails the `gemini-art-generator` consistency check twice in a row for the same
  layer (likely means the character reference sheet itself needs regenerating).
- Performance budget exceeded (Lighthouse mobile < 80, or bundle > 4MB pre-lazy-load) after a
  scene is added — flag before proceeding rather than compounding the issue across more scenes.

---

## 2. SKILLS (build track)

### 2.1 `scene-scaffolder`
**Use when:** Starting work on a new scene from the Story Bible.
**Does:**
- Creates `src/scenes/Scene{NN}{Name}.tsx` following the pattern of prior scenes
- Registers the scene in `sceneConfig.ts` with: id, pin height (scroll distance), required
  layers, music cue key, hinge-transition flag (true only for 01→02, 09→10, 12→close)
- Stubs the ScrollTrigger boilerplate (`start`, `end`, `scrub: true`, `pin: true`) with values
  left as `TODO` for `scroll-choreographer` to fill in
**Does NOT:** write shader code, write final animation timing, or touch `poetry.ts`

### 2.2 `parallax-layer-builder`
**Use when:** A scene brief specifies BG/MID/FG-ATMO layers moving at different scroll-speeds
(Scenes 03, 05, 07 primarily).
**Does:**
- Implements the `ParallaxLayer` component instance for each required layer per TRD §3.4
- Sets `depth` (Z position) and `speedFactor` per layer role: BG ≈0.2, MID ≈0.5, FG-ATMO ≈1.0–1.3
- Wires each layer's texture load from `/assets/scene{NN}/{layer}.png`, with a solid-color
  placeholder fallback if the asset isn't generated yet
**Reference:** TRD §3.4 for the exact speed-factor convention — keep it consistent across scenes
so parallax feels like one coherent visual language, not scene-by-scene reinvention.

### 2.3 `shader-author`
**Use when:** A scene brief calls for a specific GLSL effect not yet implemented (rain, wave,
page-curl, blur-focus, starfield, bloom/glow, film-grain — TRD §3.5).
**Does:**
- Writes the `.vert.glsl` / `.frag.glsl` pair (or single fragment shader for simple effects)
- Exposes exactly the uniforms the narrative needs to control (e.g. `uRainSpeed`,
  `uTurn`, `uBlurAmount`, `uPointer`) — no more, no fewer; every exposed uniform should map to
  something GSAP will actually animate
- Wraps it as a reusable `@react-three/drei` `shaderMaterial` so it can be reused across scenes
  (e.g. the bloom shader used in both Scene 01's moon and Scene 12's callback moon)
**Constraint:** Once a shader exists for an effect (e.g. rain), reuse it — don't write a second
rain shader for a different scene. Check `src/three/shaders/` first.

### 2.4 `scroll-choreographer`
**Use when:** A scene's layers/text/shader exist and now need to be sequenced against scroll.
**Does:**
- Fills in the `ScrollTrigger.create()` values stubbed by `scene-scaffolder`
- Times text-line reveals against scroll progress (per Story Bible pacing — e.g. Scene 02's
  line-by-line reveal, Scene 07's wave-triggered word reveals)
- Maps any narrative shader beats (e.g. Scene 03's rain slowing on "par ek tum ho") to GSAP
  tweens on the relevant uniform
- Sanity-checks that pin height gives each line enough scroll-distance to breathe — no scene
  should force multiple poetry lines to flash past in under ~1 second of scroll

### 2.5 `transition-hook-builder`
**Use when:** Building one of the 4 hinge transitions (01→02 book-open, 09→10 book-return, 12→
close, and the reverse-close on the "Close Book" button).
**Does:** Implements `useSceneTransition()` per TRD §3.8 — the Barba-lifecycle *pattern*
(`leave → transition → enter`), not the Barba router. Each hinge gets its own transition
definition inside `src/transitions/`.
**Constraint:** These are the only 4 places in the app that should feel like a "hard cut" rather
than a continuous scroll-scrub — resist the urge to apply this pattern to ordinary scene-to-scene
scroll boundaries.

### 2.6 `audio-integrator`
**Use when:** Wiring the single instrumental track's per-scene volume automation (TRD's Howler.js
choice) or building the on/off toggle.
**Does:**
- Sets up Howler.js playback + a `GainNode`-driven volume curve keyed to `sceneConfig.ts`'s
  per-scene music cue values (per Part 1's music notes: soft piano → piano+ambient → near-silent
  → ambient/waves → piano return)
- Builds the persistent on/off toggle UI (small, unobtrusive, per PRD F2)
- Ensures autoplay is never aggressive — track should only start after a user gesture (the first
  scroll or the Scene 01 click), never on page load, per Part 1's explicit note

### 2.7 `lottie-flourish-integrator`
**Use when:** Adding one of the small recurring UI/flourish animations identified in TRD §3.8
(music-toggle icon, moon twinkle, handwritten squiggle).
**Does:** Drops the Bodymovin JSON into `src/ui/lottie/`, mounts via `lottie-web`, sized and
positioned as a DOM overlay (not inside the Three.js canvas).
**Constraint:** Never use this skill for full-scene backgrounds or character art — those stay in
the shader/Three.js pipeline. If asked to Lottie-animate something bigger than a small icon-scale
flourish, flag it back to the agent rather than proceeding.

### 2.8 `qa-pass`
**Use when:** A scene's implementation is functionally complete, before marking it done.
**Checklist it runs:**
- [ ] Plays correctly at mobile viewport width (primary target device, per PRD §2.2)
- [ ] `prefers-reduced-motion` fallback renders and still tells the full scene's story
- [ ] No-WebGL fallback renders (static image + CSS, per TRD §3.7)
- [ ] For quiet scenes (04, 06, 09, 12): confirms no shader/particle/animation has been added
  beyond what the brief specifies — this is a restraint check, not a completeness check
- [ ] Scroll distance gives poetry lines enough time on screen (no line under ~1s visible)
- [ ] Texture sizes respect the DPI cap (TRD §3.7 — never load 3x/4x assets)

### 2.9 `deployment`
**Use when:** All 12 scenes pass QA.
**Does:** Vite production build → deploy to chosen static host → sets `robots.txt: Disallow: /`
→ generates an unguessable URL slug (per PRD §2.6 privacy note) → confirms OG image renders
correctly for the link preview if shared.

---

## 3. SKILL (art track) — `gemini-art-generator`

This is the same skill defined in Part 4 of the main spec doc (`ek-chhoti-si-kitaab-spec.md`),
included here as a pointer so the build agent knows it exists as a sibling track:

- **Runs on:** Gemini image-generation model (separate from the coding agent above)
- **Produces:** layered transparent PNGs per scene, saved to `/assets/scene{NN}/{layer}.png`
  matching exactly the paths `parallax-layer-builder` expects
- **Key dependency:** the locked character reference sheet (generate once, first, before any
  other art) — see main spec §4.3
- **Full prompt library:** main spec §4.4

**Handoff contract between the two tracks:** the build agent should never block scene development
on art being ready — it builds against placeholder solid-color planes at the correct dimensions/
aspect ratio, and swaps in real assets via `parallax-layer-builder` re-runs once the art track
delivers them to the expected file path. This lets both tracks run in parallel rather than
sequentially.

---

## 4. `sceneConfig.ts` — shared schema both tracks read from

```ts
export interface SceneConfig {
  id: string;                 // "01" .. "12"
  name: string;                // "Cover", "PehlaPanna", ...
  pinHeightVh: number;         // scroll distance dedicated to this scene, in viewport-heights
  layers: Array<'BG' | 'MID' | 'FG-ATMO' | 'CHAR'>;
  hasCustomShader: string[];   // e.g. ["rain", "ripple"] — keys into src/three/shaders/
  isHingeTransition: boolean;  // true only for 01, 09, 12 (and the reverse-close action)
  isQuietScene: boolean;       // true for 04, 06, 09, 12 — signals qa-pass to run the restraint check
  musicCue: 'soft-piano' | 'piano-ambient' | 'near-silent' | 'ambient-waves' | 'piano-return';
}

export const scenes: SceneConfig[] = [
  { id: '01', name: 'Cover', pinHeightVh: 150, layers: ['BG'], hasCustomShader: ['starfield','bloom'], isHingeTransition: true, isQuietScene: false, musicCue: 'soft-piano' },
  { id: '02', name: 'PehlaPanna', pinHeightVh: 200, layers: ['BG','CHAR'], hasCustomShader: ['grain'], isHingeTransition: false, isQuietScene: false, musicCue: 'piano-ambient' },
  { id: '03', name: 'Baarish', pinHeightVh: 250, layers: ['BG','MID','FG-ATMO'], hasCustomShader: ['rain'], isHingeTransition: false, isQuietScene: false, musicCue: 'piano-ambient' },
  { id: '04', name: 'TumKehtiHo', pinHeightVh: 180, layers: ['MID','CHAR'], hasCustomShader: ['starfield'], isHingeTransition: false, isQuietScene: true, musicCue: 'near-silent' },
  { id: '05', name: 'TumhariAankhein', pinHeightVh: 300, layers: ['CHAR'], hasCustomShader: ['pageCurl'], isHingeTransition: false, isQuietScene: false, musicCue: 'piano-ambient' },
  { id: '06', name: 'WohZulfein', pinHeightVh: 200, layers: ['CHAR'], hasCustomShader: ['blurFocus'], isHingeTransition: false, isQuietScene: true, musicCue: 'near-silent' },
  { id: '07', name: 'TumhariMaujoodgi', pinHeightVh: 250, layers: ['BG','MID','FG-ATMO'], hasCustomShader: ['wave'], isHingeTransition: false, isQuietScene: false, musicCue: 'ambient-waves' },
  { id: '08', name: 'Dooriyan', pinHeightVh: 200, layers: ['MID'], hasCustomShader: ['bloom'], isHingeTransition: false, isQuietScene: false, musicCue: 'ambient-waves' },
  { id: '09', name: 'PhirBhi', pinHeightVh: 150, layers: [], hasCustomShader: [], isHingeTransition: false, isQuietScene: true, musicCue: 'near-silent' },
  { id: '10', name: 'TheBook', pinHeightVh: 250, layers: ['MID','CHAR'], hasCustomShader: ['pageCurl'], isHingeTransition: true, isQuietScene: false, musicCue: 'piano-return' },
  { id: '11', name: 'HarPanna', pinHeightVh: 200, layers: ['MID'], hasCustomShader: ['pageCurl'], isHingeTransition: false, isQuietScene: false, musicCue: 'piano-return' },
  { id: '12', name: 'Ending', pinHeightVh: 180, layers: ['BG'], hasCustomShader: ['bloom'], isHingeTransition: true, isQuietScene: true, musicCue: 'piano-return' },
];
```

This file is the contract every skill above reads from and writes into — keep it as the single
source of truth rather than letting individual scene components duplicate this data.
