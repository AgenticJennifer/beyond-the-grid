/* ============================================================
   ACT I — Manifold Collision Animation
   A V-shaped manifold folds into a latent collision.
   The collision point pulses red.
   ============================================================ */

(function () {
  'use strict';

  const C = window.BTG.colors;

  // Manifold: two arms forming a V, feeding into an encoder box,
  // then a latent space where they collapse, then a decoder output.

  let state = {
    t: 0,
    playing: false,
    collided: false
  };

  function draw(ctx, w, h, canvasEl) {
    ctx.clearRect(0, 0, w, h);

    const pad = 40;
    const midY = h / 2;

    // Layout: [manifold V] -> [encoder] -> [latent] -> [decoder] -> [output]
    const manifoldX = pad;
    const encoderX = w * 0.32;
    const latentX = w * 0.5;
    const decoderX = w * 0.68;
    const outputX = w - pad;

    // --- Manifold V (left) ---
    // Two arms meeting at a point, then diverging again (V shape)
    const vApexY = midY - 60;
    const vApexX = manifoldX + 30;
    const armLen = 70;

    ctx.strokeStyle = C.text;
    ctx.lineWidth = 2;
    ctx.beginPath();
    // Upper arm
    ctx.moveTo(manifoldX, midY - 100);
    ctx.lineTo(vApexX, vApexY);
    // Lower arm
    ctx.moveTo(manifoldX, midY + 100);
    ctx.lineTo(vApexX, vApexY);
    ctx.stroke();

    // Points on manifold (sampled)
    const manifoldPts = [];
    for (let i = 0; i <= 10; i++) {
      const tt = i / 10;
      // Parametrize the V: upper arm then lower arm
      if (tt < 0.5) {
        const s = tt / 0.5;
        manifoldPts.push({
          x: manifoldX + s * 30,
          y: (midY - 100) + s * (vApexY - (midY - 100))
        });
      } else {
        const s = (tt - 0.5) / 0.5;
        manifoldPts.push({
          x: vApexX + s * 0,
          y: vApexY + s * ((midY + 100) - vApexY)
        });
      }
    }

    // --- Encoder box ---
    drawBox(ctx, encoderX - 25, midY - 30, 50, 60, C.text);

    // --- Latent space (center) ---
    // The collision: two points map to the same latent location
    const latentY = midY;
    const collideX = latentX;

    // Animate the fold
    const foldT = state.t < 1 ? state.t : 1;
    const foldEased = window.BTG.easeInOut(foldT);

    // Encoder output -> latent (two streams converging)
    const encOutY1 = midY - 15;
    const encOutY2 = midY + 15;

    // Stream 1 (upper arm data)
    ctx.strokeStyle = C.blue;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(encoderX + 25, encOutY1);
    // Midpoint that converges as foldT increases
    const mid1X = window.BTG.lerp(encoderX + 25, collideX, foldEased);
    const mid1Y = window.BTG.lerp(encOutY1, latentY, foldEased);
    ctx.lineTo(mid1X, mid1Y);
    ctx.stroke();

    // Stream 2 (lower arm data)
    ctx.strokeStyle = C.red;
    ctx.beginPath();
    ctx.moveTo(encoderX + 25, encOutY2);
    const mid2X = window.BTG.lerp(encoderX + 25, collideX, foldEased);
    const mid2Y = window.BTG.lerp(encOutY2, latentY, foldEased);
    ctx.lineTo(mid2X, mid2Y);
    ctx.stroke();

    // Latent collision point
    if (foldT > 0.5) {
      const pulse = Math.sin(state.t * 8) * 0.5 + 0.5;
      ctx.fillStyle = `rgba(192, 57, 43, ${0.4 + pulse * 0.6})`;
      ctx.beginPath();
      ctx.arc(collideX, latentY, 8 + pulse * 4, 0, Math.PI * 2);
      ctx.fill();

      if (foldT >= 1) {
        state.collided = true;
      }
    }

    // --- Decoder box ---
    drawBox(ctx, decoderX - 25, midY - 30, 50, 60, C.text);

    // --- Decoder output (garbled reconstruction) ---
    // When collided, output is a pathological high-curvature mess
    if (state.collided) {
      ctx.strokeStyle = C.red;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(decoderX + 25, midY);
      // Garbled wiggle
      for (let i = 0; i <= 20; i++) {
        const x = decoderX + 25 + (i / 20) * (outputX - decoderX - 25);
        const y = midY + Math.sin(i * 1.5 + state.t * 3) * (10 + i * 2);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    } else {
      // Clean manifold reconstruction (before collision)
      ctx.strokeStyle = C.blue;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(decoderX + 25, midY - 100);
      ctx.lineTo(decoderX + 25 + 20, vApexY);
      ctx.moveTo(decoderX + 25, midY + 100);
      ctx.lineTo(decoderX + 25 + 20, vApexY);
      ctx.stroke();
    }

    // Labels
    ctx.fillStyle = C.textLight || '#999';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('manifold M', manifoldX + 15, midY + 130);
    ctx.fillText('encoder E', encoderX, midY + 50);
    ctx.fillText('latent z', latentX, midY - 40);
    ctx.fillText('decoder D', decoderX, midY + 50);
    ctx.fillText('reconstruction', outputX - 40, midY + 130);

    if (state.collided) {
      ctx.fillStyle = C.red;
      ctx.fillText('COLLISION', collideX, midY + 40);
    }
  }

  function drawBox(ctx, x, y, w, h, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, w, h);
  }

  function animate(canvasEl) {
    const ref = window.BTG.canvas(canvasEl.id);
    if (!ref) return;
    const { ctx, w, h } = ref;

    state.playing = true;
    function loop() {
      if (!state.playing) return;
      state.t += 0.008;
      if (state.t > 3) {
        // Hold at collided state, gentle pulse
        state.t = 3;
      }
      draw(ctx, w, h, canvasEl);
      requestAnimationFrame(loop);
    }
    loop();
  }

  // Listen for act-enter
  window.addEventListener('act-enter', function (e) {
    if (e.detail.act === '1') {
      const c = document.getElementById('manifold-canvas');
      if (c) animate(c);
    }
  });

})();
