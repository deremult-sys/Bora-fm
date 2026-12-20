/* ==========================================================================
   BORA FM — Игра «Эволюция: Клетка LUCA» (game-luca.js)
   Убегающая еда + разрушаемые при наборе массы преграды + трек из Suno
   ========================================================================== */

(() => {
  'use strict';

  const SLASH = String.fromCharCode(47);
  const AUDIO_USER = 'deremult-sys';
  const GAME_MUSIC_FILE = 'game-luca.m4a';
  const GAME_MUSIC_URL = 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-audio' + SLASH + GAME_MUSIC_FILE;

  let animId = null;
  let gameAudio = null;
  let isMusicOn = true;

  function stopGame() {
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
    if (gameAudio) {
      gameAudio.pause();
    }
  }

  function mount(container) {
    stopGame();
    if (!container) return;

    container.textContent = '';

    // Корневой контейнер игры внутри центрального блока 74%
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
      'background: rgba(5, 11, 24, 0.78)'
    ].join(';');

    // Верхняя панель показателей (Масса, Счёт, Рекорд, Звук)
    const hud = document.createElement('div');
    hud.style.cssText = [
      'display: flex',
      'align-items: center',
      'justify-content: space-between',
      'padding: 8px 12px',
      'background: rgba(7, 11, 25, 0.9)',
      'border-bottom: 1px solid rgba(232, 238, 245, 0.12)',
      'font-size: 12px',
      'font-weight: 700',
      'z-index: 3'
    ].join(';');

    const massEl = document.createElement('span');
    massEl.style.color = '#58D68D';
    massEl.textContent = 'Масса: 5';

    const scoreEl = document.createElement('span');
    scoreEl.style.color = '#F5B041';
    scoreEl.textContent = 'Счёт: 0';

    const bestEl = document.createElement('span');
    bestEl.style.color = '#8FA3BF';
    let bestScore = Number(localStorage.getItem('bora_luca_best') || 0);
    bestEl.textContent = `Рекорд: ${bestScore}`;

    const soundBtn = document.createElement('button');
    soundBtn.style.cssText = [
      'background: rgba(245, 176, 65, 0.16)',
      'border: 1px solid #F5B041',
      'color: #F5B041',
      'border-radius: 8px',
      'padding: 3px 8px',
      'font-size: 11px',
      'font-weight: 700',
      'cursor: pointer'
    ].join(';');
    soundBtn.textContent = isMusicOn ? 'Звук: ВКЛ' : 'Звук: ВЫКЛ';

    hud.append(massEl, scoreEl, bestEl, soundBtn);

    // Игровое поле Canvas
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'flex: 1; width: 100%; height: 100%; display: block; touch-action: none;';
    wrap.append(hud, canvas);

    // Оверлей старта / конца игры
    const overlay = document.createElement('div');
    overlay.style.cssText = [
      'position: absolute',
      'inset: 38px 0 0 0',
      'background: rgba(5, 10, 22, 0.84)',
      'backdrop-filter: blur(8px)',
      'display: flex',
      'flex-direction: column',
      'align-items: center',
      'justify-content: center',
      'text-align: center',
      'padding: 20px',
      'gap: 12px',
      'z-index: 4'
    ].join(';');

    const ovTitle = document.createElement('h2');
    ovTitle.style.cssText = 'font-size: 18px; color: #F5B041; margin: 0;';
    ovTitle.textContent = 'Эволюция: Клетка LUCA';

    const ovDesc = document.createElement('p');
    ovDesc.style.cssText = 'font-size: 13px; color: #E8EEF5; line-height: 1.5; max-width: 280px;';
    ovDesc.textContent = 'Догоняйте убегающие молекулы и наращивайте массу. Когда масса клетки станет больше или равна числу на кристалле — разбивайте преграды вдребезги!';

    const startBtn = document.createElement('button');
    startBtn.className = 'action-link-btn';
    startBtn.style.maxWidth = '220px';
    startBtn.textContent = 'Начать игру';

    overlay.append(ovTitle, ovDesc, startBtn);
    wrap.appendChild(overlay);
    container.appendChild(wrap);

    // Аудиоплеер трека из Suno
    if (!gameAudio) {
      gameAudio = new Audio();
      gameAudio.loop = true;
      gameAudio.preload = 'auto';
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

    // Физика и состояние игры
    const ctx = canvas.getContext('2d');
    let cw = 320;
    let ch = 480;
    let isRunning = false;
    let score = 0;
    let mass = 5;

    const player = {
      x: 160,
      y: 260,
      vx: 0,
      vy: 0,
      radius: 13,
      trail: []
    };

    const pointer = {
      active: false,
      x: 160,
      y: 260
    };

    const keys = {};
    let foods = [];
    let obstacles = [];
    let particles = [];
    let floatTexts = [];

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      cw = Math.max(240, rect.width);
      ch = Math.max(300, rect.height);
      const dpr = window.devicePixelRatio || 1;
      canvas.width = cw * dpr;
      canvas.height = ch * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();

    function spawnFood(isGolden = false) {
      const margin = 24;
      const angle = Math.random() * Math.PI * 2;
      const baseSpeed = isGolden ? 1.85 : 1.15 + Math.random() * 0.7;
      foods.push({
        x: margin + Math.random() * (cw - margin * 2),
        y: margin + Math.random() * (ch - margin * 2),
        vx: Math.cos(angle) * baseSpeed,
        vy: Math.sin(angle) * baseSpeed,
        baseSpeed,
        radius: isGolden ? 8 : 6,
        value: isGolden ? 3 : 1,
        isGolden,
        wobble: Math.random() * Math.PI * 2
      });
    }

    function spawnObstacle() {
      const margin = 36;
      // Подбираем прочность кристалла так, чтобы всегда были и доступные, и сложные цели
      const canBreakNow = obstacles.filter(o => o.reqMass <= mass).length < 2;
      const reqMass = canBreakNow
        ? Math.max(5, Math.floor(mass * (0.65 + Math.random() * 0.35)))
        : Math.floor(mass + 6 + Math.random() * 16);

      let ox = margin + Math.random() * (cw - margin * 2);
      let oy = margin + Math.random() * (ch - margin * 2);

      // Не спавним прямо на голове игрока
      if (Math.hypot(ox - player.x, oy - player.y) < 95) {
        ox = cw - ox;
        oy = ch - oy;
      }

      obstacles.push({
        x: ox,
        y: oy,
        radius: 18 + Math.min(14, reqMass * 0.18),
        reqMass,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.015,
        sides: 5 + Math.floor(Math.random() * 3)
      });
    }

    function spawnParticles(x, y, color, count = 14) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 1.2 + Math.random() * 3.8;
        particles.push({
          x,
          y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          life: 1,
          decay: 0.025 + Math.random() * 0.025,
          r: 2 + Math.random() * 3,
          color
        });
      }
    }

    function addFloatText(x, y, text, color) {
      floatTexts.push({ x, y, text, color, life: 1 });
    }

    function resetGame() {
      resizeCanvas();
      score = 0;
      mass = 5;
      player.x = cw * 0.5;
      player.y = ch * 0.55;
      player.vx = 0;
      player.vy = 0;
      player.radius = 13;
      player.trail = [];

      foods = [];
      obstacles = [];
      particles = [];
      floatTexts = [];

      for (let i = 0; i < 6; i++) spawnFood(i === 0);
      for (let i = 0; i < 4; i++) spawnObstacle();

      updateHud();
    }

    function updateHud() {
      massEl.textContent = `Масса: ${mass}`;
      scoreEl.textContent = `Счёт: ${score}`;
      if (score > bestScore) {
        bestScore = score;
        localStorage.setItem('bora_luca_best', String(bestScore));
      }
      bestEl.textContent = `Рекорд: ${bestScore}`;
    }

    function endGame(reasonText) {
      isRunning = false;
      ovTitle.textContent = 'Клетка столкнулась с рифом';
      ovDesc.textContent = `${reasonText} Ваш счёт: ${score} (максимальная масса: ${mass}).`;
      startBtn.textContent = 'Играть снова';
      overlay.style.display = 'flex';
    }

    // Управление пальцем / мышью
    function updatePointerFromEvent(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
      pointer.active = true;
    }

    canvas.addEventListener('pointerdown', updatePointerFromEvent);
    canvas.addEventListener('pointermove', (e) => {
      if (e.buttons > 0 || e.pointerType === 'touch') {
        updatePointerFromEvent(e);
      }
    });
    canvas.addEventListener('pointerup', () => {
      pointer.active = false;
    });

    window.addEventListener('keydown', (e) => {
      keys[e.key.toLowerCase()] = true;
    });
    window.addEventListener('keyup', (e) => {
      keys[e.key.toLowerCase()] = false;
    });

    startBtn.addEventListener('click', () => {
      overlay.style.display = 'none';
      resetGame();
      isRunning = true;
      syncGameAudio();
    });

    function updatePhysics() {
      if (!isRunning) return;

      // 1. Движение игрока (клетка LUCA)
      const maxSpeed = 4.1;
      let ax = 0;
      let ay = 0;

      if (keys['arrowleft'] || keys['a'] || keys['ф']) ax -= 1;
      if (keys['arrowright'] || keys['d'] || keys['в']) ax += 1;
      if (keys['arrowup'] || keys['w'] || keys['ц']) ay -= 1;
      if (keys['arrowdown'] || keys['s'] || keys['ы']) ay += 1;

      if (ax !== 0 || ay !== 0) {
        const len = Math.hypot(ax, ay);
        player.vx += (ax / len) * 0.48;
        player.vy += (ay / len) * 0.48;
      } else if (pointer.active) {
        const dx = pointer.x - player.x;
        const dy = pointer.y - player.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 4) {
          player.vx += (dx / dist) * 0.52;
          player.vy += (dy / dist) * 0.52;
        }
      }

      player.vx *= 0.90;
      player.vy *= 0.90;

      const curSpd = Math.hypot(player.vx, player.vy);
      if (curSpd > maxSpeed) {
        player.vx = (player.vx / curSpd) * maxSpeed;
        player.vy = (player.vy / curSpd) * maxSpeed;
      }

      player.x += player.vx;
      player.y += player.vy;

      // Границы океана (мягкий отскок)
      player.radius = Math.min(28, 12 + Math.sqrt(mass) * 1.15);
      if (player.x < player.radius) { player.x = player.radius; player.vx *= -0.6; }
      if (player.x > cw - player.radius) { player.x = cw - player.radius; player.vx *= -0.6; }
      if (player.y < player.radius) { player.y = player.radius; player.vy *= -0.6; }
      if (player.y > ch - player.radius) { player.y = ch - player.radius; player.vy *= -0.6; }

      // Хвост ДНК (растёт вместе с массой)
      player.trail.unshift({ x: player.x, y: player.y });
      const maxTrail = Math.min(48, 8 + Math.floor(mass * 0.7));
      if (player.trail.length > maxTrail) {
        player.trail.length = maxTrail;
      }

      // 2. Убегающая еда (молекулы уворачиваются от клетки)
      for (let i = foods.length - 1; i >= 0; i--) {
        const f = foods[i];
        f.wobble += 0.08;

        const dx = f.x - player.x;
        const dy = f.y - player.y;
        const dist = Math.hypot(dx, dy);

        // Реакция побега, когда игрок приближается ближе 115px
        if (dist < 115 && dist > 1) {
          const panic = (115 - dist) / 115;
          f.vx += (dx / dist) * 0.24 * panic;
          f.vy += (dy / dist) * 0.24 * panic;
        } else {
          // Лёгкое хаотичное виляние
          f.vx += Math.cos(f.wobble) * 0.04;
          f.vy += Math.sin(f.wobble) * 0.04;
        }

        const fSpd = Math.hypot(f.vx, f.vy);
        const fMax = f.isGolden ? 3.35 : 2.65;
        if (fSpd > fMax) {
          f.vx = (f.vx / fSpd) * fMax;
          f.vy = (f.vy / fSpd) * fMax;
        }

        f.x += f.vx;
        f.y += f.vy;

        // Отскок еды от краёв экрана с уводом от угла
        const pad = 16;
        if (f.x < pad) { f.x = pad; f.vx = Math.abs(f.vx) + 0.4; }
        if (f.x > cw - pad) { f.x = cw - pad; f.vx = -Math.abs(f.vx) - 0.4; }
        if (f.y < pad) { f.y = pad; f.vy = Math.abs(f.vy) + 0.4; }
        if (f.y > ch - pad) { f.y = ch - pad; f.vy = -Math.abs(f.vy) - 0.4; }

        // Поимка еды!
        if (dist < player.radius + f.radius + 3) {
          mass += f.value;
          score += f.value * 10;
          spawnParticles(f.x, f.y, f.isGolden ? '#F5B041' : '#58D68D', 10);
          addFloatText(f.x, f.y - 8, `+${f.value} масса`, f.isGolden ? '#F5B041' : '#58D68D');
          foods.splice(i, 1);
          spawnFood(Math.random() < 0.22);
          updateHud();
        }
      }

      // 3. Преграды (минеральные кристаллы)
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const ob = obstacles[i];
        ob.rot += ob.rotSpeed;

        const dist = Math.hypot(player.x - ob.x, player.y - ob.y);
        if (dist < player.radius + ob.radius - 3) {
          if (mass >= ob.reqMass) {
            // Массы хватает — РАЗБИВАЕМ ПРЕГРАДУ!
            const bonus = ob.reqMass * 5;
            score += bonus;
            mass += 2;
            spawnParticles(ob.x, ob.y, '#85C1E9', 22);
            addFloatText(ob.x, ob.y - 10, `РАЗБИТО! +${bonus}`, '#85C1E9');
            obstacles.splice(i, 1);
            spawnObstacle();
            updateHud();
          } else {
            // Массы не хватает — столкновение
            spawnParticles(player.x, player.y, '#E74C3C', 26);
            endGame(`Для разрушения кристалла нужна масса ${ob.reqMass}, а у вас была ${mass}.`);
            return;
          }
        }
      }

      // 4. Частицы и всплывающий текст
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

      // Лёгкая сетка первобытного океана
      ctx.strokeStyle = 'rgba(88, 214, 141, 0.07)';
      ctx.lineWidth = 1;
      const step = 36;
      for (let x = 0; x < cw; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, ch); ctx.stroke();
      }
      for (let y = 0; y < ch; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cw, y); ctx.stroke();
      }

      // Преграды-кристаллы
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

        // Число требуемой массы в центре кристалла
        ctx.fillStyle = breakable ? '#D6EAF8' : '#FADBD8';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(ob.reqMass), ob.x, ob.y);
      });

      // Убегающая еда (молекулы)
      foods.forEach(f => {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius + 4, 0, Math.PI * 2);
        ctx.fillStyle = f.isGolden ? 'rgba(245, 176, 65, 0.22)' : 'rgba(88, 214, 141, 0.20)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = f.isGolden ? '#F5B041' : '#58D68D';
        ctx.fill();
      });

      // Хвост ДНК игрока
      for (let i = player.trail.length - 1; i >= 0; i--) {
        const pt = player.trail[i];
        const ratio = 1 - i / player.trail.length;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, player.radius * ratio * 0.78, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(88, 214, 141, ${(ratio * 0.38).toFixed(2)})`;
        ctx.fill();
      }

      // Ядро клетки LUCA
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(46, 204, 113, 0.35)';
      ctx.strokeStyle = '#58D68D';
      ctx.lineWidth = 2.5;
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(player.x, player.y, player.radius * 0.42, 0, Math.PI * 2);
      ctx.fillStyle = '#E8EEF5';
      ctx.fill();

      // Осколки и всплывающие очки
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
