# Requirements — Beyond the Grid Interactive Experience

## v1 Requirements

### Structure & Navigation
- [ ] **STRUCT-01**: User can scroll through four acts (Wound, Bridge, Architecture, Invitation), each ~100vh
- [ ] **STRUCT-02**: Animations trigger when each act enters the viewport (IntersectionObserver)
- [ ] **STRUCT-03**: A scroll progress indicator shows position in the 15-min narrative
- [ ] **STRUCT-04**: Experience works without narration — text + visuals carry full weight

### Act I — The Wound
- [ ] **WOUND-01**: A V-shaped manifold visibly folds into a latent collision (red pulse at collision point)
- [ ] **WOUND-02**: A fused truss lattice visibly snaps at a single joint, cascading to failure
- [ ] **WOUND-03**: Both animations play side by side in silence, no explanatory text during playback
- [ ] **WOUND-04**: Closing line appears: "Same topology. Same problem. Two substrates."

### Act II — The Bridge
- [ ] **BRIDGE-01**: Nash O(k²) dimension penalty visualized as a growing bar (k → k²)
- [ ] **BRIDGE-02**: Bi-Lipschitz relief: quadratic bar collapses to linear (k ≤ n ≤ 2k)
- [ ] **BRIDGE-03**: κ constant appears with visual meaning (bounds Jacobian stretch)
- [ ] **BRIDGE-04**: Interactive κ slider changes chain behavior visibly (non-locking → quasi → locking)
- [ ] **BRIDGE-05**: Cross-domain mapping table builds row by row (AI + Materials + Common Math columns)

### Act III — The Architecture
- [ ] **ARCH-01**: UDT^J Layer 0 — point cloud filters dust via persistent homology (noise fades, signal remains)
- [ ] **ARCH-02**: UDT^J Layer 2 — diffusion maps: Euclidean vs diffusion distance side by side
- [ ] **ARCH-03**: UDT^J Layer 3 — BLAE loss function terms light up with corresponding visuals
- [ ] **ARCH-04**: UDT^J Layer 1 — 9D hypercube substrate shown (512 vertices, 2304 edges, ℝ⁹ → ℝ³ fold)
- [ ] **ARCH-05**: ρ-BLAE reveal — latent space becomes PAM lattice, equation glows, particles interlock

### Act IV — The Invitation
- [ ] **INVITE-01**: Empirical validation table — BLAE passes all conditions, competitors fail
- [ ] **INVITE-02**: Three-horizon roadmap (Near / Middle / Far) compressed to three beats
- [ ] **INVITE-03**: Closing question: "Where does the machine end and the material begin?"
- [ ] **INVITE-04**: Share ask (user shares with others), not just contact form

### Design & Math
- [ ] **DESIGN-01**: Tufte-spare styling — black serif on white, generous whitespace, no decoration
- [ ] **DESIGN-02**: KaTeX renders all math notation (loss functions, ρ-metric, separation criterion)
- [ ] **DESIGN-03**: Color palette: red (failure), blue (injectivity), green (truth recovery), gray (noise)
- [ ] **DESIGN-04**: Responsive — works on laptop and large display
- [ ] **DESIGN-05**: Loads in < 2s, no external deps beyond KaTeX (bundled or CDN)

## v2 Requirements (deferred)

- [ ] **V2-01**: Audio narration track (optional)
- [ ] **V2-02**: Quantum extension (Act V) — 9-qubit hypercube, no-cloning theorem
- [ ] **V2-03**: Neuromodular engagement lock demo (physical phase transition)
- [ ] **V2-04**: Export to video (for sharing without hosting)

## Out of Scope

- **Full white paper text** — experience is a companion, not a replacement
- **Interactive exploration mode** — scroll-driven only, not free-navigation
- **Backend / analytics** — no tracking, no server
- **Multi-language** — English only for v1

## Definition of Done

- [ ] All v1 requirements met
- [ ] Math notation renders correctly across all acts
- [ ] κ slider visibly changes chain behavior
- [ ] ρ-BLAE reveal works (latent space → PAM lattice)
- [ ] Loads < 2s on modern laptop
- [ ] Manual UAT passes (walk through all four acts)

## Traceability

| Req ID | Phase | Status |
|--------|-------|--------|
| STRUCT-* | Phase 1 | Planned |
| WOUND-* | Phase 2 | Planned |
| BRIDGE-* | Phase 3 | Planned |
| ARCH-* | Phase 4 | Planned |
| INVITE-* | Phase 5 | Planned |
| DESIGN-* | Phase 1 | Planned |
