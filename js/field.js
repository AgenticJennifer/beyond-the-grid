/* ============================================================
   COVARIANT NOISE FIELD — Persistent Substrate
   A living, breathing topological fabric behind everything.
   Noise IS signal — the ρ-metric reads from this field.
   ============================================================ */

(function () {
  'use strict';

  const C = window.BTG.colors;

  // --- Configuration ---
  const GRID_COLS = 40;
  const GRID_ROWS = 30;
  const PARTICLE_COUNT = 180;
  const PARTICLE_SPEED = 0.3;
  const TRAIL_LENGTH = 12;
  const FIELD_DRIFT_SPEED = 0.0003;

  let state = {
    playing: false,
    paused: false,      // true when scrolled past the field's visible zone
    t: 0,
    particles: [],
    flowGrid: []        // 2D array of angles
  };

  // --- Flow field generation (deterministic) ---
  function generateFlowGrid() {
    window.BTG.resetSeed(123456789);
    const grid = [];
    for (let r = 0; r < GRID_ROWS; r++) {
      const row = [];
      for (let c = 0; c < GRID_COLS; c++) {
        row.push(window.BTG.seededRandom() * Math.PI * 2);
      }
      grid.push(row);
    }
    return grid;
  }

  // --- Bilinear interpolation of flow angle at (x, y) ---
  function sampleFlow(x, y, w, h, grid, time) {
    const cellW = w / (GRID_COLS - 1);
    const cellH = h / (GRID_ROWS - 1);

    const col = Math.min(x / cellW, GRID_COLS - 2);
    const row = Math.min(y / cellH, GRID_ROWS - 2);

    const c = Math.floor(col);
    const r = Math.floor(row);
    const fx = col - c;
    const fy = row - r;

    // Time drift: slowly evolve each angle
    const drift = time * FIELD_DRIFT_SPEED;

    function getAngle(cx, cy) {
      return grid[Math.min(cy, GRID_ROWS - 1)][Math.min(cx, GRID_COLS - 1)] +
             Math.sin(time * 0.0002 + cx * 0.5 + cy * 0.7) * 0.3;
    }

    const nw = getAngle(c, r);
    const ne = getAngle(c + 1, r);
    const sw = getAngle(c, r + 1);
    const se = getAngle(c + 1, r + 1);

    const top = nw + (ne - nw) * fx;
    const bot = sw + (se - sw) * fx;
    return top + (bot - top) * fy;
  }

  // --- Particles ---
  function initParticles(w, h) {
    window.BTG.resetSeed(987654321);
    const particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: window.BTG.seededRandom() * w,
        y: window.BTG.seededRandom() * h,
        trail: [],
        alpha: 0.02 + window.BTG.seededRandom() * 0.04,
        size: 0.5 + window.BTG.seededRandom() * 1.0
      });
    }
    return particles;
  }

  function updateParticles(particles, w, h, grid, time) {
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Sample flow at position
      const angle = sampleFlow(p.x, p.y, w, h, grid, time);

      // Move along flow
      const vx = Math.cos(angle) * PARTICLE_SPEED;
      const vy = Math.sin(angle) * PARTICLE_SPEED;
      p.x += vx;
      p.y += vy;

      // Store trail
      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > TRAIL_LENGTH) {
        p.trail.shift();
      }

      // Respawn if off-screen
      if (p.x < -20 || p.x > w + 20 || p.y < -20 || p.y > h + 20) {
        p.x = window.BTG.seededRandom() * w;
        p.y = window.BTG.seededRandom() * h;
        p.trail = [];
      }
    }
  }

  function drawParticles(ctx, w, h, particles) {
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const trail = p.trail;

      // Draw trail
      if (trail.length > 1) {
        ctx.strokeStyle = C.text;
        ctx.lineWidth = p.size;
        ctx.beginPath();
        for (let j = 0; j < trail.length; j++) {
          const a = (j / trail.length) * p.alpha;
          ctx.globalAlpha = a * a; // fade trail
          if (j === 0) ctx.moveTo(trail[j].x, trail[j].y);
          else ctx.lineTo(trail[j].x, trail[j].y);
        }
        ctx.stroke();
      }

      // Draw current point
      ctx.globalAlpha = p.alpha * 0.8;
      ctx.fillStyle = C.text;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // --- Main draw ---
  function draw(ctx, w, h) {
    // Clear with very low opacity to create trails
    ctx.clearRect(0, 0, w, h);

    updateParticles(state.particles, w, h, state.flowGrid, state.t);
    drawParticles(ctx, w, h, state.particles);
  }

  // --- Animation loop ---
  function animate(canvasEl) {
    const ref = window.BTG.canvas(canvasEl.id);
    if (!ref) return;
    const { ctx, w, h } = ref;

    state.flowGrid = generateFlowGrid();
    state.particles = initParticles(w, h);
    state.playing = true;

    let frameSkip = 0;

    function loop() {
      if (!state.playing) return;

      if (!state.paused) {
        state.t += 1;

        // Update canvas size in case of resize
        const rect = canvasEl.getBoundingClientRect();
        if (Math.abs(rect.width - w) > 1 || Math.abs(rect.height - h) > 1) {
          const ref2 = window.BTG.canvas(canvasEl.id);
          if (ref2) {
            ctx.dpr = ref2.ctx.dpr;
          }
        }

        // Skip every other frame for performance when on-screen
        frameSkip++;
        if (frameSkip % 2 === 0) {
          draw(ctx, rect.width, rect.height);
        }
      }

      requestAnimationFrame(loop);
    }
    loop();
  }

  // --- Pause/resume based on scroll visibility ---
  // The field canvas is always present. We pause it when the user has
  // scrolled past the last act to save CPU.
  function updatePauseState() {
    const docHeight = document.documentElement.scrollHeight;
    const viewport = window.innerHeight;
    const scrollTop = window.scrollY;
    // Pause if scrolled within 200px of the bottom (past all content)
    const nearBottom = (scrollTop + viewport) >= (docHeight - 200);
    state.paused = nearBottom;
  }

  window.addEventListener('scroll', updatePauseState, { passive: true });
  window.addEventListener('resize', function () {
    // Re-generate flow grid on resize for consistent look
    state.flowGrid = generateFlowGrid();
  });

  // --- Start on load ---
  window.addEventListener('load', function () {
    const c = document.getElementById('field-canvas');
    if (c) animate(c);
  });

})();
