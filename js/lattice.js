/* ============================================================
   ACT I — Lattice Fracture Animation
   A fused truss lattice snaps at a single joint, cascading to failure.
   ============================================================ */

(function () {
  'use strict';

  const C = window.BTG.colors;

  let state = {
    t: 0,
    playing: false,
    fractureStart: 1.2,   // when the joint fails
    fractureProgress: 0,
    brokenJoints: []
  };

  // Lattice grid
  const cols = 7, rows = 5;
  let nodes = [];
  let beams = [];

  function initLattice(w, h) {
    nodes = [];
    beams = [];
    const padX = 60, padY = 60;
    const cellW = (w - padX * 2) / (cols - 1);
    const cellH = (h - padY * 2) / (rows - 1);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        nodes.push({
          x: padX + c * cellW,
          y: padY + r * cellH,
          ox: padX + c * cellW,
          oy: padY + r * cellH,
          broken: false,
          stress: 0
        });
      }
    }

    // Beams: horizontal + vertical (fused lattice)
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        if (c < cols - 1) beams.push({ a: idx, b: idx + 1, broken: false });
        if (r < rows - 1) beams.push({ a: idx, b: idx + cols, broken: false });
      }
    }
  }

  function nodeAt(r, c) { return nodes[r * cols + c]; }

  function draw(ctx, w, h, canvasEl) {
    ctx.clearRect(0, 0, w, h);

    // Load applied at top edge (visual indicator)
    if (state.t < state.fractureStart) {
      const loadT = state.t / state.fractureStart;
      ctx.fillStyle = `rgba(192, 57, 43, ${loadT * 0.3})`;
      ctx.fillRect(0, 0, w, 10);
    }

    // Beams
    beams.forEach(beam => {
      const a = nodes[beam.a], b = nodes[beam.b];
      if (beam.broken) {
        ctx.strokeStyle = C.gray;
        ctx.globalAlpha = 0.3;
      } else {
        // Color by stress
        const stress = (a.stress + b.stress) / 2;
        if (stress > 0.6) ctx.strokeStyle = C.red;
        else if (stress > 0.3) ctx.strokeStyle = '#e67e22';
        else ctx.strokeStyle = C.text;
        ctx.globalAlpha = 1;
      }
      ctx.lineWidth = beam.broken ? 1 : 2;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.globalAlpha = 1;
    });

    // Nodes
    nodes.forEach(n => {
      if (n.broken) {
        ctx.fillStyle = C.gray;
        ctx.globalAlpha = 0.4;
      } else if (n.stress > 0.6) {
        ctx.fillStyle = C.red;
      } else {
        ctx.fillStyle = C.text;
      }
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.broken ? 3 : 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    // Labels
    ctx.fillStyle = '#999';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('fused truss lattice', w / 2, h - 10);

    if (state.t > state.fractureStart) {
      ctx.fillStyle = C.red;
      ctx.fillText('CATASTROPHIC FAILURE', w / 2, 30);
    }
  }

  function propagateFracture() {
    // Pick center-ish joint to fail first
    const failR = Math.floor(rows / 2);
    const failC = Math.floor(cols / 2);
    const failIdx = failR * cols + failC;
    nodes[failIdx].broken = true;
    nodes[failIdx].stress = 1;
    state.brokenJoints.push(failIdx);

    // Propagate to neighbors over time
    const neighbors = [
      [failR - 1, failC], [failR + 1, failC],
      [failR, failC - 1], [failR, failC + 1]
    ];
    neighbors.forEach(([r, c]) => {
      if (r >= 0 && r < rows && c >= 0 && c < cols) {
        const idx = r * cols + c;
        nodes[idx].stress = 0.8;
      }
    });
  }

  function cascadeStep() {
    // Each step, break a few more joints near broken ones
    const newBroken = [];
    state.brokenJoints.forEach(idx => {
      const r = Math.floor(idx / cols), c = idx % cols;
      const neighbors = [
        [r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]
      ];
      neighbors.forEach(([nr, nc]) => {
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
          const nIdx = nr * cols + nc;
          if (!nodes[nIdx].broken && Math.random() > 0.3) {
            nodes[nIdx].broken = true;
            nodes[nIdx].stress = 1;
            newBroken.push(nIdx);
            // Break connected beams
            beams.forEach(b => {
              if ((b.a === nIdx || b.b === nIdx) && Math.random() > 0.2) {
                b.broken = true;
              }
            });
          }
        }
      });
    });
    state.brokenJoints.push(...newBroken);
  }

  function animate(canvasEl) {
    const ref = window.BTG.canvas(canvasEl.id);
    if (!ref) return;
    const { ctx, w, h } = ref;
    initLattice(w, h);

    state.playing = true;
    state.t = 0;
    state.fractureProgress = 0;
    state.brokenJoints = [];

    let lastCascade = 0;

    function loop() {
      if (!state.playing) return;
      state.t += 0.01;

      // Stress builds before fracture
      if (state.t < state.fractureStart) {
        const buildT = state.t / state.fractureStart;
        nodes.forEach(n => { n.stress = buildT * 0.4; });
      } else {
        // Fracture initiated
        if (state.brokenJoints.length === 0) propagateFracture();

        // Cascade
        if (state.t - lastCascade > 0.15) {
          cascadeStep();
          lastCascade = state.t;
        }

        // Visual shake on broken nodes
        nodes.forEach(n => {
          if (n.broken) {
            n.x = n.ox + (Math.random() - 0.5) * 3;
            n.y = n.oy + (Math.random() - 0.5) * 3;
          }
        });
      }

      draw(ctx, w, h, canvasEl);
      requestAnimationFrame(loop);
    }
    loop();
  }

  window.addEventListener('act-enter', function (e) {
    if (e.detail.act === '1') {
      const c = document.getElementById('lattice-canvas');
      if (c) animate(c);
    }
  });

})();
