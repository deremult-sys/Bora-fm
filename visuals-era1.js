/* ==========================================================================
   BORA FM — Неоновые сцены для Эпохи I: Вселенная и Жизнь (21 сцена)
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
    // 1. Большой взрыв: Рождение Вселенной (13,8 млрд лет назад)
    1: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.65, 'rgba(255,209,102,0.42)', 'rgba(188,19,254,0.18)');
      const pulse = (t * 0.65) % 1;
      for (let k = 0; k < 3; k++) {
        const p = (pulse + k * 0.33) % 1;
        ring(ctx, cx, cy, 10 + p * 110, k === 0 ? PAL.gold : (k === 1 ? PAL.cyan : PAL.magenta), 2.2 * (1 - p));
      }
      const cols = [PAL.gold, PAL.cyan, PAL.magenta, PAL.white, PAL.orange];
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2 + Math.sin(t * 0.5) * 0.2;
        const dist = ((t * 55 + i * 17) % 115) + 8;
        const x1 = cx + Math.cos(a) * (dist * 0.5);
        const y1 = cy + Math.sin(a) * (dist * 0.5);
        const x2 = cx + Math.cos(a) * dist;
        const y2 = cy + Math.sin(a) * dist;
        beam(ctx, x1, y1, x2, y2, cols[i % cols.length], 1.8);
      }
      orb(ctx, cx, cy, 12 + e * 6, PAL.white, true, 2.5);
    },

    // 2. Рождение Солнечной системы и Земли (4,57 млрд лет назад)
    2: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.38)', 'rgba(0,128,255,0.15)');
      orb(ctx, cx, cy, 16 + e * 5, PAL.gold, true, 2.6);
      const planets = [
        { rx: 38, ry: 15, spd: 2.2, r: 3.5, col: PAL.orange },
        { rx: 62, ry: 25, spd: 1.5, r: 5.5, col: PAL.cyan },
        { rx: 88, ry: 35, spd: 1.0, r: 4.5, col: PAL.magenta },
        { rx: 112, ry: 45, spd: 0.7, r: 6.5, col: PAL.violet }
      ];
      planets.forEach((pl, idx) => {
        ctx.save();
        ctx.strokeStyle = 'rgba(0,245,255,0.22)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, pl.rx, pl.ry, -0.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        const a = t * pl.spd + idx * 1.6;
        const px = cx + Math.cos(a) * pl.rx;
        const py = cy + Math.sin(a) * pl.ry;
        orb(ctx, px, py, pl.r, pl.col, true, 1.8);
      });
    },

    // 3. Рождение Луны — Гигантское столкновение с Тейей (4,5 млрд лет назад)
    3: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.36)', 'rgba(0,245,255,0.14)');
      orb(ctx, cx - 16, cy, 24 + e * 4, PAL.orange, true, 2.5);
      // Кольцо обломков и молодая Луна на орбите
      for (let i = 0; i < 20; i++) {
        const a = t * 1.4 + (i / 20) * Math.PI * 2;
        const rx = 56 + (i % 3) * 8;
        const ry = 22 + (i % 3) * 3;
        orb(ctx, cx - 16 + Math.cos(a) * rx, cy + Math.sin(a) * ry, 2.2, i % 2 ? PAL.gold : PAL.white, false, 1);
      }
      const ma = t * 1.1;
      const mx = cx - 16 + Math.cos(ma) * 78;
      const my = cy + Math.sin(ma) * 32;
      orb(ctx, mx, my, 9.5 + e * 2, PAL.cyan, true, 2.2);
    },

    // 4. Первый океан Земли (4,4 млрд лет назад)
    4: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(0,128,255,0.18)');
      // Конденсация капель из атмосферы в первый океан
      for (let i = 0; i < 16; i++) {
        const dx = cx - 105 + i * 14;
        const dy = ((t * 75 + i * 29) % (h * 0.56)) + 16;
        beam(ctx, dx, dy, dx, dy + 9, PAL.cyan, 1.8);
      }
      for (let k = 0; k < 4; k++) {
        ctx.save();
        ctx.strokeStyle = k % 2 === 0 ? PAL.cyan : PAL.blue;
        ctx.shadowColor = PAL.cyan;
        ctx.shadowBlur = 12;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let x = 18; x <= w - 18; x += 6) {
          const y = h * 0.58 + k * 14 + Math.sin(x * 0.04 + t * (2.4 + k * 0.4) + k) * (6 + e * 4);
          if (x === 18) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      }
    },

    // 5. Первые континенты и земная кора (4,0 млрд лет назад)
    5: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.38)', 'rgba(57,255,20,0.12)');
      // Остывающие тектонические плиты с магматическими разломами
      const gap = 8 + Math.sin(t * 1.4) * 5 + e * 4;
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 12;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx - 105, cy + 24);
      ctx.lineTo(cx - 75, cy - 26);
      ctx.lineTo(cx - gap, cy - 18);
      ctx.lineTo(cx - gap - 6, cy + 32);
      ctx.closePath();
      ctx.stroke();

      ctx.strokeStyle = PAL.lime;
      ctx.shadowColor = PAL.lime;
      ctx.beginPath();
      ctx.moveTo(cx + gap, cy - 20);
      ctx.lineTo(cx + 82, cy - 28);
      ctx.lineTo(cx + 108, cy + 26);
      ctx.lineTo(cx + gap + 6, cy + 32);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Пульс магмы в разломе
      beam(ctx, cx, cy - 28, cx, cy + 38, PAL.orange, 3 + e * 2);
      orb(ctx, cx, cy + 4, 7 + e * 4, PAL.gold, true, 2);
    },

    // 6. 355 генов: Последний универсальный общий предок LUCA (3,9 млрд лет назад)
    6: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.32)', 'rgba(0,245,255,0.16)');
      ring(ctx, cx, cy, 64 + e * 5, PAL.cyan, 2.4);
      ring(ctx, cx, cy, 56, 'rgba(57,255,20,0.45)', 1.4);
      // Вращающаяся кольцевая молекула РНК/ДНК из 355 генов
      for (let i = 0; i < 16; i++) {
        const a = t * 1.3 + (i / 16) * Math.PI * 2;
        const r = 32 + Math.sin(t * 3 + i * 0.8) * 8;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        orb(ctx, x, y, 3.6, i % 2 === 0 ? PAL.lime : PAL.gold, true, 1.4);
      }
      orb(ctx, cx, cy, 11 + e * 4, PAL.lime, true, 2.2);
    },

    // 7. Кислородная революция — Цианобактерии (2,4 млрд лет назад)
    7: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.34)', 'rgba(0,245,255,0.18)');
      // Строматолит у дна и поднимающиеся пузырьки O2
      for (let k = -2; k <= 2; k++) {
        ctx.save();
        ctx.strokeStyle = PAL.lime;
        ctx.shadowColor = PAL.lime;
        ctx.shadowBlur = 12;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(cx + k * 34, h * 0.82, 22, Math.PI, 0);
        ctx.stroke();
        ctx.restore();
      }
      for (let i = 0; i < 18; i++) {
        const bx = cx - 80 + ((i * 23) % 160) + Math.sin(t * 2 + i) * 8;
        const by = h * 0.76 - ((t * 52 + i * 24) % (h * 0.62));
        ring(ctx, bx, by, 4.5 + (i % 3) * 2 + e * 1.5, i % 2 ? PAL.cyan : PAL.white, 1.8);
      }
    },

    // 8. Эукариоты и эндосимбиоз (2,0 млрд лет назад)
    8: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(188,19,254,0.34)', 'rgba(0,245,255,0.16)');
      // Мембрана эукариотической клетки
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 86 + e * 5, 58 + e * 4, Math.sin(t * 0.4) * 0.12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Ядро в центре
      orb(ctx, cx, cy, 18 + e * 4, PAL.violet, true, 2.4);
      // Симбионты-митохондрии вращаются внутри клетки
      for (let m = 0; m < 4; m++) {
        const a = t * 1.4 + (m * Math.PI) / 2;
        const mx = cx + Math.cos(a) * 52;
        const my = cy + Math.sin(a) * 32;
        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(a + Math.PI * 0.5);
        ctx.strokeStyle = PAL.lime;
        ctx.shadowColor = PAL.lime;
        ctx.shadowBlur = 10;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 11, 5.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    },

    // 9. Кембрийский взрыв (541 млн лет назад)
    9: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(0,245,255,0.34)', 'rgba(255,0,127,0.18)');
      // Неоновый трилобит / многообразие форм жизни
      const segs = 7;
      for (let s = 0; s < segs; s++) {
        const sy = cy - 42 + s * 14;
        const sw = (34 - Math.abs(s - 3) * 6) + e * 4;
        const sway = Math.sin(t * 3.2 - s * 0.5) * 6;
        beam(ctx, cx - sw + sway, sy, cx + sw + sway, sy, s % 2 ? PAL.cyan : PAL.magenta, 2.6);
        beam(ctx, cx - sw - 8 + sway, sy + 4, cx - sw + sway, sy, PAL.gold, 1.6);
        beam(ctx, cx + sw + 8 + sway, sy + 4, cx + sw + sway, sy, PAL.gold, 1.6);
      }
      // Усики и вспышки новых видов
      beam(ctx, cx - 12, cy - 44, cx - 26, cy - 64 + Math.sin(t * 4) * 4, PAL.lime, 2);
      beam(ctx, cx + 12, cy - 44, cx + 26, cy - 64 - Math.sin(t * 4) * 4, PAL.lime, 2);
    },

    // 10. Первый выход растений на сушу (450–430 млн лет назад)
    10: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.34)', 'rgba(255,209,102,0.14)');
      const gy = h * 0.8;
      beam(ctx, cx - 120, gy, cx + 120, gy, PAL.gold, 2.2);
      // Дихотомически ветвящаяся куксония со спорангиями
      const sway = Math.sin(t * 1.8) * 8;
      beam(ctx, cx, gy, cx + sway * 0.4, cy + 12, PAL.lime, 3);
      beam(ctx, cx + sway * 0.4, cy + 12, cx - 34 + sway, cy - 28, PAL.lime, 2.4);
      beam(ctx, cx + sway * 0.4, cy + 12, cx + 34 + sway, cy - 28, PAL.lime, 2.4);
      beam(ctx, cx - 34 + sway, cy - 28, cx - 48 + sway, cy - 54, PAL.lime, 2);
      beam(ctx, cx - 34 + sway, cy - 28, cx - 18 + sway, cy - 54, PAL.lime, 2);
      beam(ctx, cx + 34 + sway, cy - 28, cx + 18 + sway, cy - 54, PAL.lime, 2);
      beam(ctx, cx + 34 + sway, cy - 28, cx + 48 + sway, cy - 54, PAL.lime, 2);

      [-48, -18, 18, 48].forEach(dx => {
        orb(ctx, cx + dx + sway, cy - 56, 4.5 + e * 2, PAL.gold, true, 1.8);
      });
    },

    // 11. Первый лес планеты — Девонские древовидные леса (385 млн лет назад)
    11: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.36)', 'rgba(0,245,255,0.14)');
      const gy = h * 0.84;
      beam(ctx, cx - 128, gy, cx + 128, gy, PAL.lime, 2.2);
      [-68, 0, 68].forEach((tx, idx) => {
        const topY = h * (idx === 1 ? 0.22 : 0.3);
        const sway = Math.sin(t * 1.5 + idx) * 6;
        beam(ctx, cx + tx, gy, cx + tx + sway, topY, PAL.gold, idx === 1 ? 3.4 : 2.6);
        for (let b = 0; b < 4; b++) {
          const by = topY + b * 14;
          const span = 16 + b * 6 + e * 4;
          beam(ctx, cx + tx + sway, by, cx + tx - span + sway, by - 8, PAL.lime, 2);
          beam(ctx, cx + tx + sway, by, cx + tx + span + sway, by - 8, PAL.cyan, 2);
        }
      });
    },

    // 12. Первый вдох на суше — Выход позвоночных / Тиктаалик (375 млн лет назад)
    12: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(57,255,20,0.16)');
      // Береговая линия и расширение лёгких при первом вдохе воздуха
      beam(ctx, cx - 125, cy + 28, cx + 10, cy + 28, PAL.cyan, 2.4);
      beam(ctx, cx + 10, cy + 28, cx + 125, cy - 12, PAL.lime, 2.4);

      const breath = 14 + Math.sin(t * 2.4) * 8 + e * 6;
      ring(ctx, cx + 22, cy - 34, breath, PAL.cyan, 2.4);
      ring(ctx, cx + 22, cy - 34, breath * 0.6, PAL.white, 1.8);
      orb(ctx, cx + 22, cy - 34, 6, PAL.lime, true, 2);
    },

    // 13. Первый активный полёт — Древние крылатые насекомые (325 млн лет назад)
    13: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.34)', 'rgba(188,19,254,0.16)');
      const flap = Math.sin(t * 14) * 0.48;
      const hoverY = cy + Math.sin(t * 2.5) * 12;

      // Тело стрекозы меганевры
      beam(ctx, cx, hoverY - 26, cx, hoverY + 34, PAL.gold, 3.2);
      orb(ctx, cx, hoverY - 28, 5.5, PAL.cyan, true, 2);

      // Две пары переливающихся крыльев
      [-1, 1].forEach(dir => {
        ctx.save();
        ctx.translate(cx, hoverY - 12);
        ctx.scale(dir, 1);
        ctx.rotate(flap);
        ctx.strokeStyle = PAL.cyan;
        ctx.shadowColor = PAL.cyan;
        ctx.shadowBlur = 14;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(42, -6, 42, 10, -0.15, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = PAL.magenta;
        ctx.beginPath();
        ctx.ellipse(36, 10, 36, 8.5, 0.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });
    },

    // 14. Первое яйцо с оболочкой — Амниоты (315 млн лет назад)
    14: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.36)', 'rgba(57,255,20,0.14)');
      // Контур амниотического яйца с защитной скорлупой
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.shadowColor = PAL.gold;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const a = (i / 40) * Math.PI * 2;
        const rx = 44 * (1 - 0.18 * Math.sin(a));
        const ry = 58;
        const x = cx + Math.cos(a) * rx;
        const y = cy + Math.sin(a) * ry;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Пульсирующий зародыш жизни внутри оболочки
      ring(ctx, cx, cy + 8, 22 + e * 6, PAL.cyan, 1.8);
      orb(ctx, cx, cy + 8, 10 + e * 4, PAL.lime, true, 2.2);
    },

    // 15. Первые млекопитающие — Теплокровность в ночи мезозоя (205 млн лет назад)
    15: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.38)', 'rgba(188,19,254,0.16)');
      // Теплокровное сердце и нейронные импульсы чувств
      const beat = 1 + Math.pow(0.5 + 0.5 * Math.sin(t * 6.5), 3) * 0.28 + e * 0.18;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(beat, beat);
      ctx.strokeStyle = PAL.orange;
      ctx.shadowColor = PAL.orange;
      ctx.shadowBlur = 18;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(0, 26);
      ctx.bezierCurveTo(-42, -4, -36, -38, 0, -14);
      ctx.bezierCurveTo(36, -38, 42, -4, 0, 26);
      ctx.stroke();
      ctx.restore();

      ring(ctx, cx, cy, 46 + e * 14, PAL.gold, 1.6);
      ring(ctx, cx, cy, 66, 'rgba(0,245,255,0.35)', 1.2);
    },

    // 16. Первый цветок Земли — Покрытосеменные (125 млн лет назад)
    16: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,0,127,0.34)', 'rgba(57,255,20,0.15)');
      const petals = 8;
      const open = 26 + Math.sin(t * 1.6) * 6 + e * 8;
      for (let i = 0; i < petals; i++) {
        const a = t * 0.45 + (i / petals) * Math.PI * 2;
        ctx.save();
        ctx.translate(cx, cy - 8);
        ctx.rotate(a);
        ctx.strokeStyle = i % 2 === 0 ? PAL.magenta : PAL.cyan;
        ctx.shadowColor = i % 2 === 0 ? PAL.magenta : PAL.cyan;
        ctx.shadowBlur = 14;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(open * 0.65, 0, open * 0.55, 9, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      beam(ctx, cx, cy + 12, cx, h * 0.86, PAL.lime, 2.8);
      orb(ctx, cx, cy - 8, 10 + e * 3, PAL.gold, true, 2.4);
    },

    // 17. Вымирание динозавров — Астероид Чикшулуб (66 млн лет назад)
    17: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.65, 'rgba(255,107,0,0.42)', 'rgba(255,0,127,0.18)');
      const gy = h * 0.78;
      beam(ctx, cx - 125, gy, cx + 125, gy, PAL.cyan, 2.2);

      const cycle = (t * 0.65) % 1;
      if (cycle < 0.62) {
        const p = cycle / 0.62;
        const ax = (cx - 105) + p * 105;
        const ay = (h * 0.16) + p * (gy - h * 0.16);
        beam(ctx, ax - 36, ay - 28, ax, ay, PAL.orange, 4);
        orb(ctx, ax, ay, 13, PAL.gold, true, 2.5);
      } else {
        const p = (cycle - 0.62) / 0.38;
        ring(ctx, cx, gy, 12 + p * 115, PAL.orange, 3 * (1 - p));
        ring(ctx, cx, gy, 8 + p * 80, PAL.gold, 2.4 * (1 - p));
      }
    },

    // 18. Первое прямохождение — Австралопитек Люси (3,2 млн лет назад)
    18: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,209,102,0.34)', 'rgba(57,255,20,0.14)');
      // Следы бипедальной походки и вертикальная ось позвоночника
      for (let s = 0; s < 5; s++) {
        const sy = h * 0.84 - s * 28 + ((t * 36) % 28);
        const sx = cx + (s % 2 === 0 ? -18 : 18);
        const alpha = 1 - Math.abs(sy - cy) / (h * 0.45);
        if (alpha > 0.1) {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = s % 2 === 0 ? PAL.gold : PAL.lime;
          ctx.shadowColor = PAL.gold;
          ctx.shadowBlur = 10;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(sx, sy, 7, 13, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }
      beam(ctx, cx, h * 0.22, cx, h * 0.78, PAL.cyan, 2, [5, 5]);
      orb(ctx, cx, h * 0.22, 9 + e * 3, PAL.gold, true, 2.2);
    },

    // 19. Первый очаг в ночи — Приручение огня (1,0 млн лет назад)
    19: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy + 12, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.44)', 'rgba(255,209,102,0.16)');
      const fy = h * 0.78;
      // Камни очага
      [-34, -18, 0, 18, 34].forEach(dx => orb(ctx, cx + dx, fy, 6, PAL.cyan, false, 1.8));
      // Языки неонового пламени
      for (let f = -2; f <= 2; f++) {
        const fh = (48 - Math.abs(f) * 9) + Math.sin(t * 7 + f * 1.5) * 10 + e * 14;
        const sway = Math.sin(t * 5 + f) * 7;
        ctx.save();
        ctx.strokeStyle = f === 0 ? PAL.gold : PAL.orange;
        ctx.shadowColor = PAL.orange;
        ctx.shadowBlur = 16;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(cx + f * 9, fy - 4);
        ctx.quadraticCurveTo(cx + f * 12 + sway, fy - fh * 0.55, cx + sway * 0.7, fy - fh);
        ctx.stroke();
        ctx.restore();
      }
      ring(ctx, cx, fy - 26, 52 + e * 14, 'rgba(255,209,102,0.35)', 1.5);
    },

    // 20. Первый человек разумный — Homo sapiens (300 тыс. лет назад)
    20: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.64, 'rgba(0,245,255,0.36)', 'rgba(188,19,254,0.18)');
      // Нейронное созвездие разума, речи и искусства
      const nodes = [
        { x: cx, y: cy - 46 },
        { x: cx - 44, y: cy - 18 },
        { x: cx + 44, y: cy - 18 },
        { x: cx - 32, y: cy + 32 },
        { x: cx + 32, y: cy + 32 },
        { x: cx, y: cy }
      ];
      const edges = [[0,1],[0,2],[1,3],[2,4],[3,4],[0,5],[1,5],[2,5],[3,5],[4,5]];
      edges.forEach(([a, b], idx) => {
        beam(ctx, nodes[a].x, nodes[a].y, nodes[b].x, nodes[b].y, idx % 2 ? PAL.cyan : PAL.violet, 1.8);
      });
      nodes.forEach((n, idx) => {
        orb(ctx, n.x, n.y, idx === 5 ? 11 + e * 5 : 6.5 + e * 2, idx === 5 ? PAL.gold : PAL.cyan, true, 2);
      });
    },

    // 21. Ледниковый период и Берингия (20 тыс. лет назад)
    21: (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.38)', 'rgba(0,128,255,0.16)');
      // Сухопутный мост Берингия между двумя континентами и снежные кристаллы
      beam(ctx, cx - 125, cy - 10, cx - 48, cy + 14, PAL.cyan, 2.6);
      beam(ctx, cx - 48, cy + 14, cx + 48, cy + 14, PAL.gold, 3.2, [6, 4]);
      beam(ctx, cx + 48, cy + 14, cx + 125, cy - 10, PAL.cyan, 2.6);

      // Движущиеся огни переселения по мосту Берингии
      const p = (t * 0.45) % 1;
      const mx = (cx - 85) + p * 170;
      const my = cy + 6 + Math.sin(p * Math.PI) * 6;
      orb(ctx, mx, my, 7.5 + e * 2.5, PAL.gold, true, 2.2);

      // Падающие ледяные кристаллы
      for (let i = 0; i < 14; i++) {
        const sx = cx - 105 + ((i * 37) % 210);
        const sy = ((t * 32 + i * 23) % (h * 0.72)) + 12;
        orb(ctx, sx, sy, 2.4, PAL.white, false, 1);
      }
    }
  };

  function mount(canvas, track, audioEl) {
    const ctx = canvas.getContext('2d');
    const sceneFn = SCENES[Number(track.id)] || SCENES[1];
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
      const cols = [PAL.cyan, PAL.lime, PAL.gold, PAL.magenta, PAL.violet];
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
      const beat = playing ? (0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(t * 5.4), 2)) : 0.16;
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

  window.BoraEra1Visuals = { mount };
})();
