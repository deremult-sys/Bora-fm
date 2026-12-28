/* ==========================================================================
   BORA FM — Неоновые сцены для Эпохи II: Древний мир и Античность (24 сцены)
   Привязка по точному ключу categoryKey:id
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
    // 1. Пряслице: первый маховик в истории (ок. 7000 г. до н. э.)
    'inventions:1': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.34)', 'rgba(0,245,255,0.14)');
      beam(ctx, cx, h * 0.16, cx, h * 0.84, PAL.gold, 2.6);
      const rot = t * (4.5 + e * 2.5);
      ctx.save();
      ctx.translate(cx, cy + 12);
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, 44 + e * 4, 15, 0, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 6; i++) {
        const a = rot + (i * Math.PI) / 3;
        orb(ctx, Math.cos(a) * 36, Math.sin(a) * 12, 3, i % 2 ? PAL.gold : PAL.magenta, false, 1);
      }
      ctx.restore();
      // Скручиваемая нить сверху
      ctx.save();
      ctx.strokeStyle = PAL.magenta;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let y = h * 0.16; y <= cy + 12; y += 4) {
        const x = cx + Math.sin(y * 0.18 - t * 8) * 6;
        if (y === h * 0.16) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    },

    // 2. Первая выплавка меди — Мастера неолита (ок. 5000 г. до н. э.)
    'inventions:2': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy + 10, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.42)', 'rgba(255,209,102,0.16)');
      // Глиняный горн
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.shadowColor = PAL.orange;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - 52, h * 0.82);
      ctx.lineTo(cx - 32, cy - 28);
      ctx.lineTo(cx + 32, cy - 28);
      ctx.lineTo(cx + 52, h * 0.82);
      ctx.stroke();
      ctx.restore();
      // Расплавленная медь и огненные искры
      orb(ctx, cx, cy + 28, 18 + e * 6, PAL.orange, true, 2.5);
      for (let i = 0; i < 12; i++) {
        const sy = cy - 26 - ((t * 54 + i * 19) % 52);
        const sx = cx + Math.sin(t * 4 + i * 1.3) * 24;
        orb(ctx, sx, sy, 2.6, i % 2 ? PAL.gold : PAL.orange, false, 1);
      }
    },

    // 3. Первое колесо в истории — Урук (ок. 3500 г. до н. э.)
    'inventions:3': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(0,245,255,0.14)');
      beam(ctx, cx - 125, cy + 56, cx + 125, cy + 56, PAL.cyan, 2.2);
      const r = 52 + e * 3;
      const rot = t * (1.8 + e * 0.8);
      ring(ctx, cx, cy, r, PAL.gold, 3);
      ring(ctx, cx, cy, 14, PAL.orange, 2.4);
      // Поперечные планки и ступица шумерского колеса
      for (let k = 0; k < 4; k++) {
        const a = rot + (k * Math.PI) / 4;
        beam(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, cx - Math.cos(a) * r, cy - Math.sin(a) * r, PAL.gold, 2);
      }
      orb(ctx, cx, cy, 6, PAL.white, true, 2);
    },

    // 4. Первая бронза — Сплав меди и олова (ок. 3300 г. до н. э.)
    'inventions:4': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,183,3,0.38)', 'rgba(0,245,255,0.16)');
      // Два потока: медь (оранж) + олово (циан) сливаются в бронзовый клинок
      const p = 0.5 + 0.5 * Math.sin(t * 2.2);
      beam(ctx, cx - 72, cy - 42, cx, cy, PAL.orange, 3);
      beam(ctx, cx + 72, cy - 42, cx, cy, PAL.cyan, 3);
      orb(ctx, cx - 72 + p * 72, cy - 42 + p * 42, 6, PAL.orange, true, 2);
      orb(ctx, cx + 72 - p * 72, cy - 42 + p * 42, 6, PAL.cyan, true, 2);

      // Золотой бронзовый клинок вниз
      beam(ctx, cx, cy, cx, cy + 68, PAL.gold, 4.5 + e * 2);
      beam(ctx, cx - 22, cy + 12, cx + 22, cy + 12, PAL.gold, 3);
      ring(ctx, cx, cy, 18 + e * 8, PAL.gold, 2);
    },

    // 5. Шумерская клинопись (ок. 3200 г. до н. э.)
    'inventions:5': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,183,3,0.34)', 'rgba(188,19,254,0.14)');
      // Тростниковый стилус (калам) выдавливает треугольные клинья на глине
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.shadowColor = PAL.gold;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2;
      ctx.strokeRect(cx - 72, cy - 48, 144, 96);
      ctx.restore();

      const wedges = [
        { x: cx - 44, y: cy - 20 }, { x: cx - 10, y: cy - 20 }, { x: cx + 26, y: cy - 20 },
        { x: cx - 44, y: cy + 14 }, { x: cx - 10, y: cy + 14 }, { x: cx + 26, y: cy + 14 }
      ];
      const activeIdx = Math.floor(t * 2.2) % wedges.length;
      wedges.forEach((wg, idx) => {
        const active = idx === activeIdx;
        const col = active ? PAL.cyan : PAL.gold;
        beam(ctx, wg.x, wg.y, wg.x + 22, wg.y, col, active ? 3.2 : 2);
        beam(ctx, wg.x + 6, wg.y - 7, wg.x + 6, wg.y + 9, col, active ? 3.2 : 2);
        if (active) ring(ctx, wg.x + 10, wg.y, 14 + e * 6, PAL.cyan, 1.5);
      });
    },

    // 6. Баттл-спор: Шумер против Египта (ок. 3000 г. до н. э.)
    'inventions:6': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(255,209,102,0.34)', 'rgba(0,245,255,0.18)');
      // Слева: ступенчатый зиккурат Шумера (золото)
      const lx = cx - 68;
      beam(ctx, lx - 36, cy + 36, lx + 36, cy + 36, PAL.gold, 2.4);
      beam(ctx, lx - 26, cy + 16, lx + 26, cy + 16, PAL.gold, 2.4);
      beam(ctx, lx - 16, cy - 4, lx + 16, cy - 4, PAL.gold, 2.4);
      // Справа: пирамида Египта (циан)
      const rx = cx + 68;
      beam(ctx, rx - 38, cy + 36, rx, cy - 24, PAL.cyan, 2.4);
      beam(ctx, rx + 38, cy + 36, rx, cy - 24, PAL.cyan, 2.4);
      beam(ctx, rx - 38, cy + 36, rx + 38, cy + 36, PAL.cyan, 2.4);

      // Столкновение звуковых волн баттла в центре
      const clash = Math.sin(t * 6) * 14;
      beam(ctx, lx + 24, cy + 6, cx + clash, cy - 8, PAL.orange, 2.4);
      beam(ctx, rx - 24, cy + 6, cx + clash, cy - 8, PAL.magenta, 2.4);
      orb(ctx, cx + clash, cy - 8, 8 + e * 5, PAL.white, true, 2);
    },

    // 7. Свиток над Саккарой — Имхотеп (ок. 2650 г. до н. э.)
    'science:1': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(0,245,255,0.14)');
      // 6 ступеней пирамиды Джосера в Саккаре
      const baseY = h * 0.8;
      for (let step = 0; step < 6; step++) {
        const sw = 112 - step * 16;
        const sh = 15;
        const sy = baseY - (step + 1) * sh;
        ctx.save();
        ctx.strokeStyle = step % 2 === 0 ? PAL.gold : PAL.cyan;
        ctx.shadowColor = PAL.gold;
        ctx.shadowBlur = 12;
        ctx.lineWidth = 2;
        ctx.strokeRect(cx - sw, sy, sw * 2, sh);
        ctx.restore();
      }
      orb(ctx, cx, baseY - 6 * 15 - 16, 8 + e * 4, PAL.gold, true, 2.2);
    },

    // 8. Первое стекло — Мастера Месопотамии и Египта (ок. 2500 г. до н. э.)
    'inventions:7': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.36)', 'rgba(188,19,254,0.16)');
      // Стеклянный сосуд с преломлением радужных лучей
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 14, cy - 52);
      ctx.lineTo(cx + 14, cy - 52);
      ctx.lineTo(cx + 10, cy - 28);
      ctx.bezierCurveTo(cx + 46, cy - 10, cx + 44, cy + 44, cx, cy + 52);
      ctx.bezierCurveTo(cx - 44, cy + 44, cx - 46, cy - 10, cx - 10, cy - 28);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      const cols = [PAL.cyan, PAL.magenta, PAL.gold, PAL.lime];
      cols.forEach((col, i) => {
        const ang = -0.3 + i * 0.2 + Math.sin(t * 2) * 0.08;
        beam(ctx, cx, cy + 6, cx + Math.cos(ang) * 95, cy + 6 + Math.sin(ang) * 95, col, 1.8);
      });
    },

    // 9. Законы Хаммурапи (ок. 1750 г. до н. э.)
    'science:2': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(0,128,255,0.16)');
      // Базальтовая стела с закруглённой вершиной и лучами солнца Шамаша
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.shadowColor = PAL.gold;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(cx - 34, h * 0.84);
      ctx.lineTo(cx - 30, cy - 24);
      ctx.arc(cx, cy - 24, 30, Math.PI, 0);
      ctx.lineTo(cx + 34, h * 0.84);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      for (let row = 0; row < 5; row++) {
        const y = cy - 4 + row * 14;
        beam(ctx, cx - 20, y, cx + 20, y, row % 2 ? PAL.cyan : PAL.gold, 1.6, [6, 4]);
      }
      orb(ctx, cx, cy - 26, 9 + e * 4, PAL.gold, true, 2.2);
    },

    // 10. Морские корабли — Финикийские кораблестроители (II тыс. до н. э.)
    'transport:1': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(255,0,127,0.14)');
      const bob = Math.sin(t * 2.2) * 6;
      const tilt = Math.cos(t * 2.2) * 0.06;

      ctx.save();
      ctx.translate(cx, cy + 8 + bob);
      ctx.rotate(tilt);
      // Килевой корпус финикийской галеры
      ctx.strokeStyle = PAL.gold;
      ctx.shadowColor = PAL.gold;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-64, 0);
      ctx.quadraticCurveTo(0, 28, 64, 0);
      ctx.lineTo(48, 16);
      ctx.lineTo(-48, 16);
      ctx.closePath();
      ctx.stroke();

      // Мачта и пурпурный парус
      beam(ctx, 0, 8, 0, -56, PAL.white, 2.4);
      ctx.strokeStyle = PAL.magenta;
      ctx.shadowColor = PAL.magenta;
      ctx.beginPath();
      ctx.moveTo(0, -50);
      ctx.quadraticCurveTo(36 + e * 8, -26, 0, -4);
      ctx.stroke();
      ctx.restore();

      // Морские волны
      for (let k = 0; k < 2; k++) {
        ctx.save();
        ctx.strokeStyle = PAL.cyan;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 20; x <= w - 20; x += 8) {
          const y = cy + 34 + k * 12 + Math.sin(x * 0.04 + t * 3 + k) * 5;
          if (x === 20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      }
    },

    // 11. Первая выплавка железа — Хеттские металлурги (ок. 1400 г. до н. э.)
    'inventions:8': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.4)', 'rgba(0,245,255,0.16)');
      // Наковальня и удар молота с каскадом белых и оранжевых искр
      beam(ctx, cx - 44, cy + 28, cx + 44, cy + 28, PAL.cyan, 4);
      beam(ctx, cx - 24, cy + 28, cx - 18, cy + 52, PAL.cyan, 3);
      beam(ctx, cx + 24, cy + 28, cx + 18, cy + 52, PAL.cyan, 3);

      const hit = Math.abs(Math.sin(t * 3.8));
      const my = cy - 28 + hit * 48;
      beam(ctx, cx - 42, my - 12, cx, my, PAL.gold, 3);
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 3;
      ctx.strokeRect(cx - 12, my - 10, 24, 16);
      ctx.restore();

      if (hit > 0.85) {
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI + (i / 9) * Math.PI;
          const dist = 16 + (hit - 0.85) * 260 + e * 14;
          orb(ctx, cx + Math.cos(a) * dist, cy + 24 + Math.sin(a) * dist, 2.8, i % 2 ? PAL.orange : PAL.white, true, 1);
        }
      }
    },

    // 12. Первые монеты — Древняя Лидия, царь Алиатт (VII в. до н. э.)
    'inventions:9': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.4)', 'rgba(255,107,0,0.14)');
      const spin = Math.cos(t * 2.4);
      const rx = Math.max(8, Math.abs(spin) * 48);
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.shadowColor = PAL.gold;
      ctx.shadowBlur = 18;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, 48 + e * 3, 0, 0, Math.PI * 2);
      ctx.stroke();
      // Клеймо льва и быка из электрума внутри
      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx * 0.55, 26, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      ring(ctx, cx, cy, 62 + e * 10, 'rgba(255,209,102,0.35)', 1.5);
    },

    // 13. Философия: Милетская школа (VI в. до н. э.)
    'science:3': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(0,245,255,0.34)', 'rgba(255,107,0,0.16)');
      // Три первоначала (Архэ): Вода Фалеса, Апейрон Анаксимандра, Воздух Анаксимена
      const R = 48 + e * 6;
      const pts = [0, 1, 2].map(i => {
        const a = t * 1.1 + (i * Math.PI * 2) / 3 - Math.PI * 0.5;
        return { x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R };
      });
      beam(ctx, pts[0].x, pts[0].y, pts[1].x, pts[1].y, PAL.white, 1.8);
      beam(ctx, pts[1].x, pts[1].y, pts[2].x, pts[2].y, PAL.white, 1.8);
      beam(ctx, pts[2].x, pts[2].y, pts[0].x, pts[0].y, PAL.white, 1.8);

      orb(ctx, pts[0].x, pts[0].y, 12, PAL.cyan, true, 2.2);
      orb(ctx, pts[1].x, pts[1].y, 12, PAL.violet, true, 2.2);
      orb(ctx, pts[2].x, pts[2].y, 12, PAL.gold, true, 2.2);
    },

    // 14. Первый геометр — Фалес Милетский (ок. 585 г. до н. э.)
    'science:4': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(255,209,102,0.14)');
      // Теорема Фалеса: любой вписанный треугольник на диаметре — прямоугольный!
      const R = 58;
      ring(ctx, cx, cy, R, PAL.cyan, 2.2);
      beam(ctx, cx - R, cy, cx + R, cy, PAL.gold, 2.4);

      const ang = -Math.PI * 0.5 + Math.sin(t * 1.3) * 1.15;
      const vx = cx + Math.cos(ang) * R;
      const vy = cy + Math.sin(ang) * R;

      beam(ctx, cx - R, cy, vx, vy, PAL.lime, 2.4);
      beam(ctx, cx + R, cy, vx, vy, PAL.lime, 2.4);
      orb(ctx, vx, vy, 7 + e * 3, PAL.gold, true, 2);
    },

    // 15. Гармония струн — Пифагор Самосский (VI в. до н. э.)
    'science:5': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(188,19,254,0.16)');
      // Монохорд Пифагора: стоячие волны 1:1, 1:2 (октава) и 2:3 (квинта)
      const left = cx - 110;
      const right = cx + 110;
      beam(ctx, left, cy - 55, left, cy + 55, PAL.gold, 3);
      beam(ctx, right, cy - 55, right, cy + 55, PAL.gold, 3);

      const harmonics = [
        { y: cy - 34, n: 1, col: PAL.gold },
        { y: cy,      n: 2, col: PAL.cyan },
        { y: cy + 34, n: 3, col: PAL.magenta }
      ];
      harmonics.forEach((hrm, idx) => {
        ctx.save();
        ctx.strokeStyle = hrm.col;
        ctx.shadowColor = hrm.col;
        ctx.shadowBlur = 12;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let x = left; x <= right; x += 4) {
          const p = (x - left) / (right - left);
          const amp = Math.sin(p * Math.PI * hrm.n) * Math.sin(t * (10 + idx * 3)) * (10 + e * 6);
          if (x === left) ctx.moveTo(x, hrm.y + amp);
          else ctx.lineTo(x, hrm.y + amp);
        }
        ctx.stroke();
        ctx.restore();
      });
    },

    // 16. Апории Зенона — Ахиллес и черепаха (V в. до н. э.)
    'science:6': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(188,19,254,0.34)', 'rgba(0,245,255,0.16)');
      const left = cx - 110;
      const right = cx + 100;
      beam(ctx, left, cy + 20, right, cy + 20, 'rgba(0,245,255,0.45)', 2);
      // Деления отрезка пополам до бесконечности
      for (let k = 1; k <= 6; k++) {
        const mx = right - (right - left) / Math.pow(2, k);
        beam(ctx, mx, cy + 12, mx, cy + 28, PAL.violet, 1.6);
      }
      const p = (t * 0.45) % 1;
      const tx = cx + 20 + p * 65;
      const ax = left + (tx - left) * (1 - Math.pow(1 - p, 2.4));
      orb(ctx, tx, cy + 6, 8, PAL.lime, true, 2);
      orb(ctx, ax, cy + 6, 6.5 + e * 2, PAL.gold, true, 2);
    },

    // 17. Девять свитков «Истории» — Геродот (ок. 430 г. до н. э.)
    'science:7': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.34)', 'rgba(0,245,255,0.14)');
      // 9 папирусных свитков 9 муз
      for (let i = 0; i < 9; i++) {
        const sx = cx - 96 + i * 24;
        const wave = Math.sin(t * 2.5 + i * 0.6) * 8;
        const active = i === Math.floor(t * 2) % 9;
        ctx.save();
        ctx.strokeStyle = active ? PAL.cyan : PAL.gold;
        ctx.shadowColor = active ? PAL.cyan : PAL.gold;
        ctx.shadowBlur = active ? 16 : 8;
        ctx.lineWidth = active ? 2.6 : 1.8;
        ctx.strokeRect(sx - 7, cy - 36 + wave, 14, 72);
        ctx.restore();
      }
    },

    // 18. Остров Кос — Гиппократ (ок. 410 г. до н. э.)
    'science:8': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.32)', 'rgba(0,245,255,0.16)');
      // Посох Асклепия со змеёй здоровья
      beam(ctx, cx, cy - 60, cx, cy + 60, PAL.gold, 3);
      ctx.save();
      ctx.strokeStyle = PAL.lime;
      ctx.shadowColor = PAL.lime;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let y = cy + 48; y >= cy - 46; y -= 3) {
        const x = cx + Math.sin(y * 0.1 + t * 4) * (18 + e * 4);
        if (y === cy + 48) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
      orb(ctx, cx, cy - 52, 6 + e * 3, PAL.cyan, true, 2);
    },

    // 19. Закон природы: «Физика» — Аристотель (IV в. до н. э.)
    'science:9': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(188,19,254,0.34)', 'rgba(255,209,102,0.16)');
      // 4 стихии Аристотеля (Земля, Вода, Воздух, Огонь) + Эфир в центре
      const dirs = [
        { dx: 0, dy: 52, col: PAL.lime },
        { dx: -68, dy: 0, col: PAL.cyan },
        { dx: 68, dy: 0, col: PAL.white },
        { dx: 0, dy: -52, col: PAL.orange }
      ];
      dirs.forEach(d => {
        beam(ctx, cx, cy, cx + d.dx, cy + d.dy, d.col, 1.8, [4, 4]);
        orb(ctx, cx + d.dx, cy + d.dy, 10, d.col, true, 2);
      });
      ring(ctx, cx, cy, 34 + e * 6, PAL.violet, 2);
      orb(ctx, cx, cy, 11 + e * 4, PAL.gold, true, 2.4);
    },

    // 20. Очаг мира — Аристарх Самосский, первый гелиоцентризм (III в. до н. э.)
    'science:10': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(255,209,102,0.42)', 'rgba(0,245,255,0.16)');
      orb(ctx, cx, cy, 18 + e * 5, PAL.gold, true, 2.8);
      ring(ctx, cx, cy, 62, 'rgba(0,245,255,0.4)', 1.6);
      const ea = t * 1.4;
      const ex = cx + Math.cos(ea) * 62;
      const ey = cy + Math.sin(ea) * 62;
      orb(ctx, ex, ey, 9, PAL.cyan, true, 2);
      const ma = t * 5.2;
      orb(ctx, ex + Math.cos(ma) * 18, ey + Math.sin(ma) * 18, 3.5, PAL.white, true, 1.4);
    },

    // 21. Закон гидростатики — Архимед (III в. до н. э.)
    'science:11': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.36)', 'rgba(255,209,102,0.16)');
      // Сосуд с водой, золотая корона и выталкивающая сила вверх
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(cx - 56, cy - 36, 112, 86);
      ctx.restore();

      const bob = Math.sin(t * 2.6) * 8;
      const waterLevel = cy - 6 - bob * 0.4;
      beam(ctx, cx - 54, waterLevel, cx + 54, waterLevel, PAL.cyan, 2.2);

      // Золотая корона внутри и стрелка силы Архимеда вверх
      orb(ctx, cx, cy + 16 + bob, 14, PAL.gold, true, 2.4);
      beam(ctx, cx, cy - 2 + bob, cx, cy - 34 + bob - e * 8, PAL.lime, 2.6);
    },

    // 22. Окружность Земли — Эратосфен (ок. 240 г. до н. э.)
    'science:12': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(57,255,20,0.16)');
      const R = 54;
      ring(ctx, cx, cy, R, PAL.cyan, 2.4);
      // Параллельные лучи Солнца в Сиену (0°) и Александрию (7,2°)
      beam(ctx, cx - 115, cy - 18, cx + 45, cy - 18, PAL.gold, 2);
      beam(ctx, cx - 115, cy + 18, cx + 45, cy + 18, PAL.gold, 2);
      // Угловой сектор дуги меридиана
      const a1 = -0.34;
      const a2 = 0.34;
      beam(ctx, cx, cy, cx + Math.cos(a1) * (R + 18), cy + Math.sin(a1) * (R + 18), PAL.lime, 2.2);
      beam(ctx, cx, cy, cx + Math.cos(a2) * (R + 18), cy + Math.sin(a2) * (R + 18), PAL.lime, 2.2);
      orb(ctx, cx, cy, 6 + e * 3, PAL.gold, true, 2);
    },

    // 23. Тигельная сталь вутц — Металлурги Южной Индии (III в. до н. э.)
    'inventions:10': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(188,19,254,0.18)');
      // Изогнутый булатный клинок со струящимся муаровым узором
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - 75, cy + 32);
      ctx.quadraticCurveTo(cx + 10, cy + 28, cx + 78, cy - 42);
      ctx.quadraticCurveTo(cx + 22, cy + 6, cx - 75, cy + 22);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
      // Узорчатые волны вутца
      for (let i = 0; i < 6; i++) {
        const p = ((t * 0.8 + i * 0.16) % 1);
        const wx = (cx - 60) + p * 125;
        const wy = (cy + 24) - p * p * 54;
        orb(ctx, wx, wy, 2.8 + e, i % 2 ? PAL.violet : PAL.white, true, 1.2);
      }
    },

    // 24. Закон урожая — Магон из Карфагена (II в. до н. э.)
    'science:13': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(57,255,20,0.16)');
      const gy = h * 0.82;
      beam(ctx, cx - 120, gy, cx + 120, gy, PAL.lime, 2.2);
      [-50, 0, 50].forEach((dx, idx) => {
        const sway = Math.sin(t * 2 + idx) * 8;
        beam(ctx, cx + dx, gy, cx + dx + sway, cy - 36, PAL.gold, 2.4);
        for (let g = 0; g < 5; g++) {
          const ky = cy - 32 + g * 11;
          const kx = cx + dx + sway * (1 - g * 0.15);
          orb(ctx, kx - 7, ky, 3.2 + e, PAL.gold, false, 1.4);
          orb(ctx, kx + 7, ky, 3.2 + e, PAL.gold, false, 1.4);
        }
      });
    }
  };

  function getTrackKey(track) {
    return `${track.categoryKey || 'science'}:${Number(track.id) || 1}`;
  }

  function mount(canvas, track, audioEl) {
    const ctx = canvas.getContext('2d');
    const key = getTrackKey(track);
    const sceneFn = SCENES[key] || SCENES['science:1'];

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

  window.BoraEra2Visuals = { mount };
})();
