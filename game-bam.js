/* ==========================================================================
   BORA FM — Игра «БАМ: Небесный сброд» (game-bam.js)
   - Два пингвина (Синий тяжёлый и Золотой парящий): перетаскивание + тап сброса
   - Ограниченный запас яиц в духе автомата СССР + гнёзда внизу (часть подо льдом)
   - Живая погода: порывистый ветер, снегопад, полоса густого тумана, льдины
   - Летающая абсурдная штука (жаба / чудики 8 эпох) с 8 хаотичными реакциями!
   ========================================================================== */

(() => {
  'use strict';

  const SLASH = String.fromCharCode(47);
  const AUDIO_USER = 'deremult-sys';
  const GAME_MUSIC_URL = 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-audio' + SLASH + 'game-luca.m4a';

  const LEVELS = [
    {
      num: 1,
      name: 'Эпоха 1: Антарктида 1820',
      bgTop: '#04142B',
      bgBot: '#0B2F54',
      accent: '#00F5FF',
      absurdEmoji: '🐸',
      absurdName: 'Космо-жаба',
      eggsTotal: 8,
      nests: [
        { rx: 0.28, iced: false },
        { rx: 0.72, iced: false }
      ],
      windMax: 1.4,
      hasFog: false,
      iceBlockers: 0
    },
    {
      num: 2,
      name: 'Эпоха 2: Южный полюс 1911',
      bgTop: '#061B38',
      bgBot: '#103B66',
      accent: '#58D68D',
      absurdEmoji: '🦖',
      absurdName: 'Птеро-почтальон',
      eggsTotal: 9,
      nests: [
        { rx: 0.22, iced: false },
        { rx: 0.50, iced: true },
        { rx: 0.78, iced: false }
      ],
      windMax: 2.1,
      hasFog: false,
      iceBlockers: 1
    },
    {
      num: 3,
      name: 'Эпоха 3: Полярный туман 1928',
      bgTop: '#091833',
      bgBot: '#1A3259',
      accent: '#FFD166',
      absurdEmoji: '🫖',
      absurdName: 'Крылатый самовар',
      eggsTotal: 10,
      nests: [
        { rx: 0.20, iced: true },
        { rx: 0.50, iced: false },
        { rx: 0.80, iced: true }
      ],
      windMax: 2.5,
      hasFog: true,
      iceBlockers: 1
    },
    {
      num: 4,
      name: 'Эпоха 4: Станция «Восток» 1957',
      bgTop: '#0A122E',
      bgBot: '#1D2954',
      accent: '#C084FC',
      absurdEmoji: '🗿',
      absurdName: 'Сфинкс в панамке',
      eggsTotal: 11,
      nests: [
        { rx: 0.18, iced: false },
        { rx: 0.40, iced: true },
        { rx: 0.62, iced: true },
        { rx: 0.84, iced: false }
      ],
      windMax: 3.1,
      hasFog: true,
      iceBlockers: 2
    },
    {
      num: 5,
      name: 'Эпоха 5: Ледяной шторм 1970',
      bgTop: '#051E2B',
      bgBot: '#0D3E4D',
      accent: '#00F5D4',
      absurdEmoji: '📯',
      absurdName: 'Викинг на роге',
      eggsTotal: 12,
      nests: [
        { rx: 0.16, iced: true },
        { rx: 0.39, iced: true },
        { rx: 0.61, iced: false },
        { rx: 0.84, iced: true }
      ],
      windMax: 3.5,
      hasFog: true,
      iceBlockers: 2
    },
    {
      num: 6,
      name: 'Эпоха 6: Полярная ночь 1989',
      bgTop: '#07091F',
      bgBot: '#171D47',
      accent: '#FF4D6D',
      absurdEmoji: '⚗️',
      absurdName: 'Бегущая реторта',
      eggsTotal: 12,
      nests: [
        { rx: 0.16, iced: true },
        { rx: 0.39, iced: true },
        { rx: 0.61, iced: true },
        { rx: 0.84, iced: true }
      ],
      windMax: 3.8,
      hasFog: true,
      iceBlockers: 3
    },
    {
      num: 7,
      name: 'Эпоха 7: Озеро Восток 2012',
      bgTop: '#041826',
      bgBot: '#0A364F',
      accent: '#38BDF8',
      absurdEmoji: '🚂',
      absurdName: 'Дирижабль-утюг',
      eggsTotal: 13,
      nests: [
        { rx: 0.15, iced: true },
        { rx: 0.38, iced: true },
        { rx: 0.62, iced: true },
        { rx: 0.85, iced: true }
      ],
      windMax: 4.1,
      hasFog: true,
      iceBlockers: 3
    },
    {
      num: 8,
      name: 'Эпоха 8: База будущего 2030+',
      bgTop: '#0B0624',
      bgBot: '#211254',
      accent: '#F5B041',
      absurdEmoji: '📦',
      absurdName: 'Кот Шрёдингера',
      eggsTotal: 14,
      nests: [
        { rx: 0.14, iced: true },
        { rx: 0.32, iced: true },
        { rx: 0.50, iced: true },
        { rx: 0.68, iced: true },
        { rx: 0.86, iced: true }
      ],
      windMax: 4.4,
      hasFog: true,
      iceBlockers: 3
    }
  ];

  let animId = null;
  let gameAudio = null;
  let sfxCtx = null;
  let isSoundOn = true;

  function stopGame() {
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
    if (gameAudio) {
      gameAudio.pause();
    }
  }

  function playSfx(type) {
    if (!isSoundOn) return;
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

      if (type === 'drop') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(240, now + 0.18);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (type === 'nest') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.06);
        osc.frequency.setValueAtTime(1046.5, now + 0.12);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        osc.start(now);
        osc.stop(now + 0.32);
      } else if (type === 'ice_break') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(95, now + 0.14);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === 'bam') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.exponentialRampToValueAtTime(620, now + 0.12);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.28);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.29);
        osc.start(now);
        osc.stop(now + 0.29);
      } else if (type === 'miss') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(170, now);
        osc.frequency.linearRampToValueAtTime(110, now + 0.16);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
        osc.start(now);
        osc.stop(now + 0.17);
      }
    } catch (_) {}
  }

  function mount(container, onBackToMenu) {
    stopGame();
    if (!container) return;
    container.textContent = '';

    const wrap = document.createElement('div');
    wrap.style.cssText = [
      'position: relative',
      'width: 100%',
      'height: 100%',
      'display: flex',
      'flex-direction: column',
      'border-radius: 16px',
      'overflow: hidden',
      'border: 1px solid rgba(0, 245, 255, 0.28)',
      'background: #041024'
    ].join(';');

    const hud = document.createElement('div');
    hud.style.cssText = [
      'display: flex',
      'align-items: center',
      'justify-content: space-between',
      'gap: 6px',
      'padding: 6px 8px',
      'background: rgba(7, 11, 25, 0.92)',
      'border-bottom: 1px solid rgba(232, 238, 245, 0.12)',
      'z-index: 4'
    ].join(';');

    const backBtn = document.createElement('button');
    backBtn.style.cssText = 'background:rgba(232,238,245,0.08);border:1px solid rgba(232,238,245,0.18);color:#E8EEF5;border-radius:7px;padding:4px 7px;font-size:11px;font-weight:700;cursor:pointer;';
    backBtn.textContent = '← Игры';
    backBtn.addEventListener('click', () => {
      stopGame();
      if (typeof onBackToMenu === 'function') onBackToMenu();
    });

    const eggsLamp = document.createElement('span');
    eggsLamp.className = 'nixie-tube';
    eggsLamp.textContent = '🥚 8';

    const scoreEl = document.createElement('span');
    scoreEl.style.cssText = 'font-size:12px;font-weight:800;color:#FFD166;font-variant-numeric:tabular-nums;';
    scoreEl.textContent = 'Очки: 0';

    const pauseBtn = document.createElement('button');
    pauseBtn.style.cssText = 'background:rgba(133,193,233,0.16);border:1px solid #85C1E9;color:#85C1E9;border-radius:7px;padding:3px 7px;font-size:11px;font-weight:700;cursor:pointer;';
    pauseBtn.textContent = '⏸';

    const soundBtn = document.createElement('button');
    soundBtn.style.cssText = 'background:rgba(245,176,65,0.16);border:1px solid #F5B041;color:#F5B041;border-radius:7px;padding:3px 7px;font-size:11px;font-weight:700;cursor:pointer;';
    soundBtn.textContent = isSoundOn ? '🔊' : '🔇';

    hud.append(backBtn, eggsLamp, scoreEl, pauseBtn, soundBtn);

    const subBar = document.createElement('div');
    subBar.style.cssText = [
      'display: flex',
      'align-items: center',
      'justify-content: space-between',
      'padding: 3px 10px',
      'background: rgba(7, 11, 25, 0.72)',
      'border-bottom: 1px solid rgba(232, 238, 245, 0.08)',
      'font-size: 10.5px',
      'font-weight: 700',
      'z-index: 3'
    ].join(';');
    const eraText = document.createElement('span');
    eraText.style.color = '#00F5FF';
    eraText.textContent = 'Ур. 1/8 • Антарктида 1820';
    const windText = document.createElement('span');
    windText.style.color = '#85C1E9';
    windText.textContent = 'Ветер: 0.0 м/с';
    subBar.append(eraText, windText);

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'flex: 1; width: 100%; height: 100%; display: block; touch-action: none; cursor: pointer;';
    wrap.append(hud, subBar, canvas);

    const overlay = document.createElement('div');
    overlay.style.cssText = [
      'position: absolute',
      'inset: 38px 0 0 0',
      'background: radial-gradient(circle at 50% 35%, rgba(12, 34, 68, 0.94), rgba(4, 10, 24, 0.97))',
      'backdrop-filter: blur(10px)',
      'display: flex',
      'flex-direction: column',
      'align-items: center',
      'justify-content: center',
      'text-align: center',
      'padding: 20px',
      'gap: 11px',
      'z-index: 5'
    ].join(';');

    const ovTitle = document.createElement('h2');
    ovTitle.style.cssText = 'font-size: 38px; font-weight: 900; letter-spacing: 0.14em; color: #FFD166; text-shadow: 0 0 24px rgba(255, 209, 102, 0.8); margin: 0;';
    ovTitle.textContent = 'БАМ';

    const ovSub = document.createElement('div');
    ovSub.style.cssText = 'font-size: 12px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: #00F5FF;';
    ovSub.textContent = 'Два пингвина • Ветер и туман • Абсурдная жаба';

    const ovDesc = document.createElement('p');
    ovDesc.style.cssText = 'font-size: 12.8px; color: #E8EEF5; line-height: 1.5; max-width: 295px;';
    ovDesc.textContent = 'Двигайте пингвинов пальцем по горизонтали и нажимайте на них, чтобы сбросить яйцо в гнездо! Синий пробивает лёд, Золотой парит по ветру. Попадёте в летающую штуку — ждите сюрприз!';

    let bestScore = Number(localStorage.getItem('bora_bam_best') || 0);
    const bestEl = document.createElement('div');
    bestEl.style.cssText = 'font-size: 12px; font-weight: 700; color: #58D68D;';
    bestEl.textContent = `Лучший счёт БАМ: ${bestScore}`;

    const startBtn = document.createElement('button');
    startBtn.className = 'action-link-btn';
    startBtn.style.cssText = 'max-width: 220px; background: linear-gradient(135deg, #FFD166, #00F5FF); color: #050A18; font-weight: 900; box-shadow: 0 0 20px rgba(255, 209, 102, 0.45);';
    startBtn.textContent = 'Запустить БАМ';

    overlay.append(ovTitle, ovSub, ovDesc, bestEl, startBtn);
    wrap.appendChild(overlay);
    container.appendChild(wrap);

    if (!gameAudio) {
      gameAudio = new Audio();
      gameAudio.loop = true;
      gameAudio.preload = 'auto';
    }
    gameAudio.src = GAME_MUSIC_URL;

    function syncAudio() {
      if (isSoundOn) gameAudio.play().catch(() => {});
      else gameAudio.pause();
      soundBtn.textContent = isSoundOn ? '🔊' : '🔇';
    }

    soundBtn.addEventListener('click', () => {
      isSoundOn = !isSoundOn;
      syncAudio();
    });

    const ctx = canvas.getContext('2d');
    let cw = 320;
    let ch = 460;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(240, rect.width || 320);
      ch = Math.max(280, rect.height || 460);
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    let isRunning = false;
    let isPaused = false;
    let levelIdx = 0;
    let score = 0;
    let eggsLeft = 8;
    let lastTick = performance.now();

    let wind = 0;
    let windTarget = 0;
    let windChangeTimer = 0;
    let calmWindTimer = 0;
    let hurricaneTimer = 0;

    const penguins = [];
    let eggs = [];
    let nests = [];
    let iceBlocks = [];
    let absurdCreature = null;
    let snowflakes = [];
    let particles = [];
    let floatTexts = [];

    function getLvl() {
      return LEVELS[levelIdx % LEVELS.length];
    }

    function addFloat(x, y, text, color) {
      floatTexts.push({ x, y, text, color, life: 1.15 });
    }

    function addBurst(x, y, color, count = 16) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 1.4 + Math.random() * 3.8;
        particles.push({
          x,
          y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          color,
          life: 1
        });
      }
    }

    function updateHud() {
      const lvl = getLvl();
      eggsLamp.textContent = `🥚 ${eggsLeft}`;
      scoreEl.textContent = `Очки: ${score}`;
      eraText.style.color = lvl.accent;
      eraText.textContent = `Ур. ${(levelIdx % 8) + 1}/8 • ${lvl.name}`;

      const arrow = wind > 0.15 ? '►' : (wind < -0.15 ? '◄' : '•');
      windText.textContent = calmWindTimer > 0
        ? 'Штиль 0.0 м/с'
        : `Ветер ${arrow} ${Math.abs(wind).toFixed(1)} м/с`;

      if (score > bestScore) {
        bestScore = score;
        localStorage.setItem('bora_bam_best', String(bestScore));
        bestEl.textContent = `Лучший счёт БАМ: ${bestScore}`;
      }
    }

    function togglePause(forceState) {
      if (!isRunning) return;
      isPaused = typeof forceState === 'boolean' ? forceState : !isPaused;
      pauseBtn.textContent = isPaused ? '▶' : '⏸';
    }

    pauseBtn.addEventListener('click', () => togglePause());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && isRunning && !isPaused) togglePause(true);
    });
    function initSnow() {
      snowflakes = [];
      for (let i = 0; i < 42; i++) {
        snowflakes.push({
          x: Math.random() * cw,
          y: Math.random() * ch,
          r: 1.2 + Math.random() * 2.4,
          vy: 0.7 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function setupLevel() {
      const lvl = getLvl();
      eggsLeft = lvl.eggsTotal;
      eggs = [];
      iceBlocks = [];
      particles = [];
      floatTexts = [];
      calmWindTimer = 0;
      hurricaneTimer = 0;

      wind = (Math.random() - 0.5) * lvl.windMax;
      windTarget = wind;
      windChangeTimer = 0;

      penguins.length = 0;
      // Синий пингвин (тяжёлое ледяное яйцо, пробивает лёд)
      penguins.push({
        id: 'blue',
        type: 'blue',
        x: cw * 0.30,
        y: 54,
        baseY: 54,
        radius: 20,
        color: '#38BDF8',
        belly: '#E0F2FE',
        driftSpeed: 0.55,
        driftDir: 1,
        bobPhase: 0,
        pointerId: null,
        downX: 0,
        downY: 0,
        moved: false,
        cooldown: 0,
        flap: 0
      });

      // Золотой пингвин (пуховое парящее яйцо, ловит ветер, x2 очков)
      penguins.push({
        id: 'gold',
        type: 'gold',
        x: cw * 0.70,
        y: 96,
        baseY: 96,
        radius: 20,
        color: '#FFD166',
        belly: '#FFFBEB',
        driftSpeed: 0.38,
        driftDir: -1,
        bobPhase: 1.7,
        pointerId: null,
        downX: 0,
        downY: 0,
        moved: false,
        cooldown: 0,
        flap: 0
      });

      // Гнёзда-цели внизу экрана
      const groundY = ch - 26;
      nests = lvl.nests.map((n, idx) => ({
        id: idx,
        x: cw * n.rx,
        y: groundY,
        radius: 22,
        iced: n.iced,
        filled: false,
        pulse: Math.random() * Math.PI * 2
      }));

      // Дрейфующие льдины-преграды
      for (let i = 0; i < lvl.iceBlockers; i++) {
        iceBlocks.push({
          x: cw * (0.25 + (i * 0.5) / Math.max(1, lvl.iceBlockers)),
          y: ch * (0.48 + (i % 2) * 0.14),
          w: 58,
          h: 14,
          vx: (i % 2 === 0 ? 1 : -1) * (0.65 + levelIdx * 0.08)
        });
      }

      // Летающая абсурдная штука (жаба / чудики по уровням)
      absurdCreature = {
        emoji: lvl.absurdEmoji,
        name: lvl.absurdName,
        x: cw * 0.5,
        y: ch * 0.34,
        vx: 1.25 + levelIdx * 0.12,
        vy: 0.45,
        radius: 22,
        spin: 0,
        hitCooldown: 0,
        scaleAnim: 1
      };

      initSnow();
      updateHud();
    }

    function resetGame() {
      resize();
      levelIdx = 0;
      score = 0;
      isPaused = false;
      pauseBtn.textContent = '⏸';
      lastTick = performance.now();
      setupLevel();
    }

    function spawnEggFromPenguin(p) {
      if (eggsLeft <= 0 || p.cooldown > 0) return;
      eggsLeft -= 1;
      p.cooldown = 0.28;
      p.flap = 1;
      playSfx('drop');

      eggs.push({
        x: p.x,
        y: p.y + p.radius + 4,
        vx: wind * (p.type === 'gold' ? 0.55 : 0.2),
        vy: p.type === 'blue' ? 2.4 : 1.35,
        type: p.type,
        radius: 8,
        rot: 0,
        returningTo: null,
        absurdCooldown: 0
      });

      addBurst(p.x, p.y + 10, p.color, 8);
      updateHud();
    }

    // 8 хаотичных реакций абсурдной жабы при касании яйца!
    function triggerAbsurdReaction(egg, creature) {
      creature.hitCooldown = 0.45;
      creature.scaleAnim = 1.45;
      egg.absurdCooldown = 0.55;
      playSfx('bam');

      const actionIndex = Math.floor(Math.random() * 8);

      if (actionIndex === 0) {
        // 1. Рикошет пружиной
        egg.vx = (Math.random() > 0.5 ? 1 : -1) * (3.2 + Math.random() * 2);
        egg.vy = -4.2;
        addBurst(creature.x, creature.y, '#00F5FF', 18);
        addFloat(creature.x, creature.y - 18, 'БАМ! Рикошет!', '#00F5FF');
      } else if (actionIndex === 1) {
        // 2. Минус яйцо (жаба съела!)
        egg.dead = true;
        addBurst(creature.x, creature.y, '#FF4D6D', 20);
        addFloat(creature.x, creature.y - 18, 'КВА! Съедено (-1)!', '#FF4D6D');
      } else if (actionIndex === 2) {
        // 3. Бумеранг обратно в пингвина (+1 яйцо)
        const targetP = penguins.find(p => p.type === egg.type) || penguins[0];
        egg.returningTo = targetP;
        addBurst(creature.x, creature.y, '#58D68D', 18);
        addFloat(creature.x, creature.y - 18, 'БУМЕРАНГ в пингвина!', '#58D68D');
      } else if (actionIndex === 3) {
        // 4. Двойня: из одного яйца вылетают два!
        egg.vx = -2.2;
        egg.vy = -2.4;
        eggs.push({
          x: egg.x + 8,
          y: egg.y,
          vx: 2.2,
          vy: -2.4,
          type: egg.type,
          radius: 8,
          rot: 0,
          returningTo: null,
          absurdCooldown: 0.65
        });
        addBurst(creature.x, creature.y, '#FFD166', 22);
        addFloat(creature.x, creature.y - 18, 'ДВОЙНЯ! ×2 яйца!', '#FFD166');
      } else if (actionIndex === 4) {
        // 5. Золотой куш (+300 очков и превращение в золотое)
        score += 300;
        egg.type = 'gold';
        egg.vy = 1.2;
        addBurst(creature.x, creature.y, '#F5B041', 24);
        addFloat(creature.x, creature.y - 18, 'КУШ! +300 очков!', '#F5B041');
        updateHud();
      } else if (actionIndex === 5) {
        // 6. Штиль: ветер выключен на 5 секунд
        calmWindTimer = 5;
        hurricaneTimer = 0;
        wind = 0;
        windTarget = 0;
        addBurst(creature.x, creature.y, '#00F5D4', 18);
        addFloat(creature.x, creature.y - 18, 'ШТИЛЬ на 5 сек!', '#00F5D4');
        updateHud();
      } else if (actionIndex === 6) {
        // 7. Ураган: резкий порыв ветра в другую сторону
        hurricaneTimer = 4;
        calmWindTimer = 0;
        wind = (wind >= 0 ? -1 : 1) * (getLvl().windMax * 1.45 + 1.5);
        windTarget = wind;
        addBurst(creature.x, creature.y, '#C084FC', 20);
        addFloat(creature.x, creature.y - 18, 'АПЧХИ! Ураган!', '#C084FC');
        updateHud();
      } else {
        // 8. Телепорт прямо над свободным гнездом!
        const openNests = nests.filter(n => !n.filled);
        if (openNests.length > 0) {
          const dest = openNests[Math.floor(Math.random() * openNests.length)];
          egg.x = dest.x;
          egg.y = dest.y - 68;
          egg.vx = 0;
          egg.vy = 2.6;
          addBurst(dest.x, egg.y, '#38BDF8', 22);
          addFloat(creature.x, creature.y - 18, 'ТЕЛЕПОРТ к гнезду!', '#38BDF8');
        }
      }
    }

    startBtn.addEventListener('click', () => {
      overlay.style.display = 'none';
      resetGame();
      isRunning = true;
      syncAudio();
    });

    canvas.addEventListener('pointerdown', (e) => {
      if (!isRunning) return;
      if (isPaused) {
        togglePause(false);
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;

      let picked = null;
      let bestDist = Infinity;
      for (const p of penguins) {
        if (p.pointerId !== null) continue;
        const d = Math.hypot(px - p.x, py - p.y);
        if (d <= p.radius * 1.9 && d < bestDist) {
          bestDist = d;
          picked = p;
        }
      }

      if (picked) {
        picked.pointerId = e.pointerId;
        picked.downX = px;
        picked.downY = py;
        picked.moved = false;
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!isRunning || isPaused) return;
      const p = penguins.find(item => item.pointerId === e.pointerId);
      if (!p) return;

      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;

      if (Math.hypot(px - p.downX, py - p.downY) > 9) {
        p.moved = true;
      }
      p.x = Math.max(p.radius + 10, Math.min(cw - p.radius - 10, px));
    });

    function handlePointerUp(e) {
      const p = penguins.find(item => item.pointerId === e.pointerId);
      if (!p) return;
      p.pointerId = null;
      if (!p.moved && isRunning && !isPaused) {
        spawnEggFromPenguin(p);
      }
    }

    canvas.addEventListener('pointerup', handlePointerUp);
    canvas.addEventListener('pointercancel', handlePointerUp);

    function checkRoundStatus() {
      const allFilled = nests.every(n => n.filled);
      if (allFilled) {
        const savedBonus = eggsLeft * 120;
        score += savedBonus;
        updateHud();
        addFloat(cw * 0.5, ch * 0.45, `ЭПОХА ПРОЙДЕНА! +${savedBonus}`, '#FFD166');
        levelIdx += 1;
        setTimeout(() => {
          if (isRunning) setupLevel();
        }, 900);
        return;
      }

      if (eggsLeft <= 0 && eggs.length === 0) {
        isRunning = false;
        const lvl = getLvl();
        ovTitle.textContent = 'Яйца кончились!';
        ovSub.textContent = `${lvl.name}`;
        ovDesc.textContent = `Ваш счёт: ${score} очков. Попробуйте снова рассчитать ветер и перехитрить ${lvl.absurdName}!`;
        startBtn.textContent = 'Повторить попытку';
        overlay.style.display = 'flex';
      }
    }

    function updatePhysics(dt) {
      if (!isRunning || isPaused) return;
      const lvl = getLvl();

      // Погода и ветер
      if (calmWindTimer > 0) {
        calmWindTimer = Math.max(0, calmWindTimer - dt);
        wind = 0;
        if (calmWindTimer === 0) updateHud();
      } else if (hurricaneTimer > 0) {
        hurricaneTimer = Math.max(0, hurricaneTimer - dt);
        if (hurricaneTimer === 0) {
          windTarget = (Math.random() - 0.5) * lvl.windMax;
          updateHud();
        }
      } else {
        windChangeTimer += dt;
        if (windChangeTimer >= 4.5) {
          windChangeTimer = 0;
          windTarget = (Math.random() * 2 - 1) * lvl.windMax;
        }
        wind += (windTarget - wind) * Math.min(1, dt * 1.8);
        if (Math.random() < 0.08) updateHud();
      }

      // Пингвины (парят или зависают, если игрок не держит пальцем)
      penguins.forEach(p => {
        p.bobPhase += dt * 3.2;
        if (p.cooldown > 0) p.cooldown = Math.max(0, p.cooldown - dt);
        if (p.flap > 0) p.flap = Math.max(0, p.flap - dt * 3.5);

        if (p.pointerId === null) {
          // Синий плавно скользит, Золотой периодически зависает на месте
          const hoverFactor = p.type === 'gold' && Math.sin(p.bobPhase * 0.5) > 0.35 ? 0 : 1;
          p.x += p.driftDir * p.driftSpeed * hoverFactor;
          if (p.x < p.radius + 14) { p.x = p.radius + 14; p.driftDir = 1; }
          if (p.x > cw - p.radius - 14) { p.x = cw - p.radius - 14; p.driftDir = -1; }
        }
        p.y = p.baseY + Math.sin(p.bobPhase) * 3.5;
      });

      // Дрейфующие льдины
      iceBlocks.forEach(b => {
        b.x += b.vx;
        if (b.x - b.w * 0.5 < 10 || b.x + b.w * 0.5 > cw - 10) {
          b.vx *= -1;
        }
      });

      // Летающая абсурдная штука (Жаба / чудик эпохи)
      if (absurdCreature) {
        if (absurdCreature.hitCooldown > 0) absurdCreature.hitCooldown = Math.max(0, absurdCreature.hitCooldown - dt);
        absurdCreature.scaleAnim += (1 - absurdCreature.scaleAnim) * Math.min(1, dt * 8);
        absurdCreature.spin = Math.sin(performance.now() * 0.004) * 0.22;

        absurdCreature.x += absurdCreature.vx;
        absurdCreature.y += Math.sin(performance.now() * 0.0025) * 0.65;
        if (absurdCreature.x < absurdCreature.radius + 16 || absurdCreature.x > cw - absurdCreature.radius - 16) {
          absurdCreature.vx *= -1;
        }
      }

      // Снежинки
      snowflakes.forEach(s => {
        s.phase += dt * 2;
        s.x += wind * 0.75 + Math.sin(s.phase) * 0.35;
        s.y += s.vy;
        if (s.x < 0) s.x += cw;
        if (s.x > cw) s.x -= cw;
        if (s.y > ch) {
          s.y = -4;
          s.x = Math.random() * cw;
        }
      });

      // Полёт яиц
      for (let i = eggs.length - 1; i >= 0; i--) {
        const egg = eggs[i];
        if (egg.absurdCooldown > 0) egg.absurdCooldown = Math.max(0, egg.absurdCooldown - dt);

        // Если яйцо летит бумерангом обратно в пингвина
        if (egg.returningTo) {
          const dx = egg.returningTo.x - egg.x;
          const dy = egg.returningTo.y - egg.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 18) {
            eggsLeft += 1;
            updateHud();
            addBurst(egg.returningTo.x, egg.returningTo.y, '#58D68D', 12);
            addFloat(egg.returningTo.x, egg.returningTo.y + 18, '+1 яйцо вернулось!', '#58D68D');
            eggs.splice(i, 1);
            checkRoundStatus();
            continue;
          }
          egg.x += (dx / dist) * 6.5;
          egg.y += (dy / dist) * 6.5;
          egg.rot += 0.25;
          continue;
        }

        const isGold = egg.type === 'gold';
        const gravity = isGold ? 0.045 : 0.115;
        const windInfluence = isGold ? 0.048 : 0.018;

        egg.vx += wind * windInfluence;
        egg.vx *= 0.985;
        egg.vy = Math.min(isGold ? 3.8 : 6.4, egg.vy + gravity);

        egg.x += egg.vx;
        egg.y += egg.vy;
        egg.rot += egg.vx * 0.06;

        // Отскок от боковых краёв экрана
        if (egg.x < egg.radius + 4) {
          egg.x = egg.radius + 4;
          egg.vx = Math.abs(egg.vx) * 0.75;
        } else if (egg.x > cw - egg.radius - 4) {
          egg.x = cw - egg.radius - 4;
          egg.vx = -Math.abs(egg.vx) * 0.75;
        }

        // Касание абсурдной жабы / чудика
        if (absurdCreature && egg.absurdCooldown <= 0) {
          const dAbsurd = Math.hypot(egg.x - absurdCreature.x, egg.y - absurdCreature.y);
          if (dAbsurd < egg.radius + absurdCreature.radius) {
            triggerAbsurdReaction(egg, absurdCreature);
            if (egg.dead) {
              eggs.splice(i, 1);
              checkRoundStatus();
              continue;
            }
          }
        }

        // Столкновение с дрейфующей льдиной
        for (const b of iceBlocks) {
          if (
            Math.abs(egg.x - b.x) < b.w * 0.5 + egg.radius &&
            Math.abs(egg.y - b.y) < b.h * 0.5 + egg.radius
          ) {
            egg.vy = -Math.abs(egg.vy) * 0.62;
            egg.vx += (egg.x < b.x ? -1.4 : 1.4);
            egg.y = b.y - b.h * 0.5 - egg.radius - 1;
            playSfx('ice_break');
            addBurst(egg.x, egg.y, '#AED6F1', 8);
          }
        }

        // Попадание в гнёзда внизу
        let landed = false;
        for (const n of nests) {
          if (n.filled) continue;
          const distNest = Math.hypot(egg.x - n.x, egg.y - n.y);
          if (distNest < n.radius + egg.radius * 0.6) {
            landed = true;
            if (n.iced) {
              if (egg.type === 'blue') {
                n.iced = false;
                playSfx('ice_break');
                addBurst(n.x, n.y - 6, '#38BDF8', 20);
                addFloat(n.x, n.y - 24, 'ЛЁД ПРОБИТ!', '#38BDF8');
              } else {
                playSfx('miss');
                addBurst(n.x, n.y - 6, '#FFD166', 12);
                addFloat(n.x, n.y - 24, 'Нужен Синий пингвин!', '#FFD166');
              }
            } else {
              n.filled = true;
              const pts = egg.type === 'gold' ? 250 : 150;
              score += pts;
              playSfx('nest');
              addBurst(n.x, n.y - 6, '#58D68D', 24);
              addFloat(n.x, n.y - 24, `В ГНЕЗДО! +${pts}`, '#58D68D');
              updateHud();
            }
            break;
          }
        }

        if (landed) {
          eggs.splice(i, 1);
          checkRoundStatus();
          continue;
        }

        // Падение в снег мимо гнёзд
        if (egg.y > ch - 12) {
          playSfx('miss');
          addBurst(egg.x, ch - 14, '#E8EEF5', 10);
          addFloat(egg.x, ch - 26, 'В сугроб!', '#8FA3BF');
          eggs.splice(i, 1);
          checkRoundStatus();
        }
      }

      // Частицы и текст
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life -= dt * 2.1;
        if (pt.life <= 0) particles.splice(i, 1);
      }

      for (let i = floatTexts.length - 1; i >= 0; i--) {
        const ft = floatTexts[i];
        ft.y -= 26 * dt;
        ft.life -= dt * 0.95;
        if (ft.life <= 0) floatTexts.splice(i, 1);
      }
    }

    function drawPenguin(p) {
      ctx.save();
      ctx.translate(p.x, p.y);

      // Крылья (машут при сбросе яйца)
      const wingAngle = p.flap > 0 ? Math.sin(p.flap * Math.PI * 3) * 0.7 : 0.18;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(-p.radius + 1, 2, 6, 12, -wingAngle, 0, Math.PI * 2);
      ctx.ellipse(p.radius - 1, 2, 6, 12, wingAngle, 0, Math.PI * 2);
      ctx.fill();

      // Тело пингвина
      ctx.beginPath();
      ctx.ellipse(0, 0, p.radius * 0.85, p.radius, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 2.4;
      ctx.fill();
      ctx.stroke();

      // Светлое брюшко
      ctx.beginPath();
      ctx.ellipse(0, 3, p.radius * 0.54, p.radius * 0.68, 0, 0, Math.PI * 2);
      ctx.fillStyle = p.belly;
      ctx.fill();

      // Глаза и клюв
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-5, -7, 3.2, 0, Math.PI * 2);
      ctx.arc(5, -7, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(-4.5, -7, 1.5, 0, Math.PI * 2);
      ctx.arc(4.5, -7, 1.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.moveTo(-4, -3);
      ctx.lineTo(4, -3);
      ctx.lineTo(0, 2);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    function drawFrame(now) {
      const dt = Math.min(0.05, (now - lastTick) / 1000);
      lastTick = now;
      const lvl = getLvl();

      updatePhysics(dt);

      // Небо Антарктики
      const bg = ctx.createLinearGradient(0, 0, 0, ch);
      bg.addColorStop(0, lvl.bgTop);
      bg.addColorStop(1, lvl.bgBot);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cw, ch);

      // Флюгер ветра в верхней-средней зоне
      ctx.save();
      ctx.translate(cw * 0.5, 134);
      ctx.strokeStyle = 'rgba(232, 238, 245, 0.16)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-46, 0);
      ctx.lineTo(46, 0);
      ctx.stroke();

      const wLen = Math.max(-42, Math.min(42, wind * 10));
      if (Math.abs(wLen) > 2) {
        ctx.strokeStyle = hurricaneTimer > 0 ? '#C084FC' : '#38BDF8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(wLen, 0);
        ctx.stroke();
      }
      ctx.restore();

      // Снежный покров внизу
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(0, ch - 16, cw, 16);

      // Гнёзда-цели
      nests.forEach(n => {
        n.pulse += dt * 3;
        ctx.save();
        ctx.translate(n.x, n.y);

        // Тёплое свечение свободного гнезда (видно даже сквозь туман)
        if (!n.filled) {
          ctx.beginPath();
          ctx.arc(0, -2, n.radius + 6 + Math.sin(n.pulse) * 3, 0, Math.PI * 2);
          ctx.fillStyle = n.iced ? 'rgba(56, 189, 248, 0.22)' : 'rgba(255, 209, 102, 0.25)';
          ctx.fill();
        }

        // Чаша гнезда
        ctx.beginPath();
        ctx.arc(0, 0, n.radius, 0, Math.PI);
        ctx.fillStyle = n.filled ? '#10B981' : '#78350F';
        ctx.strokeStyle = n.filled ? '#6EE7B7' : '#F59E0B';
        ctx.lineWidth = 2.4;
        ctx.fill();
        ctx.stroke();

        // Если внутри уже сидит спасённое яйцо
        if (n.filled) {
          ctx.beginPath();
          ctx.ellipse(0, -6, 7, 9.5, 0, 0, Math.PI * 2);
          ctx.fillStyle = '#FEF3C7';
          ctx.fill();
        }

        // Ледяной купол поверх гнезда (пробивается Синим пингвином)
        if (n.iced) {
          ctx.beginPath();
          ctx.arc(0, 2, n.radius + 3, Math.PI, 0);
          ctx.fillStyle = 'rgba(125, 211, 252, 0.42)';
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 2;
          ctx.fill();
          ctx.stroke();
        }

        ctx.restore();
      });

      // Дрейфующие льдины
      iceBlocks.forEach(b => {
        ctx.fillStyle = 'rgba(186, 230, 253, 0.85)';
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(b.x - b.w * 0.5, b.y - b.h * 0.5, b.w, b.h, 6);
        ctx.fill();
        ctx.stroke();
      });

      // Летающая абсурдная штука (Жаба / чудик эпохи)
      if (absurdCreature) {
        ctx.save();
        ctx.translate(absurdCreature.x, absurdCreature.y);
        ctx.rotate(absurdCreature.spin);
        ctx.scale(absurdCreature.scaleAnim, absurdCreature.scaleAnim);

        ctx.beginPath();
        ctx.arc(0, 0, absurdCreature.radius + 4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.strokeStyle = lvl.accent;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 4]);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.font = '28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(absurdCreature.emoji, 0, 2);
        ctx.restore();
      }

      // Яйца в полёте
      eggs.forEach(egg => {
        ctx.save();
        ctx.translate(egg.x, egg.y);
        ctx.rotate(egg.rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, egg.radius * 0.78, egg.radius * 1.05, 0, 0, Math.PI * 2);
        ctx.fillStyle = egg.type === 'gold' ? '#FDE68A' : '#BAE6FD';
        ctx.strokeStyle = egg.type === 'gold' ? '#F59E0B' : '#0284C7';
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      // Полярный туман (на средних и старших уровнях)
      if (lvl.hasFog && calmWindTimer <= 0) {
        const fogWave = 0.34 + Math.sin(now * 0.0014) * 0.14;
        const fogGrad = ctx.createLinearGradient(0, ch * 0.56, 0, ch - 28);
        fogGrad.addColorStop(0, 'rgba(226, 232, 240, 0)');
        fogGrad.addColorStop(0.5, `rgba(226, 232, 240, ${fogWave.toFixed(2)})`);
        fogGrad.addColorStop(1, 'rgba(226, 232, 240, 0.08)');
        ctx.fillStyle = fogGrad;
        ctx.fillRect(0, ch * 0.56, cw, ch * 0.44 - 28);
      }

      // Пингвины сверху
      penguins.forEach(drawPenguin);

      // Снегопад
      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      snowflakes.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Частицы и всплывающие реакции
      particles.forEach(pt => {
        ctx.globalAlpha = Math.max(0, pt.life);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.8, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      floatTexts.forEach(ft => {
        ctx.globalAlpha = Math.max(0, ft.life);
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
      });
      ctx.globalAlpha = 1;

      if (isPaused && isRunning) {
        ctx.fillStyle = 'rgba(4, 10, 24, 0.74)';
        ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = '#FFD166';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ПАУЗА', cw * 0.5, ch * 0.47);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = '12px sans-serif';
        ctx.fillText('Коснитесь поля или нажмите ▶', cw * 0.5, ch * 0.53);
      }

      animId = requestAnimationFrame(drawFrame);
    }

    animId = requestAnimationFrame(drawFrame);
  }

  window.BoraGameBam = {
    mount,
    stop: stopGame
  };
})();
