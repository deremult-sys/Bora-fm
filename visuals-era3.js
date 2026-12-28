/* ==========================================================================
   BORA FM — Неоновые сцены для Эпохи III: Средневековье и Новое время (500–1850 гг.)
   49 индивидуальных сцен • Привязка по точному ключу categoryKey:id
   ========================================================================== */
(() => {
  'use strict';

  const PAL = {
    cyan: '#00F5FF',
    blue: '#0080FF',
    lime: '#39FF14',
    gold: '#FFD166',
    orange: '#FF6B00',
    magenta: '#FF007F',
    violet: '#BC13FE',
    white: '#FFFFFF'
  };

  function aura(ctx, w, h, x, y, r, c1, c2) {
    const g = ctx.createRadialGradient(x, y, 4, x, y, r);
    g.addColorStop(0, c1);
    g.addColorStop(0.55, c2);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  function orb(ctx, x, y, r, color, core = true, lineW = 2.2) {
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 16;
    ctx.strokeStyle = color;
    ctx.lineWidth = lineW;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();

    const g = ctx.createRadialGradient(x, y, 0.5, x, y, r);
    g.addColorStop(0, core ? PAL.white : color);
    g.addColorStop(0.45, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 1.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function beam(ctx, x1, y1, x2, y2, color, width = 2.2, dash = null) {
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 14;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function ring(ctx, x, y, r, color, width = 2) {
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 14;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  const SCENES = {
    // 1. Первый фарфор — Гончары Древнего Китая (VII в.)
    'inventions:12': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(0,128,255,0.16)');
      const rot = Math.sin(t * 1.6) * 0.1;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-16, -54);
      ctx.lineTo(16, -54);
      ctx.lineTo(12, -32);
      ctx.bezierCurveTo(46, -12, 42, 38, 18, 52);
      ctx.lineTo(-18, 52);
      ctx.bezierCurveTo(-42, 38, -46, -12, -12, -32);
      ctx.closePath();
      ctx.stroke();
      // Кобальтовая роспись внутри вазы
      ring(ctx, 0, 8, 16 + e * 4, PAL.blue, 2);
      ring(ctx, 0, 8, 8, PAL.white, 1.5);
      ctx.restore();
    },

    // 2. Книга оптики — Ибн аль-Хайсам, камера-обскура и преломление (1021 г.)
    'science:14': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(0,245,255,0.16)');
      // Камера-обскура с точечным отверстием и перевёрнутой проекцией луча
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(cx - 10, cy - 42, 84, 84);
      ctx.restore();
      const shift = Math.sin(t * 2) * 14;
      beam(ctx, cx - 86, cy - 26 + shift, cx + 68, cy + 26 - shift, PAL.cyan, 2.2);
      beam(ctx, cx - 86, cy + 26 + shift, cx + 68, cy - 26 - shift, PAL.magenta, 2.2);
      orb(ctx, cx - 10, cy, 5 + e * 3, PAL.gold, true, 2);
    },

    // 3. Первый навигационный магнитный компас — Шэнь Ко (1088 г.)
    'inventions:13': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(255,0,127,0.16)');
      ring(ctx, cx, cy, 56 + e * 3, PAL.gold, 2.4);
      ring(ctx, cx, cy, 44, 'rgba(0,245,255,0.38)', 1.4);
      const ang = -Math.PI * 0.5 + Math.sin(t * 2.8) * Math.exp(-((t % 4) * 0.5)) * 0.7;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      // Северная стрелка (маджента) и южная (циан)
      ctx.fillStyle = PAL.magenta;
      ctx.shadowColor = PAL.magenta;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(0, -40);
      ctx.lineTo(8, 0);
      ctx.lineTo(-8, 0);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.beginPath();
      ctx.moveTo(0, 40);
      ctx.lineTo(8, 0);
      ctx.lineTo(-8, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      orb(ctx, cx, cy, 6, PAL.gold, true, 2);
    },

    // 4. Первые очки — Стеклодувы Северной Италии (ок. 1286 г.)
    'inventions:14': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(255,209,102,0.16)');
      // Две выпуклые линзы в оправе и сведение расфокусированных лучей в фокус
      ring(ctx, cx - 38, cy, 26 + e * 2, PAL.gold, 2.6);
      ring(ctx, cx + 38, cy, 26 + e * 2, PAL.gold, 2.6);
      beam(ctx, cx - 12, cy, cx + 12, cy, PAL.gold, 2.6);

      const glint = Math.sin(t * 2.5) * 12;
      beam(ctx, cx - 50, cy - 10 + glint, cx - 26, cy + 10 - glint, PAL.cyan, 1.8);
      beam(ctx, cx + 26, cy - 10 + glint, cx + 50, cy + 10 - glint, PAL.cyan, 1.8);
    },

    // 5. Первый европейский печатный станок — Иоганн Гутенберг (ок. 1450 г.)
    'inventions:15': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(188,19,254,0.16)');
      // Винтовой пресс сверху опускается на лист, оставляя светящиеся строки
      const press = Math.abs(Math.sin(t * 2.2));
      const py = cy - 46 + press * 26;
      beam(ctx, cx, cy - 64, cx, py, PAL.gold, 4);
      beam(ctx, cx - 48, py, cx + 48, py, PAL.gold, 3.2);
      beam(ctx, cx - 56, cy + 28, cx + 56, cy + 28, PAL.cyan, 2.6);

      for (let line = 0; line < 3; line++) {
        const y = cy + 8 + line * 7;
        beam(ctx, cx - 36, y, cx + 36, y, press > 0.8 ? PAL.lime : PAL.violet, 1.8, [6, 3]);
      }
    },

    // 6. «Хожение за три моря» — Афанасий Никитин (1468–1474 гг.)
    'explorers:1': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(255,209,102,0.16)');
      // Три моря (Каспийское, Индийское, Чёрное) и ладья купца из Твери
      for (let m = 0; m < 3; m++) {
        const wy = cy - 12 + m * 22;
        ctx.save();
        ctx.strokeStyle = m === 1 ? PAL.gold : PAL.cyan;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 22; x <= w - 22; x += 8) {
          const y = wy + Math.sin(x * 0.045 + t * (2.5 + m * 0.4) + m) * 5;
          if (x === 22) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      }
      const bx = cx + Math.sin(t * 0.9) * 65;
      orb(ctx, bx, cy - 18, 8 + e * 3, PAL.gold, true, 2.2);
    },

    // 7. Мыс Доброй Надежды — Бартоломеу Диаш (1488 г.)
    'explorers:2': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(255,107,0,0.16)');
      // Клиновидный контур южной оконечности Африки и дуга каравеллы вокруг мыса
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.shadowColor = PAL.gold;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 42, cy - 52);
      ctx.lineTo(cx, cy + 16);
      ctx.lineTo(cx + 42, cy - 52);
      ctx.stroke();
      ctx.restore();

      const ang = Math.PI - ((t * 0.7) % 1) * Math.PI;
      const sx = cx + Math.cos(ang) * 62;
      const sy = cy - 16 + Math.sin(ang) * 56;
      orb(ctx, sx, sy, 7.5 + e * 2.5, PAL.cyan, true, 2.2);
    },

    // 8. Открытие Нового Света — Христофор Колумб (1492 г.)
    'explorers:3': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(255,209,102,0.36)', 'rgba(0,245,255,0.16)');
      // Старый Свет справа -> дуга через Атлантику -> Новый Свет слева
      beam(ctx, cx + 88, cy - 36, cx + 76, cy + 36, PAL.gold, 2.6);
      beam(ctx, cx - 88, cy - 36, cx - 76, cy + 36, PAL.lime, 2.6);

      const p = (t * 0.5) % 1;
      const sx = (cx + 80) - p * 160;
      const sy = cy - Math.sin(p * Math.PI) * 34;
      beam(ctx, cx + 80, cy, sx, sy, 'rgba(0,245,255,0.45)', 2, [5, 4]);
      orb(ctx, sx, sy, 8.5 + e * 2.5, PAL.cyan, true, 2.2);
    },

    // 9. Первое амальгамное зеркало — Братья дель Галло, Мурано (1507 г.)
    'inventions:16': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.38)', 'rgba(255,255,255,0.16)');
      // Овальное венецианское зеркало и отражение луча
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 42, 58, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const dy = Math.sin(t * 2.2) * 24;
      beam(ctx, cx - 84, cy - 28 + dy, cx, cy, PAL.cyan, 2.2);
      beam(ctx, cx, cy, cx - 84, cy + 28 - dy, PAL.magenta, 2.2);
      orb(ctx, cx, cy, 6 + e * 3, PAL.white, true, 2);
    },

    // 10. Первое кругосветное плавание — Фернан Магеллан (1519–1522 гг.)
    'explorers:4': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(0,245,255,0.36)', 'rgba(255,209,102,0.16)');
      const R = 52;
      ring(ctx, cx, cy, R, PAL.cyan, 2.2);
      ring(ctx, cx, cy, R + 12, 'rgba(255,209,102,0.35)', 1.4);
      const a = t * 1.3;
      const sx = cx + Math.cos(a) * (R + 12);
      const sy = cy + Math.sin(a) * (R + 12);
      orb(ctx, sx, sy, 7.5 + e * 2.5, PAL.gold, true, 2.2);
    },

    // 11. О строении человеческого тела — Андреас Везалий (1543 г.)
    'science:15': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,0,127,0.34)', 'rgba(0,245,255,0.16)');
      // Анатомическая грудная клетка (рёбра и позвоночник) + пульс жизни
      beam(ctx, cx, cy - 52, cx, cy + 52, PAL.gold, 2.8);
      for (let r = 0; r < 5; r++) {
        const y = cy - 34 + r * 17;
        const span = 26 + Math.sin((r / 4) * Math.PI) * 24 + e * 3;
        ctx.save();
        ctx.strokeStyle = PAL.cyan;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, y, span, 0.12 * Math.PI, 0.88 * Math.PI);
        ctx.stroke();
        ctx.restore();
      }
      orb(ctx, cx + 10, cy - 8, 7 + e * 4, PAL.magenta, true, 2);
    },

    // 12. Поход в Сибирь и взятие Кашлыка — Ермак Тимофеевич (1581–1585 гг.)
    'explorers:5': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.3)', 'rgba(0,245,255,0.16)');
      // Речной путь стругов через Урал и Сибирь
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let x = 24; x <= w - 24; x += 6) {
        const y = cy + Math.sin((x - cx) * 0.045) * 32;
        if (x === 24) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      const p = (t * 0.55) % 1;
      const bx = 24 + p * (w - 48);
      const by = cy + Math.sin((bx - cx) * 0.045) * 32;
      orb(ctx, bx, by, 8 + e * 2.5, PAL.gold, true, 2.2);
    },

    // 13. Первый сложный оптический микроскоп — Захарий Янсен (ок. 1590 г.)
    'inventions:17': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.34)', 'rgba(0,245,255,0.16)');
      // Две линзы в тубусе увеличивают крошечный объект в крупное изображение
      beam(ctx, cx - 22, cy - 48, cx - 22, cy + 48, PAL.gold, 2.4);
      beam(ctx, cx + 22, cy - 48, cx + 22, cy + 48, PAL.gold, 2.4);
      orb(ctx, cx - 64, cy, 4, PAL.lime, true, 1.8);
      beam(ctx, cx - 64, cy, cx - 22, cy - 22, PAL.cyan, 1.6);
      beam(ctx, cx - 64, cy, cx - 22, cy + 22, PAL.cyan, 1.6);
      beam(ctx, cx - 22, cy - 22, cx + 22, cy - 38, PAL.cyan, 1.6);
      beam(ctx, cx - 22, cy + 22, cx + 22, cy + 38, PAL.cyan, 1.6);
      orb(ctx, cx + 68, cy, 16 + e * 4, PAL.lime, true, 2.4);
    },

    // 14. Звёздный вестник и телескоп — Галилео Галилей (1609 г.)
    'science:16': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(255,209,102,0.36)', 'rgba(0,128,255,0.18)');
      // Юпитер и 4 открытых Галилеем спутника (Ио, Европа, Ганимед, Каллисто)
      orb(ctx, cx, cy, 16 + e * 4, PAL.gold, true, 2.6);
      const moons = [
        { d: 34, spd: 2.8, col: PAL.orange },
        { d: 52, spd: 2.0, col: PAL.cyan },
        { d: 72, spd: 1.4, col: PAL.lime },
        { d: 94, spd: 0.9, col: PAL.magenta }
      ];
      moons.forEach((m, idx) => {
        const mx = cx + Math.sin(t * m.spd + idx) * m.d;
        const my = cy + Math.cos(t * m.spd + idx) * 6;
        orb(ctx, mx, my, 4.2, m.col, true, 1.6);
      });
    },

    // 15. Первая подводная лодка — Корнелиус Дреббель (1620 г.)
    'transport:2': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.36)', 'rgba(0,128,255,0.18)');
      // Линия поверхности Темзы сверху и погружённый деревянно-кожаный корпус
      beam(ctx, 20, h * 0.28, w - 20, h * 0.28, PAL.cyan, 2);
      const dy = cy + 12 + Math.sin(t * 1.8) * 14;
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.shadowColor = PAL.gold;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(cx, dy, 58, 22, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      // Дыхательная трубка до поверхности воды и работа вёсел
      beam(ctx, cx, dy - 22, cx, h * 0.28, PAL.lime, 2);
      const oar = Math.sin(t * 4) * 10;
      beam(ctx, cx - 20, dy + 14, cx - 28 + oar, dy + 36, PAL.cyan, 2);
      beam(ctx, cx + 20, dy + 14, cx + 12 + oar, dy + 36, PAL.cyan, 2);
    },

    // 16. Круги кровообращения — Уильям Гарвей (1628 г.)
    'science:17': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,0,127,0.36)', 'rgba(0,245,255,0.16)');
      // Восьмёрка большого (алого) и малого (голубого) кругов кровообращения
      ctx.save();
      ctx.strokeStyle = PAL.magenta;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(cx - 42, cy, 42, 28, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = PAL.cyan;
      ctx.beginPath();
      ctx.ellipse(cx + 42, cy, 42, 28, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const a = t * 3.2;
      orb(ctx, cx - 42 + Math.cos(a) * 42, cy + Math.sin(a) * 28, 5, PAL.magenta, true, 1.8);
      orb(ctx, cx + 42 - Math.cos(a) * 42, cy + Math.sin(a) * 28, 5, PAL.cyan, true, 1.8);
      orb(ctx, cx, cy, 10 + e * 5, PAL.gold, true, 2.4);
    },

    // 17. Первый ртутный барометр — Эванджелиста Торричелли (1643 г.)
    'inventions:18': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.36)', 'rgba(188,19,254,0.16)');
      // Чаша с ртутью внизу, стеклянная трубка и «торричеллиева пустота» сверху
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(cx - 46, cy + 32, 92, 24);
      ctx.strokeRect(cx - 10, cy - 58, 20, 92);
      ctx.restore();

      const colTop = cy - 16 + Math.sin(t * 2.2) * 14 - e * 6;
      beam(ctx, cx, cy + 44, cx, colTop, PAL.gold, 8);
      orb(ctx, cx, cy - 42, 5, PAL.violet, false, 1.5);
    }
  };
