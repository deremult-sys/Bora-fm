/* ==========================================================================
   BORA FM — Игра «ДУО: 8 эпох истории» (game-duo.js)
   - Тап двумя пальцами по одинаковым знакам (от 10 до 30+ символов)
   - 8 кардинально разных уровней + живой второй план «Бумеранг»
   - Уникальные Боссы (Планета, Динозавр, Шеду, Сфинкс, Робот...) держат 2 барабана (2..7 ячеек)
   - Процедурные неоновые звуки поверх фоновой музыки Suno
   ========================================================================== */

(() => {
  'use strict';

  const SLASH = String.fromCharCode(47);
  const AUDIO_USER = 'deremult-sys';
  const GAME_MUSIC_URL = 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-audio' + SLASH + 'game-luca.m4a';

  // Словари символов от 10 до 32+ знаков на каждый уровень
  const SYMBOLS_COSMOS = ['🪐', '🌍', '🌕', '☄️', '🌟', '☀️', '🌌', '🛰️', '🛸', '🔭', '✨', '💫'];
  const SYMBOLS_DINO = ['🦖', '🦕', '🌋', '🥚', '🦴', '🌿', '🦎', '🐊', '🪨', '🔥', '☄️', '🌴', '🐾', '🐚'];
  const SYMBOLS_CUNEIFORM = [
    '𒀭', '𒈗', '𒆠', '𒌓', '𒀀', '𒂍', '𒃲', '𒅆', '𒌋', '𒁹',
    '𒈨', '𒉡', '𒊕', '𒋗', '𒌌', '𒍣', '𒀉', '𒁀', '𒄑', '𒆳'
  ];
  const SYMBOLS_EGYPT = [
    '𓂀', '𓆣', '𓋹', '𓇳', '𓆸', '𓅃', '𓆙', '𓈖', '𓉐', '𓊹',
    '𓌀', '𓍿', '𓎛', '𓏏', '𓐍', '𓁹', '𓃭', '𓄿', '𓅓', '𓆑', ' orchid', '𓈗', '𓉔', '𓊽'
  ].map(s => s.length > 2 ? '𓆼' : s);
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
      pairCount: 4,
      targetPairs: 2,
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
      pairCount: 5,
      targetPairs: 2,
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
      pairCount: 6,
      targetPairs: 3,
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
      pairCount: 6,
      targetPairs: 3,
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
      pairCount: 7,
      targetPairs: 3,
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
      pairCount: 7,
      targetPairs: 4,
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
      pairCount: 8,
      targetPairs: 4,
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
      pairCount: 8,
      targetPairs: 4,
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

  // Процедурные яркие звуки поверх фоновой музыки (Web Audio API)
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
        // Двойной аккорд за одновременный тап двумя пальцами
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

    // Верхняя панель: Назад, Задание «Найди (×2)», Таймер (Никси), Очки, Звук
    const hud = document.createElement('div');
    hud.style.cssText = [
      'display: flex',
      'align-items: center',
      'justify-content: space-between',
      'gap: 5px',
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

    // Светящееся табло «Найди: [знак] (×2)»
    const targetBox = document.createElement('div');
    targetBox.style.cssText = [
      'display: inline-flex',
      'align-items: center',
      'gap: 5px',
      'padding: 3px 9px',
      'border-radius: 999px',
      'background: rgba(0, 245, 255, 0.14)',
      'border: 1px solid #00F5FF',
      'box-shadow: 0 0 12px rgba(0, 245, 255, 0.35)',
      'font-size: 12px',
      'font-weight: 800',
      'color: #FFFFFF'
    ].join(';');
    const targetLabel = document.createElement('span');
    targetLabel.textContent = 'Найди:';
    const targetSymEl = document.createElement('span');
    targetSymEl.style.cssText = 'font-size: 16px; line-height: 1;';
    targetSymEl.textContent = '🪐';
    const targetCountEl = document.createElement('span');
    targetCountEl.style.color = '#00F5FF';
    targetCountEl.textContent = '(×2)';
    targetBox.append(targetLabel, targetSymEl, targetCountEl);

    // Газоразрядный таймер
    const timerLamp = document.createElement('span');
    timerLamp.className = 'nixie-tube';
    timerLamp.textContent = '45с';

    const scoreEl = document.createElement('span');
    scoreEl.style.cssText = 'font-size:11.5px;font-weight:800;color:#FFD166;font-variant-numeric:tabular-nums;';
    scoreEl.textContent = '0';

    const soundBtn = document.createElement('button');
    soundBtn.style.cssText = 'background:rgba(245,176,65,0.16);border:1px solid #F5B041;color:#F5B041;border-radius:7px;padding:3px 6px;font-size:10px;font-weight:700;cursor:pointer;';
    soundBtn.textContent = isSoundOn ? '🔊' : '🔇';

    hud.append(backBtn, targetBox, timerLamp, scoreEl, soundBtn);

    // Полоска текущей эпохи и комбо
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

    // Начальный / финальный экран с крупным названием «ДУО»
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
    ovDesc.textContent = 'Смотрите на знак «Найди» наверху и тапайте двумя пальцами по одинаковым символам! В конце каждой эпохи Босс вынесет два вращающихся барабана — остановите их на загаданном знаке.';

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
    let timeLeft = 45;
    let lastTick = performance.now();
    let combo = 1;

    let targetSymbol = '🪐';
    let remainingTargetPairs = 2;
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
      scoreEl.textContent = String(score);
      timerLamp.textContent = `${Math.max(0, Math.ceil(timeLeft))}с`;
      targetSymEl.textContent = targetSymbol;
      targetCountEl.textContent = bossState ? '(БОСС!)' : `(×${remainingTargetPairs})`;
      targetBox.style.borderColor = lvl.accent;
      targetBox.style.boxShadow = `0 0 12px ${lvl.glow}`;
      eraText.style.color = lvl.accent;
      eraText.textContent = `Ур. ${(levelIdx % 8) + 1}/8 • ${lvl.name}`;
      comboText.textContent = `Серия ×${combo.toFixed(1).replace('.0', '')}`;

      if (score > bestScore) {
        bestScore = score;
        localStorage.setItem('bora_duo_best', String(bestScore));
        bestEl.textContent = `Лучший счёт ДУО: ${bestScore}`;
      }
    }

    // Генерация пар на поле (с похожими знаками-обманками)
    function spawnWaveForLevel() {
      const lvl = getLvl();
      bossState = null;
      selectedTile = null;
      tiles = [];

      const pool = [...lvl.symbols].sort(() => Math.random() - 0.5);
      targetSymbol = pool[0];
      remainingTargetPairs = lvl.targetPairs;

      const pairSymbols = [];
      for (let i = 0; i < lvl.targetPairs; i++) {
        pairSymbols.push(targetSymbol);
      }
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

      const cols = allItems.length <= 8 ? 3 : 4;
      const rows = Math.ceil(allItems.length / cols);
      const cellW = (cw - 32) / cols;
      const cellH = (ch - 44) / rows;

      allItems.forEach((item, idx) => {
        const c = idx % cols;
        const r = Math.floor(idx / cols);
        const cx = 16 + cellW * (c + 0.5);
        const cy = 22 + cellH * (r + 0.5);
        tiles.push({
          id: idx,
          sym: item.sym,
          x: cx,
          y: cy,
          baseX: cx,
          baseY: cy,
          radius: Math.min(cellW, cellH) * 0.34,
          phase: Math.random() * Math.PI * 2,
          shake: 0,
          matched: false
        });
      });

      updateHud();
    }

    // Запуск Босса эпохи с 2 вращающимися барабанами (2..7 ячеек)
    function startBossStage() {
      const lvl = getLvl();
      tiles = [];
      selectedTile = null;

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
      addFloat(cw * 0.5, ch * 0.22, `БОСС: ${lvl.bossName}!`, lvl.accent);
      updateHud();
    }

    function nextLevel() {
      levelIdx += 1;
      timeLeft = Math.min(60, timeLeft + 12);
      spawnWaveForLevel();
    }

    function resetGame() {
      resize();
      levelIdx = 0;
      score = 0;
      timeLeft = 45;
      combo = 1;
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

    // Обработка тапов (включая одновременный тап двумя пальцами!)
    canvas.addEventListener('pointerdown', (e) => {
      if (!isRunning) return;
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const now = performance.now();
      const lvl = getLvl();

      // 1. Режим Босса: остановка левого или правого барабана
      if (bossState) {
        const reelW = Math.min(96, cw * 0.28);
        const reelH = Math.min(185, ch * 0.42);
        const reelY = ch * 0.44;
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

        // Проверяем, остановлены ли оба барабана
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
            // В лёгком режиме барабаны просто снова раскручиваются для новой попытки
            playSfx('wrong');
            addFloat(cw * 0.5, ch * 0.36, `Нужен знак ${targetSymbol}! Ещё раз!`, '#FF6B6B');
            setTimeout(() => {
              if (bossState) {
                bossState.reels.forEach(r => { r.stopped = false; });
              }
            }, 550);
          }
        }
        return;
      }

      // 2. Обычная волна: поиск тапнутого символа
      let hitTile = null;
      for (const t of tiles) {
        if (t.matched) continue;
        if (Math.hypot(px - t.x, py - t.y) <= t.radius * 1.15) {
          hitTile = t;
          break;
        }
      }

      if (!hitTile) return;

      // Проверяем, подходит ли знак под задание «Найди»
      if (hitTile.sym !== targetSymbol) {
        hitTile.shake = 1;
        combo = 1;
        playSfx('wrong');
        addFloat(hitTile.x, hitTile.y - 16, `Ищем ${targetSymbol}`, '#FF6B6B');
        updateHud();
        return;
      }

      if (!selectedTile || selectedTile.id === hitTile.id) {
        selectedTile = hitTile;
        lastTapTime = now;
        playSfx('tap');
        addBurst(hitTile.x, hitTile.y, lvl.accent, 8);
      } else {
        // Найдена пара загаданного знака!
        const isSimultaneous = (now - lastTapTime) < 320;
        hitTile.matched = true;
        selectedTile.matched = true;

        const basePts = isSimultaneous ? 100 : 50;
        const gained = Math.round(basePts * combo);
        score += gained;
        timeLeft = Math.min(60, timeLeft + 3);
        combo = Math.min(3, combo + 0.5);
        remainingTargetPairs -= 1;

        // Неоновая дуга между двумя пальцами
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
        }
      }
    });

    // Второй план «Бумеранг» (плавное движение туда-сюда для каждой эпохи)
    function drawBoomerangBackground(t, lvl) {
      const grad = ctx.createLinearGradient(0, 0, 0, ch);
      grad.addColorStop(0, lvl.bgTop);
      grad.addColorStop(1, lvl.bgBot);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, cw, ch);

      // Маятник бумеранга (-1 .. +1)
      const swing = Math.sin(t * 1.15);
      const zoom = 1 + Math.sin(t * 0.85) * 0.06;

      ctx.save();
      ctx.translate(cw * 0.5 + swing * 24, ch * 0.5 + Math.cos(t * 0.9) * 10);
      ctx.scale(zoom, zoom);
      ctx.translate(-cw * 0.5, -ch * 0.5);

      ctx.strokeStyle = lvl.accent;
      ctx.fillStyle = lvl.accent;

      if (lvl.boomerangType === 'planets') {
        // Кольца и орбиты планет на заднем плане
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
        // Силуэты вулканов и парящих птеродактилей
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
        // Зиккурат / Пирамиды
        ctx.globalAlpha = 0.18;
        ctx.beginPath();
        ctx.moveTo(cw * 0.1, ch * 0.85);
        ctx.lineTo(cw * 0.5, ch * 0.38);
        ctx.lineTo(cw * 0.9, ch * 0.85);
        ctx.closePath();
        ctx.stroke();
      } else if (lvl.boomerangType === 'aurora') {
        // Волны северного сияния
        ctx.globalAlpha = 0.2;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(0, ch * 0.3);
        ctx.bezierCurveTo(cw * 0.3, ch * (0.2 + swing * 0.1), cw * 0.7, ch * (0.4 - swing * 0.1), cw, ch * 0.25);
        ctx.stroke();
      } else if (lvl.boomerangType === 'gears') {
        // Огромные фоновые шестерни туда-сюда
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
        // Квантовая сетка горизонта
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

    // Отрисовка персонажа-Босса, который держит 2 барабана на лапах/руках
    function drawBossAndReels(t, lvl) {
      const bx = cw * 0.5;
      const by = ch * 0.23;

      ctx.save();
      ctx.translate(bx, by);

      // Силуэт Босса эпохи
      ctx.strokeStyle = lvl.accent;
      ctx.fillStyle = 'rgba(7, 11, 25, 0.82)';
      ctx.shadowColor = lvl.accent;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.5;

      // Голова / корпус Босса
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Детали конкретного Босса (рога динозавра, кольца планеты, уши сфинкса, антенны робота)
      if (bossState.type === 'planet') {
        ctx.beginPath();
        ctx.ellipse(0, 0, 56, 14, -0.2, 0, Math.PI * 2);
        ctx.stroke();
      } else if (bossState.type === 'dino' || bossState.type === 'shedu') {
        // Гребень / рога
        ctx.beginPath();
        ctx.moveTo(-18, -28); ctx.lineTo(-26, -46); ctx.lineTo(-8, -32);
        ctx.moveTo(18, -28); ctx.lineTo(26, -46); ctx.lineTo(8, -32);
        ctx.stroke();
      } else if (bossState.type === 'sphinx') {
        // Немес фараона
        ctx.beginPath();
        ctx.moveTo(-36, -10); ctx.lineTo(-44, 28); ctx.lineTo(-24, 28);
        ctx.moveTo(36, -10); ctx.lineTo(44, 28); ctx.lineTo(24, 28);
        ctx.stroke();
      } else {
        // Антенны / корона энергии
        ctx.beginPath();
        ctx.moveTo(0, -34); ctx.lineTo(0, -52);
        ctx.arc(0, -55, 4, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Светящиеся глаза Босса
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-11, -5, 4, 0, Math.PI * 2);
      ctx.arc(11, -5, 4, 0, Math.PI * 2);
      ctx.fill();

      // Вытянутые лапы / манипуляторы, держащие левый и правый барабаны
      const reelY = ch * 0.44 - by;
      const leftX = cw * 0.31 - bx;
      const rightX = cw * 0.69 - bx;

      ctx.strokeStyle = lvl.accent;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-28, 16);
      ctx.quadraticCurveTo(leftX * 0.8, 34, leftX, reelY);
      ctx.moveTo(28, 16);
      ctx.quadraticCurveTo(rightX * 0.8, 34, rightX, reelY);
      ctx.stroke();

      ctx.restore();

      // Отрисовка двух вращающихся барабанов (2..7 ячеек)
      const reelW = Math.min(96, cw * 0.28);
      const reelH = Math.min(185, ch * 0.42);
      const rTop = ch * 0.44;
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

        // Линия прицела по центру барабана
        const midY = rTop + reelH * 0.5;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.fillRect(rx - reelW * 0.46, midY - 22, reelW * 0.92, 44);

        // Отрисовка ячеек барабана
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

        // Подпись кнопки под барабаном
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

      if (isRunning) {
        timeLeft -= dt;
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
        // Отрисовка парящих знаков-пар
        tiles.forEach(tile => {
          if (tile.matched) return;
          if (tile.shake > 0) tile.shake = Math.max(0, tile.shake - dt * 4);

          const floatX = tile.baseX + Math.sin(t * 2 + tile.phase) * 4 + (tile.shake > 0 ? Math.sin(t * 45) * 6 : 0);
          const floatY = tile.baseY + Math.cos(t * 1.8 + tile.phase) * 4;
          tile.x = floatX;
          tile.y = floatY;

          const isSel = selectedTile && selectedTile.id === tile.id;
          ctx.save();
          ctx.beginPath();
          ctx.arc(floatX, floatY, tile.radius, 0, Math.PI * 2);
          ctx.fillStyle = isSel ? 'rgba(0, 245, 255, 0.28)' : 'rgba(7, 11, 25, 0.76)';
          ctx.strokeStyle = isSel ? '#FFD166' : lvl.accent;
          ctx.shadowColor = isSel ? '#FFD166' : lvl.accent;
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

      // Неоновые дуги и искры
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

      // Всплывающие очки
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

      animId = requestAnimationFrame(frame);
    }

    animId = requestAnimationFrame(frame);
  }

  window.BoraGameDuo = {
    mount,
    stop: stopGame
  };
})();
