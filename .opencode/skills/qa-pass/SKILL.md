---
name: qa-pass
description: QA checklist for each completed Ek Chhoti Si Kitaab scene. Use after a scene is functionally complete to verify mobile performance, reduced-motion fallback, no-WebGL fallback, and restraint compliance on quiet scenes.
---

# QA Pass

Runs the quality checklist on a completed scene before marking it done.

## Trigger

Called by kitaab-builder as the final step for each scene (step 9 in the workflow).

## Checklist

- [ ] Plays correctly at mobile viewport width (primary target device, per PRD §2.2)
- [ ] `prefers-reduced-motion` fallback renders and still tells the full scene's story
- [ ] No-WebGL fallback renders (static image + CSS scroll-snap, per TRD §3.7)
- [ ] **Restraint check (quiet scenes 04, 06, 09, 12 only):** confirms no shader/particle/animation has been added beyond what the brief specifies — this is a restraint check, not a completeness check
- [ ] Scroll distance gives poetry lines enough time on screen (no line under ~1s visible)
- [ ] Texture sizes respect the DPI cap (TRD §3.7 — never load 3x/4x assets even on high-DPI phones)
- [ ] Scene works with Lenis smooth scroll enabled
- [ ] No console errors or WebGL warnings

## Quiet Scene Restraint Rule

Scenes 04, 06, 09, 12 are deliberately quiet. The QA pass must verify that:
- Scene 04: text-only, high-contrast, no music swell — emptying frame carries the emotion
- Scene 06: single restrained frame, highest impact — do not over-animate
- Scene 09: no shader, no particles, no music — a deliberate rest, a held breath
- Scene 12: minimal glow/bloom only, lines arrive slowly with generous spacing

If any extra flourish is found in these scenes, it must be removed before passing QA.

## Performance Budget

- Lighthouse mobile performance ≥ 80
- Total initial payload (JS + critical assets) under ~3–4MB before lazy-loaded scenes
- Target 60fps scroll on iPhone 12-class hardware, never below 30fps

## Reference

PRD §2.7 in @spec for success criteria.
TRD §3.7 in @spec for performance and fallback requirements.
@agent-skills section 2.8 for the full skill specification.
