/* ==========================================================================
   BORA FM — Неоновые сцены для Эпохи IV: Эра машин, атома и космоса (1850 — н.в.)
   54 индивидуальные сцены • Привязка по точному ключу categoryKey:id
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
    // 1. Бессемеровский конвертер — Генри Бессемер (1856 г.)
    'inventions:32': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.42)', 'rgba(255,209,102,0.16)');
      // Грушевидный конвертер продувает жидкий чугун снопом золотых искр
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(cx - 22, cy - 30);
      ctx.lineTo(cx + 22, cy - 30);
      ctx.lineTo(cx + 38, cy + 16);
      ctx.quadraticCurveTo(cx, cy + 48, cx - 38, cy + 16);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      for (let i = 0; i < 14; i++) {
        const a = -Math.PI * 0.5 + Math.sin(t * 5 + i * 1.7) * 0.55;
        const d = ((t * 95 + i * 16) % 72);
        orb(ctx, cx + Math.cos(a) * d, cy - 32 + Math.sin(a) * d, 2.8 + e, i % 2 ? PAL.orange : PAL.gold, true, 1);
      }
    },

    // 2. «Происхождение видов» — Чарльз Дарвин, эволюционное древо (1859 г.)
    'science:29': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.34)', 'rgba(0,245,255,0.16)');
      // Ветвящееся древо жизни из знаменитого наброска Дарвина «I think»
      beam(ctx, cx, h * 0.84, cx, cy + 20, PAL.gold, 2.8);
      beam(ctx, cx, cy + 20, cx - 52, cy - 12, PAL.lime, 2.4);
      beam(ctx, cx, cy + 20, cx + 52, cy - 12, PAL.lime, 2.4);
      [-52, 52].forEach((dx, idx) => {
        beam(ctx, cx + dx, cy - 12, cx + dx - 26, cy - 48, PAL.cyan, 2);
        beam(ctx, cx + dx, cy - 12, cx + dx + 26, cy - 48, PAL.cyan, 2);
        orb(ctx, cx + dx - 26, cy - 48, 5 + e * 2, idx === 0 ? PAL.gold : PAL.magenta, true, 1.8);
        orb(ctx, cx + dx + 26, cy - 48, 5 + e * 2, idx === 0 ? PAL.lime : PAL.cyan, true, 1.8);
      });
    },

    // 3. Первый двигатель внутреннего сгорания — Этьен Ленуар (1860 г.)
    'inventions:33': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.38)', 'rgba(0,245,255,0.16)');
      // Горизонтальный цилиндр, поршень, свеча зажигания и маховик
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(cx - 82, cy - 22, 74, 44);
      ctx.restore();

      const phase = t * 5;
      const px = cx - 48 + Math.cos(phase) * 24;
      beam(ctx, px, cy - 20, px, cy + 20, PAL.gold, 4);
      beam(ctx, px, cy, cx + 42 + Math.cos(phase) * 14, cy + Math.sin(phase) * 14, PAL.lime, 2.4);
      ring(ctx, cx + 42, cy, 28, PAL.gold, 2.6);
      if (Math.cos(phase) < -0.85) {
        orb(ctx, cx - 74, cy, 8 + e * 5, PAL.orange, true, 2);
      }
    },

    // 4. Законы наследственности — Грегор Мендель (1865 г.)
    'science:30': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.34)', 'rgba(255,209,102,0.16)');
      // Расщепление признаков 3 : 1 (3 доминантных жёлтых и 1 рецессивный зелёный)
      orb(ctx, cx - 34, cy - 42, 11, PAL.gold, true, 2.2);
      orb(ctx, cx + 34, cy - 42, 11, PAL.lime, true, 2.2);
      const offsets = [-66, -22, 22, 66];
      offsets.forEach((dx, idx) => {
        beam(ctx, cx - 34, cy - 30, cx + dx, cy + 26, 'rgba(255,209,102,0.45)', 1.4);
        beam(ctx, cx + 34, cy - 30, cx + dx, cy + 26, 'rgba(57,255,20,0.45)', 1.4);
        const isRecessive = idx === 3;
        orb(ctx, cx + dx, cy + 32, 11 + e * 3, isRecessive ? PAL.lime : PAL.gold, true, 2.2);
      });
    },

    // 5. Изобретение динамита — Альфред Нобель (1867 г.)
    'inventions:34': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.65, 'rgba(255,107,0,0.45)', 'rgba(255,0,127,0.18)');
      const cycle = (t * 0.55) % 1;
      if (cycle < 0.72) {
        // Связка из 3 шашек динамита и бегущая искра бикфордова шнура
        const p = cycle / 0.72;
        [-14, 0, 14].forEach(dy => {
          ctx.save();
          ctx.strokeStyle = PAL.orange;
          ctx.shadowColor = PAL.orange;
          ctx.shadowBlur = 14;
          ctx.lineWidth = 2.4;
          ctx.strokeRect(cx - 56, cy + dy - 5, 76, 10);
          ctx.restore();
        });
        // Медные обручи связки
        beam(ctx, cx - 36, cy - 21, cx - 36, cy + 21, PAL.gold, 2.6);
        beam(ctx, cx + 2, cy - 21, cx + 2, cy + 21, PAL.gold, 2.6);

        // Изогнутый шнур и бегущий огонёк
        const fx = cx + 20 + (1 - p) * 56;
        const fy = cy - Math.sin((1 - p) * Math.PI) * 16;
        beam(ctx, cx + 20, cy, fx, fy, PAL.cyan, 2.2);
        orb(ctx, fx, fy, 7 + e * 4, PAL.gold, true, 2.2);
      } else {
        // Мощная ударная волна и вспышка детонации!
        const p = (cycle - 0.72) / 0.28;
        ring(ctx, cx, cy, 14 + p * 115, PAL.orange, 3.2 * (1 - p));
        ring(ctx, cx, cy, 8 + p * 85, PAL.gold, 2.6 * (1 - p));
        ring(ctx, cx, cy, 4 + p * 50, PAL.white, 2 * (1 - p));
      }
    },

    // 6. Периодический закон — Дмитрий Менделеев (1869 г.)
    'science:31': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.36)', 'rgba(188,19,254,0.16)');
      // Сетка периодической таблицы элементов с пульсирующей волной периодичности
      const cols = 6;
      const rows = 4;
      const cell = 24;
      const startX = cx - (cols * cell) * 0.5;
      const startY = cy - (rows * cell) * 0.5;
      const palette = [PAL.cyan, PAL.gold, PAL.lime, PAL.magenta];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (r === 0 && c > 0 && c < cols - 1) continue;
          const x = startX + c * cell;
          const y = startY + r * cell;
          const wave = Math.sin(t * 4 - (c + r) * 0.7);
          const col = palette[(c + r) % palette.length];
          ctx.save();
          ctx.strokeStyle = col;
          ctx.shadowColor = col;
          ctx.shadowBlur = wave > 0.6 ? 16 : 6;
          ctx.lineWidth = wave > 0.6 ? 2.4 : 1.4;
          ctx.strokeRect(x + 2, y + 2, cell - 4, cell - 4);
          ctx.restore();
        }
      }
      ring(ctx, cx, cy, 68 + e * 6, 'rgba(255,209,102,0.3)', 1.2);
    },

    // 7. Изобретение телефона — Александр Грейам Белл (1876 г.)
    'inventions:35': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.36)', 'rgba(255,0,127,0.16)');
      // Мембрана микрофона слева -> электрический сигнал голоса -> телефонная трубка справа
      ring(ctx, cx - 78, cy, 24, PAL.gold, 2.4);
      ring(ctx, cx + 78, cy, 24, PAL.gold, 2.4);

      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let x = cx - 52; x <= cx + 52; x += 4) {
        const p = (x - (cx - 52)) / 104;
        const env = Math.sin(p * Math.PI);
        const y = cy + Math.sin(x * 0.16 - t * 12) * (16 + e * 12) * env;
        if (x === cx - 52) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    },

    // 8. «Свеча Яблочкова» — первая дуговая лампа, Павел Яблочков (1876 г.)
    'inventions:36': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy - 20, Math.min(w, h) * 0.65, 'rgba(255,255,255,0.42)', 'rgba(0,245,255,0.2)');
      // Два параллельных угольных электрода, разделённых слоем каолина, и ослепительная дуга сверху
      beam(ctx, cx - 9, cy + 48, cx - 9, cy - 18, PAL.cyan, 4);
      beam(ctx, cx + 9, cy + 48, cx + 9, cy - 18, PAL.cyan, 4);
      beam(ctx, cx, cy + 48, cx, cy - 18, PAL.gold, 2);

      // Электрическая дуга «русского света»
      const jitter = Math.sin(t * 25) * 3;
      orb(ctx, cx + jitter, cy - 24, 14 + e * 6, PAL.white, true, 2.8);
      for (let r = 0; r < 8; r++) {
        const a = (r / 8) * Math.PI * 2 + t * 0.8;
        beam(ctx, cx + Math.cos(a) * 18, cy - 24 + Math.sin(a) * 18, cx + Math.cos(a) * (34 + e * 14), cy - 24 + Math.sin(a) * (34 + e * 14), PAL.gold, 1.8);
      }
    },

    // 9. Первый компрессионный холодильник — Карл фон Линде (1876 г.)
    'inventions:37': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.4)', 'rgba(0,128,255,0.18)');
      // Ледяной 6-лучевой кристалл-снежинка в потоке хладагента
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.45);
      const R = 48 + e * 5;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const x = Math.cos(a) * R;
        const y = Math.sin(a) * R;
        beam(ctx, 0, 0, x, y, PAL.cyan, 2.4);
        const bx = Math.cos(a) * (R * 0.62);
        const by = Math.sin(a) * (R * 0.62);
        beam(ctx, bx, by, bx + Math.cos(a + 0.6) * 14, by + Math.sin(a + 0.6) * 14, PAL.white, 1.8);
        beam(ctx, bx, by, bx + Math.cos(a - 0.6) * 14, by + Math.sin(a - 0.6) * 14, PAL.white, 1.8);
      }
      ctx.restore();
      orb(ctx, cx, cy, 8, PAL.white, true, 2);
    },

    // 10. Изобретение фонографа — Томас Алва Эдисон (1877 г.)
    'inventions:38': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(255,0,127,0.16)');
      // Вращающийся валик фонографа со звуковыми бороздками и игла мембраны
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(cx - 56, cy - 26, 112, 52);
      ctx.restore();

      for (let g = -44; g <= 44; g += 11) {
        const shift = ((t * 24) % 11);
        beam(ctx, cx + g + shift - 5, cy - 24, cx + g + shift - 5, cy + 24, 'rgba(0,245,255,0.45)', 1.5);
      }
      const ny = cy - 28 - Math.abs(Math.sin(t * 14)) * (6 + e * 6);
      beam(ctx, cx, ny, cx + 28, cy - 52, PAL.magenta, 2.8);
      orb(ctx, cx, ny, 4.5, PAL.white, true, 1.8);
    },

    // 11. Первый электропоезд — Вернер фон Сименс (1879 г.)
    'transport:8': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.38)', 'rgba(57,255,20,0.16)');
      // Контактный рельс с бегущей искрой тока и электровоз Сименса
      beam(ctx, cx - 120, cy + 32, cx + 120, cy + 32, PAL.cyan, 2.6);
      beam(ctx, cx - 120, cy + 22, cx + 120, cy + 22, PAL.gold, 2, [8, 4]);

      ctx.save();
      ctx.strokeStyle = PAL.lime;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(cx - 46, cy - 16, 92, 26);
      ctx.restore();

      [-28, 0, 28].forEach(wx => ring(ctx, cx + wx, cy + 16, 8, PAL.gold, 2));
      orb(ctx, cx + Math.sin(t * 8) * 32, cy + 22, 5 + e * 3, PAL.white, true, 1.8);
    },

    // 12. Экспериментальная психология — Вильгельм Вундт (1879 г.)
    'science:32': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(188,19,254,0.36)', 'rgba(0,245,255,0.16)');
      // Вспышка стимула (слева) -> время реакции сознания -> нажатие ключа (справа)
      const cycle = (t * 0.9) % 1;
      const stim = cycle < 0.25;
      orb(ctx, cx - 64, cy, stim ? 16 + e * 5 : 9, stim ? PAL.gold : PAL.violet, stim, 2.4);
      const px = (cx - 64) + cycle * 128;
      beam(ctx, cx - 50, cy, cx + 50, cy, 'rgba(0,245,255,0.4)', 2, [4, 4]);
      orb(ctx, px, cy, 6, PAL.cyan, true, 2);
      const resp = cycle > 0.78;
      orb(ctx, cx + 64, cy, resp ? 16 + e * 5 : 9, resp ? PAL.lime : PAL.cyan, resp, 2.4);
    },

    // 13. «Райтваген» — первый мотоцикл, Готтлиб Даймлер (1885 г.)
    'transport:9': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.36)', 'rgba(0,245,255,0.16)');
      beam(ctx, cx - 125, cy + 36, cx + 125, cy + 36, PAL.cyan, 2);
      const r = 24;
      ring(ctx, cx - 46, cy + 12, r, PAL.gold, 2.6);
      ring(ctx, cx + 46, cy + 12, r, PAL.gold, 2.6);
      // Рама и вертикальный одноцилиндровый двигатель в центре
      beam(ctx, cx - 46, cy + 12, cx - 16, cy - 16, PAL.orange, 2.6);
      beam(ctx, cx - 16, cy - 16, cx + 28, cy - 16, PAL.orange, 2.8);
      beam(ctx, cx + 46, cy + 12, cx + 24, cy - 32, PAL.cyan, 2.4);
      ctx.save();
      ctx.strokeStyle = PAL.lime;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(cx - 8, cy - 12, 16, 26);
      ctx.restore();
    },

    // 14. «Патент-Моторваген» — первый автомобиль, Карл Бенц (1886 г.)
    'transport:10': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(0,245,255,0.16)');
      beam(ctx, cx - 125, cy + 38, cx + 125, cy + 38, PAL.cyan, 2);
      // Большое заднее колесо со спицами и переднее управляемое колесо
      ring(ctx, cx - 34, cy + 6, 32, PAL.gold, 2.8);
      ring(ctx, cx + 52, cy + 18, 20, PAL.gold, 2.4);
      beam(ctx, cx - 34, cy + 6, cx + 52, cy + 18, PAL.cyan, 2.6);
      beam(ctx, cx - 12, cy + 10, cx - 12, cy - 22, PAL.magenta, 2.4);
      beam(ctx, cx + 42, cy + 16, cx + 36, cy - 18, PAL.lime, 2.4);
      // Горизонтальный маховик двигателя сзади
      ring(ctx, cx - 34, cy + 6, 14 + e * 3, PAL.orange, 2);
    },

    // 15. Электролиз алюминия — Поль Эру (1886 г.)
    'inventions:39': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.38)', 'rgba(188,19,254,0.16)');
      // Электролитическая ванна с угольными анодами и слоем серебристого алюминия на дне
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(cx - 64, cy - 22, 128, 66);
      ctx.restore();

      [-28, 28].forEach(ax => {
        beam(ctx, cx + ax, cy - 52, cx + ax, cy + 6, PAL.gold, 6);
        ring(ctx, cx + ax, cy + 12, 12 + e * 4, PAL.violet, 1.6);
      });
      beam(ctx, cx - 60, cy + 36, cx + 60, cy + 36, PAL.white, 5);
    },

    // 16. Открытие электромагнитных волн — Генрих Герц (1887 г.)
    'science:33': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(0,245,255,0.38)', 'rgba(255,0,127,0.18)');
      // Вибратор Герца слева излучает волны -> кольцевой резонатор справа ловит искру
      beam(ctx, cx - 76, cy - 38, cx - 76, cy - 8, PAL.gold, 3);
      beam(ctx, cx - 76, cy + 8, cx - 76, cy + 38, PAL.gold, 3);
      orb(ctx, cx - 76, cy, 5 + e * 3, PAL.white, true, 2);

      for (let k = 0; k < 3; k++) {
        const p = ((t * 0.9 + k * 0.33) % 1);
        ctx.save();
        ctx.strokeStyle = PAL.cyan;
        ctx.lineWidth = 2 * (1 - p);
        ctx.beginPath();
        ctx.arc(cx - 76, cy, 24 + p * 125, -0.45, 0.45);
        ctx.stroke();
        ctx.restore();
      }
      ring(ctx, cx + 74, cy, 24, PAL.magenta, 2.4);
      orb(ctx, cx + 98, cy, 4.5 + e * 3, PAL.lime, true, 1.8);
    },

    // 17. Первый граммофон и грампластинка — Эмиль Берлинер (1887 г.)
    'inventions:40': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(0,245,255,0.16)');
      // Плоская шеллаковая пластинка с вращающейся этикеткой и тонармом
      const r = 54 + e * 2;
      ring(ctx, cx, cy, r, PAL.cyan, 2.6);
      ring(ctx, cx, cy, 38, 'rgba(0,245,255,0.35)', 1.2);
      ring(ctx, cx, cy, 24, 'rgba(0,245,255,0.35)', 1.2);
      orb(ctx, cx, cy, 13, PAL.gold, true, 2.2);

      const rot = t * 2.5;
      orb(ctx, cx + Math.cos(rot) * 18, cy + Math.sin(rot) * 18, 2.5, PAL.magenta, true, 1);
      // Тонарм
      beam(ctx, cx + 62, cy - 46, cx + 26, cy + 12, PAL.magenta, 2.8);
    },

    // 18. Двигатель переменного тока — Никола Тесла (1888 г.)
    'inventions:41': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(0,245,255,0.4)', 'rgba(188,19,254,0.2)');
      // Статор с тремя обмотками и вращающееся магнитное поле (яйцо Колумба Теслы в центре)
      ring(ctx, cx, cy, 56, PAL.cyan, 2.4);
      const cols = [PAL.cyan, PAL.magenta, PAL.lime];
      for (let k = 0; k < 3; k++) {
        const a = (k * Math.PI * 2) / 3;
        const pulse = 0.5 + 0.5 * Math.sin(t * 5 - (k * Math.PI * 2) / 3);
        orb(ctx, cx + Math.cos(a) * 56, cy + Math.sin(a) * 56, 7 + pulse * 4, cols[k], true, 2);
      }
      // Вращающийся ротор в центре
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * (4 + e * 2));
      beam(ctx, -28, 0, 28, 0, PAL.gold, 3.5);
      beam(ctx, 0, -14, 0, 14, PAL.white, 2.4);
      ctx.restore();
    }
  });
  Object.assign(SCENES, {
    // 19. Первые управляемые полёты на планере — Отто Лилиенталь (1891 г.)
    'transport:11': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(57,255,20,0.16)');
      // Искусственный холм Лилиенталя в Лихтерфельде и парящий планер на восходящих потоках
      ctx.save();
      ctx.strokeStyle = PAL.lime;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx - 120, cy + 44);
      ctx.lineTo(cx - 56, cy - 12);
      ctx.lineTo(cx - 10, cy + 44);
      ctx.stroke();
      ctx.restore();

      const p = (t * 0.45) % 1;
      const gx = (cx - 56) + p * 145;
      const gy = (cy - 22) + p * 38 - Math.sin(p * Math.PI * 2) * 14;
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(0.18 + Math.cos(p * Math.PI * 2) * 0.14);
      ctx.strokeStyle = PAL.gold;
      ctx.shadowColor = PAL.gold;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 6, 26, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      orb(ctx, 0, 8, 4 + e * 2, PAL.cyan, true, 1.8);
      ctx.restore();
    },

    // 20. Изобретение радио — Александр Попов (1895 г.)
    'inventions:42': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(0,245,255,0.38)', 'rgba(255,209,102,0.16)');
      // Мачта грозоотметчика с когерером и расходящиеся радиоволны беспроводной связи
      beam(ctx, cx, cy + 48, cx, cy - 34, PAL.gold, 3);
      beam(ctx, cx - 22, cy - 22, cx + 22, cy - 22, PAL.gold, 2.4);
      beam(ctx, cx - 16, cy - 34, cx + 16, cy - 34, PAL.gold, 2.4);

      for (let k = 0; k < 4; k++) {
        const p = ((t * 0.75 + k * 0.25) % 1);
        ring(ctx, cx, cy - 28, 14 + p * 95, k % 2 ? PAL.cyan : PAL.lime, 2 * (1 - p));
      }
      orb(ctx, cx, cy - 28, 7 + e * 4, PAL.white, true, 2);
    },

    // 21. Синематограф и первый кинопоказ — Огюст Люмьер (1895 г.)
    'inventions:43': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(188,19,254,0.16)');
      // Две вращающиеся бобины киноплёнки, мальтийский крест и луч проектора
      const rot = t * 3;
      ring(ctx, cx - 64, cy - 18, 20, PAL.gold, 2.4);
      ring(ctx, cx - 26, cy - 18, 20, PAL.gold, 2.4);
      beam(ctx, cx - 64 + Math.cos(rot) * 16, cy - 18 + Math.sin(rot) * 16, cx - 64 - Math.cos(rot) * 16, cy - 18 - Math.sin(rot) * 16, PAL.cyan, 1.6);
      beam(ctx, cx - 26 - Math.cos(rot) * 16, cy - 18 - Math.sin(rot) * 16, cx - 26 + Math.cos(rot) * 16, cy - 18 + Math.sin(rot) * 16, PAL.cyan, 1.6);

      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(cx - 72, cy + 4, 54, 30);
      ctx.restore();

      // Световой конус проекции на экран справа
      ctx.save();
      ctx.fillStyle = `rgba(0, 245, 255, ${(0.14 + e * 0.12).toFixed(2)})`;
      ctx.beginPath();
      ctx.moveTo(cx - 18, cy + 16);
      ctx.lineTo(cx + 96, cy - 36);
      ctx.lineTo(cx + 96, cy + 48);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      beam(ctx, cx + 96, cy - 38, cx + 96, cy + 50, PAL.white, 3);
    },

    // 22. Открытие X-лучей — Вильгельм Конрад Рентген (1895 г.)
    'science:34': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.4)', 'rgba(57,255,20,0.16)');
      // Катодная трубка слева испускает X-лучи, просвечивающие кости кисти на флуоресцентном экране
      ring(ctx, cx - 74, cy, 22, PAL.violet, 2.4);
      orb(ctx, cx - 74, cy, 7 + e * 3, PAL.cyan, true, 2);

      for (let r = -2; r <= 2; r++) {
        beam(ctx, cx - 50, cy + r * 6, cx + 82, cy + r * 16, 'rgba(0,245,255,0.45)', 1.6, [5, 4]);
      }

      // Рентгеновский снимок кисти справа
      ctx.save();
      ctx.strokeStyle = PAL.lime;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(cx + 38, cy - 42, 48, 84);
      for (let f = -1; f <= 1; f++) {
        beam(ctx, cx + 62 + f * 10, cy + 26, cx + 62 + f * 12, cy - 22, PAL.white, 2.4);
      }
      ctx.restore();
    },

    // 23. Явление радиоактивности — Анри Беккерель (1896 г.)
    'science:35': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.38)', 'rgba(188,19,254,0.18)');
      // Кристалл соли урана самопроизвольно испускает альфа-, бета- и гамма-лучи
      orb(ctx, cx, cy, 15 + e * 4, PAL.lime, true, 2.6);
      const cols = [PAL.lime, PAL.cyan, PAL.magenta];
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + t * 0.35;
        const dist = ((t * 68 + i * 19) % 88) + 18;
        orb(ctx, cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, 3.2, cols[i % 3], true, 1.2);
      }
      ring(ctx, cx, cy, 34 + e * 8, 'rgba(57,255,20,0.4)', 1.5);
    },

    // 24. Дизельный двигатель — Рудольф Дизель (1897 г.)
    'inventions:44': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.42)', 'rgba(255,209,102,0.16)');
      // Вертикальный цилиндр высокого сжатия и вспышка самовоспламенения топлива
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.6;
      ctx.strokeRect(cx - 34, cy - 52, 68, 96);
      ctx.restore();

      const phase = t * 4.5;
      const comp = 0.5 + 0.5 * Math.cos(phase);
      const py = cy + 28 - comp * 62;
      beam(ctx, cx - 31, py, cx + 31, py, PAL.gold, 4.5);
      beam(ctx, cx, py, cx, cy + 56, PAL.gold, 3);

      if (comp > 0.88) {
        orb(ctx, cx, cy - 42, 13 + e * 5, PAL.orange, true, 2.4);
        ring(ctx, cx, cy - 42, 24, PAL.gold, 1.8);
      }
    },

    // 25. Открытие полония и радия — Мария Склодовская-Кюри (1898 г.)
    'science:36': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(0,245,255,0.42)', 'rgba(57,255,20,0.2)');
      // Светящаяся голубым сиянием колба с чистым радием (Ra-88) и волны распада
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 18;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy - 48);
      ctx.lineTo(cx + 10, cy - 48);
      ctx.lineTo(cx + 10, cy - 22);
      ctx.arc(cx, cy + 14, 36, -Math.PI * 0.42, Math.PI * 1.42);
      ctx.lineTo(cx - 10, cy - 22);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      orb(ctx, cx, cy + 18, 16 + e * 6, PAL.cyan, true, 2.6);
      ring(ctx, cx, cy + 18, 52 + e * 12, PAL.lime, 1.6);
    },

    // 26. Условные рефлексы и высшая нервная деятельность — Иван Павлов (1903 г.)
    'science:37': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(0,245,255,0.16)');
      // Звонок (слева) и пища (справа) замыкают новую нейронную дугу условного рефлекса в коре мозга
      const cycle = (t * 0.8) % 1;
      orb(ctx, cx - 68, cy - 26, 12 + (cycle < 0.3 ? e * 4 : 0), PAL.gold, true, 2.2);
      orb(ctx, cx + 68, cy - 26, 12, PAL.lime, true, 2.2);
      orb(ctx, cx, cy + 32, 14 + (cycle > 0.6 ? e * 5 : 0), PAL.cyan, true, 2.4);

      beam(ctx, cx - 56, cy - 20, cx - 12, cy + 24, PAL.gold, 2.2);
      beam(ctx, cx + 56, cy - 20, cx + 12, cy + 24, PAL.lime, 2.2);
      beam(ctx, cx - 54, cy - 26, cx + 54, cy - 26, PAL.magenta, 2, [5, 4]);

      const px = (cx - 68) + cycle * 68;
      const py = (cy - 26) + cycle * 58;
      orb(ctx, px, py, 5, PAL.white, true, 1.8);
    },

    // 27. Первый управляемый полёт самолёта — Братья Райт, «Флайер-1» (1903 г.)
    'transport:12': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.36)', 'rgba(255,209,102,0.16)');
      // Дюны Китти-Хок и биплан «Флайер-1» в устойчивом полёте
      beam(ctx, cx - 125, cy + 44, cx + 125, cy + 44, PAL.gold, 2);
      const lift = Math.sin(t * 2) * 8;
      const pitch = Math.cos(t * 2) * 0.06;
      ctx.save();
      ctx.translate(cx, cy - 8 + lift);
      ctx.rotate(pitch);
      // Верхнее и нижнее крыло биплана
      beam(ctx, -56, -12, 56, -12, PAL.cyan, 2.8);
      beam(ctx, -52, 6, 52, 6, PAL.cyan, 2.8);
      [-34, -12, 12, 34].forEach(sx => beam(ctx, sx, -12, sx, 6, PAL.gold, 1.6));
      // Руль высоты спереди
      beam(ctx, 64, 0, 78, -4, PAL.lime, 2.4);
      orb(ctx, 0, -2, 4.5 + e * 2, PAL.orange, true, 1.8);
      ctx.restore();
    },

    // 28. Основы теоретической космонавтики — Константин Циолковский (1903 г.)
    'transport:13': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(0,245,255,0.38)', 'rgba(188,19,254,0.18)');
      // Многоступенчатая ракета Циолковского уходит по кривой выхода на орбиту Земли
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(cx - 75, cy + 95, 86, -Math.PI * 0.45, 0);
      ctx.stroke();
      ctx.restore();

      const p = (t * 0.45) % 1;
      const rx = (cx - 48) + p * 125;
      const ry = (cy + 34) - Math.pow(p, 0.72) * 86;
      beam(ctx, cx - 48, cy + 34, rx, ry, 'rgba(255,209,102,0.45)', 2, [5, 4]);

      ctx.save();
      ctx.translate(rx, ry);
      ctx.rotate(0.75);
      beam(ctx, 0, -16, 0, 12, PAL.white, 3.6);
      orb(ctx, 0, 16, 6 + e * 3, PAL.orange, true, 2);
      ctx.restore();
    },

    // 29. Бакелит — первый синтетический пластик, Лео Бакеланд (1907 г.)
    'inventions:45': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,183,3,0.36)', 'rgba(188,19,254,0.16)');
      // Трёхмерная полимерная сетка фенолформальдегидных бензольных колец
      const centers = [
        { x: cx, y: cy },
        { x: cx - 46, y: cy - 26 },
        { x: cx + 46, y: cy - 26 },
        { x: cx - 46, y: cy + 28 },
        { x: cx + 46, y: cy + 28 }
      ];
      centers.forEach((c, idx) => {
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(t * 0.35 + idx * 0.3);
        ctx.strokeStyle = idx === 0 ? PAL.gold : PAL.cyan;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let s = 0; s <= 6; s++) {
          const a = (s * Math.PI) / 3;
          const r = 20 + e * 2;
          if (s === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.stroke();
        ctx.restore();
      });
    },

    // 30. Покорение Северного полюса — Роберт Пири (1909 г.)
    'explorers:8': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(0,245,255,0.4)', 'rgba(57,255,20,0.16)');
      // Меридианы сходятся в точке 90° с. ш. под Полярной звездой
      const r = 56;
      ring(ctx, cx, cy, r, PAL.cyan, 2.2);
      for (let m = 0; m < 6; m++) {
        const a = (m * Math.PI) / 6 + t * 0.25;
        beam(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, cx - Math.cos(a) * r, cy - Math.sin(a) * r, 'rgba(0,245,255,0.35)', 1.4);
      }
      orb(ctx, cx, cy, 10 + e * 4, PAL.gold, true, 2.4);
    },

    // 31. Покорение Южного полюса — Руаль Амундсен (1911 г.)
    'explorers:9': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(255,209,102,0.38)', 'rgba(0,245,255,0.16)');
      // Полярное плато 90° ю. ш., палатка «Пульхейм» и флаг на вершине мира
      beam(ctx, cx - 115, cy + 36, cx + 115, cy + 36, PAL.cyan, 2.4);
      // Треугольная палатка экспедиции
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 38, cy + 36);
      ctx.lineTo(cx - 12, cy - 8);
      ctx.lineTo(cx + 14, cy + 36);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Флагшток 90° S
      beam(ctx, cx + 28, cy + 36, cx + 28, cy - 38, PAL.white, 2.6);
      beam(ctx, cx + 28, cy - 38, cx + 56, cy - 30 + Math.sin(t * 5) * 3, PAL.magenta, 3.6);
      orb(ctx, cx + 28, cy - 40, 6 + e * 3, PAL.gold, true, 2);
    },

    // 32. Теория дрейфа материков и Пангея — Альфред Вегенер (1912 г.)
    'science:38': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.34)', 'rgba(0,245,255,0.16)');
      // Суперконтинент Пангея плавно расходится на континенты по обе стороны Атлантики
      const drift = 16 + Math.sin(t * 1.1) * 14;
      ctx.save();
      ctx.strokeStyle = PAL.lime;
      ctx.shadowColor = PAL.lime;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - drift - 48, cy - 34);
      ctx.lineTo(cx - drift, cy - 12);
      ctx.lineTo(cx - drift - 12, cy + 36);
      ctx.lineTo(cx - drift - 52, cy + 16);
      ctx.closePath();
      ctx.stroke();

      ctx.strokeStyle = PAL.gold;
      ctx.shadowColor = PAL.gold;
      ctx.beginPath();
      ctx.moveTo(cx + drift, cy - 32);
      ctx.lineTo(cx + drift + 52, cy - 22);
      ctx.lineTo(cx + drift + 44, cy + 34);
      ctx.lineTo(cx + drift - 10, cy + 14);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      beam(ctx, cx, cy - 42, cx, cy + 42, PAL.cyan, 1.8, [4, 4]);
      orb(ctx, cx, cy, 5 + e * 3, PAL.orange, true, 1.8);
    },

    // 33. Спасение экипажа «Эндьюранс» и Южная Георгия — Эрнест Шеклтон (1914–1916 гг.)
    'explorers:10': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.36)', 'rgba(255,209,102,0.16)');
      // Спасательная шлюпка «Джеймс Кэрд» в штормовых волнах у пиков Южной Георгии
      beam(ctx, cx + 42, cy + 14, cx + 76, cy - 38, PAL.white, 2.2);
      beam(ctx, cx + 76, cy - 38, cx + 112, cy + 14, PAL.white, 2.2);

      const waveY = cy + 18 + Math.sin(t * 3.5) * 8;
      const sx = cx - 44 + Math.sin(t * 1.4) * 24;
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(sx, waveY - 8, 22, 0.12 * Math.PI, 0.88 * Math.PI);
      ctx.stroke();
      ctx.restore();
      orb(ctx, sx, waveY - 12, 5 + e * 2, PAL.orange, true, 1.8);
    },

    // 34. Первая жидкостная ракета — Роберт Годдард (1926 г.)
    'transport:14': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.4)', 'rgba(0,245,255,0.16)');
      // Стартовая вышка в Оберне и ракета с двигателем в верхней части корпуса
      ctx.save();
      ctx.strokeStyle = 'rgba(0,245,255,0.45)';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(cx - 26, cy - 48, 52, 96);
      ctx.restore();

      const lift = ((t * 0.6) % 1);
      const ry = (cy + 26) - lift * 76;
      beam(ctx, cx, ry - 26, cx, ry + 18, PAL.gold, 4);
      beam(ctx, cx - 10, ry + 18, cx + 10, ry + 18, PAL.cyan, 2.4);
      orb(ctx, cx, ry + 24, 7 + e * 4, PAL.orange, true, 2);
    },

    // 35. Первый одиночный трансатлантический перелёт — Чарльз Линдберг (1927 г.)
    'transport:15': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.36)', 'rgba(255,209,102,0.16)');
      // Дуга Нью-Йорк -> Париж над Атлантикой и моноплан «Дух Сент-Луиса»
      ctx.save();
      ctx.strokeStyle = 'rgba(255,209,102,0.45)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(cx, cy + 56, 94, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.restore();

      const p = (t * 0.48) % 1;
      const ang = Math.PI * 1.15 + p * (Math.PI * 0.7);
      const px = cx + Math.cos(ang) * 94;
      const py = (cy + 56) + Math.sin(ang) * 94;
      orb(ctx, px, py, 8 + e * 3, PAL.cyan, true, 2.2);
    },

    // 36. Первый женский одиночный перелёт через Атлантику — Амелия Эрхарт (1932 г.)
    'transport:16': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,0,127,0.36)', 'rgba(0,245,255,0.16)');
      // Красный «Локхид Вега 5B» прорезает ночные штормовые облака к берегам Ирландии
      const bob = Math.sin(t * 2.6) * 8;
      ctx.save();
      ctx.translate(cx, cy + bob);
      beam(ctx, -48, 0, 48, 0, PAL.magenta, 3.2);
      beam(ctx, -14, -18, 10, 18, PAL.gold, 2.6);
      orb(ctx, 48, 0, 6 + e * 3, PAL.white, true, 2);
      ctx.restore();

      for (let wv = 0; wv < 2; wv++) {
        beam(ctx, cx - 105, cy + 34 + wv * 12, cx + 105, cy + 34 + wv * 12, PAL.cyan, 1.8, [10, 6]);
      }
    }
  });
  Object.assign(SCENES, {
    // 37. Перелёт через Северный полюс в Америку — Валерий Чкалов (1937 г.)
    'transport:17': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.38)', 'rgba(255,0,127,0.16)');
      // Полярная шапка, красные крылья АНТ-25 и дуга маршрута Москва — Северный полюс — Ванкувер
      ring(ctx, cx, cy + 42, 68, 'rgba(0,245,255,0.45)', 2);
      const p = (t * 0.46) % 1;
      const ang = Math.PI * 1.18 + p * (Math.PI * 0.64);
      const ax = cx + Math.cos(ang) * 86;
      const ay = (cy + 42) + Math.sin(ang) * 86;
      beam(ctx, cx - 72, cy - 2, cx + 72, cy - 2, 'rgba(255,209,102,0.35)', 1.6, [4, 4]);
      orb(ctx, ax, ay, 8 + e * 3, PAL.magenta, true, 2.2);
    },

    // 38. Первый программируемый компьютер Z3 — Конрад Цузе (1941 г.)
    'inventions:46': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.36)', 'rgba(57,255,20,0.16)');
      // Матрица электромеханических реле двоичной арифметики с плавающей точкой
      for (let r = -2; r <= 2; r++) {
        for (let c = -3; c <= 3; c++) {
          const rx = cx + c * 24;
          const ry = cy + r * 18;
          const on = Math.sin(t * 5 + r * 1.7 + c * 1.1) > 0.2;
          orb(ctx, rx, ry, on ? 4 + e * 1.5 : 2.5, on ? PAL.lime : PAL.cyan, on, 1.4);
        }
      }
    },

    // 39. Изобретение акваланга и исследование океана — Жак-Ив Кусто (1943 г.)
    'explorers:11': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.4)', 'rgba(0,128,255,0.2)');
      // Подводные лучи света и поднимающиеся цепочки пузырьков дыхания акваланга
      beam(ctx, cx - 50, h * 0.14, cx - 10, h * 0.86, 'rgba(0,245,255,0.2)', 18);
      beam(ctx, cx + 30, h * 0.14, cx + 70, h * 0.86, 'rgba(0,245,255,0.16)', 14);
      for (let b = 0; b < 14; b++) {
        const by = h * 0.84 - ((t * 58 + b * 24) % (h * 0.7));
        const bx = cx + Math.sin(t * 2.5 + b) * 38 + (b % 3 - 1) * 26;
        ring(ctx, bx, by, 3.5 + (b % 3) * 2 + e * 1.5, PAL.cyan, 1.8);
      }
    },

    // 40. Преодоление звукового барьера — Чак Йегер, Bell X-1 (1947 г.)
    'transport:18': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(255,107,0,0.4)', 'rgba(0,245,255,0.18)');
      // Конус Маха ударной волны при скорости > 1 Маха и ракетоплан Bell X-1
      const jx = cx + 22;
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(jx - 110, cy - 64);
      ctx.lineTo(jx + 14, cy);
      ctx.lineTo(jx - 110, cy + 64);
      ctx.stroke();
      ctx.restore();

      beam(ctx, jx - 42, cy, jx + 12, cy, PAL.orange, 4.5);
      beam(ctx, jx - 18, cy - 22, jx - 8, cy + 22, PAL.gold, 3);
      orb(ctx, jx - 48, cy, 8 + e * 4, PAL.gold, true, 2);
    },

    // 41. Пересечение Тихого океана на плоту «Кон-Тики» — Тур Хейердал (1947 г.)
    'explorers:12': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(0,245,255,0.16)');
      const bob = Math.sin(t * 2.1) * 6;
      ctx.save();
      ctx.translate(cx, cy + 12 + bob);
      // Бальсовые брёвна плота и прямой парус с ликом бога Солнца
      beam(ctx, -56, 8, 56, 8, PAL.gold, 4);
      beam(ctx, 0, 8, 0, -48, PAL.gold, 2.4);
      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(-24, -44, 48, 38);
      ring(ctx, 0, -25, 11 + e * 3, PAL.gold, 2);
      ctx.restore();
      beam(ctx, 20, cy + 32, w - 20, cy + 32, PAL.cyan, 2.2);
    },

    // 42. Одиночное пересечение Атлантики без запасов — Ален Бомбар (1952 г.)
    'explorers:13': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.36)', 'rgba(57,255,20,0.14)');
      // Надувная лодка «Еретик» на высоких волнах океана и капля живительной влаги
      const wy = cy + 16 + Math.sin(t * 2.6) * 10;
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let x = 20; x <= w - 20; x += 6) {
        const y = wy + Math.sin(x * 0.045 + t * 3.2) * 10;
        if (x === 20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      beam(ctx, cx - 26, wy - 8, cx + 26, wy - 8, PAL.orange, 3.5);
      beam(ctx, cx, wy - 8, cx, wy - 36, PAL.gold, 2);
      orb(ctx, cx + 10, wy - 24, 6 + e * 2, PAL.white, true, 1.8);
    },

    // 43. Первое восхождение на Эверест — Эдмунд Хиллари и Тенцинг Норгей (1953 г.)
    'explorers:14': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy - 12, Math.min(w, h) * 0.64, 'rgba(0,245,255,0.4)', 'rgba(255,209,102,0.18)');
      // Пирамида Джомолунгмы (8848 м) и сияющий маяк на самой вершине мира
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(cx - 115, h * 0.82);
      ctx.lineTo(cx - 32, cy - 6);
      ctx.lineTo(cx, cy - 42);
      ctx.lineTo(cx + 38, cy - 4);
      ctx.lineTo(cx + 115, h * 0.82);
      ctx.stroke();
      ctx.restore();

      ring(ctx, cx, cy - 42, 16 + e * 10, PAL.gold, 2);
      orb(ctx, cx, cy - 42, 8 + e * 3, PAL.gold, true, 2.4);
    },

    // 44. Первая миля быстрее четырёх минут — Роджер Баннистер (1954 г.)
    'explorers:15': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.36)', 'rgba(255,209,102,0.16)');
      // Беговой овал 4 круга = 1 миля и барьер 3:59.4
      ctx.save();
      ctx.strokeStyle = PAL.lime;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(cx - 96, cy - 42, 192, 84, 42);
      ctx.stroke();
      ctx.restore();

      const a = t * 3.8;
      const rx = cx + Math.cos(a) * 86;
      const ry = cy + Math.sin(a) * 38;
      orb(ctx, rx, ry, 8 + e * 3, PAL.gold, true, 2.2);
      beam(ctx, cx, cy - 48, cx, cy - 34, PAL.magenta, 3);
    },

    // 45. «Спутник-1» — начало космической эры, Сергей Королёв (1957 г.)
    'transport:19': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(0,245,255,0.4)', 'rgba(255,209,102,0.18)');
      // Сферический корпус ПС-1 с 4 усами-антеннами и радиосигналом «бип-бип»
      const bob = Math.sin(t * 2) * 6;
      const sx = cx - 18;
      const sy = cy + bob;
      orb(ctx, sx, sy, 22 + e * 4, PAL.gold, true, 2.6);
      beam(ctx, sx - 16, sy - 14, sx - 76, sy - 42, PAL.cyan, 2);
      beam(ctx, sx - 16, sy + 14, sx - 76, sy + 42, PAL.cyan, 2);
      beam(ctx, sx - 20, sy - 5, sx - 84, sy - 16, PAL.cyan, 1.8);
      beam(ctx, sx - 20, sy + 5, sx - 84, sy + 16, PAL.cyan, 1.8);

      const pulse = (t * 1.4) % 1;
      ring(ctx, sx, sy, 26 + pulse * 56, PAL.lime, 2 * (1 - pulse));
    },

    // 46. Первая интегральная схема / микрочип — Джек Килби (1958 г.)
    'inventions:47': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.38)', 'rgba(57,255,20,0.16)');
      // Полупроводниковый кристалл с золотыми контактами и бегущими импульсами логики
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(cx - 34, cy - 34, 68, 68);
      ctx.restore();

      for (let p = -2; p <= 2; p++) {
        const off = p * 12;
        beam(ctx, cx - 54, cy + off, cx - 34, cy + off, PAL.gold, 2);
        beam(ctx, cx + 34, cy + off, cx + 54, cy + off, PAL.gold, 2);
        beam(ctx, cx + off, cy - 54, cx + off, cy - 34, PAL.gold, 2);
        beam(ctx, cx + off, cy + 34, cx + off, cy + 54, PAL.gold, 2);
      }
      orb(ctx, cx, cy, 12 + e * 5, PAL.lime, true, 2.2);
    },

    // 47. Погружение на дно Марианской впадины — Жак Пикар (1960 г.)
    'explorers:16': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,128,255,0.42)', 'rgba(0,245,255,0.18)');
      // Стены Бездны Челленджера (10 916 м) и батискаф «Триест» с прожектором на дне
      beam(ctx, cx - 104, h * 0.16, cx - 56, h * 0.84, PAL.blue, 2.4);
      beam(ctx, cx + 104, h * 0.16, cx + 56, h * 0.84, PAL.blue, 2.4);
      beam(ctx, cx - 56, h * 0.84, cx + 56, h * 0.84, PAL.cyan, 2.6);

      const by = cy + 16 + Math.sin(t * 1.6) * 14;
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(cx - 34, by - 12, 68, 16);
      ctx.restore();
      orb(ctx, cx, by + 12, 9 + e * 3, PAL.white, true, 2);
    },

    // 48. Прыжок из стратосферы с высоты 31 км — Джозеф Киттингер (1960 г.)
    'explorers:17': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.38)', 'rgba(188,19,254,0.18)');
      // Граница чёрного космоса и голубой атмосферы — свободное падение со скоростью 988 км/ч
      beam(ctx, 20, h * 0.24, w - 20, h * 0.24, PAL.violet, 2, [6, 4]);
      const fall = ((t * 0.65) % 1);
      const py = h * 0.24 + fall * (h * 0.6);
      beam(ctx, cx, h * 0.24, cx, py, 'rgba(0,245,255,0.4)', 2);
      orb(ctx, cx, py, 8 + e * 3, PAL.gold, true, 2.2);
      if (fall > 0.72) {
        ctx.save();
        ctx.strokeStyle = PAL.orange;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(cx, py - 18, 22, Math.PI, 0);
        ctx.stroke();
        ctx.restore();
      }
    },

    // 49. Первый человек в космосе — Юрий Гагарин, «Восток-1» (1961 г.)
    'transport:20': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(0,245,255,0.4)', 'rgba(255,209,102,0.18)');
      // Голубая планета Земля и спускаемый аппарат «Восток-1» на первой орбите вокруг планеты
      orb(ctx, cx, cy, 32 + e * 3, PAL.cyan, true, 2.6);
      ring(ctx, cx, cy, 64, 'rgba(255,209,102,0.45)', 1.6);
      const a = t * 1.5;
      const sx = cx + Math.cos(a) * 64;
      const sy = cy + Math.sin(a) * 64;
      orb(ctx, sx, sy, 8 + e * 3, PAL.gold, true, 2.2);
    },

    // 50. Первая женщина в космосе — Валентина Терешкова, «Восток-6» (1963 г.)
    'transport:21': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(255,0,127,0.38)', 'rgba(0,245,255,0.18)');
      // Позывной «Чайка» — парящие крылья орбитального полёта над горизонтом Земли
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(cx, cy + 74, 88, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.restore();

      const flap = Math.sin(t * 3.5) * 14;
      ctx.save();
      ctx.strokeStyle = PAL.magenta;
      ctx.shadowColor = PAL.magenta;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(cx - 54, cy - 12 + flap);
      ctx.quadraticCurveTo(cx - 24, cy - 34, cx, cy - 10);
      ctx.quadraticCurveTo(cx + 24, cy - 34, cx + 54, cy - 12 + flap);
      ctx.stroke();
      ctx.restore();
      orb(ctx, cx, cy - 10, 7 + e * 3, PAL.gold, true, 2);
    },

    // 51. Первый выход в открытый космос — Алексей Леонов, «Восход-2» (1965 г.)
    'transport:22': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(0,245,255,0.38)', 'rgba(188,19,254,0.18)');
      // Корабль «Восход-2» со шлюзовой камерой «Волга» и космонавт на 5-метровом фале
      orb(ctx, cx - 54, cy, 18, PAL.cyan, true, 2.4);
      const ax = cx + 44 + Math.sin(t * 1.8) * 14;
      const ay = cy - 12 + Math.cos(t * 2.2) * 16;

      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 36, cy);
      ctx.quadraticCurveTo(cx, cy + 28, ax, ay);
      ctx.stroke();
      ctx.restore();

      orb(ctx, ax, ay, 9 + e * 3, PAL.white, true, 2.2);
    },

    // 52. Первый человек на Луне — Нил Армстронг, «Аполлон-11» (1969 г.)
    'transport:23': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(255,209,102,0.36)', 'rgba(0,245,255,0.16)');
      // Дуга лунной поверхности, посадочный модуль «Орёл» и след на реголите
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(cx, cy + 84, 96, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.restore();

      // Лунный модуль и посадочные опоры
      beam(ctx, cx - 16, cy - 22, cx + 16, cy - 22, PAL.gold, 3);
      beam(ctx, cx - 12, cy - 22, cx - 26, cy - 4, PAL.gold, 2);
      beam(ctx, cx + 12, cy - 22, cx + 26, cy - 4, PAL.gold, 2);
      orb(ctx, cx, cy - 30, 8 + e * 3, PAL.white, true, 2.2);
    },

    // 53. Первый пакет данных в сети ARPANET — Леонард Клейнрок (1969 г.)
    'inventions:48': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(57,255,20,0.36)', 'rgba(0,245,255,0.18)');
      // Первые 4 узла ARPANET (UCLA, SRI, UCSB, Utah) обмениваются пакетами данных «LO»
      const nodes = [
        { x: cx - 64, y: cy - 34 },
        { x: cx + 64, y: cy - 34 },
        { x: cx - 64, y: cy + 34 },
        { x: cx + 64, y: cy + 34 }
      ];
      const links = [[0,1],[0,2],[1,3],[2,3],[0,3],[1,2]];
      links.forEach(([a, b], idx) => {
        beam(ctx, nodes[a].x, nodes[a].y, nodes[b].x, nodes[b].y, 'rgba(0,245,255,0.38)', 1.6);
        const p = ((t * 1.1 + idx * 0.16) % 1);
        const px = nodes[a].x + (nodes[b].x - nodes[a].x) * p;
        const py = nodes[a].y + (nodes[b].y - nodes[a].y) * p;
        orb(ctx, px, py, 3.5, PAL.lime, true, 1.2);
      });
      nodes.forEach(n => orb(ctx, n.x, n.y, 8 + e * 3, PAL.gold, true, 2));
    },

    // 54. Обнаружение «Титаника» на дне Атлантики — Роберт Баллард (1985 г.)
    'explorers:18': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.38)', 'rgba(0,128,255,0.2)');
      // Глубоководный аппарат «Арго» сканирует лучом прожектора носовую часть лайнера на глубине 3750 м
      beam(ctx, 20, h * 0.82, w - 20, h * 0.82, PAL.blue, 2.2);
      // Силуэт носа лайнера на дне
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 64, h * 0.82);
      ctx.lineTo(cx - 64, cy + 16);
      ctx.lineTo(cx + 42, cy + 16);
      ctx.lineTo(cx + 68, h * 0.82);
      ctx.stroke();
      ctx.restore();

      // Аппарат «Арго» и конус света
      const ax = cx + Math.sin(t * 1.4) * 32;
      const ay = cy - 42;
      ctx.save();
      ctx.fillStyle = `rgba(0, 245, 255, ${(0.16 + e * 0.1).toFixed(2)})`;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(ax - 36, h * 0.82);
      ctx.lineTo(ax + 36, h * 0.82);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      orb(ctx, ax, ay, 7 + e * 2, PAL.cyan, true, 2);
    }
  });

  function getTrackKey(track) {
    return `${track.categoryKey || 'inventions'}:${Number(track.id) || 32}`;
  }

  function mount(canvas, track, audioEl) {
    const ctx = canvas.getContext('2d');
    const key = getTrackKey(track);
    const sceneFn = SCENES[key] || SCENES['inventions:34'];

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
      const cols = [PAL.cyan, PAL.lime, PAL.gold, PAL.magenta, PAL.orange];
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

  window.BoraEra4Visuals = { mount };
})();
