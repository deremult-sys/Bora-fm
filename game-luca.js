/* ==========================================================================
   BORA FM — Игра «Эволюция: 8 эпох Земли» (game-luca.js)
   - Две клетки под две руки на смартфонах / одна клетка на Windows
   - Настоящее удлинение цепочки ДНК
   - Анимированные песочные часы очков до Босса
   - 8 уровней по хронологии Земли + сбалансированные Боссы Bora FM
   ========================================================================== */

(() => {
  'use strict';

  const SLASH = String.fromCharCode(47);
  const AUDIO_USER = 'deremult-sys';
  const GAME_MUSIC_FILE = 'game1.m4a';
  const GAME_MUSIC_URL = 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-audio' + SLASH + GAME_MUSIC_FILE;

  const LEVELS = [
    {
      num: 1,
      name: 'Эпоха 1: Первая клетка LUCA',
      era: '3,8 млрд лет назад',
      targetScore: 180,
      hasBoss: false,
      color: '#58D68D',
      accent: '#2ECC71',
      foodSpeed: 1.25
    },
    {
      num: 2,
      name: 'Эпоха 2: Кислородная революция',
      era: '2,4 млрд лет назад',
      targetScore: 420,
      hasBoss: true,
      bossName: 'Циано-вихрь',
      bossHp: 4,
      color: '#5DADE2',
      accent: '#3498DB',
      foodSpeed: 1.4
    },
    {
      num: 3,
      name: 'Эпоха 3: Кембрийский взрыв',
      era: '541 млн лет назад',
      targetScore: 720,
      hasBoss: false,
      color: '#48C9B0',
      accent: '#1ABC9C',
      foodSpeed: 1.55
    },
    {
      num: 4,
      name: 'Эпоха 4: Первый лес планеты',
      era: '385 млн лет назад',
      targetScore: 1080,
      hasBoss: true,
      bossName: 'Споровое ядро',
      bossHp: 5,
      color: '#82E0AA',
      accent: '#27AE60',
      foodSpeed: 1.65
    },
    {
      num: 5,
      name: 'Эпоха 5: Эра динозавров',
      era: '205 млн лет назад',
      targetScore: 1500,
      hasBoss: false,
      color: '#F5B041',
      accent: '#E67E22',
      foodSpeed: 1.75
    },
    {
      num: 6,
      name: 'Эпоха 6: Астероид Чиксулуб',
      era: '66 млн лет назад',
      targetScore: 2000,
      hasBoss: true,
      bossName: 'Ядро Чиксулуб',
      bossHp: 6,
      color: '#EC7063',
      accent: '#E74C3C',
      foodSpeed: 1.85
    },
    {
      num: 7,
      name: 'Эпоха 7: Ледниковый период',
      era: '20 тыс. лет назад',
      targetScore: 2600,
      hasBoss: false,
      color: '#AED6F1',
      accent: '#85C1E9',
      foodSpeed: 1.95
    },
    {
      num: 8,
      name: 'Эпоха 8: Искры разума (Homo sapiens)',
      era: '300 тыс. лет назад',
      targetScore: 3300,
      hasBoss: true,
      bossName: 'Резонанс Bora FM',
      bossHp: 8,
      color: '#F7DC6F',
      accent: '#F5B041',
      foodSpeed: 2.05
    }
  ];

  let animId = null;
  let gameAudio = null;
  let isMusicOn = true;

     let sfxCtx = null;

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

      if (type === 'eat') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(840, now + 0.08);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.start(now);
        osc.stop(now + 0.09);
      } else if (type === 'gold') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.setValueAtTime(990, now + 0.06);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === 'powerup') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(660, now + 0.06);
        osc.frequency.setValueAtTime(880, now + 0.12);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === 'break') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.14);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === 'hurt') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.linearRampToValueAtTime(95, now + 0.18);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (type === 'levelup') {
        osc.type = 'triangle';
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
          osc.frequency.setValueAtTime(freq, now + idx * 0.07);
        });
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
        osc.start(now);
        osc.stop(now + 0.38);
      }
    } catch (_) {}
  }


  function stopGame() {
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
    if (gameAudio) {
      gameAudio.pause();
    }
  }

  function isTouchEnvironment() {
    return ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  }

  function mount(container) {
    stopGame();
    if (!container) return;

    container.textContent = '';

    const isDualMode = isTouchEnvironment();

    const wrap = document.createElement('div');
    wrap.style.cssText = [
      'position: relative',
      'width: 100%',
      'height: 100%',
      'display: flex',
      'flex-direction: column',
      'border-radius: 16px',
      'overflow: hidden',
      'border: 1px solid rgba(232, 238, 245, 0.14)',
      'background: rgba(5, 11, 24, 0.74)'
    ].join(';');

    const hud = document.createElement('div');
    hud.style.cssText = [
      'display: flex',
      'align-items: center',
      'justify-content: space-between',
      'gap: 6px',
      'padding: 7px 10px',
      'background: rgba(7, 11, 25, 0.92)',
      'border-bottom: 1px solid rgba(232, 238, 245, 0.12)',
      'font-size: 11px',
      'font-weight: 700',
      'z-index: 3'
    ].join(';');

    const levelEl = document.createElement('span');
    levelEl.style.color = '#85C1E9';
    levelEl.textContent = 'Ур. 1/8';

    const massEl = document.createElement('span');
    massEl.style.color = '#58D68D';
    massEl.textContent = 'Масса: 6';

    const hourglassWrap = document.createElement('div');
    hourglassWrap.style.cssText = 'display: inline-flex; align-items: center; gap: 5px; color: #F5B041;';

    const hgCanvas = document.createElement('canvas');
    hgCanvas.width = 18;
    hgCanvas.height = 22;
    hgCanvas.style.cssText = 'width: 18px; height: 22px; display: block;';
    const hgCtx = hgCanvas.getContext('2d');

    const scoreEl = document.createElement('span');
    scoreEl.textContent = '0 / 180';

    hourglassWrap.append(hgCanvas, scoreEl);

    const soundBtn = document.createElement('button');
    soundBtn.style.cssText = [
      'background: rgba(245, 176, 65, 0.16)',
      'border: 1px solid #F5B041',
      'color: #F5B041',
      'border-radius: 7px',
      'padding: 3px 7px',
      'font-size: 10px',
      'font-weight: 700',
      'cursor: pointer'
    ].join(';');
    soundBtn.textContent = isMusicOn ? 'Звук: ВКЛ' : 'Звук: ВЫКЛ';

    hud.append(levelEl, massEl, hourglassWrap, soundBtn);

    const eraBanner = document.createElement('div');
    eraBanner.style.cssText = [
      'text-align: center',
      'font-size: 10.5px',
      'font-weight: 600',
      'letter-spacing: 0.03em',
      'color: #8FA3BF',
      'background: rgba(7, 11, 25, 0.65)',
      'padding: 3px 8px',
      'border-bottom: 1px solid rgba(232, 238, 245, 0.06)',
      'z-index: 2'
    ].join(';');
    eraBanner.textContent = 'Эпоха 1: Первая клетка LUCA • 3,8 млрд лет назад';

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'flex: 1; width: 100%; height: 100%; display: block; touch-action: none;';
    wrap.append(hud, eraBanner, canvas);

    const overlay = document.createElement('div');
    overlay.style.cssText = [
      'position: absolute',
      'inset: 38px 0 0 0',
      'background: rgba(5, 10, 22, 0.86)',
      'backdrop-filter: blur(8px)',
      'display: flex',
      'flex-direction: column',
      'align-items: center',
      'justify-content: center',
      'text-align: center',
      'padding: 20px',
      'gap: 11px',
      'z-index: 4'
    ].join(';');

    const ovTitle = document.createElement('h2');
    ovTitle.style.cssText = 'font-size: 18px; color: #F5B041; margin: 0;';
    ovTitle.textContent = 'Эволюция: 8 эпох Земли';

    const ovDesc = document.createElement('p');
    ovDesc.style.cssText = 'font-size: 13px; color: #E8EEF5; line-height: 1.5; max-width: 290px;';
    ovDesc.textContent = isDualMode
      ? 'Управляйте двумя клетками LUCA одновременно двумя пальцами! Догоняйте молекулы, удлиняйте цепи ДНК и уклоняйтесь от шипастых мин Босса.'
      : 'Догоняйте молекулы, удлиняйте цепь ДНК, разбивайте синие кристаллы и уклоняйтесь от шипастых мин Босса!';

    const bestInfo = document.createElement('div');
    bestInfo.style.cssText = 'font-size: 12px; color: #85C1E9; font-weight: 700;';
    let bestScore = Number(localStorage.getItem('bora_luca_best') || 0);
    bestInfo.textContent = `Лучший результат: ${bestScore}`;

    const startBtn = document.createElement('button');
    startBtn.className = 'action-link-btn';
    startBtn.style.maxWidth = '220px';
    startBtn.textContent = 'Начать эволюцию';

    overlay.append(ovTitle, ovDesc, bestInfo, startBtn);
    wrap.appendChild(overlay);
    container.appendChild(wrap);

    if (!gameAudio) {
      gameAudio = new Audio();
      gameAudio.loop = true;
      gameAudio.preload = 'auto';
       gameAudio.volume = 0.35;

    }
    gameAudio.src = GAME_MUSIC_URL;

    function syncGameAudio() {
      if (isMusicOn) {
        gameAudio.play().catch(() => {});
      } else {
        gameAudio.pause();
      }
      soundBtn.textContent = isMusicOn ? 'Звук: ВКЛ' : 'Звук: ВЫКЛ';
    }

    soundBtn.addEventListener('click', () => {
      isMusicOn = !isMusicOn;
      syncGameAudio();
    });

    function drawHourglass(progressRatio, isBossActive) {
      const ratio = Math.max(0, Math.min(1, progressRatio));
      hgCtx.clearRect(0, 0, 18, 22);

      hgCtx.strokeStyle = isBossActive ? '#EC7063' : '#F5B041';
      hgCtx.lineWidth = 1.4;

      hgCtx.beginPath();
      hgCtx.moveTo(3, 2);
      hgCtx.lineTo(15, 2);
      hgCtx.lineTo(10, 11);
      hgCtx.lineTo(15, 20);
      hgCtx.lineTo(3, 20);
      hgCtx.lineTo(8, 11);
      hgCtx.closePath();
      hgCtx.stroke();

      const topFill = 1 - ratio;
      if (topFill > 0.05) {
        hgCtx.fillStyle = 'rgba(245, 176, 65, 0.75)';
        const yTop = 3 + (1 - topFill) * 7;
        const halfW = 5 * topFill;
        hgCtx.beginPath();
        hgCtx.moveTo(9 - halfW, yTop);
        hgCtx.lineTo(9 + halfW, yTop);
        hgCtx.lineTo(9, 10.5);
        hgCtx.closePath();
        hgCtx.fill();
      }

      if (ratio > 0.03) {
        hgCtx.fillStyle = isBossActive ? '#EC7063' : '#F5B041';
        const yBot = 19.5 - ratio * 7.5;
        const halfW = 1.2 + ratio * 4.2;
        hgCtx.beginPath();
        hgCtx.moveTo(9 - halfW, yBot);
        hgCtx.lineTo(9 + halfW, yBot);
        hgCtx.lineTo(14.2, 19.5);
        hgCtx.lineTo(3.8, 19.5);
        hgCtx.closePath();
        hgCtx.fill();
      }

      if (ratio < 0.99 && !isBossActive) {
        hgCtx.fillStyle = '#FFE599';
        hgCtx.fillRect(8.5, 10.5, 1, 8.5);
      }
    }

    const ctx = canvas.getContext('2d');
    let cw = 320;
    let ch = 460;
    let isRunning = false;
    let score = 0;
    let mass = 6;
    let levelIndex = 0;
    let levelStartScore = 0;
    let endlessMode = false;
    let invulnTimer = 0;

    const players = [];
    const activePointers = new Map();
    const keys = {};

    let foods = [];
    let obstacles = [];
    let boss = null;
    let bossBullets = [];
    let particles = [];
    let floatTexts = [];

    function createPlayers() {
      players.length = 0;
      if (isDualMode) {
        players.push({
          id: 0,
          x: cw * 0.32,
          y: ch * 0.62,
          vx: 0,
          vy: 0,
          radius: 12,
          color: '#58D68D',
          coreColor: '#E8EEF5',
          pointerId: null,
          targetX: cw * 0.32,
          targetY: ch * 0.62,
          hasTarget: false,
          segments: []
        });
        players.push({
          id: 1,
          x: cw * 0.68,
          y: ch * 0.62,
          vx: 0,
          vy: 0,
          radius: 12,
          color: '#5DADE2',
          coreColor: '#E8EEF5',
          pointerId: null,
          targetX: cw * 0.68,
          targetY: ch * 0.62,
          hasTarget: false,
          segments: []
        });
      } else {
        players.push({
          id: 0,
          x: cw * 0.5,
          y: ch * 0.6,
          vx: 0,
          vy: 0,
          radius: 13,
          color: '#58D68D',
          coreColor: '#E8EEF5',
          pointerId: null,
          targetX: cw * 0.5,
          targetY: ch * 0.6,
          hasTarget: false,
          segments: []
        });
      }

      players.forEach(p => {
        for (let i = 0; i < 6; i++) {
          p.segments.push({ x: p.x, y: p.y + i * 7 });
        }
      });
    }

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      cw = Math.max(240, rect.width);
      ch = Math.max(280, rect.height);
      const dpr = window.devicePixelRatio || 1;
      canvas.width = cw * dpr;
      canvas.height = ch * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();

    function getCurrentLevel() {
      return LEVELS[Math.min(levelIndex, LEVELS.length - 1)];
    }

    function spawnFood(isGolden = false) {
      const lvl = getCurrentLevel();
      const margin = 22;
      const angle = Math.random() * Math.PI * 2;
      const spd = lvl.foodSpeed * (isGolden ? 1.35 : 0.9 + Math.random() * 0.35);
      foods.push({
        x: margin + Math.random() * (cw - margin * 2),
        y: margin + Math.random() * (ch - margin * 2),
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        radius: isGolden ? 8 : 6,
        value: isGolden ? 3 : 1,
        isGolden,
        wobble: Math.random() * Math.PI * 2
      });
    }

    function spawnObstacle() {
      const margin = 34;
      const breakableCount = obstacles.filter(o => o.reqMass <= mass).length;
      const makeBreakable = breakableCount < 2;

      const reqMass = makeBreakable
        ? Math.max(5, Math.floor(mass * (0.6 + Math.random() * 0.38)))
        : Math.floor(mass + 7 + Math.random() * 14);

      let ox = margin + Math.random() * (cw - margin * 2);
      let oy = margin + Math.random() * (ch - margin * 2);

      for (const p of players) {
        if (Math.hypot(ox - p.x, oy - p.y) < 90) {
          ox = cw - ox;
          oy = ch - oy;
        }
      }

      obstacles.push({
        x: ox,
        y: oy,
        radius: 17 + Math.min(13, reqMass * 0.14),
        reqMass,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.015,
        sides: 5 + Math.floor(Math.random() * 3)
      });
    }

    function spawnBossForLevel(lvl) {
      bossBullets = [];
      obstacles = obstacles.filter(o => o.reqMass <= mass);
      const reqHitMass = Math.max(6, Math.floor(mass * 0.72));
      const adjustedHp = Math.max(3, (lvl.bossHp || 4) - 1);
      boss = {
        name: lvl.bossName || 'Космическое ядро',
        x: cw * 0.5,
        y: ch * 0.22,
        vx: 1.15,
        vy: 0.35,
        radius: 34,
        hp: adjustedHp,
        maxHp: adjustedHp,
        reqMass: reqHitMass,
        rot: 0,
        shootTimer: 0,
        hitFlash: 0
      };
      addFloatText(cw * 0.5, ch * 0.38, `БОСС: ${boss.name}!`, '#EC7063');
    }

    function spawnParticles(x, y, color, count = 14) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 1.1 + Math.random() * 3.6;
        particles.push({
          x,
          y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          life: 1,
          decay: 0.025 + Math.random() * 0.025,
          r: 2 + Math.random() * 2.8,
          color
        });
      }
    }

    function addFloatText(x, y, text, color) {
      floatTexts.push({ x, y, text, color, life: 1 });
    }

    function updateHud() {
      const lvl = getCurrentLevel();
      levelEl.textContent = endlessMode ? 'Бескон.' : `Ур. ${lvl.num}/8`;
      massEl.textContent = `Масса: ${mass}`;

      if (score > bestScore) {
        bestScore = score;
        localStorage.setItem('bora_luca_best', String(bestScore));
        bestInfo.textContent = `Лучший результат: ${bestScore}`;
      }

      if (boss) {
        scoreEl.textContent = `Босс: ${boss.hp}/${boss.maxHp}`;
        drawHourglass(1 - boss.hp / boss.maxHp, true);
      } else if (endlessMode) {
        scoreEl.textContent = `Счёт: ${score}`;
        drawHourglass((score % 500) / 500, false);
      } else {
        const span = Math.max(1, lvl.targetScore - levelStartScore);
        const gained = Math.max(0, score - levelStartScore);
        const ratio = Math.min(1, gained / span);
        scoreEl.textContent = `${score}/${lvl.targetScore}`;
        drawHourglass(ratio, false);
      }
    }

    function advanceLevel() {
      if (levelIndex < LEVELS.length - 1) {
        levelStartScore = score;
        levelIndex += 1;
        const nextLvl = getCurrentLevel();
        eraBanner.textContent = `${nextLvl.name} • ${nextLvl.era}`;
        eraBanner.style.color = nextLvl.color;
        mass += 3;
         playSfx('levelup');

        spawnParticles(cw * 0.5, ch * 0.5, nextLvl.color, 26);
        addFloatText(cw * 0.5, ch * 0.45, `${nextLvl.name}!`, nextLvl.color);
      } else if (!endlessMode) {
        endlessMode = true;
        eraBanner.textContent = 'Свободная эволюция • Бесконечный режим';
        eraBanner.style.color = '#F5B041';
        addFloatText(cw * 0.5, ch * 0.45, 'ВСЕ 8 ЭПОХ ПРОЙДЕНЫ!', '#F5B041');
      }
      updateHud();
    }

    function resetGame() {
      resizeCanvas();
      score = 0;
      mass = 6;
      levelIndex = 0;
      levelStartScore = 0;
      endlessMode = false;
      invulnTimer = 0;
      boss = null;
      bossBullets = [];
      foods = [];
      obstacles = [];
      particles = [];
      floatTexts = [];
      activePointers.clear();

      const firstLvl = getCurrentLevel();
      eraBanner.textContent = `${firstLvl.name} • ${firstLvl.era}`;
      eraBanner.style.color = firstLvl.color;

      createPlayers();

      for (let i = 0; i < 7; i++) spawnFood(i === 0);
      for (let i = 0; i < 4; i++) spawnObstacle();

      updateHud();
    }

    function endGame() {
      isRunning = false;
      ovTitle.textContent = 'Эволюция прервалась';
      ovDesc.textContent = `Вы дошли до ${getCurrentLevel().num}-й эпохи и набрали ${score} очков.`;
      startBtn.textContent = 'Играть снова';
      overlay.style.display = 'flex';
    }
    // Капсулы-мутации, комбо x2 и кнопка паузы
    let mutations = [];
    let mutationSpawnTimer = 0;
    let shieldTimer = 0;
    let magnetTimer = 0;
    let dashTimer = 0;
    let comboStreak = 0;
    let isPaused = false;

    const pauseBtn = document.createElement('button');
    pauseBtn.style.cssText = [
      'background: rgba(133, 193, 233, 0.16)',
      'border: 1px solid #85C1E9',
      'color: #85C1E9',
      'border-radius: 7px',
      'padding: 3px 7px',
      'font-size: 10px',
      'font-weight: 700',
      'cursor: pointer'
    ].join(';');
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

    function spawnMutation() {
      const types = [
        { type: 'shield', label: 'Щит', color: '#00F5D4' },
        { type: 'magnet', label: 'Магнит', color: '#C084FC' },
        { type: 'dash', label: 'Рывок', color: '#FFD166' }
      ];
      const pick = types[Math.floor(Math.random() * types.length)];
      const margin = 30;
      mutations.push({
        x: margin + Math.random() * (cw - margin * 2),
        y: margin + Math.random() * (ch - margin * 2),
        vx: (Math.random() - 0.5) * 1.1,
        vy: (Math.random() - 0.5) * 1.1,
        radius: 11,
        life: 620,
        pulse: 0,
        ...pick
      });
    }

    // Мультитач-управление для 2 клеток (левая/правая рука) и мышь для ПК
    function assignPointerToPlayer(pointerId, px, py) {
      if (!isDualMode) {
        players[0].pointerId = pointerId;
        players[0].targetX = px;
        players[0].targetY = py;
        players[0].hasTarget = true;
        return;
      }

      let bound = players.find(p => p.pointerId === pointerId);
      if (!bound) {
        const freePlayers = players.filter(p => p.pointerId === null);
        const candidates = freePlayers.length ? freePlayers : players;
        bound = candidates.reduce((best, cur) =>
          Math.hypot(cur.x - px, cur.y - py) < Math.hypot(best.x - px, best.y - py) ? cur : best
        );
        bound.pointerId = pointerId;
      }

      bound.targetX = px;
      bound.targetY = py;
      bound.hasTarget = true;
    }

    canvas.addEventListener('pointerdown', (e) => {
      if (isPaused) {
        togglePause(false);
        return;
      }
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      activePointers.set(e.pointerId, { x: px, y: py });
      assignPointerToPlayer(e.pointerId, px, py);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!activePointers.has(e.pointerId) && e.buttons === 0) return;
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      activePointers.set(e.pointerId, { x: px, y: py });
      assignPointerToPlayer(e.pointerId, px, py);
    });

    function releasePointer(e) {
      activePointers.delete(e.pointerId);
      players.forEach(p => {
        if (p.pointerId === e.pointerId) {
          p.pointerId = null;
          p.hasTarget = false;
        }
      });
    }

    canvas.addEventListener('pointerup', releasePointer);
    canvas.addEventListener('pointercancel', releasePointer);

    window.addEventListener('keydown', (e) => {
      keys[e.key.toLowerCase()] = true;
      if (e.key === ' ' && isRunning) togglePause();
    });
    window.addEventListener('keyup', (e) => {
      keys[e.key.toLowerCase()] = false;
    });

    startBtn.addEventListener('click', () => {
      overlay.style.display = 'none';
      resetGame();
      mutations = [];
      mutationSpawnTimer = 260;
      shieldTimer = 0;
      magnetTimer = 0;
      dashTimer = 0;
      comboStreak = 0;
      isPaused = false;
      pauseBtn.textContent = '⏸';
      isRunning = true;
      syncGameAudio();
    });

    function damagePlayerLight(hitX, hitY) {
      if (invulnTimer > 0) return;
      if (shieldTimer > 0) {
        shieldTimer = 0;
        invulnTimer = 85;
        spawnParticles(hitX, hitY, '#00F5D4', 24);
        addFloatText(hitX, hitY - 12, 'ЩИТ ОТБИЛ УДАР!', '#00F5D4');
        return;
      }

      comboStreak = 0;
      invulnTimer = 110;
      const loss = Math.max(1, Math.floor(mass * 0.15));
      mass -= loss;
       playSfx('hurt');

      spawnParticles(hitX, hitY, '#EC7063', 18);

      if (mass <= 1) {
        mass = 0;
        updateHud();
        endGame();
      } else {
        addFloatText(hitX, hitY - 10, `-${loss} масса`, '#EC7063');
        updateHud();
      }
    }

    function updatePhysics() {
      if (!isRunning || isPaused) return;

      if (invulnTimer > 0) invulnTimer -= 1;
      if (shieldTimer > 0) shieldTimer -= 1;
      if (magnetTimer > 0) magnetTimer -= 1;
      if (dashTimer > 0) dashTimer -= 1;

      const lvl = getCurrentLevel();
      const isComboX2 = comboStreak >= 5;

      // Периодический спавн капсул-мутаций
      mutationSpawnTimer += 1;
      if (mutationSpawnTimer >= 520 && mutations.length < 2) {
        mutationSpawnTimer = 0;
        spawnMutation();
      }

      // 1. Движение игроков и реальное удлинение сегментов ДНК
      const targetSegCount = Math.min(44, 5 + Math.floor(mass * 0.55));
      const segSpacing = 6.5;
      const speedBoost = dashTimer > 0 ? 1.48 : 1.0;

      players.forEach((p, idx) => {
        p.color = isComboX2 ? '#FFD166' : (idx === 0 ? lvl.color : '#5DADE2');
        p.radius = Math.min(25, 11 + Math.sqrt(mass) * 0.95);

        const maxSpd = 4.2 * speedBoost;
        let ax = 0;
        let ay = 0;

        if (idx === 0) {
          if (keys['arrowleft'] || keys['a'] || keys['ф']) ax -= 1;
          if (keys['arrowright'] || keys['d'] || keys['в']) ax += 1;
          if (keys['arrowup'] || keys['w'] || keys['ц']) ay -= 1;
          if (keys['arrowdown'] || keys['s'] || keys['ы']) ay += 1;
        }

        if (ax !== 0 || ay !== 0) {
          const len = Math.hypot(ax, ay);
          p.vx += (ax / len) * 0.5 * speedBoost;
          p.vy += (ay / len) * 0.5 * speedBoost;
        } else if (p.hasTarget) {
          const dx = p.targetX - p.x;
          const dy = p.targetY - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 4) {
            p.vx += (dx / dist) * 0.54 * speedBoost;
            p.vy += (dy / dist) * 0.54 * speedBoost;
          }
        }

        p.vx *= 0.89;
        p.vy *= 0.89;

        const curSpd = Math.hypot(p.vx, p.vy);
        if (curSpd > maxSpd) {
          p.vx = (p.vx / curSpd) * maxSpd;
          p.vy = (p.vy / curSpd) * maxSpd;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < p.radius) { p.x = p.radius; p.vx *= -0.5; }
        if (p.x > cw - p.radius) { p.x = cw - p.radius; p.vx *= -0.5; }
        if (p.y < p.radius) { p.y = p.radius; p.vy *= -0.5; }
        if (p.y > ch - p.radius) { p.y = ch - p.radius; p.vy *= -0.5; }

        while (p.segments.length < targetSegCount) {
          const tail = p.segments[p.segments.length - 1] || { x: p.x, y: p.y };
          p.segments.push({ x: tail.x, y: tail.y });
        }
        if (p.segments.length > targetSegCount) {
          p.segments.length = targetSegCount;
        }

        let leaderX = p.x;
        let leaderY = p.y;
        for (let s = 0; s < p.segments.length; s++) {
          const seg = p.segments[s];
          const dx = leaderX - seg.x;
          const dy = leaderY - seg.y;
          const d = Math.hypot(dx, dy);
          if (d > segSpacing) {
            seg.x = leaderX - (dx / d) * segSpacing;
            seg.y = leaderY - (dy / d) * segSpacing;
          }
          leaderX = seg.x;
          leaderY = seg.y;
        }
      });

      // 1.5 Сбор капсул-мутаций
      for (let i = mutations.length - 1; i >= 0; i--) {
        const m = mutations[i];
        m.pulse += 0.1;
        m.life -= 1;
        m.x += m.vx;
        m.y += m.vy;

        if (m.x < 20 || m.x > cw - 20) m.vx *= -1;
        if (m.y < 20 || m.y > ch - 20) m.vy *= -1;

        if (m.life <= 0) {
          mutations.splice(i, 1);
          continue;
        }

        let picked = false;
        for (const p of players) {
          if (Math.hypot(m.x - p.x, m.y - p.y) < p.radius + m.radius + 4) {
            picked = true;
            if (m.type === 'shield') shieldTimer = 540;
            if (m.type === 'magnet') magnetTimer = 480;
            if (m.type === 'dash') dashTimer = 420;
             playSfx('powerup');

            spawnParticles(m.x, m.y, m.color, 20);
            addFloatText(m.x, m.y - 10, `${m.label.toUpperCase()}!`, m.color);
            break;
          }
        }
        if (picked) mutations.splice(i, 1);
      }

      // 2. Убегающая еда (или притягивающаяся при активном Магните)
      for (let i = foods.length - 1; i >= 0; i--) {
        const f = foods[i];
        f.wobble += 0.08;

        let nearestP = players[0];
        let minDist = Infinity;
        for (const p of players) {
          const d = Math.hypot(f.x - p.x, f.y - p.y);
          if (d < minDist) {
            minDist = d;
            nearestP = p;
          }
        }

        if (magnetTimer > 0 && minDist < 185 && minDist > 1) {
          const pull = (185 - minDist) / 185;
          f.vx += ((nearestP.x - f.x) / minDist) * 0.45 * pull;
          f.vy += ((nearestP.y - f.y) / minDist) * 0.45 * pull;
        } else if (minDist < 115 && minDist > 1) {
          const panic = (115 - minDist) / 115;
          f.vx += ((f.x - nearestP.x) / minDist) * 0.24 * panic;
          f.vy += ((f.y - nearestP.y) / minDist) * 0.24 * panic;
        } else {
          f.vx += Math.cos(f.wobble) * 0.04;
          f.vy += Math.sin(f.wobble) * 0.04;
        }

        const fSpd = Math.hypot(f.vx, f.vy);
        const fMax = magnetTimer > 0 ? 3.2 : lvl.foodSpeed * (f.isGolden ? 1.85 : 1.55);
        if (fSpd > fMax) {
          f.vx = (f.vx / fSpd) * fMax;
          f.vy = (f.vy / fSpd) * fMax;
        }

        f.x += f.vx;
        f.y += f.vy;

        const pad = 16;
        if (f.x < pad) { f.x = pad; f.vx = Math.abs(f.vx) + 0.35; }
        if (f.x > cw - pad) { f.x = cw - pad; f.vx = -Math.abs(f.vx) - 0.35; }
        if (f.y < pad) { f.y = pad; f.vy = Math.abs(f.vy) + 0.35; }
        if (f.y > ch - pad) { f.y = ch - pad; f.vy = -Math.abs(f.vy) - 0.35; }

        let eatenBy = null;
        for (const p of players) {
          if (Math.hypot(f.x - p.x, f.y - p.y) < p.radius + f.radius + 3) {
            eatenBy = p;
            break;
          }
        }

        if (eatenBy) {
          comboStreak += 1;
          const mult = comboStreak >= 5 ? 2 : 1;
          const gainedPts = f.value * 12 * mult;
          mass += f.value;
          score += gainedPts;
           playSfx(f.isGolden || mult > 1 ? 'gold' : 'eat');


          if (comboStreak === 5) {
            addFloatText(eatenBy.x, eatenBy.y - 22, 'КОМБО ×2!', '#FFD166');
          }

          spawnParticles(f.x, f.y, mult > 1 ? '#FFD166' : (f.isGolden ? '#F5B041' : lvl.color), 10);
          addFloatText(f.x, f.y - 8, mult > 1 ? `+${f.value} (×2)` : `+${f.value}`, mult > 1 ? '#FFD166' : (f.isGolden ? '#F5B041' : lvl.color));
          foods.splice(i, 1);
          spawnFood(Math.random() < 0.24);
          updateHud();

          if (!boss && !endlessMode && score >= lvl.targetScore) {
            if (lvl.hasBoss) {
              spawnBossForLevel(lvl);
            } else {
              advanceLevel();
            }
          }
        }
      }

      // 3. Преграды-кристаллы
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const ob = obstacles[i];
        ob.rot += ob.rotSpeed;

        let hitPlayer = null;
        for (const p of players) {
          if (Math.hypot(p.x - ob.x, p.y - ob.y) < p.radius + ob.radius - 3) {
            hitPlayer = p;
            break;
          }
        }

        if (hitPlayer) {
          if (mass >= ob.reqMass) {
            const mult = comboStreak >= 5 ? 2 : 1;
            const bonus = ob.reqMass * 4 * mult;
            score += bonus;
            mass += 2;
            spawnParticles(ob.x, ob.y, '#85C1E9', 20);
            addFloatText(ob.x, ob.y - 10, `+${bonus}`, '#85C1E9');
            obstacles.splice(i, 1);
            spawnObstacle();
            updateHud();

            if (!boss && !endlessMode && score >= lvl.targetScore) {
              if (lvl.hasBoss) {
                spawnBossForLevel(lvl);
              } else {
                advanceLevel();
              }
            }
          } else {
            const dx = hitPlayer.x - ob.x;
            const dy = hitPlayer.y - ob.y;
            const d = Math.max(1, Math.hypot(dx, dy));
            hitPlayer.vx = (dx / d) * 5.2;
            hitPlayer.vy = (dy / d) * 5.2;
            damagePlayerLight(hitPlayer.x, hitPlayer.y);
            if (!isRunning) return;
          }
        }
      }

      // 4. Логика Босса (сбалансированные редкие выстрелы)
      if (boss) {
        boss.rot += 0.022;
        if (boss.hitFlash > 0) boss.hitFlash -= 1;

        boss.x += boss.vx;
        boss.y += boss.vy;
        if (boss.x < boss.radius + 18 || boss.x > cw - boss.radius - 18) boss.vx *= -1;
        if (boss.y < boss.radius + 14 || boss.y > ch * 0.42) boss.vy *= -1;

        boss.shootTimer += 1;
        if (boss.shootTimer >= 185) {
          boss.shootTimer = 0;
          const targetP = players[Math.floor(Math.random() * players.length)];
          const ang = Math.atan2(targetP.y - boss.y, targetP.x - boss.x);
          bossBullets.push({
            x: boss.x,
            y: boss.y,
            vx: Math.cos(ang) * 1.45,
            vy: Math.sin(ang) * 1.45,
            radius: 7,
            rot: 0
          });
        }

        for (const p of players) {
          const dist = Math.hypot(p.x - boss.x, p.y - boss.y);
          if (dist < p.radius + boss.radius) {
            const dx = p.x - boss.x;
            const dy = p.y - boss.y;
            const d = Math.max(1, dist);
            p.vx = (dx / d) * 6.5;
            p.vy = (dy / d) * 6.5;

            if (mass >= boss.reqMass) {
              

              boss.hp -= 1;
               playSfx('break');

              boss.hitFlash = 14;
              score += 60;
              spawnParticles(boss.x, boss.y, '#F5B041', 24);
              addFloatText(boss.x, boss.y - 16, 'УДАР ПО БОССУ!', '#F5B041');
              updateHud();

              if (boss.hp <= 0) {
                score += 150;
                spawnParticles(boss.x, boss.y, '#FFE599', 36);
                boss = null;
                bossBullets = [];
                advanceLevel();
                break;
              }
            } else {
              damagePlayerLight(p.x, p.y);
              if (!isRunning) return;
            }
          }
        }
      }

      // 5. Шипастые мины Босса
      for (let i = bossBullets.length - 1; i >= 0; i--) {
        const b = bossBullets[i];
        b.x += b.vx;
        b.y += b.vy;
        b.rot = (b.rot || 0) + 0.12;

        if (b.x < 0 || b.x > cw || b.y < 0 || b.y > ch) {
          bossBullets.splice(i, 1);
          continue;
        }

        let hit = false;
        for (const p of players) {
          if (Math.hypot(b.x - p.x, b.y - p.y) < p.radius * 0.78 + b.radius) {
            hit = true;
            damagePlayerLight(p.x, p.y);
            break;
          }
        }
        if (hit) {
          bossBullets.splice(i, 1);
          if (!isRunning) return;
        }
      }

      // 6. Частицы и всплывающий текст
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.life -= p.decay;
        if (p.life <= 0) particles.splice(i, 1);
      }

      for (let i = floatTexts.length - 1; i >= 0; i--) {
        const ft = floatTexts[i];
        ft.y -= 0.7;
        ft.life -= 0.022;
        if (ft.life <= 0) floatTexts.splice(i, 1);
      }
    }

    function drawFrame() {
      ctx.clearRect(0, 0, cw, ch);

      const lvl = getCurrentLevel();

      // Лёгкая сетка среды
      ctx.strokeStyle = 'rgba(232, 238, 245, 0.05)';
      ctx.lineWidth = 1;
      const step = 36;
      for (let x = 0; x < cw; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, ch); ctx.stroke();
      }
      for (let y = 0; y < ch; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cw, y); ctx.stroke();
      }

      // Кристаллы-преграды
      obstacles.forEach(ob => {
        const breakable = mass >= ob.reqMass;
        ctx.save();
        ctx.translate(ob.x, ob.y);
        ctx.rotate(ob.rot);

        ctx.beginPath();
        for (let s = 0; s < ob.sides; s++) {
          const a = (s / ob.sides) * Math.PI * 2;
          const r = ob.radius * (s % 2 === 0 ? 1 : 0.86);
          if (s === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();

        ctx.fillStyle = breakable ? 'rgba(52, 152, 219, 0.26)' : 'rgba(231, 76, 60, 0.24)';
        ctx.strokeStyle = breakable ? '#5DADE2' : '#EC7063';
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = breakable ? '#D6EAF8' : '#FADBD8';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(ob.reqMass), ob.x, ob.y);
      });

      // Капсулы-мутации (Щит, Магнит, Рывок)
      mutations.forEach(m => {
        const rPulse = m.radius + Math.sin(m.pulse) * 2;
        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.beginPath();
        ctx.arc(0, 0, rPulse + 5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(0, 0, rPulse, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(10, 16, 36, 0.88)';
        ctx.strokeStyle = m.color;
        ctx.lineWidth = 2.2;
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = m.color;
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(m.type === 'shield' ? 'Щ' : (m.type === 'magnet' ? 'М' : '⚡'), 0, 0);
        ctx.restore();
      });

      // Убегающая еда
      foods.forEach(f => {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius + 4, 0, Math.PI * 2);
        ctx.fillStyle = f.isGolden ? 'rgba(245, 176, 65, 0.24)' : 'rgba(88, 214, 141, 0.20)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = f.isGolden ? '#F5B041' : lvl.color;
        ctx.fill();
      });

      // Босс в стиле логотипа Bora FM
      if (boss) {
        const canHitBoss = mass >= boss.reqMass;
        ctx.save();
        ctx.translate(boss.x, boss.y);

        ctx.save();
        ctx.rotate(boss.rot);
        ctx.strokeStyle = boss.hitFlash > 0 ? '#FFFFFF' : (canHitBoss ? '#5DADE2' : '#EC7063');
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, boss.radius + 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.rotate(-boss.rot * 1.4);
        ctx.strokeStyle = '#F5B041';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([12, 5]);
        ctx.beginPath();
        ctx.arc(0, 0, boss.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        ctx.beginPath();
        ctx.arc(0, 0, boss.radius * 0.68, 0, Math.PI * 2);
        ctx.fillStyle = boss.hitFlash > 0 ? 'rgba(255, 255, 255, 0.6)' : 'rgba(231, 76, 60, 0.42)';
        ctx.fill();

        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(boss.reqMass), 0, 0);
        ctx.restore();
      }

      // Шипастые мины Босса (чётко отличаются от круглой еды)
      bossBullets.forEach(b => {
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot || 0);

        ctx.beginPath();
        ctx.arc(0, 0, b.radius + 5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 45, 85, 0.25)';
        ctx.fill();

        ctx.beginPath();
        const spikes = 6;
        for (let s = 0; s < spikes * 2; s++) {
          const r = s % 2 === 0 ? b.radius + 3 : b.radius * 0.45;
          const a = (s * Math.PI) / spikes;
          if (s === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fillStyle = '#FF2D55';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.3;
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.restore();
      });

      // Игроки, эволюция облика по эпохам и цепочки ДНК
      const blinkSkip = invulnTimer > 0 && Math.floor(invulnTimer / 5) % 2 === 0;
      if (!blinkSkip) {
        players.forEach(p => {
          for (let s = p.segments.length - 1; s >= 0; s--) {
            const seg = p.segments[s];
            const ratio = 1 - s / (p.segments.length + 1);
            const segR = Math.max(3.5, p.radius * (0.35 + ratio * 0.52));

            ctx.beginPath();
            ctx.arc(seg.x, seg.y, segR, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = 0.25 + ratio * 0.55;
            ctx.fill();

            if (s % 2 === 0) {
              ctx.beginPath();
              ctx.arc(seg.x, seg.y, segR * 0.38, 0, Math.PI * 2);
              ctx.fillStyle = '#E8EEF5';
              ctx.fill();
            }
          }
          ctx.globalAlpha = 1;

          // Внешняя эволюция клетки по эпохам
          if (lvl.num >= 3 && lvl.num <= 5) {
            // Реснички / жгутики с эпохи Кембрия
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 1.3;
            for (let c = 0; c < 8; c++) {
              const a = (c / 8) * Math.PI * 2 + performance.now() * 0.004;
              ctx.beginPath();
              ctx.moveTo(Math.cos(a) * p.radius, Math.sin(a) * p.radius);
              ctx.lineTo(Math.cos(a) * (p.radius + 5), Math.sin(a) * (p.radius + 5));
              ctx.stroke();
            }
            ctx.restore();
          } else if (lvl.num >= 6 && lvl.num <= 7) {
            // Защитный панцирь
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius + 3.5, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(245, 176, 65, 0.65)';
            ctx.lineWidth = 1.6;
            ctx.setLineDash([5, 3]);
            ctx.stroke();
            ctx.setLineDash([]);
          } else if (lvl.num >= 8) {
            // Нейронное сияние разума
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius + 5, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255, 229, 153, 0.8)';
            ctx.lineWidth = 1.8;
            ctx.stroke();
          }

          // Активный купол Щита
          if (shieldTimer > 0) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius + 7, 0, Math.PI * 2);
            ctx.strokeStyle = '#00F5D4';
            ctx.lineWidth = 2;
            ctx.stroke();
          }

          // Голова клетки LUCA
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(7, 11, 25, 0.72)';
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 2.6;
          ctx.fill();
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 0.42, 0, Math.PI * 2);
          ctx.fillStyle = p.coreColor;
          ctx.fill();
        });
      }

      // Осколки и всплывающий текст
      particles.forEach(p => {
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      floatTexts.forEach(ft => {
        ctx.globalAlpha = Math.max(0, ft.life);
        ctx.fillStyle = ft.color;
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(ft.text, ft.x, ft.y);
      });
      ctx.globalAlpha = 1;

      // Оверлей паузы на холсте
      if (isPaused && isRunning) {
        ctx.fillStyle = 'rgba(5, 10, 22, 0.72)';
        ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = '#F5B041';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ПАУЗА', cw * 0.5, ch * 0.47);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = '12px sans-serif';
        ctx.fillText('Коснитесь экрана или нажмите ▶', cw * 0.5, ch * 0.53);
      }

      updatePhysics();
      animId = requestAnimationFrame(drawFrame);
    }

    animId = requestAnimationFrame(drawFrame);
  }

  window.BoraGameLuca = {
    mount,
    stop: stopGame
  };
})();
