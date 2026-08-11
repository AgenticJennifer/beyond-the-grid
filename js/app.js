/* ============================================================
   BEYOND THE GRID — Main Controller
   Scroll-driven narrative, IntersectionObserver triggers,
   KaTeX rendering, scroll progress.
   ============================================================ */

(function () {
  'use strict';

  // --- Scroll progress indicator ---
  const progressBar = document.getElementById('scroll-progress');

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // --- KaTeX rendering ---
  function renderMath() {
    if (typeof renderMathInElement === 'undefined') {
      // KaTeX auto-render not loaded yet; retry shortly
      setTimeout(renderMath, 100);
      return;
    }
    renderMathInElement(document.body, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  }

  // Wait for KaTeX to load
  window.addEventListener('load', function () {
    if (typeof katex !== 'undefined') {
      renderMath();
    }
  });

  // --- IntersectionObserver: fade-in + trigger act animations ---
  const fadeElements = document.querySelectorAll('.fade-in');
  const actSections = document.querySelectorAll('.act');

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  fadeElements.forEach(el => fadeObserver.observe(el));

  // --- Act-specific triggers ---
  // Each act's heavy animation fires when it enters viewport
  const actObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio > 0.4) {
        const actNum = entry.target.dataset.act;
        onActEnter(actNum);
      }
    });
  }, { threshold: [0.4] });

  actSections.forEach(act => actObserver.observe(act));

  // Dispatch act-enter events for animation modules to listen
  const actFired = new Set();
  function onActEnter(actNum) {
    if (actFired.has(actNum)) return;
    actFired.add(actNum);
    window.dispatchEvent(new CustomEvent('act-enter', { detail: { act: actNum } }));
  }

  // --- κ slider ---
  const kappaSlider = document.getElementById('kappa-slider');
  const kappaValue = document.getElementById('kappa-value');
  const kappaState = document.getElementById('kappa-state');

  if (kappaSlider) {
    function updateKappa() {
      const k = parseFloat(kappaSlider.value);
      kappaValue.textContent = k.toFixed(1);
      let state;
      if (k >= 15) {
        state = 'Non-locking — flexible rope, kinetic freedom (κ → ∞)';
      } else if (k >= 3) {
        state = 'Quasi-locking — clicks into place, unlockable with shake (κ ≈ 5)';
      } else {
        state = 'Locking — rigid rod under tension, lateral stability (κ → 1)';
      }
      kappaState.textContent = state;
      // Dispatch event for chain animation
      window.dispatchEvent(new CustomEvent('kappa-change', { detail: { kappa: k } }));
    }
    kappaSlider.addEventListener('input', updateKappa);
    updateKappa(); // initial
  }

  // --- Mapping table row-by-row reveal ---
  const mappingTable = document.getElementById('mapping-table');
  if (mappingTable) {
    const rows = mappingTable.querySelectorAll('tbody tr');
    const tableObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          rows.forEach((row, i) => {
            setTimeout(() => row.classList.add('visible'), i * 200);
          });
          tableObserver.disconnect();
        }
      });
    }, { threshold: 0.3 });
    tableObserver.observe(mappingTable);
  }

  // --- Seeded RNG (deterministic for presentation reproducibility) ---
  let _seed = 123456789;
  window.BTG = {
    seededRandom: function () {
      // Mulberry32
      _seed |= 0;
      _seed = (_seed + 0x6D2B79F5) | 0;
      let t = Math.imul(_seed ^ (_seed >>> 15), 1 | _seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    resetSeed: function (s) { _seed = s || 123456789; },
    canvas: function (id) {
      const c = document.getElementById(id);
      if (!c) return null;
      const ctx = c.getContext('2d');
      // Handle device pixel ratio for crisp rendering
      const dpr = window.devicePixelRatio || 1;
      const rect = c.getBoundingClientRect();
      c.width = rect.width * dpr;
      c.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      return { canvas: c, ctx: ctx, w: rect.width, h: rect.height };
    },
    lerp: function (a, b, t) { return a + (b - a) * t; },
    easeInOut: function (t) { return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t; },
    colors: {
      bg: '#fafafa',
      text: '#1a1a1a',
      red: '#c0392b',
      blue: '#2980b9',
      green: '#27ae60',
      gray: '#bdc3c7',
      grayLight: '#ecf0f1'
    }
  };

})();
