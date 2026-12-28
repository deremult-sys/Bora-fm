/* ==========================================================================
   BORA FM — Историко-клинописные неоновые сцены «Эпоса о Гильгамеше» (12 частей)
   Подлинные знаки табличек Ниневии (I–VI и VII–XII) + языковые палитры
   ========================================================================== */
(() => {
  'use strict';

  // Подлинные шумеро-аккадские клинописные знаки из табличек эпоса
  const CUNEIFORM = {
    DINGIR: { glyph: '𒀭', name: 'DINGIR • Бог' },
    LUGAL:  { glyph: '𒈗', name: 'LUGAL • Царь' },
    URU:    { glyph: '𒌷', name: 'URU • Урук' },
    GIS:    { glyph: '𒄑', name: 'GIŠ • Кедр' },
    GUD:    { glyph: '𒄞', name: 'GUD • Небесный Бык' },
    WATER:  { glyph: '𒀀', name: 'A • Воды Смерти' },
    KI:     { glyph: '𒆠', name: 'KI • Иркалла' },
    UTU:    { glyph: '𒌓', name: 'UTU • Шамаш' },
    E:      { glyph: '𒂍', name: 'É • Храм Эанна' },
    GAL:    { glyph: '𒃲', name: 'GAL • Великий' }
  };

  // Конфигурация 12 треков: часть (I или II), стиль и цветовая палитра
  const TRACK_META = {
    1:  { part: 1, style: 'akkad_disco',  c1: '#00F5FF', c2: '#FF007F', c3: '#FFD166', bg: 'rgba(0,245,255,0.28)',   label: 'I–VI • URUK & HUMBABA' },
    2:  { part: 2, style: 'akkad_disco',  c1: '#BC13FE', c2: '#00F5FF', c3: '#FF6B00', bg: 'rgba(188,19,254,0.30)',  label: 'VII–XII • IRKALLA & FLOWER' },
    3:  { part: 1, style: 'ritual_lyre',  c1: '#FFB703', c2: '#FF6B00', c3: '#FFF3B0', bg: 'rgba(255,183,3,0.32)',   label: 'I–VI • SHA NAQBA IMURU' },
    4:  { part: 2, style: 'ritual_lyre',  c1: '#E07A5F', c2: '#FFD166', c3: '#9B2226', bg: 'rgba(224,122,95,0.30)',  label: 'VII–XII • LAMENT FOR ENKIDU' },
    5:  { part: 1, style: 'russian_epic', c1: '#FF5400', c2: '#FFD166', c3: '#FFFFFF', bg: 'rgba(255,84,0,0.30)',    label: 'I–VI • СТЕНЫ КРЕПЧЕ МЕДИ' },
    6:  { part: 2, style: 'russian_epic', c1: '#FF0054', c2: '#FFBD00', c3: '#9D4EDD', bg: 'rgba(255,0,84,0.28)',    label: 'VII–XII • СОН ОБ ИРКАЛЛЕ' },
    7:  { part: 1, style: 'finnish_kale', c1: '#39FF14', c2: '#00F5FF', c3: '#E0FBFC', bg: 'rgba(57,255,20,0.24)',   label: 'I–VI • SYVYYDEN NÄKIJÄ' },
    8:  { part: 2, style: 'finnish_kale', c1: '#48CAE4', c2: '#B5179E', c3: '#ADE8F4', bg: 'rgba(72,202,228,0.28)',  label: 'VII–XII • KUOLEMAN VEDET' },
    9:  { part: 1, style: 'chinese_jade', c1: '#06D6A0', c2: '#FFD166', c3: '#EF476F', bg: 'rgba(6,214,160,0.26)',   label: 'I–VI • 见过深渊之人' },
    10: { part: 2, style: 'chinese_jade', c1: '#EF476F', c2: '#FFD166', c3: '#118AB2', bg: 'rgba(239,71,111,0.28)',  label: 'VII–XII • 永生之花' },
    11: { part: 1, style: 'arabic_star',  c1: '#3A86FF', c2: '#FFD166', c3: '#00F5D4', bg: 'rgba(58,134,255,0.30)',  label: 'I–VI • رَأَى الأَعْمَاقَ' },
    12: { part: 2, style: 'arabic_star',  c1: '#FF006E', c2: '#3A86FF', c3: '#FFBE0B', bg: 'rgba(255,0,110,0.30)',   label: 'VII–XII • بَيْتُ الظُّلْمَةِ' }
  };

  function getTrackId(track) {
    const m = String(track.audioUrl || '').match(/g(\d+)/i);
    if (m) return Number(m[1]);
    return Number(track.id) || 1;
  }

  function aura(ctx, w, h, x, y, r, c1, c2) {
    const g = ctx.createRadialGradient(x, y, 4, x, y, r);
    g.addColorStop(0, c1);
    g.addColorStop(0.55, c2);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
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

  function drawSign(ctx, glyph, x, y, size, color, alpha = 0.9) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `bold ${size}px "Segoe UI Historic", "Noto Sans Cuneiform", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = color;
    ctx.shadowBlur = 14;
    ctx.fillStyle = color;
    ctx.fillText(glyph, x, y);
    ctx.restore();
  }

  // Глиняная табличка Ниневии (рамка + разметка колонок)
  function drawTabletFrame(ctx, cx, cy, w, h, meta, e) {
    const tw = Math.min(w * 0.84, 260);
    const th = Math.min(h * 0.78, 178);
    const x = cx - tw * 0.5;
    const y = cy - th * 0.5;

    ctx.save();
    ctx.strokeStyle = meta.c3;
    ctx.shadowColor = meta.c1;
    ctx.shadowBlur = 16 + e * 8;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(x, y, tw, th, 16);
    ctx.stroke();

    // Вертикальный разделитель колонок таблички (как в оригинале Ашшурбанипала)
    ctx.globalAlpha = 0.28;
    ctx.beginPath();
    ctx.moveTo(cx, y + 10);
    ctx.lineTo(cx, y + th - 10);
    ctx.stroke();

    // Римский номер части (I или II) в верхнем углу таблички
    ctx.globalAlpha = 0.85;
    ctx.font = 'bold 11px Georgia, serif';
    ctx.fillStyle = meta.c3;
    ctx.textAlign = 'left';
    ctx.fillText(meta.part === 1 ? 'ТАБЛИЦЫ I–VI' : 'ТАБЛИЦЫ VII–XII', x + 12, y + 16);
    ctx.textAlign = 'right';
    ctx.fillText(meta.part === 1 ? 'ЧАСТЬ I' : 'ЧАСТЬ II', x + tw - 12, y + 16);
    ctx.restore();

    return { x, y, tw, th };
  }

  // ЧАСТЬ I (Таблицы I–VI): Стены Урука, братство Гильгамеша и Энкиду, Кедровый лес и Небесный Бык
  function renderPartOne(ctx, w, h, cx, cy, t, e, meta, id) {
    aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.65, meta.bg, 'rgba(0,0,0,0)');
    const tab = drawTabletFrame(ctx, cx, cy, w, h, meta, e);

    // 1. Зубчатые стены Урука (URU 𒌷) в основании таблички
    const wallY = tab.y + tab.th - 22;
    const wallLeft = tab.x + 18;
    const wallRight = tab.x + tab.tw - 18;
    beam(ctx, wallLeft, wallY, wallRight, wallY, meta.c3, 2.2);

    const merlons = 9;
    const step = (wallRight - wallLeft) / merlons;
    for (let i = 0; i < merlons; i++) {
      const mx = wallLeft + i * step + step * 0.2;
      const mw = step * 0.6;
      const mh = 8 + (i % 2) * 3;
      ctx.save();
      ctx.strokeStyle = meta.c1;
      ctx.shadowColor = meta.c1;
      ctx.shadowBlur = 8;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(mx, wallY - mh, mw, mh);
      ctx.restore();
    }

    // 2. Звезда Бога Шамаша (DINGIR 𒀭) вверху — покровитель похода в Кедровый лес
    const sunY = tab.y + 34;
    drawSign(ctx, CUNEIFORM.DINGIR.glyph, cx, sunY, 24 + e * 4, meta.c3, 0.95);
    for (let r = 0; r < 8; r++) {
      const ang = t * 0.6 + (r * Math.PI) / 4;
      const r1 = 16;
      const r2 = 23 + e * 6;
      beam(
        ctx,
        cx + Math.cos(ang) * r1,
        sunY + Math.sin(ang) * r1,
        cx + Math.cos(ang) * r2,
        sunY + Math.sin(ang) * r2,
        meta.c3,
        1.3
      );
    }

    // 3. Сюжетный центр в зависимости от стиля музыки
    const midY = cy + 4;
    if (meta.style === 'ritual_lyre') {
      // Золотая шумерская лира Ура с головой быка (GUD 𒄞) и 7 вибрирующими струнами
      const lx = cx;
      const ly = midY + 4;
      beam(ctx, lx - 28, ly + 22, lx + 28, ly + 22, meta.c3, 3);
      beam(ctx, lx - 24, ly + 22, lx - 30, ly - 24, meta.c1, 2.6);
      beam(ctx, lx + 24, ly + 22, lx + 30, ly - 24, meta.c1, 2.6);
      beam(ctx, lx - 32, ly - 24, lx + 32, ly - 24, meta.c2, 3);

      for (let s = -3; s <= 3; s++) {
        const sx = lx + s * 7;
        const vib = Math.sin(t * 16 + s * 1.4) * (1.5 + e * 3.5);
        ctx.save();
        ctx.strokeStyle = s % 2 === 0 ? meta.c3 : meta.c1;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(sx, ly - 24);
        ctx.quadraticCurveTo(sx + vib, ly, sx, ly + 22);
        ctx.stroke();
        ctx.restore();
      }
      drawSign(ctx, CUNEIFORM.GUD.glyph, lx + 44, ly - 16, 20, meta.c2, 0.9);
    } else if (meta.style === 'akkad_disco') {
      // Диско 80-х + два героя: царь Гильгамеш (𒈗) и дикий Энкиду (𒄑) на орбите единства
      const orbDist = 38 + Math.sin(t * 2.4) * 10;
      const a1 = t * 1.8;
      const gx = cx + Math.cos(a1) * orbDist;
      const gy = midY + Math.sin(a1) * 14;
      const ex = cx + Math.cos(a1 + Math.PI) * orbDist;
      const ey = midY + Math.sin(a1 + Math.PI) * 14;

      beam(ctx, gx, gy, ex, ey, meta.c3, 1.8, [4, 4]);
      ring(ctx, gx, gy, 16 + e * 4, meta.c1, 2.2);
      drawSign(ctx, CUNEIFORM.LUGAL.glyph, gx, gy, 18, meta.c1, 1);

      ring(ctx, ex, ey, 16 + e * 4, meta.c2, 2.2);
      drawSign(ctx, CUNEIFORM.GIS.glyph, ex, ey, 18, meta.c2, 1);
    } else {
      // Битва с Хумбабой и Небесным Быком: скрещённые секиры и рога быка
      const clash = Math.sin(t * 3.2) * 0.18;
      ctx.save();
      ctx.translate(cx, midY);
      ctx.rotate(clash);
      beam(ctx, -34, 20, 26, -22, meta.c1, 2.6);
      ctx.restore();

      ctx.save();
      ctx.translate(cx, midY);
      ctx.rotate(-clash);
      beam(ctx, 34, 20, -26, -22, meta.c2, 2.6);
      ctx.restore();

      ring(ctx, cx, midY, 22 + e * 12, meta.c3, 1.6);
      drawSign(ctx, CUNEIFORM.LUGAL.glyph, cx - 56, midY, 20, meta.c1, 0.9);
      drawSign(ctx, CUNEIFORM.GUD.glyph, cx + 56, midY, 20, meta.c2, 0.9);
    }

    // 4. Подпись подлинного шумерского терма внизу
    ctx.save();
    ctx.font = '700 10px monospace';
    ctx.fillStyle = meta.c1;
    ctx.textAlign = 'center';
    ctx.fillText(`𒌷 URUK  •  ${meta.label}  •  𒄞`, cx, tab.y + tab.th - 8);
    ctx.restore();
  }

  // ЧАСТЬ II (Таблицы VII–XII): Гибель Энкиду, дом мрака Иркалла, Воды Смерти и Цветок Бессмертия
  function renderPartTwo(ctx, w, h, cx, cy, t, e, meta, id) {
    aura(ctx, w, h, cx, cy, Math.min(w, h) * 0.65, meta.bg, 'rgba(0,0,0,0)');
    const tab = drawTabletFrame(ctx, cx, cy, w, h, meta, e);

    // 1. Вверху — Цветок вечной молодости («Старик становится молодым») и 7 врат Иркаллы
    const flowerY = tab.y + 38;
    const petals = 8;
    for (let p = 0; p < petals; p++) {
      const ang = (p / petals) * Math.PI * 2 + t * 0.7;
      const px = cx + Math.cos(ang) * (13 + e * 4);
      const py = flowerY + Math.sin(ang) * (13 + e * 4);
      ring(ctx, px, py, 4.5, p % 2 === 0 ? meta.c3 : meta.c1, 1.5);
    }
    drawSign(ctx, CUNEIFORM.DINGIR.glyph, cx, flowerY, 17, meta.c3, 1);

    // 2. В центре — Ладья Уршанаби и Гильгамеша пересекает Воды Смерти (A 𒀀)
    const waterY = cy + 16;
    for (let wave = 0; wave < 3; wave++) {
      ctx.save();
      ctx.strokeStyle = wave === 0 ? meta.c1 : (wave === 1 ? meta.c2 : meta.c3);
      ctx.shadowColor = meta.c1;
      ctx.shadowBlur = 10;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let x = tab.x + 16; x <= tab.x + tab.tw - 16; x += 6) {
        const wy = waterY + wave * 11 + Math.sin(x * 0.05 + t * (2.6 + wave * 0.5) + wave) * (4 + e * 2.5);
        if (x === tab.x + 16) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Движущаяся ладья и шест отталкивания над Водами Смерти
    const boatX = cx + Math.sin(t * 0.85) * 44;
    const boatY = waterY - 6 + Math.sin(t * 3.4) * 2.5;
    ctx.save();
    ctx.strokeStyle = meta.c3;
    ctx.shadowColor = meta.c3;
    ctx.shadowBlur = 12;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(boatX, boatY - 8, 22, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    // Шест Уршанаби
    beam(ctx, boatX + 6, boatY - 22, boatX + 22, boatY + 14, meta.c2, 2);
    ctx.restore();

    // 3. Змея у источника, уносящая цветок бессмертия, и знаки Иркаллы (KI 𒆠)
    drawSign(ctx, CUNEIFORM.KI.glyph, tab.x + 34, cy - 10, 20, meta.c2, 0.88);
    drawSign(ctx, CUNEIFORM.WATER.glyph, tab.x + tab.tw - 34, cy - 10, 20, meta.c1, 0.88);

    // 4. Подпись внизу таблички
    ctx.save();
    ctx.font = '700 10px monospace';
    ctx.fillStyle = meta.c3;
    ctx.textAlign = 'center';
    ctx.fillText(`𒆠 IRKALLA  •  ${meta.label}  •  𒀀`, cx, tab.y + tab.th - 8);
    ctx.restore();
  }

  function mount(canvas, track, audioEl) {
    const ctx = canvas.getContext('2d');
    const id = getTrackId(track);
    const meta = TRACK_META[id] || TRACK_META[1];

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

    // Парящие фоновые клинописные знаки из табличек
    const bgGlyphs = [CUNEIFORM.DINGIR.glyph, CUNEIFORM.LUGAL.glyph, CUNEIFORM.URU.glyph, CUNEIFORM.GIS.glyph, CUNEIFORM.GUD.glyph, CUNEIFORM.WATER.glyph, CUNEIFORM.KI.glyph];
    const floaters = Array.from({ length: 14 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vy: 0.015 + Math.random() * 0.025,
      glyph: bgGlyphs[i % bgGlyphs.length],
      phase: Math.random() * Math.PI * 2
    }));

    let boost = 0;
    let sparks = [];
    canvas.style.cursor = 'pointer';
    canvas.addEventListener('pointerdown', (ev) => {
      boost = 1;
      const r = canvas.getBoundingClientRect();
      const px = ev.clientX - r.left;
      const py = ev.clientY - r.top;
      const cols = [meta.c1, meta.c2, meta.c3];
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const spd = 1.4 + Math.random() * 2.2;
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

      // Фоновые клинописные знаки
      floaters.forEach(f => {
        f.y -= f.vy * 0.016;
        if (f.y < 0.05) f.y = 0.95;
        const alpha = 0.14 + 0.18 * (0.5 + 0.5 * Math.sin(t * 2 + f.phase));
        drawSign(ctx, f.glyph, f.x * w, f.y * h, 14, meta.c3, alpha);
      });

      if (meta.part === 1) {
        renderPartOne(ctx, w, h, cx, cy, t, energy, meta, id);
      } else {
        renderPartTwo(ctx, w, h, cx, cy, t, energy, meta, id);
      }

      // Искры клинописи при нажатии на экран
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.04;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        drawSign(ctx, '𒀭', s.x, s.y, 12 * s.life, s.col, s.life);
      }

      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
  }

  window.BoraGilgameshVisuals = { mount };
})();
