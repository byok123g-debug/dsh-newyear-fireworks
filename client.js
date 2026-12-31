window.__ModuleLoader__.load({
  id: '@local/dsh-newyear-fireworks',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    // ---- palette: warm gold on black (the 比特新语 / 压缩即理解 look) ----
    const PALETTE = ['#ffc24a', '#ffd98a', '#ff9a2e', '#ffe9b0', '#ff7a45', '#ffb03a', '#f7f1d8'];
    const MAX_PARTICLES = 420;   // hard cap: keeps the frame budget sane
    const TARGET_PARTICLES = 340; // soft cap: burst() trims its particle count to fit
    const SHOW_MS = 28000;       // fireworks phase; the finale starts ~26s in
    const BURST_EVERY_MS = 420;  // min gap between volleys (was 120: way too dense)
    const FINALE_AT_MS = 26000;  // when the whale + years appear
    const FINALE_MS = 46000;     // total time from trigger until the overlay clears itself
    const MAX_DPR = 1.25;        // lower than 2: full-screen destination-out is pixel-bound

    // Official DeepSeek Harness fish logo path (viewBox 0 0 23.16 17.04); see whale-path.js.
    const WHALE_PATH = "M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z";

    function rand(a, b) { return a + Math.random() * (b - a); }
    function pick(list) { return list[(Math.random() * list.length) | 0]; }
    function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
    function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

    function FireworksOverlay() {
      const canvasRef = React.useRef(null);
      const stateRef = React.useRef(null);

      React.useEffect(function () {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const S = {
          w: 0, h: 0,
          particles: [], rockets: [],
          /* scheduling */ showEndAt: 0, nextLaunchAt: 0,
          firedFor: '', active: false, startedAt: 0, doneKey: '', endAt: 0,
          lastClick: 0, raf: 0, destroyed: false,
          /* finale */ fin: null, finStart: 0,
          /* frame pacing */ lastFrame: 0,
        };
        stateRef.current = S;

        function resize() {
          const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
          S.w = window.innerWidth || document.documentElement.clientWidth || 1280;
          S.h = window.innerHeight || document.documentElement.clientHeight || 720;
          canvas.width = Math.max(1, Math.floor(S.w * dpr));
          canvas.height = Math.max(1, Math.floor(S.h * dpr));
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        resize();

        // ---- the moment: the local clock crossing Jan 1 00:00:00 ----
        function dayKey(d) {
          return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
        }
        function isNewYearSecond(d) {
          return d.getMonth() === 0 && d.getDate() === 1 && d.getHours() === 0 && d.getMinutes() === 0 && d.getSeconds() === 0;
        }
        function isNewYearDay(d) {
          return d.getMonth() === 0 && d.getDate() === 1;
        }

        function startShow(now, t) {
          S.active = true; S.firedFor = dayKey(now); S.startedAt = t;
          S.showEndAt = t + SHOW_MS; S.nextLaunchAt = 0;
          S.endAt = t + FINALE_MS;
          S.finStart = t + FINALE_AT_MS;
          S.fin = null;
        }

        function burst(cx, cy, color) {
          // trim to fit: never grow the pool past TARGET_PARTICLES in one burst
          const room = TARGET_PARTICLES - S.particles.length;
          if (room <= 6) return;
          const want = 44 + ((Math.random() * 26) | 0);
          const count = Math.min(want, room);
          const base = rand(1.7, 3.1) * ((cy / S.h) * 1.2 + 1.0);
          const hue = color || pick(PALETTE);
          for (let i2 = 0; i2 < count; i2++) {
            const a = (i2 / count) * Math.PI * 2 + rand(-0.07, 0.07);
            const r = Math.random();
            const v = r < 0.55 ? base * rand(0.85, 1.25) : base * rand(0.35, 0.85);
            S.particles.push({
              x: cx, y: cy,
              vx: Math.cos(a) * v,
              vy: Math.sin(a) * v - rand(0.2, 0.9),
              life: 1, decay: rand(0.006, 0.013),
              size: r < 0.3 ? rand(2.2, 3.6) : rand(1.2, 2.4),
              color: r < 0.35 ? '#fff6d8' : (r < 0.62 ? hue : pick(PALETTE)),
            });
          }
          const sparks = 4 + ((Math.random() * 4) | 0);
          for (let i2 = 0; i2 < sparks && S.particles.length < MAX_PARTICLES; i2++) {
            const a = rand(0, Math.PI * 2);
            const v = rand(0.3, 1.2);
            S.particles.push({
              x: cx + Math.cos(a) * 6, y: cy + Math.sin(a) * 6,
              vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.4,
              life: 1, decay: rand(0.003, 0.006), size: rand(0.8, 1.4), color: '#fff3cc',
            });
          }
        }

        function launch() {
          if (S.rockets.length >= 6) return; // at most 6 in the air at once
          S.rockets.push({
            x: rand(S.w * 0.12, S.w * 0.88),
            y: S.h + 12,
            vx: rand(-0.5, 0.5),
            vy: rand(-10.5, -7.5),
            targetY: rand(S.h * 0.12, S.h * 0.55),
            color: pick(PALETTE),
            trail: [],
          });
        }

        // ---------- the finale: whale writes old year (struck) -> new year ----------
        function makeFinale(now) {
          const y = now.getFullYear();
          const base = Math.min(S.w * 0.052, S.h * 0.085, 96);
          return {
            oldYear: String(y - 1), newYear: String(y), base,
            lines: [], lineDrawnAt: 0, whaleAt: 0, started: false,
          };
        }

        function measure(text) {
          try { const m = ctx.measureText(text); return (m && m.width) || String(text).length * 0.6 * (S.fin ? S.fin.base : 40); } catch (e) { return String(text).length * 0.6 * (S.fin ? S.fin.base : 40); }
        }

        function FONT(px) { return '700 ' + px + 'px "Segoe UI", "Microsoft YaHei", system-ui, sans-serif'; }

        function finGeometry() {
          const F = S.fin;
          const base = F.base;
          const y = S.h * 0.66;
          ctx.font = FONT(base);
          let w1 = measure(F.oldYear);
          let w2 = measure(F.newYear);
          let arrowGap = base * 1.15;
          let total = w1 + arrowGap + w2;
          if (total > S.w * 0.82) { const k = (S.w * 0.82) / total; F.base = base * k; total *= k; w1 *= k; w2 *= k; arrowGap *= k; }
          ctx.font = FONT(F.base);
          w1 = measure(F.oldYear);
          w2 = measure(F.newYear);
          const x0 = (S.w - (w1 + arrowGap + w2)) / 2;
          return { x0, y, w1, w2, arrowGap, base: F.base, total: w1 + arrowGap + w2 };
        }

        function finTick(t) {
          if (!S.fin && t >= S.finStart && S.finStart > 0) {
            S.fin = makeFinale(new Date());
            S.fin.kOld = 0; S.fin.kStrike = 0; S.fin.kNew = 0;
            S.fin.kWhale = 0;
            S.fin.struck = false;
            S.fin.fade = 1;
            S.fin.t0 = t;
          }
          const F = S.fin;
          if (!F) return;
          const e = t - F.t0;
          // timeline (ms relative to finale start)
          const T_OLD = 0, D_OLD = 900;        // old year fades in
          const T_STRIKE = 1300, D_STRIKE = 520; // line through old year
          const T_NEW = 2100, D_NEW = 900;      // new year written
          const T_WHALE = 3200, D_WHALE = 1200; // whale glides to the left of the years
          const T_HOLD = 18000;                // hold until fade begins
          F.kOld = easeOutCubic(clamp01((e - T_OLD) / D_OLD));
          F.kStrike = easeInOutCubic(clamp01((e - T_STRIKE) / D_STRIKE));
          F.kNew = easeOutCubic(clamp01((e - T_NEW) / D_NEW));
          F.kWhale = easeOutCubic(clamp01((e - T_WHALE) / D_WHALE));
          F.fade = 1 - easeInOutCubic(clamp01((e - (T_HOLD - 2000)) / 2200));
          // a tiny burst when the strike lands
          if (F.kStrike >= 1 && !F.struck) {
            F.struck = true;
            const g = finGeometry();
            burst(g.x0 + g.w1 * 0.5, g.y - g.base * 0.3, '#ffd98a');
          }
        }

        function drawFinale(t) {
          const F = S.fin;
          if (!F) return;
          const g = finGeometry();
          const a = F.fade;
          if (a <= 0.001) return;
          ctx.save();
          ctx.textBaseline = 'middle';
          ctx.textAlign = 'left';
          ctx.font = FONT(g.base);

          // soft dark vignette behind the text so it reads on any wallpaper
          const vg = ctx.createRadialGradient(S.w / 2, g.y, g.base * 0.5, S.w / 2, g.y, Math.max(S.w, S.h) * 0.62);
          vg.addColorStop(0, 'rgba(4,4,6,' + (0.55 * a).toFixed(3) + ')');
          vg.addColorStop(1, 'rgba(4,4,6,0)');
          ctx.fillStyle = vg;
          ctx.fillRect(0, 0, S.w, S.h);

          // --- old year: fades in, warm off-white, then gets struck through ---
          ctx.globalAlpha = a * F.kOld * (1 - 0.35 * F.kStrike);
          ctx.fillStyle = '#f7eddb';
          ctx.shadowColor = 'rgba(255,190,90,0.55)';
          ctx.shadowBlur = 18;
          ctx.fillText(F.oldYear, g.x0, g.y);
          ctx.shadowBlur = 0;
          if (F.kStrike > 0) {
            const lw = Math.max(3, g.base * 0.055);
            const sx = g.x0 - g.base * 0.12;
            const ex = g.x0 + g.w1 + g.base * 0.12;
            const cy = g.y + g.base * 0.02;
            const cur = sx + (ex - sx) * F.kStrike;
            ctx.globalAlpha = a * 0.95;
            ctx.strokeStyle = '#ffe2a6';
            ctx.lineWidth = lw;
            ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(sx, cy); ctx.lineTo(cur, cy); ctx.stroke();
          }

          // --- arrow between the years ---
          const ax = g.x0 + g.w1 + g.arrowGap * 0.18;
          const bx = g.x0 + g.w1 + g.arrowGap * 0.82;
          const ky = clamp01((F.kNew - 0.15) / 0.6);
          if (ky > 0) {
            const lw = Math.max(3, g.base * 0.06);
            ctx.globalAlpha = a * ky;
            ctx.strokeStyle = '#ffc24a';
            ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
            const midY = g.y;
            const len = bx - ax;
            ctx.beginPath();
            ctx.moveTo(ax, midY);
            ctx.lineTo(ax + len * ky, midY);
            ctx.stroke();
            if (ky > 0.9) {
              ctx.beginPath();
              ctx.moveTo(bx - g.base * 0.16, midY - g.base * 0.16);
              ctx.lineTo(bx, midY);
              ctx.lineTo(bx - g.base * 0.16, midY + g.base * 0.16);
              ctx.stroke();
            }
          }

          // --- new year: written left -> right, warm gold with glow ---
          if (F.kNew > 0) {
            const nx = g.x0 + g.w1 + g.arrowGap;
            const wNew = g.w2 * F.kNew;
            ctx.save();
            ctx.beginPath();
            ctx.rect(nx - g.base * 0.15, g.y - g.base * 0.8, wNew + g.base * 0.3, g.base * 1.6);
            ctx.clip();
            ctx.globalAlpha = a;
            ctx.shadowColor = 'rgba(255,183,51,0.85)';
            ctx.shadowBlur = 26;
            ctx.fillStyle = '#ffd98a';
            ctx.fillText(F.newYear, nx, g.y);
            ctx.shadowBlur = 0;
            ctx.globalAlpha = a * 0.9;
            ctx.fillStyle = '#ffe9b0';
            ctx.fillText(F.newYear, nx, g.y);
            ctx.restore();
            // a bright glow dot at the pencil tip while writing
            if (F.kNew < 1) {
              const tipX = nx + wNew;
              ctx.globalAlpha = a * 0.9;
              ctx.fillStyle = '#fff6d8';
              ctx.beginPath(); ctx.arc(tipX, g.y, Math.max(2, g.base * 0.05), 0, Math.PI * 2); ctx.fill();
            }
          }

          // --- the whale: glides in from the left, sits left of the old year ---
          if (F.kWhale > 0 && WHALE_PATH) {
            const wh = Math.min(g.base * 1.25, S.h * 0.16);
            const ww = wh * (23.16 / 17.04);
            const targetX = Math.max(S.w * 0.03, g.x0 - ww - g.base * 0.55);
            const startX = -ww - 40;
            const wx = startX + (targetX - startX) * F.kWhale;
            const wy = g.y - wh * 0.55;
            ctx.save();
            ctx.globalAlpha = a;
            ctx.fillStyle = '#ffd27a';
            ctx.shadowColor = 'rgba(255,183,51,0.9)';
            ctx.shadowBlur = 30;
            ctx.translate(wx, wy);
            ctx.scale(ww / 23.16, wh / 17.04);
            const P2D = (typeof Path2D !== 'undefined') ? Path2D : function (d) { this.d = d; };
            ctx.fill(new P2D(WHALE_PATH));
            ctx.restore();
            // gentle glow pulse under the whale once it arrives
            if (F.kWhale > 0.98) {
              const pulse = 0.75 + 0.25 * Math.sin((t - F.t0) * 0.004);
              ctx.save();
              ctx.globalAlpha = a * 0.25 * pulse;
              ctx.fillStyle = '#ffc24a';
              ctx.beginPath();
              ctx.ellipse(targetX + ww / 2, wy + wh * 0.95, ww * 0.42 * pulse, wh * 0.06, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }
          ctx.restore();
        }

        function tick() {
          if (S.destroyed) return;
          S.raf = requestAnimationFrame(tick);
          const t = performance.now();
          const now = new Date();
          const key = dayKey(now);
          // When nothing is on screen, only wake up ~10x a second (and never draw):
          // this is the big idle win - no full-screen canvas clear at 60fps all day.
          const busy = S.active || S.finStart > 0;
          if (!busy) {
            if (t - S.lastFrame < 100) return;
            S.lastFrame = t;
            let preview = false;
            try { preview = window.localStorage && window.localStorage.getItem('newyear-fireworks:preview') === '1'; } catch (e) {}
            if (preview && S.firedFor !== key + ':preview') {
              startShow(now, t);
              S.firedFor = key + ':preview';
            } else if (!S.active && isNewYearSecond(now) && S.firedFor !== key) {
              startShow(now, t);
            } else if (S.doneKey !== key && isNewYearDay(now) && S.firedFor !== key) {
              startShow(now, t);
            }
            if (!S.active && S.finStart <= 0) return; // still idle: nothing to draw
          }
          // cap the live canvas to ~30fps: the show is a slow bloom, not a shooter
          if (t - S.lastFrame < 32) return;
          S.lastFrame = t;

          // steady volley while the fireworks run; lighter opening volley in the first 10s
          if (S.active && t < S.showEndAt) {
            if (t >= S.nextLaunchAt) {
              const opening = t - S.startedAt < 10000;
              launch();
              if (opening && Math.random() < 0.5) launch();
              S.nextLaunchAt = t + (opening ? BURST_EVERY_MS : BURST_EVERY_MS + rand(120, 260));
            }
          } else if (S.active && t >= S.showEndAt) {
            S.active = false; S.doneKey = key;
          }
          // the whole thing ends (fireworks + finale)
          if (S.endAt > 0 && t >= S.endAt) {
            S.endAt = 0; S.fin = null; S.finStart = 0; S.firedFor = ''; S.doneKey = key;
            // wipe the canvas once so nothing lingers
            ctx.globalCompositeOperation = 'source-over';
            ctx.clearRect(0, 0, S.w, S.h);
            return;
          }
          if (S.finStart > 0 && t >= S.finStart) finTick(t);

          draw();
        }

        function draw() {
          const w = S.w, h = S.h;
          // fade the previous frame so trails linger (destination-out on the full canvas)
          ctx.globalCompositeOperation = 'destination-out';
          ctx.fillStyle = 'rgba(0,0,0,0.24)';
          ctx.fillRect(0, 0, w, h);
          ctx.globalCompositeOperation = 'lighter';

          for (let i = S.rockets.length - 1; i >= 0; i--) {
            const r = S.rockets[i];
            r.trail.push({ x: r.x, y: r.y });
            if (r.trail.length > 10) r.trail.shift();
            r.x += r.vx; r.y += r.vy; r.vy += 0.14;
            if (r.trail.length > 1) {
              ctx.beginPath();
              ctx.strokeStyle = 'rgba(255, 200, 100, 0.55)';
              ctx.lineWidth = 1.6;
              ctx.moveTo(r.trail[0].x, r.trail[0].y);
              for (let k = 1; k < r.trail.length; k++) ctx.lineTo(r.trail[k].x, r.trail[k].y);
              ctx.stroke();
            }
            ctx.beginPath();
            ctx.fillStyle = '#fff3cc';
            ctx.arc(r.x, r.y, 1.8, 0, Math.PI * 2);
            ctx.fill();
            if (r.vy >= -0.8 || r.y <= r.targetY) { burst(r.x, r.y, r.color); S.rockets.splice(i, 1); }
          }

          // particles: no per-particle shadowBlur (it was the #1 cost: 1600 blurred draw calls/frame).
          // A cheap 2-pass fill (halo + core) reads just as glowy for a fraction of the cost.
          for (let i = S.particles.length - 1; i >= 0; i--) {
            const p = S.particles[i];
            p.x += p.vx; p.y += p.vy;
            p.vy += 0.035; p.vx *= 0.988; p.vy *= 0.988;
            p.life -= p.decay;
            if (p.life <= 0) { S.particles.splice(i, 1); continue; }
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.life * p.life * 0.28;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 2.4, 0, Math.PI * 2); ctx.fill();
            ctx.globalAlpha = p.life * p.life;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = 'source-over';
          drawFinale();
        }

        // ---- click anywhere: one firework right where you clicked (not during the show) ----
        function onClick(e) {
          if (S.active) return;
          const t = performance.now();
          if (t - S.lastClick < 200) return;
          S.lastClick = t;
          const x = e.clientX, y = e.clientY;
          S.rockets.push({ x: x, y: Math.min(S.h + 20, y + 150), vx: 0, vy: -9, targetY: Math.max(50, y - 50), color: pick(PALETTE), trail: [] });
        }
        window.addEventListener('resize', resize);
        window.addEventListener('pointerdown', onClick, true);

        S.raf = requestAnimationFrame(tick);
        // test hooks: force the trigger path / inspect counters
        S._testMidnight = function () { S.firedFor = ''; S.active = false; };
        S._counts = function () { return { particles: S.particles.length, rockets: S.rockets.length, active: S.active, fin: !!S.fin }; };

        return function cleanup() {
          S.destroyed = true;
          if (S.raf) cancelAnimationFrame(S.raf);
          window.removeEventListener('resize', resize);
          window.removeEventListener('pointerdown', onClick, true);
        };
      }, []);

      return h('canvas', {
        ref: canvasRef,
        'aria-hidden': 'true',
        style: {
          position: 'fixed', inset: 0, width: '100vw', height: '100vh',
          pointerEvents: 'none', zIndex: 2000, display: 'block',
        },
      });
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('shell.overlay', function () {
          return ctx.slots.register({ name: 'shell.overlay', id: 'newyear-fireworks', order: 90 }, FireworksOverlay);
        });
      },
    };
  },
});
