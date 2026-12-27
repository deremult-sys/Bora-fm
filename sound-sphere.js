/* ==========================================================================
   BORA FM — Раздел «Звук» (sound-sphere.js)
   Уровень 1: Сингулярность (4 стихии + Шифр) -> Уровень 2: Прилёт Солнца
   ========================================================================== */
(() => {
  'use strict';

  const SLASH = String.fromCharCode(47);
  const AUDIO_BASE = 'https:' + SLASH + SLASH + 'deremult-sys.github.io' + SLASH + 'Bora-audio' + SLASH;
  const STORAGE_KEY = 'bora_sound_unlocked_lvl';

  // Шифр: Лево (4) -> Право (2) -> Низ (3) -> Верх (1)
  const CIPHER_SEQ = [4, 2, 3, 1];

  const LEVEL1_ZONES = [
    { id: 1, key: 'wind',    file: 'wind.m4a',    color: '#00F5FF', rgb: '0, 245, 255',  nx: 0,     ny: -0.56, active: false, energy: 0, targetVol: 0.85 },
    { id: 2, key: 'crackle', file: 'crackle.m4a', color: '#FF9E2C', rgb: '255, 158, 44', nx: 0.56,  ny: 0,     active: false, energy: 0, targetVol: 0.85 },
    { id: 3, key: 'hum',     file: 'hum.m4a',     color: '#BC13FE', rgb: '188, 19, 254', nx: 0,     ny: 0.56,  active: false, energy: 0, targetVol: 0.90 },
    { id: 4, key: 'boil',    file: 'boil.m4a',    color: '#39FF14', rgb: '57, 255, 20',  nx: -0.56, ny: 0,     active: false, energy: 0, targetVol: 0.85 }
  ];

  const LEVEL2_ZONES = [
    { id: 101, key: 'sun1', file: 'sun.m4a',  color: '#FFD700', rgb: '255, 215, 0',  ox: -0.26, oy: -0.22, active: false, energy: 0, targetVol: 0.88 },
    { id: 102, key: 'sun2', file: 'sun2.m4a', color: '#FF5500', rgb: '255, 85, 0',   ox: 0.28,  oy: 0.24,  active: false, energy: 0, targetVol: 0.88 }
  ];

  const ALL_ZONES = [...LEVEL1_ZONES, ...LEVEL2_ZONES];

  let initialized = false;
  let rafId = null;

  function getUnlockedLevel() {
    try {
      return Math.max(1, Number(localStorage.getItem(STORAGE_KEY)) || 1);
    } catch (_) {
      return 1;
    }
  }

  function setUnlockedLevel(lvl) {
    try {
      const prev = getUnlockedLevel();
      if (lvl > prev) localStorage.setItem(STORAGE_KEY, String(lvl));
    } catch (_) {}
  }

  function initAudio() {
    if (initialized) return;
    initialized = true;
    ALL_ZONES.forEach(z => {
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

  function stopLevelZones(zones, instant = false) {
    zones.forEach(z => {
      z.active = false;
      if (instant) {
        z.energy = 0;
        clearInterval(z.fadeTimer);
        if (z.audio) {
          z.audio.pause();
          z.audio.volume = 0;
        }
      } else {
        fadeZoneAudio(z, false);
      }
    });
  }

  function stopAll() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    stopLevelZones(ALL_ZONES, true);
  }

  function mount(container) {
    stopAll();
    initAudio();

    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:absolute;inset:0;background:#000000;z-index:5;display:flex;align-items:center;justify-content:center;overflow:hidden;user-select:none;';

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'width:100%;height:100%;display:block;touch-action:none;cursor:pointer;';
    wrap.appendChild(canvas);

    // Нижний переключатель уровней (появляется после открытия Уровня 2)
    const navBar = document.createElement('div');
    navBar.style.cssText = 'position:absolute;bottom:14px;left:50%;transform:translateX(-50%);display:none;gap:14px;z-index:10;padding:6px 14px;border-radius:999px;background:rgba(12,16,24,0.72);border:1px solid rgba(255,255,255,0.12);backdrop-filter:blur(6px);';
    wrap.appendChild(navBar);

    container.appendChild(wrap);

    const ctx = canvas.getContext('2d');
    let w = 320;
    let h = 420;
    let cx = 160;
    let cy = 210;
    let sphereR = 110;

    let currentLevel = 1;
    let unlockedLevel = getUnlockedLevel();
    let cipherProgress = 0;
    let cipherErrorFlash = 0;
    let cipherSuccessFlash = 0;

    // Состояние анимации перехода (0 — нет, >0 — идёт прилёт Солнца)
    let transitionProgress = 0;
    let isTransitioning = false;
    let sunArrival = 0; // 0..1 вылет Солнца из глубины космоса

    const waves = [];
    let hoverZone = null;

    function updateNavUI() {
      if (unlockedLevel < 2) {
        navBar.style.display = 'none';
        return;
      }
      navBar.style.display = 'flex';
      navBar.innerHTML = '';
      [
        { lvl: 1, label: 'I · ХАОС', color: '#00F5FF' },
        { lvl: 2, label: 'II · СОЛНЦЕ', color: '#FFD700' }
      ].forEach(item => {
        const btn = document.createElement('button');
        const active = currentLevel === item.lvl;
        btn.type = 'button';
        btn.textContent = item.label;
        btn.style.cssText = `background:none;border:none;font:600 11px/1 system-ui,sans-serif;letter-spacing:1.2px;padding:4px 8px;border-radius:999px;cursor:pointer;transition:all .25s;color:${active ? item.color : 'rgba(255,255,255,0.45)'};text-shadow:${active ? '0 0 10px ' + item.color : 'none'};background:${active ? 'rgba(255,255,255,0.08)' : 'transparent'};`;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (currentLevel === item.lvl || isTransitioning) return;
          switchLevel(item.lvl, false);
        });
        navBar.appendChild(btn);
      });
    }

    function switchLevel(targetLvl, withCinema) {
      if (targetLvl === 2) {
        stopLevelZones(LEVEL1_ZONES, false);
        if (withCinema) {
          isTransitioning = true;
          transitionProgress = 0;
          sunArrival = 0;
        } else {
          currentLevel = 2;
          sunArrival = 1;
        }
      } else {
        stopLevelZones(LEVEL2_ZONES, false);
        isTransitioning = false;
        transitionProgress = 0;
        currentLevel = 1;
        cipherProgress = 0;
      }
      updateNavUI();
    }

    updateNavUI();

    function resize() {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(240, rect.width || 320);
      h = Math.max(260, rect.height || 420);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w * 0.5;
      cy = h * 0.52;
      sphereR = Math.min(w, h) * 0.35;
    }

    resize();
    const ro = new ResizeObserver(() => {
      if (document.body.contains(canvas)) resize();
    });
    ro.observe(wrap);

    // Узлы сферы Уровня 1 (78 точек)
    const NODE_COUNT = 78;
    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const bx = Math.sin(phi) * Math.cos(theta);
      const by = Math.sin(phi) * Math.sin(theta);
      const bz = Math.cos(phi);

      let closestZone = LEVEL1_ZONES[0];
      let bestDist = 999;
      LEVEL1_ZONES.forEach(z => {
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

    // Узлы Солнца для Уровня 2 (54 точки + протуберанцы)
    const SUN_NODES = Array.from({ length: 54 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 54);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        bx: Math.sin(phi) * Math.cos(theta),
        by: Math.sin(phi) * Math.sin(theta),
        bz: Math.cos(phi),
        phase: Math.random() * Math.PI * 2,
        isFlareTip: i % 5 === 0
      };
    });

    // Координаты Солнца и зарождающейся Земли на Уровне 2
    function getLevel2Layout() {
      const ease = 1 - Math.pow(1 - Math.min(1, sunArrival), 3);
      // Солнце прилетает из правого верхнего угла космоса в левую верхнюю орбиту
      const targetSunX = cx - sphereR * 0.62;
      const targetSunY = cy - sphereR * 0.52;
      const startSunX = w + 120;
      const startSunY = -120;

      const sunX = startSunX + (targetSunX - startSunX) * ease;
      const sunY = startSunY + (targetSunY - startSunY) * ease;
      const sunR = sphereR * (0.25 + 0.33 * ease);

      // В центре — остывающий прото-шар будущей Земли
      const earthX = cx + sphereR * 0.22;
      const earthY = cy + sphereR * 0.25;
      const earthR = sphereR * 0.68;

      return { sunX, sunY, sunR, earthX, earthY, earthR, ease };
    }

    function getZoneAt(px, py) {
      if (isTransitioning) return null;

      if (currentLevel === 1) {
        let found = null;
        let minD = sphereR * 0.44;
        LEVEL1_ZONES.forEach(z => {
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

      if (currentLevel === 2) {
        const { sunX, sunY, sunR } = getLevel2Layout();
        let found = null;
        let minD = sunR * 0.68;
        LEVEL2_ZONES.forEach(z => {
          const zx = sunX + z.ox * sunR;
          const zy = sunY + z.oy * sunR;
          const d = Math.hypot(px - zx, py - zy);
          if (d < minD) {
            minD = d;
            found = z;
          }
        });
        return found;
      }

      return null;
    }

    function handleCipherStep(zoneId) {
      if (currentLevel !== 1 || isTransitioning) return;
      const expectedId = CIPHER_SEQ[cipherProgress];
      if (zoneId === expectedId) {
        cipherProgress += 1;
        cipherSuccessFlash = 1;
        if (cipherProgress >= CIPHER_SEQ.length) {
          unlockedLevel = 2;
          setUnlockedLevel(2);
          setTimeout(() => {
            switchLevel(2, true);
          }, 320);
        }
      } else {
        // Если нажали первый символ шифра заново — начинаем с 1, иначе сброс
        if (zoneId === CIPHER_SEQ[0]) {
          cipherProgress = 1;
          cipherSuccessFlash = 0.7;
        } else {
          if (cipherProgress > 0) cipherErrorFlash = 1;
          cipherProgress = 0;
        }
      }
    }

    canvas.addEventListener('pointerdown', (e) => {
      const rect = canvas.getBoundingClientRect();
      const zone = getZoneAt(e.clientX - rect.left, e.clientY - rect.top);
      if (!zone) return;

      zone.active = !zone.active;
      fadeZoneAudio(zone, zone.active);

      if (currentLevel === 1) {
        waves.push({
          x: cx + zone.nx * sphereR,
          y: cy + zone.ny * sphereR,
          maxR: sphereR * 0.75,
          color: zone.rgb,
          life: 1,
          expanding: zone.active
        });
        handleCipherStep(zone.id);
      } else if (currentLevel === 2) {
        const { sunX, sunY, sunR } = getLevel2Layout();
        waves.push({
          x: sunX + zone.ox * sunR,
          y: sunY + zone.oy * sunR,
          maxR: sunR * 1.15,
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

    // Отрисовка шифра в верхней части экрана на Уровне 1
    function drawCipherLock(t) {
      const topY = Math.max(28, cy - sphereR - 36);
      const gap = 26;
      const startX = cx - ((CIPHER_SEQ.length - 1) * gap) / 2;

      if (cipherErrorFlash > 0) cipherErrorFlash = Math.max(0, cipherErrorFlash - 0.04);
      if (cipherSuccessFlash > 0) cipherSuccessFlash = Math.max(0, cipherSuccessFlash - 0.05);

      // Тонкая связующая линия замка
      ctx.save();
      ctx.strokeStyle = cipherErrorFlash > 0
        ? `rgba(255, 60, 80, ${(0.25 + cipherErrorFlash * 0.5).toFixed(2)})`
        : 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(startX, topY);
      ctx.lineTo(startX + (CIPHER_SEQ.length - 1) * gap, topY);
      ctx.stroke();

      CIPHER_SEQ.forEach((zoneId, idx) => {
        const z = LEVEL1_ZONES.find(item => item.id === zoneId);
        const x = startX + idx * gap;
        const solved = idx < cipherProgress;
        const isNext = idx === cipherProgress;
        const pulse = 0.5 + 0.5 * Math.sin(t * 4 + idx);

        const r = solved ? 6.5 : (isNext ? 5 + pulse * 1.2 : 4.2);

        // Внешнее свечение кристалла
        const glow = ctx.createRadialGradient(x, topY, 1, x, topY, r * 3.2);
        glow.addColorStop(0, `rgba(${z.rgb}, ${solved ? 0.65 : (isNext ? 0.32 : 0.14)})`);
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, topY, r * 3.2, 0, Math.PI * 2);
        ctx.fill();

        // Ромб-импульс
        ctx.save();
        ctx.translate(x, topY);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = solved ? '#FFFFFF' : `rgba(${z.rgb}, ${isNext ? 0.85 : 0.35})`;
        ctx.strokeStyle = `rgba(${z.rgb}, ${solved ? 1 : 0.7})`;
        ctx.lineWidth = solved ? 1.8 : 1.1;
        if (solved) {
          ctx.shadowColor = z.color;
          ctx.shadowBlur = 12;
        }
        ctx.beginPath();
        ctx.rect(-r * 0.75, -r * 0.75, r * 1.5, r * 1.5);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });
      ctx.restore();
    }

    // Отрисовка Уровня 1 (Сингулярность / Прото-сфера)
    function drawLevel1(t, compressFactor) {
      let activeCount = 0;
      LEVEL1_ZONES.forEach(z => {
        const target = z.active ? 1 : 0;
        z.energy += (target - z.energy) * 0.08;
        if (z.active) activeCount += 1;
      });

      const effR = sphereR * compressFactor;

      if (activeCount > 0 && compressFactor > 0.2) {
        const resAlpha = (activeCount / 4) * (0.14 + 0.04 * Math.sin(t * 3.5)) * compressFactor;
        const coreGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, effR * 1.15);
        coreGrad.addColorStop(0, `rgba(255, 255, 255, ${(resAlpha * 1.3).toFixed(3)})`);
        coreGrad.addColorStop(0.5, `rgba(0, 245, 255, ${resAlpha.toFixed(3)})`);
        coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = coreGrad;
        ctx.fillRect(0, 0, w, h);
      }

      if (compressFactor > 0.35) {
        LEVEL1_ZONES.forEach(z => {
          const zx = cx + z.nx * effR;
          const zy = cy + z.ny * effR;
          const isHover = hoverZone === z;
          const pulse = 0.5 + 0.5 * Math.sin(t * (z.active ? 5.5 : 2.2) + z.id);

          const glowR = effR * (0.34 + z.energy * 0.22 + pulse * 0.04);
          const alpha = (z.active
            ? (0.32 + pulse * 0.16)
            : (isHover ? 0.16 : 0.07 + pulse * 0.03)) * compressFactor;

          const g = ctx.createRadialGradient(zx, zy, 2, zx, zy, glowR);
          g.addColorStop(0, `rgba(${z.rgb}, ${alpha.toFixed(3)})`);
          g.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);

          ctx.save();
          ctx.strokeStyle = `rgba(${z.rgb}, ${((z.active ? 0.85 : (isHover ? 0.45 : 0.22)) * compressFactor).toFixed(2)})`;
          ctx.lineWidth = z.active ? 2 : 1.1;
          if (z.active) {
            ctx.shadowColor = z.color;
            ctx.shadowBlur = 14;
          }
          ctx.beginPath();
          ctx.arc(zx, zy, effR * (0.14 + z.energy * 0.04 + pulse * 0.01), 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = z.active ? '#FFFFFF' : `rgba(${z.rgb}, ${(0.45 * compressFactor).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(zx, zy, z.active ? 3.5 + pulse * 1.5 : 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }

      const rotY = Math.sin(t * 0.35) * 0.45 + t * (0.18 + (1 - compressFactor) * 2.5);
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
          sx: cx + x1 * effR * scale,
          sy: cy + y2 * effR * scale,
          z: z2,
          scale,
          zone: n.zone,
          size: n.size * scale * (1 + zEnergy * 0.45),
          phase: n.phase
        };
      });

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const maxDist = effR * 0.56;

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

        if ((e > 0.4 || compressFactor < 0.6) && p.z < 0.2) {
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, Math.max(0.8, p.size * 0.45), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    // Отрисовка Уровня 2: Прилетевшее Солнце (2 звука) + формирующаяся прото-Земля
    function drawLevel2(t) {
      if (sunArrival < 1) {
        sunArrival = Math.min(1, sunArrival + 0.016);
      }

      LEVEL2_ZONES.forEach(z => {
        const target = z.active ? 1 : 0;
        z.energy += (target - z.energy) * 0.08;
      });

      const sunEnergy = Math.max(LEVEL2_ZONES[0].energy, LEVEL2_ZONES[1].energy);
      const { sunX, sunY, sunR, earthX, earthY, earthR, ease } = getLevel2Layout();

      // 1. Хвост-шлейф прилёта Солнца (во время движения)
      if (ease < 0.99) {
        const tailGrad = ctx.createLinearGradient(sunX, sunY, w + 140, -140);
        tailGrad.addColorStop(0, `rgba(255, 190, 40, ${(0.55 * (1 - ease)).toFixed(2)})`);
        tailGrad.addColorStop(1, 'rgba(255, 80, 0, 0)');
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = sunR * 0.9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sunX, sunY);
        ctx.lineTo(w + 140, -140);
        ctx.stroke();
      }

      // 2. Формирующаяся прото-Земля в центре (остывающая полигональная сфера)
      ctx.save();
      const earthGlow = ctx.createRadialGradient(
        earthX - earthR * 0.35, earthY - earthR * 0.35, earthR * 0.05,
        earthX, earthY, earthR * 1.15
      );
      earthGlow.addColorStop(0, `rgba(60, 175, 255, ${(0.16 + sunEnergy * 0.14).toFixed(3)})`);
      earthGlow.addColorStop(0.55, 'rgba(18, 55, 95, 0.12)');
      earthGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = earthGlow;
      ctx.beginPath();
      ctx.arc(earthX, earthY, earthR * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Полигональная сетка зарождающейся Земли
      const eRot = t * 0.12;
      const eNodes = nodes.slice(0, 46).map(n => {
        const x1 = n.bx * Math.cos(eRot) - n.bz * Math.sin(eRot);
        const z1 = n.bz * Math.cos(eRot) + n.bx * Math.sin(eRot);
        const scale = 3.2 / (3.2 + z1);
        return {
          sx: earthX + x1 * earthR * scale,
          sy: earthY + n.by * earthR * scale,
          z: z1
        };
      });

      ctx.strokeStyle = `rgba(56, 168, 255, ${(0.14 + sunEnergy * 0.10).toFixed(2)})`;
      ctx.lineWidth = 0.75;
      const eMaxD = earthR * 0.58;
      for (let i = 0; i < eNodes.length; i++) {
        for (let j = i + 1; j < eNodes.length; j++) {
          const d = Math.hypot(eNodes[i].sx - eNodes[j].sx, eNodes[i].sy - eNodes[j].sy);
          if (d < eMaxD) {
            ctx.beginPath();
            ctx.moveTo(eNodes[i].sx, eNodes[i].sy);
            ctx.lineTo(eNodes[j].sx, eNodes[j].sy);
            ctx.stroke();
          }
        }
      }
      eNodes.forEach(p => {
        ctx.fillStyle = p.z < 0 ? 'rgba(95, 210, 255, 0.35)' : 'rgba(40, 110, 170, 0.16)';
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // 3. Огненное 3D-Солнце с протуберанцами
      ctx.save();
      const coronaR = sunR * (1.85 + sunEnergy * 0.45 + 0.06 * Math.sin(t * 3));
      const coronaGrad = ctx.createRadialGradient(sunX, sunY, sunR * 0.15, sunX, sunY, coronaR);
      coronaGrad.addColorStop(0, 'rgba(255, 250, 210, 0.85)');
      coronaGrad.addColorStop(0.32, `rgba(255, 195, 30, ${(0.45 + sunEnergy * 0.25).toFixed(2)})`);
      coronaGrad.addColorStop(0.68, `rgba(255, 75, 0, ${(0.18 + sunEnergy * 0.18).toFixed(2)})`);
      coronaGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = coronaGrad;
      ctx.beginPath();
      ctx.arc(sunX, sunY, coronaR, 0, Math.PI * 2);
      ctx.fill();

      // Полигональные протуберанцы и каркас Солнца
      ctx.globalCompositeOperation = 'lighter';
      const sRotY = t * 0.32;
      const sRotX = Math.sin(t * 0.25) * 0.3;
      const sProj = SUN_NODES.map(n => {
        const flare = n.isFlareTip
          ? 1 + (0.14 + LEVEL2_ZONES[1].energy * 0.32) * (0.5 + 0.5 * Math.sin(t * 5 + n.phase))
          : 1 + 0.04 * Math.sin(t * 3 + n.phase);

        const px = n.bx * flare;
        const py = n.by * flare;
        const pz = n.bz * flare;

        const x1 = px * Math.cos(sRotY) - pz * Math.sin(sRotY);
        const z1 = pz * Math.cos(sRotY) + px * Math.sin(sRotY);
        const y2 = py * Math.cos(sRotX) - z1 * Math.sin(sRotX);
        const z2 = z1 * Math.cos(sRotX) + py * Math.sin(sRotX);
        const scale = 3.2 / (3.2 + z2);

        return {
          sx: sunX + x1 * sunR * scale,
          sy: sunY + y2 * sunR * scale,
          z: z2,
          isFlareTip: n.isFlareTip
        };
      });

      const sMaxD = sunR * 0.62;
      for (let i = 0; i < sProj.length; i++) {
        for (let j = i + 1; j < sProj.length; j++) {
          const d = Math.hypot(sProj[i].sx - sProj[j].sx, sProj[i].sy - sProj[j].sy);
          if (d < sMaxD) {
            const alpha = (1 - d / sMaxD) * (0.38 + sunEnergy * 0.45);
            ctx.strokeStyle = (sProj[i].isFlareTip || sProj[j].isFlareTip)
              ? `rgba(255, 110, 20, ${alpha.toFixed(3)})`
              : `rgba(255, 220, 80, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1 + sunEnergy * 0.8;
            ctx.beginPath();
            ctx.moveTo(sProj[i].sx, sProj[i].sy);
            ctx.lineTo(sProj[j].sx, sProj[j].sy);
            ctx.stroke();
          }
        }
      }

      sProj.forEach(p => {
        ctx.fillStyle = p.isFlareTip ? '#FF6A00' : '#FFF3B0';
        ctx.shadowColor = '#FF9900';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.isFlareTip ? 2.6 : 1.9, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // 4. Две интерактивные звуковые зоны внутри Солнца
      if (ease > 0.85) {
        LEVEL2_ZONES.forEach((z, idx) => {
          const zx = sunX + z.ox * sunR;
          const zy = sunY + z.oy * sunR;
          const isHover = hoverZone === z;
          const pulse = 0.5 + 0.5 * Math.sin(t * (z.active ? 6 : 2.5) + idx);

          ctx.save();
          ctx.strokeStyle = `rgba(${z.rgb}, ${(z.active ? 0.95 : (isHover ? 0.65 : 0.38)).toFixed(2)})`;
          ctx.lineWidth = z.active ? 2.2 : 1.3;
          if (z.active) {
            ctx.shadowColor = z.color;
            ctx.shadowBlur = 16;
          }
          ctx.beginPath();
          ctx.arc(zx, zy, sunR * (0.24 + z.energy * 0.07 + pulse * 0.02), 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = z.active ? '#FFFFFF' : `rgba(${z.rgb}, 0.75)`;
          ctx.beginPath();
          ctx.arc(zx, zy, z.active ? 4 + pulse * 1.5 : 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }
    }

    function render(now) {
      if (!document.body.contains(canvas)) {
        ro.disconnect();
        stopAll();
        return;
      }

      const t = now * 0.001;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);

      // Анимация сжатия Уровня 1 и вспышки перехода
      if (isTransitioning) {
        transitionProgress += 0.022;
        if (transitionProgress < 0.55) {
          const comp = Math.max(0.04, 1 - (transitionProgress / 0.55) * 0.96);
          drawLevel1(t, comp);
        } else {
          if (currentLevel !== 2) {
            currentLevel = 2;
            sunArrival = 0;
          }
          drawLevel2(t);
          // Вспышка сверхновой в момент сжатия
          const flashLife = Math.max(0, 1 - (transitionProgress - 0.55) / 0.45);
          if (flashLife > 0) {
            const flashGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, sphereR * 2.2 * (1.2 - flashLife * 0.5));
            flashGrad.addColorStop(0, `rgba(255, 255, 255, ${flashLife.toFixed(2)})`);
            flashGrad.addColorStop(0.4, `rgba(255, 200, 60, ${(flashLife * 0.6).toFixed(2)})`);
            flashGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = flashGrad;
            ctx.fillRect(0, 0, w, h);
          }
        }

        if (transitionProgress >= 1) {
          isTransitioning = false;
        }
      } else if (currentLevel === 1) {
        drawCipherLock(t);
        drawLevel1(t, 1);
      } else if (currentLevel === 2) {
        drawLevel2(t);
      }

      // Кольцевые волны при нажатии на зоны
      for (let i = waves.length - 1; i >= 0; i--) {
        const wv = waves[i];
        wv.life -= 0.03;
        if (wv.life <= 0) {
          waves.splice(i, 1);
          continue;
        }
        const rad = wv.expanding
          ? wv.maxR * (0.2 + (1 - wv.life) * 0.8)
          : wv.maxR * (0.2 + wv.life * 0.45);
        ctx.save();
        ctx.strokeStyle = `rgba(${wv.color}, ${(wv.life * 0.75).toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(wv.x, wv.y, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    }

    rafId = requestAnimationFrame(render);
  }

  window.BoraSoundSphere = { mount, stop: stopAll };
})();
