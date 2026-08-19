---
name: transition-hook-builder
description: Builds the 4 hinge-transition hooks for Ek Chhoti Si Kitaab. Use only for the major scene handoffs: 01→02 (book-open), 09→10 (book-return), 12→close, and the reverse-close on "Close Book" button.
---

# Transition Hook Builder

Implements the Barba-lifecycle-pattern transitions at the 4 major "hinge" moments.

## Trigger

Called by kitaab-builder only for scenes 01, 09, and 12 (and the reverse-close action).

## What it does

1. Implements `useSceneTransition()` per TRD §3.8 — borrowing Barba's `leave → transition → enter` lifecycle pattern.
2. Each hinge gets its own transition definition inside `src/transitions/`.
3. Uses GSAP timelines (not Barba's router) for the actual animation.

## The 4 Hinge Transitions

| Transition | Effect |
|-----------|--------|
| 01 → 02 | Book-cover-opening wipe: two illustrated "page" panels rotate open on Y-axis in Three.js |
| 09 → 10 | Silence returning to the physical book |
| 12 → close | Reverse book-close on "Close Book" click (Scene 01 animation in reverse) |
| Close Book button | Same as 12→close, triggered by UI click |

## Constraint

These are the **only 4 places** in the app that feel like a "hard cut" rather than continuous scroll-scrub. Do not apply this pattern to ordinary scene-to-scene scroll boundaries.

## Reference

TRD §3.8 in @spec for the Barba pattern rationale.
@agent-skills section 2.5 for the full skill specification.
