---
name: kitaab-illustration-generator
description: Generates layered 2D anime-Indian illustration assets for Ek Chhoti Si Kitaab using Gemini image generation. Use when creating or regenerating any scene's BG/MID/FG-ATMO/CHAR art layers as transparent PNGs.
---

# Kitaab Illustration Generator (Gemini)

Generates separated art layers (BG / MID / FG-ATMO / CHAR) as transparent PNGs in a consistent illustration style for parallax compositing in Three.js.

## Trigger

Called once per scene during asset production, and again any time a scene's art needs regenerating for consistency.

## Required Inputs

1. **style_guide** — the Style Lock (below), appended verbatim to every prompt.
2. **character_reference** — a locked reference sheet generated once, reused every call.
3. **scene_brief** — the Part-1 shot-bible entry for that scene from `@spec`.
4. **layer_target** — which single layer this call generates (BG, MID, FG-ATMO, or CHAR). **Generate layers separately**, not as one flattened image.

## Style Lock (append to every prompt)

> Illustration style: modern Indian 2D anime-inspired illustration, hand-drawn linework with a rotoscope-influenced sense of weight and motion, limited-animation cel-shading (2–3 tonal steps of shading per form, not photorealistic gradients), warm restrained palette (deep charcoal/near-black backgrounds, warm gold accent light, soft warm-white highlights, muted desaturated secondary colors), visible but refined linework (not sketchy), soft atmospheric depth (haze/glow on distant elements), subtle painterly film-grain texture overlay, cinematic single-source lighting, no photorealism, no 3D-render look, no glossy digital-airbrush look.

## Character Reference Sheet (generate once, first)

> A character reference turnaround sheet in [STYLE LOCK]. Show the same young Indian woman in three poses on one canvas: three-quarter view, front-facing, and profile, neutral warm lighting, plain mid-grey background, consistent facial proportions and hairstyle across all three poses, natural expression, no text or labels on the sheet.

If real reference photos exist, use image-to-image conditioning with this prompt rather than text-only for stronger likeness.

## Workflow (per scene)

1. Load style_guide + character_reference into context.
2. For each required layer in the scene brief, issue one image-generation call with `layer_target` fixed and **"transparent background, isolated subject, no background elements"** for non-BG layers.
3. Verify alpha channel is present (reject/retry if the model returns a flattened opaque image).
4. Save as `scene{NN}_{layer}.png` (e.g. `scene03_fg-atmo.png`) into `/assets/scene{NN}/`.
5. Run lightweight consistency check against character_reference.

## Consistency Techniques

- Generate the character reference sheet **first, once**, and re-attach it in every CHAR-layer prompt.
- Keep the style lock paragraph appended verbatim to every prompt.
- Generate scenes in **story order**, not randomly, so stylistic drift is gradual.
- Where supported, feed the character reference sheet image directly as conditioning input for CHAR layers.

## Per-Scene Prompt Library

All prompts below assume the style lock and character reference are attached automatically.

### Scene 01 — Cover
- **BG:** "A vast night sky, deep near-black gradient, extremely subtle scattered stars, one tiny glowing crescent moon in the upper third, huge negative space, minimalist, cinematic wide establishing shot, no characters, no foreground elements."

### Scene 02 — Pehla Panna
- **BG:** "Soft warm cream-to-charcoal gradient background suggesting an open diary page, subtle paper grain texture, no characters, very minimal, warm intimate lighting."
- **CHAR:** "[reference character], natural relaxed three-quarter portrait, soft gentle smile, warm intimate lighting from one side, isolated subject on transparent background, no background elements, shoulders-up composition."

### Scene 03 — Baarish
- **BG (far ridge):** "Distant layered mountain silhouettes in mist, far background layer for parallax, muted blue-grey tones, isolated on transparent background at the horizon line only, wide cinematic aspect."
- **MID (near ridge + river):** "Closer mountain ridge with a winding river reflecting soft light, midground parallax layer, richer detail than the far ridge, transparent background above the horizon."
- **FG-ATMO:** "Rain streak texture pattern, diagonal motion-blurred rain lines, tileable, isolated on transparent background, for use as a looping overlay layer, monochrome cool tone."

### Scene 04 — "Tum kehti ho…"
- **MID (stars):** "Sparse scattered star field, varying sizes and brightness, pure black background, minimalist, for particle-style compositing."
- **CHAR:** "[reference character], close-up portrait, soft glowing rim light as if lit by moonlight, calm centered expression, isolated on transparent background."

### Scene 05 — Tumhari Aankhein (3 portraits)
- **CHAR (photo 1 — eyes):** "[reference character], close-up on the eyes and upper face, warm soft morning-light glow, gentle luminous quality in the eyes, isolated portrait on transparent background."
- **CHAR (photo 2 — cheeks):** "[reference character], close three-quarter portrait focusing on the cheeks with a soft warm blush tone, gentle expression, isolated on transparent background."
- **CHAR (photo 3 — playful/annoyed):** "[reference character], playful mock-annoyed expression, slight scrunch at the nose, warm and lighthearted mood, isolated on transparent background."

### Scene 06 — Woh Zulfein
- **CHAR:** "[reference character], portrait with hair loosely caught in a gentle breeze, strands softly in motion, warm gentle backlight, tender restrained expression, isolated on transparent background, soft focus falloff toward the edges of frame."

### Scene 07 — Tumhari Maujoodgi
- **BG:** "Deep ocean at night, dark blue gradient, distant horizon line, calm and vast, minimalist wide cinematic composition, no characters."
- **MID:** "A single moon reflected on gently rippling dark water, soft glowing reflection trail, isolated water/reflection layer for parallax, transparent above horizon."
- **FG-ATMO:** "Stylized wave crest with soft foam texture, side-profile silhouette suitable for a looping foreground wave layer, isolated on transparent background, cool moonlit tones."

### Scene 08 — Dooriyan
- **MID:** "Two small soft glowing points of light on a pure black background, warm gold tone and soft white tone respectively, minimal bloom glow, extremely sparse composition, no other elements."

### Scene 09 — Phir Bhi
- No art asset needed — pure black background. Do not generate imagery for this scene.

### Scenes 10–11 — The Book
- **MID (book/page texture):** "An open handcrafted book with cream-toned aged paper pages, soft warm directional light across the page surface, subtle paper grain and a faint natural page curl at the edge, minimalist, no text, for use as a 3D page texture base."
- **CHAR:** Reuse from earlier scenes (Scene 02/06) composited onto page texture rather than regenerating.

### Scene 12 — Ending
- **BG:** Reuse Scene 01's moon asset directly — this is intentional for visual continuity, not a cost-saving shortcut.

## Agent Loop (pseudocode)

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
        save(image, f"/assets/scene{scene.id}/{layer}.png")
    human_review_gate(scene.id)
```
