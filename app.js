/* ==========================================================================
   BORA FM — Главная логика (app.js)
   ========================================================================== */

(() => {
  'use strict';

   const AUDIO_HOST = 'deremult-sys.github.io';
  const AUDIO_BASE_URL = 'https://' + AUDIO_HOST + '/Bora-audio/';

  const CATEGORY_FILES = [
    { key: 'nature',     title: 'Природа и Земля',                    subtitle: '13,8 млрд лет назад — 20 тыс. лет назад', file: 'tracks-nature.json',     theme: 'cosmos' },
    { key: 'science',    title: 'Основоположники наук',               subtitle: 'XXVII в. до н. э. — XX век',              file: 'tracks-science.json',    theme: 'sky' },
    { key: 'inventions', title: 'Первые технологии и изобретения',    subtitle: '7000 г. до н. э. — 1969 г.',              file: 'tracks-inventions.json', theme: 'horizon' },
    { key: 'transport',  title: 'Движение и покорение пространства',  subtitle: 'От финикийских кораблей до Луны',         file: 'tracks-transport.json',  theme: 'cosmos' },
    { key: 'explorers',  title: 'Великие первооткрыватели и рекорды', subtitle: '1468 г. — 1985 г.',                       file: 'tracks-explorers.json',  theme: 'earth' },
    { key: 'epics',      title: 'Эпосы и шедевры слова',              subtitle: 'Раздел наполняется',                      file: 'tracks-epics.json',      theme: 'horizon' }
  ];

  const ERAS_CONFIG = [
    {
      key: 'universe',
      title: 'Эпоха I. Вселенная и Жизнь',
      subtitle: '13,8 млрд — 20 тыс. лет назад',
      theme: 'cosmos',
      filter: (t) => t.categoryKey === 'nature'
    },
    {
      key: 'ancient',
      title: 'Эпоха II. Древний мир и Античность',
      subtitle: 'До V века н. э.',
      theme: 'sky',
      filter: (t) => t.categoryKey !== 'nature' && (t.sortDate || 0) < 500
    },
    {
      key: 'modern_early',
      title: 'Эпоха III. Средневековье и Новое время',
      subtitle: '500 — 1850 гг.',
      theme: 'horizon',
      filter: (t) => t.categoryKey !== 'nature' && (t.sortDate || 0) >= 500 && (t.sortDate || 0) < 1850
    },
    {
      key: 'industrial_space',
      title: 'Эпоха IV. Эра машин, атома и космоса',
      subtitle: '1850 г. — наши дни',
      theme: 'earth',
      filter: (t) => t.categoryKey !== 'nature' && (t.sortDate || 0) >= 1850
    }
  ];

  const state = {
    categories: [],
    allTracks: [],
    broadcastOrder: [],
    isMuted: true,
    activeView: 'radio',
    playlistStep: 'eras',
    selectedEraKey: null,
    selectedCategoryKey: null,
    selectedTrack: null,
    currentLiveTrack: null,
    currentTheme: 'cosmos',
    adminClicks: 0,
    adminClickTimer: null
  };

  const stageContent = document.getElementById('stage-content');
  const navRadioBtn = document.getElementById('nav-radio');
  const navPlaylistBtn = document.getElementById('nav-playlist');
  const dockBtns = Array.from(document.querySelectorAll('.dock-btn'));
  const radioAudio = document.getElementById('radio-audio');
  const brandTitle = document.querySelector('.brand-center h1');

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function clearStage() {
    if (stageContent) stageContent.textContent = '';
  }

  function createSvgIcon(paths) {
    const ns = 'http://w3.org';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    paths.forEach(item => {
      const shape = document.createElementNS(ns, item.tag);
      Object.entries(item.attrs).forEach(([k, v]) => shape.setAttribute(k, v));
      svg.appendChild(shape);
    });
    return svg;
  }

  function parseDurationSec(durStr) {
    if (!durStr || typeof durStr !== 'string') return 210;
    const parts = durStr.trim().split(':').map(Number);
    if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
      return parts[0] * 60 + parts[1];
    }
    if (parts.length === 3) {
      return parts[0] * 3600 + parts[1] * 60 + parts[2];
    }
    return 210;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function resolveAudioUrl(url) {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return AUDIO_BASE_URL + url.trim();
  }

  function safeParseJsonArray(rawText) {
    if (!rawText) return [];
    let cleaned = rawText.trim();
    cleaned = cleaned.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    if (cleaned.toLowerCase().startsWith('json')) {
      cleaned = cleaned.slice(4).trim();
    }
    const firstBracket = cleaned.indexOf('[');
    if (firstBracket > 0) {
      cleaned = cleaned.slice(firstBracket);
    }
    try {
      const parsed = JSON.parse(cleaned);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  async function loadCatalog() {
    const loadedCategories = [];

    for (const cat of CATEGORY_FILES) {
      let tracks = [];
      try {
        const res = await fetch(cat.file, { cache: 'no-cache' });
        if (res.ok) {
          const text = await res.text();
          tracks = safeParseJsonArray(text);
        }
      } catch (_) {
        tracks = [];
      }

      const normalized = tracks.map((t, idx) => ({
        ...t,
        id: t.id || idx + 1,
        category: t.category || cat.title,
        categoryKey: cat.key,
        theme: cat.theme,
        durationSec: parseDurationSec(t.duration),
        fullAudioUrl: resolveAudioUrl(t.audioUrl)
      }));

      loadedCategories.push({
        ...cat,
        tracks: normalized
      });
    }

    state.categories = loadedCategories;
    state.allTracks = loadedCategories.flatMap(c => c.tracks);

    const savedOrder = localStorage.getItem('bora_broadcast_order');
    if (savedOrder) {
      try {
        const urls = JSON.parse(savedOrder);
        const map = new Map(state.allTracks.map(t => [t.audioUrl, t]));
        const ordered = urls.map(u => map.get(u)).filter(Boolean);
        if (ordered.length === state.allTracks.length && ordered.length > 0) {
          state.broadcastOrder = ordered;
        }
      } catch (_) {}
    }

    if (!state.broadcastOrder.length) {
      state.broadcastOrder = [...state.allTracks];
    }
  }

  function getLiveBroadcastState() {
    const list = state.broadcastOrder;
    if (!list.length) return null;

    const totalCycleSec = list.reduce((acc, t) => acc + t.durationSec, 0);
    if (totalCycleSec <= 0) return null;

    const nowSec = Math.floor(Date.now() / 1000);
    let posInCycle = nowSec % totalCycleSec;

    for (let i = 0; i < list.length; i++) {
      const track = list[i];
      if (posInCycle < track.durationSec) {
        return {
          track,
          index: i,
          elapsedSec: posInCycle,
          remainingSec: track.durationSec - posInCycle,
          progressPct: Math.min(100, (posInCycle / track.durationSec) * 100)
        };
      }
      posInCycle -= track.durationSec;
    }

    return {
      track: list[0],
      index: 0,
      elapsedSec: 0,
      remainingSec: list[0].durationSec,
      progressPct: 0
    };
  }

  function muteRadioForExternalMedia() {
    if (!state.isMuted) {
      state.isMuted = true;
      radioAudio.pause();
      updateRadioUI();
    }
  }

  function stopCardMedia() {
    const cardAudio = document.getElementById('card-audio-player');
    const cardVideo = document.getElementById('card-video-player');
    if (cardAudio) cardAudio.pause();
    if (cardVideo) cardVideo.pause();
  }

  function syncRadioStream(forceSeek = false) {
    const live = getLiveBroadcastState();
    if (!live) return;

    const prevUrl = state.currentLiveTrack ? state.currentLiveTrack.fullAudioUrl : '';
    state.currentLiveTrack = live.track;

    if (state.activeView === 'radio') {
      state.currentTheme = live.track.theme || 'cosmos';
    }

    if (state.isMuted) {
      if (!radioAudio.paused) radioAudio.pause();
      return;
    }

    if (radioAudio.src !== live.track.fullAudioUrl || prevUrl !== live.track.fullAudioUrl) {
      radioAudio.src = live.track.fullAudioUrl;
      radioAudio.load();
      radioAudio.addEventListener('loadedmetadata', () => {
        if (live.elapsedSec < radioAudio.duration) {
          radioAudio.currentTime = live.elapsedSec;
        }
        radioAudio.play().catch(() => {});
      }, { once: true });
    } else if (forceSeek || Math.abs(radioAudio.currentTime - live.elapsedSec) > 3) {
      if (radioAudio.readyState >= 1 && live.elapsedSec < radioAudio.duration) {
        radioAudio.currentTime = live.elapsedSec;
      }
      if (radioAudio.paused) {
        radioAudio.play().catch(() => {});
      }
    } else if (radioAudio.paused) {
      radioAudio.play().catch(() => {});
    }
  }

  function toggleRadioMute() {
    stopCardMedia();
    state.isMuted = !state.isMuted;

    if (state.isMuted) {
      radioAudio.pause();
    } else {
      syncRadioStream(true);
    }
    updateRadioUI();
  }

  function setActiveNavHighlight() {
    navRadioBtn.classList.toggle('active', state.activeView === 'radio');
    navPlaylistBtn.classList.toggle('active', state.activeView === 'playlist');
    dockBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === state.activeView);
    });
  }

  function switchView(viewName) {
    state.activeView = viewName;
    setActiveNavHighlight();

    // Медиа-разделы (Игры, Медиа, Шара) останавливают звук эфира
    if (viewName === 'games' || viewName === 'media' || viewName === 'shara') {
      muteRadioForExternalMedia();
    }

    if (viewName === 'radio') {
      const live = getLiveBroadcastState();
      if (live) state.currentTheme = live.track.theme || 'cosmos';
      renderRadioView();
    } else if (viewName === 'playlist') {
      renderPlaylistView();
    } else if (viewName === 'know') {
      state.currentTheme = 'sky';
      renderKnowView();
    } else if (viewName === 'order') {
      state.currentTheme = 'horizon';
      renderOrderView();
    } else if (viewName === 'games') {
      renderStubView('Игры Bora FM', 'Раздел в разработке: здесь появятся исторические мини-игры со своим звуком.');
    } else if (viewName === 'media') {
      renderStubView('Медиатека', 'Раздел в разработке: здесь появятся книги и видеоматериалы проекта.');
    } else if (viewName === 'shara') {
      renderStubView('Шара', 'Раздел в разработке: здесь появятся бонусные выпуски и специальный контент со своим звуком.');
    }
  }

  function renderRadioView() {
    clearStage();
    const live = getLiveBroadcastState();
    if (!live) {
      const stub = el('div', 'stub-box');
      stub.append(
        el('h2', '', 'Нет данных эфира'),
        el('p', '', 'Загрузите файлы на GitHub Pages или откройте через локальный сервер — браузер блокирует чтение JSON напрямую с диска (file://).')
      );
      stageContent.appendChild(stub);
      return;
    }

    const { track, elapsedSec, progressPct } = live;

    const view = el('div', 'radio-view');

    const badge = el('div', 'live-badge');
    const dot = el('span', `live-dot ${state.isMuted ? 'muted' : ''}`);
    dot.id = 'live-dot';
    const statusText = el('span', '', state.isMuted ? 'Эфир без звука' : 'Прямой эфир 24/7');
    statusText.id = 'live-status-text';
    badge.append(dot, statusText);

    const btn = el('button', `radio-center-trigger ${state.isMuted ? 'is-muted' : ''}`);
    btn.id = 'radio-trigger-btn';
    btn.setAttribute('aria-label', 'Приглушить или включить звук эфира');

    const svg = state.isMuted
      ? createSvgIcon([
          { tag: 'path', attrs: { d: 'M11 5L6 9H2V15H6L11 19V5Z', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linejoin': 'round' } },
          { tag: 'line', attrs: { x1: '22', y1: '9', x2: '16', y2: '15', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round' } },
          { tag: 'line', attrs: { x1: '16', y1: '9', x2: '22', y2: '15', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round' } }
        ])
      : createSvgIcon([
          { tag: 'path', attrs: { d: 'M11 5L6 9H2V15H6L11 19V5Z', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linejoin': 'round' } },
          { tag: 'path', attrs: { d: 'M15.54 8.46C16.4774 9.39764 17.004 10.6692 17.004 11.995C17.004 13.3208 16.4774 14.5924 15.54 15.53', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round' } },
          { tag: 'path', attrs: { d: 'M19.07 4.93C20.9447 6.80528 21.9979 9.34836 21.9979 12C21.9979 14.6516 20.9447 17.1947 19.07 19.07', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round' } }
        ]);

    const btnLabel = el('span', '', state.isMuted ? 'Включить звук' : 'Приглушить');
    btn.append(svg, btnLabel);
    btn.addEventListener('click', toggleRadioMute);

    const card = el('div', 'radio-track-card');
    const catEl = el('div', 'radio-cycle-label', `${track.category} • ${track.year || ''}`);
    catEl.id = 'live-track-cat';
    const titleEl = el('div', 'radio-track-title', track.title);
    titleEl.id = 'live-track-title';

    const progWrap = el('div', 'radio-progress-wrap');
    const progFill = el('div', 'radio-progress-fill');
    progFill.id = 'live-progress-fill';
    progFill.style.width = `${progressPct.toFixed(1)}%`;
    progWrap.appendChild(progFill);

    const timeRow = el('div', 'radio-time-row');
    const elSpan = el('span', '', formatTime(elapsedSec));
    elSpan.id = 'live-time-elapsed';
    const totSpan = el('span', '', track.duration);
    totSpan.id = 'live-time-total';
    timeRow.append(elSpan, totSpan);

    card.append(catEl, titleEl, progWrap, timeRow);
    view.append(badge, btn, card);
    stageContent.appendChild(view);
  }

  function updateRadioUI() {
    if (state.activeView !== 'radio') return;
    const live = getLiveBroadcastState();
    if (!live) return;

    const dot = document.getElementById('live-dot');
    const statusText = document.getElementById('live-status-text');
    const triggerBtn = document.getElementById('radio-trigger-btn');
    const catEl = document.getElementById('live-track-cat');
    const titleEl = document.getElementById('live-track-title');
    const fillEl = document.getElementById('live-progress-fill');
    const elapsedEl = document.getElementById('live-time-elapsed');
    const totalEl = document.getElementById('live-time-total');

    if (dot) dot.className = `live-dot ${state.isMuted ? 'muted' : ''}`;
    if (statusText) statusText.textContent = state.isMuted ? 'Эфир без звука' : 'Прямой эфир 24/7';
    if (catEl) catEl.textContent = `${live.track.category} • ${live.track.year || ''}`;
    if (titleEl) titleEl.textContent = live.track.title;
    if (fillEl) fillEl.style.width = `${live.progressPct.toFixed(1)}%`;
    if (elapsedEl) elapsedEl.textContent = formatTime(live.elapsedSec);
    if (totalEl) totalEl.textContent = live.track.duration;

    if (triggerBtn) {
      const wasMuted = triggerBtn.classList.contains('is-muted');
      if (wasMuted !== state.isMuted) {
        renderRadioView();
      }
    }
  }

  /* ========================================================================
     НОТНЫЙ ПЛЕЙЛИСТ: Эпохи -> Направления -> Партитура -> Карточка
     ======================================================================== */
  function renderPlaylistView() {
    if (state.playlistStep === 'eras') {
      renderStaffEras();
    } else if (state.playlistStep === 'categories') {
      renderStaffDirections();
    } else if (state.playlistStep === 'tracks') {
      renderScoreList();
    } else if (state.playlistStep === 'card') {
      renderTrackCard();
    }
  }

  function renderStaffEras() {
    clearStage();
    state.currentTheme = 'sky';

    const header = el('div', 'playlist-header');
    const crumb = el('span', 'playlist-breadcrumb', `Нотный стан • Эпохи (${state.allTracks.length})`);
    crumb.style.textAlign = 'left';
    header.appendChild(crumb);

    const staff = el('div', 'staff-container');
    ERAS_CONFIG.forEach(era => {
      const count = state.allTracks.filter(era.filter).length;
      const btn = el('button', 'staff-node');
      const head = el('span', 'note-head');
      const title = el('div', 'staff-node-title', era.title);
      const meta = el('div', 'staff-node-meta', `${era.subtitle} • ${count} треков`);
      btn.append(head, title, meta);

      btn.addEventListener('click', () => {
        state.selectedEraKey = era.key;
        state.playlistStep = 'categories';
        renderPlaylistView();
      });

      staff.appendChild(btn);
    });

    stageContent.append(header, staff);
  }

  function renderStaffDirections() {
    clearStage();
    const era = ERAS_CONFIG.find(e => e.key === state.selectedEraKey);
    if (!era) {
      state.playlistStep = 'eras';
      renderStaffEras();
      return;
    }

    state.currentTheme = era.theme || 'sky';

    const header = el('div', 'playlist-header');
    const backBtn = el('button', 'playlist-back-btn', '← Эпохи');
    backBtn.addEventListener('click', () => {
      state.playlistStep = 'eras';
      renderPlaylistView();
    });
    const crumb = el('span', 'playlist-breadcrumb', era.title);
    header.append(backBtn, crumb);

    const eraTracks = state.allTracks.filter(era.filter);
    const staff = el('div', 'staff-container');

    state.categories.forEach(cat => {
      const matching = eraTracks.filter(t => t.categoryKey === cat.key);
      if (!matching.length) return;

      const btn = el('button', 'staff-node');
      const head = el('span', 'note-head');
      const title = el('div', 'staff-node-title', cat.title);
      const meta = el('div', 'staff-node-meta', `Направление • ${matching.length} треков`);
      btn.append(head, title, meta);

      btn.addEventListener('click', () => {
        state.selectedCategoryKey = cat.key;
        state.playlistStep = 'tracks';
        renderPlaylistView();
      });

      staff.appendChild(btn);
    });

    stageContent.append(header, staff);
  }

  function renderScoreList() {
    clearStage();
    const era = ERAS_CONFIG.find(e => e.key === state.selectedEraKey);
    const cat = state.categories.find(c => c.key === state.selectedCategoryKey);
    if (!era || !cat) {
      state.playlistStep = 'eras';
      renderStaffEras();
      return;
    }

    state.currentTheme = cat.theme || 'horizon';

    const header = el('div', 'playlist-header');
    const backBtn = el('button', 'playlist-back-btn', '← Направления');
    backBtn.addEventListener('click', () => {
      state.playlistStep = 'categories';
      renderPlaylistView();
    });
    const crumb = el('span', 'playlist-breadcrumb', cat.title);
    header.append(backBtn, crumb);

    const tracks = state.allTracks
      .filter(era.filter)
      .filter(t => t.categoryKey === cat.key);

    const list = el('div', 'score-list');
    tracks.forEach((track, idx) => {
      const row = el('button', 'score-row');
      const num = el('span', 'score-num', String(idx + 1).padStart(2, '0'));
      const info = el('div', 'score-info');
      const tTitle = el('div', 'score-title', track.title);
      const tMeta = el('div', 'staff-node-meta', `${track.year || ''} • ${track.genre || ''}`);
      info.append(tTitle, tMeta);
      const dur = el('span', 'score-dur', track.duration);

      row.append(num, info, dur);
      row.addEventListener('click', () => {
        state.selectedTrack = track;
        state.playlistStep = 'card';
        renderPlaylistView();
      });

      list.appendChild(row);
    });

    stageContent.append(header, list);
  }

  function renderTrackCard() {
    clearStage();
    const track = state.selectedTrack;
    if (!track) {
      state.playlistStep = 'tracks';
      renderPlaylistView();
      return;
    }

    state.currentTheme = track.theme || 'cosmos';

    const header = el('div', 'playlist-header');
    const backBtn = el('button', 'playlist-back-btn', '← Партитура');
    backBtn.addEventListener('click', () => {
      stopCardMedia();
      state.playlistStep = 'tracks';
      renderPlaylistView();
    });
    const crumb = el('span', 'playlist-breadcrumb', track.category);
    header.append(backBtn, crumb);

    const card = el('div', 'song-card');
    const meta = el('div', 'song-card-meta', `${track.year || ''} • ${track.genre || ''} • ${track.duration}`);
    const title = el('div', 'song-card-title', track.title);

    const mediaBox = el('div', track.videoUrl ? 'song-video-box' : '');
    if (track.videoUrl) {
      const video = document.createElement('video');
      video.id = 'card-video-player';
      video.src = track.videoUrl;
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.addEventListener('play', muteRadioForExternalMedia);
      mediaBox.appendChild(video);
    } else {
      mediaBox.style.background = 'rgba(11,25,56,0.65)';
      mediaBox.style.borderRadius = '12px';
      mediaBox.style.padding = '10px';
      const audio = document.createElement('audio');
      audio.id = 'card-audio-player';
      audio.src = track.fullAudioUrl;
      audio.controls = true;
      audio.preload = 'metadata';
      audio.style.width = '100%';
      audio.style.height = '36px';
      audio.addEventListener('play', muteRadioForExternalMedia);
      mediaBox.appendChild(audio);
    }

    const desc = el('div', 'song-card-desc', track.fact || '');

    card.append(meta, title, mediaBox, desc);
    stageContent.append(header, card);
  }

  /* ========================================================================
     ТИХИЕ РАЗДЕЛЫ: «ЗНАЙ» (С ГК/КоАП/УК РФ И @feyksy) И «ЗАКАЗ»
     ======================================================================== */
  function renderKnowView() {
    clearStage();
    const panel = el('div', 'info-panel');

    const h2 = el('h2', '', 'О проекте BORA FM');
    const p1 = el('p', '', 'Bora FM — радио о первых: музыкальная хроника главных открытий, изобретений и рекордов в истории Вселенной и человечества.');
    const h3 = el('h3', '', 'Как устроен эфир');

    const ul = document.createElement('ul');
    ul.append(
      el('li', '', 'Прямой эфир работает круглосуточно по мировому времени: все слушатели слышат одну композицию в одну секунду.'),
      el('li', '', 'В «Плейлисте» композиции выстроены на нотном стане по эпохам и направлениям.')
    );

    const legal = el(
      'div',
      'legal-box',
      'Правовая информация: Все аудиовизуальные произведения, фонограммы и описания на сайте bora-fm.ru являются объектами авторского права и смежных прав (Часть IV ГК РФ, ст. 1259, 1270, 1301). Незаконное копирование, публичное воспроизведение или распространение без согласия правообладателя влечёт гражданско-правовую, административную (ст. 7.12 КоАП РФ) и уголовную (ст. 146 УК РФ) ответственность.'
    );

    const link = el('a', 'action-link-btn', 'Связаться с автором: @feyksy');
    link.href = 'https://t.me';
    link.target = '_blank';
    link.rel = 'noopener';

    panel.append(h2, p1, h3, ul, legal, link);
    stageContent.appendChild(panel);
  }

  function renderOrderView() {
    clearStage();
    const panel = el('div', 'info-panel');

    const h2 = el('h2', '', 'Заказ и сотрудничество');
    const p = el('p', '', 'Предложите героя или событие для новых выпусков Bora FM либо оставьте заявку на сотрудничество и создание персональной композиции.');

    const form = el('form', 'order-form');
    const nameInput = el('input', 'order-input');
    nameInput.type = 'text';
    nameInput.placeholder = 'Ваше имя или контакт (@telegram)';
    nameInput.required = true;

    const select = el('select', 'order-select');
    const opt1 = el('option', '', 'Предложить тему в каталог Bora FM');
    opt1.value = 'Тема в эфир';
    const opt2 = el('option', '', 'Заказать персональную песню');
    opt2.value = 'Персональная песня';
    const opt3 = el('option', '', 'Сотрудничество и партнёрство');
    opt3.value = 'Сотрудничество';
    select.append(opt1, opt2, opt3);

    const textarea = el('textarea', 'order-textarea');
    textarea.placeholder = 'Опишите идею, исторический факт или пожелания...';
    textarea.required = true;

    const submitBtn = el('button', 'action-link-btn', 'Сформировать заявку');
    submitBtn.type = 'submit';

    const fb = el('div', 'legal-box');
    fb.style.display = 'none';

    const tgDirect = el('a', 'action-link-btn', 'Написать напрямую в Telegram (@feyksy)');
    tgDirect.href = 'https://t.me';
    tgDirect.target = '_blank';
    tgDirect.rel = 'noopener';
    tgDirect.style.background = 'rgba(245, 176, 65, 0.16)';
    tgDirect.style.color = '#F5B041';
    tgDirect.style.border = '1px solid #F5B041';

    form.append(nameInput, select, textarea, submitBtn);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      fb.style.display = 'block';
      fb.textContent = `Заявка («${select.value}») от ${nameInput.value.trim()} принята: ${textarea.value.trim()}. Для быстрой связи продублируйте её в @feyksy.`;
      form.reset();
    });

    panel.append(h2, p, form, fb, tgDirect);
    stageContent.appendChild(panel);
  }

  function renderStubView(title, desc) {
    clearStage();
    const stub = el('div', 'stub-box');
    stub.append(el('h2', '', title), el('p', '', desc));
    stageContent.appendChild(stub);
  }

  /* ========================================================================
     СКРЫТЫЙ АДМИН-РЕЖИМ: ТАСОВКА ФАРО (74 + 74)
     ======================================================================== */
  function faroShuffle(list, outShuffle = true) {
    const mid = Math.floor(list.length / 2);
    const top = list.slice(0, mid);
    const bottom = list.slice(mid);
    const result = [];
    const maxLen = Math.max(top.length, bottom.length);

    for (let i = 0; i < maxLen; i++) {
      if (outShuffle) {
        if (i < top.length) result.push(top[i]);
        if (i < bottom.length) result.push(bottom[i]);
      } else {
        if (i < bottom.length) result.push(bottom[i]);
        if (i < top.length) result.push(top[i]);
      }
    }
    return result;
  }

  function openAdminFaroModal() {
    if (document.getElementById('admin-faro-modal')) return;

    const modal = el('div', 'admin-modal');
    modal.id = 'admin-faro-modal';

    const topRow = document.createElement('div');
    topRow.style.display = 'flex';
    topRow.style.justifyContent = 'space-between';
    topRow.style.alignItems = 'center';

    const title = el('h3', '', `Админ: Тасовка Фаро (${state.broadcastOrder.length} треков)`);
    const closeBtn = el('button', 'playlist-back-btn', 'Закрыть');
    closeBtn.addEventListener('click', () => modal.remove());
    topRow.append(title, closeBtn);

    const controls = el('div', 'admin-controls');
    const b1 = el('button', 'admin-btn', 'Фаро × 1 (74 + 74)');
    const b3 = el('button', 'admin-btn', 'Фаро × 3 (через 3)');
    const bReset = el('button', 'admin-btn', 'Сброс по порядку');
    const bCopy = el('button', 'admin-btn', 'Копировать JSON');
    controls.append(b1, b3, bReset, bCopy);

    const outArea = el('textarea', 'admin-output');
    outArea.readOnly = true;

    const refreshOut = () => {
      const exportList = state.broadcastOrder.map((t, i) => ({
        order: i + 1,
        title: t.title,
        audioUrl: t.audioUrl,
        duration: t.duration
      }));
      outArea.value = JSON.stringify(exportList, null, 2);
      localStorage.setItem('bora_broadcast_order', JSON.stringify(state.broadcastOrder.map(t => t.audioUrl)));
      syncRadioStream(true);
    };

    b1.addEventListener('click', () => {
      state.broadcastOrder = faroShuffle(state.broadcastOrder, true);
      refreshOut();
    });

    b3.addEventListener('click', () => {
      let arr = [...state.broadcastOrder];
      for (let k = 0; k < 3; k++) arr = faroShuffle(arr, true);
      state.broadcastOrder = arr;
      refreshOut();
    });

    bReset.addEventListener('click', () => {
      state.broadcastOrder = [...state.allTracks];
      refreshOut();
    });

    bCopy.addEventListener('click', () => {
      outArea.select();
      navigator.clipboard?.writeText(outArea.value);
    });

    modal.append(topRow, controls, outArea);
    document.querySelector('.center-stage').appendChild(modal);
    refreshOut();
  }

  /* ========================================================================
     СЦЕНА БЕСКОНЕЧНОСТИ: КОСМОС / НЕБО / ГОРИЗОНТ / ЗЕМЛЯ
     ======================================================================== */
  function initInfinityCanvases() {
    const innerCanvas = document.getElementById('infinity-canvas');
    const outerCanvas = document.getElementById('outer-bg-canvas');
    if (!innerCanvas || !outerCanvas) return;

    const iCtx = innerCanvas.getContext('2d');
    const oCtx = outerCanvas.getContext('2d');

    const palettes = {
      cosmos:  { skyTop: '#070B19', skyMid: '#0E1F47', horizon: '#F5B041', groundTop: '#0A1329', groundBot: '#050914', line: 'rgba(130, 177, 255, 0.22)' },
      sky:     { skyTop: '#070B19', skyMid: '#153870', horizon: '#85C1E9', groundTop: '#0B1D3A', groundBot: '#060D1C', line: 'rgba(133, 193, 233, 0.25)' },
      horizon: { skyTop: '#090C1E', skyMid: '#283163', horizon: '#F39C12', groundTop: '#161B38', groundBot: '#070A17', line: 'rgba(245, 176, 65, 0.24)' },
      earth:   { skyTop: '#070B19', skyMid: '#113347', horizon: '#58D68D', groundTop: '#0B2430', groundBot: '#051017', line: 'rgba(88, 214, 141, 0.22)' }
    };

    const stars = Array.from({ length: 85 }, () => ({
      x: (Math.random() - 0.5) * 2,
      y: Math.random() * 0.62,
      z: Math.random(),
      r: Math.random() * 1.4 + 0.4,
      phase: Math.random() * Math.PI * 2
    }));

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      innerCanvas.width = innerCanvas.offsetWidth * dpr;
      innerCanvas.height = innerCanvas.offsetHeight * dpr;
      outerCanvas.width = window.innerWidth;
      outerCanvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    let tick = 0;
    function renderFrame() {
      tick += 0.012;
      const w = innerCanvas.width;
      const h = innerCanvas.height;
      const pal = palettes[state.currentTheme] || palettes.cosmos;
      const horizonY = h * 0.62;
      const cx = w * 0.5;

      // 1. Космос и небо (выше горизонта)
      const skyGrad = iCtx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, pal.skyTop);
      skyGrad.addColorStop(1, pal.skyMid);
      iCtx.fillStyle = skyGrad;
      iCtx.fillRect(0, 0, w, horizonY);

      // Звёзды с лёгким дыханием приближения/отдаления
      const zoomPulse = 1 + Math.sin(tick * 0.7) * 0.06;
      stars.forEach(s => {
        const sx = cx + s.x * (w * 0.52) * zoomPulse;
        const sy = s.y * horizonY;
        const alpha = 0.35 + 0.55 * Math.sin(tick * 2 + s.phase);
        iCtx.fillStyle = `rgba(232, 238, 245, ${alpha.toFixed(2)})`;
        iCtx.beginPath();
        iCtx.arc(sx, sy, s.r, 0, Math.PI * 2);
        iCtx.fill();
      });

      // 2. Земля (ниже горизонта)
      const groundGrad = iCtx.createLinearGradient(0, horizonY, 0, h);
      groundGrad.addColorStop(0, pal.groundTop);
      groundGrad.addColorStop(1, pal.groundBot);
      iCtx.fillStyle = groundGrad;
      iCtx.fillRect(0, horizonY, w, h - horizonY);

      // Перспективные лучи земли
      iCtx.strokeStyle = pal.line;
      iCtx.lineWidth = 1;
      const rays = 12;
      for (let i = -rays; i <= rays; i++) {
        const spread = i / rays;
        iCtx.beginPath();
        iCtx.moveTo(cx + spread * (w * 0.06), horizonY);
        iCtx.lineTo(cx + spread * (w * 1.45), h);
        iCtx.stroke();
      }

      // Горизонтальные кольца перспективы (эффект одновременного приближения и отдаления)
      const flowIn = (tick * 0.35) % 1;
      const flowOut = (1 - (tick * 0.22) % 1);
      [flowIn, flowOut].forEach((offset, layerIdx) => {
        const steps = 7;
        for (let k = 0; k < steps; k++) {
          const t = (k + offset) / steps;
          const eased = Math.pow(t, 2.2);
          const y = horizonY + eased * (h - horizonY);
          iCtx.strokeStyle = pal.line;
          iCtx.globalAlpha = layerIdx === 0 ? 0.65 : 0.35;
          iCtx.beginPath();
          iCtx.moveTo(0, y);
          iCtx.lineTo(w, y);
          iCtx.stroke();
        }
      });
      iCtx.globalAlpha = 1;

      // 3. Свечение линии горизонта
      const glow = iCtx.createRadialGradient(cx, horizonY, 2, cx, horizonY, w * 0.65);
      glow.addColorStop(0, pal.horizon);
      glow.addColorStop(1, 'rgba(7, 11, 25, 0)');
      iCtx.globalAlpha = 0.24;
      iCtx.fillStyle = glow;
      iCtx.fillRect(0, horizonY - w * 0.25, w, w * 0.5);
      iCtx.globalAlpha = 1;

      // Внешний фон на широких экранах
      oCtx.fillStyle = '#03050c';
      oCtx.fillRect(0, 0, outerCanvas.width, outerCanvas.height);

      requestAnimationFrame(renderFrame);
    }

    requestAnimationFrame(renderFrame);
  }

  /* ========================================================================
     ИНИЦИАЛИЗАЦИЯ
     ======================================================================== */
  async function init() {
    initInfinityCanvases();

    // Кнопка «Эфир» в шапке: если уже в эфире — работает как Mute/Unmute
    navRadioBtn.addEventListener('click', () => {
      stopCardMedia();
      if (state.activeView === 'radio') {
        toggleRadioMute();
      } else {
        switchView('radio');
      }
    });

    // Кнопка «Плейлист» в шапке
    navPlaylistBtn.addEventListener('click', () => {
      state.playlistStep = 'eras';
      switchView('playlist');
    });

    // Нижние 5 кнопок
    dockBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        stopCardMedia();
        switchView(btn.dataset.tab);
      });
    });

    // Скрытый вход в тасовку Фаро по 5 нажатиям на заголовок BORA FM
    if (brandTitle) {
      brandTitle.addEventListener('click', () => {
        state.adminClicks += 1;
        clearTimeout(state.adminClickTimer);
        state.adminClickTimer = setTimeout(() => {
          state.adminClicks = 0;
        }, 1200);

        if (state.adminClicks >= 5) {
          state.adminClicks = 0;
          openAdminFaroModal();
        }
      });
    }

    await loadCatalog();
    switchView('radio');

    setInterval(() => {
      syncRadioStream(false);
      updateRadioUI();
    }, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
