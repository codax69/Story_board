# Ek Chhoti Si Kitaab — Animated Web Experience
### Story Bible · PRD · TRD · Gemini Agent & Skill Spec

Stack target: **React + Three.js + GSAP (ScrollTrigger) + Lenis + WebGL shaders**
Visual language: **2D anime-inspired Indian illustration, rotoscope-feel, parallax/2.5D depth, cinematic camera, motion-comic compositing**

---

## PART 1 — STORY & SHOT BIBLE

Each page below is written as a **shot list**, not just a script. Every scene is broken into
**layers** (what gets drawn as separate transparent PNGs/SVGs so Three.js can move them at
different depths), a **camera move**, a **shader/FX** note, and the **GSAP ScrollTrigger beat**
that drives it. This is the document your illustrator (or Gemini, see Part 4) and your
developer both work from.

**Layer convention used throughout:**
`BG` = background (sky, mountains, ocean, stars) · `MID` = environment midground (hills, water,
book pages) · `FG-ATMO` = atmosphere overlay (rain, particles, grain, glow) · `CHAR` = her
illustrated character/portrait layer · `TXT` = poetry text layer (own DOM/CSS layer, not baked
into art)

---

### Scene 01 — The Cover
- **Layers:** `BG` starfield (looping shader plane) → `MID` tiny glowing moon (bloom shader) → `TXT`
- **Camera:** Static, very slow ambient drift (parallax on mouse move, ±8px)
- **FX:** Custom GLSL starfield shader (twinkle via sine noise), soft vignette
- **Beat:** Text types in line-by-line on load (no scroll needed yet — this is the hook). CTA
  "Open the first page ↓" pulses gently.
- **Transition out:** A GSAP timeline plays a **book-opening wipe** (two illustrated "page" panels
  rotate open on Y-axis in Three.js, like literal book covers) before scene 02 loads. This is the
  only hand-off that should feel like "opening a physical object."

### Scene 02 — Pehla Panna
- **Layers:** `BG` soft warm gradient (paper/cream tone, not black) → `CHAR` her illustrated
  portrait (natural pose) → `TXT` + one small handwritten annotation layer
- **Camera:** Slow push-in (scale 1.0 → 1.05 over the scroll length of the section)
- **FX:** Photo/illustration fades in with a **film-grain dissolve shader**, not a plain opacity
  fade — reinforces the "diary" feeling
- **Beat:** Lines reveal on scroll pin (ScrollTrigger `pin: true`, `scrub: true`) so each couplet
  arrives with a small scroll nudge, not autoplay
- **Detail:** Handwritten note ("Pata nahi kyun…") is a separate small SVG layer that drifts
  independently (parallax factor ~1.3x of `CHAR`) to feel hand-placed, like a sticky note

### Scene 03 — Baarish 🌧️
- **Layers:** `BG` mountains (2 depth bands: far ridge, near ridge) → `MID` river with reflection
  → `FG-ATMO` rain shader (fullscreen quad) → `TXT`
- **Camera:** Slow lateral tracking pan across the valley as user scrolls (classic parallax:
  far ridge moves 0.2x scroll speed, near ridge 0.5x, rain layer 1x+)
- **FX:** Custom **rain shader** with distance-based streak length + splash particles on the
  river layer; ripple/caustic shader on the water plane
- **Interaction:** Pointer-reactive raindrops — use a small GPU particle system (Three.js
  `Points` + custom shader) that repels/ripples near the cursor
- **Beat:** On the punchline ("Par ek tum ho…") the rain **slows down** (animate a `uRainSpeed`
  uniform via GSAP) as her portrait silhouette fades in behind the rain layer

### Scene 04 — "Tum kehti ho…"
- **Layers:** `BG` pure black → `MID` procedural stars (instanced particles) → `CHAR` final portrait
- **Camera:** Static, but slow dolly-in as stars thin out, ending centered on her face
- **FX:** Stars shrink/fade one by one (GSAP stagger on particle opacity attribute) until **one
  point remains**, which then cross-fades into her photo — literal "chaand bhi kuch khaas nahi"
  → she *is* the moon
- **Beat:** This is a text-only, high-contrast scene. No music swell — keep it quiet, let the
  emptying frame carry the emotion.

### Scene 05 — Tumhari Aankhein (Photography-Book Chapter)
- **Layers:** Three sequential `CHAR` portraits, each its own scene, laid out as literal
  "book pages" in 3D space (Three.js plane meshes with slight page-curl shader at the edges)
- **Camera:** Instead of scrolling *past* photos, the camera **moves between page-planes** in
  Z-depth — a 2.5D "flip through a photobook" camera path (use a GSAP-driven camera position
  tween along a spline)
- **FX:** Subtle **page-curl / paper-grain shader** on each portrait plane; soft directional
  light shader for a "held under a lamp" feel
- **Beat:** Photo 3 (funny/angry expression) gets a **personality beat** — a tiny handwritten
  "haan, ye wala 😶" tag pops in with a spring-scale animation, breaking the reverence with warmth

### Scene 06 — Woh Zulfein… (the emotional peak)
- **Layers:** `BG` soft blur wash → `CHAR` hair-focused portrait → `TXT`
- **Camera:** Slow rack-focus simulated via a **blur shader** (radial/gaussian blur uniform driven
  by scroll progress) — image starts fully blurred, sharpens as user scrolls, mirroring "hawa se
  ulajhti zulfein" becoming clear
- **FX:** As the final line lands ("…par mujhe tumhara hona hi khoobsurat lagta hai"), **everything
  else fades** — background, secondary text — leaving only her portrait and that one line,
  full-bleed. This should be the single most restrained, highest-impact frame in the whole piece.
  Do not over-animate it. Let it hold.

### Scene 07 — Tumhari Maujoodgi 🌊
- **Layers:** `BG` deep ocean gradient → `MID` moon reflection plane → `FG-ATMO` wave-crest shader
  → `TXT` (word-by-word reveal)
- **Camera:** Slow, continuous forward drift, like a boat gliding — never fully stops
- **FX:** **Wave shader** (sine-based vertex displacement + foam texture at crest) — each wave
  crossing the screen triggers the next word to reveal (drive via ScrollTrigger progress mapped
  to wave phase, e.g. `Khamoshi → Ehsaas → Tum`)
- **Beat:** Moon reflection ripples in sync with the wave shader for cohesion

### Scene 08 — Dooriyan
- **Layers:** `BG` black → `MID` two glowing point-lights (`CHAR-you`, `CHAR-her`, simple bloom dots)
- **Camera:** Static, minimal — this scene is about *distance between two points*, not spectacle
- **FX:** Points move via GSAP along scroll-scrubbed paths: close → apart → close again, each
  transition timed to a text beat. Use a thin **connecting light-thread shader** between the
  points that stretches/dims as they separate — a subtle physicalization of longing
- **Beat:** Keep this scene visually the *sparsest* in the whole site — the emptiness is the point

### Scene 09 — Phir Bhi…
- **Layers:** `TXT` only, black background, no character art
- **Camera:** No movement at all
- **FX:** None. No shader, no particles, no music swell (per your original note: "no dramatic
  music, no animation, just your words"). This scene is a deliberate rest — a held breath before
  the book returns. Preserve this restraint exactly.

### Scene 10 — The Book 📖
- **Layers:** Full 3D book mesh (Three.js) with page-turn shader; `CHAR` portraits and `TXT`
  baked onto individual page textures
- **Camera:** Orbits slightly around the book as pages turn (small arc, not a full 360)
- **FX:** Real **page-turn shader** (bend/curl deformation on the page mesh + soft drop-shadow
  under the lifting page) synced to scroll — each scroll increment turns one page
- **Beat:** Ends with the book physically closing (page mesh rotates flat, camera settles)

### Scene 11 — Har Panna
- **Layers:** Book reopens to blank pages → `TXT` fades in one line per page-turn
- **Camera:** Same book-camera rig as Scene 10, reused for continuity
- **FX:** Identical page-turn shader; pages are otherwise empty (cream/paper texture only) so
  the words feel like they're being written in real time
- **Beat:** Book closes again at the end — this closing gesture should feel identical to Scene 10's,
  a visual rhyme

### Scene 12 — The Ending
- **Layers:** `BG` black → tiny glowing moon (reuse Scene 01's moon shader for a full-circle callback)
  → `TXT`
- **Camera:** Static
- **FX:** Minimal glow/bloom only
- **Beat:** Lines arrive slowly, generously spaced. Final signature "— R" holds. Then a single
  quiet **"Close Book"** control — clicking it plays the Scene-01 book-cover animation in reverse,
  closing the whole site like a physical object. No CTA, no request, exactly as you specified.

---

## PART 2 — PRODUCT REQUIREMENTS DOCUMENT (PRD)

### 2.1 Purpose
A single-recipient, scroll-driven cinematic web experience ("Ek Chhoti Si Kitaab") that presents
original Hindi poetry and illustrated/photographic portraits as a 12-scene animated motion-comic.
Not a product for scale — a crafted, personal artifact. Success is emotional impact and
smoothness of experience, not conversion or retention metrics.

### 2.2 Audience & Context of Use
- **Primary (only) user:** one specific person, most likely opening the link on a **phone**, likely
  in a quiet moment (evening, alone). Mobile-first is not optional — it is the primary target.
- **Secondary:** the creator, testing/iterating before sending.

### 2.3 Goals
1. Deliver the 12 scenes in the emotional order and pacing specified in Part 1, with no scene
   feeling rushed or padded.
2. Feel **premium and intentional** — closer to a short animated film or interactive picture book
   than a "website."
3. Run smoothly on a mid-range phone (60fps target, degrade gracefully, never below 30fps).
4. Respect the emotional restraint in the original brief — several scenes (04, 06, 09, 12) are
   deliberately *quiet*; the build must not over-animate them just because the tech stack can.

### 2.4 Non-Goals
- Not multi-user, not a template/product to resell.
- No analytics/tracking beyond a simple "did she open it" ping if desired (optional, opt-in
  framing only — see ethics note below).
- No text input, no comments, no social sharing meta beyond a nice OG image.

### 2.5 Functional Requirements
| ID | Requirement |
|---|---|
| F1 | Scroll-driven playback of all 12 scenes in fixed order via Lenis smooth-scroll + GSAP ScrollTrigger pinning |
| F2 | Music toggle (on/off), persists across scroll, single continuous instrumental track with volume automation per scene (per Part 1 music notes) |
| F3 | Book-open intro animation and book-close outro animation (visual bookend) |
| F4 | Each scene loads its layered art (BG/MID/FG-ATMO/CHAR) as separate transparent assets composited in Three.js |
| F5 | Custom shaders for: starfield, rain + ripple, blur/rack-focus, wave/ocean, page-curl, bloom/glow, film-grain |
| F6 | Pointer-reactive rain interaction on Scene 03 (desktop: mouse; mobile: touch-drag) |
| F7 | Responsive layout: identical *emotional* pacing on mobile, with camera/parallax ranges reduced to suit portrait aspect ratio |
| F8 | Preloader that loads Scene 01–03 assets before reveal, then lazy-loads remaining scenes in the background during scroll |
| F9 | "Close Book" control at the end reverses the intro animation |

### 2.6 Non-Functional Requirements
- **Performance:** Lighthouse mobile performance ≥ 80; total initial payload (JS+critical assets)
  under ~3–4MB before lazy-loaded scenes; target 60fps scroll on iPhone 12–class hardware.
- **Accessibility:** Provide a "reduced motion" fallback (respect `prefers-reduced-motion`) — cross-
  fades instead of shader-heavy parallax, still delivering the full story and text.
- **Reliability:** No scene should ever fail to render even if a shader/WebGL context is
  unsupported — provide a static-image + CSS-animation fallback path.
- **Privacy/ethics:** Because this uses real personal photos of a real person, the deployment
  should be an **unlisted/unindexed link** (no search-engine indexing, `robots.txt` disallow,
  no public gallery), and any optional "did she open it" tracking must be something you'd be
  comfortable telling her about — this is a gift, not a surveillance tool.

### 2.7 Success Criteria
- All 12 scenes play back at the intended pace with zero jank on a mid-range phone.
- The quiet scenes (04, 06, 09, 12) read as quiet, not under-built.
- She can watch it start-to-finish without needing to interact with anything beyond scrolling
  and the music toggle.

---

## PART 3 — TECHNICAL REQUIREMENTS DOCUMENT (TRD)

### 3.1 Stack
| Layer | Choice | Why |
|---|---|---|
| Framework | React 18 + Vite | Fast dev loop, easy code-splitting per scene |
| Smooth scroll | **Lenis** | Decouples native scroll from a virtual scroll value GSAP can scrub against |
| Timeline/scroll-linking | **GSAP + ScrollTrigger** | Industry standard for pin/scrub sequencing; integrates cleanly with Lenis via `lenis.on('scroll', ScrollTrigger.update)` |
| Page/section transitions | **Barba.js** *(adapted for SPA use — see 3.9)* | Gives the hand-offs between major scenes (esp. 01→02 book-open, 09→10 book-return, 12 close) a proper out/in transition lifecycle instead of ad-hoc GSAP timelines bolted onto scroll |
| 3D/compositing | **Three.js** (via `@react-three/fiber` recommended for React ergonomics) | Layered planes at different Z-depths for true parallax; shader materials; the book-page mesh in Scenes 10–11 |
| Shaders | Raw GLSL via `THREE.ShaderMaterial` / `@react-three/drei`'s `shaderMaterial` helper | Rain, waves, page-curl, blur, bloom, grain, starfield |
| Pre-made 2D motion | **Lottie** (`lottie-web` / `@lottiefiles/react-lottie-player`) | Lightweight vector loops for small recurring flourishes — twinkling star icon, handwritten-note squiggle, music-toggle icon states — cheaper than driving these through GSAP/Three for every tiny detail |
| Interactive character rig | **Rive** | Optional upgrade for Scene 05/06 — if you want her illustrated portrait to have a state-machine-driven micro-interaction (e.g. eyes blink softly on scroll-pause, hair reacts subtly to pointer) without hand-authoring it in Three.js, Rive's runtime handles that rig cheaply. Skip if budget/time-constrained — see 3.9 for when it's worth the extra pipeline. |
| Audio | **Howler.js** for playback + Web Audio `GainNode` for volume automation | Simple per-scene volume ducking tied to scroll progress |
| Shaders (advanced) | WebGL/GLSL — distortion, glow, fluid | Rain ripple, wave foam, bloom, page-curl, grain, blur-focus — see 3.5 |
| Asset format | Layered PNG (transparent) or SVG for flat shapes; illustrated via Gemini/Nano Banana or hand-drawn, see Part 4 | Enables independent-speed parallax per layer |

### 3.2 Architecture Overview
```
src/
  main.tsx
  App.tsx                  // Lenis init, global ScrollTrigger config, scene router
  audio/
    AudioManager.ts         // single track, per-scene gain automation
  three/
    Canvas.tsx               // single persistent <Canvas> (r3f) spanning the whole page
    layers/
      ParallaxLayer.tsx       // generic mesh + texture + depth/speed prop
      Starfield.tsx
      RainLayer.tsx
      WaveLayer.tsx
      BookMesh.tsx             // Scenes 10-11 shared 3D book
    shaders/
      rain.frag.glsl / rain.vert.glsl
      wave.frag.glsl
      pageCurl.frag.glsl
      blurFocus.frag.glsl
      grain.frag.glsl
      bloom.frag.glsl
  scenes/
    Scene01Cover.tsx
    Scene02PehlaPanna.tsx
    ... Scene12Ending.tsx
    sceneConfig.ts            // ordered array driving ScrollTrigger pin heights, per-scene music cue
  hooks/
    useScrollProgress.ts       // wraps ScrollTrigger scrub value as a React-friendly hook
  content/
    poetry.ts                 // all TXT content centralized, keyed by scene id — never hardcode Hindi strings inside components
  ui/
    lottie/
      music-toggle.json        // small Bodymovin exports, played via lottie-web
      moon-twinkle.json
      handwritten-squiggle.json
  transitions/
    useSceneTransition.ts      // Barba-lifecycle-pattern hook for the 4 hinge cuts (see 3.8)
  rive/                       // optional v2 — only if the idle-portrait polish (3.8) is taken on
    her-portrait-idle.riv
```

**Key architectural decision:** Use **one persistent `<Canvas>`** (react-three-fiber) that spans
the entire scroll length, rather than mounting/unmounting a new WebGL context per scene. Scenes
are just groups of meshes that fade/animate in and out inside that shared canvas. This avoids
WebGL context-loss issues on mobile Safari and keeps transitions between scenes seamless (e.g.
the moon in Scene 12 can literally be the same mesh/shader instance as Scene 01).

### 3.3 Lenis + ScrollTrigger Wiring
```ts
// App.tsx
import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({ duration: 1.1, smoothWheel: true });

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);
```
Each scene registers its own `ScrollTrigger.create({ trigger, start, end, scrub: true, pin: true, onUpdate })`
and writes progress (0–1) into that scene's shader uniforms / GSAP timeline — this is the single
source of truth driving both DOM text reveals and Three.js layer motion, so they never drift out
of sync.

### 3.4 Parallax Layer Pattern (used in Scenes 03, 05, 07)
Each `ParallaxLayer` takes a `depth` (Z position) and `speedFactor` prop; on scroll-progress
update its Y/Z offset is `progress * sceneTravelDistance * speedFactor`. Far background layers
use `speedFactor ~0.2`, midground `~0.5`, foreground atmosphere `~1.0–1.3`. This single pattern
produces the parallax for rain/mountains/ocean scenes with no per-scene bespoke code.

### 3.5 Shader Notes (representative example — rain)
```glsl
// rain.frag.glsl (simplified)
uniform float uTime;
uniform float uSpeed;      // driven by GSAP: slows to ~0.2 on the "par ek tum ho" beat
uniform vec2  uPointer;    // mouse/touch position for ripple interaction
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
The `uSpeed` uniform is a plain GSAP tween target (`gsap.to(rainMaterial.uniforms.uSpeed, {value: 0.2, scrollTrigger: {...}})`), which is how "narrative" shader behaviour (rain slowing on a
specific line) is authored without touching the shader itself.

### 3.6 Book Mesh (Scenes 10–11)
A single reusable `BookMesh` component: an array of thin plane geometries hinged along a shared
edge, each with a page-curl vertex shader driven by a `uTurn` uniform (0 = flat/unread, 1 =
turned). Page textures are the composited illustration+text renders for that page (pre-rendered,
not live DOM). GSAP scrubs `uTurn` per page in sequence as the user scrolls through Scenes 10–11.

### 3.7 Performance Budget & Mobile Strategy
- Texture sizes capped per device: request 1x on `devicePixelRatio <= 1`, cap at 2x max
  (never load 3x/4x assets even on very high-DPI phones — visually indistinguishable, costly).
- Lazy-load each scene's texture bundle ~1 scene ahead of scroll position (prefetch on
  `ScrollTrigger` proximity, not all upfront).
- `prefers-reduced-motion`: swap Three.js parallax layers for a simpler CSS/GSAP cross-fade
  sequence of flattened, pre-composited images — same story, no WebGL requirement.
- Provide a `<canvas>`-unsupported fallback: detect WebGL support on mount; if absent, render a
  static-scroll version using the same `sceneConfig.ts` + plain CSS scroll-snap.

### 3.8 Barba.js, Lottie, and Rive — where each one actually earns its place

These three are easy to add for the wrong reasons (they're on trend, not because the scene needs
them). Here's exactly where each belongs, and where to skip it.

**Barba.js — used only at the 4 major "hinge" moments, not for every scene**
Barba is built for classic multi-page sites (it hooks into `<a>` navigation and swaps whole DOM
containers). This project is a single continuous scroll experience, so Barba is **not** the
scroll engine — GSAP/Lenis already own that. Instead, treat Barba's transition *lifecycle*
(`leave → transition → enter` hooks) as the pattern for the handful of moments that are genuinely
a "hard cut" rather than a scroll-scrub:
- Scene 01 → 02: the book-cover-opening wipe
- Scene 09 → 10: silence returning to the physical book
- Scene 12 → close: the reverse book-close on "Close Book" click
For a scroll-based SPA, the pragmatic approach is to **borrow Barba's transition-hook pattern
inside a small custom `useSceneTransition()` hook** built on GSAP timelines, rather than pulling
in Barba's router (which expects real page loads). If you specifically want Barba's actual router
running, that implies restructuring the 4 hinge points as real route changes
(`/cover`, `/book`, `/close`) with Barba managing the DOM swap and GSAP still owning in-scene
animation — viable, but adds routing complexity for a 12-scene single-scroll piece. **Recommendation:
use the hook pattern, skip the full router**, unless you want actual URL states per section.

**Lottie — small recurring UI/flourish elements only, never full scenes**
Good fits: the music on/off icon micro-animation, a subtle twinkle-loop on the Scene 01 moon
icon (separate from the shader-driven starfield itself), the handwritten squiggle underline that
appears under "Pata nahi kyun…" in Scene 02, a soft page-corner flip icon hint on Scenes 10–11.
These are cheap, tiny, loop-perfect vector animations exported from After Effects (via the
Bodymovin plugin) — far lighter than spinning up a Three.js mesh for something 40px wide.
**Do not** use Lottie for the character portraits or any full-scene backgrounds — those stay in
the Three.js/shader pipeline described in 3.2–3.6, since they need to parallax and composite with
everything else in the same 3D scene graph.

**Rive — optional, for one specific upgrade: subtle life in her portrait**
If you want Scene 05 (photobook chapter) or Scene 06 (zulfein/hair scene) to have *idle motion* —
a soft blink, hair strands drifting slightly even when the user isn't scrolling — Rive's state
machines are the efficient way to do that without hand-keying it in GSAP or baking it into a
video texture. Practically: export the relevant portrait as a Rive artboard with a simple state
machine (`idle` → gentle blink loop, `focused` → hair sway triggered by scroll-progress input fed
from your existing ScrollTrigger value), then render it as a texture on the corresponding Three.js
plane (Rive can render to an offscreen canvas, which you then feed into a `THREE.CanvasTexture`).
**This is the single most optional item in the whole stack** — it adds a second art pipeline
(Rive files alongside your Gemini-generated PNGs) and a second design skill (rigging in Rive).
Only take it on if the "she blinks softly while you read" detail matters enough to you to justify
it; the static-portrait + shader-blur version in the original TRD already carries the scene well
on its own.

**Net recommendation for a first build:** ship with Lenis + GSAP/ScrollTrigger + Three.js +
shaders + Howler as the core (Part 3.1–3.8 as originally specified), add **Lottie** early since
it's low-cost and clearly useful for the small UI flourishes, treat **Barba's pattern** (not its
router) as the model for your 4 hinge transitions, and leave **Rive** as a v2 polish pass once
the core scroll experience is already working end-to-end.

### 3.9 Deployment
- Static build (Vite) → deploy to Vercel/Netlify/GitHub Pages.
- `robots.txt`: `Disallow: /` — keep this out of search indices (see PRD privacy note).
- Use an obscure/unguessable URL slug rather than a memorable one, if link privacy matters to you.

---

## PART 4 — AGENT & SKILL SPEC FOR ART GENERATION (GEMINI)

You asked for this to run on a **Gemini model** (e.g. Gemini 3 Pro / Nano Banana image
generation) rather than Claude — the spec below is written as a portable "skill" definition you
can hand to any agent harness that wraps Gemini's image-generation API, so it consistently
produces the layered 2D anime-Indian illustration assets Part 1 and Part 3 need.

### 4.1 Skill Definition — `kitaab-illustration-generator`

**Purpose:** Given a scene ID from `sceneConfig.ts` and the shot-bible entry from Part 1,
generate the separated art layers (BG / MID / FG-ATMO / CHAR) as transparent PNGs in a single
consistent illustration style, suitable for parallax compositing.

**Trigger:** Called once per scene during asset production, and again any time a scene's art
needs regenerating for consistency.

**Required inputs:**
1. `style_guide` (fixed, reused every call — see 4.2)
2. `character_reference` (a locked reference sheet generated once, reused every call — see 4.3)
3. `scene_brief` (the Part-1 shot-bible entry for that scene: layers needed, mood, palette)
4. `layer_target` — which single layer this specific generation call is for (BG, MID, FG-ATMO,
   or CHAR) — **generate layers separately**, not as one flattened image, so Three.js can parallax
   them independently

**Workflow the agent should follow, per scene:**
1. Load `style_guide` + `character_reference` into context.
2. For each required layer in the scene brief, issue one image-generation call with
   `layer_target` fixed and an explicit **"transparent background, isolated subject, no
   background elements"** instruction for anything that isn't the BG layer.
3. Post-process: verify alpha channel present (reject/retry if the model returns a flattened
   opaque image when transparency was requested).
4. Save with a deterministic filename: `scene{NN}_{layer}.png` (e.g. `scene03_fg-atmo.png`) into
   the asset pipeline folder matching `src/three/layers/`.
5. Run a lightweight consistency check: compare the character's face/proportions against
   `character_reference` (can be a simple human review gate rather than automated at this scale
   — this is a 12-scene personal project, not a pipeline needing full automation).

**Consistency techniques (critical — this is the hardest part of this kind of project):**
- Generate the **character reference sheet first, once**, and re-attach/re-describe it in every
  subsequent CHAR-layer prompt. Most drift in these projects comes from re-describing a person
  from scratch each time instead of anchoring to one locked reference.
- Keep a fixed **style lock paragraph** (4.2) appended verbatim to every prompt — same line-weight,
  same palette philosophy, same rendering approach every time.
- Generate scenes in **story order**, not randomly, so stylistic drift (if any occurs across a
  long session) drifts *gradually* rather than jumping between very different scenes.
- Where the model supports image-to-image / reference-image conditioning, feed the character
  reference sheet image directly as conditioning input for every CHAR-layer generation, not just
  as text description.

### 4.2 Style Lock (append to every prompt)

> Illustration style: modern Indian 2D anime-inspired illustration, hand-drawn linework with a
> rotoscope-influenced sense of weight and motion, limited-animation cel-shading (2–3 tonal
> steps of shading per form, not photorealistic gradients), warm restrained palette (deep
> charcoal/near-black backgrounds, warm gold accent light, soft warm-white highlights, muted
> desaturated secondary colors), visible but refined linework (not sketchy), soft atmospheric
> depth (haze/glow on distant elements), subtle painterly film-grain texture overlay, cinematic
> single-source lighting, no photorealism, no 3D-render look, no glossy digital-airbrush look.

### 4.3 Character Reference Sheet Prompt (generate once, first)

> A character reference turnaround sheet in [STYLE LOCK from 4.2]. Show the same young Indian
> woman in three poses on one canvas: three-quarter view, front-facing, and profile, neutral
> warm lighting, plain mid-grey background, consistent facial proportions and hairstyle across
> all three poses, natural expression, no text or labels on the sheet. This sheet exists purely
> to lock consistent proportions, features, and hair for reuse in later illustrations — render
> with clean, even lighting so likeness reads clearly.

*(If you have real reference photos of her, use image-to-image conditioning with this prompt
rather than text-only, for much stronger likeness/consistency — Gemini's image models accept a
reference image input alongside the text prompt.)*

### 4.4 Per-Scene Prompt Library

Each entry gives one prompt per layer that needs generating. All prompts assume the style lock
(4.2) and character reference (4.3) are attached/referenced by the agent automatically — they're
omitted below for brevity but must be included in the actual API call.

**Scene 01 — Cover**
- `BG`: *"A vast night sky, deep near-black gradient, extremely subtle scattered stars, one tiny
  glowing crescent moon in the upper third, huge negative space, minimalist, cinematic wide
  establishing shot, no characters, no foreground elements."*

**Scene 02 — Pehla Panna**
- `BG`: *"Soft warm cream-to-charcoal gradient background suggesting an open diary page, subtle
  paper grain texture, no characters, very minimal, warm intimate lighting."*
- `CHAR`: *"[reference character], natural relaxed three-quarter portrait, soft gentle smile,
  warm intimate lighting from one side, isolated subject on transparent background, no
  background elements, shoulders-up composition."*

**Scene 03 — Baarish**
- `BG` (far ridge): *"Distant layered mountain silhouettes in mist, far background layer for
  parallax, muted blue-grey tones, isolated on transparent background at the horizon line only,
  wide cinematic aspect."*
- `MID` (near ridge + river): *"Closer mountain ridge with a winding river reflecting soft light,
  midground parallax layer, richer detail than the far ridge, transparent background above the
  horizon."*
- `FG-ATMO`: *"Rain streak texture pattern, diagonal motion-blurred rain lines, tileable,
  isolated on transparent background, for use as a looping overlay layer, monochrome cool tone."*

**Scene 04 — "Tum kehti ho…"**
- `MID` (stars): *"Sparse scattered star field, varying sizes and brightness, pure black
  background, minimalist, for particle-style compositing."*
- `CHAR`: *"[reference character], close-up portrait, soft glowing rim light as if lit by
  moonlight, calm centered expression, isolated on transparent background."*

**Scene 05 — Tumhari Aankhein (3 portraits)**
- `CHAR` (photo 1 — eyes): *"[reference character], close-up on the eyes and upper face, warm
  soft morning-light glow, gentle luminous quality in the eyes, isolated portrait on transparent
  background."*
- `CHAR` (photo 2 — cheeks): *"[reference character], close three-quarter portrait focusing on
  the cheeks with a soft warm blush tone, gentle expression, isolated on transparent background."*
- `CHAR` (photo 3 — playful/annoyed): *"[reference character], playful mock-annoyed expression,
  slight scrunch at the nose, warm and lighthearted mood, isolated on transparent background."*

**Scene 06 — Woh Zulfein**
- `CHAR`: *"[reference character], portrait with hair loosely caught in a gentle breeze, strands
  softly in motion, warm gentle backlight, tender restrained expression, isolated on transparent
  background, soft focus falloff toward the edges of frame."*

**Scene 07 — Tumhari Maujoodgi**
- `BG`: *"Deep ocean at night, dark blue gradient, distant horizon line, calm and vast,
  minimalist wide cinematic composition, no characters."*
- `MID`: *"A single moon reflected on gently rippling dark water, soft glowing reflection trail,
  isolated water/reflection layer for parallax, transparent above horizon."*
- `FG-ATMO`: *"Stylized wave crest with soft foam texture, side-profile silhouette suitable for a
  looping foreground wave layer, isolated on transparent background, cool moonlit tones."*

**Scene 08 — Dooriyan**
- `MID`: *"Two small soft glowing points of light on a pure black background, warm gold tone and
  soft white tone respectively, minimal bloom glow, extremely sparse composition, no other
  elements."*

**Scene 09 — Phir Bhi**
- *(No art asset needed — pure black background per the brief; do not generate imagery for this
  scene.)*

**Scenes 10–11 — The Book**
- `MID` (book/page texture): *"An open handcrafted book with cream-toned aged paper pages, soft
  warm directional light across the page surface, subtle paper grain and a faint natural page
  curl at the edge, minimalist, no text, for use as a 3D page texture base."*
- `CHAR` inset (reused from earlier scenes where possible, to save generation and reinforce
  visual continuity — reuse Scene 02/06 character art composited onto the page texture rather
  than regenerating).

**Scene 12 — Ending**
- `BG`: *"Same tiny glowing crescent moon on a vast near-black night sky as the opening scene,
  extremely minimal, huge negative space, quiet and still."* *(Reuse the Scene 01 asset directly
  for visual continuity rather than regenerating — this is intentional, not a cost-saving
  shortcut.)*

### 4.5 Agent Loop (pseudocode)

```
for scene in sceneConfig.scenes:
    if scene.id == "09": continue   # deliberately no art
    for layer in scene.requiredLayers:
        prompt = STYLE_LOCK + "\n" + CHARACTER_REF_NOTE + "\n" + PROMPT_LIBRARY[scene.id][layer]
        image = gemini_image_generate(
            prompt=prompt,
            reference_image=CHARACTER_REFERENCE_SHEET if layer == "CHAR" else None,
            transparent_background=True if layer != "BG" else False,
        )
        assert has_alpha_channel(image) or layer == "BG"
        save(image, f"scene{scene.id}_{layer}.png")
    human_review_gate(scene.id)   # quick pass/regenerate check before moving to next scene
```

---

## Summary of Deliverables in This Document
1. **Part 1** — a full 12-scene shot bible translating your poetry into layers, camera moves, and shader/FX direction, ready to hand to an illustrator or developer.
2. **Part 2** — a PRD defining scope, requirements, and success criteria for a one-recipient cinematic site.
3. **Part 3** — a TRD specifying the React + Three.js + GSAP ScrollTrigger + Lenis architecture, including code patterns for the trickiest parts (parallax layering, shader-driven narrative beats, the book mesh).
4. **Part 4** — a portable Gemini-model agent/skill spec with a full prompt library so you can generate every illustration layer in a consistent style, anchored to a locked character reference sheet.