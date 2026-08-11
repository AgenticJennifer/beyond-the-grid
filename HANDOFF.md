# HANDOFF — Beyond the Grid Interactive Experience

**Project:** `/home/jen/projects/beyond-the-grid/`
**Date:** 2026-07-14
**Status:** Phase 1 complete (foundation). Phase 2 (Act I) in progress — DIRECTION PIVOTED mid-build.
**Next session should read:** `PLAN.md`, `.planning/STATE.md`, this file.

---

## 1. What This Is

A 15-minute standalone interactive web experience presenting Phillip Lewis's white paper
"Beyond the Grid: Architected Systems" (v1.0, 2026-06-19) to potential collaborators.

**Core thesis that MUST land:** AI latent-space failures and physical material fractures are the
*SAME* topological problem. Non-injectivity in a manifold embedding = fused-lattice fracture in
materials. Same bi-Lipschitz mathematics solves both.

**Design language:** Tufte-spare (black serif on white, precise KaTeX math, whitespace) with intense
visual eruptions at key mathematical moments. 80% quiet, 20% eruption.

**Tech:** Vanilla HTML/CSS/JS, no frameworks, no build step. Canvas API for animation, SVG for the
cross-domain table, KaTeX (CDN) for math. Scroll-driven (user controls pacing). No narration.

---

## 2. CRITICAL CONTEXT — Direction Pivoted Mid-Phase-2

The user explicitly demanded: **"wayyyy avant garde, not normal or usual"** and **"A+ amazing piece
of work, do not make mistakes."**

We pivoted Act I from a conventional side-by-side layout to a **unified topological field**
approach. **This pivot was applied to `index.html` but NOT yet to the JS modules.** There is a
mismatch that the next session MUST reconcile:

### Current HTML (index.html) expects:
- `#field-canvas` — persistent background field (always alive) [NOT YET IMPLEMENTED]
- `#act1-canvas` — unified single canvas where manifold collision = lattice fracture [NOT YET IMPLEMENTED]
- `#grid-shatter` div with `<span class="grid-word">GRID</span>` — morphs into manifold [grid-shatter.js creates its own canvas, conflicting]

### Current JS (still old side-by-side approach):
- `js/manifold.js` — standalone V-fold animation for `#manifold-canvas` (canvas no longer in HTML)
- `js/lattice.js` — standalone lattice fracture for `#lattice-canvas` (canvas no longer in HTML)
- `js/grid-shatter.js` — creates its own canvas inside `#grid-shatter` (conflicts with new span)
- `js/app.js` — has `BTG.seededRandom`, `BTG.resetSeed` (deterministic RNG), `BTG.canvas()` helper

**ACTION FOR NEXT SESSION:** Either (a) rewrite manifold.js/lattice.js into a unified `field.js` +
`act1.js` matching the new HTML, or (b) revert HTML to side-by-side. The user's avant-garde directive
strongly favors (a). Keep the deterministic RNG from app.js.

---

## 3. Avant-Garde Direction (Locked)

Per user directive, the experience must be unconventional. Applied/planned:

1. **Unified topological field** — manifold collision + lattice fracture in ONE canvas, ONE
   coordinate system. They are the SAME event, not two panels.
2. **Living noise substrate** — background alive with covariant noise the ρ-metric reads.
   Noise IS signal (paper's thesis).
3. **Sculptural math** — KaTeX equations in 3D space (CSS transforms), glow/breathe, camera moves.
4. **Scroll as diffeomorphism** — scrolling applies continuous topological deformation to the whole
   visual field, not section swaps.
5. **Generative audio** — Web Audio API: low drone when rigid, harmonic resolution when injective.
   No narration.
6. **Topological invariants visible** — persistent-homology Betti tracker shows non-injectivity
   becoming measurable as the manifold folds.
7. **GRID→manifold morph** — opening "GRID" dissolves into V-manifold (thesis from frame 1).
8. **Deterministic** — seeded RNG (already in app.js) for reproducible presentations.

---

## 4. GSD Workflow State

Managed via `/gsd:*` skills. `.planning/` directory contains:
- `PROJECT.md` — what/why/audience/decisions/success criteria
- `REQUIREMENTS.md` — v1 + v2 reqs, traceability matrix
- `ROADMAP.md` — 5 phases
- `STATE.md` — current phase, status, avant-garde notes
- `config.json` — mode: yolo, granularity: coarse, verifier: true

**Phases:**
| # | Name | Status |
|---|------|--------|
| 1 | Foundation & Design System | COMPLETE |
| 2 | Act I — The Wound | IN PROGRESS (pivoted, needs reconciliation) |
| 3 | Act II — The Bridge | PLANNED |
| 4 | Act III — The Architecture | PLANNED |
| 5 | Act IV — The Invitation | PLANNED |

**GSD commands used:** `/gsd:new-project`, `/gsd:workflow` (discuss/plan), `/gsd:phase-planning`.
**Observer:** Librarian skill used as observer agent (reviewed Act I, gave 8 recommendations — most
applied: deterministic RNG, CSS height, removed unused code. Unified-coordinate-space idea deferred
to avant-garde rebuild).

---

## 5. How To Run / Test

```bash
cd /home/jen/projects/beyond-the-grid
python3 -m http.server 8080   # already running as of handoff
# Open http://localhost:8080/
```

**Verification checklist for next session:**
- [ ] All four acts present in index.html
- [ ] KaTeX loads (CDN script in <head>)
- [ ] Scroll progress bar moves
- [ ] Act I animations trigger on act-enter (IntersectionObserver in app.js)
- [ ] No JS console errors (CRITICAL — check before declaring done)
- [ ] κ slider works (Act II, not yet built)
- [ ] Math renders across all acts

---

## 6. Key Files

| File | Purpose | State |
|------|---------|-------|
| `index.html` | Full skeleton, 4 acts | Updated to unified-field approach (mismatch with JS) |
| `css/style.css` | Tufte-spare base, palette, layout | Good. Has `.grid-shatter` min-height fix. Needs 3D/sculptural math styles |
| `js/app.js` | Scroll progress, IntersectionObserver, KaTeX, κ slider stub, BTG utils | Good. Has seededRandom, resetSeed, canvas() |
| `js/manifold.js` | OLD: standalone V-fold | SUPERSEDED — merge into unified field |
| `js/lattice.js` | OLD: standalone fracture | SUPERSEDED — merge into unified field |
| `js/grid-shatter.js` | OLD: creates canvas in #grid-shatter | Needs rewrite to morph span→manifold |
| `PLAN.md` | Narrative plan, 4-act tables, tech, open questions | Updated with avant-garde direction |
| `.planning/*` | GSD state | Current |

---

## 7. Design Decisions (Locked)

- Scroll-driven (not click/auto) ✓
- Standalone, no narration ✓
- Tufte-spare + eruptions ✓
- 9D hypercube in Act III ✓
- Quantum extension (§5.3) deferred to v2 "Act V" ✓
- κ slider is MUST-HAVE (Act II) ✓
- Closing = share ask (not just contact) ✓
- Opening emotion = curiosity ✓
- Core value = non-injectivity parallel ✓

---

## 8. White Paper Key Concepts (for reference)

**UDT^J (5-layer AI pipeline):**
- Layer 0: Universal Dust Theory — X = M ∪ D_dust (signal ∪ noise)
- Layer 1: 9D Hypercube — 512 vertices, 2304 edges, ℝ⁹ → ℝ³ fold
- Layer 2: Diffusion Maps — intrinsic geometry
- Layer 3: BLAE — L_BLAE = L_recon + λ_reg·L_reg + λ_bi-Lip·L_bi-Lip
- Layer 4: Lewis Structure — S* = argmax_S P(S|T), α ≥ 0.998

**PAMs:** Polycatenated Architected Materials — 3D chainmail, interlocking rings, no fusion.

**ρ-BLAE:** L_ρ-BLAE adds L_PAM term. Metric d_ρ(x,y) = ||Λ^{-1/2}(x-y)|| — geometry of the noise.

**Cross-domain mapping (Section 5.1):**
| Concept | AI | Materials | Common Math |
|---------|-----|-----------|-------------|
| Failure | Non-injectivity | Fused fracture | Same topology |
| Constraint | Nash O(k²) | Locking contacts | Quadratic tax |
| Relief | Bi-Lipschitz κ | Compliance | 1/κ ≤ σ ≤ κ |
| Noise | Dust | Defects | ρ-metric |
| Recovery | Truth S* | Engaged state | α ≥ 0.998 |

---

## 9. Next Session TODO (in priority order)

1. **RECONCILE Act I** — implement unified `field.js` + `act1.js` matching new HTML, OR revert HTML.
   User wants avant-garde → unified field. Delete superseded manifold.js/lattice.js/grid-shatter.js
   after merge. Keep deterministic RNG.
2. **Build living noise substrate** — covariant noise field behind everything.
3. **GRID→manifold morph** — word dissolves into V-manifold on load.
4. **Persistent-homology Betti tracker** — visualize non-injectivity.
5. **Generative audio** — Web Audio drone→harmonic (respect autoplay policy: start on first scroll/click).
6. **Run Librarian observer** on new Act I. Apply impeccable design audit.
7. **Phase 2 → Phase 3** via `/gsd:transition` when Act I verified.
8. Build Act II (Bridge): Nash O(k²) bar, bi-Lipschitz collapse, κ slider, cross-domain table.
9. Build Act III (Architecture): dust removal, diffusion maps, BLAE terms, 9D hypercube, ρ-BLAE eruption.
10. Build Act IV (Invitation): empirical table, 3-horizon roadmap, closing question, share ask.

---

## 10. Gotchas

- **Git:** The repo is `/home/jen/` (tracks everything), NOT project-level. Don't `git add .` from home.
  Commit only `projects/beyond-the-grid/` paths explicitly if desired.
- **KaTeX CDN:** Requires internet on first load. For offline, bundle `katex.min.js` + fonts in `lib/`.
- **Canvas sizing:** `BTG.canvas()` uses getBoundingClientRect — ensure CSS gives canvases explicit
  height or they'll be 0. The `.canvas-wrap` / `.field-wrap` need defined dimensions.
- **Autoplay:** Web Audio must init on user gesture (scroll/click), not on load.
- **Performance:** Multiple rAF loops (field + act animations) — use single shared loop or pause
  off-screen canvases to avoid CPU burn.
- **No mistakes mandate:** Before any "done" claim, load in browser, check console, walk all 4 acts.

---

*Handoff written 2026-07-14. Previous session built foundation + started Act I (side-by-side), then
pivoted to avant-garde unified-field per explicit user directive. HTML updated, JS not yet reconciled.*
