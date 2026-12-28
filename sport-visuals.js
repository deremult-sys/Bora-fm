/* ==========================================================================
   BORA FM — Яркие неоновые анимации для раздела «Спорт» (21 уникальная сцена)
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

  function beam(ctx, x1, y1, x2, y2, color, width = 2.4, dash = null) {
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
    // 1. 776 г. до н. э. — Бег на стадий (Короиб из Элиды)
    'sport-1': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, h * 0.3, Math.min(w, h) * 0.65, 'rgba(255,209,102,0.36)', 'rgba(57,255,20,0.12)');
      const topY = h * 0.24;
      const botY = h * 0.9;
      const laneCols = [PAL.cyan, PAL.lime, PAL.gold, PAL.magenta, PAL.gold, PAL.lime, PAL.cyan];
      for (let i = -3; i <= 3; i++) {
        beam(ctx, cx + i * 12, topY, cx + i * 52, botY, laneCols[i + 3], 1.6);
      }

      const p = (t * (0.48 + e * 0.16)) % 1;
      const ry = topY + p * (botY - topY);
      const finY = h * 0.72;
      const hit = Math.abs(ry - finY) < 14;

      beam(ctx, cx - 135, finY, cx + 135, finY, hit ? PAL.gold : PAL.lime, hit ? 3.8 : 2.2, [8, 5]);
      // Огненный след спринтера
      for (let s = 1; s <= 6; s++) {
        const sy = ry - s * 10 * (0.4 + p);
        if (sy > topY) orb(ctx, cx, sy, (8 - s) * (0.4 + p * 0.7), s % 2 ? PAL.gold : PAL.orange, false, 1.2);
      }
      orb(ctx, cx, ry, 10 * (0.45 + p * 0.8), PAL.gold, true, 2.4);

      // Сияющий оливковый венок в небе Олимпии
      ctx.save();
      ctx.strokeStyle = PAL.lime;
      ctx.shadowColor = PAL.lime;
      ctx.shadowBlur = 18;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(cx, topY - 8, 17 + e * 5, 0.18 * Math.PI, 0.82 * Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, topY - 8, 17 + e * 5, 1.18 * Math.PI, 1.82 * Math.PI);
      ctx.stroke();
      ctx.restore();
    },

    // 2. 688 г. до н. э. — Пигмахия (Ономаст из Смирны, ремни химантес)
    'sport-2': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.6, 'rgba(255,107,0,0.36)', 'rgba(255,0,127,0.14)');
      const phase = (t * 1.25) % 1;
      const punch = Math.sin(phase * Math.PI);
      const lx = cx - 64 + punch * 46;
      const rx = cx + 64 - punch * 46;

      // Энергетические орбиты ремней химантес
      ring(ctx, lx, cy, 21 + e * 3, PAL.gold, 2.4);
      beam(ctx, lx - 14, cy - 14, lx + 14, cy + 14, PAL.cyan, 1.8);
      beam(ctx, lx - 14, cy + 14, lx + 14, cy - 14, PAL.gold, 1.8);

      ring(ctx, rx, cy, 21 + e * 3, PAL.magenta, 2.4);
      beam(ctx, rx - 14, cy - 14, rx + 14, cy + 14, PAL.orange, 1.8);
      beam(ctx, rx - 14, cy + 14, rx + 14, cy - 14, PAL.white, 1.8);

      if (punch > 0.8) {
        const wave = (punch - 0.8) * 320 + e * 22;
        ring(ctx, cx, cy, wave, PAL.gold, 2.6);
        ring(ctx, cx, cy, wave * 0.65, PAL.cyan, 1.8);
      }
    },

    // 3. 648 г. до н. э. — Панкратион (Лигдамид Сиракузский)
    'sport-3': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(188,19,254,0.38)', 'rgba(255,0,127,0.16)');
      // Двойная плазменная спираль «вся сила и вся мощь»
      for (let i = 0; i < 18; i++) {
        const a = t * 3.2 + i * 0.35;
        const rad = 18 + Math.sin(t * 2 + i * 0.4) * 34 + e * 10;
        const x1 = cx + Math.cos(a) * rad;
        const y1 = cy + Math.sin(a) * rad * 0.62;
        const x2 = cx + Math.cos(a + Math.PI) * rad;
        const y2 = cy + Math.sin(a + Math.PI) * rad * 0.62;
        orb(ctx, x1, y1, 3.2, PAL.magenta, false, 1);
        orb(ctx, x2, y2, 3.2, PAL.cyan, false, 1);
      }
      ring(ctx, cx, cy, 34 + e * 14, PAL.gold, 2.4);
    },

    // 4. II в. до н. э. — Цуцзюй (Император У-ди, 6 золотых полулунных лунок)
    'sport-4': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.6, 'rgba(255,209,102,0.32)', 'rgba(0,245,255,0.14)');
      const cycle = (t * 0.72) % 1;
      const target = Math.floor(t * 0.72) % 6;

      for (let i = 0; i < 6; i++) {
        const lx = cx - 100 + i * 40;
        const ly = h * 0.25;
        const hit = i === target && cycle > 0.76;
        ctx.save();
        ctx.strokeStyle = hit ? PAL.lime : PAL.gold;
        ctx.shadowColor = hit ? PAL.lime : PAL.gold;
        ctx.shadowBlur = hit ? 20 : 10;
        ctx.lineWidth = hit ? 3.5 : 2.2;
        ctx.beginPath();
        ctx.arc(lx, ly, 13, 0.12 * Math.PI, 0.88 * Math.PI);
        ctx.stroke();
        ctx.restore();
      }

      const tx = cx - 100 + target * 40;
      const ty = h * 0.25;
      const bx = cx + (tx - cx) * cycle + Math.sin(cycle * Math.PI) * 24;
      const by = (h * 0.84) + (ty - h * 0.84) * cycle - Math.sin(cycle * Math.PI) * 30;
      orb(ctx, bx, by, 10.5 * (1 - cycle * 0.32), PAL.cyan, true, 2.2);
    },

    // 5. III в. н. э. — Човган (Шапур Первый, конное поло Сасанидов)
    'sport-5': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.6, 'rgba(188,19,254,0.34)', 'rgba(255,209,102,0.14)');
      const gx = cx + 92;
      beam(ctx, gx, cy - 42, gx, cy - 11, PAL.gold, 4.5);
      beam(ctx, gx, cy + 11, gx, cy + 42, PAL.gold, 4.5);

      const cycle = (t * 0.8) % 1;
      const swing = cycle < 0.26 ? Math.sin((cycle / 0.26) * Math.PI) : 0;
      ctx.save();
      ctx.translate(cx - 76, cy + 10);
      ctx.rotate(-0.65 + swing * 1.25);
      beam(ctx, 0, -32, 0, 15, PAL.violet, 3);
      beam(ctx, 0, 15, 14, 20, PAL.magenta, 3);
      ctx.restore();

      const bp = Math.max(0, (cycle - 0.14) / 0.86);
      const bx = (cx - 64) + bp * 195;
      const by = cy - Math.sin(bp * Math.PI) * 22;
      beam(ctx, cx - 64, cy, bx, by, 'rgba(0,245,255,0.38)', 2);
      orb(ctx, bx, by, 8 + e * 2.5, PAL.cyan, true, 2);
    },

    // 6. 1316 — Жё-де-пом (Людовик X Сварливый, зал трипо)
    'sport-6': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.6, 'rgba(0,245,255,0.3)', 'rgba(188,19,254,0.16)');
      const bw = 216;
      const bh = 128;
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(cx - bw * 0.5, cy - bh * 0.5, bw, bh);
      ctx.restore();
      beam(ctx, cx, cy - bh * 0.5, cx, cy + bh * 0.5, PAL.gold, 2, [5, 4]);

      // Светящийся след рикошетов шерстяного мяча этёф
      ctx.save();
      ctx.strokeStyle = 'rgba(255,0,127,0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 18; i++) {
        const bt = t - i * 0.03;
        const sx = cx + Math.sin(bt * 2.9) * (bw * 0.43);
        const sy = cy + Math.sin(bt * 4.1) * (bh * 0.39);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      ctx.restore();

      const bx = cx + Math.sin(t * 2.9) * (bw * 0.43);
      const by = cy + Math.sin(t * 4.1) * (bh * 0.39);
      orb(ctx, bx, by, 7.5 + e * 2, PAL.lime, true, 2);
    },

    // 7. 1457 — Гольф (Яков II Стюарт, дюны линкс)
    'sport-7': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.6, 'rgba(57,255,20,0.3)', 'rgba(0,128,255,0.14)');
      const gy = h * 0.76;
      ctx.save();
      ctx.strokeStyle = PAL.lime;
      ctx.shadowColor = PAL.lime;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 130, gy);
      ctx.bezierCurveTo(cx - 60, gy - 26, cx + 10, gy + 14, cx + 55, gy);
      ctx.lineTo(cx + 130, gy);
      ctx.stroke();
      ctx.restore();

      const hx = cx + 86;
      beam(ctx, hx, gy, hx, gy - 46, PAL.gold, 2.2);
      beam(ctx, hx, gy - 46, hx + 18, gy - 38, PAL.magenta, 3.2);

      const cycle = (t * 0.58) % 1;
      const sx = cx - 98;
      if (cycle < 0.72) {
        const p = cycle / 0.72;
        const bx = sx + (hx - sx) * p;
        const by = gy - Math.sin(p * Math.PI) * 82;
        orb(ctx, bx, by, 6.5, PAL.white, true, 2);
      } else {
        const p = (cycle - 0.72) / 0.28;
        ring(ctx, hx, gy, 6 + p * 28, PAL.lime, 2);
        ring(ctx, hx, gy, 3 + p * 16, PAL.gold, 1.5);
      }
    },

    // 8. 1541 — Кёрлинг (Гэвин Гамильтон, камень из Стерлинга и «дом»)
    'sport-8': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.6, 'rgba(0,245,255,0.36)', 'rgba(255,0,127,0.14)');
      const hx = cx + 64;
      ring(ctx, hx, cy, 42 + e * 3, PAL.cyan, 2.4);
      ring(ctx, hx, cy, 26, PAL.white, 2);
      orb(ctx, hx, cy, 11, PAL.magenta, false, 2.2);

      const cycle = (t * 0.52) % 1;
      const ease = 1 - Math.pow(1 - cycle, 3);
      const sx = (cx - 106) + ease * (hx - (cx - 106));
      const sy = cy + Math.sin(ease * Math.PI) * 18;

      beam(ctx, cx - 106, cy, sx, sy, 'rgba(0,245,255,0.45)', 3);
      orb(ctx, sx, sy, 11.5, PAL.gold, true, 2.6);
    },

    // 9. 1597 — Крикет (Джон Деррик, калитка уикет и бейл)
    'sport-9': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.6, 'rgba(57,255,20,0.28)', 'rgba(255,209,102,0.15)');
      const wx = cx + 70;
      const by = h * 0.78;
      const ty = by - 58;

      [-11, 0, 11].forEach(dx => beam(ctx, wx + dx, by, wx + dx, ty, PAL.gold, 2.5));

      const cycle = (t * 0.75) % 1;
      const hit = cycle > 0.64;
      const fly = hit ? (cycle - 0.64) * 110 : 0;
      beam(ctx, wx - 14, ty - fly * 0.7, wx + 14 + fly * 0.5, ty - fly, PAL.magenta, 3);

      const bx = (cx - 100) + cycle * 205;
      const ballY = by - 26 - Math.abs(Math.sin(cycle * Math.PI * 1.5)) * 28;
      orb(ctx, bx, ballY, 7.5, PAL.magenta, true, 2);
    },

    // 10. 1743 — Бокс (Джек Бротон, скретч и перчатки маффлерс)
    'sport-10': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.6, 'rgba(255,0,127,0.34)', 'rgba(0,245,255,0.15)');
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(cx - 28, cy - 28, 56, 56);
      ctx.restore();

      const jab = Math.sin(t * 4.5);
      const lx = cx - 54 + Math.max(0, jab) * 38;
      const rx = cx + 54 - Math.max(0, -jab) * 38;

      orb(ctx, lx, cy - 9, 16, PAL.magenta, false, 2.6);
      orb(ctx, rx, cy + 9, 16, PAL.gold, false, 2.6);
      if (Math.abs(jab) > 0.85) {
        ring(ctx, cx, cy, 20 + e * 18, PAL.white, 2.2);
      }
    },

    // 11. 1823 — Регби (Уильям Уэбб Эллис, прорыв с мячом)
    'sport-11': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.6, 'rgba(57,255,20,0.32)', 'rgba(255,209,102,0.14)');
      const tryX = cx + 88;
      beam(ctx, tryX, h * 0.18, tryX, h * 0.82, PAL.lime, 3);

      [-34, 0, 34].forEach((dy, i) => {
        const shift = Math.sin(t * 2.4 + i * 1.4) * 12;
        orb(ctx, cx + 10, cy + dy + shift, 8.5, PAL.magenta, false, 2);
      });

      const cycle = (t * 0.58) % 1;
      const rx = (cx - 106) + cycle * 212;
      const ry = cy + Math.sin(cycle * Math.PI * 2.6) * 20;

      ctx.save();
      ctx.translate(rx, ry);
      ctx.shadowColor = PAL.gold;
      ctx.shadowBlur = 16;
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 8.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      beam(ctx, -6, 0, 6, 0, PAL.white, 1.5);
      ctx.restore();
    },

    // 12. 1845 — Бейсбол (Александр Картрайт, ромб даймонд)
    'sport-12': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.6, 'rgba(0,245,255,0.3)', 'rgba(255,209,102,0.15)');
      const r = 56;
      const pts = [
        { x: cx, y: cy + r },
        { x: cx + r, y: cy },
        { x: cx, y: cy - r },
        { x: cx - r, y: cy }
      ];

      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 12;
      ctx.lineWidth = 2;
      ctx.beginPath();
      pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      pts.forEach(p => orb(ctx, p.x, p.y, 6, PAL.gold, true, 1.8));

      const cycle = (t * 0.68) % 1;
      if (cycle < 0.34) {
        const p = cycle / 0.34;
        orb(ctx, cx, cy + p * r, 5.5, PAL.orange, true, 1.8);
      } else {
        const p = (cycle - 0.34) / 0.66;
        orb(ctx, cx + p * 102, (cy + r) - p * 134, 6.5 + p * 3.5, PAL.lime, true, 2.2);
      }
    },

    // 13. 1863 — Футбол (Эбенезер Кобб Морли, кручёный удар: гол и штанга)
    'sport-13': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.6, 'rgba(57,255,20,0.34)', 'rgba(0,245,255,0.14)');
      const gw = 156;
      const gh = 72;
      const gx = cx - gw * 0.5;
      const gy = h * 0.2;

      ctx.save();
      ctx.strokeStyle = 'rgba(0,245,255,0.26)';
      ctx.lineWidth = 1.1;
      for (let x = gx + 15; x < gx + gw; x += 15) {
        ctx.beginPath();
        ctx.moveTo(x, gy);
        ctx.lineTo(x, gy + gh);
        ctx.stroke();
      }
      ctx.restore();

      beam(ctx, gx, gy + gh, gx, gy, PAL.white, 3);
      beam(ctx, gx, gy, gx + gw, gy, PAL.white, 3);
      beam(ctx, gx + gw, gy, gx + gw, gy + gh, PAL.white, 3);

      const shot = Math.floor(t * 0.6);
      const cycle = (t * 0.6) % 1;
      const isGoal = shot % 2 === 0;
      const tx = isGoal ? gx + gw - 24 : gx + 3;
      const ty = gy + 18;

      let bx, by;
      if (cycle < 0.7) {
        const p = cycle / 0.7;
        bx = cx + (tx - cx) * p + Math.sin(p * Math.PI) * 32;
        by = (h * 0.86) + (ty - h * 0.86) * p;
      } else {
        const p = (cycle - 0.7) / 0.3;
        bx = isGoal ? tx : tx - p * 48;
        by = isGoal ? ty + p * 36 : ty + p * 24;
        ring(ctx, tx, ty, 8 + p * 28, isGoal ? PAL.lime : PAL.orange, 2.4);
      }
      orb(ctx, bx, by, 9 * (1 - cycle * 0.24), PAL.lime, true, 2.4);
    },

    // 14. 1875 — Хоккей с шайбой (Джеймс Крейтон, каток Виктория)
    'sport-14': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.6, 'rgba(0,245,255,0.4)', 'rgba(0,128,255,0.16)');
      ctx.save();
      ctx.strokeStyle = PAL.cyan;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(cx - 116, cy - 64, 232, 128, 26);
      ctx.stroke();
      ctx.restore();

      const gx = cx + 90;
      beam(ctx, gx, cy - 20, gx, cy + 20, PAL.magenta, 3.5);

      const cycle = (t * 0.8) % 1;
      let px, py;
      if (cycle < 0.45) {
        const p = cycle / 0.45;
        px = (cx - 90) + p * 96;
        py = (cy - 32) + p * 88;
      } else {
        const p = (cycle - 0.45) / 0.55;
        px = (cx + 6) + p * 92;
        py = (cy + 56) - p * 56;
      }
      beam(ctx, cx - 90, cy - 32, cx + 6, cy + 56, 'rgba(0,245,255,0.4)', 2);
      orb(ctx, px, py, 8 + e * 2, PAL.cyan, true, 2.2);
    },

    // 15. 1880 — Американский футбол (Уолтер Кэмп, гридайрон)
    'sport-15': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.6, 'rgba(255,107,0,0.34)', 'rgba(57,255,20,0.14)');
      for (let i = -3; i <= 3; i++) {
        const lx = cx + i * 33;
        beam(ctx, lx, cy - 60, lx, cy + 60, i === 3 ? PAL.gold : 'rgba(57,255,20,0.42)', i === 3 ? 3 : 1.5);
      }

      const cycle = (t * 0.6) % 1;
      const bx = (cx - 100) + cycle * 204;
      const by = cy - Math.sin(cycle * Math.PI) * 48;

      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(Math.cos(cycle * Math.PI) * -0.45);
      ctx.shadowColor = PAL.orange;
      ctx.shadowBlur = 16;
      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 8, 0, 0, Math.PI * 2);
      ctx.stroke();
      beam(ctx, -5, 0, 5, 0, PAL.white, 1.6);
      ctx.restore();
    },

    // 16. 1882 — Дзюдо (Дзигоро Кано, «мягкий путь» Кодокан)
    'sport-16': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.6, 'rgba(0,245,255,0.32)', 'rgba(255,209,102,0.16)');
      ring(ctx, cx, cy, 66 + e * 5, PAL.gold, 2.2);
      ring(ctx, cx, cy, 46, 'rgba(0,245,255,0.35)', 1.4);

      const rot = t * 1.55;
      for (let k = 0; k < 2; k++) {
        const a = rot + k * Math.PI;
        orb(ctx, cx + Math.cos(a) * 30, cy + Math.sin(a) * 30, 13 + e * 3, k === 0 ? PAL.cyan : PAL.gold, true, 2.4);
      }

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.strokeStyle = PAL.white;
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 12;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 30, 0.2, Math.PI - 0.2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 30, Math.PI + 0.2, Math.PI * 2 - 0.2);
      ctx.stroke();
      ctx.restore();
    },

    // 17. 1891 — Баскетбол (Джеймс Нейсмит: попадание в кольцо и отскок от дужки!)
    'sport-17': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(255,107,0,0.36)', 'rgba(255,209,102,0.15)');
      const rx = cx + 76;
      const ry = h * 0.37;

      // Щит, оранжевое кольцо и светящаяся сетка
      beam(ctx, rx + 24, ry - 36, rx + 24, ry + 16, PAL.white, 3.4);
      beam(ctx, rx - 18, ry, rx + 22, ry, PAL.orange, 3.4);
      beam(ctx, rx - 15, ry + 2, rx - 8, ry + 26, PAL.cyan, 1.5);
      beam(ctx, rx + 18, ry + 2, rx + 11, ry + 26, PAL.cyan, 1.5);
      beam(ctx, rx - 8, ry + 26, rx + 11, ry + 26, PAL.cyan, 1.5);

      const shot = Math.floor(t * 0.56);
      const cycle = (t * 0.56) % 1;
      const swish = shot % 2 === 0; // Чередуем точное попадание и отскок!
      const sx = cx - 100;
      const sy = h * 0.78;

      let bx, by;
      if (cycle < 0.68) {
        const p = cycle / 0.68;
        const tx = swish ? rx + 2 : rx - 18;
        bx = sx + (tx - sx) * p;
        by = sy + (ry - sy) * p - Math.sin(p * Math.PI) * 84;
      } else {
        const p = (cycle - 0.68) / 0.32;
        if (swish) {
          bx = rx + 2;
          by = ry + p * 74;
          ring(ctx, rx + 2, ry + 14, 10 + p * 26, PAL.lime, 2.4);
        } else {
          bx = (rx - 18) - p * 54;
          by = ry - Math.sin(p * Math.PI) * 28 + p * 58;
          ring(ctx, rx - 18, ry, 6 + p * 18, PAL.magenta, 2);
        }
      }
      orb(ctx, bx, by, 11, PAL.orange, true, 2.4);
    },

    // 18. 1895 — Волейбол (Уильям Джордж Морган, игра минтонет)
    'sport-18': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.6, 'rgba(0,245,255,0.32)', 'rgba(255,209,102,0.16)');
      const fy = h * 0.84;
      beam(ctx, cx - 126, fy, cx + 126, fy, 'rgba(0,245,255,0.45)', 1.8);
      beam(ctx, cx, fy, cx, fy - 80, PAL.gold, 3, [6, 4]);

      const cycle = (t * 0.72) % 1;
      let bx, by;
      if (cycle < 0.45) {
        const p = cycle / 0.45;
        bx = (cx - 92) + p * 80;
        by = (fy - 24) - Math.sin(p * Math.PI) * 78;
      } else {
        const p = (cycle - 0.45) / 0.55;
        bx = (cx - 12) + p * 112;
        by = (fy - 90) + p * 78;
      }
      orb(ctx, bx, by, 9.5 + e * 2, PAL.gold, true, 2.2);
    },

    // 19. 1900 — Пинг-понг (Джеймс Гибб, целлулоидный шарик)
    'sport-19': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.6, 'rgba(255,209,102,0.32)', 'rgba(0,245,255,0.15)');
      const ty = h * 0.74;
      beam(ctx, cx - 120, ty, cx + 120, ty, PAL.cyan, 2.8);
      beam(ctx, cx, ty, cx, ty - 24, PAL.white, 2.2);

      const phase = (t * 1.55) % 2;
      const dir = phase < 1 ? 1 : -1;
      const p = phase < 1 ? phase : phase - 1;
      const bx = cx + dir * (-96 + p * 192);
      const by = ty - Math.abs(Math.sin(p * Math.PI * 1.5)) * 60 - 6;

      if (Math.abs(by - (ty - 6)) < 7) {
        ring(ctx, bx, ty, 12 + e * 16, PAL.gold, 2);
      }
      orb(ctx, bx, by, 6.5, PAL.gold, true, 2);
    },

    // 20. 1948 — Фрисби (Уолтер Фредерик Моррисон, диск Flyin-Saucer)
    'sport-20': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(0,245,255,0.38)', 'rgba(188,19,254,0.18)');
      const dx = cx + Math.sin(t * 1.4) * 88;
      const dy = cy + Math.sin(t * 2.8) * 30;
      const tilt = Math.cos(t * 1.4) * 0.28;

      ctx.save();
      ctx.strokeStyle = 'rgba(0,245,255,0.45)';
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 10;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i < 20; i++) {
        const bt = t - i * 0.03;
        const sx = cx + Math.sin(bt * 1.4) * 88;
        const sy = cy + Math.sin(bt * 2.8) * 30;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(dx, dy);
      ctx.rotate(tilt);
      ctx.shadowColor = PAL.cyan;
      ctx.shadowBlur = 18;
      ctx.strokeStyle = PAL.cyan;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.ellipse(0, 0, 28 + e * 4, 8.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = PAL.magenta;
      ctx.beginPath();
      ctx.ellipse(0, -2.5, 15, 4.5, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    },

    // 21. 1965 — Снёрфер / Сноуборд (Шерман Поппен)
    'sport-21': (ctx, w, h, cx, cy, t, e) => {
      aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.62, 'rgba(57,255,20,0.32)', 'rgba(0,245,255,0.18)');
      beam(ctx, cx - 126, h * 0.24, cx + 126, h * 0.86, PAL.cyan, 2.4);

      const cycle = (t * 0.58) % 1;
      const sx = (cx - 102) + cycle * 204;
      const sy = (h * 0.24) + cycle * (h * 0.62) + Math.sin(cycle * Math.PI * 3) * 9;

      for (let i = 1; i <= 6; i++) {
        orb(ctx, sx - i * 9, sy - i * 4.5 - Math.sin(t * 9 + i) * 3.5, 2.5, i % 2 ? PAL.white : PAL.cyan, false, 1);
      }

      ctx.save();
      ctx.translate(sx, sy - 5);
      ctx.rotate(0.46 + Math.cos(cycle * Math.PI * 3) * 0.14);
      beam(ctx, -20, 0, 20, 0, PAL.lime, 3.8);
      beam(ctx, 20, 0, 4, -20, PAL.gold, 1.8);
      ctx.restore();
    }
  };

  function mount(canvas, track, audioEl) {
    const ctx = canvas.getContext('2d');
    const sceneFn = SCENES[track.id] || SCENES['sport-1'];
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
      const beat = playing ? (0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(t * 5.8), 2)) : 0.16;
      if (boost > 0) boost = Math.max(0, boost - 0.032);
      const energy = beat + boost * 0.7;

      ctx.clearRect(0, 0, w, h);
      sceneFn(ctx, w, h, cx, cy, t, energy);

      // Вспышки искр при касании экрана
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

  window.BoraSportVisuals = { mount };
})();
