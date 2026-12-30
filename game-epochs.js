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
      introVideo: 'epoch3/vid_intro.mp4',
      outroVideo: 'epoch3/vid_ep1_to_2.mp4',
      music: 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-audio' + SLASH + 'lucy_1.m4a',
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
      introVideo: null,
      outroVideo: 'epoch3/vid_ep2_to_3.mp4',
      music: 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-audio' + SLASH + 'lucy_2.m4a',
      stageHits: [11, 13, 15],
      canShoot: true,
      keeperSpeed: 2.05,
      keeperSize: 1.05,
      keeperAnim: ['keeper_idle.png', 'keeper_run.png'],
      keeperDive: 'keeper_dive.png',
      keeperHit: 'keeper_hit.png',
      birdAnim: ['bird_fly1.png', 'bird_fly2.png', 'bird_fly3.png', 'bird_fly2.png'],
      birdHit: 'bird_hit.png'
    },
    {
      id: 3,
      mode: 'dungeon',
      name: 'ЭПОХА III · ПЕЩЕРНЫЙ ЛАБИРИНТ',
      shortName: '3. Пещеры Люси',
      dir: 'epoch3',
      introVideo: null,
      outroVideo: null,
      music: 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-audio' + SLASH + 'lucy_3.m4a',
      rooms: [
        { bg: 'cave_bg1.jpg', mob: 'mob1.png', hit: 'mob1_hit.png', label: 'ПАУК', hp: 8, speed: 1.45, vidOut: 'vid_mob1_out.mp4', vidRun: 'vid_run5.mp4' },
        { bg: 'cave_bg2.jpg', mob: 'mob2.png', hit: 'mob2_hit.png', label: 'КОБРА', hp: 9, speed: 1.75, vidOut: 'vid_mob2_out.mp4', vidRun: 'vid_run2.mp4' },
        { bg: 'cave_bg3.jpg', mob: 'mob3.png', hit: 'mob3_hit.png', label: 'СКОРПИОН', hp: 10, speed: 2.0, vidOut: 'vid_mob3_out.mp4', vidRun: 'vid_run3.mp4' },
        { bg: 'cave_bg4.jpg', mob: 'mob4.png', hit: 'mob4_hit.png', label: 'ЖУК-НОСОРОГ', hp: 11, speed: 1.65, vidOut: 'vid_mob4_out.mp4', vidRun: 'vid_run4.mp4' },
        { bg: 'cave_bg5.jpg', mob: 'mob5.png', hit: 'mob5_hit.png', label: 'ПЕЩЕРНАЯ КРЫСА', hp: 12, speed: 2.3, vidOut: 'vid_mob5_out.mp4', vidRun: 'vid_run1.mp4' }
      ]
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

  let preloadPromise = null;
  function preloadAssets() {
    if (preloadPromise) return preloadPromise;
    const critical = [
      HERO_FILES.cover, HERO_FILES.idle, HERO_FILES.throwR, HERO_FILES.throwL,
      ...HERO_FILES.run, 'epoch1/bg_1.jpg', 'epoch1/keeper_idle.png', 'epoch1/bird_fly1.png'
    ];
    const all = [
      ...critical, HERO_FILES.taunt, HERO_FILES.win, HERO_FILES.stun, HERO_FILES.combo,
      ...HERO_FILES.leanL, ...HERO_FILES.leanR
    ];
    EPOCHS.forEach(ep => {
      if (ep.mode === 'build') {
        for (let i = 0; i < 4; i++) all.push(ep.dir + '/bg_' + i + '.jpg');
        [...ep.keeperAnim, ep.keeperDive, ep.keeperHit, ...ep.birdAnim, ep.birdHit].forEach(f => {
          all.push(ep.dir + '/' + f);
        });
      } else if (ep.mode === 'dungeon') {
        ep.rooms.forEach(r => {
          all.push(ep.dir + '/' + r.bg, ep.dir + '/' + r.mob, ep.dir + '/' + r.hit);
        });
      }
    });
    all.forEach(getImg);

    preloadPromise = Promise.all(
      critical.map(src => new Promise(res => {
        const im = getImg(src);
        if (im.complete) return res();
        im.onload = () => res();
        im.onerror = () => res();
      }))
    );
    return preloadPromise;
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
    gameAudio.volume = 0.30;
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
    const bgC = document.getElementById('bg-canvas');
    if (bgC) bgC.style.display = 'none';

    const readyPromise = preloadAssets();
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
        const label = isOpen ? ep.shortName : '🔒 ' + ep.shortName;
        return '<button class="ep-lvl-btn" data-idx="' + idx + '" data-open="' + (isOpen ? '1' : '0') + '" style="background:' + bg + ';color:' + color + ';border:' + border + ';border-radius:12px;padding:7px 12px;font-size:12px;font-weight:800;">' + label + '</button>';
      }).join('');
    }

    containerEl.innerHTML = `
      <div class="ep-wrap" style="position:relative;width:100%;height:100%;overflow:hidden;background:#0d0b14;user-select:none;-webkit-user-select:none;touch-action:none;">
        <canvas id="ep-canvas" style="display:block;width:100%;height:100%;"></canvas>
        <div style="position:absolute;top:10px;left:10px;right:10px;display:flex;justify-content:space-between;align-items:center;pointer-events:none;z-index:5;gap:6px;">
          <button id="ep-back" style="pointer-events:auto;background:rgba(15,18,28,0.78);color:#fff;border:1px solid rgba(255,255,255,0.2);border-radius:12px;padding:6px 10px;font-size:12px;font-weight:700;">← Игры</button>
          <div id="ep-hud" style="flex:1;background:rgba(15,18,28,0.78);border:1px solid rgba(245,176,65,0.35);border-radius:12px;padding:5px 8px;color:#f5b041;font-size:11px;font-weight:800;text-align:center;">ЭПОХА I</div>
          <button id="ep-pause" style="pointer-events:auto;background:rgba(15,18,28,0.78);color:#fff;border:1px solid rgba(255,255,255,0.2);border-radius:12px;padding:6px 10px;font-size:13px;">⏸</button>
          <button id="ep-mute" style="pointer-events:auto;background:rgba(15,18,28,0.78);color:#fff;border:1px solid rgba(255,255,255,0.2);border-radius:12px;padding:6px 10px;font-size:13px;">🔊</button>
        </div>

        <div id="ep-video-layer" style="display:none;position:absolute;inset:0;background:#000;z-index:15;flex-direction:column;align-items:center;justify-content:center;">
          <video id="ep-video" playsinline webkit-playsinline style="width:100%;height:100%;object-fit:cover;"></video>
          <button id="ep-skip-vid" style="position:absolute;bottom:24px;right:18px;background:rgba(15,18,28,0.72);color:#fff;border:1px solid rgba(255,255,255,0.3);border-radius:12px;padding:8px 16px;font-size:13px;font-weight:700;">Пропустить ⏭</button>
        </div>

        <div id="ep-pause-overlay" style="display:none;position:absolute;inset:0;background:rgba(10,10,18,0.86);flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;z-index:12;">
          <div style="color:#f5b041;font-size:26px;font-weight:900;margin-bottom:10px;">ПАУЗА</div>
          <div style="color:#cbd5e1;font-size:13px;margin-bottom:20px;">Игра приостановлена</div>
          <button id="ep-resume-btn" style="background:linear-gradient(135deg,#f5b041,#e67e22);color:#111;border:none;border-radius:16px;padding:13px 34px;font-size:16px;font-weight:900;margin-bottom:10px;">ПРОДОЛЖИТЬ</button>
          <button id="ep-menu-btn" style="background:rgba(255,255,255,0.12);color:#fff;border:1px solid rgba(255,255,255,0.2);border-radius:14px;padding:10px 24px;font-size:13px;font-weight:700;">Выбор уровня</button>
        </div>

        <div id="ep-wip-overlay" style="display:none;position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, rgba(35,28,55,0.92), rgba(10,10,18,0.97));flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;z-index:13;">
          <img src="${HERO_FILES.win}" style="width:140px;height:140px;object-fit:contain;margin-bottom:10px;" />
          <div style="color:#4ade80;font-size:12px;font-weight:800;letter-spacing:1.4px;margin-bottom:4px;">ПОБЕДА В ПЕЩЕРНОМ ЛАБИРИНТЕ!</div>
          <div style="color:#fff;font-size:22px;font-weight:900;margin-bottom:10px;">СЛЕДУЮЩИЕ УРОВНИ В ПРОЦЕССЕ</div>
          <div id="ep-wip-score" style="color:#f5b041;font-size:15px;font-weight:800;margin-bottom:18px;">Счёт: 0</div>
          <button id="ep-wip-menu" style="background:linear-gradient(135deg,#f5b041,#e67e22);color:#111;border:none;border-radius:16px;padding:13px 30px;font-size:15px;font-weight:900;">К ВЫБОРУ УРОВНЕЙ</button>
        </div>

        <div id="ep-start-overlay" style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, rgba(35,28,55,0.88), rgba(10,10,18,0.96));display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center;z-index:10;">
          <img src="${HERO_FILES.cover}" style="width:136px;height:136px;object-fit:contain;margin-bottom:8px;" />
          <div style="color:#f5b041;font-size:11px;font-weight:800;letter-spacing:1.5px;margin-bottom:4px;">BORA FM · ГАЛАКТИКА ЭПОХ</div>
          <div style="color:#fff;font-size:22px;font-weight:900;margin-bottom:8px;">ЛЮСИ: СТЕКЛЯННЫЙ ГОРОД</div>
          <div style="color:#cbd5e1;font-size:12px;line-height:1.42;max-width:300px;margin-bottom:12px;">
            <b>Левый стик</b> — бег и уклонение.<br>
            <b>Правый стик</b> — прицел и бросок (левая/правая рука).<br>
            <b>Комбо:</b> правый стик <b>вниз → вверх</b> для огненного супер-броска!<br>
            Сбивай низких летунов, абсурдные приколы и сталактиты!
          </div>
          <div style="color:#94a3b8;font-size:11px;font-weight:700;margin-bottom:6px;">ВЫБОР ОТКРЫТОГО УРОВНЯ:</div>
          <div id="ep-lvl-list" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:320px;margin-bottom:16px;">
            ${buildLevelButtonsHTML()}
          </div>
          <button id="ep-play-btn" style="background:linear-gradient(135deg,#f5b041,#e67e22);color:#111;border:none;border-radius:16px;padding:13px 34px;font-size:16px;font-weight:900;">ЗАГРУЗКА...</button>
        </div>
      </div>
    `;

    canvas = containerEl.querySelector('#ep-canvas');
    ctx = canvas.getContext('2d');
    const hudEl = containerEl.querySelector('#ep-hud');
    const overlay = containerEl.querySelector('#ep-start-overlay');
    const playBtn = containerEl.querySelector('#ep-play-btn');
    const muteBtn = containerEl.querySelector('#ep-mute');
    const pauseBtn = containerEl.querySelector('#ep-pause');
    const pauseOverlay = containerEl.querySelector('#ep-pause-overlay');
    const wipOverlay = containerEl.querySelector('#ep-wip-overlay');
    const wipScoreEl = containerEl.querySelector('#ep-wip-score');
    const lvlListEl = containerEl.querySelector('#ep-lvl-list');
    const videoLayer = containerEl.querySelector('#ep-video-layer');
    const videoEl = containerEl.querySelector('#ep-video');
    const skipVidBtn = containerEl.querySelector('#ep-skip-vid');

    let isAssetsReady = false;
    readyPromise.then(() => {
      isAssetsReady = true;
      if (playBtn) playBtn.textContent = 'В БОЙ!';
    });

        let videoQueue = [];
    let onVideoQueueDone = null;
    let isClosingVideo = false;

    function playVideoSequence(urls, doneCb) {
      const list = (urls || []).filter(Boolean);
      if (!list.length) {
        if (doneCb) doneCb();
        return;
      }
      isClosingVideo = false;
      videoQueue = list.slice();
      onVideoQueueDone = doneCb || function () {};
      state.pausedForVideo = true;
      videoLayer.style.display = 'flex';
      playNextVideoInQueue();
    }

    function playNextVideoInQueue() {
      if (isClosingVideo) return;
      if (!videoQueue.length) {
        finishVideoSequence();
        return;
      }
      const nextUrl = videoQueue.shift();
      videoEl.muted = !isMusicOn;
      videoEl.preload = 'auto';
      videoEl.src = nextUrl;
      videoEl.load();

      const p = videoEl.play();
      if (p && p.catch) {
        p.catch(() => {
          videoEl.muted = true;
          videoEl.play().catch(() => {
            addPopup(0.5, 0.5, 'НЕТ ДОСТУПА К ВИДЕО: ' + nextUrl, '#f87171');
            playNextVideoInQueue();
          });
        });
      }
    }

    function finishVideoSequence() {
      if (isClosingVideo) return;
      isClosingVideo = true;
      videoQueue = [];
      videoEl.onended = null;
      videoEl.onerror = null;
      videoEl.pause();
      videoEl.removeAttribute('src');
      videoEl.load();
      videoLayer.style.display = 'none';
      state.pausedForVideo = false;

      videoEl.onended = () => playNextVideoInQueue();
      videoEl.onerror = () => {
        if (!isClosingVideo) playNextVideoInQueue();
      };

      const cb = onVideoQueueDone;
      onVideoQueueDone = null;
      if (cb) cb();
    }

    videoEl.onended = () => playNextVideoInQueue();
    videoEl.onerror = () => {
      if (!isClosingVideo) {
        addPopup(0.5, 0.5, 'ФАЙЛ НЕ НАЙДЕН: ' + (videoEl.getAttribute('src') || ''), '#f87171');
        playNextVideoInQueue();
      }
    };
    skipVidBtn.onclick = () => finishVideoSequence();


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

    function setPaused(val) {
      state.pausedByUser = val;
      pauseOverlay.style.display = val ? 'flex' : 'none';
      pauseBtn.textContent = val ? '▶' : '⏸';
      if (gameAudio) {
        if (val) gameAudio.pause();
        else if (isMusicOn && !state.pausedForVideo) gameAudio.play().catch(() => {});
      }
    }

    pauseBtn.onclick = () => {
      if (!state.running || state.pausedForVideo) return;
      setPaused(!state.pausedByUser);
    };
    containerEl.querySelector('#ep-resume-btn').onclick = () => setPaused(false);
    containerEl.querySelector('#ep-menu-btn').onclick = () => {
      setPaused(false);
      state.running = false;
      stopMusic();
      lvlListEl.innerHTML = buildLevelButtonsHTML();
      bindLevelButtons();
      overlay.style.display = 'flex';
    };
    containerEl.querySelector('#ep-wip-menu').onclick = () => {
      wipOverlay.style.display = 'none';
      state.running = false;
      stopMusic();
      lvlListEl.innerHTML = buildLevelButtonsHTML();
      bindLevelButtons();
      overlay.style.display = 'flex';
    };

    containerEl.querySelector('#ep-back').onclick = () => {
      unmount();
      onExit();
    };

    muteBtn.onclick = () => {
      isMusicOn = !isMusicOn;
      muteBtn.textContent = isMusicOn ? '🔊' : '🔇';
      videoEl.muted = !isMusicOn;
      if (gameAudio) {
        if (isMusicOn && !state.pausedByUser) gameAudio.play().catch(() => {});
        else gameAudio.pause();
      }
    };

    let W = 360, H = 640;
    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const isDesktop = window.innerWidth > 600;
      const dpr = isDesktop ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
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
      pausedForVideo: false,
      pausedByUser: false,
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
        y: 0.27,
        vx: 0.0028,
        hitTimer: 0,
        spawnTimer: 160,
        animTime: 0
      },
      absurdItem: {
        active: false,
        x: 1.15,
        y: 0.35,
        vx: -0.0025,
        emoji: '🍌',
        label: 'БАНАН УДАЧИ!',
        timer: 280
      },
      dungeon: {
        roomIdx: 0,
        mobMaxHp: 8,
        mobHp: 8,
        mobX: 0.5,
        mobDir: 1,
        mobHurtTimer: 0,
        shootCooldown: 170,
        stalactiteRespawn: 0,
        stalactite: { active: true, x: 0.5, y: 0.14, falling: false, vy: 0 }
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

    function setupDungeonRoom(rIdx) {
      const ep = EPOCHS[state.epochIdx];
      state.dungeon.roomIdx = rIdx % ep.rooms.length;
      const room = ep.rooms[state.dungeon.roomIdx];
      state.dungeon.mobMaxHp = room.hp || 8;
      state.dungeon.mobHp = state.dungeon.mobMaxHp;
      state.dungeon.mobX = 0.5;
      state.dungeon.mobDir = Math.random() < 0.5 ? 1 : -1;
      state.dungeon.mobHurtTimer = 0;
      state.dungeon.shootCooldown = 165;
      state.dungeon.stalactiteRespawn = 0;
      const stX = 0.28 + Math.random() * 0.44;
      state.dungeon.stalactite = { active: true, x: stX, y: 0.14, falling: false, vy: 0 };
      state.projectiles = [];
      state.enemyShots = [];
      addPopup(0.5, 0.36, 'ЗАЛ ' + (state.dungeon.roomIdx + 1) + '/5: ' + room.label, '#f5b041');
    }

    function throwStone(aimDx, aimDy, isCombo) {
      if (state.pausedForVideo || state.pausedByUser) return;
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

      const ep = EPOCHS[state.epochIdx];
      if (ep.mode === 'build' && state.keeper.hitTimer <= 0 && state.keeper.diveTimer <= 0 && Math.random() < 0.72) {
        state.keeper.diveTimer = 28;
        state.keeper.diveDir = (h.x + vx * 22) > state.keeper.x ? 1 : -1;
      }
    }

    canvas.addEventListener('touchstart', e => {
      e.preventDefault();
      if (!state.running || state.pausedForVideo || state.pausedByUser) return;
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
      if (!state.running || state.pausedForVideo || state.pausedByUser) return;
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

    function startEpoch(idx, playIntro) {
      state.epochIdx = idx % EPOCHS.length;
      state.stage = 1;
      state.hits = 0;
      state.projectiles = [];
      state.enemyShots = [];
      const ep = EPOCHS[state.epochIdx];
      unlockLevel(ep.id);

      const beginGameplay = () => {
        startMusic(ep.music);
        if (ep.mode === 'dungeon') {
          setupDungeonRoom(0);
        } else {
          addPopup(0.5, 0.42, ep.name, '#f5b041');
        }
      };

      if (playIntro && ep.introVideo) {
        stopMusic();
        playVideoSequence([ep.introVideo], beginGameplay);
      } else {
        beginGameplay();
      }
    }

    playBtn.onclick = () => {
      const go = () => {
        overlay.style.display = 'none';
        state.running = true;
        startEpoch(selectedEpochIdx, true);
      };
      if (isAssetsReady) go();
      else readyPromise.then(go);
    };

    function damageDungeonMob(dmg, labelText) {
      const ep = EPOCHS[state.epochIdx];
      const d = state.dungeon;
      const room = ep.rooms[d.roomIdx];
      d.mobHp = Math.max(0, d.mobHp - dmg);
      d.mobHurtTimer = 34;
      state.shake = dmg >= 3 ? 12 : 7;
      state.score += 150 * dmg;
      playSfx('block');
      addParticles(d.mobX, 0.46, '#f5b041', 18);
      addPopup(d.mobX, 0.38, labelText, '#fde047');

      if (d.mobHp <= 0) {
        state.projectiles = [];
        state.enemyShots = [];
        state.hero.winAnim = 40;
        playSfx('stageup');
        stopMusic();
        const vidOutUrl = ep.dir + '/' + room.vidOut;
        const vidRunUrl = ep.dir + '/' + room.vidRun;
        playVideoSequence([vidOutUrl, vidRunUrl], () => {
          if (d.roomIdx + 1 < ep.rooms.length) {
            startMusic(ep.music);
            setupDungeonRoom(d.roomIdx + 1);
          } else {
            state.running = false;
            wipScoreEl.textContent = 'Набрано очков: ' + state.score;
            wipOverlay.style.display = 'flex';
          }
        });
      }
    }
    function update() {
      if (!state.running || state.pausedForVideo || state.pausedByUser) return;
      const ep = EPOCHS[state.epochIdx];
      const h = state.hero;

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

      // === РЕЖИМ 2: ПЕЩЕРНЫЙ ЛАБИРИНТ (ЭПОХА III) ===
      if (ep.mode === 'dungeon') {
        const d = state.dungeon;
        const room = ep.rooms[d.roomIdx];
        if (d.mobHurtTimer > 0) d.mobHurtTimer--;
        d.mobX += d.mobDir * 0.0028 * room.speed;
        if (d.mobX > 0.74) { d.mobX = 0.74; d.mobDir = -1; }
        if (d.mobX < 0.26) { d.mobX = 0.26; d.mobDir = 1; }

        if (!d.stalactite.active) {
          d.stalactiteRespawn++;
          if (d.stalactiteRespawn >= 360) {
            d.stalactiteRespawn = 0;
            d.stalactite = { active: true, x: 0.24 + Math.random() * 0.52, y: 0.14, falling: false, vy: 0 };
            addPopup(d.stalactite.x, 0.18, 'НОВЫЙ СТАЛАКТИТ!', '#7dd3fc');
          }
        }

        d.shootCooldown--;
        if (d.shootCooldown <= 0 && d.mobHurtTimer <= 0) {
          d.shootCooldown = Math.max(115, 210 - d.roomIdx * 20);
          const dx = (h.x - d.mobX) * 0.013;
          state.enemyShots.push({ x: d.mobX, y: 0.48, vx: dx, vy: 0.0072 });
        }

        const st = d.stalactite;
        if (st.active && st.falling) {
          st.vy += 0.0014;
          st.y += st.vy;
          if (st.y >= 0.44) {
            st.active = false;
            st.falling = false;
            addParticles(st.x, 0.46, '#94a3b8', 22);
            if (Math.abs(st.x - d.mobX) < 0.17) {
              damageDungeonMob(3, 'ОБВАЛ! -3 УРОНА!');
            } else {
              playSfx('block');
              addPopup(st.x, 0.44, 'МИМО!', '#cbd5e1');
            }
          }
        }

        for (let i = state.projectiles.length - 1; i >= 0; i--) {
          const p = state.projectiles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.scale = Math.max(0.38, 0.38 + (p.y - 0.15) * 0.95);

          if (p.y <= 0.51 && p.y >= 0.41 && Math.abs(p.x - d.mobX) < 0.11) {
            const dmg = p.combo ? 2 : 1;
            state.projectiles.splice(i, 1);
            damageDungeonMob(dmg, p.combo ? 'СУПЕР-УДАР! -2' : 'ПОПАЛ! (' + Math.max(0, d.mobHp - dmg) + '/' + d.mobMaxHp + ')');
            continue;
          }

          if (st.active && !st.falling && p.y <= 0.20 && Math.abs(p.x - st.x) < 0.09) {
            st.falling = true;
            st.vy = 0.006;
            playSfx('glass');
            addParticles(st.x, st.y, '#38bdf8', 14);
            addPopup(st.x, st.y + 0.05, 'СТАЛАКТИТ ПАДАЕТ!', '#38bdf8');
            state.projectiles.splice(i, 1);
            continue;
          }

          if (p.y < 0.06 || p.x < -0.1 || p.x > 1.1) {
            state.projectiles.splice(i, 1);
          }
        }

        for (let i = state.enemyShots.length - 1; i >= 0; i--) {
          const s = state.enemyShots[i];
          s.x += s.vx;
          s.y += s.vy;
          if (Math.abs(s.x - h.x) < 0.08 && Math.abs(s.y - h.y) < 0.06) {
            h.stunTimer = 65;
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
          pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.14; pt.life--;
          if (pt.life <= 0) state.particles.splice(i, 1);
        }
        for (let i = state.popups.length - 1; i >= 0; i--) {
          state.popups[i].y -= 0.7; state.popups[i].life--;
          if (state.popups[i].life <= 0) state.popups.splice(i, 1);
        }

        hudEl.textContent = 'ПЕЩЕРА ' + (d.roomIdx + 1) + '/5 · ' + room.label + ' (' + d.mobHp + '/' + d.mobMaxHp + ')';
        return;
      }

      // === РЕЖИМ 1: СТЕКЛЯННЫЙ ГОРОД (ЭПОХИ I И II) ===
      const goalHits = ep.stageHits[state.stage - 1];
      const k = state.keeper;
      const b = state.bird;
      const ab = state.absurdItem;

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

      // Низко летящая птица на 2-м плане (y = 0.25 .. 0.31)
      if (!b.active) {
        b.spawnTimer--;
        if (b.spawnTimer <= 0) {
          b.active = true;
          b.hitTimer = 0;
          const fromLeft = Math.random() < 0.5;
          b.x = fromLeft ? -0.12 : 1.12;
          b.y = 0.25 + Math.random() * 0.06;
          b.vx = fromLeft ? 0.0028 : -0.0028;
        }
      } else {
        b.animTime += 0.16;
        if (b.hitTimer > 0) {
          b.hitTimer--;
          b.y += 0.0045;
          if (b.hitTimer <= 0) {
            b.active = false;
            b.spawnTimer = 320;
          }
        } else {
          b.x += b.vx;
          b.y += Math.sin(b.animTime * 0.8) * 0.0014;
          if (b.x < -0.2 || b.x > 1.2) {
            b.active = false;
            b.spawnTimer = 280;
          }
        }
      }

      // Абсурдный предмет на 2-м плане
      if (!ab.active) {
        ab.timer--;
        if (ab.timer <= 0) {
          const items = [
            { emoji: '🍌', label: 'БАНАН УДАЧИ! +2 КАМНЯ' },
            { emoji: '🛞', label: 'КАМЕННОЕ КОЛЕСО! +250' },
            { emoji: '👑', label: 'КОРОНА СБЕЖАЛА! +250' },
            { emoji: '🦴', label: 'КОСТЬ МАМОНТА! +250' }
          ];
          const pick = items[Math.floor(Math.random() * items.length)];
          const fromLeft = Math.random() < 0.5;
          ab.active = true;
          ab.emoji = pick.emoji;
          ab.label = pick.label;
          ab.x = fromLeft ? -0.1 : 1.1;
          ab.y = 0.35 + Math.random() * 0.05;
          ab.vx = fromLeft ? 0.0025 : -0.0025;
        }
      } else {
        ab.x += ab.vx;
        if (ab.x < -0.15 || ab.x > 1.15) {
          ab.active = false;
          ab.timer = 380;
        }
      }

      for (let i = state.projectiles.length - 1; i >= 0; i--) {
        const p = state.projectiles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.scale = Math.max(0.38, 0.38 + (p.y - 0.15) * 0.95);

        if (b.active && b.hitTimer <= 0 && Math.abs(p.x - b.x) < 0.13 && Math.abs(p.y - b.y) < 0.10) {
          b.hitTimer = 55;
          state.resonanceTimer = 600;
          h.stones = 2;
          h.winAnim = 36;
          state.score += 300;
          state.shake = 7;
          playSfx('bird');
          addParticles(b.x, b.y, '#f5b041', 18);
          addPopup(b.x, b.y, 'СБИЛ ЛЕТУНА! ×3!', '#f5b041');
          state.projectiles.splice(i, 1);
          continue;
        }

        if (ab.active && Math.abs(p.x - ab.x) < 0.10 && Math.abs(p.y - ab.y) < 0.08) {
          ab.active = false;
          ab.timer = 400;
          h.stones = 2;
          state.score += 250;
          playSfx('bird');
          addParticles(ab.x, ab.y, '#fde047', 14);
          addPopup(ab.x, ab.y, ab.label, '#fde047');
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
              if (ep.outroVideo) {
                stopMusic();
                playVideoSequence([ep.outroVideo], () => startEpoch(nextIdx, false));
              } else {
                startEpoch(nextIdx, false);
              }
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
        pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.14; pt.life--;
        if (pt.life <= 0) state.particles.splice(i, 1);
      }
      for (let i = state.popups.length - 1; i >= 0; i--) {
        state.popups[i].y -= 0.7; state.popups[i].life--;
        if (state.popups[i].life <= 0) state.popups.splice(i, 1);
      }

      const goalNow = EPOCHS[state.epochIdx].stageHits[state.stage - 1];
      const resTag = state.resonanceTimer > 0 ? ' · 🔥×3' : '';
      hudEl.textContent = EPOCHS[state.epochIdx].name + ' · СТАДИЯ ' + state.stage + '/3 (' + Math.min(state.hits, goalNow) + '/' + goalNow + ')' + resTag;
    }

    function draw() {
      if (!ctx) return;
      const ep = EPOCHS[state.epochIdx];
      ctx.save();
      if (state.shake > 0) {
        ctx.translate((Math.random() - 0.5) * state.shake, (Math.random() - 0.5) * state.shake);
      }

      if (ep.mode === 'dungeon') {
        const d = state.dungeon;
        const room = ep.rooms[d.roomIdx];
        const bgImg = getImg(ep.dir + '/' + room.bg);
        if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
          ctx.drawImage(bgImg, 0, 0, W, H);
        } else {
          ctx.fillStyle = '#0f0c18';
          ctx.fillRect(0, 0, W, H);
        }

        const st = d.stalactite;
        if (st.active) {
          const sx = st.x * W;
         
          const sy = st.y * H;
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(sx - 16, sy - 22);
          ctx.lineTo(sx + 16, sy - 22);
          ctx.lineTo(sx, sy + 28);
          ctx.closePath();
          ctx.fillStyle = '#7dd3fc';
          ctx.fill();
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        }

        const mFile = d.mobHurtTimer > 0 ? room.hit : room.mob;
        const mImg = getImg(ep.dir + '/' + mFile);
        if (mImg && mImg.complete) {
          const mw = W * 0.30;
          const bounce = d.mobHurtTimer > 0 ? -Math.sin((d.mobHurtTimer / 34) * Math.PI) * 18 : Math.sin(Date.now() * 0.008) * 4;
          ctx.save();
          ctx.translate(d.mobX * W, 0.47 * H + bounce);
          if (d.mobDir < 0) ctx.scale(-1, 1);
          ctx.drawImage(mImg, -mw * 0.5, -mw * 0.65, mw, mw);
          ctx.restore();
        }

        const barW = 86;
        const barH = 8;
        const bx = d.mobX * W - barW * 0.5;
        const by = 0.29 * H;
        ctx.fillStyle = 'rgba(0,0,0,0.65)';
        ctx.fillRect(bx - 2, by - 2, barW + 4, barH + 4);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(bx, by, barW * (d.mobHp / d.mobMaxHp), barH);
      } else {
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
            const bw = W * 0.30;
            ctx.save();
            ctx.translate(b.x * W, b.y * H);
            if (b.vx < 0) ctx.scale(-1, 1);
            ctx.drawImage(bImg, -bw * 0.5, -bw * 0.5, bw, bw);
            ctx.restore();
          }
        }

        const ab = state.absurdItem;
        if (ab.active) {
          ctx.save();
          ctx.translate(ab.x * W, ab.y * H);
          ctx.rotate(Math.sin(Date.now() * 0.008) * 0.35);
          ctx.font = '28px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(ab.emoji, 0, 0);
          ctx.restore();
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
        if (idx === 0) {
          ctx.fillStyle = 'rgba(56,189,248,0.55)';
        } else {
          ctx.fillStyle = st.pulledDown ? 'rgba(249,115,22,0.8)' : 'rgba(245,176,65,0.65)';
        }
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
    const bgC = document.getElementById('bg-canvas');
    if (bgC) bgC.style.display = '';
    if (containerEl) containerEl.innerHTML = '';
  }

  window.BoraEpochsGame = { mount, unmount };
})();
