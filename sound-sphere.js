(() => {
  'use strict';

  const SLASH = String.fromCharCode(47);
  const AUDIO_BASE = 'https:' + SLASH + SLASH + 'deremult-sys.github.io' + SLASH + 'Bora-audio' + SLASH;
  const STORAGE_KEY = 'bora_sound_unlocked_lvl';

  // Шифр 1 -> 2: Лево (4), Право (2), Низ (3), Верх (1)
  const CIPHER_1 = [4, 2, 3, 1];
  // Шифр 2 -> 3: 3 левых (101), 1 правый (102), 1 левый (101), 2 правых (102)
  const CIPHER_2 = [101, 101, 101, 102, 101, 102, 102];
  // Шифр 3 -> 4: Луна-лево (201), Луна-право (202), Солнце-лево (101), Солнце-право (102)
  const CIPHER_3 = [201, 202, 101, 102];

  const LEVEL1_ZONES = [
    { id: 1, key: 'wind',    file: 'wind.m4a',    color: '#00F5FF', rgb: '0, 245, 255',  nx: 0,     ny: -0.56, active: false, energy: 0, targetVol: 0.85 },
    { id: 2, key: 'crackle', file: 'crackle.m4a', color: '#FF9E2C', rgb: '255, 158, 44', nx: 0.56,  ny: 0,     active: false, energy: 0, targetVol: 0.85 },
    { id: 3, key: 'hum',     file: 'hum.m4a',     color: '#BC13FE', rgb: '188, 19, 254', nx: 0,     ny: 0.56,  active: false, energy: 0, targetVol: 0.90 },
    { id: 4, key: 'boil',    file: 'boil.m4a',    color: '#39FF14', rgb: '57, 255, 20',  nx: -0.56, ny: 0,     active: false, energy: 0, targetVol: 0.85 }
  ];

  const SUN_ZONES = [
    { id: 101, key: 'sun1', file: 'sun.m4a',  color: '#FFD700', rgb: '255, 215, 0',  ox: -0.28, oy: -0.18, active: false, energy: 0, targetVol: 0.85 },
    { id: 102, key: 'sun2', file: 'sun2.m4a', color: '#FF5500', rgb: '255, 85, 0',   ox: 0.28,  oy: 0.22,  active: false, energy: 0, targetVol: 0.85 }
  ];

  const MOON_ZONES = [
    { id: 201, key: 'moon1', file: 'moon.m4a',  color: '#E0F7FF', rgb: '224, 247, 255', ox: -0.28, oy: -0.15, active: false, energy: 0, targetVol: 0.85 },
    { id: 202, key: 'moon2', file: 'moon2.m4a', color: '#8FB8DE', rgb: '143, 184, 222', ox: 0.28,  oy: 0.20,  active: false, energy: 0, targetVol: 0.85 }
  ];

  // 8 пятен на спутниковой Земле: 2 воды, 1 суша, 4 леса (животные), 1 город
  const EARTH_ZONES = [
    { id: 301, biome: 'water',  file: 'water1.m4a',  color: '#00E5FF', rgb: '0, 229, 255',   ox: -0.52, oy: -0.22, active: false, energy: 0, targetVol: 0.86 }, // Водопад
    { id: 302, biome: 'water',  file: 'water2.m4a',  color: '#0095FF', rgb: '0, 149, 255',   ox: -0.35, oy: 0.45,  active: false, energy: 0, targetVol: 0.86 }, // Океан
    { id: 303, biome: 'land',   file: 'land1.m4a',   color: '#E6B85C', rgb: '230, 184, 92',  ox: 0.05,  oy: -0.48, active: false, energy: 0, targetVol: 0.86 }, // Суша / каньон
    { id: 304, biome: 'forest', file: 'forest1.m4a', color: '#2EE66B', rgb: '46, 230, 107',  ox: -0.15, oy: -0.15, active: false, energy: 0, targetVol: 0.86 }, // Волки / совы
    { id: 305, biome: 'forest', file: 'forest2.m4a', color: '#58FF47', rgb: '88, 255, 71',   ox: 0.36,  oy: -0.28, active: false, energy: 0, targetVol: 0.86 }, // Лесные птицы
    { id: 306, biome: 'forest', file: 'forest3.m4a', color: '#00C978', rgb: '0, 201, 120',   ox: -0.02, oy: 0.22,  active: false, energy: 0, targetVol: 0.86 }, // Джунгли / обезьяны
    { id: 307, biome: 'forest', file: 'forest4.m4a', color: '#9BFF38', rgb: '155, 255, 56',  ox: 0.46,  oy: 0.12,  active: false, energy: 0, targetVol: 0.86 }, // Лягушки / сверчки
    { id: 308, biome: 'city',   file: 'city1.m4a',   color: '#FFAA2B', rgb: '255, 170, 43',  ox: 0.26,  oy: 0.48,  active: false, energy: 0, targetVol: 0.88 }  // Город / голоса и машины
  ];

  const ALL_ZONES = [...LEVEL1_ZONES, ...SUN_ZONES, ...MOON_ZONES, ...EARTH_ZONES];
  let rafId = null;

  function getUnlockedLevel() {
    try { return Math.max(1, Number(localStorage.getItem(STORAGE_KEY)) || 1); } catch (_) { return 1; }
  }

  function setUnlockedLevel(lvl) {
    try { if (lvl > getUnlockedLevel()) localStorage.setItem(STORAGE_KEY, String(lvl)); } catch (_) {}
  }

  function ensureZoneAudio(zone) {
    if (zone.audio) return zone.audio;
    const audio = new Audio(AUDIO_BASE + zone.file);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    zone.audio = audio;
    zone.fadeTimer = null;
    return audio;
  }

  function fadeZoneAudio(zone, turnOn) {
    clearInterval(zone.fadeTimer);
    const audio = ensureZoneAudio(zone);
    if (turnOn) {
      if (audio.paused) audio.play().catch(() => {});
      zone.fadeTimer = setInterval(() => {
        audio.volume = Math.min(zone.targetVol, +(audio.volume + 0.06).toFixed(3));
        if (audio.volume >= zone.targetVol) clearInterval(zone.fadeTimer);
      }, 30);
    } else {
      zone.fadeTimer = setInterval(() => {
        audio.volume = Math.max(0, +(audio.volume - 0.06).toFixed(3));
        if (audio.volume <= 0.005) {
          audio.volume = 0;
          audio.pause();
          clearInterval(zone.fadeTimer);
        }
      }, 30);
    }
  }

  function stopZones(zones, instant = false) {
    zones.forEach(z => {
      z.active = false;
      clearInterval(z.fadeTimer);
      if (instant) {
        z.energy = 0;
        if (z.audio) { z.audio.pause(); z.audio.volume = 0; }
      } else if (z.audio) {
        fadeZoneAudio(z, false);
      }
    });
  }

  function stopAll() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    stopZones(ALL_ZONES, true);
  }

  function mount(container) {
    stopAll();

    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:absolute;inset:0;background:#000000;z-index:5;display:flex;align-items:center;justify-content:center;overflow:hidden;user-select:none;';

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'width:100%;height:100%;display:block;touch-action:none;cursor:pointer;';
    wrap.appendChild(canvas);

    const navBar = document.createElement('div');
    navBar.style.cssText = 'position:absolute;bottom:12px;left:50%;transform:translateX(-50%);display:none;gap:6px;z-index:10;padding:5px 10px;border-radius:999px;background:rgba(12,16,24,0.82);border:1px solid rgba(255,255,255,0.14);backdrop-filter:blur(6px);white-space:nowrap;';
    wrap.appendChild(navBar);

    container.appendChild(wrap);

    const ctx = canvas.getContext('2d');
    let w = 320, h = 420, cx = 160, cy = 210, sphereR = 110;
    let currentLevel = 1;
    let unlockedLevel = getUnlockedLevel();
    let cipherProgress = 0, cipherErrorFlash = 0;
    let isTransitioning = false, transitionProgress = 0;
    let sunArrival = 0, moonArrival = 0, earthBloom = 0;
    const waves = [];
    let hoverZone = null;

    function updateNavUI() {
      if (unlockedLevel < 2) { navBar.style.display = 'none'; return; }
      navBar.style.display = 'flex';
      navBar.innerHTML = '';
      const items = [
        { lvl: 1, label: 'I·ХАОС',   color: '#00F5FF' },
        { lvl: 2, label: 'II·СОЛНЦЕ', color: '#FFD700' }
      ];
      if (unlockedLevel >= 3) items.push({ lvl: 3, label: 'III·ЛУНА', color: '#E0F7FF' });
      if (unlockedLevel >= 4) items.push({ lvl: 4, label: 'IV·ЗЕМЛЯ', color: '#39FF14' });

      items.forEach(item => {
        const btn = document.createElement('button');
        const active = currentLevel === item.lvl;
        btn.type = 'button';
        btn.textContent = item.label;
        btn.style.cssText = `background:${active ? 'rgba(255,255,255,0.12)' : 'transparent'};border:none;font:600 10px/1 system-ui,sans-serif;letter-spacing:0.8px;padding:5px 8px;border-radius:999px;cursor:pointer;color:${active ? item.color : 'rgba(255,255,255,0.48)'};text-shadow:${active ? '0 0 8px ' + item.color : 'none'};`;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (currentLevel !== item.lvl && !isTransitioning) switchLevel(item.lvl, false);
        });
        navBar.appendChild(btn);
      });
    }

    function switchLevel(targetLvl, withCinema) {
      cipherProgress = 0;
      cipherErrorFlash = 0;
      if (targetLvl === 1) {
        stopZones([...SUN_ZONES, ...MOON_ZONES, ...EARTH_ZONES], false);
        isTransitioning = false;
        currentLevel = 1;
      } else if (targetLvl === 2) {
        stopZones([...LEVEL1_ZONES, ...MOON_ZONES, ...EARTH_ZONES], false);
        if (withCinema) { isTransitioning = true; transitionProgress = 0; sunArrival = 0; }
        else { isTransitioning = false; currentLevel = 2; sunArrival = 1; }
      } else if (targetLvl === 3) {
        stopZones([...LEVEL1_ZONES, ...EARTH_ZONES], false);
        isTransitioning = false;
        currentLevel = 3;
        sunArrival = 1;
        moonArrival = withCinema ? 0 : 1;
      } else if (targetLvl === 4) {
        stopZones(LEVEL1_ZONES, false);
        isTransitioning = false;
        currentLevel = 4;
        sunArrival = 1;
        moonArrival = 1;
        earthBloom = withCinema ? 0 : 1;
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
      cy = h * 0.50;
      sphereR = Math.min(w, h) * 0.35;
    }

    resize();
    const ro = new ResizeObserver(() => { if (document.body.contains(canvas)) resize(); });
    ro.observe(wrap);

    const nodes = Array.from({ length: 78 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 78);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const bx = Math.sin(phi) * Math.cos(theta);
      const by = Math.sin(phi) * Math.sin(theta);
      const bz = Math.cos(phi);
      let closestZone = LEVEL1_ZONES[0], bestDist = 999;
      LEVEL1_ZONES.forEach(z => {
        const d = Math.hypot(bx - z.nx, by - z.ny);
        if (d < bestDist) { bestDist = d; closestZone = z; }
      });
      return { bx, by, bz, zone: closestZone, phase: Math.random() * Math.PI * 2, size: 2.1 + (i % 3) * 0.75 };
    });

    const SUN_NODES = Array.from({ length: 54 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 54);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return { bx: Math.sin(phi) * Math.cos(theta), by: Math.sin(phi) * Math.sin(theta), bz: Math.cos(phi), phase: Math.random() * Math.PI * 2, isFlareTip: i % 5 === 0 };
    });

    const MOON_NODES = Array.from({ length: 36 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 36);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return { bx: Math.sin(phi) * Math.cos(theta), by: Math.sin(phi) * Math.sin(theta), bz: Math.cos(phi), phase: Math.random() * Math.PI * 2, isCrater: i % 4 === 0 };
    });

    function getSpaceLayout() {
      const sEase = 1 - Math.pow(1 - Math.min(1, sunArrival), 3);
      const sunX = (w + 120) + ((cx - sphereR * 0.66) - (w + 120)) * sEase;
      const sunY = (-120) + ((cy - sphereR * 0.64) - (-120)) * sEase;
      const sunR = sphereR * (0.24 + 0.30 * sEase);

      const mEase = 1 - Math.pow(1 - Math.min(1, moonArrival), 3);
      const targetMoonX = cx + sphereR * 0.74;
      const targetMoonY = cy - sphereR * 0.60;
      const moonX = (-100) + (targetMoonX - (-100)) * mEase;
      const moonY = (-100) + (targetMoonY - (-100)) * mEase;
      const moonR = sphereR * (0.15 + 0.21 * mEase);

      const eEase = 1 - Math.pow(1 - Math.min(1, earthBloom), 3);
      const earthR = sphereR * (currentLevel === 4 ? (0.66 + 0.14 * eEase) : 0.66);

      return {
        sunX, sunY, sunR, sEase,
        moonX, moonY, moonR, mEase,
        earthX: cx + sphereR * 0.04,
        earthY: cy + sphereR * 0.28,
        earthR, eEase
      };
    }

    function getZoneAt(px, py) {
      if (isTransitioning) return null;
      if (currentLevel === 1) {
        let found = null, minD = sphereR * 0.44;
        LEVEL1_ZONES.forEach(z => {
          const d = Math.hypot(px - (cx + z.nx * sphereR), py - (cy + z.ny * sphereR));
          if (d < minD) { minD = d; found = z; }
        });
        return found;
      }
      if (currentLevel >= 2) {
        const { sunX, sunY, sunR, moonX, moonY, moonR, earthX, earthY, earthR } = getSpaceLayout();
        let found = null, minD = 999;

        SUN_ZONES.forEach(z => {
          const d = Math.hypot(px - (sunX + z.ox * sunR), py - (sunY + z.oy * sunR));
          if (d < sunR * 0.72 && d < minD) { minD = d; found = z; }
        });
        if (currentLevel >= 3) {
          MOON_ZONES.forEach(z => {
            const d = Math.hypot(px - (moonX + z.ox * moonR), py - (moonY + z.oy * moonR));
            if (d < moonR * 0.85 && d < minD) { minD = d; found = z; }
          });
        }
        if (currentLevel >= 4) {
          EARTH_ZONES.forEach(z => {
            const d = Math.hypot(px - (earthX + z.ox * earthR), py - (earthY + z.oy * earthR));
            if (d < earthR * 0.24 && d < minD) { minD = d; found = z; }
          });
        }
        return found;
      }
      return null;
    }

    function advanceCipher(seq, zoneId, nextLvl) {
      if (zoneId === seq[cipherProgress]) {
        cipherProgress += 1;
        if (cipherProgress >= seq.length) {
          unlockedLevel = Math.max(unlockedLevel, nextLvl);
          setUnlockedLevel(nextLvl);
          setTimeout(() => switchLevel(nextLvl, true), 260);
        }
      } else if (zoneId === seq[0]) {
        cipherProgress = 1;
      } else {
        if (cipherProgress > 0) cipherErrorFlash = 1;
        cipherProgress = 0;
      }
    }

    canvas.addEventListener('pointerdown', (e) => {
      const rect = canvas.getBoundingClientRect();
      const zone = getZoneAt(e.clientX - rect.left, e.clientY - rect.top);
      if (!zone) return;
      zone.active = !zone.active;
      fadeZoneAudio(zone, zone.active);

      if (currentLevel === 1) {
        waves.push({ x: cx + zone.nx * sphereR, y: cy + zone.ny * sphereR, maxR: sphereR * 0.75, color: zone.rgb, life: 1, expanding: zone.active });
        advanceCipher(CIPHER_1, zone.id, 2);
      } else if (currentLevel >= 2) {
        const { sunX, sunY, sunR, moonX, moonY, moonR, earthX, earthY, earthR } = getSpaceLayout();
        if (zone.id >= 300) {
          waves.push({ x: earthX + zone.ox * earthR, y: earthY + zone.oy * earthR, maxR: earthR * 0.45, color: zone.rgb, life: 1, expanding: zone.active });
        } else if (zone.id >= 200) {
          waves.push({ x: moonX + zone.ox * moonR, y: moonY + zone.oy * moonR, maxR: moonR * 1.25, color: zone.rgb, life: 1, expanding: zone.active });
          if (currentLevel === 3) advanceCipher(CIPHER_3, zone.id, 4);
        } else {
          waves.push({ x: sunX + zone.ox * sunR, y: sunY + zone.oy * sunR, maxR: sunR * 1.15, color: zone.rgb, life: 1, expanding: zone.active });
          if (currentLevel === 2) advanceCipher(CIPHER_2, zone.id, 3);
          if (currentLevel === 3) advanceCipher(CIPHER_3, zone.id, 4);
        }
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      hoverZone = getZoneAt(e.clientX - rect.left, e.clientY - rect.top);
    });

    function drawCipherLock(t, seq, sourceZones, topY) {
      const gap = seq.length > 5 ? 20 : 26;
      const startX = cx - ((seq.length - 1) * gap) / 2;
      if (cipherErrorFlash > 0) cipherErrorFlash = Math.max(0, cipherErrorFlash - 0.04);

      ctx.save();
      ctx.strokeStyle = cipherErrorFlash > 0 ? `rgba(255, 60, 80, ${(0.25 + cipherErrorFlash * 0.5).toFixed(2)})` : 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(startX, topY);
      ctx.lineTo(startX + (seq.length - 1) * gap, topY);
      ctx.stroke();

      seq.forEach((zoneId, idx) => {
        const z = sourceZones.find(item => item.id === zoneId);
        const x = startX + idx * gap;
        const solved = idx < cipherProgress;
        const isNext = idx === cipherProgress;
        const r = solved ? 5.8 : (isNext ? 4.6 + (0.5 + 0.5 * Math.sin(t * 4 + idx)) * 1.1 : 3.8);

        ctx.save();
        ctx.translate(x, topY);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = solved ? '#FFFFFF' : `rgba(${z.rgb}, ${isNext ? 0.85 : 0.35})`;
        ctx.strokeStyle = `rgba(${z.rgb}, ${solved ? 1 : 0.7})`;
        ctx.lineWidth = solved ? 1.8 : 1.1;
        if (solved) { ctx.shadowColor = z.color; ctx.shadowBlur = 12; }
        ctx.beginPath();
        ctx.rect(-r * 0.75, -r * 0.75, r * 1.5, r * 1.5);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });
      ctx.restore();
    }

    function drawLevel1(t, compressFactor) {
      let activeCount = 0;
      LEVEL1_ZONES.forEach(z => {
        z.energy += ((z.active ? 1 : 0) - z.energy) * 0.08;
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

      LEVEL1_ZONES.forEach(z => {
        const zx = cx + z.nx * effR;
        const zy = cy + z.ny * effR;
        const isHover = hoverZone === z;
        const pulse = 0.5 + 0.5 * Math.sin(t * (z.active ? 5.5 : 2.2) + z.id);
        const alpha = (z.active ? (0.32 + pulse * 0.16) : (isHover ? 0.16 : 0.07 + pulse * 0.03)) * compressFactor;

        const g = ctx.createRadialGradient(zx, zy, 2, zx, zy, effR * (0.34 + z.energy * 0.22 + pulse * 0.04));
        g.addColorStop(0, `rgba(${z.rgb}, ${alpha.toFixed(3)})`);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        ctx.save();
        ctx.strokeStyle = `rgba(${z.rgb}, ${((z.active ? 0.85 : (isHover ? 0.45 : 0.22)) * compressFactor).toFixed(2)})`;
        ctx.lineWidth = z.active ? 2 : 1.1;
        if (z.active) { ctx.shadowColor = z.color; ctx.shadowBlur = 14; }
        ctx.beginPath();
        ctx.arc(zx, zy, effR * (0.14 + z.energy * 0.04 + pulse * 0.01), 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = z.active ? '#FFFFFF' : `rgba(${z.rgb}, ${(0.45 * compressFactor).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(zx, zy, z.active ? 3.5 + pulse * 1.5 : 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      const rotY = Math.sin(t * 0.35) * 0.45 + t * (0.18 + (1 - compressFactor) * 2.5);
      const rotX = Math.cos(t * 0.28) * 0.28;
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY), cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      const projected = nodes.map(n => {
        const zEnergy = n.zone.energy;
        const breath = 1 + Math.sin(t * 1.8 + n.phase) * 0.025 + zEnergy * Math.sin(t * (7 + n.zone.id * 1.5) + n.phase) * 0.065;
        const px = n.bx * breath, py = n.by * breath, pz = n.bz * breath;
        const x1 = px * cosY - pz * sinY;
        const z1 = pz * cosY + px * sinY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = z1 * cosX + py * sinX;
        const scale = 3.4 / (3.4 + z2);
        return { sx: cx + x1 * effR * scale, sy: cy + y2 * effR * scale, z: z2, zone: n.zone, size: n.size * scale * (1 + zEnergy * 0.45), phase: n.phase };
      });

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const maxDist = effR * 0.56;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const d2 = (a.sx - b.sx) ** 2 + (a.sy - b.sy) ** 2;
          if (d2 < maxDist * maxDist) {
            const energyBoost = Math.max(a.zone.energy, b.zone.energy);
            const lineAlpha = (1 - Math.sqrt(d2) / maxDist) * (0.16 + energyBoost * 0.52);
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
      projected.forEach(p => {
        const e = p.zone.energy;
        const nodeAlpha = Math.min(1, (0.32 + e * 0.68) * (0.78 + 0.22 * Math.sin(t * 4.5 + p.phase)));
        ctx.fillStyle = `rgba(${p.zone.rgb}, ${nodeAlpha.toFixed(3)})`;
        ctx.shadowColor = p.zone.color;
        ctx.shadowBlur = e > 0.1 ? 14 : 5;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(1.4, p.size), 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    function drawSatelliteEarth(t, earthX, earthY, earthR, bloom, sunEnergy, moonEnergy) {
      ctx.save();

      // Атмосферное гало Земли
      const atmoGrad = ctx.createRadialGradient(earthX - earthR * 0.25, earthY - earthR * 0.25, earthR * 0.72, earthX, earthY, earthR * 1.24);
      atmoGrad.addColorStop(0, `rgba(50, 175, 255, ${(0.22 + bloom * 0.25 + sunEnergy * 0.1).toFixed(3)})`);
      atmoGrad.addColorStop(0.65, `rgba(20, 110, 220, ${(0.12 + bloom * 0.16).toFixed(3)})`);
      atmoGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = atmoGrad;
      ctx.beginPath();
      ctx.arc(earthX, earthY, earthR * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // Спутниковая сфера с обрезкой по кругу планеты
      if (bloom > 0.02) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(earthX, earthY, earthR, 0, Math.PI * 2);
        ctx.clip();

        // Глубокий океан (спутниковый фон)
        const oceanGrad = ctx.createRadialGradient(
          earthX - earthR * 0.35, earthY - earthR * 0.35, earthR * 0.1,
          earthX, earthY, earthR * 1.15
        );
        oceanGrad.addColorStop(0, `rgba(18, 92, 168, ${(0.95 * bloom).toFixed(2)})`);
        oceanGrad.addColorStop(0.55, `rgba(9, 46, 98, ${(0.96 * bloom).toFixed(2)})`);
        oceanGrad.addColorStop(1, `rgba(3, 16, 42, ${(0.98 * bloom).toFixed(2)})`);
        ctx.fillStyle = oceanGrad;
        ctx.fillRect(earthX - earthR, earthY - earthR, earthR * 2, earthR * 2);

        // Стилизованные спутниковые континенты и зелёные массивы
        const drift = Math.sin(t * 0.15) * earthR * 0.04;
        const blobs = [
          // Материковая суша / каньон (север)
          { x: 0.05, y: -0.45, rx: 0.34, ry: 0.20, rot: -0.2, col: `rgba(168, 134, 78, ${(0.72 * bloom).toFixed(2)})` },
          // Лесной массив 1 (северо-запад)
          { x: -0.18, y: -0.18, rx: 0.30, ry: 0.24, rot: 0.3, col: `rgba(28, 128, 66, ${(0.85 * bloom).toFixed(2)})` },
          // Лесной массив 2 (северо-восток)
          { x: 0.36, y: -0.24, rx: 0.32, ry: 0.25, rot: -0.35, col: `rgba(36, 152, 74, ${(0.84 * bloom).toFixed(2)})` },
          // Лесной массив 3 (центр / тропики)
          { x: -0.02, y: 0.22, rx: 0.28, ry: 0.26, rot: 0.15, col: `rgba(22, 118, 68, ${(0.88 * bloom).toFixed(2)})` },
          // Лесной массив 4 + южный берег (восток/юго-восток)
          { x: 0.40, y: 0.22, rx: 0.28, ry: 0.34, rot: 0.25, col: `rgba(42, 146, 68, ${(0.82 * bloom).toFixed(2)})` },
          // Речной каскад / внутреннее море (запад)
          { x: -0.48, y: -0.15, rx: 0.18, ry: 0.26, rot: 0.2, col: `rgba(0, 175, 235, ${(0.55 * bloom).toFixed(2)})` }
        ];

        blobs.forEach(b => {
          ctx.save();
          ctx.translate(earthX + b.x * earthR + drift, earthY + b.y * earthR);
          ctx.rotate(b.rot);
          ctx.fillStyle = b.col;
          ctx.beginPath();
          ctx.ellipse(0, 0, b.rx * earthR, b.ry * earthR, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        // Лёгкие спутниковые облачные вихри
        ctx.strokeStyle = `rgba(255, 255, 255, ${(0.14 * bloom).toFixed(2)})`;
        ctx.lineWidth = earthR * 0.05;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(earthX - earthR * 0.15 + drift * 1.6, earthY - earthR * 0.05, earthR * 0.55, 0.3, 1.35);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(earthX + earthR * 0.25 - drift * 1.4, earthY + earthR * 0.3, earthR * 0.45, 3.4, 4.4);
        ctx.stroke();

        // Огни ночного города на юго-востоке
        const cityX = earthX + 0.26 * earthR + drift;
        const cityY = earthY + 0.48 * earthR;
        const cityGlow = ctx.createRadialGradient(cityX, cityY, 1, cityX, cityY, earthR * 0.22);
        cityGlow.addColorStop(0, `rgba(255, 195, 70, ${(0.75 * bloom).toFixed(2)})`);
        cityGlow.addColorStop(1, 'rgba(255, 140, 0, 0)');
        ctx.fillStyle = cityGlow;
        ctx.beginPath();
        ctx.arc(cityX, cityY, earthR * 0.22, 0, Math.PI * 2);
        ctx.fill();

        // Ободок терминатора (тень с края от Луны/космоса)
        const shade = ctx.createRadialGradient(
          earthX - earthR * 0.32, earthY - earthR * 0.32, earthR * 0.45,
          earthX, earthY, earthR
        );
        shade.addColorStop(0, 'rgba(0,0,0,0)');
        shade.addColorStop(1, `rgba(0, 6, 18, ${(0.62 * bloom).toFixed(2)})`);
        ctx.fillStyle = shade;
        ctx.fillRect(earthX - earthR, earthY - earthR, earthR * 2, earthR * 2);

        ctx.restore();
      }

      // Полигональная сетка поверх планеты (ярче на Уровнях 2–3, тонкая спутниковая на Уровне 4)
      const eRot = t * 0.10;
      const eNodes = nodes.slice(0, 46).map(n => {
        const x1 = n.bx * Math.cos(eRot) - n.bz * Math.sin(eRot);
        const z1 = n.bz * Math.cos(eRot) + n.bx * Math.sin(eRot);
        const scale = 3.2 / (3.2 + z1);
        return { sx: earthX + x1 * earthR * scale, sy: earthY + n.by * earthR * scale, z: z1 };
      });

      const gridAlpha = currentLevel === 4 ? 0.10 : (0.16 + sunEnergy * 0.10 + moonEnergy * 0.06);
      ctx.strokeStyle = `rgba(90, 195, 255, ${gridAlpha.toFixed(2)})`;
      ctx.lineWidth = 0.75;
      const eMaxD = earthR * 0.58;
      for (let i = 0; i < eNodes.length; i++) {
        for (let j = i + 1; j < eNodes.length; j++) {
          if (Math.hypot(eNodes[i].sx - eNodes[j].sx, eNodes[i].sy - eNodes[j].sy) < eMaxD) {
            ctx.beginPath();
            ctx.moveTo(eNodes[i].sx, eNodes[i].sy);
            ctx.lineTo(eNodes[j].sx, eNodes[j].sy);
            ctx.stroke();
          }
        }
      }

      // 8 интерактивных звуковых пятен на Уровне 4
      if (currentLevel === 4 && bloom > 0.7) {
        EARTH_ZONES.forEach((z, idx) => {
          z.energy += ((z.active ? 1 : 0) - z.energy) * 0.08;
          const zx = earthX + z.ox * earthR;
          const zy = earthY + z.oy * earthR;
          const isHover = hoverZone === z;
          const pulse = 0.5 + 0.5 * Math.sin(t * (z.active ? 5.5 : 2.4) + idx);

          // Подсветка пятна
          const spotR = earthR * (0.16 + z.energy * 0.08);
          const sg = ctx.createRadialGradient(zx, zy, 1, zx, zy, spotR);
          sg.addColorStop(0, `rgba(${z.rgb}, ${(z.active ? 0.55 : 0.22).toFixed(2)})`);
          sg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(zx, zy, spotR, 0, Math.PI * 2);
          ctx.fill();

          // Контур пятна-тумблера
          ctx.strokeStyle = `rgba(${z.rgb}, ${(z.active ? 0.98 : (isHover ? 0.75 : 0.48)).toFixed(2)})`;
          ctx.lineWidth = z.active ? 2 : 1.15;
          if (z.active) { ctx.shadowColor = z.color; ctx.shadowBlur = 12; }
          ctx.beginPath();
          ctx.arc(zx, zy, earthR * (0.11 + z.energy * 0.03 + pulse * 0.01), 0, Math.PI * 2);
          ctx.stroke();
          ctx.shadowBlur = 0;

          // Центральная точка
          ctx.fillStyle = z.active ? '#FFFFFF' : `rgba(${z.rgb}, 0.9)`;
          ctx.beginPath();
          ctx.arc(zx, zy, z.active ? 3 + pulse * 1.2 : 2.1, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      ctx.restore();
    }

    function drawSpaceScene(t, showMoon, showEarth) {
      if (sunArrival < 1) sunArrival = Math.min(1, sunArrival + 0.008);
      if (showMoon && moonArrival < 1) moonArrival = Math.min(1, moonArrival + 0.008);
      if (showEarth && earthBloom < 1) earthBloom = Math.min(1, earthBloom + 0.012);

      SUN_ZONES.forEach(z => { z.energy += ((z.active ? 1 : 0) - z.energy) * 0.08; });
      MOON_ZONES.forEach(z => { z.energy += ((z.active ? 1 : 0) - z.energy) * 0.08; });

      const sunEnergy = Math.max(SUN_ZONES[0].energy, SUN_ZONES[1].energy);
      const moonEnergy = showMoon ? Math.max(MOON_ZONES[0].energy, MOON_ZONES[1].energy) : 0;
      const { sunX, sunY, sunR, sEase, moonX, moonY, moonR, mEase, earthX, earthY, earthR, eEase } = getSpaceLayout();

      if (sEase < 0.99) {
        const tailGrad = ctx.createLinearGradient(sunX, sunY, w + 140, -140);
        tailGrad.addColorStop(0, `rgba(255, 190, 40, ${(0.55 * (1 - sEase)).toFixed(2)})`);
        tailGrad.addColorStop(1, 'rgba(255, 80, 0, 0)');
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = sunR * 0.9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sunX, sunY);
        ctx.lineTo(w + 140, -140);
        ctx.stroke();
      }

      if (showMoon && mEase < 0.99) {
        const mTail = ctx.createLinearGradient(moonX, moonY, -120, -120);
        mTail.addColorStop(0, `rgba(200, 235, 255, ${(0.45 * (1 - mEase)).toFixed(2)})`);
        mTail.addColorStop(1, 'rgba(120, 170, 220, 0)');
        ctx.strokeStyle = mTail;
        ctx.lineWidth = moonR * 0.85;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(moonX, moonY);
        ctx.lineTo(-120, -120);
        ctx.stroke();
      }

      // Земля (прото-шар на Уровнях 2–3, живой спутниковый шар с 8 пятнами на Уровне 4)
      drawSatelliteEarth(t, earthX, earthY, earthR, showEarth ? eEase : 0, sunEnergy, moonEnergy);

      // Солнце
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

      ctx.globalCompositeOperation = 'lighter';
      const sRotY = t * 0.32, sRotX = Math.sin(t * 0.25) * 0.3;
      const sProj = SUN_NODES.map(n => {
        const flare = n.isFlareTip ? 1 + (0.14 + SUN_ZONES[1].energy * 0.32) * (0.5 + 0.5 * Math.sin(t * 5 + n.phase)) : 1 + 0.04 * Math.sin(t * 3 + n.phase);
        const px = n.bx * flare, py = n.by * flare, pz = n.bz * flare;
        const x1 = px * Math.cos(sRotY) - pz * Math.sin(sRotY);
        const z1 = pz * Math.cos(sRotY) + px * Math.sin(sRotY);
        const y2 = py * Math.cos(sRotX) - z1 * Math.sin(sRotX);
        const z2 = z1 * Math.cos(sRotX) + py * Math.sin(sRotX);
        const scale = 3.2 / (3.2 + z2);
        return { sx: sunX + x1 * sunR * scale, sy: sunY + y2 * sunR * scale, isFlareTip: n.isFlareTip };
      });

      const sMaxD = sunR * 0.62;
      for (let i = 0; i < sProj.length; i++) {
        for (let j = i + 1; j < sProj.length; j++) {
          const d = Math.hypot(sProj[i].sx - sProj[j].sx, sProj[i].sy - sProj[j].sy);
          if (d < sMaxD) {
            const alpha = (1 - d / sMaxD) * (0.38 + sunEnergy * 0.45);
            ctx.strokeStyle = (sProj[i].isFlareTip || sProj[j].isFlareTip) ? `rgba(255, 110, 20, ${alpha.toFixed(3)})` : `rgba(255, 220, 80, ${alpha.toFixed(3)})`;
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

      if (sEase > 0.85) {
        SUN_ZONES.forEach((z, idx) => {
          const zx = sunX + z.ox * sunR;
          const zy = sunY + z.oy * sunR;
          const isHover = hoverZone === z;
          const pulse = 0.5 + 0.5 * Math.sin(t * (z.active ? 6 : 2.5) + idx);

          ctx.save();
          ctx.strokeStyle = `rgba(${z.rgb}, ${(z.active ? 0.95 : (isHover ? 0.65 : 0.42)).toFixed(2)})`;
          ctx.lineWidth = z.active ? 2.2 : 1.3;
          if (z.active) { ctx.shadowColor = z.color; ctx.shadowBlur = 16; }
          ctx.beginPath();
          ctx.arc(zx, zy, sunR * (0.26 + z.energy * 0.07 + pulse * 0.02), 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = z.active ? '#FFFFFF' : `rgba(${z.rgb}, 0.8)`;
          ctx.beginPath();
          ctx.arc(zx, zy, z.active ? 4 + pulse * 1.5 : 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }

      // Луна
      if (showMoon) {
        ctx.save();
        const mHaloR = moonR * (1.75 + moonEnergy * 0.45 + 0.05 * Math.sin(t * 2.5));
        const mHalo = ctx.createRadialGradient(moonX, moonY, moonR * 0.15, moonX, moonY, mHaloR);
        mHalo.addColorStop(0, 'rgba(235, 248, 255, 0.72)');
        mHalo.addColorStop(0.45, `rgba(155, 205, 245, ${(0.28 + moonEnergy * 0.25).toFixed(2)})`);
        mHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = mHalo;
        ctx.beginPath();
        ctx.arc(moonX, moonY, mHaloR, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalCompositeOperation = 'lighter';
        const mRot = -t * 0.22;
        const mProj = MOON_NODES.map(n => {
          const x1 = n.bx * Math.cos(mRot) - n.bz * Math.sin(mRot);
          const z1 = n.bz * Math.cos(mRot) + n.bx * Math.sin(mRot);
          const scale = 3.2 / (3.2 + z1);
          return { sx: moonX + x1 * moonR * scale, sy: moonY + n.by * moonR * scale, isCrater: n.isCrater };
        });

        const mMaxD = moonR * 0.68;
        for (let i = 0; i < mProj.length; i++) {
          for (let j = i + 1; j < mProj.length; j++) {
            const d = Math.hypot(mProj[i].sx - mProj[j].sx, mProj[i].sy - mProj[j].sy);
            if (d < mMaxD) {
              const alpha = (1 - d / mMaxD) * (0.35 + moonEnergy * 0.45);
              ctx.strokeStyle = `rgba(195, 230, 255, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.9 + moonEnergy * 0.7;
              ctx.beginPath();
              ctx.moveTo(mProj[i].sx, mProj[i].sy);
              ctx.lineTo(mProj[j].sx, mProj[j].sy);
              ctx.stroke();
            }
          }
        }

        mProj.forEach(p => {
          ctx.fillStyle = p.isCrater ? '#9BB8D3' : '#FFFFFF';
          ctx.shadowColor = '#B8E4FF';
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, p.isCrater ? 2.1 : 1.6, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();

        if (mEase > 0.85) {
          MOON_ZONES.forEach((z, idx) => {
            const zx = moonX + z.ox * moonR;
            const zy = moonY + z.oy * moonR;
            const isHover = hoverZone === z;
            const pulse = 0.5 + 0.5 * Math.sin(t * (z.active ? 5.5 : 2.2) + idx);

            ctx.save();
            ctx.strokeStyle = `rgba(${z.rgb}, ${(z.active ? 0.95 : (isHover ? 0.65 : 0.42)).toFixed(2)})`;
            ctx.lineWidth = z.active ? 2.1 : 1.2;
            if (z.active) { ctx.shadowColor = z.color; ctx.shadowBlur = 14; }
            ctx.beginPath();
            ctx.arc(zx, zy, moonR * (0.28 + z.energy * 0.07 + pulse * 0.02), 0, Math.PI * 2);
            ctx.stroke();

            ctx.fillStyle = z.active ? '#FFFFFF' : `rgba(${z.rgb}, 0.82)`;
            ctx.beginPath();
            ctx.arc(zx, zy, z.active ? 3.5 + pulse * 1.4 : 2.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });
        }
      }
    }

    function render(now) {
      if (!document.body.contains(canvas)) { ro.disconnect(); stopAll(); return; }
      const t = now * 0.001;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);

      if (isTransitioning) {
        transitionProgress += 0.022;
        if (transitionProgress < 0.55) {
          drawLevel1(t, Math.max(0.05, 1 - (transitionProgress / 0.55) * 0.95));
        } else {
          if (currentLevel !== 2) { currentLevel = 2; sunArrival = 0; }
          drawSpaceScene(t, false, false);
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
        if (transitionProgress >= 1) isTransitioning = false;
      } else if (currentLevel === 1) {
        drawCipherLock(t, CIPHER_1, LEVEL1_ZONES, Math.max(24, cy - sphereR - 30));
        drawLevel1(t, 1);
      } else if (currentLevel === 2) {
        drawCipherLock(t, CIPHER_2, SUN_ZONES, 24);
        drawSpaceScene(t, false, false);
      } else if (currentLevel === 3) {
        drawCipherLock(t, CIPHER_3, [...SUN_ZONES, ...MOON_ZONES], 24);
        drawSpaceScene(t, true, false);
      } else if (currentLevel === 4) {
        drawSpaceScene(t, true, true);
      }

      for (let i = waves.length - 1; i >= 0; i--) {
        const wv = waves[i];
        wv.life -= 0.03;
        if (wv.life <= 0) { waves.splice(i, 1); continue; }
        const rad = wv.expanding ? wv.maxR * (0.2 + (1 - wv.life) * 0.8) : wv.maxR * (0.2 + wv.life * 0.45);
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
