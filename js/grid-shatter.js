/* ============================================================
   ACT I — GRID → MANIFOLD MORPH
   The word "GRID" fractures and dissolves into the V-manifold.
   Thesis from frame one: rigid grids break, architected manifolds don't.
   ============================================================ */

(function () {
  'use strict';

  const C = window.BTG.colors;

  let state = {
    phase: 'idle',   // idle | holding | fracturing | scattering | faded
    t: 0,
    animating: false
  };

  // --- CSS injection for grid-shatter animations ---
  function injectStyles() {
    const styleId = 'grid-shatter-styles';
    if (document.getElementById(styleId)) return;

    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      /* Grid word base: large, bold, geometric */
      .grid-word {
        font-family: 'Inter', 'Helvetica Neue', sans-serif;
        font-weight: 700;
        font-size: clamp(4rem, 15vw, 10rem);
        letter-spacing: 0.12em;
        color: var(--text, #1a1a1a);
        display: inline-block;
        position: relative;
        transition: color 0.3s ease;
        user-select: none;
      }

      /* Fracture line — appears across the word */
      .grid-word::after {
        content: '';
        position: absolute;
        top: 50%;
        left: -5%;
        width: 0;
        height: 2px;
        background: var(--red, #c0392b);
        transform: translateY(-50%) rotate(-15deg);
        transition: width 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        opacity: 0;
      }

      .grid-word.fracturing::after {
        width: 110%;
        opacity: 1;
      }

      /* Individual character scattering */
      .grid-word .char {
        display: inline-block;
        transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1),
                    opacity 0.6s ease;
      }

      .grid-word.scattering .char {
        opacity: 0;
      }

      .grid-word.scattering .char:nth-child(1) { transform: translate(-120px, 80px) rotate(-25deg); }
      .grid-word.scattering .char:nth-child(2) { transform: translate(140px, -60px) rotate(30deg); }
      .grid-word.scattering .char:nth-child(3) { transform: translate(-80px, -100px) rotate(-15deg); }
      .grid-word.scattering .char:nth-child(4) { transform: translate(160px, 90px) rotate(20deg); }

      /* Grid shatter container fade-out */
      .grid-shatter.fading {
        transition: opacity 0.8s ease, transform 0.8s ease;
        opacity: 0;
        transform: scale(0.95);
      }
    `;
    document.head.appendChild(style);
  }

  // --- Wrap each character in a span for independent animation ---
  function wrapChars(wordEl) {
    const text = wordEl.textContent;
    wordEl.textContent = '';
    for (let i = 0; i < text.length; i++) {
      const span = document.createElement('span');
      span.className = 'char';
      span.textContent = text[i];
      span.style.transitionDelay = (i * 0.08) + 's';
      wordEl.appendChild(span);
    }
  }

  // --- The sequence ---
  function runSequence(gridShatter, wordEl) {
    if (state.animating) return;
    state.animating = true;
    state.phase = 'holding';
    state.t = 0;

    // Phase 1: Hold intact (1.5s)
    // Fracture line appears at t=1.5s
    wordEl.classList.add('fracturing');
    state.phase = 'fracturing';

    // Phase 2: Characters scatter (at 2.8s)
    setTimeout(() => {
      wordEl.classList.remove('fracturing');
      wordEl.classList.add('scattering');
      state.phase = 'scattering';

      // Flash the fracture point red briefly
      wordEl.style.color = C.red;
      setTimeout(() => {
        wordEl.style.color = C.text;
      }, 300);
    }, 2800);

    // Phase 3: Fade out entire container (at 3.8s)
    setTimeout(() => {
      gridShatter.classList.add('fading');
      state.phase = 'faded';

      // After fade completes, hide
      setTimeout(() => {
        gridShatter.style.display = 'none';
      }, 900);
    }, 3800);
  }

  // --- Reset state (for re-entering the act) ---
  function reset(gridShatter, wordEl) {
    state.phase = 'idle';
    state.animating = false;
    state.t = 0;
    gridShatter.style.display = '';
    gridShatter.classList.remove('fading');
    wordEl.classList.remove('fracturing', 'scattering');
    wordEl.style.color = '';
    // Restore original text if wrapped
    if (wordEl.querySelector('.char')) {
      const text = Array.from(wordEl.querySelectorAll('.char')).map(s => s.textContent).join('');
      wordEl.textContent = text;
    }
  }

  // --- Event listener ---
  window.addEventListener('act-enter', function (e) {
    if (e.detail.act === '1') {
      const gridShatter = document.getElementById('grid-shatter');
      const wordEl = gridShatter ? gridShatter.querySelector('.grid-word') : null;
      if (!gridShatter || !wordEl) return;

      // Inject CSS once
      injectStyles();

      // Initialize char wrapping (first time only)
      if (!wordEl.dataset.wrapped) {
        wrapChars(wordEl);
        wordEl.dataset.wrapped = 'true';
      }

      runSequence(gridShatter, wordEl);
    }
  });

})();
