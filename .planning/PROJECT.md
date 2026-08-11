# Beyond the Grid — Interactive Experience

## What This Is

A 15-minute standalone interactive web experience that presents Phillip Lewis's white paper
"Beyond the Grid: Architected Systems" to potential collaborators. It uses a Tufte-spare design
language (clean, data-dense, lots of whitespace) punctuated by intense visual eruptions at key
mathematical moments. The experience is scroll-driven — the user controls pacing — and must stand
alone without narration.

The core insight presented: AI latent-space failures and physical material fractures are the *same*
topological problem. Non-injectivity in a manifold embedding = fused-lattice fracture in materials.
The same bi-Lipschitz mathematics solves both.

## Core Value

**The non-injectivity parallel must land.** The audience must *see* a manifold fold into collision
and a lattice snap at a single joint — recognize they are the same failure in two substrates — before
they learn the name for it. Everything else (the bridge math, the ρ-BLAE, the roadmap) is built on top
of this foundation. If they leave understanding "same topology, same problem, two domains," the
experience has succeeded.

## Audience

Potential collaborators — technical, smart, not necessarily in differential topology or materials
science. They should feel the elegance and see the rigor, then want to share it with someone else.

## Design Language

- **Tufte-spare:** black serif text on white, precise math via KaTeX, generous whitespace, no
  decorative elements, high data-ink ratio.
- **Intense surprises:** 80% quiet, 20% eruption. The manifold collision pulses red, the lattice
  cascades into fracture, the ρ-BLAE equation *glows* as particles interlock. The contrast IS the
  design.
- **First emotion on load:** Curiosity — something unexpected that makes them lean in.

## Four-Act Structure

**Act I — THE WOUND (1-3 min):** Two animations in silence. A V-manifold folds into collision. A
fused lattice snaps at one joint. Same failure, two substrates. No math yet.

**Act II — THE BRIDGE (3-7 min):** Nash O(k²) tax appears. Bi-Lipschitz relief — quadratic collapses
to linear. The cross-domain mapping table builds row by row (AI and Materials columns morph in
parallel). Includes an interactive κ slider (must-have).

**Act III — THE ARCHITECTURE (7-12 min):** The payload. Dust removal → diffusion maps → BLAE loss
function (terms light up with visuals) → 9D hypercube → the ρ-BLAE eruption (latent space becomes a
PAM lattice).

**Act IV — THE INVITATION (12-15 min):** Empirical table (BLAE wins across all conditions), three-
horizon roadmap, the closing question, and the share ask.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Scroll-driven navigation | Audience controls pacing; suits 15-min standalone | — Pending |
| Standalone (no narration) | Must work without Phillip present | — Pending |
| Tufte-spare + eruptions | Honors math density while creating memorable moments | — Pending |
| 9D hypercube in Act III | Beautiful, core to UDT^J Layer 1 | — Pending |
| Quantum extension deferred | Too speculative for collaborator pitch | Deferred to future "Act V" |
| κ slider is must-have | Lets audience *feel* the Lipschitz bound | — Pending |
| Closing = share ask | Audience shares with others, not just contacts Phillip | — Pending |

## Technology

- **Vanilla HTML/CSS/JS** — no frameworks, no build step
- **Canvas API** — manifold, lattice, diffusion animations
- **SVG** — cross-domain mapping table (better for text + animation)
- **KaTeX** — math rendering (CDN or local)
- **requestAnimationFrame** — smooth animations
- **IntersectionObserver** — scroll-triggered section transitions

## Success Criteria

1. Experience loads in < 2s on a modern laptop, no external dependencies beyond KaTeX CDN
2. All four acts present and scroll-driven, each ~3-4 min of content
3. Act I shows non-injectivity parallel clearly (manifold + lattice side by side)
4. κ slider is interactive and visibly changes chain behavior (non-locking / quasi / locking)
5. Cross-domain mapping table builds row by row with AI + Materials columns
6. ρ-BLAE reveal works — latent space becomes PAM lattice, equation glows
7. Math notation renders correctly (KaTeX) for all equations
8. Works offline after initial load (or KaTeX bundled locally)
9. Closes with share ask, not just contact info

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd:transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd:complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-07-14 after initialization*
