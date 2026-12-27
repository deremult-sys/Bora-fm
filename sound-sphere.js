/* ==========================================================================
   BORA FM — Раздел «Звук» (sound-sphere.js)
   Интерактивный нейро-артефакт на чёрном фоне (Этап 1: 4 стихии)
   ========================================================================== */
(() => {
  'use strict';

  const SLASH = String.fromCharCode(47);
  const AUDIO_BASE = 'https:' + SLASH + SLASH + 'deremult-sys.github.io' + SLASH + 'Bora-audio' + SLASH;

  const ZONES = [
    { id: 1, key: 'wind',    file: 'wind.m4a',    color: '#00F5FF', rgb: '0, 245, 255',  nx: 0,     ny: -0.56, active: false, energy: 0, targetVol: 0.85 },
    { id: 2, key: 'crackle', file: 'crackle.m4a', color: '#FF9E2C', rgb: '255, 158, 44', nx: 0.56,  ny: 0,     active: false, energy: 0, targetVol: 0.85 },
    { id: 3, key: 'hum',     file: 'hum.m4a',     color: '#BC13FE', rgb: '188, 19, 254', nx: 0,     ny: 0.56,  active: false, energy: 0, targetVol: 0.90 },
    { id: 4, key: 'boil',    file: 'boil.m4a',    color: '#39FF14', rgb: '57, 255, 20',  nx: -0.56, ny: 0,     active: false, energy: 0, targetVol: 0.85 }
  ];

  let initialized = false;
  let rafId = null;

  function initAudio() {
    if (initialized) return;
    initialized = true;
    ZONES.forEach(z => {
      const audio = new Audio();
      audio.src = AUDIO_BASE + z.file;
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0;
      z.audio = audio;
      z.fadeTimer = null;
    });
  }

  function fadeZoneAudio(zone, turnOn) {
    clearInterval(zone.fadeTimer);
    const audio = zone.audio;
    if (!audio) return;

    if (turnOn) {
      if (audio.paused) audio.play().catch(() => {});
      zone.fadeTimer = setInterval(() => {
        const next = Math.min(zone.targetVol, audio.volume + 0.06);
        audio.volume = Number(next.toFixed(3));
        if (audio.volume >= zone.targetVol) clearInterval(zone.fadeTimer);
      }, 30);
    } else {
      zone.fadeTimer = setInterval(() => {
        const next = Math.max(0, audio.volume - 0.06);
        audio.volume = Number(next.toFixed(3));
        if (audio.volume <= 0.005) {
          audio.volume = 0;
          audio.pause();
          clearInterval(zone.fadeTimer);
        }
      }, 30);
    }
  }

  function stopAll() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    ZONES.forEach(z => {
      z.active = false;
      z.energy = 0;
      clearInterval(z.fadeTimer);
      if (z.audio) {
        z.audio.pause();
        z.audio.volume = 0;
      }
    });
  }

  function mount(container) {
    stopAll();
    initAudio();

    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:absolute;inset:0;background:#000000;z-index:5;display:flex;align-items:center;justify-content:center;overflow:hidden;';

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'width:100%;height:100%;display:block;touch-action:none;cursor:pointer;';
    wrap.appendChild(canvas);
    container.appendChild(wrap);

    const ctx = canvas.getContext('2d');
    let w = 320;
    let h = 420;
    let cx = 160;
    let cy = 210;
    let sphereR = 110;

    function resize() {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(240, rect.width || 320);
      h = Math.max(260, rect.height || 420);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w * 0.5;
      cy = h * 0.5;
      sphereR = Math.min(w, h) * 0.36;
    }

    resize();
    const ro = new ResizeObserver(() => {
      if (document.body.contains(canvas)) resize();
    });
    ro.observe(wrap);

    const NODE_COUNT = 78;
    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const bx = Math.sin(phi) * Math.cos(theta);
      const by = Math.sin(phi) * Math.sin(theta);
      const bz = Math.cos(phi);

      let closestZone = ZONES[0];
      let bestDist = 999;
      ZONES.forEach(z => {
        const d = Math.hypot(bx - z.nx, by - z.ny);
        if (d < bestDist) {
          bestDist = d;
          closestZone = z;
        }
      });

      return {
        bx, by, bz,
        zone: closestZone,
        phase: Math.random() * Math.PI * 2,
        size: 2.1 + (i % 3) * 0.75
      };
    });

    const waves = [];
    let hoverZone = null;

    function getZoneAt(px, py) {
      let found = null;
      let minD = sphereR * 0.44;
      ZONES.forEach(z => {
        const zx = cx + z.nx * sphereR;
        const zy = cy + z.ny * sphereR;
        const d = Math.hypot(px - zx, py - zy);
        if (d < minD) {
          minD = d;
          found = z;
        }
      });
      return found;
    }

    canvas.addEventListener('pointerdown', (e) => {
      const rect = canvas.getBoundingClientRect();
      const zone = getZoneAt(e.clientX - rect.left, e.clientY - rect.top);
      if (zone) {
        zone.active = !zone.active;
        fadeZoneAudio(zone, zone.active);
        waves.push({
          nx: zone.nx,
          ny: zone.ny,
          color: zone.rgb,
          life: 1,
          expanding: zone.active
        });
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      hoverZone = getZoneAt(e.clientX - rect.left, e.clientY - rect.top);
    });

    function render(now) {
      if (!document.body.contains(canvas)) {
        ro.disconnect();
        stopAll();
        return;
      }

      const t = now * 0.001;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);

      let activeCount = 0;
      ZONES.forEach(z => {
        const target = z.active ? 1 : 0;
        z.energy += (target - z.energy) * 0.08;
        if (z.active) activeCount += 1;
      });

      if (activeCount > 0) {
        const resAlpha = (activeCount / 4) * (0.14 + 0.04 * Math.sin(t * 3.5));
        const coreGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, sphereR * 1.15);
        coreGrad.addColorStop(0, `rgba(255, 255, 255, ${(resAlpha * 1.3).toFixed(3)})`);
        coreGrad.addColorStop(0.5, `rgba(0, 245, 255, ${resAlpha.toFixed(3)})`);
        coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = coreGrad;
        ctx.fillRect(0, 0, w, h);
      }

      ZONES.forEach(z => {
        const zx = cx + z.nx * sphereR;
        const zy = cy + z.ny * sphereR;
        const isHover = hoverZone === z;
        const pulse = 0.5 + 0.5 * Math.sin(t * (z.active ? 5.5 : 2.2) + z.id);

        const glowR = sphereR * (0.34 + z.energy * 0.22 + pulse * 0.04);
        const alpha = z.active
          ? (0.32 + pulse * 0.16)
          : (isHover ? 0.16 : 0.07 + pulse * 0.03);

        const g = ctx.createRadialGradient(zx, zy, 2, zx, zy, glowR);
        g.addColorStop(0, `rgba(${z.rgb}, ${alpha.toFixed(3)})`);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        ctx.save();
        ctx.strokeStyle = `rgba(${z.rgb}, ${(z.active ? 0.85 : (isHover ? 0.45 : 0.22)).toFixed(2)})`;
        ctx.lineWidth = z.active ? 2 : 1.1;
        if (z.active) {
          ctx.shadowColor = z.color;
          ctx.shadowBlur = 14;
        }
        ctx.beginPath();
        ctx.arc(zx, zy, sphereR * (0.14 + z.energy * 0.04 + pulse * 0.01), 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = z.active ? '#FFFFFF' : `rgba(${z.rgb}, 0.45)`;
        ctx.beginPath();
        ctx.arc(zx, zy, z.active ? 3.5 + pulse * 1.5 : 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      for (let i = waves.length - 1; i >= 0; i--) {
        const wv = waves[i];
        wv.life -= 0.03;
        if (wv.life <= 0) {
          waves.splice(i, 1);
          continue;
        }
        const wx = cx + wv.nx * sphereR;
        const wy = cy + wv.ny * sphereR;
        const rad = wv.expanding
          ? sphereR * (0.15 + (1 - wv.life) * 0.65)
          : sphereR * (0.15 + wv.life * 0.35);
        ctx.save();
        ctx.strokeStyle = `rgba(${wv.color}, ${(wv.life * 0.75).toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(wx, wy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      const rotY = Math.sin(t * 0.35) * 0.45 + t * 0.18;
      const rotX = Math.cos(t * 0.28) * 0.28;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = nodes.map(n => {
        const zEnergy = n.zone.energy;
        const vib = zEnergy * Math.sin(t * (7 + n.zone.id * 1.5) + n.phase) * 0.065;
        const breath = 1 + Math.sin(t * 1.8 + n.phase) * 0.025 + vib;

        const px = n.bx * breath;
        const py = n.by * breath;
        const pz = n.bz * breath;

        const x1 = px * cosY - pz * sinY;
        const z1 = pz * cosY + px * sinY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = z1 * cosX + py * sinX;

        const fov = 3.4;
        const scale = fov / (fov + z2);

        return {
          sx: cx + x1 * sphereR * scale,
          sy: cy + y2 * sphereR * scale,
          z: z2,
          scale,
          zone: n.zone,
          size: n.size * scale * (1 + zEnergy * 0.45),
          phase: n.phase
        };
      });

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const maxDist = sphereR * 0.56;

      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const d2 = dx * dx + dy * dy;

          if (d2 < maxDist * maxDist) {
            const distRatio = 1 - Math.sqrt(d2) / maxDist;
            const energyBoost = Math.max(a.zone.energy, b.zone.energy);
            const lineAlpha = distRatio * (0.16 + energyBoost * 0.52);

            ctx.strokeStyle = energyBoost > 0.15
              ? `rgba(${a.zone.energy >= b.zone.energy ? a.zone.rgb : b.zone.rgb}, ${lineAlpha.toFixed(3)})`
              : `rgba(140, 180, 220, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.8 + energyBoost * 0.9;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      projected.sort((a, b) => b.z - a.z);
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const e = p.zone.energy;
        const flicker = 0.78 + 0.22 * Math.sin(t * 4.5 + p.phase);
        const nodeAlpha = Math.min(1, (0.32 + e * 0.68) * flicker);

        ctx.fillStyle = `rgba(${p.zone.rgb}, ${nodeAlpha.toFixed(3)})`;
        ctx.shadowColor = p.zone.color;
        ctx.shadowBlur = e > 0.1 ? 14 : 5;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(1.4, p.size), 0, Math.PI * 2);
        ctx.fill();

        if (e > 0.4 && p.z < 0.2) {
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, Math.max(0.8, p.size * 0.42), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
      rafId = requestAnimationFrame(render);
    }

    rafId = requestAnimationFrame(render);
  }

  window.BoraSoundSphere = { mount, stop: stopAll };
})();
