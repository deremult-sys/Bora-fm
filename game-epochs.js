(function () {
  'use strict';

  const SLASH = '/';
  const AUDIO_USER = 'deremult-sys';
  const STORAGE_KEY = 'bora_epochs_unlocked_v1';

  function getUnlockedLevel() {
    try {
      const v = parseInt(localStorage.getItem(STORAGE_KEY) || '1', 10);
      return isNaN(v) || v < 1 ? 1 : v;
    } catch (_) {
      return 1;
    }
  }

  function unlockLevel(lvl) {
    try {
      const cur = getUnlockedLevel();
      if (lvl > cur) localStorage.setItem(STORAGE_KEY, String(lvl));
    } catch (_) {}
  }

  const EPOCHS = [
    {
      id: 1,
      mode: 'build',
      name: 'ЭПОХА I · ПОЛЯНА ЛЮСИ',
      shortName: '1. Поляна Люси',
      dir: 'epoch1',
      music: 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-audio' + SLASH + 'game1.m4a',
      stageHits: [8, 10, 12],
      canShoot: false,
      keeperSpeed: 1.55,
      keeperSize: 1.0,
      keeperAnim: ['keeper_idle.png', 'keeper_idle.png'],
      keeperDive: 'keeper_dive.png',
      keeperHit: 'keeper_hit.png',
      birdAnim: ['bird_fly1.png', 'bird_fly2.png', 'bird_fly3.png', 'bird_fly2.png'],
      birdHit: 'bird_hit.png'
    },
    {
      id: 2,
      mode: 'build',
      name: 'ЭПОХА II · ДРЕВНИЙ ЕГИПЕТ',
      shortName: '2. Древний Египет',
      dir: 'epoch2',
      music: 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-audio' + SLASH + 'game2.m4a',
      stageHits: [11, 13, 15],
      canShoot: true,
      keeperSpeed: 2.05,
      keeperSize: 1.05,
      keeperAnim: ['keeper_idle.png', 'keeper_run.png'],
      keeperDive: 'keeper_dive.png',
      keeperHit: 'keeper_hit.png',
      birdAnim: ['bird_fly1.png', 'bird_fly2.png', 'bird_fly3.png', 'bird_fly2.png'],
      birdHit: 'bird_hit.png'
    }
  ];

  const HERO_FILES = {
    cover: 'epoch1/hero_cover.png',
    idle: 'epoch1/hero_idle.png',
    taunt: 'epoch1/hero_taunt.png',
    win: 'epoch1/hero_win.png',
    stun: 'epoch1/hero_stun.png',
    run: ['epoch1/hero_run1.png', 'epoch1/hero_run2.png', 'epoch1/hero_run3.png', 'epoch1/hero_run4.png'],
    leanL: ['epoch1/hero_lean_l1.png', 'epoch1/hero_lean_l2.png'],
    leanR: ['epoch1/hero_lean_r1.png', 'epoch1/hero_lean_r2.png'],
    throwR: 'epoch1/hero_throw.png',
    throwL: 'epoch1/hero_throw_l.png',
    combo: 'epoch1/hero_combo.png'
  };

  let containerEl = null;
  let canvas = null;
  let ctx = null;
  let rafId = null;
  let gameAudio = null;
  let sfxCtx = null;
  let isMusicOn = true;

  const imgCache = {};
  function getImg(src) {
    if (!imgCache[src]) {
      const im = new Image();
      im.src = src;
      imgCache[src] = im;
    }
    return imgCache[src];
  }

  function preloadAssets() {
    [
      HERO_FILES.cover, HERO_FILES.idle, HERO_FILES.taunt, HERO_FILES.win, HERO_FILES.stun,
      HERO_FILES.throwR, HERO_FILES.throwL, HERO_FILES.combo,
      ...HERO_FILES.run, ...HERO_FILES.leanL, ...HERO_FILES.leanR
    ].forEach(getImg);

    EPOCHS.forEach(ep => {
      for (let i = 0; i < 4; i++) getImg(ep.dir + '/bg_' + i + '.jpg');
      [...ep.keeperAnim, ep.keeperDive, ep.keeperHit, ...ep.birdAnim, ep.birdHit].forEach(f => {
        getImg(ep.dir + '/' + f);
      });
    });
  }

  function playSfx(type) {
    if (!isMusicOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!sfxCtx) sfxCtx = new AC();
      if (sfxCtx.state === 'suspended') sfxCtx.resume();
      const now = sfxCtx.currentTime;
      const osc = sfxCtx.createOscillator();
      const gain = sfxCtx.createGain();
      osc.connect(gain);
      gain.connect(sfxCtx.destination);

      if (type === 'throw') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(580, now + 0.14);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now); osc.stop(now + 0.16);
      } else if (type === 'combo') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(920, now + 0.22);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now); osc.stop(now + 0.24);
      } else if (type === 'glass') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(980, now);
        osc.frequency.exponentialRampToValueAtTime(1640, now + 0.18);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now); osc.stop(now + 0.2);
      } else if (type === 'block') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(170, now);
        osc.frequency.exponentialRampToValueAtTime(85, now + 0.15);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now); osc.stop(now + 0.16);
      } else if (type === 'bird') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(740, now);
        osc.frequency.setValueAtTime(1120, now + 0.07);
        osc.frequency.setValueAtTime(1480, now + 0.14);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now); osc.stop(now + 0.28);
      } else if (type === 'stageup') {
        osc.type = 'triangle';
        [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => osc.frequency.setValueAtTime(f, now + idx * 0.08));
        gain.gain.setValueAtTime(0.24, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        osc.start(now); osc.stop(now + 0.42);
      } else if (type === 'hurt') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.linearRampToValueAtTime(70, now + 0.22);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now); osc.stop(now + 0.24);
      }
    } catch (_) {}
  }

  function startMusic(url) {
    stopMusic();
    if (!url) return;
    gameAudio = new Audio(url);
    gameAudio.loop = true;
    gameAudio.preload = 'auto';
    gameAudio.volume = 0.32;
    if (isMusicOn) gameAudio.play().catch(() => {});
  }

  function stopMusic() {
    if (gameAudio) {
      gameAudio.pause();
      gameAudio.src = '';
      gameAudio = null;
    }
  }

  function mount(targetEl, options) {
    unmount();
    containerEl = targetEl;
    preloadAssets();

    const onExit = (options && options.onExit) || function () {};
    let selectedEpochIdx = 0;

    function buildLevelButtonsHTML() {
      const unlocked = getUnlockedLevel();
      return EPOCHS.map((ep, idx) => {
        const isOpen = ep.id <= unlocked;
        const active = idx === selectedEpochIdx;
        const bg = !isOpen
          ? 'rgba(255,255,255,0.06)'
          : (active ? 'linear-gradient(135deg,#f5b041,#e67e22)' : 'rgba(255,255,255,0.14)');
        const color = !isOpen ? '#64748b' : (active ? '#111' : '#fff');
        const border = active ? '2px solid #fde047' : '1px solid rgba(255,255,255,0.18)';
        const label = isOpen ? ep.shortName : `🔒 ${ep.shortName}`;
        return `<button class="ep-lvl-btn" data-idx="${idx}" data-open="${isOpen ? '1' : '0'}" style="background:${bg};color:${color};border:${border};border-radius:12px;padding:7px 12px;font-size:12px;font-weight:800;cursor:${isOpen ? 'pointer' : 'default'};">${label}</button>`;
      }).join('');
    }

    containerEl.innerHTML = `
      <div class="ep-wrap" style="position:relative;width:100%;height:100%;overflow:hidden;background:#0d0b14;user-select:none;-webkit-user-select:none;touch-action:none;">
        <canvas id="ep-canvas" style="display:block;width:100%;height:100%;"></canvas>
        <div style="position:absolute;top:10px;left:10px;right:10px;display:flex;justify-content:space-between;align-items:center;pointer-events:none;z-index:5;">
          <button id="ep-back" style="pointer-events:auto;background:rgba(15,18,28,0.75);color:#fff;border:1px solid rgba(255,255,255,0.2);border-radius:12px;padding:6px 12px;font-size:13px;font-weight:700;">← Игры</button>
          <div id="ep-hud" style="background:rgba(15,18,28,0.75);border:1px solid rgba(245,176,65,0.35);border-radius:12px;padding:5px 12px;color:#f5b041;font-size:12px;font-weight:800;text-align:center;">ЭПОХА I</div>
          <button id="ep-mute" style="pointer-events:auto;background:rgba(15,18,28,0.75);color:#fff;border:1px solid rgba(255,255,255,0.2);border-radius:12px;padding:6px 10px;font-size:14px;">🔊</button>
        </div>
        <div id="ep-start-overlay" style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, rgba(35,28,55,0.88), rgba(10,10,18,0.96));display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center;z-index:10;">
          <img src="${HERO_FILES.cover}" style="width:136px;height:136px;object-fit:contain;margin-bottom:8px;" />
          <div style="color:#f5b041;font-size:11px;font-weight:800;letter-spacing:1.5px;margin-bottom:4px;">BORA FM · ГАЛАКТИКА ЭПОХ</div>
          <div style="color:#fff;font-size:22px;font-weight:900;margin-bottom:8px;">ЛЮСИ: СТЕКЛЯННЫЙ ГОРОД</div>
          <div style="color:#cbd5e1;font-size:12px;line-height:1.42;max-width:300px;margin-bottom:12px;">
            <b>Левый стик</b> — бег и уклонение.<br>
            <b>Правый стик</b> — прицел и бросок (левая/правая рука).<br>
            <b>Комбо:</b> правый стик <b>вниз → вверх</b> для огненного супер-броска!<br>
            Сбивай летунов в небе для <b>×3 резонанса</b>.
          </div>
          <div style="color:#94a3b8;font-size:11px;font-weight:700;margin-bottom:6px;">ВЫБОР ОТКРЫТОГО УРОВНЯ:</div>
          <div id="ep-lvl-list" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:320px;margin-bottom:16px;">
            ${buildLevelButtonsHTML()}
          </div>
          <button id="ep-play-btn" style="background:linear-gradient(135deg,#f5b041,#e67e22);color:#111;border:none;border-radius:16px;padding:13px 34px;font-size:16px;font-weight:900;">В БОЙ!</button>
        </div>
      </div>
    `;

    canvas = containerEl.querySelector('#ep-canvas');
    ctx = canvas.getContext('2d');
    const hudEl = containerEl.querySelector('#ep-hud');
    const overlay = containerEl.querySelector('#ep-start-overlay');
    const muteBtn = containerEl.querySelector('#ep-mute');
    const lvlListEl = containerEl.querySelector('#ep-lvl-list');

    function bindLevelButtons() {
      lvlListEl.querySelectorAll('.ep-lvl-btn').forEach(btn => {
        btn.onclick = () => {
          if (btn.getAttribute('data-open') !== '1') return;
          selectedEpochIdx = parseInt(btn.getAttribute('data-idx'), 10) || 0;
          lvlListEl.innerHTML = buildLevelButtonsHTML();
          bindLevelButtons();
        };
      });
    }
    bindLevelButtons();

    containerEl.querySelector('#ep-back').onclick = () => {
      unmount();
      onExit();
    };

    muteBtn.onclick = () => {
      isMusicOn = !isMusicOn;
      muteBtn.textContent = isMusicOn ? '🔊' : '🔇';
      if (gameAudio) {
        if (isMusicOn) gameAudio.play().catch(() => {});
        else gameAudio.pause();
      }
    };

    let W = 360, H = 640;
    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = rect.width || 360;
      H = rect.height || 640;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    const state = {
      running: false,
      epochIdx: 0,
      stage: 1,
      hits: 0,
      score: 0,
      resonanceTimer: 0,
      flashAlpha: 0,
      shake: 0,
      hero: {
        x: 0.5,
        y: 0.78,
        vx: 0,
        stones: 2,
        nextHand: 'R',
        rechargeTimer: 0,
        throwAnim: 0,
        throwType: 'R',
        winAnim: 0,
        idleTimer: 0,
        stunTimer: 0,
        animTime: 0
      },
      keeper: {
        x: 0.5,
        dir: 1,
        diveTimer: 0,
        diveDir: 0,
        hitTimer: 0,
        shootCooldown: 240,
        animTime: 0
      },
      bird: {
        active: false,
        x: -0.15,
        y: 0.16,
        vx: 0.0032,
        hitTimer: 0,
        spawnTimer: 480,
        animTime: 0
      },
      projectiles: [],
      enemyShots: [],
      particles: [],
      popups: []
    };

    const sticks = {
      left: { id: null, sx: 0, sy: 0, cx: 0, cy: 0, dx: 0, dy: 0 },
      right: { id: null, sx: 0, sy: 0, cx: 0, cy: 0, dx: 0, dy: 0, pulledDown: false }
    };

    function addParticles(nx, ny, color, count) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 1.5 + Math.random() * 4.5;
        state.particles.push({
          x: nx * W,
          y: ny * H,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.5,
          life: 26 + Math.random() * 16,
          maxLife: 42,
          size: 3 + Math.random() * 5,
          color
        });
      }
    }

    function addPopup(nx, ny, text, color) {
      state.popups.push({ x: nx * W, y: ny * H, text, color: color || '#fff', life: 55 });
    }

    function throwStone(aimDx, aimDy, isCombo) {
      const h = state.hero;
      if (h.stunTimer > 0) return;
      if (isCombo && h.stones < 2) isCombo = false;
      if (h.stones <= 0) return;

      const used = isCombo ? 2 : 1;
      h.stones -= used;
      h.throwAnim = 24;
      h.idleTimer = 0;

      if (isCombo) {
        h.throwType = 'COMBO';
      } else {
        h.throwType = h.nextHand;
        h.nextHand = h.nextHand === 'R' ? 'L' : 'R';
      }

      const angle = Math.atan2(aimDy, aimDx);
      const vx = Math.cos(angle) * 0.011;
      const vy = Math.min(-0.013, Math.sin(angle) * 0.017);

      state.projectiles.push({
        x: h.x + (h.throwType === 'L' ? -0.03 : 0.03),
        y: h.y - 0.05,
        vx,
        vy,
        combo: isCombo,
        scale: 1.0
      });

      playSfx(isCombo ? 'combo' : 'throw');

      if (state.keeper.hitTimer <= 0 && state.keeper.diveTimer <= 0 && Math.random() < 0.72) {
        state.keeper.diveTimer = 28;
        state.keeper.diveDir = (h.x + vx * 22) > state.keeper.x ? 1 : -1;
      }
    }

    canvas.addEventListener('touchstart', e => {
      e.preventDefault();
      if (!state.running) return;
      const rect = canvas.getBoundingClientRect();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        const tx = t.clientX - rect.left;
        const ty = t.clientY - rect.top;
        if (tx < W * 0.5 && sticks.left.id === null) {
          sticks.left = { id: t.identifier, sx: tx, sy: ty, cx: tx, cy: ty, dx: 0, dy: 0 };
        } else if (tx >= W * 0.5 && sticks.right.id === null) {
          sticks.right = { id: t.identifier, sx: tx, sy: ty, cx: tx, cy: ty, dx: 0, dy: 0, pulledDown: false };
        }
      }
    }, { passive: false });

    canvas.addEventListener('touchmove', e => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        const tx = t.clientX - rect.left;
        const ty = t.clientY - rect.top;
        if (t.identifier === sticks.left.id) {
          const maxR = 46;
          let dx = tx - sticks.left.sx;
          let dy = ty - sticks.left.sy;
          const dist = Math.hypot(dx, dy);
          if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
          sticks.left.cx = sticks.left.sx + dx;
          sticks.left.cy = sticks.left.sy + dy;
          sticks.left.dx = dx / maxR;
          sticks.left.dy = dy / maxR;
        } else if (t.identifier === sticks.right.id) {
          const maxR = 52;
          let dx = tx - sticks.right.sx;
          let dy = ty - sticks.right.sy;
          const dist = Math.hypot(dx, dy);
          if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
          sticks.right.cx = sticks.right.sx + dx;
          sticks.right.cy = sticks.right.sy + dy;
          sticks.right.dx = dx / maxR;
          sticks.right.dy = dy / maxR;
          if (sticks.right.dy > 0.45) sticks.right.pulledDown = true;
        }
      }
    }, { passive: false });

    function endTouch(e) {
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.identifier === sticks.left.id) {
          sticks.left.id = null;
          sticks.left.dx = 0;
          sticks.left.dy = 0;
        } else if (t.identifier === sticks.right.id) {
          if (sticks.right.dy < -0.25 || Math.abs(sticks.right.dx) > 0.25) {
            const aimY = Math.min(-0.35, sticks.right.dy);
            throwStone(sticks.right.dx * 0.85, aimY, sticks.right.pulledDown);
          }
          sticks.right.id = null;
          sticks.right.dx = 0;
          sticks.right.dy = 0;
          sticks.right.pulledDown = false;
        }
      }
    }
    canvas.addEventListener('touchend', endTouch);
    canvas.addEventListener('touchcancel', endTouch);

    let mouseDown = false;
    canvas.addEventListener('mousedown', e => {
      if (!state.running) return;
      mouseDown = true;
      const rect = canvas.getBoundingClientRect();
      const tx = e.clientX - rect.left;
      const ty = e.clientY - rect.top;
      sticks.right = { id: 'mouse', sx: tx, sy: ty, cx: tx, cy: ty, dx: 0, dy: 0, pulledDown: false };
    });
    window.addEventListener('mousemove', e => {
      if (!mouseDown) return;
      const rect = canvas.getBoundingClientRect();
      const tx = e.clientX - rect.left;
      const ty = e.clientY - rect.top;
      const maxR = 52;
      let dx = tx - sticks.right.sx;
      let dy = ty - sticks.right.sy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
      sticks.right.cx = sticks.right.sx + dx;
      sticks.right.cy = sticks.right.sy + dy;
      sticks.right.dx = dx / maxR;
      sticks.right.dy = dy / maxR;
      if (sticks.right.dy > 0.45) sticks.right.pulledDown = true;
    });
    window.addEventListener('mouseup', () => {
      if (!mouseDown) return;
      mouseDown = false;
      if (sticks.right.dy < -0.2 || Math.abs(sticks.right.dx) > 0.2) {
        throwStone(sticks.right.dx * 0.85, Math.min(-0.35, sticks.right.dy), sticks.right.pulledDown);
      }
      sticks.right.id = null;
      sticks.right.dx = 0;
      sticks.right.dy = 0;
      sticks.right.pulledDown = false;
    });

    function startEpoch(idx) {
      state.epochIdx = idx % EPOCHS.length;
      state.stage = 1;
      state.hits = 0;
      state.projectiles = [];
      state.enemyShots = [];
      const ep = EPOCHS[state.epochIdx];
      unlockLevel(ep.id);
      startMusic(ep.music);
      addPopup(0.5, 0.42, ep.name, '#f5b041');
    }

    containerEl.querySelector('#ep-play-btn').onclick = () => {
      overlay.style.display = 'none';
      state.running = true;
      startEpoch(selectedEpochIdx);
    };

    function update() {
      if (!state.running) return;
      const ep = EPOCHS[state.epochIdx];
      const goalHits = ep.stageHits[state.stage - 1];
      const h = state.hero;
      const k = state.keeper;
      const b = state.bird;

      if (state.resonanceTimer > 0) state.resonanceTimer--;
      if (state.flashAlpha > 0) state.flashAlpha = Math.max(0, state.flashAlpha - 0.035);
      if (state.shake > 0) state.shake = Math.max(0, state.shake - 0.5);

      if (h.stones < 2) {
        h.rechargeTimer++;
        if (h.rechargeTimer >= 95) {
          h.stones++;
          h.rechargeTimer = 0;
        }
      } else {
        h.rechargeTimer = 0;
      }

      if (h.throwAnim > 0) h.throwAnim--;
      if (h.winAnim > 0) h.winAnim--;
      if (h.stunTimer > 0) h.stunTimer--;

      if (h.stunTimer <= 0) {
        const moveX = sticks.left.dx;
        const moveY = sticks.left.dy;
        h.vx = moveX * 0.0085;
        h.x = Math.max(0.14, Math.min(0.86, h.x + h.vx));
        h.y = Math.max(0.68, Math.min(0.86, h.y + moveY * 0.0055));
        if (Math.abs(moveX) > 0.12 || Math.abs(moveY) > 0.12) {
          h.animTime += 0.24;
          h.idleTimer = 0;
        } else {
          h.animTime = 0;
          h.idleTimer++;
        }
      }

      k.animTime += 0.12;
      if (k.hitTimer > 0) {
        k.hitTimer--;
      } else if (k.diveTimer > 0) {
        k.diveTimer--;
        k.x = Math.max(0.22, Math.min(0.78, k.x + k.diveDir * 0.008));
      } else {
        k.x += k.dir * 0.0032 * ep.keeperSpeed;
        if (k.x > 0.74) { k.x = 0.74; k.dir = -1; }
        if (k.x < 0.26) { k.x = 0.26; k.dir = 1; }
      }

      if (ep.canShoot) {
        k.shootCooldown--;
        if (k.shootCooldown <= 0 && k.hitTimer <= 0) {
          k.shootCooldown = Math.max(150, 290 - state.epochIdx * 40 - state.stage * 20);
          const dx = (h.x - k.x) * 0.012;
          state.enemyShots.push({ x: k.x, y: 0.49, vx: dx, vy: 0.0065 });
        }
      }

      if (!b.active) {
        b.spawnTimer--;
        if (b.spawnTimer <= 0) {
          b.active = true;
          b.hitTimer = 0;
          const fromLeft = Math.random() < 0.5;
          b.x = fromLeft ? -0.12 : 1.12;
          b.y = 0.14 + Math.random() * 0.08;
          b.vx = fromLeft ? 0.0036 : -0.0036;
        }
      } else {
        b.animTime += 0.16;
        if (b.hitTimer > 0) {
          b.hitTimer--;
          b.y += 0.004;
          if (b.hitTimer <= 0) {
            b.active = false;
            b.spawnTimer = 650;
          }
        } else {
          b.x += b.vx;
          b.y += Math.sin(b.animTime * 0.8) * 0.0012;
          if (b.x < -0.2 || b.x > 1.2) {
            b.active = false;
            b.spawnTimer = 520;
          }
        }
      }

      for (let i = state.projectiles.length - 1; i >= 0; i--) {
        const p = state.projectiles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.scale = Math.max(0.38, 0.38 + (p.y - 0.15) * 0.95);

        if (b.active && b.hitTimer <= 0 && Math.abs(p.x - b.x) < 0.09 && Math.abs(p.y - b.y) < 0.07) {
          b.hitTimer = 55;
          state.resonanceTimer = 600;
          h.stones = 2;
          h.winAnim = 36;
          state.score += 300;
          state.shake = 7;
          playSfx('bird');
          addParticles(b.x, b.y, '#f5b041', 18);
          addPopup(b.x, b.y, 'РЕЗОНАНС ×3!', '#f5b041');
          state.projectiles.splice(i, 1);
          continue;
        }

        if (p.y <= 0.50 && p.y >= 0.43 && k.hitTimer <= 0) {
          const blockW = k.diveTimer > 0 ? 0.14 : 0.095;
          if (Math.abs(p.x - k.x) < blockW) {
            if (p.combo) {
              k.hitTimer = 75;
              k.diveTimer = 0;
              state.shake = 8;
              playSfx('block');
              addParticles(k.x, 0.47, '#ff9f43', 16);
              addPopup(k.x, 0.42, 'ПРОБИЛ БЛОК!', '#ff9f43');
            } else {
              playSfx('block');
              addParticles(p.x, p.y, '#94a3b8', 10);
              addPopup(p.x, 0.43, 'СЕЙВ!', '#cbd5e1');
              state.projectiles.splice(i, 1);
              continue;
            }
          }
        }

        if (p.y <= 0.33) {
          const mult = (state.resonanceTimer > 0 ? 3 : 1) * (p.combo ? 2 : 1);
          state.hits += mult;
          state.score += 100 * mult;
          state.shake = p.combo ? 10 : 5;
          playSfx('glass');
          addParticles(p.x, 0.28, '#38bdf8', 16);
          addParticles(p.x, 0.28, '#f5b041', 10);
          addPopup(p.x, 0.26, '+' + mult + ' СТЕКЛО', '#7dd3fc');
          state.projectiles.splice(i, 1);

          if (state.hits >= goalHits) {
            state.hits = 0;
            state.flashAlpha = 0.85;
            h.winAnim = 48;
            playSfx('stageup');
            if (state.stage < 3) {
              state.stage++;
              addPopup(0.5, 0.32, 'ГОРОД ПРЕОБРАЗИЛСЯ! (' + state.stage + '/3)', '#fde047');
            } else {
              const nextIdx = (state.epochIdx + 1) % EPOCHS.length;
              unlockLevel(EPOCHS[nextIdx].id);
              addPopup(0.5, 0.32, 'ЭПОХА ОТКРЫТА!', '#4ade80');
              startEpoch(nextIdx);
            }
          }
          continue;
        }

        if (p.y < 0.05 || p.x < -0.1 || p.x > 1.1) {
          state.projectiles.splice(i, 1);
        }
      }

      for (let i = state.enemyShots.length - 1; i >= 0; i--) {
        const s = state.enemyShots[i];
        s.x += s.vx;
        s.y += s.vy;
        if (Math.abs(s.x - h.x) < 0.08 && Math.abs(s.y - h.y) < 0.06) {
          h.stunTimer = 70;
          state.shake = 7;
          playSfx('hurt');
          addParticles(h.x, h.y, '#ef4444', 14);
          addPopup(h.x, h.y - 0.08, 'ОГЛУШЁН!', '#f87171');
          state.enemyShots.splice(i, 1);
          continue;
        }
        if (s.y > 1.05) state.enemyShots.splice(i, 1);
      }

      for (let i = state.particles.length - 1; i >= 0; i--) {
        const pt = state.particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vy += 0.14;
        pt.life--;
        if (pt.life <= 0) state.particles.splice(i, 1);
      }
      for (let i = state.popups.length - 1; i >= 0; i--) {
        state.popups[i].y -= 0.7;
        state.popups[i].life--;
        if (state.popups[i].life <= 0) state.popups.splice(i, 1);
      }

      const goalNow = EPOCHS[state.epochIdx].stageHits[state.stage - 1];
      const resTag = state.resonanceTimer > 0 ? ' · 🔥×3' : '';
      hudEl.textContent = `${EPOCHS[state.epochIdx].name} · СТАДИЯ ${state.stage}/3 (${Math.min(state.hits, goalNow)}/${goalNow})${resTag}`;
    }

    function draw() {
      if (!ctx) return;
      const ep = EPOCHS[state.epochIdx];
      ctx.save();
      if (state.shake > 0) {
        ctx.translate((Math.random() - 0.5) * state.shake, (Math.random() - 0.5) * state.shake);
      }

      const bgImg = getImg(ep.dir + '/bg_' + state.stage + '.jpg');
      if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
        ctx.drawImage(bgImg, 0, 0, W, H);
      } else {
        ctx.fillStyle = '#14121f';
        ctx.fillRect(0, 0, W, H);
      }

      const b = state.bird;
      if (b.active) {
        const bFile = b.hitTimer > 0 ? ep.birdHit : ep.birdAnim[Math.floor(b.animTime) % ep.birdAnim.length];
        const bImg = getImg(ep.dir + '/' + bFile);
        if (bImg && bImg.complete) {
          const bw = W * 0.24;
          ctx.save();
          ctx.translate(b.x * W, b.y * H);
          if (b.vx < 0) ctx.scale(-1, 1);
          ctx.drawImage(bImg, -bw * 0.5, -bw * 0.5, bw, bw);
          ctx.restore();
        }
      }

      const k = state.keeper;
      let kFile = ep.keeperAnim[Math.floor(k.animTime) % ep.keeperAnim.length];
      if (k.hitTimer > 0) kFile = ep.keeperHit;
      else if (k.diveTimer > 0) kFile = ep.keeperDive;
      const kImg = getImg(ep.dir + '/' + kFile);
      if (kImg && kImg.complete) {
        const kw = W * 0.27 * ep.keeperSize;
        ctx.save();
        ctx.translate(k.x * W, 0.48 * H);
        if (k.diveTimer > 0 && k.diveDir < 0) ctx.scale(-1, 1);
        ctx.drawImage(kImg, -kw * 0.5, -kw * 0.65, kw, kw);
        ctx.restore();
      }

      state.enemyShots.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, 10, 0, Math.PI * 2);
        ctx.fillStyle = '#ef4444';
        ctx.fill();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      state.projectiles.forEach(p => {
        const r = (p.combo ? 16 : 11) * p.scale;
        ctx.beginPath();
        ctx.arc(p.x * W, p.y * H, r * 1.65, 0, Math.PI * 2);
        ctx.fillStyle = p.combo ? 'rgba(239, 68, 68, 0.32)' : 'rgba(253, 224, 71, 0.28)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x * W, p.y * H, r, 0, Math.PI * 2);
        ctx.fillStyle = p.combo ? '#f97316' : '#f5b041';
        ctx.fill();
      });

      // 6. Полная 16-кадровая 3D-анимация Люси
      const h = state.hero;
      let hFile = HERO_FILES.idle;
      if (h.stunTimer > 0) {
        hFile = HERO_FILES.stun;
      } else if (h.throwAnim > 0) {
        if (h.throwType === 'COMBO') hFile = HERO_FILES.combo;
        else if (h.throwType === 'L') hFile = HERO_FILES.throwL;
        else hFile = HERO_FILES.throwR;
      } else if (h.winAnim > 0) {
        hFile = HERO_FILES.win;
      } else if (h.animTime > 0) {
        if (sticks.left.dx < -0.35) {
          hFile = HERO_FILES.leanL[Math.floor(h.animTime) % HERO_FILES.leanL.length];
        } else if (sticks.left.dx > 0.35) {
          hFile = HERO_FILES.leanR[Math.floor(h.animTime) % HERO_FILES.leanR.length];
        } else {
          hFile = HERO_FILES.run[Math.floor(h.animTime) % HERO_FILES.run.length];
        }
      } else if (h.idleTimer > 160 && Math.floor(h.idleTimer / 45) % 3 === 0) {
        hFile = HERO_FILES.taunt;
      }

      const hImg = getImg(hFile);
      if (hImg && hImg.complete && hImg.naturalWidth > 0) {
        const hw = W * 0.35;
        let jumpOffset = 0;
        if (h.throwAnim > 0) jumpOffset = -Math.sin((h.throwAnim / 24) * Math.PI) * 26;
        else if (h.winAnim > 0) jumpOffset = -Math.abs(Math.sin((h.winAnim / 12) * Math.PI)) * 18;
        ctx.save();
        if (h.stunTimer > 0 && Math.floor(h.stunTimer / 4) % 2 === 0) ctx.globalAlpha = 0.55;
        ctx.drawImage(hImg, h.x * W - hw * 0.5, h.y * H - hw * 0.65 + jumpOffset, hw, hw);
        ctx.restore();
      }

      for (let i = 0; i < 2; i++) {
        ctx.beginPath();
        ctx.arc(h.x * W + (i === 0 ? -16 : 16), h.y * H + W * 0.13, 6, 0, Math.PI * 2);
        ctx.fillStyle = i < h.stones ? '#f5b041' : 'rgba(255,255,255,0.2)';
        ctx.fill();
      }

      if (sticks.right.id !== null && (Math.abs(sticks.right.dx) > 0.1 || Math.abs(sticks.right.dy) > 0.1)) {
        ctx.save();
        ctx.strokeStyle = sticks.right.pulledDown ? '#f97316' : 'rgba(245,176,65,0.75)';
        ctx.lineWidth = sticks.right.pulledDown ? 4 : 2.5;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(h.x * W, h.y * H - 30);
        ctx.lineTo(h.x * W + sticks.right.dx * W * 0.45, h.y * H + Math.min(-0.2, sticks.right.dy) * H * 0.55);
        ctx.stroke();
        ctx.restore();
      }

      [sticks.left, sticks.right].forEach((st, idx) => {
        if (st.id === null) return;
        ctx.save();
        ctx.beginPath();
        ctx.arc(st.sx, st.sy, 44, 0, Math.PI * 2);
        ctx.strokeStyle = idx === 1 && st.pulledDown ? 'rgba(249,115,22,0.7)' : 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(st.cx, st.cy, 18, 0, Math.PI * 2);
        ctx.fillStyle = idx === 0 ? 'rgba(56,189,248,0.55)' : (st.pulledDown ? 'rgba(249,115,22,0.8)' : 'rgba(245,176,65,0.65)');
        ctx.fill();
        ctx.restore();
      });

      state.particles.forEach(pt => {
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x - pt.size * 0.5, pt.y - pt.size * 0.5, pt.size, pt.size);
      });
      ctx.globalAlpha = 1;

      state.popups.forEach(pp => {
        ctx.font = '900 15px -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.85)';
        ctx.strokeText(pp.text, pp.x, pp.y);
        ctx.fillStyle = pp.color;
        ctx.fillText(pp.text, pp.x, pp.y);
      });

      if (state.flashAlpha > 0) {
        ctx.fillStyle = `rgba(253, 224, 71, ${state.flashAlpha})`;
        ctx.fillRect(0, 0, W, H);
      }

      ctx.restore();
    }

    function loop() {
      update();
      draw();
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);
  }

  function unmount() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    stopMusic();
    if (containerEl) containerEl.innerHTML = '';
  }

  window.BoraEpochsGame = { mount, unmount };
})();
