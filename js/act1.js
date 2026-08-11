/* ============================================================
   ACT I — UNIFIED TOPOLOGICAL FIELD
   Manifold collision and lattice fracture are the SAME event.
   One coordinate space. Non-injectivity = fused fracture.
   ============================================================ */

(function () {
  'use strict';

  const C = window.BTG.colors;

  let state = {
    t: 0,
    playing: false,
    collided: false,
    fractureProgress: 0,
    brokenNodes: new Set(),
    stressMap: new Map()   // node index -> stress level (0-1)
  };

  // Lattice topology
  const LATTICE_COLS = 9;
  const LATTICE_ROWS = 4;
  let latticeNodes = [];
  let latticeBeams = [];

  // ─── Lattice Initialization ───────────────────────────────────
  function initLattice(cx, cy, w, h) {
    latticeNodes = [];
    latticeBeams = [];
    state.brokenNodes = new Set();
    state.stressMap = new Map();
    state.fractureProgress = 0;

    const latW = w * 0.6;
    const latH = h * 0.35;
    const startX = cx - latW / 2;
    const startY = cy - latH / 2;
    const cellW = latW / (LATTICE_COLS - 1);
    const cellH = latH / (LATTICE_ROWS - 1);

    for (let r = 0; r < LATTICE_ROWS; r++) {
      for (let c = 0; c < LATTICE_COLS; c++) {
        const idx = r * LATTICE_COLS + c;
        latticeNodes.push({
          x: startX + c * cellW,
          y: startY + r * cellH,
          ox: startX + c * cellW,
          oy: startY + r * cellH,
          broken: false
        });
        state.stressMap.set(idx, 0);
      }
    }

    // Beams: horizontal + vertical (fused lattice)
    for (let r = 0; r < LATTICE_ROWS; r++) {
      for (let c = 0; c < LATTICE_COLS; c++) {
        const idx = r * LATTICE_COLS + c;
        if (c < LATTICE_COLS - 1) {
          latticeBeams.push({ a: idx, b: idx + 1, broken: false });
        }
        if (r < LATTICE_ROWS - 1) {
          latticeBeams.push({ a: idx, b: idx + LATTICE_COLS, broken: false });
        }
      }
    }
  }

  // ─── Drawing ──────────────────────────────────────────────────
  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);

    const t = state.t;
    const eased = window.BTG.easeInOut(Math.min(t / 2, 1));
    const collided = state.collided;

    // ── Layout ──
    const pad = 50;
    const midX = w / 2;
    const manifoldRegionH = h * 0.52;
    const latticeTop = manifoldRegionH + 10;

    // Manifold pipeline horizontal divisions
    const vX = pad;                         // V-manifold left
    const encoderX = w * 0.3;
    const latentX = midX;                   // COLLISION POINT
    const decoderX = w * 0.7;
    const outputX = w - pad;

    const manifoldMidY = manifoldRegionH * 0.5;

    // ── 0. BACKGROUND: Subtle topological grid ──
    ctx.strokeStyle = C.grayLight;
    ctx.lineWidth = 0.5;
    const gridStep = 40;
    for (let x = 0; x <= w; x += gridStep) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y <= h; y += gridStep) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // ── 1. V-MANIFOLD (left side, top region) ──
    const vApexX = vX + 40;
    const vApexY = manifoldMidY - 45;
    const armSpread = 70;

    // Upper arm
    ctx.strokeStyle = collided ? C.red : C.blue;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(vX, manifoldMidY - armSpread);
    ctx.lineTo(vApexX, vApexY);
    ctx.stroke();

    // Lower arm
    ctx.strokeStyle = collided ? C.red : C.blue;
    ctx.beginPath();
    ctx.moveTo(vX, manifoldMidY + armSpread);
    ctx.lineTo(vApexX, vApexY);
    ctx.stroke();

    // Sampled points on the V showing collision mapping
    const upperPts = [];
    const lowerPts = [];
    const numPts = 8;
    for (let i = 0; i <= numPts; i++) {
      const s = i / numPts;
      upperPts.push({ x: vX + s * 40, y: (manifoldMidY - armSpread) + s * (vApexY - (manifoldMidY - armSpread)) });
      lowerPts.push({ x: vX + s * 40, y: (manifoldMidY + armSpread) + s * (vApexY - (manifoldMidY + armSpread)) });
    }

    // Color the sampled points — they map to the collision
    const collideThreshold = 0.3;
    for (let i = 0; i <= numPts; i++) {
      const mappedT = (i / numPts) * eased;
      const isColliding = mappedT > collideThreshold && collided;

      // Upper point
      ctx.fillStyle = isColliding ? C.red : C.blue;
      ctx.globalAlpha = isColliding ? 0.8 : 0.5;
      ctx.beginPath();
      ctx.arc(upperPts[i].x, upperPts[i].y, 3, 0, Math.PI * 2);
      ctx.fill();

      // Lower point
      ctx.fillStyle = isColliding ? C.red : C.blue;
      ctx.beginPath();
      ctx.arc(lowerPts[i].x, lowerPts[i].y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // ── 2. ENCODER REGION ──
    const encBoxW = 50;
    const encBoxH = 60;
    ctx.strokeStyle = C.text;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(encoderX - encBoxW / 2, manifoldMidY - encBoxH / 2, encBoxW, encBoxH);

    // Encoder lines from V apex to encoder
    ctx.strokeStyle = collided ? C.red : C.blue;
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(vApexX, vApexY);
    ctx.lineTo(encoderX - encBoxW / 2, manifoldMidY);
    ctx.stroke();
    ctx.setLineDash([]);

    // ── 3. LATENT SPACE — COLLISION/FRACTURE POINT ──
    // Latent streams from encoder to latent point
    const streamConvergence = eased;

    // Upper stream
    ctx.strokeStyle = collided ? C.red : C.blue;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(encoderX + encBoxW / 2, manifoldMidY - 12);
    const uEndX = window.BTG.lerp(encoderX + encBoxW / 2, latentX, streamConvergence);
    const uEndY = window.BTG.lerp(manifoldMidY - 12, manifoldMidY, streamConvergence);
    ctx.lineTo(uEndX, uEndY);
    ctx.stroke();

    // Lower stream
    ctx.strokeStyle = collided ? C.red : C.blue;
    ctx.beginPath();
    ctx.moveTo(encoderX + encBoxW / 2, manifoldMidY + 12);
    const lEndX = window.BTG.lerp(encoderX + encBoxW / 2, latentX, streamConvergence);
    const lEndY = window.BTG.lerp(manifoldMidY + 12, manifoldMidY, streamConvergence);
    ctx.lineTo(lEndX, lEndY);
    ctx.stroke();

    // The collision point itself — pulsing
    if (streamConvergence > 0.4) {
      const pulse = Math.sin(t * 0.15) * 0.5 + 0.5;
      const radius = 6 + pulse * 5;
      ctx.fillStyle = `rgba(192, 57, 43, ${0.3 + pulse * 0.5})`;
      ctx.beginPath();
      ctx.arc(latentX, manifoldMidY, radius, 0, Math.PI * 2);
      ctx.fill();

      // Outer glow
      const gradient = ctx.createRadialGradient(latentX, manifoldMidY, 0, latentX, manifoldMidY, radius * 3);
      gradient.addColorStop(0, `rgba(192, 57, 43, ${0.15 * (1 - streamConvergence * 0.5)})`);
      gradient.addColorStop(1, 'rgba(192, 57, 43, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(latentX, manifoldMidY, radius * 3, 0, Math.PI * 2);
      ctx.fill();

      if (streamConvergence >= 1 && !state.collided) {
        state.collided = true;
      }
    }

    // ── 4. DECODER + OUTPUT ──
    // Decoder box
    ctx.strokeStyle = collided ? C.red : C.blue;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(decoderX - encBoxW / 2, manifoldMidY - encBoxH / 2, encBoxW, encBoxH);

    // Output reconstruction
    if (!collided) {
      // Clean reconstruction: V-shape recreated
      ctx.strokeStyle = C.blue;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(decoderX + encBoxW / 2, manifoldMidY - 50);
      ctx.lineTo(decoderX + encBoxW / 2 + 20, manifoldMidY - 20);
      ctx.moveTo(decoderX + encBoxW / 2, manifoldMidY + 50);
      ctx.lineTo(decoderX + encBoxW / 2 + 20, manifoldMidY + 20);
      ctx.stroke();
    } else {
      // Garbled reconstruction: high-curvature mess
      const garbleT = Math.min((t - 2) * 0.5, 1);
      ctx.strokeStyle = C.red;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      const startX = decoderX + encBoxW / 2;
      const endX = outputX;
      for (let i = 0; i <= 30; i++) {
        const s = i / 30;
        const x = startX + s * (endX - startX);
        const y = manifoldMidY + Math.sin(i * 1.8 + t * 0.2) * (8 + s * 25 * garbleT)
                        + Math.sin(i * 0.7 + t * 0.35) * (5 * garbleT);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Reconstruction label
      ctx.fillStyle = C.red;
      ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('garbled reconstruction', (startX + endX) / 2, manifoldMidY + 60);
    }

    // ── 5. LATTICE (lower region, connected to collision point) ──
    const collidedLat = state.collided;

    if (!collidedLat) {
      // Build stress before fracture
      const loadT = Math.min(t / 1.8, 1);
      // Stress propagates from center toward edges
      const centerCol = Math.floor(LATTICE_COLS / 2);
      const centerRow = Math.floor(LATTICE_ROWS / 2);
      for (let r = 0; r < LATTICE_ROWS; r++) {
        for (let c = 0; c < LATTICE_COLS; c++) {
          const idx = r * LATTICE_COLS + c;
          const dist = Math.sqrt((r - centerRow) ** 2 + (c - centerCol) ** 2);
          const maxDist = Math.sqrt(centerRow ** 2 + centerCol ** 2);
          const stress = Math.max(0, loadT * (1 - dist / maxDist) * 0.6);
          state.stressMap.set(idx, stress);
        }
      }
    }

    // Draw lattice beams
    for (let i = 0; i < latticeBeams.length; i++) {
      const beam = latticeBeams[i];
      const a = latticeNodes[beam.a];
      const b = latticeNodes[beam.b];

      const stressA = state.stressMap.get(beam.a) || 0;
      const stressB = state.stressMap.get(beam.b) || 0;
      const avgStress = (stressA + stressB) / 2;

      if (beam.broken) {
        ctx.strokeStyle = C.gray;
        ctx.globalAlpha = 0.2;
        ctx.lineWidth = 1;
      } else {
        if (avgStress > 0.4) {
          const t2 = Math.min((avgStress - 0.4) / 0.3, 1);
          ctx.strokeStyle = `rgba(230, 126, 34, ${0.5 + t2 * 0.5})`;
        } else if (avgStress > 0.2) {
          ctx.strokeStyle = `rgba(26, 26, 26, ${0.3 + avgStress * 0.5})`;
        } else {
          ctx.strokeStyle = `rgba(26, 26, 26, ${0.15 + avgStress * 0.5})`;
        }
        ctx.lineWidth = collidedLat ? 1 : 1.5;
      }
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Draw lattice nodes
    for (let i = 0; i < latticeNodes.length; i++) {
      const n = latticeNodes[i];
      const stress = state.stressMap.get(i) || 0;

      if (n.broken) {
        ctx.fillStyle = C.gray;
        ctx.globalAlpha = 0.3;
      } else if (stress > 0.4) {
        ctx.fillStyle = C.red;
        ctx.globalAlpha = 0.7;
      } else if (stress > 0.2) {
        ctx.fillStyle = C.text;
        ctx.globalAlpha = 0.5;
      } else {
        ctx.fillStyle = C.text;
        ctx.globalAlpha = 0.3;
      }
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.broken ? 2 : 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Fracture propagation after collision
    if (collidedLat) {
      propagateFracture(t);

      // Visual shake on broken nodes
      for (let i = 0; i < latticeNodes.length; i++) {
        if (latticeNodes[i].broken) {
          latticeNodes[i].x = latticeNodes[i].ox + (Math.sin(t * 0.5 + i) * 2);
          latticeNodes[i].y = latticeNodes[i].oy + (Math.cos(t * 0.7 + i * 1.3) * 2);
        }
      }
    }

    // ── 6. CONNECTION LINE: collision point ↔ lattice center ──
    const latCenterX = (latticeNodes[0].x + latticeNodes[latticeNodes.length - 1].x) / 2;
    const latCenterY = latticeNodes[0].y;

    ctx.strokeStyle = collided ? C.red : C.blue;
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 5]);
    ctx.globalAlpha = collided ? 0.6 : 0.3;
    ctx.beginPath();
    ctx.moveTo(latentX, manifoldMidY + 5);
    ctx.lineTo(latCenterX, latCenterY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // ── 7. DOMAIN LABELS ──
    ctx.fillStyle = collided ? C.red : C.text;
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';

    if (collided) {
      ctx.fillText('NON-INJECTIVITY', latentX, 18);
      ctx.fillStyle = C.red;
      ctx.fillText('COLLISION = FRACTURE', latentX, manifoldRegionH + 5);
    }

    // Substrate labels
    ctx.fillStyle = C.text;
    ctx.globalAlpha = 0.4;
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('manifold M (AI latent space)', pad, 15);
    ctx.textAlign = 'right';
    ctx.fillText('PAM lattice (architected material)', w - pad, h - 8);
    ctx.globalAlpha = 1;

    // Math notation
    if (collided) {
      ctx.fillStyle = C.red;
      ctx.globalAlpha = 0.7;
      ctx.font = '13px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('E(x₁) = E(x₂)  but  x₁ ≠ x₂', latentX, manifoldRegionH - 10);
      ctx.globalAlpha = 1;
    }
  }

  // ─── Fracture Propagation ─────────────────────────────────────
  function propagateFracture(t) {
    const centerCol = Math.floor(LATTICE_COLS / 2);
    const centerRow = Math.floor(LATTICE_ROWS / 2);
    const centerIdx = centerRow * LATTICE_COLS + centerCol;

    // Phase 1: Center node breaks
    const fracT = t - 2;
    if (fracT > 0 && fracT < 0.5) {
      const center = latticeNodes[centerIdx];
      center.broken = true;
      state.brokenNodes.add(centerIdx);
      state.stressMap.set(centerIdx, 1);
    }

    // Phase 2: Cascading fracture
    if (fracT > 0.3) {
      const cascadeSpeed = 0.12;
      const cascadeDepth = Math.floor((fracT - 0.3) / cascadeSpeed);

      // Use seeded random for deterministic cascade
      window.BTG.resetSeed(42);

      for (let depth = 0; depth < Math.min(cascadeDepth, 6); depth++) {
        // Find nodes at Manhattan distance == depth from center
        for (let r = 0; r < LATTICE_ROWS; r++) {
          for (let c = 0; c < LATTICE_COLS; c++) {
            const dist = Math.abs(r - centerRow) + Math.abs(c - centerCol);
            if (dist === depth + 1) {
              const idx = r * LATTICE_COLS + c;
              if (!state.brokenNodes.has(idx)) {
                // Deterministic fracture chance
                if (window.BTG.seededRandom() < 0.65) {
                  latticeNodes[idx].broken = true;
                  state.brokenNodes.add(idx);
                  state.stressMap.set(idx, 1);

                  // Break connected beams
                  for (let bi = 0; bi < latticeBeams.length; bi++) {
                    const beam = latticeBeams[bi];
                    if ((beam.a === idx || beam.b === idx) && window.BTG.seededRandom() > 0.3) {
                      beam.broken = true;
                    }
                  }
                } else {
                  state.stressMap.set(idx, 0.7);
                }
              }
            }
          }
        }
      }

      // Reset seed to not interfere with other modules
      window.BTG.resetSeed(123456789);
    }
  }

  // ─── Animation Loop ───────────────────────────────────────────
  function animate(canvasEl) {
    const ref = window.BTG.canvas(canvasEl.id);
    if (!ref) return;
    const { ctx, w, h } = ref;

    // Initialize lattice in lower region
    const manifoldRegionH = h * 0.52;
    const latticeTop = manifoldRegionH + 20;
    const latticeCenterX = w / 2;
    const latticeCenterY = latticeTop + (h - latticeTop) / 2;
    initLattice(latticeCenterX, latticeCenterY, w * 0.8, (h - latticeTop) * 0.8);

    state.playing = true;
    state.t = 0;
    state.collided = false;

    function loop() {
      if (!state.playing) return;
      state.t += 0.012;
      if (state.t > 6) state.t = 6; // Hold at final state

      draw(ctx, w, h, canvasEl);
      requestAnimationFrame(loop);
    }
    loop();
  }

  // ─── Event Listener ───────────────────────────────────────────
  window.addEventListener('act-enter', function (e) {
    if (e.detail.act === '1') {
      const c = document.getElementById('act1-canvas');
      if (c) animate(c);
    }
  });

})();
