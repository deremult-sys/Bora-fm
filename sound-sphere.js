(() => {
  'use strict';

  const SLASH = String.fromCharCode(47);
  const AUDIO_BASE = 'https:' + SLASH + SLASH + 'deremult-sys.github.io' + SLASH + 'Bora-audio' + SLASH;
  const STORAGE_KEY = 'bora_sound_unlocked_lvl';

  const CIPHER_1 = [4, 2, 3, 1];
  const CIPHER_2 = [101, 101, 101, 102, 101, 102, 102];
  const CIPHER_3 = [201, 202, 101, 102];
  const CIPHER_4 = [301, 303, 304, 309, 302, 305, 310, 306, 307, 308];
  const CIPHER_5 = [401, 402, 101, 201, 301, 401, 102, 202, 308, 402, 401];
  const CIPHER_6 = [501, 502, 501, 401, 101, 201, 304, 502, 402, 102, 202, 501, 502];
  const CIPHER_7 = [601, 602, 601, 501, 502, 602, 401, 402, 101, 201, 308, 601, 602, 501, 502, 601];
  const CIPHER_8 = [701, 702, 701, 601, 602, 501, 502, 401, 402, 101, 102, 201, 202, 301, 303, 305, 308, 309, 310, 701, 702, 701];

  const LEVEL1_ZONES = [
    { id: 1, body: 'chaos', file: 'wind.m4a', color: '#00F5FF', rgb: '0, 245, 255', nx: 0, ny: -0.56, active: false, energy: 0 },
    { id: 2, body: 'chaos', file: 'crackle.m4a', color: '#FF9E2C', rgb: '255, 158, 44', nx: 0.56, ny: 0, active: false, energy: 0 },
    { id: 3, body: 'chaos', file: 'hum.m4a', color: '#BC13FE', rgb: '188, 19, 254', nx: 0, ny: 0.56, active: false, energy: 0 },
    { id: 4, body: 'chaos', file: 'boil.m4a', color: '#39FF14', rgb: '57, 255, 20', nx: -0.56, ny: 0, active: false, energy: 0 }
  ];

  const SUN_ZONES = [
    { id: 101, body: 'sun', file: 'sun.m4a', color: '#FFD700', rgb: '255, 215, 0', ox: -0.28, oy: -0.18, active: false, energy: 0 },
    { id: 102, body: 'sun', file: 'sun2.m4a', color: '#FF5500', rgb: '255, 85, 0', ox: 0.28, oy: 0.22, active: false, energy: 0 }
  ];

  const MOON_ZONES = [
    { id: 201, body: 'moon', file: 'moon.m4a', color: '#E0F7FF', rgb: '224, 247, 255', ox: -0.28, oy: -0.15, active: false, energy: 0 },
    { id: 202, body: 'moon', file: 'moon2.m4a', color: '#8FB8DE', rgb: '143, 184, 222', ox: 0.28, oy: 0.20, active: false, energy: 0 }
  ];

  const EARTH_ZONES = [
    { id: 301, body: 'earth', file: 'water.m4a', color: '#00E5FF', rgb: '0, 229, 255', ox: -0.52, oy: -0.22, active: false, energy: 0 },
    { id: 302, body: 'earth', file: 'water2.m4a', color: '#0095FF', rgb: '0, 149, 255', ox: -0.35, oy: 0.45, active: false, energy: 0 },
    { id: 303, body: 'earth', file: 'desert.m4a', color: '#E6B85C', rgb: '230, 184, 92', ox: 0.16, oy: -0.44, active: false, energy: 0 },
    { id: 304, body: 'earth', file: 'forest .m4a', color: '#2EE66B', rgb: '46, 230, 107', ox: -0.18, oy: -0.16, active: false, energy: 0 },
    { id: 305, body: 'earth', file: 'forest2.m4a', color: '#58FF47', rgb: '88, 255, 71', ox: 0.38, oy: -0.24, active: false, energy: 0 },
    { id: 306, body: 'earth', file: 'forest3.m4a', color: '#00C978', rgb: '0, 201, 120', ox: -0.02, oy: 0.22, active: false, energy: 0 },
    { id: 307, body: 'earth', file: 'forest4.m4a', color: '#9BFF38', rgb: '155, 255, 56', ox: 0.46, oy: 0.12, active: false, energy: 0 },
    { id: 308, body: 'earth', file: 'city .m4a', color: '#FFAA2B', rgb: '255, 170, 43', ox: 0.26, oy: 0.48, active: false, energy: 0 },
    { id: 309, body: 'earth', file: 'ice.m4a', color: '#A5F3FC', rgb: '165, 243, 252', ox: -0.06, oy: -0.54, active: false, energy: 0 },
    { id: 310, body: 'earth', file: 'storm.m4a', color: '#818CF8', rgb: '129, 140, 248', ox: -0.48, oy: 0.12, active: false, energy: 0 }
  ];

  const ORBIT_ZONES = [
    { id: 401, body: 'orbit', file: 'orbit.m4a', color: '#39FF14', rgb: '57, 255, 20', active: false, energy: 0 },
    { id: 402, body: 'orbit', file: 'radio.m4a', color: '#00F5FF', rgb: '0, 245, 255', active: false, energy: 0 }
  ];

  const PLANET_ZONES = [
    { id: 501, body: 'mars', file: 'mars.m4a', color: '#FF4D2A', rgb: '255, 77, 42', active: false, energy: 0 },
    { id: 502, body: 'saturn', file: 'saturn.m4a', color: '#FDE047', rgb: '253, 224, 71', active: false, energy: 0 }
  ];

  const GALAXY_ZONES = [
    { id: 601, body: 'galaxy', file: 'galaxy.m4a', color: '#C084FC', rgb: '192, 132, 252', active: false, energy: 0 },
    { id: 602, body: 'pulsar', file: 'pulsar.m4a', color: '#38BDF8', rgb: '56, 189, 248', active: false, energy: 0 }
  ];

  const MIND_ZONES = [
    { id: 701, body: 'time', file: 'time.m4a', color: '#FFD166', rgb: '255, 209, 102', active: false, energy: 0 },
    { id: 702, body: 'mind', file: 'mind.m4a', color: '#FF2E93', rgb: '255, 46, 147', active: false, energy: 0 }
  ];

  const ALL_ZONES = [
    ...LEVEL1_ZONES, ...SUN_ZONES, ...MOON_ZONES, ...EARTH_ZONES,
    ...ORBIT_ZONES, ...PLANET_ZONES, ...GALAXY_ZONES, ...MIND_ZONES
  ];
  let rafId = null;

  function getUnlockedLevel() {
    try { return Math.max(1, Number(localStorage.getItem(STORAGE_KEY)) || 1); } catch (_) { return 1; }
  }

  function setUnlockedLevel(lvl) {
    try {
      if (lvl === 1) localStorage.setItem(STORAGE_KEY, '1');
      else if (lvl > getUnlockedLevel()) localStorage.setItem(STORAGE_KEY, String(lvl));
    } catch (_) {}
  }

  function getBalancedVolume() {
    const activeCount = ALL_ZONES.reduce((acc, z) => acc + (z.active ? 1 : 0), 0);
    if (activeCount <= 1) return 0.72;
    return Math.max(0.22, +(0.72 / Math.pow(activeCount, 0.36)).toFixed(3));
  }

  function ensureZoneAudio(zone) {
    if (zone.audio) return zone.audio;
    const audio = new Audio(AUDIO_BASE + zone.file);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    zone.audio = audio;
    return audio;
  }

  function syncAllVolumes() {
    const target = getBalancedVolume();
    ALL_ZONES.forEach(z => {
      if (!z.audio) return;
      if (z.active) {
        if (z.audio.paused) z.audio.play().catch(() => {});
        z.audio.volume += (target - z.audio.volume) * 0.14;
      } else if (!z.audio.paused) {
        z.audio.volume = Math.max(0, z.audio.volume - 0.05);
        if (z.audio.volume <= 0.008) {
          z.audio.volume = 0;
          z.audio.pause();
        }
      }
    });
  }

  function stopZones(zones, instant = false) {
    zones.forEach(z => {
      z.active = false;
      if (instant) {
        z.energy = 0;
        if (z.audio) { z.audio.pause(); z.audio.volume = 0; }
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
    navBar.style.cssText = 'position:absolute;bottom:10px;left:50%;transform:translateX(-50%);display:none;flex-wrap:wrap;justify-content:center;align-items:center;max-width:96%;gap:3px;z-index:10;padding:5px 8px;border-radius:18px;background:rgba(12,16,24,0.88);border:1px solid rgba(255,255,255,0.16);backdrop-filter:blur(6px);';
    wrap.appendChild(navBar);

    container.appendChild(wrap);

    const ctx = canvas.getContext('2d');
    let w = 320, h = 420, cx = 160, cy = 210, sphereR = 110;
    let currentLevel = 1;
    let unlockedLevel = getUnlockedLevel();
    let cipherProgress = 0, cipherErrorFlash = 0;
    let isTransitioning = false, transitionProgress = 0;
    let sunArrival = 0, moonArrival = 0, earthBloom = 0, orbitArrival = 0, planetsArrival = 0, galaxyArrival = 0, mindArrival = 0;
    let resetConfirm = false, resetTimer = null;
    const waves = [];
    const tethers = [];
    let lastTapPos = null;
    let hoverZone = null;

    const LEVEL_META = [
      { lvl: 1, label: 'I·ХАОС', color: '#00F5FF' },
      { lvl: 2, label: 'II·СОЛНЦЕ', color: '#FFD700' },
      { lvl: 3, label: 'III·ЛУНА', color: '#E0F7FF' },
      { lvl: 4, label: 'IV·ЗЕМЛЯ', color: '#39FF14' },
      { lvl: 5, label: 'V·ОРБИТА', color: '#00F5FF' },
      { lvl: 6, label: 'VI·ПЛАНЕТЫ', color: '#FF4D2A' },
      { lvl: 7, label: 'VII·ГАЛАКТ', color: '#C084FC' },
      { lvl: 8, label: 'VIII·РАЗУМ', color: '#FF2E93' }
    ];

    function updateNavUI() {
      const hasActive = ALL_ZONES.some(z => z.active);
      if (unlockedLevel < 2 && !hasActive) { navBar.style.display = 'none'; return; }
      navBar.style.display = 'flex';
      navBar.innerHTML = '';

      if (unlockedLevel >= 2) {
        LEVEL_META.filter(m => m.lvl <= Math.min(8, unlockedLevel)).forEach(item => {
          const btn = document.createElement('button');
          const active = currentLevel === item.lvl;
          btn.type = 'button';
          btn.textContent = item.label;
          btn.style.cssText = `background:${active ? 'rgba(255,255,255,0.16)' : 'transparent'};border:none;font:600 9px/1 system-ui,sans-serif;letter-spacing:0.4px;padding:4px 6px;border-radius:999px;cursor:pointer;color:${active ? item.color : 'rgba(255,255,255,0.48)'};text-shadow:${active ? '0 0 8px ' + item.color : 'none'};`;
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentLevel !== item.lvl && !isTransitioning) switchLevel(item.lvl, false);
          });
          navBar.appendChild(btn);
        });
      }

      const muteBtn = document.createElement('button');
      muteBtn.type = 'button';
      muteBtn.title = 'Выключить все звуки';
      muteBtn.textContent = '🔇';
      muteBtn.style.cssText = 'background:rgba(255,255,255,0.09);border:none;font:600 10px/1 system-ui,sans-serif;padding:4px 6px;border-radius:999px;cursor:pointer;color:#FFD166;margin-left:2px;';
      muteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        stopZones(ALL_ZONES, false);
        updateNavUI();
      });
      navBar.appendChild(muteBtn);

      if (unlockedLevel >= 2) {
        const resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.textContent = resetConfirm ? 'СБРОС?' : '↺';
        resetBtn.title = 'Сбросить прогресс до начала';
        resetBtn.style.cssText = `background:${resetConfirm ? 'rgba(255,50,80,0.38)' : 'rgba(255,255,255,0.09)'};border:none;font:600 9.5px/1 system-ui,sans-serif;padding:4px 6px;border-radius:999px;cursor:pointer;color:${resetConfirm ? '#FF5C77' : 'rgba(255,255,255,0.68)'};`;
        resetBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (!resetConfirm) {
            resetConfirm = true;
            updateNavUI();
            clearTimeout(resetTimer);
            resetTimer = setTimeout(() => { resetConfirm = false; updateNavUI(); }, 3000);
            return;
          }
          clearTimeout(resetTimer);
          resetConfirm = false;
          unlockedLevel = 1;
          setUnlockedLevel(1);
          stopZones(ALL_ZONES, true);
          switchLevel(1, false);
        });
        navBar.appendChild(resetBtn);
      }
    }

    function switchLevel(targetLvl, withCinema) {
      cipherProgress = 0;
      cipherErrorFlash = 0;
      tethers.length = 0;
      lastTapPos = null;
      isTransitioning = false;

      if (targetLvl === 1) {
        currentLevel = 1;
      } else if (targetLvl === 2) {
        if (withCinema) { isTransitioning = true; transitionProgress = 0; sunArrival = 0; }
        else { currentLevel = 2; sunArrival = 1; }
      } else {
        currentLevel = targetLvl;
        sunArrival = 1;
        moonArrival = targetLvl >= 3 ? (withCinema && targetLvl === 3 ? 0 : 1) : 0;
        earthBloom = targetLvl >= 4 ? (withCinema && targetLvl === 4 ? 0 : 1) : 0;
        orbitArrival = targetLvl >= 5 ? (withCinema && targetLvl === 5 ? 0 : 1) : 0;
        planetsArrival = targetLvl >= 6 ? (withCinema && targetLvl === 6 ? 0 : 1) : 0;
        galaxyArrival = targetLvl >= 7 ? (withCinema && targetLvl === 7 ? 0 : 1) : 0;
        mindArrival = targetLvl >= 8 ? (withCinema && targetLvl === 8 ? 0 : 1) : 0;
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
      cy = h * 0.49;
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

    const GALAXY_STARS = Array.from({ length: 150 }, (_, i) => {
      const arm = i % 3;
      const dist = 0.14 + (i / 150) * 0.92;
      const baseAngle = arm * ((Math.PI * 2) / 3) + dist * 3.4 + (Math.random() - 0.5) * 0.42;
      return {
        dist,
        angle: baseAngle,
        size: 1.1 + (i % 3) * 0.65,
        color: arm === 0 ? '#C084FC' : (arm === 1 ? '#38BDF8' : '#F472B6'),
        phase: Math.random() * Math.PI * 2
      };
    });

    function getSpaceLayout(t) {
      const sEase = 1 - Math.pow(1 - Math.min(1, sunArrival), 3);
      const mEase = 1 - Math.pow(1 - Math.min(1, moonArrival), 3);
      const eEase = 1 - Math.pow(1 - Math.min(1, earthBloom), 3);
      const oEase = 1 - Math.pow(1 - Math.min(1, orbitArrival), 3);
      const pEase = 1 - Math.pow(1 - Math.min(1, planetsArrival), 3);
      const gEase = 1 - Math.pow(1 - Math.min(1, galaxyArrival), 3);
      const nEase = 1 - Math.pow(1 - Math.min(1, mindArrival), 3);

      const compact = currentLevel >= 6 ? 0.84 : 1;
      const targetSunX = cx - sphereR * (currentLevel >= 6 ? 0.76 : 0.66);
      const targetSunY = cy - sphereR * (currentLevel >= 6 ? 0.72 : 0.64);
      const sunX = (w + 120) + (targetSunX - (w + 120)) * sEase;
      const sunY = (-120) + (targetSunY - (-120)) * sEase;
      const sunR = sphereR * (0.24 + 0.28 * sEase) * compact;

      const targetMoonX = cx + sphereR * (currentLevel >= 6 ? 0.78 : 0.74);
      const targetMoonY = cy - sphereR * (currentLevel >= 6 ? 0.68 : 0.60);
      const moonX = (-100) + (targetMoonX - (-100)) * mEase;
      const moonY = (-100) + (targetMoonY - (-100)) * mEase;
      const moonR = sphereR * (0.15 + 0.20 * mEase) * compact;

      const earthX = cx;
      const earthY = cy + sphereR * (currentLevel >= 6 ? 0.24 : 0.28);
      const earthR = sphereR * (currentLevel >= 4 ? (0.64 + 0.12 * eEase) : 0.64) * compact;

      const orbitRx = earthR * 1.42;
      const orbitRy = earthR * 0.48;
      const satAng = t * 0.65;
      const satX = earthX + Math.cos(satAng) * orbitRx;
      const satY = earthY + Math.sin(satAng) * orbitRy;
      const radAng = satAng + Math.PI;
      const radX = earthX + Math.cos(radAng) * orbitRx;
      const radY = earthY + Math.sin(radAng) * orbitRy;

      const marsTargetX = cx - sphereR * 0.86;
      const marsTargetY = cy + sphereR * 0.14;
      const marsX = (-90) + (marsTargetX - (-90)) * pEase;
      const marsY = marsTargetY;
      const marsR = sphereR * 0.22 * pEase;

      const saturnTargetX = cx + sphereR * 0.86;
      const saturnTargetY = cy + sphereR * 0.14;
      const saturnX = (w + 90) + (saturnTargetX - (w + 90)) * pEase;
      const saturnY = saturnTargetY;
      const saturnR = sphereR * 0.24 * pEase;

      const galX = cx;
      const galY = cy - sphereR * 0.34;
      const galR = sphereR * 0.68 * gEase;

      const mindX = cx;
      const mindY = cy - sphereR * 0.34;
      const mindR = sphereR * 0.56 * nEase;

      return {
        sunX, sunY, sunR, sEase,
        moonX, moonY, moonR, mEase,
        earthX, earthY, earthR, eEase,
        orbitRx, orbitRy, satX, satY, radX, radY, oEase,
        marsX, marsY, marsR, saturnX, saturnY, saturnR, pEase,
        galX, galY, galR, gEase,
        mindX, mindY, mindR, nEase
      };
    }
    function getZoneScreenPos(zone, t) {
      if (zone.id < 100) {
        if (currentLevel === 1) {
          return { x: cx + zone.nx * sphereR, y: cy + zone.ny * sphereR, r: sphereR * 0.26 };
        }
        const cornerX = zone.nx === 0 ? cx : (cx + Math.sign(zone.nx) * (w * 0.41));
        const cornerY = zone.ny === 0 ? (cy + sphereR * 0.96) : (zone.ny < 0 ? h * 0.14 : (cy + sphereR * 0.96));
        return { x: cornerX, y: cornerY, r: 22 };
      }

      const L = getSpaceLayout(t);
      if (zone.id < 200) return { x: L.sunX + zone.ox * L.sunR, y: L.sunY + zone.oy * L.sunR, r: L.sunR * 0.55 };
      if (zone.id < 300) return { x: L.moonX + zone.ox * L.moonR, y: L.moonY + zone.oy * L.moonR, r: L.moonR * 0.65 };
      if (zone.id < 400) return { x: L.earthX + zone.ox * L.earthR, y: L.earthY + zone.oy * L.earthR, r: L.earthR * 0.22 };
      if (zone.id === 401) return { x: L.satX, y: L.satY, r: 22 };
      if (zone.id === 402) return { x: L.radX, y: L.radY, r: 22 };
      if (zone.id === 501) return { x: L.marsX, y: L.marsY, r: L.marsR * 1.15 };
      if (zone.id === 502) return { x: L.saturnX, y: L.saturnY, r: L.saturnR * 1.2 };
      if (zone.id === 601) return { x: L.galX - L.galR * 0.42, y: L.galY - L.galR * 0.14, r: 24 };
      if (zone.id === 602) return { x: L.galX + L.galR * 0.42, y: L.galY + L.galR * 0.14, r: 24 };
      if (zone.id === 701) return { x: L.mindX - L.mindR * 0.36, y: L.mindY, r: 24 };
      if (zone.id === 702) return { x: L.mindX + L.mindR * 0.36, y: L.mindY, r: 24 };
      return null;
    }

    function getVisibleZones() {
      if (currentLevel === 1) return LEVEL1_ZONES;
      let list = [...SUN_ZONES];
      if (currentLevel >= 3) list = list.concat(MOON_ZONES);
      if (currentLevel >= 4) list = list.concat(EARTH_ZONES);
      if (currentLevel >= 5) list = list.concat(ORBIT_ZONES);
      if (currentLevel >= 6) list = list.concat(PLANET_ZONES);
      if (currentLevel >= 7) list = list.concat(GALAXY_ZONES);
      if (currentLevel >= 8) list = list.concat(MIND_ZONES, LEVEL1_ZONES);
      return list;
    }

    function getActiveCipher() {
      if (currentLevel === 1) return { seq: CIPHER_1, nextLvl: 2 };
      if (currentLevel === 2) return { seq: CIPHER_2, nextLvl: 3 };
      if (currentLevel === 3) return { seq: CIPHER_3, nextLvl: 4 };
      if (currentLevel === 4) return { seq: CIPHER_4, nextLvl: 5 };
      if (currentLevel === 5) return { seq: CIPHER_5, nextLvl: 6 };
      if (currentLevel === 6) return { seq: CIPHER_6, nextLvl: 7 };
      if (currentLevel === 7) return { seq: CIPHER_7, nextLvl: 8 };
      if (currentLevel === 8 && unlockedLevel < 9) return { seq: CIPHER_8, nextLvl: 9 };
      return null;
    }

    function getZoneAt(px, py, t) {
      if (isTransitioning) return null;
      const candidates = getVisibleZones();
      const activeC = getActiveCipher();
      const expectedId = activeC ? activeC.seq[cipherProgress] : null;
      let found = null, minD = 999;
      candidates.forEach(z => {
        const pos = getZoneScreenPos(z, t);
        if (!pos) return;
        const d = Math.hypot(px - pos.x, py - pos.y);
        const hitR = z.id === expectedId ? pos.r * 1.35 : pos.r;
        if (d < hitR && (z.id === expectedId || d < minD)) {
          minD = z.id === expectedId ? -1 : d;
          found = z;
        }
      });
      return found;
    }

    function advanceCipher(zone, pos) {
      const activeC = getActiveCipher();
      if (!activeC) return;
      const { seq, nextLvl } = activeC;

      if (zone.id === seq[cipherProgress]) {
        if (lastTapPos) {
          tethers.push({ x1: lastTapPos.x, y1: lastTapPos.y, x2: pos.x, y2: pos.y, rgb: zone.rgb });
        }
        lastTapPos = { x: pos.x, y: pos.y };
        cipherProgress = cipherProgress + 1;

        if (cipherProgress >= seq.length) {
          unlockedLevel = Math.max(unlockedLevel, nextLvl);
          setUnlockedLevel(nextLvl);
          updateNavUI();
          if (nextLvl <= 8) {
            setTimeout(() => switchLevel(nextLvl, true), 300);
          } else {
            cipherProgress = 0;
            tethers.length = 0;
          }
        }
      } else if (zone.id === seq[0]) {
        cipherProgress = 1;
        tethers.length = 0;
        lastTapPos = { x: pos.x, y: pos.y };
      } else {
        if (cipherProgress > 0) cipherErrorFlash = 1;
        cipherProgress = 0;
        tethers.length = 0;
        lastTapPos = null;
      }
    }

    canvas.addEventListener('pointerdown', (e) => {
      const rect = canvas.getBoundingClientRect();
      const nowT = performance.now() * 0.001;
      const zone = getZoneAt(e.clientX - rect.left, e.clientY - rect.top, nowT);
      if (!zone) return;

      zone.active = !zone.active;
      ensureZoneAudio(zone);
      updateNavUI();

      const pos = getZoneScreenPos(zone, nowT);
      if (pos) {
        waves.push({ x: pos.x, y: pos.y, maxR: Math.max(32, pos.r * 1.9), color: zone.rgb, life: 1, expanding: zone.active });
        advanceCipher(zone, pos);
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      hoverZone = getZoneAt(e.clientX - rect.left, e.clientY - rect.top, performance.now() * 0.001);
    });

    function drawCipherBlock(t, activeC, topY) {
      if (!activeC) return;
      const { seq } = activeC;
      const blockSize = 4;
      const blockIdx = Math.floor(cipherProgress / blockSize);
      const blockStart = blockIdx * blockSize;
      const blockSeq = seq.slice(blockStart, blockStart + blockSize);
      const totalBlocks = Math.ceil(seq.length / blockSize);

      const gap = 28;
      const startX = cx - ((blockSeq.length - 1) * gap) / 2;
      if (cipherErrorFlash > 0) cipherErrorFlash = Math.max(0, cipherErrorFlash - 0.04);

      ctx.save();
      if (totalBlocks > 1) {
        const dotGap = 10;
        const dotStart = cx - ((totalBlocks - 1) * dotGap) / 2;
        for (let b = 0; b < totalBlocks; b++) {
          ctx.fillStyle = b < blockIdx ? '#39FF14' : (b === blockIdx ? '#FFFFFF' : 'rgba(255,255,255,0.22)');
          ctx.beginPath();
          ctx.arc(dotStart + b * dotGap, topY - 13, b === blockIdx ? 2.4 : 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.strokeStyle = cipherErrorFlash > 0
        ? `rgba(255, 60, 80, ${(0.3 + cipherErrorFlash * 0.55).toFixed(2)})`
        : 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(startX, topY);
      ctx.lineTo(startX + (blockSeq.length - 1) * gap, topY);
      ctx.stroke();

      blockSeq.forEach((zoneId, idx) => {
        const globalIdx = blockStart + idx;
        const z = ALL_ZONES.find(item => item.id === zoneId);
        if (!z) return;
        const x = startX + idx * gap;
        const solved = globalIdx < cipherProgress;
        const isNext = globalIdx === cipherProgress;
        const r = solved ? 6.4 : (isNext ? 5.2 + (0.5 + 0.5 * Math.sin(t * 4.5)) * 1.4 : 4.2);

        ctx.save();
        ctx.translate(x, topY);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = solved ? '#FFFFFF' : `rgba(${z.rgb}, ${isNext ? 0.92 : 0.42})`;
        ctx.strokeStyle = `rgba(${z.rgb}, ${solved ? 1 : 0.78})`;
        ctx.lineWidth = solved ? 2 : 1.2;
        if (solved || isNext) { ctx.shadowColor = z.color; ctx.shadowBlur = solved ? 14 : 10; }
        ctx.beginPath();
        ctx.rect(-r * 0.75, -r * 0.75, r * 1.5, r * 1.5);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      if (currentLevel >= 4) {
        const targetZone = ALL_ZONES.find(item => item.id === seq[cipherProgress]);
        const targetPos = targetZone ? getZoneScreenPos(targetZone, t) : null;
        if (targetZone && targetPos) {
          const pulse = 0.5 + 0.5 * Math.sin(t * 5);
          ctx.strokeStyle = `rgba(${targetZone.rgb}, ${(0.35 + pulse * 0.45).toFixed(2)})`;
          ctx.lineWidth = 1.6;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(targetPos.x, targetPos.y, targetPos.r * (0.72 + pulse * 0.22), 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
      ctx.restore();
    }

    function drawLevel1(t, compressFactor) {
      let activeCount = 0;
      LEVEL1_ZONES.forEach(z => {
        z.energy += ((z.active ? 1 : 0) - z.energy) * 0.08;
        if (z.active) activeCount = activeCount + 1;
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

    function drawSatelliteEarth(t, L, bloom, sunEnergy, moonEnergy) {
      const { earthX, earthY, earthR } = L;
      ctx.save();

      const atmoGrad = ctx.createRadialGradient(earthX - earthR * 0.25, earthY - earthR * 0.25, earthR * 0.72, earthX, earthY, earthR * 1.24);
      atmoGrad.addColorStop(0, `rgba(50, 175, 255, ${(0.22 + bloom * 0.25 + sunEnergy * 0.1).toFixed(3)})`);
      atmoGrad.addColorStop(0.65, `rgba(20, 110, 220, ${(0.12 + bloom * 0.16).toFixed(3)})`);
      atmoGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = atmoGrad;
      ctx.beginPath();
      ctx.arc(earthX, earthY, earthR * 1.24, 0, Math.PI * 2);
      ctx.fill();

      if (bloom > 0.02) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(earthX, earthY, earthR, 0, Math.PI * 2);
        ctx.clip();

        const oceanGrad = ctx.createRadialGradient(earthX - earthR * 0.35, earthY - earthR * 0.35, earthR * 0.1, earthX, earthY, earthR * 1.15);
        oceanGrad.addColorStop(0, `rgba(18, 92, 168, ${(0.95 * bloom).toFixed(2)})`);
        oceanGrad.addColorStop(0.55, `rgba(9, 46, 98, ${(0.96 * bloom).toFixed(2)})`);
        oceanGrad.addColorStop(1, `rgba(3, 16, 42, ${(0.98 * bloom).toFixed(2)})`);
        ctx.fillStyle = oceanGrad;
        ctx.fillRect(earthX - earthR, earthY - earthR, earthR * 2, earthR * 2);

        const drift = Math.sin(t * 0.15) * earthR * 0.04;
        const blobs = [
          { x: 0.05, y: -0.45, rx: 0.34, ry: 0.20, rot: -0.2, col: `rgba(168, 134, 78, ${(0.72 * bloom).toFixed(2)})` },
          { x: -0.18, y: -0.18, rx: 0.30, ry: 0.24, rot: 0.3, col: `rgba(28, 128, 66, ${(0.85 * bloom).toFixed(2)})` },
          { x: 0.36, y: -0.24, rx: 0.32, ry: 0.25, rot: -0.35, col: `rgba(36, 152, 74, ${(0.84 * bloom).toFixed(2)})` },
          { x: -0.02, y: 0.22, rx: 0.28, ry: 0.26, rot: 0.15, col: `rgba(22, 118, 68, ${(0.88 * bloom).toFixed(2)})` },
          { x: 0.40, y: 0.22, rx: 0.28, ry: 0.34, rot: 0.25, col: `rgba(42, 146, 68, ${(0.82 * bloom).toFixed(2)})` },
          { x: -0.12, y: -0.68, rx: 0.36, ry: 0.16, rot: 0, col: `rgba(215, 245, 255, ${(0.82 * bloom).toFixed(2)})` }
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

        const cityX = earthX + 0.26 * earthR + drift;
        const cityY = earthY + 0.48 * earthR;
        const cityGlow = ctx.createRadialGradient(cityX, cityY, 1, cityX, cityY, earthR * 0.22);
        cityGlow.addColorStop(0, `rgba(255, 195, 70, ${(0.78 * bloom).toFixed(2)})`);
        cityGlow.addColorStop(1, 'rgba(255, 140, 0, 0)');
        ctx.fillStyle = cityGlow;
        ctx.beginPath();
        ctx.arc(cityX, cityY, earthR * 0.22, 0, Math.PI * 2);
        ctx.fill();

        const shade = ctx.createRadialGradient(earthX - earthR * 0.32, earthY - earthR * 0.32, earthR * 0.45, earthX, earthY, earthR);
        shade.addColorStop(0, 'rgba(0,0,0,0)');
        shade.addColorStop(1, `rgba(0, 6, 18, ${(0.62 * bloom).toFixed(2)})`);
        ctx.fillStyle = shade;
        ctx.fillRect(earthX - earthR, earthY - earthR, earthR * 2, earthR * 2);
        ctx.restore();
      }

      const eRot = t * 0.10;
      const eNodes = nodes.slice(0, 46).map(n => {
        const x1 = n.bx * Math.cos(eRot) - n.bz * Math.sin(eRot);
        const z1 = n.bz * Math.cos(eRot) + n.bx * Math.sin(eRot);
        const scale = 3.2 / (3.2 + z1);
        return { sx: earthX + x1 * earthR * scale, sy: earthY + n.by * earthR * scale };
      });

      const gridAlpha = currentLevel >= 4 ? 0.10 : (0.16 + sunEnergy * 0.10 + moonEnergy * 0.06);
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

      if (currentLevel >= 4 && bloom > 0.7) {
        EARTH_ZONES.forEach((z, idx) => {
          const zx = earthX + z.ox * earthR;
          const zy = earthY + z.oy * earthR;
          const isHover = hoverZone === z;
          const pulse = 0.5 + 0.5 * Math.sin(t * (z.active ? 5.5 : 2.4) + idx);

          const spotR = earthR * (0.15 + z.energy * 0.08);
          const sg = ctx.createRadialGradient(zx, zy, 1, zx, zy, spotR);
          sg.addColorStop(0, `rgba(${z.rgb}, ${(z.active ? 0.58 : 0.22).toFixed(2)})`);
          sg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(zx, zy, spotR, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = `rgba(${z.rgb}, ${(z.active ? 0.98 : (isHover ? 0.78 : 0.48)).toFixed(2)})`;
          ctx.lineWidth = z.active ? 2 : 1.15;
          if (z.active) { ctx.shadowColor = z.color; ctx.shadowBlur = 12; }
          ctx.beginPath();
          ctx.arc(zx, zy, earthR * (0.095 + z.energy * 0.03 + pulse * 0.01), 0, Math.PI * 2);
          ctx.stroke();
          ctx.shadowBlur = 0;

          ctx.fillStyle = z.active ? '#FFFFFF' : `rgba(${z.rgb}, 0.9)`;
          ctx.beginPath();
          ctx.arc(zx, zy, z.active ? 2.8 + pulse * 1.1 : 2.0, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      if (currentLevel >= 5 && L.oEase > 0.05) {
        ctx.save();
        ctx.strokeStyle = `rgba(0, 245, 255, ${(0.36 * L.oEase).toFixed(2)})`;
        ctx.lineWidth = 1.4;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.ellipse(earthX, earthY, L.orbitRx * L.oEase, L.orbitRy * L.oEase, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ORBIT_ZONES.forEach((z, idx) => {
          const pos = getZoneScreenPos(z, t);
          if (!pos) return;
          const pulse = 0.5 + 0.5 * Math.sin(t * (z.active ? 7 : 3) + idx);
          const halo = ctx.createRadialGradient(pos.x, pos.y, 1, pos.x, pos.y, 24);
          halo.addColorStop(0, `rgba(${z.rgb}, ${(z.active ? 0.72 : 0.35).toFixed(2)})`);
          halo.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 24, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = z.color;
          ctx.lineWidth = z.active ? 2.2 : 1.5;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 7 + z.energy * 4 + pulse * 1.5, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 3.2, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }
      ctx.restore();
    }

    function drawPlanetsGalaxyMind(t, L) {
      if (currentLevel >= 6 && L.pEase > 0.05) {
        const mz = PLANET_ZONES[0];
        ctx.save();
        const mGrad = ctx.createRadialGradient(L.marsX - L.marsR * 0.3, L.marsY - L.marsR * 0.3, 2, L.marsX, L.marsY, L.marsR * 1.35);
        mGrad.addColorStop(0, '#FF8A65');
        mGrad.addColorStop(0.55, '#E63900');
        mGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = mGrad;
        ctx.beginPath();
        ctx.arc(L.marsX, L.marsY, L.marsR * 1.35, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = mz.active ? '#FFFFFF' : mz.color;
        ctx.lineWidth = mz.active ? 2.4 : 1.4;
        ctx.beginPath();
        ctx.arc(L.marsX, L.marsY, L.marsR * (0.88 + mz.energy * 0.16), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        const sz = PLANET_ZONES[1];
        ctx.save();
        const sGrad = ctx.createRadialGradient(L.saturnX - L.saturnR * 0.3, L.saturnY - L.saturnR * 0.3, 2, L.saturnX, L.saturnY, L.saturnR * 1.2);
        sGrad.addColorStop(0, '#FEF08A');
        sGrad.addColorStop(0.6, '#CA8A04');
        sGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sGrad;
        ctx.beginPath();
        ctx.arc(L.saturnX, L.saturnY, L.saturnR * 1.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.translate(L.saturnX, L.saturnY);
        ctx.rotate(-0.32);
        ctx.strokeStyle = sz.active ? '#FFFFFF' : '#FDE047';
        ctx.lineWidth = sz.active ? 2.6 : 1.8;
        ctx.beginPath();
        ctx.ellipse(0, 0, L.saturnR * (1.65 + sz.energy * 0.2), L.saturnR * 0.44, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (currentLevel >= 7 && L.gEase > 0.05) {
        const gz = GALAXY_ZONES[0];
        const pz = GALAXY_ZONES[1];
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const gHalo = ctx.createRadialGradient(L.galX, L.galY, 4, L.galX, L.galY, L.galR * 1.15);
        gHalo.addColorStop(0, `rgba(192, 132, 252, ${(0.35 + gz.energy * 0.3).toFixed(2)})`);
        gHalo.addColorStop(0.6, 'rgba(56, 189, 248, 0.12)');
        gHalo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gHalo;
        ctx.beginPath();
        ctx.arc(L.galX, L.galY, L.galR * 1.15, 0, Math.PI * 2);
        ctx.fill();

        const spin = t * (0.35 + gz.energy * 0.45);
        GALAXY_STARS.forEach(st => {
          const a = st.angle + spin;
          const sx = L.galX + Math.cos(a) * st.dist * L.galR;
          const sy = L.galY + Math.sin(a) * st.dist * L.galR * 0.54;
          ctx.fillStyle = st.color;
          ctx.globalAlpha = 0.45 + 0.45 * Math.sin(t * 3 + st.phase);
          ctx.beginPath();
          ctx.arc(sx, sy, st.size * (1 + gz.energy * 0.35), 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;

        [gz, pz].forEach((z, idx) => {
          const pos = getZoneScreenPos(z, t);
          if (!pos) return;
          const pulse = 0.5 + 0.5 * Math.sin(t * (z.active ? 8 : 3.5) + idx);
          ctx.strokeStyle = z.active ? '#FFFFFF' : z.color;
          ctx.lineWidth = z.active ? 2.4 : 1.5;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 10 + z.energy * 5 + pulse * 2, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 3.5, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }

      if (currentLevel >= 8 && L.nEase > 0.05) {
        const tz = MIND_ZONES[0];
        const mz = MIND_ZONES[1];
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        ctx.strokeStyle = `rgba(255, 46, 147, ${(0.55 + mz.energy * 0.4).toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(L.mindX - L.mindR, L.mindY);
        ctx.quadraticCurveTo(L.mindX, L.mindY - L.mindR * 0.65, L.mindX + L.mindR, L.mindY);
        ctx.quadraticCurveTo(L.mindX, L.mindY + L.mindR * 0.65, L.mindX - L.mindR, L.mindY);
        ctx.stroke();

        const clockAng = t * (1.8 + tz.energy * 2.5);
        ctx.strokeStyle = '#FFD166';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(L.mindX, L.mindY);
        ctx.lineTo(L.mindX + Math.cos(clockAng) * L.mindR * 0.34, L.mindY + Math.sin(clockAng) * L.mindR * 0.34);
        ctx.stroke();

        [tz, mz].forEach((z, idx) => {
          const pos = getZoneScreenPos(z, t);
          if (!pos) return;
          const pulse = 0.5 + 0.5 * Math.sin(t * 6 + idx);
          ctx.strokeStyle = z.active ? '#FFFFFF' : z.color;
          ctx.lineWidth = z.active ? 2.5 : 1.6;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 11 + z.energy * 5 + pulse * 2, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 3.8, 0, Math.PI * 2);
          ctx.fill();
        });

        LEVEL1_ZONES.forEach((z, idx) => {
          const pos = getZoneScreenPos(z, t);
          if (!pos) return;
          const pulse = 0.5 + 0.5 * Math.sin(t * 4 + idx);
          ctx.strokeStyle = z.active ? '#FFFFFF' : z.color;
          ctx.lineWidth = z.active ? 2.2 : 1.3;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 9 + z.energy * 4 + pulse * 1.5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = z.color;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 3, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }
    }

    function drawSpaceScene(t, showMoon, showEarth) {
      if (sunArrival < 1) sunArrival = Math.min(1, sunArrival + 0.01);
      if (showMoon && moonArrival < 1) moonArrival = Math.min(1, moonArrival + 0.01);
      if (showEarth && earthBloom < 1) earthBloom = Math.min(1, earthBloom + 0.014);
      if (currentLevel >= 5 && orbitArrival < 1) orbitArrival = Math.min(1, orbitArrival + 0.015);
      if (currentLevel >= 6 && planetsArrival < 1) planetsArrival = Math.min(1, planetsArrival + 0.014);
      if (currentLevel >= 7 && galaxyArrival < 1) galaxyArrival = Math.min(1, galaxyArrival + 0.014);
      if (currentLevel >= 8 && mindArrival < 1) mindArrival = Math.min(1, mindArrival + 0.014);

      ALL_ZONES.forEach(z => { z.energy += ((z.active ? 1 : 0) - z.energy) * 0.08; });

      const sunEnergy = Math.max(SUN_ZONES[0].energy, SUN_ZONES[1].energy);
      const moonEnergy = showMoon ? Math.max(MOON_ZONES[0].energy, MOON_ZONES[1].energy) : 0;
      const L = getSpaceLayout(t);
      const { sunX, sunY, sunR, sEase, moonX, moonY, moonR, mEase, eEase } = L;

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

      drawSatelliteEarth(t, L, showEarth ? eEase : 0, sunEnergy, moonEnergy);
      drawPlanetsGalaxyMind(t, L);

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

      if (tethers.length > 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        tethers.forEach(tr => {
          ctx.strokeStyle = `rgba(${tr.rgb}, 0.48)`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(tr.x1, tr.y1);
          ctx.lineTo(tr.x2, tr.y2);
          ctx.stroke();
        });
        ctx.restore();
      }
    }

    function render(now) {
      if (!document.body.contains(canvas)) { ro.disconnect(); stopAll(); return; }
      const t = now * 0.001;
      syncAllVolumes();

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
        drawCipherBlock(t, getActiveCipher(), 28);
        drawLevel1(t, 1);
      } else {
        drawSpaceScene(t, currentLevel >= 3, currentLevel >= 4);
        const ready =
          (currentLevel === 2 && sunArrival >= 0.98) ||
          (currentLevel === 3 && moonArrival >= 0.98) ||
          (currentLevel === 4 && earthBloom >= 0.98) ||
          (currentLevel === 5 && orbitArrival >= 0.98) ||
          (currentLevel === 6 && planetsArrival >= 0.98) ||
          (currentLevel === 7 && galaxyArrival >= 0.98) ||
          (currentLevel >= 8 && mindArrival >= 0.98);
        if (ready) drawCipherBlock(t, getActiveCipher(), 28);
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
