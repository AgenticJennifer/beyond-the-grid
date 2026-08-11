# AGENTS.md — Beyond the Grid

## What This Is

A 15-minute standalone interactive web experience presenting Phillip Lewis's white paper "Beyond the Grid: Architected Systems" (v1.0, 2026-06-19). Vanilla HTML/CSS/JS, no build step, no frameworks.

## How To Run

```bash
cd /home/jen/projects/beyond-the-grid
python3 -m http.server 8080
# Open http://localhost:8080/
```

KaTeX loads from CDN — requires internet on first load. No other dependencies.

## GIT WARNING — Repo Is `/home/jen/`

This project lives under `/home/jen/projects/beyond-the-grid/` but `git` is tracked at `/home/jen/` (the whole home directory). **Never `git add .` from home.** Only commit explicit paths under `projects/beyond-the-grid/`.

The repo has no commits as of this writing — it is uninitialized at the project level.

## Act I Status (Reconciled)

**Act I JS modules now match the HTML.** The side-by-side manifold/lattice approach was replaced with a unified topological field:

| Canvas | Module | Status |
|--------|--------|--------|
| `#field-canvas` | `js/field.js` | ✅ Persistent covariant noise substrate (flow-field particle system) |
| `#act1-canvas` | `js/act1.js` | ✅ Unified field: manifold collision = lattice fracture in one space |
| `#grid-shatter` → `<span>` | `js/grid-shatter.js` | ✅ Rewritten — animates DOM span, no conflicting canvas |

Old files `js/manifold.js` and `js/lattice.js` are no longer loaded. They remain on disk for reference but are not wired in `index.html`.

**Remaining Act I avant-garde items** (not yet built):
- Sculptural 3D KaTeX (CSS transforms on math)
- Persistent-homology Betti tracker
- Generative audio (Web Audio drone → harmonic)
- Scroll = diffeomorphism (continuous deformation across acts)

## Architecture

```
index.html              — Full skeleton, 4 acts, canvases
css/style.css           — Tufte-spare base (serif on white, minimal)
js/
  app.js                — Main controller, IntersectionObserver, KaTeX, κ slider, BTG utils
  field.js              — Persistent covariant noise substrate (flow-field)
  act1.js               — Unified topological field (collision = fracture)
  grid-shatter.js       — GRID span → manifold morph (DOM animation)
  manifold.js           — [SUPERSEDED] V-fold collision (old canvas IDs)
  lattice.js            — [SUPERSEDED] Lattice fracture (old canvas IDs)
.planning/              — GSD workflow state (STATE.md, ROADMAP.md, etc.)
PLAN.md                 — Narrative plan, 4-act structure
HANDOFF.md              — Full handoff doc from previous session
```

### Module Conventions

- All JS modules are IIFE-wrapped: `(function () { 'use strict'; ... })();`
- Shared utilities live on `window.BTG` namespace (defined in `app.js`):
  - `BTG.seededRandom()` — Mulberry32 deterministic RNG (seed = 123456789)
  - `BTG.resetSeed(s)` — reset RNG
  - `BTG.canvas(id)` — returns `{canvas, ctx, w, h}` with DPR handling
  - `BTG.lerp(a, b, t)`, `BTG.easeInOut(t)`
  - `BTG.colors` — palette object (bg, text, red, blue, green, gray)
- Animation modules listen for `'act-enter'` custom event (`e.detail.act`) to start
- κ slider dispatches `'kappa-change'` custom event (`e.detail.kappa`)

## Design Decisions (Locked)

- Scroll-driven (not click, not auto-play)
- Standalone — no narration; text + visuals carry full weight
- Tufte-spare: 80% quiet (black serif on white), 20% eruption at key math moments
- Avant-garde directive ("wayyyy avant garde, not normal or usual")
- Deterministic RNG for reproducible presentations
- κ slider is MUST-HAVE in Act II
- Closing = share ask (not just contact)

## Verification Checklist

Before claiming any work done:
- [ ] All 4 acts present in HTML
- [ ] KaTeX renders (CDN loaded)
- [ ] Scroll progress bar moves
- [ ] Act I animations trigger on scroll into view
- [ ] No JS console errors
- [ ] κ slider works and dispatches events
- [ ] Math renders across all acts

## Performance

Multiple `requestAnimationFrame` loops can burn CPU. Either use a single shared loop or pause off-screen canvases (check IntersectionObserver). The persistent `#field-canvas` must not consume resources when scrolled past.

## Canvas Sizing

`BTG.canvas()` uses `getBoundingClientRect` — CSS must give canvases explicit dimensions or they'll be 0-height. The `.canvas-wrap` / `.field-wrap` containers need defined height.

## Testing

No test framework. Verification is visual (load in browser, scroll through all acts, check console).
