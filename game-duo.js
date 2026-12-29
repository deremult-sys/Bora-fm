/* ==========================================================================
   BORA FM — Игра «ДУО: 8 эпох истории» (game-duo.js)
   - Крупный летающий голографический образец цели прямо на поле
   - Тап двумя пальцами по одинаковым знакам (от 12 до 24 символов по нарастающей)
   - 8 кардинально разных уровней + живой второй план «Бумеранг»
   - Уникальные Боссы (Планета, Динозавр, Шеду, Сфинкс, Робот...) держат 2 барабана (2..7 ячеек)
   - Процедурные неоновые звуки поверх фоновой музыки Suno
   ========================================================================== */

(() => {
  'use strict';

  const SLASH = String.fromCharCode(47);
  const AUDIO_USER = 'deremult-sys';
    const GAME_MUSIC_URL = 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-audio' + SLASH + 'game2.m4a';


  const SYMBOLS_COSMOS = ['🪐', '🌍', '🌕', '☄️', '🌟', '☀️', '🌌', '🛰️', '🛸', '🔭', '✨', '💫'];
  const SYMBOLS_DINO = ['🦖', '🦕', '🌋', '🥚', '🦴', '🌿', '🦎', '🐊', '🪨', '🔥', '☄️', '🌴', '🐾', '🐚'];
  const SYMBOLS_CUNEIFORM = [
    '𒀭', '𒈗', '𒆠', '𒌓', '𒀀', '𒂍', '𒃲', '𒅆', '𒌋', '𒁹',
    '𒈨', '𒉡', '𒊕', '𒋗', '𒌌', '𒍣', '𒀉', '𒁀', '𒄑', '𒆳'
  ];
  const SYMBOLS_EGYPT = [
    '𓂀', '𓆣', '𓋹', '𓇳', '𓆸', '𓅃', '𓆙', '𓈖', '𓉐', '𓊹',
    '𓌀', '𓍿', '𓎛', '𓏏', '𓐍', '𓁹', '𓃭', '𓄿', '𓅓', '𓆑', '𓆼', '𓈗', '𓉔', '𓊽'
  ];
  const SYMBOLS_RUNES = [
    'ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ',
    'ᛇ', 'ᛈ', 'ᛉ', 'ᛊ', 'ᛏ', 'ᛒ', 'ᛖ', 'ᛗ', 'ᛚ', 'ᛜ', 'ᛞ', 'ᛟ', 'ᚣ', 'ᛠ'
  ];
  const SYMBOLS_GREEK_ALCHEMY = [
    'Ω', 'Ψ', 'Δ', 'Σ', 'Φ', 'Λ', 'Ξ', 'Π', 'Θ', 'Γ',
    '☉', '☽', '☿', '♀', '♂', '♃', '♄', '⚗️', '⚖️', '🧭',
    '⏳', '🕯️', '📜', '🔑', '⚙️', '💎', '⚡', '🔮'
  ];
  const SYMBOLS_STEAM = [
    '⚙️', '🚂', '🕰️', '🔧', '🔩', '💡', '📡', '🔋', '🧲', '🔬',
    '🧪', '📐', '🧭', '⏱️', '🛠️', '⛓️', '🔥', '💨', '🏭', '🚂',
    '📻', '☎️', '🎞️', '✈️', '🚢', '🔭', '🌡️', '⚡', '🔌', '🎛️'
  ];
  const SYMBOLS_QUANTUM = [
    '⚛️', '🧬', '🚀', '🛸', '🛰️', '🤖', '💠', '🔷', '🔶', '🌀',
    '⚡', '🔋', '💻', '🧠', '🌐', '📡', '🔭', '☄️', '🪐', '🌌',
    '✨', '💫', '🔮', '🎛️', '🔬', '🧪', '🧲', '⚙️', '🛡️', '💎', '🔆', '✴️'
  ];

  const LEVELS = [
    {
      num: 1,
      name: 'Эпоха 1: Рождение планет',
      bgTop: '#031329',
      bgBot: '#083358',
      accent: '#00F5FF',
      glow: 'rgba(0, 245, 255, 0.45)',
      boomerangType: 'planets',
      symbols: SYMBOLS_COSMOS,
      pairCount: 6,
      targetPairs: 3,
      bossType: 'planet',
      bossName: 'Кольцевой Гигант',
      reelCells: 2
    },
    {
      num: 2,
      name: 'Эпоха 2: Мир динозавров',
      bgTop: '#240B06',
      bgBot: '#4A1809',
      accent: '#FF6B00',
      glow: 'rgba(255, 107, 0, 0.45)',
      boomerangType: 'volcano',
      symbols: SYMBOLS_DINO,
      pairCount: 7,
      targetPairs: 4,
      bossType: 'dino',
      bossName: 'Тираннозавр Рекс',
      reelCells: 3
    },
    {
      num: 3,
      name: 'Эпоха 3: Клинопись Урука',
      bgTop: '#261704',
      bgBot: '#54350A',
      accent: '#F5B041',
      glow: 'rgba(245, 176, 65, 0.45)',
      boomerangType: 'ziggurat',
      symbols: SYMBOLS_CUNEIFORM,
      pairCount: 8,
      targetPairs: 4,
      bossType: 'shedu',
      bossName: 'Крылатый Шеду',
      reelCells: 4
    },
    {
      num: 4,
      name: 'Эпоха 4: Тайны Египта',
      bgTop: '#1E1403',
      bgBot: '#0E2E3B',
      accent: '#FFD166',
      glow: 'rgba(255, 209, 102, 0.45)',
      boomerangType: 'pyramids',
      symbols: SYMBOLS_EGYPT,
      pairCount: 9,
      targetPairs: 5,
      bossType: 'sphinx',
      bossName: 'Золотой Сфинкс',
      reelCells: 5
    },
    {
      num: 5,
      name: 'Эпоха 5: Северные руны',
      bgTop: '#041C24',
      bgBot: '#093B32',
      accent: '#39FF14',
      glow: 'rgba(57, 255, 20, 0.45)',
      boomerangType: 'aurora',
      symbols: SYMBOLS_RUNES,
      pairCount: 10,
      targetPairs: 6,
      bossType: 'golem',
      bossName: 'Рунный Страж',
      reelCells: 5
    },
    {
      num: 6,
      name: 'Эпоха 6: Алхимия и Эллада',
      bgTop: '#1D062E',
      bgBot: '#3B0B59',
      accent: '#BC13FE',
      glow: 'rgba(188, 19, 254, 0.45)',
      boomerangType: 'columns',
      symbols: SYMBOLS_GREEK_ALCHEMY,
      pairCount: 10,
      targetPairs: 6,
      bossType: 'alchemist',
      bossName: 'Магистр Сфер',
      reelCells: 6
    },
    {
      num: 7,
      name: 'Эпоха 7: Эра пара и машин',
      bgTop: '#290717',
      bgBot: '#4F102B',
      accent: '#FF007F',
      glow: 'rgba(255, 0, 127, 0.45)',
      boomerangType: 'gears',
      symbols: SYMBOLS_STEAM,
      pairCount: 11,
      targetPairs: 7,
      bossType: 'mech',
      bossName: 'Паровой Титан',
      reelCells: 6
    },
    {
      num: 8,
      name: 'Эпоха 8: Квантовый космос',
      bgTop: '#04091E',
      bgBot: '#131C4A',
      accent: '#00F5FF',
      glow: 'rgba(0, 245, 255, 0.55)',
      boomerangType: 'cyber',
      symbols: SYMBOLS_QUANTUM,
      pairCount: 12,
      targetPairs: 8,
      bossType: 'quantum',
      bossName: 'Квантовый Разум',
      reelCells: 7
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

      if (type === 'tap') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(780, now + 0.08);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.start(now);
        osc.stop(now + 0.09);
      } else if (type === 'match') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(880, now + 0.07);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.24);
      } else if (type === 'sync') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.05);
        osc.frequency.setValueAtTime(1046.5, now + 0.11);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.start(now);
        osc.stop(now + 0.34);
      } else if (type === 'wrong') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.linearRampToValueAtTime(130, now + 0.14);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === 'reel_stop') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.1);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        osc.start(now);
        osc.stop(now + 0.11);
      } else if (type === 'boss_win') {
        osc.type = 'triangle';
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        });
        gain.gain.setValueAtTime(0.24, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.start(now);
        osc.stop(now + 0.45);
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
      'background: #04091A'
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

    const timerLamp = document.createElement('span');
    timerLamp.className = 'nixie-tube';
    timerLamp.textContent = '55с';

    const scoreEl = document.createElement('span');
    scoreEl.style.cssText = 'font-size:12px;font-weight:800;color:#FFD166;font-variant-numeric:tabular-nums;';
    scoreEl.textContent = 'Очки: 0';

    const soundBtn = document.createElement('button');
    soundBtn.style.cssText = 'background:rgba(245,176,65,0.16);border:1px solid #F5B041;color:#F5B041;border-radius:7px;padding:3px 7px;font-size:11px;font-weight:700;cursor:pointer;';
    soundBtn.textContent = isSoundOn ? '🔊' : '🔇';

    hud.append(backBtn, timerLamp, scoreEl, soundBtn);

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
    eraText.textContent = 'Ур. 1/8 • Эпоха 1: Рождение планет';
    const comboText = document.createElement('span');
    comboText.style.color = '#39FF14';
    comboText.textContent = 'Серия ×1';
    subBar.append(eraText, comboText);

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'flex: 1; width: 100%; height: 100%; display: block; touch-action: none; cursor: pointer;';
    wrap.append(hud, subBar, canvas);

    const overlay = document.createElement('div');
    overlay.style.cssText = [
      'position: absolute',
      'inset: 38px 0 0 0',
      'background: radial-gradient(circle at 50% 35%, rgba(16, 28, 68, 0.92), rgba(4, 8, 20, 0.96))',
      'backdrop-filter: blur(10px)',
      'display: flex',
      'flex-direction: column',
      'align-items: center',
      'justify-content: center',
      'text-align: center',
      'padding: 20px',
      'gap: 12px',
      'z-index: 5'
    ].join(';');

    const ovTitle = document.createElement('h2');
    ovTitle.style.cssText = 'font-size: 34px; font-weight: 900; letter-spacing: 0.14em; color: #00F5FF; text-shadow: 0 0 22px rgba(0, 245, 255, 0.75); margin: 0;';
    ovTitle.textContent = 'ДУО';

    const ovSub = document.createElement('div');
    ovSub.style.cssText = 'font-size: 12px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: #FFD166;';
    ovSub.textContent = '8 эпох • Двойной тап • Барабаны Боссов';

    const ovDesc = document.createElement('p');
    ovDesc.style.cssText = 'font-size: 13px; color: #E8EEF5; line-height: 1.5; max-width: 290px;';
    ovDesc.textContent = 'Смотрите на большой летающий образец сверху и тапайте двумя пальцами по таким же символам! В конце эпохи остановите оба барабана Босса на этом знаке.';

    let bestScore = Number(localStorage.getItem('bora_duo_best') || 0);
    const bestEl = document.createElement('div');
    bestEl.style.cssText = 'font-size: 12px; font-weight: 700; color: #39FF14;';
    bestEl.textContent = `Лучший счёт ДУО: ${bestScore}`;

    const startBtn = document.createElement('button');
    startBtn.className = 'action-link-btn';
    startBtn.style.cssText = 'max-width: 220px; background: linear-gradient(135deg, #00F5FF, #BC13FE); color: #FFFFFF; box-shadow: 0 0 20px rgba(0, 245, 255, 0.45);';
    startBtn.textContent = 'Запустить ДУО';

    overlay.append(ovTitle, ovSub, ovDesc, bestEl, startBtn);
    wrap.appendChild(overlay);
    container.appendChild(wrap);

    if (!gameAudio) {
      gameAudio = new Audio();
      gameAudio.loop = true;
      gameAudio.preload = 'auto';
       gameAudio.volume = 0.35;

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
    let levelIdx = 0;
    let score = 0;
    let timeLeft = 55;
    let lastTick = performance.now();
    let combo = 1;

    let targetSymbol = '🪐';
    let remainingTargetPairs = 3;
    let tiles = [];
    let selectedTile = null;
    let lastTapTime = 0;

    let bossState = null;
    let effects = [];
    let floatTexts = [];

    function getLvl() {
      return LEVELS[levelIdx % LEVELS.length];
    }

    function addFloat(x, y, text, color) {
      floatTexts.push({ x, y, text, color, life: 1 });
    }

    function addBurst(x, y, color, count = 16) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 1.5 + Math.random() * 4;
        effects.push({
          type: 'spark',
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
      scoreEl.textContent = `Очки: ${score}`;
      timerLamp.textContent = `${Math.max(0, Math.ceil(timeLeft))}с`;
      eraText.style.color = lvl.accent;
      eraText.textContent = `Ур. ${(levelIdx % 8) + 1}/8 • ${lvl.name}`;
      comboText.textContent = `Серия ×${combo.toFixed(1).replace('.0', '')}`;

      if (score > bestScore) {
        bestScore = score;
        localStorage.setItem('bora_duo_best', String(bestScore));
        bestEl.textContent = `Лучший счёт ДУО: ${bestScore}`;
      }
    }
    let isPaused = false;
    let idleHintTimer = 0;

    const pauseBtn = document.createElement('button');
    pauseBtn.style.cssText = 'background:rgba(133,193,233,0.16);border:1px solid #85C1E9;color:#85C1E9;border-radius:7px;padding:3px 7px;font-size:11px;font-weight:700;cursor:pointer;';
    pauseBtn.textContent = '⏸';
    hud.insertBefore(pauseBtn, soundBtn);

    function togglePause(forceState) {
      if (!isRunning) return;
      isPaused = typeof forceState === 'boolean' ? forceState : !isPaused;
      pauseBtn.textContent = isPaused ? '▶' : '⏸';
    }

    pauseBtn.addEventListener('click', () => togglePause());

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && isRunning && !isPaused) {
        togglePause(true);
      }
    });

    function shuffleRemainingTiles() {
      const active = tiles.filter(t => !t.matched);
      if (active.length < 2) return;
      const coords = active.map(t => ({ x: t.baseX, y: t.baseY })).sort(() => Math.random() - 0.5);
      active.forEach((t, i) => {
        t.baseX = coords[i].x;
        t.baseY = coords[i].y;
      });
    }

    // Генерация пар на поле (с отступом сверху под крупный летающий образец!)
    function spawnWaveForLevel() {
      const lvl = getLvl();
      bossState = null;
      selectedTile = null;
      tiles = [];
      idleHintTimer = 0;

      const pool = [...lvl.symbols].filter(s => s !== '⏳').sort(() => Math.random() - 0.5);
      targetSymbol = pool[0];
      remainingTargetPairs = lvl.targetPairs;

      const pairSymbols = [];
      for (let i = 0; i < lvl.targetPairs; i++) {
        pairSymbols.push(targetSymbol);
      }
      // Добавляем 1 золотую бонус-пару часов ⏳ для продления времени
      pairSymbols.push('⏳');

      let distractorIdx = 1;
      while (pairSymbols.length < lvl.pairCount) {
        pairSymbols.push(pool[distractorIdx % pool.length]);
        distractorIdx++;
      }

      const allItems = [];
      pairSymbols.forEach((sym, pId) => {
        allItems.push({ sym, pairId: pId });
        allItems.push({ sym, pairId: pId });
      });
      allItems.sort(() => Math.random() - 0.5);

      const topReserve = 96; // Зона полёта большого маяка-образца сверху
      const cols = allItems.length <= 12 ? 3 : 4;
      const rows = Math.ceil(allItems.length / cols);
      const cellW = (cw - 24) / cols;
      const cellH = (ch - topReserve - 14) / rows;

      allItems.forEach((item, idx) => {
        const c = idx % cols;
        const r = Math.floor(idx / cols);
        const cx = 12 + cellW * (c + 0.5);
        const cy = topReserve + cellH * (r + 0.5);
        tiles.push({
          id: idx,
          sym: item.sym,
          x: cx,
          y: cy,
          baseX: cx,
          baseY: cy,
          radius: Math.min(cellW, cellH) * 0.37,
          phase: Math.random() * Math.PI * 2,
          shake: 0,
          matched: false
        });
      });

      updateHud();
    }

    function startBossStage() {
      const lvl = getLvl();
      tiles = [];
      selectedTile = null;
      idleHintTimer = 0;

      const pool = [...lvl.symbols].sort(() => Math.random() - 0.5);
      targetSymbol = pool[0];

      const makeReelSymbols = () => {
        const arr = [targetSymbol];
        let k = 1;
        while (arr.length < lvl.reelCells) {
          const cand = pool[k % pool.length];
          if (cand !== targetSymbol || arr.length >= pool.length) arr.push(cand);
          k++;
        }
        return arr.sort(() => Math.random() - 0.5);
      };

      const leftSyms = makeReelSymbols();
      const rightSyms = makeReelSymbols();

      bossState = {
        type: lvl.bossType,
        name: lvl.bossName,
        cells: lvl.reelCells,
        reels: [
          { symbols: leftSyms, offset: Math.random() * leftSyms.length, speed: 3.1 + levelIdx * 0.25, stopped: false, currentSym: leftSyms[0] },
          { symbols: rightSyms, offset: Math.random() * rightSyms.length, speed: 3.4 + levelIdx * 0.25, stopped: false, currentSym: rightSyms[0] }
        ],
        winFlash: 0
      };

      playSfx('match');
      addFloat(cw * 0.5, ch * 0.14, `БОСС: ${lvl.bossName}!`, lvl.accent);
      updateHud();
    }

    function nextLevel() {
      levelIdx += 1;
      timeLeft = Math.min(75, timeLeft + 15);
      spawnWaveForLevel();
    }

    function resetGame() {
      resize();
      levelIdx = 0;
      score = 0;
      timeLeft = 55;
      combo = 1;
      isPaused = false;
      pauseBtn.textContent = '⏸';
      effects = [];
      floatTexts = [];
      lastTick = performance.now();
      spawnWaveForLevel();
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
      const now = performance.now();
      const lvl = getLvl();

      if (bossState) {
        const reelW = Math.min(96, cw * 0.28);
        const reelH = Math.min(180, ch * 0.40);
        const reelY = ch * 0.47;
        const centers = [cw * 0.31, cw * 0.69];

        centers.forEach((rx, idx) => {
          const reel = bossState.reels[idx];
          if (reel.stopped) return;
          if (Math.abs(px - rx) <= reelW * 0.65 && Math.abs(py - (reelY + reelH * 0.5)) <= reelH * 0.6) {
            const snappedIdx = Math.round(reel.offset) % reel.symbols.length;
            const cleanIdx = (snappedIdx + reel.symbols.length) % reel.symbols.length;
            reel.offset = cleanIdx;
            reel.currentSym = reel.symbols[cleanIdx];
            reel.stopped = true;
            playSfx('reel_stop');
            addBurst(rx, reelY + reelH * 0.5, lvl.accent, 14);
          }
        });

        if (bossState.reels[0].stopped && bossState.reels[1].stopped) {
          const s0 = bossState.reels[0].currentSym;
          const s1 = bossState.reels[1].currentSym;
          if (s0 === targetSymbol && s1 === targetSymbol) {
            const bonus = bossState.cells * 100;
            score += bonus;
            bossState.winFlash = 1;
            playSfx('boss_win');
            addBurst(cw * 0.5, ch * 0.45, '#FFD166', 36);
            addFloat(cw * 0.5, ch * 0.34, `ПОБЕДА! +${bonus}`, '#FFD166');
            updateHud();
            setTimeout(() => {
              if (isRunning) nextLevel();
            }, 950);
          } else {
            playSfx('wrong');
            addFloat(cw * 0.5, ch * 0.38, `Нужен знак ${targetSymbol}! Ещё раз!`, '#FF6B6B');
            setTimeout(() => {
              if (bossState) {
                bossState.reels.forEach(r => { r.stopped = false; });
              }
            }, 550);
          }
        }
        return;
      }

      let hitTile = null;
      for (const t of tiles) {
        if (t.matched) continue;
        if (Math.hypot(px - t.x, py - t.y) <= t.radius * 1.15) {
          hitTile = t;
          break;
        }
      }

      if (!hitTile) return;

      const isBonusClock = hitTile.sym === '⏳';
      if (hitTile.sym !== targetSymbol && !isBonusClock) {
        hitTile.shake = 1;
        combo = 1;
        playSfx('wrong');
        addFloat(hitTile.x, hitTile.y - 16, `Ищем ${targetSymbol}`, '#FF6B6B');
        updateHud();
        return;
      }

      if (selectedTile && selectedTile.sym !== hitTile.sym) {
        selectedTile = hitTile;
        lastTapTime = now;
        playSfx('tap');
        addBurst(hitTile.x, hitTile.y, lvl.accent, 8);
        return;
      }

      if (!selectedTile || selectedTile.id === hitTile.id) {
        selectedTile = hitTile;
        lastTapTime = now;
        playSfx('tap');
        addBurst(hitTile.x, hitTile.y, isBonusClock ? '#FFD166' : lvl.accent, 8);
      } else {
        const isSimultaneous = (now - lastTapTime) < 320;
        hitTile.matched = true;
        selectedTile.matched = true;
        idleHintTimer = 0;

        if (isBonusClock) {
          timeLeft = Math.min(75, timeLeft + 8);
          score += 80;
          playSfx('sync');
          addBurst(selectedTile.x, selectedTile.y, '#FFD166', 16);
          addBurst(hitTile.x, hitTile.y, '#FFD166', 16);
          addFloat((selectedTile.x + hitTile.x) * 0.5, (selectedTile.y + hitTile.y) * 0.5, 'БОНУС ВРЕМЕНИ +8с!', '#FFD166');
          selectedTile = null;
          updateHud();
          return;
        }

        const basePts = isSimultaneous ? 100 : 50;
        const gained = Math.round(basePts * combo);
        score += gained;
        timeLeft = Math.min(75, timeLeft + 3);
        combo = Math.min(3, combo + 0.5);
        remainingTargetPairs -= 1;

        effects.push({
          type: 'arc',
          x1: selectedTile.x,
          y1: selectedTile.y,
          x2: hitTile.x,
          y2: hitTile.y,
          color: isSimultaneous ? '#FFD166' : lvl.accent,
          life: 1
        });
        addBurst(selectedTile.x, selectedTile.y, lvl.accent, 14);
        addBurst(hitTile.x, hitTile.y, lvl.accent, 14);

        if (isSimultaneous) {
          playSfx('sync');
          addFloat((selectedTile.x + hitTile.x) * 0.5, (selectedTile.y + hitTile.y) * 0.5, `СИНХРОН ×2! +${gained}`, '#FFD166');
        } else {
          playSfx('match');
          addFloat(hitTile.x, hitTile.y - 14, `+${gained}`, lvl.accent);
        }

        selectedTile = null;
        updateHud();

        if (remainingTargetPairs <= 0) {
          setTimeout(() => {
            if (isRunning) startBossStage();
          }, 420);
        } else if ((levelIdx % 8) + 1 >= 5) {
          // С 5-й эпохи перемешиваем оставшиеся фишки для азарта
          shuffleRemainingTiles();
        }
      }
    });

    // Крупный летающий голографический образец цели
    function drawFlyingTargetBeacon(t, lvl) {
      const bx = bossState ? cw * 0.5 : (cw * 0.5 + Math.sin(t * 1.6) * (cw * 0.24));
      const by = bossState ? ch * 0.36 : (48 + Math.cos(t * 2.4) * 6);
      const r = bossState ? 28 : 34;

      ctx.save();

      if (!bossState) {
        const trailX = cw * 0.5 + Math.sin((t - 0.18) * 1.6) * (cw * 0.24);
        const trailG = ctx.createLinearGradient(trailX, by, bx, by);
        trailG.addColorStop(0, 'rgba(0,0,0,0)');
        trailG.addColorStop(1, lvl.glow);
        ctx.strokeStyle = trailG;
        ctx.lineWidth = r * 1.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(trailX, by);
        ctx.lineTo(bx, by);
        ctx.stroke();
      }

      ctx.translate(bx, by);
      ctx.save();
      ctx.rotate(t * 1.8);
      ctx.strokeStyle = lvl.accent;
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, r + 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = 'rgba(5, 10, 26, 0.92)';
      ctx.strokeStyle = '#FFD166';
      ctx.shadowColor = lvl.accent;
      ctx.shadowBlur = 22;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.font = `bold ${bossState ? 30 : 38}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(targetSymbol, 0, 1);

      if (!bossState) {
        ctx.fillStyle = '#FFD166';
        ctx.strokeStyle = '#050A18';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(r * 0.52, -r * 0.92, 34, 20, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#050A18';
        ctx.font = '900 12px sans-serif';
        ctx.fillText(`×${remainingTargetPairs}`, r * 0.52 + 17, -r * 0.92 + 10);
      }

      ctx.restore();
    }

    function drawBoomerangBackground(t, lvl) {
      const grad = ctx.createLinearGradient(0, 0, 0, ch);
      grad.addColorStop(0, lvl.bgTop);
      grad.addColorStop(1, lvl.bgBot);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, cw, ch);

      const swing = Math.sin(t * 1.15);
      const zoom = 1 + Math.sin(t * 0.85) * 0.06;

      ctx.save();
      ctx.translate(cw * 0.5 + swing * 24, ch * 0.5 + Math.cos(t * 0.9) * 10);
      ctx.scale(zoom, zoom);
      ctx.translate(-cw * 0.5, -ch * 0.5);

      ctx.strokeStyle = lvl.accent;
      ctx.fillStyle = lvl.accent;

      if (lvl.boomerangType === 'planets') {
        ctx.globalAlpha = 0.16;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cw * 0.25, ch * 0.28, 46, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(cw * 0.25, ch * 0.28, 78, 22, -0.3 + swing * 0.15, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cw * 0.78, ch * 0.72, 62, 0, Math.PI * 2);
        ctx.stroke();
      } else if (lvl.boomerangType === 'volcano') {
        ctx.globalAlpha = 0.22;
        ctx.beginPath();
        ctx.moveTo(0, ch);
        ctx.lineTo(cw * 0.28, ch * 0.55);
        ctx.lineTo(cw * 0.55, ch);
        ctx.moveTo(cw * 0.42, ch);
        ctx.lineTo(cw * 0.76, ch * 0.48);
        ctx.lineTo(cw, ch);
        ctx.fill();
      } else if (lvl.boomerangType === 'ziggurat' || lvl.boomerangType === 'pyramids') {
        ctx.globalAlpha = 0.18;
        ctx.beginPath();
        ctx.moveTo(cw * 0.1, ch * 0.85);
        ctx.lineTo(cw * 0.5, ch * 0.38);
        ctx.lineTo(cw * 0.9, ch * 0.85);
        ctx.closePath();
        ctx.stroke();
      } else if (lvl.boomerangType === 'aurora') {
        ctx.globalAlpha = 0.2;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(0, ch * 0.3);
        ctx.bezierCurveTo(cw * 0.3, ch * (0.2 + swing * 0.1), cw * 0.7, ch * (0.4 - swing * 0.1), cw, ch * 0.25);
        ctx.stroke();
      } else if (lvl.boomerangType === 'gears') {
        ctx.globalAlpha = 0.14;
        ctx.lineWidth = 3;
        ctx.save();
        ctx.translate(cw * 0.5, ch * 0.5);
        ctx.rotate(swing * 0.6);
        ctx.beginPath();
        ctx.arc(0, 0, 110, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.globalAlpha = 0.15;
        ctx.lineWidth = 1.2;
        for (let i = -3; i <= 3; i++) {
          ctx.beginPath();
          ctx.moveTo(cw * 0.5 + i * 24, ch * 0.35);
          ctx.lineTo(cw * 0.5 + i * 75, ch);
          ctx.stroke();
        }
      }

      ctx.restore();
    }

    function drawBossAndReels(t, lvl) {
      const bx = cw * 0.5;
      const by = ch * 0.19;

      ctx.save();
      ctx.translate(bx, by);

      ctx.strokeStyle = lvl.accent;
      ctx.fillStyle = 'rgba(7, 11, 25, 0.82)';
      ctx.shadowColor = lvl.accent;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.5;

      ctx.beginPath();
      ctx.arc(0, 0, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (bossState.type === 'planet') {
        ctx.beginPath();
        ctx.ellipse(0, 0, 52, 13, -0.2, 0, Math.PI * 2);
        ctx.stroke();
      } else if (bossState.type === 'dino' || bossState.type === 'shedu') {
        ctx.beginPath();
        ctx.moveTo(-16, -24); ctx.lineTo(-24, -42); ctx.lineTo(-7, -28);
        ctx.moveTo(16, -24); ctx.lineTo(24, -42); ctx.lineTo(7, -28);
        ctx.stroke();
      } else if (bossState.type === 'sphinx') {
        ctx.beginPath();
        ctx.moveTo(-32, -8); ctx.lineTo(-40, 24); ctx.lineTo(-22, 24);
        ctx.moveTo(32, -8); ctx.lineTo(40, 24); ctx.lineTo(22, 24);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(0, -30); ctx.lineTo(0, -46);
        ctx.arc(0, -49, 4, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-10, -4, 3.8, 0, Math.PI * 2);
      ctx.arc(10, -4, 3.8, 0, Math.PI * 2);
      ctx.fill();

      const reelY = ch * 0.47 - by;
      const leftX = cw * 0.31 - bx;
      const rightX = cw * 0.69 - bx;

      ctx.strokeStyle = lvl.accent;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-24, 14);
      ctx.quadraticCurveTo(leftX * 0.8, 30, leftX, reelY);
      ctx.moveTo(24, 14);
      ctx.quadraticCurveTo(rightX * 0.8, 30, rightX, reelY);
      ctx.stroke();

      ctx.restore();

      const reelW = Math.min(96, cw * 0.28);
      const reelH = Math.min(180, ch * 0.40);
      const rTop = ch * 0.47;
      const centers = [cw * 0.31, cw * 0.69];

      centers.forEach((rx, idx) => {
        const reel = bossState.reels[idx];

        ctx.save();
        ctx.fillStyle = 'rgba(6, 12, 28, 0.92)';
        ctx.strokeStyle = reel.stopped ? '#39FF14' : lvl.accent;
        ctx.shadowColor = reel.stopped ? '#39FF14' : lvl.accent;
        ctx.shadowBlur = 14;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(rx - reelW * 0.5, rTop, reelW, reelH, 14);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;

        const midY = rTop + reelH * 0.5;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.fillRect(rx - reelW * 0.46, midY - 22, reelW * 0.92, 44);

        ctx.beginPath();
        ctx.roundRect(rx - reelW * 0.5, rTop, reelW, reelH, 14);
        ctx.clip();

        const len = reel.symbols.length;
        const stepH = 46;
        for (let k = -2; k <= 2; k++) {
          const rawIdx = Math.floor(reel.offset) + k;
          const frac = reel.offset - Math.floor(reel.offset);
          const symIdx = ((rawIdx % len) + len) % len;
          const sy = midY + (k - frac) * stepH;

          ctx.font = 'bold 26px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = (k === 0 && reel.stopped) ? '#FFD166' : '#FFFFFF';
          ctx.fillText(reel.symbols[symIdx], rx, sy);
        }
        ctx.restore();

        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = reel.stopped ? '#39FF14' : '#E8EEF5';
        ctx.fillText(reel.stopped ? 'СТОП ✓' : 'ТАП!', rx, rTop + reelH + 16);
      });
    }

    function frame(now) {
      const dt = Math.min(0.05, (now - lastTick) / 1000);
      lastTick = now;
      const t = now * 0.001;
      const lvl = getLvl();

      if (isRunning && !isPaused) {
        timeLeft -= dt;
        idleHintTimer += dt;
        if (timeLeft <= 0) {
          timeLeft = 0;
          isRunning = false;
          ovTitle.textContent = 'Время вышло!';
          ovSub.textContent = `Достигнута ${lvl.name}`;
          ovDesc.textContent = `Ваш счёт: ${score} очков. Попробуйте снова побить рекорд!`;
          startBtn.textContent = 'Играть ещё раз';
          overlay.style.display = 'flex';
        }
        updateHud();

        if (bossState) {
          bossState.reels.forEach(r => {
            if (!r.stopped) {
              r.offset = (r.offset + r.speed * dt) % r.symbols.length;
            }
          });
        }
      }

      drawBoomerangBackground(t, lvl);

      if (bossState) {
        drawBossAndReels(t, lvl);
      } else {
        const hintTile = idleHintTimer >= 5
          ? tiles.find(tile => !tile.matched && tile.sym === targetSymbol)
          : null;

        tiles.forEach(tile => {
          if (tile.matched) return;
          if (tile.shake > 0) tile.shake = Math.max(0, tile.shake - dt * 4);

          // Плавное скольжение при перемешивании с 5-й эпохи
          tile.x += (tile.baseX - tile.x) * Math.min(1, dt * 8);
          tile.y += (tile.baseY - tile.y) * Math.min(1, dt * 8);

          const floatX = tile.x + Math.sin(t * 2 + tile.phase) * 4 + (tile.shake > 0 ? Math.sin(t * 45) * 6 : 0);
          const floatY = tile.y + Math.cos(t * 1.8 + tile.phase) * 4;

          const isSel = selectedTile && selectedTile.id === tile.id;
          const isClock = tile.sym === '⏳';
          const isHint = hintTile && hintTile.id === tile.id;

          ctx.save();
          if (isHint) {
            ctx.beginPath();
            ctx.arc(floatX, floatY, tile.radius + 5 + Math.sin(t * 8) * 3, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255, 209, 102, 0.75)';
            ctx.lineWidth = 2;
            ctx.stroke();
          }

          ctx.beginPath();
          ctx.arc(floatX, floatY, tile.radius, 0, Math.PI * 2);
          ctx.fillStyle = isSel ? 'rgba(0, 245, 255, 0.28)' : (isClock ? 'rgba(245, 176, 65, 0.22)' : 'rgba(7, 11, 25, 0.76)');
          ctx.strokeStyle = isSel ? '#FFD166' : (isClock ? '#F5B041' : lvl.accent);
          ctx.shadowColor = isSel ? '#FFD166' : (isClock ? '#F5B041' : lvl.accent);
          ctx.shadowBlur = isSel ? 16 : 8;
          ctx.lineWidth = isSel ? 3 : 1.8;
          ctx.fill();
          ctx.stroke();
          ctx.shadowBlur = 0;

          ctx.font = `bold ${Math.floor(tile.radius * 0.95)}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#FFFFFF';
          ctx.fillText(tile.sym, floatX, floatY + 1);
          ctx.restore();
        });
      }

      if (isRunning) {
        drawFlyingTargetBeacon(t, lvl);
      }

      for (let i = effects.length - 1; i >= 0; i--) {
        const ef = effects[i];
        ef.life -= dt * 2.4;
        if (ef.life <= 0) {
          effects.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = ef.life;
        if (ef.type === 'arc') {
          ctx.strokeStyle = ef.color;
          ctx.shadowColor = ef.color;
          ctx.shadowBlur = 14;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(ef.x1, ef.y1);
          ctx.lineTo(ef.x2, ef.y2);
          ctx.stroke();
        } else {
          ef.x += ef.vx;
          ef.y += ef.vy;
          ctx.fillStyle = ef.color;
          ctx.beginPath();
          ctx.arc(ef.x, ef.y, 3 * ef.life, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      for (let i = floatTexts.length - 1; i >= 0; i--) {
        const ft = floatTexts[i];
        ft.y -= 28 * dt;
        ft.life -= dt * 1.1;
        if (ft.life <= 0) {
          floatTexts.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = ft.life;
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      }

      if (isPaused && isRunning) {
        ctx.fillStyle = 'rgba(5, 10, 22, 0.74)';
        ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = '#00F5FF';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ПАУЗА', cw * 0.5, ch * 0.47);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = '12px sans-serif';
        ctx.fillText('Коснитесь поля или нажмите ▶', cw * 0.5, ch * 0.53);
      }

      animId = requestAnimationFrame(frame);
    }

    animId = requestAnimationFrame(frame);
  }

  window.BoraGameDuo = {
    mount,
    stop: stopGame
  };
})();
