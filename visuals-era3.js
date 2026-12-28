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
  Object.assign(SCENES, {
    // 18. Пролив между Азией и Америкой — Семён Дежнёв (1648 г.)
    'explorers:6': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.36)', 'rgba(0,128,255,0.18)');
      // Мыс Чукотки слева и Аляска справа — коч проходит через Берингов пролив
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 120, cy - 42);
      ctx.lineTo(cx - 32, cy - 10);
      ctx.lineTo(cx - 46, cy + 44);
      ctx.stroke();

      ctx.strokeStyle = PAL.gold;
      ctx.beginPath();
      ctx.moveTo(cx + 120, cy - 38);
      ctx.lineTo(cx + 34, cy - 6);
      ctx.lineTo(cx + 48, cy + 46);
      ctx.stroke();
      ctx.restore();

      const p = (t * 0.52) % 1;
      const ky = (h * 0.84) - p * (h * 0.68);
      const kx = cx + Math.sin(p * Math.PI * 2) * 10;
      orb(ctx, kx, ky, 7.5 + e * 2.5, PAL.lime, true, 2.2);
    },

    // 19. Первый вакуумный насос — Отто фон Герике, магдебургские полушария (1650 г.)
    'inventions:19': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(188,19,254,0.36)', 'rgba(0,245,255,0.16)');
      // Два медных полушария удерживаются вакуумом, несмотря на натяжение упряжек
      const pull = Math.abs(Math.sin(t * 2.4)) * 18;
      beam(ctx, cx - 44 - pull, cy, cx - 105 - pull, cy, PAL.orange, 2.6);
      beam(ctx, cx + 44 + pull, cy, cx + 105 + pull, cy, PAL.orange, 2.6);

      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.shadowColor = PAL.gold;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(cx - 2, cy, 42, Math.PI * 0.5, Math.PI * 1.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 2, cy, 42, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.stroke();
      ctx.restore();
      ring(ctx, cx, cy, 18 + e * 6, PAL.violet, 1.8);
    },

    // 20. Первые маятниковые часы — Христиан Гюйгенс (1656 г.)
    'inventions:20': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(0,245,255,0.16)');
      // Циферблат сверху и изохронный маятник снизу
      ring(ctx, cx, h * 0.25, 22, PAL.gold, 2.2);
      const ang = Math.sin(t * 3.14) * 0.45;
      const len = 84;
      const bx = cx + Math.sin(ang) * len;
      const by = h * 0.25 + Math.cos(ang) * len;
      beam(ctx, cx, h * 0.25, bx, by, PAL.cyan, 2.4);
      orb(ctx, bx, by, 13 + e * 3, PAL.gold, true, 2.4);
    },

    // 21. «Химик-скептик» — Роберт Бойль, закон Бойля — Мариотта (1661 г.)
    'science:18': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.34)', 'rgba(0,245,255,0.16)');
      // Цилиндр с поршнем: при уменьшении объёма V растёт давление (частота ударов молекул)
      const comp = 0.5 + 0.5 * Math.sin(t * 2.2);
      const pistonY = cy - 42 + comp * 48;
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(cx - 44, cy - 52, 88, 104);
      ctx.restore();
      beam(ctx, cx - 42, pistonY, cx + 42, pistonY, PAL.gold, 3.5);
      beam(ctx, cx, pistonY, cx, cy - 66, PAL.gold, 2.6);

      for (let i = 0; i < 10; i++) {
        const mx = cx - 32 + ((i * 29 + t * (45 + comp * 70)) % 64);
        const span = Math.max(12, (cy + 46) - (pistonY + 6));
        const my = pistonY + 6 + ((i * 19 + t * (55 + comp * 80)) % span);
        orb(ctx, mx, my, 3 + e, comp > 0.6 ? PAL.orange : PAL.lime, true, 1.2);
      }
    },

    // 22. Твёрдое в твёрдом — Николас Стено, законы стратиграфии (1669 г.)
    'science:19': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.34)', 'rgba(57,255,20,0.14)');
      // Горизонтальные геологические пласты и окаменелый аммонит в центре
      const cols = [PAL.cyan, PAL.lime, PAL.gold, PAL.orange];
      for (let l = 0; l < 4; l++) {
        const y = cy - 38 + l * 26;
        beam(ctx, cx - 108, y, cx + 108, y, cols[l], 2.2);
      }
      // Спираль аммонита
      ctx.save();
      ctx.strokeStyle = PAL.magenta;
      ctx.shadowColor = PAL.magenta;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 4; a += 0.2) {
        const r = a * 2.2 + e * 2;
        const x = cx + Math.cos(a + t) * r;
        const y = cy + Math.sin(a + t) * r;
        if (a === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    },

    // 23. Открытие микромира — Антони ван Левенгук (1674 г.)
    'science:20': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.36)', 'rgba(0,245,255,0.16)');
      // Капля воды под 300-кратным увеличением с живыми «анималькулями»
      ring(ctx, cx, cy, 62 + e * 4, PAL.cyan, 2.4);
      for (let i = 0; i < 6; i++) {
        const a = t * 1.4 + i * 1.05;
        const bx = cx + Math.cos(a) * (24 + (i % 2) * 16);
        const by = cy + Math.sin(a * 1.3) * 28;
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(a + Math.PI * 0.5);
        ctx.strokeStyle = i % 2 ? PAL.lime : PAL.gold;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 9, 4.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        // Жгутик бактерии
        beam(ctx, -9, 0, -18, Math.sin(t * 14 + i) * 4, PAL.lime, 1.4);
        ctx.restore();
      }
    },

    // 24. Законы механики и всемирного тяготения — Исаак Ньютон (1687 г.)
    'science:21': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(255,209,102,0.36)', 'rgba(0,245,255,0.16)');
      // Земля, орбита Луны и падающее яблоко, подчиняющиеся одному закону тяготения
      orb(ctx, cx, cy, 18 + e * 4, PAL.cyan, true, 2.4);
      ring(ctx, cx, cy, 62, 'rgba(255,209,102,0.4)', 1.5);
      const ma = t * 1.5;
      orb(ctx, cx + Math.cos(ma) * 62, cy + Math.sin(ma) * 62, 6, PAL.white, true, 1.8);

      const fall = (t * 0.8) % 1;
      const ay = (h * 0.16) + fall * (cy - 22 - h * 0.16);
      orb(ctx, cx, ay, 7.5, PAL.magenta, true, 2);
    },

    // 25. Первый паровой двигатель — Томас Ньюкомен (1712 г.)
    'inventions:21': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.36)', 'rgba(0,245,255,0.16)');
      // Коромысло баланс-балки качается между паровым цилиндром и насосом шахты
      const tilt = Math.sin(t * 2.4) * 0.25;
      ctx.save();
      ctx.translate(cx, cy - 18);
      ctx.rotate(tilt);
      beam(ctx, -74, 0, 74, 0, PAL.gold, 3.6);
      ctx.restore();

      const dy = Math.sin(t * 2.4) * 18;
      beam(ctx, cx, cy - 18, cx, cy + 46, PAL.cyan, 2.8);
      beam(ctx, cx - 64, cy - 18 - dy, cx - 64, cy + 36, PAL.orange, 2.4);
      beam(ctx, cx + 64, cy - 18 + dy, cx + 64, cy + 36, PAL.lime, 2.4);
      orb(ctx, cx - 64, cy + 36, 10 + e * 4, PAL.orange, true, 2);
    },

    // 26. Первый точный ртутный термометр — Габриэль Фаренгейт (1714 г.)
    'inventions:22': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,0,127,0.36)', 'rgba(0,245,255,0.16)');
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(cx - 8, cy - 58, 16, 94);
      ctx.restore();
      ring(ctx, cx, cy + 46, 16, PAL.cyan, 2.4);

      const lvl = 0.5 + 0.5 * Math.sin(t * 1.8);
      const topY = cy + 28 - lvl * 76;
      beam(ctx, cx, cy + 42, cx, topY, lvl > 0.5 ? PAL.magenta : PAL.blue, 7);
      orb(ctx, cx, cy + 46, 11 + e * 3, lvl > 0.5 ? PAL.orange : PAL.cyan, true, 2);
    },

    // 27. Система природы — Карл Линней, бинарная номенклатура (1735 г.)
    'science:22': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.34)', 'rgba(255,209,102,0.16)');
      // Иерархическое древо классификации видов (Царство -> Класс -> Род -> Вид)
      const rootY = h * 0.82;
      beam(ctx, cx, rootY, cx, cy + 16, PAL.gold, 2.8);
      beam(ctx, cx, cy + 16, cx - 54, cy - 16, PAL.lime, 2.2);
      beam(ctx, cx, cy + 16, cx + 54, cy - 16, PAL.lime, 2.2);
      [-54, 54].forEach((bx, idx) => {
        beam(ctx, cx + bx, cy - 16, cx + bx - 24, cy - 48, PAL.cyan, 1.8);
        beam(ctx, cx + bx, cy - 16, cx + bx + 24, cy - 48, PAL.cyan, 1.8);
        orb(ctx, cx + bx - 24, cy - 48, 5.5 + e * 2, idx === 0 ? PAL.gold : PAL.magenta, true, 1.8);
        orb(ctx, cx + bx + 24, cy - 48, 5.5 + e * 2, idx === 0 ? PAL.lime : PAL.cyan, true, 1.8);
      });
    },

    // 28. Невидимая рука рынка — Адам Смит (1776 г.)
    'science:23': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.34)', 'rgba(0,245,255,0.16)');
      // Кривые спроса и предложения пересекаются в точке рыночного равновесия
      const shift = Math.sin(t * 1.8) * 14;
      beam(ctx, cx - 76, cy - 44 + shift, cx + 76, cy + 44 + shift, PAL.cyan, 2.4);
      beam(ctx, cx - 76, cy + 44 - shift, cx + 76, cy - 44 - shift, PAL.magenta, 2.4);
      ring(ctx, cx, cy, 18 + e * 8, PAL.gold, 2);
      orb(ctx, cx, cy, 8 + e * 3, PAL.gold, true, 2.2);
    },

    // 29. Первый воздушный шар — Братья Монгольфье (1783 г.)
    'transport:3': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.36)', 'rgba(0,245,255,0.16)');
      const floatY = cy - 12 + Math.sin(t * 1.8) * 12;
      // Купол монгольфьера и гондола
      ctx.save();
      ctx.strokeStyle = PAL.magenta;
      ctx.shadowColor = PAL.magenta;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(cx, floatY - 12, 42 + e * 3, Math.PI * 0.78, Math.PI * 0.22);
      ctx.lineTo(cx + 12, floatY + 34);
      ctx.lineTo(cx - 12, floatY + 34);
      ctx.closePath();
      ctx.stroke();

      ctx.strokeStyle = PAL.gold;
      ctx.strokeRect(cx - 12, floatY + 42, 24, 14);
      ctx.restore();
      orb(ctx, cx, floatY + 26, 5 + e * 3, PAL.orange, true, 1.8);
    },

    // 30. Глубокое геологическое время — Джеймс Хаттон (1788 г.)
    'science:24': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.36)', 'rgba(57,255,20,0.14)');
      // Несогласное напластование Хаттона: вертикальные складки снизу + горизонтальные слои сверху
      beam(ctx, cx - 104, cy - 8, cx + 104, cy - 8, PAL.gold, 2.6);
      beam(ctx, cx - 104, cy - 30, cx + 104, cy - 30, PAL.cyan, 2);
      for (let i = -4; i <= 4; i++) {
        const bx = cx + i * 22;
        const wave = Math.sin(t * 1.6 + i) * 6;
        beam(ctx, bx, cy - 8, bx + wave, cy + 48, i % 2 ? PAL.orange : PAL.lime, 2.2);
      }
      orb(ctx, cx, cy - 8, 7 + e * 3, PAL.gold, true, 2);
    },

    // 31. Закон сохранения массы — Антуан Лоран Лавуазье (1789 г.)
    'science:25': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.36)', 'rgba(255,209,102,0.16)');
      // Весы равновесия: реагенты слева = продукты реакции справа (масса сохраняется!)
      const tilt = Math.sin(t * 2.2) * 0.08;
      beam(ctx, cx, cy - 34, cx, cy + 52, PAL.gold, 2.8);
      ctx.save();
      ctx.translate(cx, cy - 28);
      ctx.rotate(tilt);
      beam(ctx, -76, 0, 76, 0, PAL.gold, 2.6);
      orb(ctx, -76, 18, 12 + e * 3, PAL.cyan, true, 2);
      orb(ctx, 76, 18, 12 + e * 3, PAL.magenta, true, 2);
      ctx.restore();
    },

    // 32. Современный графитовый карандаш — Николя-Жак Конте (1795 г.)
    'inventions:23': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.34)', 'rgba(0,245,255,0.16)');
      // Шестигранный карандаш Конте чертит светящуюся синусоиду
      const px = cx - 64 + ((t * 48) % 128);
      const py = cy + 16 + Math.sin((px - cx) * 0.06) * 14;
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = cx - 76; x <= px; x += 4) {
        const y = cy + 16 + Math.sin((x - cx) * 0.06) * 14;
        if (x === cx - 76) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      beam(ctx, px, py, px + 26, py - 52, PAL.gold, 5);
      orb(ctx, px, py, 4.5 + e * 2, PAL.white, true, 1.8);
    },

    // 33. Первая вакцина от оспы — Эдвард Дженнер (1796 г.)
    'science:26': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.34)', 'rgba(0,245,255,0.16)');
      // Иммунный щит вокруг клетки отражает вирусные частицы
      ring(ctx, cx, cy, 48 + e * 5, PAL.lime, 2.6);
      orb(ctx, cx, cy, 14, PAL.cyan, true, 2.2);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + t * 0.5;
        const bounce = 56 + Math.abs(Math.sin(t * 2.5 + i)) * 34;
        orb(ctx, cx + Math.cos(a) * bounce, cy + Math.sin(a) * bounce, 5, PAL.magenta, false, 1.8);
      }
    },

    // 34. «Вольтов столб» — первый источник тока, Алессандро Вольта (1800 г.)
    'inventions:24': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.38)', 'rgba(255,209,102,0.16)');
      // Столб из чередующихся дисков меди (золото) и цинка (циан) + электрическая дуга
      for (let d = 0; d < 7; d++) {
        const y = cy + 38 - d * 12;
        beam(ctx, cx - 28, y, cx + 28, y, d % 2 === 0 ? PAL.gold : PAL.cyan, 3.2);
      }
      // Провода к вершине с искровым разрядом
      beam(ctx, cx - 28, cy + 38, cx - 56, cy - 48, PAL.gold, 1.8);
      beam(ctx, cx + 28, cy - 34, cx + 56, cy - 48, PAL.cyan, 1.8);
      beam(ctx, cx - 56, cy - 48, cx + 56, cy - 48, PAL.white, 2 + e * 2, [5, 4]);
      orb(ctx, cx, cy - 48, 6 + e * 4, PAL.cyan, true, 2);
    }
  });
  Object.assign(SCENES, {
    // 35. Первый паровоз — Ричард Тревитик (1804 г.)
    'transport:4': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.36)', 'rgba(0,245,255,0.16)');
      beam(ctx, cx - 120, cy + 36, cx + 120, cy + 36, PAL.cyan, 2.4);
      // Котёл паровоза «Пенидаррен», труба и ведущее колесо с шатуном
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(cx - 52, cy - 16, 92, 34);
      ctx.strokeRect(cx - 52, cy - 36, 26, 20);
      ctx.strokeRect(cx + 22, cy - 42, 10, 26);
      ctx.restore();

      const rot = t * 4;
      [-32, 22].forEach(wx => {
        ring(ctx, cx + wx, cy + 24, 12, PAL.orange, 2.4);
      });
      // Дымовые кольца пара
      for (let s = 0; s < 4; s++) {
        const p = ((t * 0.8 + s * 0.25) % 1);
        ring(ctx, cx + 27 - p * 38, cy - 46 - p * 44, 5 + p * 12 + e * 2, 'rgba(255,255,255,0.6)', 1.5);
      }
      // Шатун
      beam(ctx, cx - 32 + Math.cos(rot) * 7, cy + 24 + Math.sin(rot) * 7, cx + 22 + Math.cos(rot) * 7, cy + 24 + Math.sin(rot) * 7, PAL.lime, 2);
    },

    // 36. Пароход «Клермонт» — Роберт Фултон (1807 г.)
    'transport:5': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(255,209,102,0.16)');
      // Корпус парохода, высокая дымовая труба и вращающееся гребное колесо
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 72, cy + 8);
      ctx.lineTo(cx + 72, cy + 8);
      ctx.lineTo(cx + 54, cy + 26);
      ctx.lineTo(cx - 54, cy + 26);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      beam(ctx, cx - 14, cy + 8, cx - 14, cy - 38, PAL.orange, 3.2);
      const r = 18 + e * 2;
      ring(ctx, cx + 8, cy + 16, r, PAL.cyan, 2.4);
      for (let b = 0; b < 6; b++) {
        const a = t * 3.5 + (b * Math.PI) / 3;
        beam(ctx, cx + 8, cy + 16, cx + 8 + Math.cos(a) * r, cy + 16 + Math.sin(a) * r, PAL.cyan, 1.6);
      }
      beam(ctx, 20, cy + 28, w - 20, cy + 28, PAL.blue, 2);
    },

    // 37. Первое консервирование продуктов — Николя Аппер (1810 г.)
    'inventions:25': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.32)', 'rgba(255,209,102,0.16)');
      // Герметичная стеклянная банка с плотной крышкой и тепловыми волнами стерилизации
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(cx - 34, cy - 34, 68, 82, 12);
      ctx.stroke();
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 3;
      ctx.strokeRect(cx - 38, cy - 42, 76, 8);
      ctx.restore();

      for (let k = 0; k < 3; k++) {
        const y = cy + 32 - k * 18 + Math.sin(t * 3 + k) * 3;
        orb(ctx, cx - 12 + k * 12, y, 6 + e * 2, k === 1 ? PAL.lime : PAL.gold, true, 1.8);
      }
    },

    // 38. Первый велосипед — «машина для бега», Карл фон Дрез (1817 г.)
    'transport:6': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(57,255,20,0.16)');
      beam(ctx, cx - 125, cy + 38, cx + 125, cy + 38, PAL.cyan, 2);
      const r = 24;
      ring(ctx, cx - 44, cy + 14, r, PAL.gold, 2.6);
      ring(ctx, cx + 44, cy + 14, r, PAL.gold, 2.6);
      // Деревянная рама дрезины и рулевая колонка
      beam(ctx, cx - 44, cy + 14, cx - 28, cy - 14, PAL.lime, 2.4);
      beam(ctx, cx - 28, cy - 14, cx + 32, cy - 14, PAL.lime, 2.8);
      beam(ctx, cx + 44, cy + 14, cx + 28, cy - 30, PAL.cyan, 2.6);
      beam(ctx, cx + 20, cy - 30, cx + 36, cy - 30, PAL.magenta, 2.4);

      const rot = t * 4.5;
      [-44, 44].forEach(wx => {
        beam(ctx, cx + wx + Math.cos(rot) * r, cy + 14 + Math.sin(rot) * r, cx + wx - Math.cos(rot) * r, cy + 14 - Math.sin(rot) * r, PAL.gold, 1.6);
      });
    },

    // 39. Открытие Антарктиды — Фаддей Беллинсгаузен (1820 г.)
    'explorers:7': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(0,245,255,0.4)', 'rgba(255,255,255,0.18)');
      // Ледяные барьеры Антарктиды и два шлюпа «Восток» и «Мирный»
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 115, cy + 34);
      ctx.lineTo(cx - 68, cy - 34);
      ctx.lineTo(cx - 24, cy + 10);
      ctx.lineTo(cx + 22, cy - 42);
      ctx.lineTo(cx + 76, cy - 12);
      ctx.lineTo(cx + 115, cy + 34);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      const shift = Math.sin(t * 1.4) * 18;
      orb(ctx, cx - 24 + shift, cy + 44, 7 + e * 2, PAL.gold, true, 2);
      orb(ctx, cx + 24 + shift, cy + 44, 7 + e * 2, PAL.magenta, true, 2);
    },

    // 40. Первый электродвигатель — Майкл Фарадей (1821 г.)
    'inventions:26': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.38)', 'rgba(255,0,127,0.16)');
      // Чаша со ртутью, магнит в центре и вращающийся вокруг него проводник с током
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 28, 52, 16, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      beam(ctx, cx, cy + 28, cx, cy - 10, PAL.magenta, 5);
      beam(ctx, cx, cy - 52, cx, cy - 28, PAL.gold, 2.4);

      const a = t * (3.6 + e * 1.5);
      const wx = cx + Math.cos(a) * 34;
      const wy = cy + 28 + Math.sin(a) * 10;
      beam(ctx, cx, cy - 28, wx, wy, PAL.lime, 2.4);
      orb(ctx, wx, wy, 5.5, PAL.white, true, 1.8);
    },

    // 41. Дешифровка египетских иероглифов — Жан-Франсуа Шампольон (1822 г.)
    'science:27': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(0,245,255,0.16)');
      // Царский картуш Птолемея/Клеопатры и луч расшифровки
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.shadowColor = PAL.gold;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(cx - 72, cy - 30, 144, 60, 30);
      ctx.stroke();
      beam(ctx, cx + 76, cy - 34, cx + 76, cy + 34, PAL.gold, 3);
      ctx.restore();

      const syms = ['𓂀', '𓆣', '𓇳', '𓅃'];
      ctx.save();
      ctx.font = 'bold 22px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      syms.forEach((s, i) => {
        const sx = cx - 44 + i * 29;
        const active = Math.floor(t * 2.5) % 4 === i;
        ctx.fillStyle = active ? PAL.cyan : PAL.gold;
        ctx.shadowColor = active ? PAL.cyan : PAL.gold;
        ctx.shadowBlur = active ? 16 : 6;
        ctx.fillText(s, sx, cy + 2);
      });
      ctx.restore();
    },

    // 42. Первая общественная железная дорога — Джордж Стефенсон (1825 г.)
    'transport:7': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(255,209,102,0.16)');
      // Перспективные рельсы, уходящие к горизонту, и бегущие шпалы
      const topY = h * 0.26;
      const botY = h * 0.86;
      beam(ctx, cx - 18, topY, cx - 88, botY, PAL.cyan, 2.8);
      beam(ctx, cx + 18, topY, cx + 88, botY, PAL.cyan, 2.8);

      for (let i = 0; i < 8; i++) {
        const p = ((t * 0.9 + i / 8) % 1);
        const y = topY + p * p * (botY - topY);
        const hw = 18 + p * p * 78;
        beam(ctx, cx - hw, y, cx + hw, y, PAL.gold, 1.4 + p * 2);
      }
      orb(ctx, cx, topY, 9 + e * 4, PAL.orange, true, 2.2);
    },

    // 43. Гелиография — первая фотография, Жозеф Нисефор Ньепс (1826 г.)
    'inventions:27': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(188,19,254,0.16)');
      // Оловянная пластинка с битумом проявляет светящийся кадр в лучах солнца
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(cx - 64, cy - 44, 128, 88);
      ctx.restore();

      const scan = ((t * 0.45) % 1);
      const sy = cy - 42 + scan * 84;
      beam(ctx, cx - 62, sy, cx + 62, sy, PAL.cyan, 2.4);
      // Проступающий силуэт крыш Ле Гра
      beam(ctx, cx - 44, cy + 22, cx - 14, cy - 12, PAL.white, 2);
      beam(ctx, cx - 14, cy - 12, cx + 18, cy + 16, PAL.white, 2);
      beam(ctx, cx + 18, cy + 16, cx + 46, cy - 18, PAL.gold, 2);
      orb(ctx, cx + 34, cy - 26, 7 + e * 3, PAL.gold, true, 2);
    },

    // 44. Электромагнитный телеграф — Павел Шиллинг (1832 г.)
    'inventions:28': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.36)', 'rgba(57,255,20,0.16)');
      // 6 мультипликаторов-стрелок Шиллинга отклоняются под импульсами тока
      beam(ctx, cx - 104, cy - 36, cx + 104, cy - 36, PAL.cyan, 2);
      for (let i = 0; i < 6; i++) {
        const mx = cx - 80 + i * 32;
        ring(ctx, mx, cy + 10, 12, PAL.gold, 1.8);
        const dir = Math.sin(t * 4 + i * 1.3) > 0 ? 0.55 : -0.55;
        ctx.save();
        ctx.translate(mx, cy + 10);
        ctx.rotate(dir);
        beam(ctx, 0, -9, 0, 9, i % 2 ? PAL.lime : PAL.magenta, 2.2);
        ctx.restore();
      }
      const px = cx - 104 + ((t * 140) % 208);
      orb(ctx, px, cy - 36, 5 + e * 2, PAL.lime, true, 1.8);
    },

    // 45. Проект Аналитической машины — Чарльз Бэббидж (1837 г.)
    'inventions:29': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(0,245,255,0.16)');
      // Три вертикальных столбца латунных счётных колёс с цифрами
      [-48, 0, 48].forEach((dx, col) => {
        beam(ctx, cx + dx, cy - 52, cx + dx, cy + 52, PAL.gold, 2.4);
        for (let r = -2; r <= 2; r++) {
          const wy = cy + r * 20 + Math.sin(t * 3 + col) * 3;
          ctx.save();
          ctx.strokeStyle = col === 1 ? PAL.cyan : PAL.orange;
          ctx.lineWidth = 2;
          ctx.strokeRect(cx + dx - 14, wy - 6, 28, 12);
          ctx.restore();
        }
      });
      ring(ctx, cx, cy, 26 + e * 6, 'rgba(0,245,255,0.4)', 1.5);
    },

    // 46. Вулканизация каучука — Чарльз Гудьир (1839 г.)
    'inventions:30': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.34)', 'rgba(188,19,254,0.16)');
      // Длинные полимерные цепи сшиваются мостиками серы в упругую сетку
      const stretch = Math.sin(t * 2.4) * 16;
      [-28, 0, 28].forEach((dy, row) => {
        ctx.save();
        ctx.strokeStyle = PAL.cyan;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let x = cx - 84 - stretch; x <= cx + 84 + stretch; x += 6) {
          const y = cy + dy + Math.sin((x - cx) * 0.08 + row) * 6;
          if (x === cx - 84 - stretch) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      });
      // Серные мостики (S-S) между цепями
      [-42, 0, 42].forEach(dx => {
        beam(ctx, cx + dx, cy - 28, cx + dx, cy + 28, PAL.gold, 2.2, [3, 3]);
        orb(ctx, cx + dx, cy, 4.5 + e * 2, PAL.gold, true, 1.6);
      });
    },

    // 47. Социология — Огюст Конт (1839 г.)
    'science:28': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(188,19,254,0.16)');
      // Социальная сеть связей между людьми в обществе
      const count = 7;
      const pts = Array.from({ length: count }, (_, i) => {
        const a = t * 0.6 + (i / count) * Math.PI * 2;
        const r = i === 0 ? 0 : 54;
        return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
      });
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          if (i === 0 || (j - i) === 1 || (i === 1 && j === count - 1)) {
            beam(ctx, pts[i].x, pts[i].y, pts[j].x, pts[j].y, 'rgba(0,245,255,0.45)', 1.6);
          }
        }
      }
      pts.forEach((p, idx) => {
        orb(ctx, p.x, p.y, idx === 0 ? 10 + e * 4 : 6.5, idx === 0 ? PAL.gold : PAL.cyan, true, 2);
      });
    },

    // 48. Первый вычислительный алгоритм — Ада Лавлейс (1843 г.)
    'inventions:31': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(255,0,127,0.34)', 'rgba(0,245,255,0.18)');
      // Перфокарта с отверстиями и бегущий луч считывания программы Бернулли
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(cx - 78, cy - 46, 156, 92);
      ctx.restore();

      const activeCol = Math.floor(t * 4) % 6;
      for (let c = 0; c < 6; c++) {
        const px = cx - 55 + c * 22;
        for (let r = 0; r < 3; r++) {
          const py = cy - 24 + r * 24;
          const punched = ((c * 3 + r * 5) % 2) === 0;
          if (punched) {
            orb(ctx, px, py, c === activeCol ? 5.5 + e * 2 : 4, c === activeCol ? PAL.magenta : PAL.cyan, c === activeCol, 1.8);
          } else {
            ring(ctx, px, py, 3.5, 'rgba(255,209,102,0.35)', 1.2);
          }
        }
      }
    },

    // 49. Бейсбол — Александр Картрайт, ромб даймонд (1845 г.)
    'inventions:32_extra': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.3)', 'rgba(255,209,102,0.16)');
      ring(ctx, cx, cy, 48 + e * 6, PAL.gold, 2.2);
      orb(ctx, cx, cy, 10, PAL.cyan, true, 2);
    }
  });

  function getTrackKey(track) {
    return `${track.categoryKey || 'inventions'}:${Number(track.id) || 12}`;
  }

  function mount(canvas, track, audioEl) {
    const ctx = canvas.getContext('2d');
    const key = getTrackKey(track);
    const sceneFn = SCENES[key] || SCENES['inventions:12'];

    let w = 320;
    let h = 240;
    let cx = 160;
    let cy = 120;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(240, rect.width || 320);
      h = Math.max(190, rect.height || 240);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w * 0.5;
      cy = h * 0.5;
    }

    resize();
    const ro = new ResizeObserver(() => {
      if (document.body.contains(canvas)) resize();
    });
    ro.observe(canvas);

    let boost = 0;
    let sparks = [];
    canvas.style.cursor = 'pointer';
    canvas.addEventListener('pointerdown', (ev) => {
      boost = 1;
      const r = canvas.getBoundingClientRect();
      const px = ev.clientX - r.left;
      const py = ev.clientY - r.top;
      const cols = [PAL.gold, PAL.cyan, PAL.orange, PAL.lime, PAL.magenta];
      for (let i = 0; i < 14; i++) {
        const ang = (i / 14) * Math.PI * 2;
        const spd = 1.5 + Math.random() * 2.5;
        sparks.push({ x: px, y: py, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 1, col: cols[i % cols.length] });
      }
    });

    function render(now) {
      if (!document.body.contains(canvas)) {
        ro.disconnect();
        return;
      }
      const t = now * 0.001;
      const playing = audioEl && !audioEl.paused;
      const beat = playing ? (0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(t * 5.2), 2)) : 0.16;
      if (boost > 0) boost = Math.max(0, boost - 0.032);
      const energy = beat + boost * 0.7;

      ctx.clearRect(0, 0, w, h);
      sceneFn(ctx, w, h, cx, cy, t, energy);

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.04;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = s.life;
        orb(ctx, s.x, s.y, 3.2 * s.life, s.col, true, 1);
        ctx.restore();
      }

      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
  }

  window.BoraEra3Visuals = { mount };
})();
