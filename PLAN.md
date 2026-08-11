# Beyond the Grid — Interactive Experience Plan

**Source material:** "Beyond the Grid: Architected Systems" white paper v1.0, Phillip Lewis
**Format:** 15-minute interactive HTML/CSS/JS experience
**Audience:** Potential collaborators (technical, smart, not necessarily in this niche)
**Design language:** Tufte-spare with intense visual surprises
**Status:** PLANNING

---

## Design Philosophy

**Tufte principles we're honoring:**
- High data-ink ratio — every pixel communicates
- No chartjunk — no gradients, no drop shadows, no decorative elements
- Small multiples for comparison (the cross-domain mapping)
- Layering — math and visuals occupy the same space, not sequential

**The "intense surprises" contract:**
- 80% of the experience is quiet, clean, restrained — black text on white, precise math, lots of breathing room
- 20% is eruption — the manifold collision, the lattice snap, the BLAE relaxation, the ρ-BLAE reveal
- The contrast IS the design. Spare makes the surprises devastating.

**AVANT-GARDE DIRECTION (user directive: "wayyyy avant garde, not normal or usual"):**
- **Unified topological field:** Manifold collision + lattice fracture share ONE canvas, ONE coordinate system — same event, not side-by-side panels.
- **Living noise substrate:** Background alive with covariant noise the ρ-metric reads. Noise IS signal.
- **Sculptural math:** KaTeX equations in 3D space (CSS transforms), glow/breathe, camera moves through them.
- **Scroll as diffeomorphism:** Scrolling applies continuous topological deformation to entire visual field, not section swaps.
- **Generative audio:** Web Audio API — low drone when rigid, harmonic resolution when injective. No narration.
- **Topological invariants visible:** Persistent-homology tracker shows Betti numbers changing as manifold folds — non-injectivity becomes measurable.
- **Deterministic:** Seeded RNG for reproducible presentation.
- **Grid→manifold morph:** Opening "GRID" dissolves into V-manifold, showing thesis from frame one.

**Typography:**
- Body: A clean serif (Georgia, Source Serif, or similar)
- Math: KaTeX in the same weight as body text — no visual separation between words and equations
- Headings: Minimal, left-aligned, no decoration

**Color palette:**
- Base: #1a1a1a text on #fafafa background
- Accent 1: #c0392b (red) — for failure, collision, fracture
- Accent 2: #2980b9 (blue) — for injectivity, locking, resolution
- Accent 3: #27ae60 (green) — for truth recovery, S*
- Noise/static: #bdc3c7 at low opacity

---

## Narrative Structure

### Act I — THE WOUND (Minutes 1-3)
**Emotional arc:** Unease → recognition → "oh, that's broken"

| Minute | Content | Visual | Math |
|--------|---------|--------|------|
| 0:00-0:30 | "We have built a world out of rigid parts, and that is why our machines keep breaking." | Single word: **GRID** in center. Holds for 3 seconds. Then: hairline fracture appears, spreads, the word shatters. Silence. | None. Pure feeling. |
| 0:30-1:30 | Non-injectivity in AI: V-shaped manifold folds into latent collision | Canvas animation: A clean V-shape (two lines) feeds into an encoder box. The V folds onto itself. The decoder output is a garbled high-curvature mess. The collision point pulses red. | Light notation: encoder E(x), decoder D(E(x)), manifold M → latent z. Show collision: E(x₁) = E(x₂) but x₁ ≠ x₂ |
| 1:30-2:30 | Non-injectivity in materials: fused lattice snaps | Same animation style: a grid of connected nodes (truss). Load applied. One joint turns red. Stress concentrates. Snap — the whole lattice cascades into failure. | Same notation overlay: "Same failure. Two substrates." |
| 2:30-3:00 | The question | Both animations side by side, frozen at failure. Center text: **"Same topology. Same problem. What if the geometry is wrong?"** | Non-injectivity stated formally, briefly: E is non-injective ⟹ collision |

**Tufte moment:** The two failure animations playing in silence, side by side, with nothing else on screen. No narration text. Just the geometry failing. Let the audience sit in it.

---

### Act II — THE BRIDGE (Minutes 3-7)
**Emotional arc:** Curiosity → tension → relief → "that's elegant"

| Minute | Content | Visual | Math |
|--------|---------|--------|------|
| 3:00-4:00 | Nash Embedding Theorem: the quadratic tax | Clean typography: "Nash (1956) proved..." The O(k²) appears. Then: a bar chart grows — k dimensions → k² dimensions. It gets big. Uncomfortably big. | Nash theorem stated. O(k²) dimension penalty. |
| 4:00-4:30 | Physical analog: O(k²) locking constraints | Same bar chart, but now the x-axis is "locking contacts." Same quadratic growth. Same discomfort. The two charts are identical in shape. | "To make k degrees of freedom rigid: O(k²) constraints." |
| 4:30-5:30 | The relief: Bi-Lipschitz relaxation | The O(k²) bar chart *collapses* into a linear bar. κ appears. The constant. The relief is visual — something heavy becomes light. | BLAE relaxation: k ≤ n ≤ 2k. Linear. κ bounds Jacobian: 1/κ ≤ σ(J_f) ≤ κ |
| 5:30-6:30 | Cross-domain mapping table | **THE KEY VISUAL.** Not a slide — a live animation. Each row builds one at a time. AI column morphs. Materials column morphs. The Common Mathematics column appears last, connecting them. Rows: Non-injectivity, Injectivity, Nash penalty, Bi-Lipschitz, Noise→Signal, Truth Recovery, Substrate, Hierarchy | Full table from Section 5.1, built row by row |
| 6:30-7:00 | "The same mathematics. The same constants. The same solution." | Table complete. Hold. Let them read it. Then fade to: **"Now we build the architecture."** | — |

**Tufte moment:** The cross-domain mapping table building row by row, each row a small multiple of the same pattern. Tufte would approve — dense, layered, no decoration, but devastating in aggregate.

**Interactive possibility:** After the table builds, user can hover any row to see the AI animation and Materials animation play side by side for that concept. (Nice to have, not essential for v1.)

---

### Act III — THE ARCHITECTURE (Minutes 7-12)
**Emotional arc:** Focus → building tension → the payload lands

| Minute | Content | Visual | Math |
|--------|---------|--------|------|
| 7:00-8:00 | Layer 0: Universal Dust Theory — signal vs. dust | A point cloud appears. Dense, noisy. Then: persistent homology filters it. Noise particles fade (gray → transparent). Signal points remain and tighten into a clean manifold shape. "All data decomposes into manifold and dust." | X = M ∪ D_dust |
| 8:00-9:00 | Layer 2: Diffusion Maps — noise to signal | Two distance visualizations side by side. Left: Euclidean (crow-flies, noise-sensitive, jagged). Right: Diffusion Distance (integrated pathway, smooth). The right one is more beautiful — it *flows*. The transition: a slider or animation morphs left into right. | P (random walk matrix), diffusion distance d_P |
| 9:00-10:30 | Layer 3: BLAE — the loss function | **THE MATH MOMENT.** The loss function appears, term by term: L_recon (reconstruction — shown as the manifold shape), L_reg (separation — shown as particles not colliding), L_bi-Lip (Jacobian bounds — shown as κ limits). Each term lights up as its visual plays. The equation and the animation are the same thing. | L_BLAE = L_recon + λ_reg·L_reg + λ_bi-Lip·L_bi-Lip |
| 10:30-11:30 | Layer 4: Lewis Structure S — truth recovery | A noisy, distorted signal. Arrow: argmax_S P(S \| T). Output: a clean, invariant structure. "The system's source code." Alpha target: P(S \| T) ≥ 0.998 | S* = argmax_S P(S \| T) |
| 11:30-12:00 | The payload: ρ-BLAE | **THE ERUPTION.** The loss function transforms: d_M → d_ρ. The latent space *becomes* a PAM lattice. Each data point becomes a particle. The equation glows. The visual shows particles interlocking. "The latent space is the material." | L_ρ-BLAE with L_PAM term. The full equation. |

**Tufte moment:** The loss function rendering — three terms, three visuals, one equation, no wasted pixels. Each λ parameter is a knob that controls both math and visual simultaneously.

---

### Act IV — THE INVITATION (Minutes 12-15)
**Emotional arc:** Vision → possibility → "I want to work on this"

| Minute | Content | Visual | Math |
|--------|---------|--------|------|
| 12:00-13:00 | Empirical validation | The performance table from Section 3.2. Clean, small, no decoration. BLAE checkmarks in every row. Competitors failing. "The only model preserving structure across all conditions." | Table from paper |
| 13:00-14:00 | Three horizons | Timeline compressed to three beats: **Near** (ρ-BLAE implementation), **Middle** (PAM fabrication + sensors), **Far** (convergence). Each horizon gets one sentence, one icon, one date. | Minimal — just the roadmap distilled |
| 14:00-14:30 | The question | Center screen, quiet: **"Where does the machine end and the material begin?"** Hold. | — |
| 14:30-15:00 | The invitation | **"We're building the first cross-domain substrate. We're looking for collaborators who think in topology."** Contact/URL. Clean ending. | — |

**Tufte moment:** The empirical table — small multiples of ✓ and ✗, no decoration, the data speaks. Tufte's "great displayer of data" moment.

---

## Technical Architecture

### File Structure
```
/home/jen/projects/beyond-the-grid/
├── PLAN.md                    # This file
├── index.html                 # Single-page experience
├── css/
│   └── style.css              # Tufte-spare styling
├── js/
│   ├── app.js                 # Main controller, section transitions
│   ├── manifold.js            # V-fold collision animation (Canvas)
│   ├── lattice.js             # Fused lattice fracture animation (Canvas)
│   ├── diffusion.js           # Diffusion map visualization (Canvas)
│   ├── blae.js                # BLAE loss function + latent space (Canvas)
│   ├── pam-lattice.js         # PAM interlocking animation (Canvas)
│   └── table-builder.js       # Cross-domain mapping table animation
├── lib/
│   └── katex.min.js           # KaTeX for math rendering (or CDN)
└── assets/
    └── (any static assets if needed)
```

### Tech Stack
- **HTML5** — semantic, clean
- **CSS3** — no frameworks, Tufte-spare custom styles
- **Vanilla JavaScript** — no React, no Vue, no build step
- **Canvas API** — for manifold, lattice, diffusion animations
- **SVG** — for the cross-domain mapping table (better for text + animation)
- **KaTeX** — for math rendering (CDN or local)
- **requestAnimationFrame** — for smooth animations
- **IntersectionObserver** or scroll-based — for section transitions

### Interaction Model
- **Scroll-driven narrative** (preferred) — user scrolls through acts, animations trigger at scroll positions
- OR **click-through** — user clicks "next" to advance through acts
- OR **time-based** — auto-plays with pause/play control (like a video, but interactive)

**Recommendation:** Scroll-driven. It gives the user control of pacing, which matters for a 15-minute experience. Each act is a "section" that fills the viewport. Animations trigger when the section enters view.

---

## Build Order

### Phase 1: Skeleton + Typography (Day 1)
- [ ] HTML structure — all four acts, placeholder content
- [ ] CSS — Tufte-spare base: typography, spacing, color palette
- [ ] KaTeX integration — math rendering working
- [ ] Basic scroll/navigation between acts

### Phase 2: Act I — The Wound (Day 1-2)
- [ ] "GRID" shatter animation (CSS or Canvas)
- [ ] V-fold manifold collision (Canvas)
- [ ] Fused lattice fracture (Canvas)
- [ ] Side-by-side failure comparison

### Phase 3: Act II — The Bridge (Day 2-3)
- [ ] Nash O(k²) bar chart animation
- [ ] Bi-Lipschitz relaxation animation (bar collapse)
- [ ] Cross-domain mapping table (SVG, row-by-row build)
- [ ] κ slider interaction (if time permits)

### Phase 4: Act III — The Architecture (Day 3-4)
- [ ] Dust removal point cloud (Canvas)
- [ ] Diffusion map side-by-side (Canvas)
- [ ] Loss function term-by-term reveal (SVG + KaTeX)
- [ ] ρ-BLAE lattice transformation (Canvas + KaTeX)

### Phase 5: Act IV — The Invitation (Day 4)
- [ ] Empirical table (HTML/CSS, clean)
- [ ] Three horizons timeline
- [ ] Closing question + invitation

### Phase 6: Polish (Day 5)
- [ ] Animation timing and easing
- [ ] Scroll behavior refinement
- [ ] Responsive design (if presenting on different screens)
- [ ] Performance optimization (Canvas frame rates)
- [ ] Accessibility pass (alt text, keyboard nav)

---

## Decisions (Locked)

1. **Scroll-driven** — user controls pacing, animations trigger at scroll positions
2. **Standalone** — must work without narration; text + visuals carry the full weight
3. **9D Hypercube** — included in Act III (Layer 1 of UDT^J)
4. **Quantum extension** — skipped for v1, reserved for future "Act V"
5. **κ slider** — must-have, interactive in Act II
6. **Collaborator type** — TBD, closing will be general "we're building this, join us"
7. **Timeline** — TBD, building at full speed

---

## Next Step

Begin **Phase 1: Skeleton + Typography** — HTML structure, Tufte-spare CSS, KaTeX rendering, scroll-based navigation.
