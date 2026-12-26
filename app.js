/* ==========================================================================
   BORA FM — Главная логика (app.js)
   Собственный бесплатный 24/7 онлайн-эфир на JS + 3D-сцена бесконечности
   ========================================================================== */

(() => {
  'use strict';

  const SLASH = String.fromCharCode(47);
  const AUDIO_USER = 'deremult-sys';
  const AUDIO_BASE_URL = 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-audio' + SLASH;
  const MEDIA_BASE_URL = 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-media' + SLASH;
  const TG_HANDLE = 'feyksy';
  const TG_URL = 'https:' + SLASH + SLASH + 't.me' + SLASH + TG_HANDLE;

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

  const EXTRA_PLAYLIST_SECTIONS = [
    {
      key: 'gilgamesh',
      title: 'Эпос о Гильгамеше',
      subtitle: 'Древнейший литературный эпос',
      file: 'tracks-gilgamesh.json',
      theme: 'horizon',
      desc: 'Музыкальный цикл по мотивам шумеро-аккадского эпоса о царе Урука — в процессе записи и подготовки.'
    },
    {
      key: 'sport',
      title: 'Спорт',
      subtitle: 'Первые рекорды и олимпийские вершины • Раздел наполняется',
      theme: 'earth',
      desc: 'Истории первых чемпионов, легендарных стартов и мировых спортивных достижений — скоро в каталоге.'
    },
    {
      key: 'piter',
      title: 'Питер',
      subtitle: 'Первые страницы истории Санкт-Петербурга • Раздел наполняется',
      theme: 'sky',
      desc: 'Музыкальная хроника основателей, архитекторов и главных открытий Северной столицы — скоро в эфире.'
    },
    {
      key: 'dead_languages',
      title: 'Мёртвые языки',
      subtitle: 'Голоса древних цивилизаций • Раздел наполняется',
      theme: 'cosmos',
      desc: 'Композиции и реконструкции на шумерском, аккадском, древнеегипетском и других древних языках — скоро.'
    }
  ];

  const MEDIA_SECTIONS = [
    {
      key: 'hammurabi',
      title: 'Стела Хаммурапи (Столб)',
      subtitle: 'Месопотамия • Вавилония • XVIII в. до н. э.',
      file: 'media-mesopotamia.json',
      theme: 'horizon'
    }
  ];

  const MIX_SECTIONS = [
      {
      key: 'stories',
      title: 'Истории',
      file: 'mix-stories.json',
      theme: 'horizon',
      color: 'rgba(245, 176, 65, 0.22)',
      border: 'rgba(245, 176, 65, 0.65)'
    },
    {
      key: 'humor',
      title: 'Юмор',
      file: 'mix-humor.json',
      theme: 'humor',
      color: 'rgba(255, 107, 107, 0.28)',
      border: 'rgba(255, 217, 61, 0.85)'
    },

    {
      key: 'sad',
      title: 'Грусть',
      file: 'mix-sad.json',
      theme: 'sky',
      color: 'rgba(133, 193, 233, 0.20)',
      border: 'rgba(133, 193, 233, 0.62)'
    },
    {
      key: 'mix',
      title: 'Микс',
      file: 'mix-mix.json',
      theme: 'cosmos',
      color: 'rgba(162, 155, 254, 0.22)',
      border: 'rgba(162, 155, 254, 0.65)'
    },
         {
      key: 'books',
      title: 'Книги',
      file: 'mix-books.json',
      theme: 'books',
      color: 'rgba(212, 163, 89, 0.26)',
      border: 'rgba(245, 176, 65, 0.82)'
    },
{
      key: 'pereskaz',
      title: 'Пересказ',
      file: 'mix-pereskaz.json',
      theme: 'pereskaz',
      color: 'rgba(155, 89, 182, 0.28)',
      border: 'rgba(0, 245, 212, 0.78)'
    }
  ];

 const EXACT_FILE_OVERRIDES = {
    45: '45-religion.m4a',
    90: '090-henry-bessemer-converter.m4a',
    97: '097-johannes-gutenberg-printing-press.m4a',
    112: '112-ada-lovelace-first-algorithm.m4a',
    128: '128-аntuan-Lavuazye.m4a',
    129: '129-кarl-Linnei.m4a',
    130: '130-гilyam-Garvei.m4a',
    131: '131-вzheims-Hatton.m4a',
    136: '136-Ivan-pavlov.m4a',
    141: '141-chak-leger.m4a',
    147: '147-zhak-lv-kusto.m4a'
  };
  const state = {
    categories: [],
    extraTracks: {},
    allTracks: [],
    broadcastOrder: [],
    isMuted: true,
    activeView: 'radio',
    playlistStep: 'eras',
    selectedEraKey: null,
    selectedCategoryKey: null,
    selectedExtraKey: null,
    selectedTrack: null,
    currentLiveTrack: null,
    currentTheme: 'cosmos',
    skipOffsetSec: 0,
    adminClicks: 0,
    adminClickTimer: null,
    media: {
      sectionKey: 'hammurabi',
      cache: {},
      index: 0,
      isLoading: false,
      error: null,
      slideshowTimer: null
    },
    mix: {
      sectionKey: null,
      cache: {}
    }
  };

  let isRadioLoading = false;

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
    let clean = url.trim();
    if (clean.startsWith('http://') || clean.startsWith('https://')) return clean;

    clean = clean.toLowerCase();
    clean = clean.replace(/\.m4a\.m4a$/, '.m4a').replace(/_\.m4a$/, '.m4a').replace(/\.mp3$/, '.m4a');

    const numMatch = clean.match(/^(\d+)-(.+)$/);
    if (numMatch) {
      const trackNum = parseInt(numMatch[1], 10);
      if (EXACT_FILE_OVERRIDES[trackNum]) {
        return AUDIO_BASE_URL + EXACT_FILE_OVERRIDES[trackNum];
      }
      const paddedNum = String(trackNum).padStart(3, '0');
      clean = `${paddedNum}-${numMatch[2]}`;
    }

    return AUDIO_BASE_URL + clean;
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

    for (const extra of EXTRA_PLAYLIST_SECTIONS) {
      if (!extra.file) {
        state.extraTracks[extra.key] = [];
        continue;
      }
      let tracks = [];
      try {
        const res = await fetch(extra.file, { cache: 'no-cache' });
        if (res.ok) {
          tracks = safeParseJsonArray(await res.text());
        }
      } catch (_) {
        tracks = [];
      }
      state.extraTracks[extra.key] = tracks.map((t, idx) => ({
        ...t,
        id: t.id || idx + 1,
        category: t.category || extra.title,
        extraKey: extra.key,
        theme: extra.theme,
        durationSec: parseDurationSec(t.duration),
        fullAudioUrl: resolveAudioUrl(t.audioUrl)
      }));
    }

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

    const nowSec = Math.floor(Date.now() / 1000) + state.skipOffsetSec;
    let posInCycle = ((nowSec % totalCycleSec) + totalCycleSec) % totalCycleSec;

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
      isRadioLoading = false;
      radioAudio.pause();
      updateRadioUI();
    }
  }

  function stopCardMedia() {
    const cardAudio = document.getElementById('card-audio-player');
    const cardVideo = document.getElementById('card-video-player');
    const mixAudio = document.getElementById('mix-audio-player');
    if (cardAudio) {
      cardAudio.pause();
      cardAudio.removeAttribute('src');
      cardAudio.load();
    }
    if (cardVideo) {
      cardVideo.pause();
      cardVideo.removeAttribute('src');
      cardVideo.load();
    }
    if (mixAudio) {
      mixAudio.pause();
      mixAudio.removeAttribute('src');
      mixAudio.load();
    }
    if (window.BoraGameLuca) {
      window.BoraGameLuca.stop();
    }
  }

  function playRadioAtCurrentTime(live) {
    if (!live || state.isMuted) return;

    radioAudio.removeAttribute('crossorigin');
    const targetUrl = live.track.fullAudioUrl;

    const applySeekAndPlay = () => {
      const freshLive = getLiveBroadcastState() || live;
      try {
        if (isFinite(radioAudio.duration) && freshLive.elapsedSec < radioAudio.duration) {
          radioAudio.currentTime = freshLive.elapsedSec;
        }
      } catch (_) {}
      isRadioLoading = false;
      radioAudio.play().catch(() => {
        isRadioLoading = false;
      });
    };

    if (radioAudio.src !== targetUrl) {
      isRadioLoading = true;
      radioAudio.src = targetUrl;
      radioAudio.addEventListener('canplay', applySeekAndPlay, { once: true });
      radioAudio.load();
    } else if (radioAudio.readyState >= 2) {
      applySeekAndPlay();
    } else if (!isRadioLoading) {
      isRadioLoading = true;
      radioAudio.addEventListener('canplay', applySeekAndPlay, { once: true });
      radioAudio.load();
    }
  }

  radioAudio.addEventListener('error', () => {
    isRadioLoading = false;
    if (state.isMuted) return;

    const live = getLiveBroadcastState();
    if (!live) return;

    state.skipOffsetSec += (live.remainingSec + 1);
    const nextLive = getLiveBroadcastState();
    if (nextLive) {
      updateRadioUI();
      playRadioAtCurrentTime(nextLive);
    }
  });

  radioAudio.addEventListener('ended', () => {
    isRadioLoading = false;
    if (state.isMuted) return;
    const live = getLiveBroadcastState();
    if (live && live.remainingSec > 1 && live.remainingSec < 25) {
      state.skipOffsetSec += live.remainingSec;
    }
    syncRadioStream(true);
    updateRadioUI();
  });

  function syncRadioStream(forceSeek = false) {
    const live = getLiveBroadcastState();
    if (!live) return;

    const prevId = state.currentLiveTrack ? `${state.currentLiveTrack.categoryKey}_${state.currentLiveTrack.id}` : '';
    const currId = `${live.track.categoryKey}_${live.track.id}`;
    state.currentLiveTrack = live.track;

    if (state.activeView === 'radio') {
      state.currentTheme = live.track.theme || 'cosmos';
    }

    if (state.isMuted) {
      if (!radioAudio.paused) radioAudio.pause();
      return;
    }

    if (isRadioLoading && !forceSeek) return;

    if (prevId !== currId || forceSeek) {
      playRadioAtCurrentTime(live);
    } else if (radioAudio.readyState >= 2 && Math.abs(radioAudio.currentTime - live.elapsedSec) > 4) {
      playRadioAtCurrentTime(live);
    } else if (radioAudio.paused && radioAudio.readyState >= 2 && !radioAudio.seeking) {
      radioAudio.play().catch(() => {});
    }
  }

  function toggleRadioMute() {
    stopCardMedia();
    state.isMuted = !state.isMuted;

    if (state.isMuted) {
      isRadioLoading = false;
      radioAudio.pause();
    } else {
      const live = getLiveBroadcastState();
      playRadioAtCurrentTime(live);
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
    if (viewName !== 'games' && window.BoraGameLuca) {
      window.BoraGameLuca.stop();
    }
    if (viewName !== 'media' && state.media.slideshowTimer) {
      clearInterval(state.media.slideshowTimer);
      state.media.slideshowTimer = null;
    }

    state.activeView = viewName;
    setActiveNavHighlight();

    if (viewName === 'games' || viewName === 'shara' || viewName === 'mix') {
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
      state.currentTheme = 'earth';
      if (window.BoraGameLuca) {
        window.BoraGameLuca.mount(stageContent);
      } else {
        renderStubView('Игры Bora FM', 'Подключите файл game-luca.js для запуска игры.');
      }
    } else if (viewName === 'media') {
      const sec = getActiveMediaSection();
      state.currentTheme = sec?.theme || 'horizon';
      renderMediaView();
    } else if (viewName === 'shara' || viewName === 'mix') {
      state.mix.sectionKey = null;
      state.currentTheme = 'cosmos';
      renderMixView();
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
    view.style.justifyContent = 'space-between';

    const badge = el('button', 'live-badge');
    badge.id = 'radio-trigger-btn';
    badge.style.cursor = 'pointer';
    badge.setAttribute('aria-label', 'Приглушить или включить звук эфира');
    badge.addEventListener('click', toggleRadioMute);

    const dot = el('span', `live-dot ${state.isMuted ? 'muted' : ''}`);
    dot.id = 'live-dot';
    const statusText = el('span', '', state.isMuted ? 'Эфир без звука • Нажмите' : 'Прямой эфир 24/7');
    statusText.id = 'live-status-text';
    badge.append(dot, statusText);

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
    view.append(badge, card);
    stageContent.appendChild(view);
  }

  function updateRadioUI() {
    const live = getLiveBroadcastState();
    if (!live) return;

    if (state.activeView === 'media') {
      const mDot = document.getElementById('media-live-dot');
      const mText = document.getElementById('media-live-text');
      if (mDot) mDot.className = `live-dot ${state.isMuted ? 'muted' : ''}`;
      if (mText) {
        const prefix = state.isMuted ? 'Эфир без звука • Включить' : 'Эфир 24/7 • Приглушить';
        mText.textContent = `${prefix} • ${live.track.title}`;
      }
      return;
    }

    if (state.activeView !== 'radio') return;

    const dot = document.getElementById('live-dot');
    const statusText = document.getElementById('live-status-text');
    const catEl = document.getElementById('live-track-cat');
    const titleEl = document.getElementById('live-track-title');
    const fillEl = document.getElementById('live-progress-fill');
    const elapsedEl = document.getElementById('live-time-elapsed');
    const totalEl = document.getElementById('live-time-total');

    if (dot) dot.className = `live-dot ${state.isMuted ? 'muted' : ''}`;
    if (statusText) statusText.textContent = state.isMuted ? 'Эфир без звука • Нажмите' : 'Прямой эфир 24/7';
    if (catEl) catEl.textContent = `${live.track.category} • ${live.track.year || ''}`;
    if (titleEl) titleEl.textContent = live.track.title;
    if (fillEl) fillEl.style.width = `${live.progressPct.toFixed(1)}%`;
    if (elapsedEl) elapsedEl.textContent = formatTime(live.elapsedSec);
    if (totalEl) totalEl.textContent = live.track.duration;
  }

  /* ========================================================================
     НОТНЫЙ ПЛЕЙЛИСТ: Эпохи + 4 новых раздела -> Направления -> Партитура
     ======================================================================== */
  function renderPlaylistView() {
    if (state.playlistStep === 'eras') {
      renderStaffEras();
    } else if (state.playlistStep === 'categories') {
      renderStaffDirections();
    } else if (state.playlistStep === 'tracks') {
      renderScoreList();
    } else if (state.playlistStep === 'extra_tracks') {
      renderExtraScoreList();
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
        state.selectedExtraKey = null;
        state.playlistStep = 'categories';
        renderPlaylistView();
      });

      staff.appendChild(btn);
    });

    EXTRA_PLAYLIST_SECTIONS.forEach(sec => {
      const extraList = state.extraTracks[sec.key] || [];
      const btn = el('button', 'staff-node');
      const head = el('span', 'note-head');
      const title = el('div', 'staff-node-title', sec.title);
      const metaText = extraList.length ? `${sec.subtitle} • ${extraList.length} треков` : sec.subtitle;
      const meta = el('div', 'staff-node-meta', metaText);
      btn.append(head, title, meta);

      btn.addEventListener('click', () => {
        state.selectedExtraKey = sec.key;
        if (extraList.length) {
          state.playlistStep = 'extra_tracks';
          renderPlaylistView();
        } else {
          renderExtraSectionStub(sec);
        }
      });

      staff.appendChild(btn);
    });

    stageContent.append(header, staff);
  }
  function renderExtraSectionStub(sec) {
    clearStage();
    state.currentTheme = sec.theme || 'horizon';

    const header = el('div', 'playlist-header');
    const backBtn = el('button', 'playlist-back-btn', '← Эпохи');
    backBtn.addEventListener('click', () => {
      state.selectedExtraKey = null;
      state.playlistStep = 'eras';
      renderPlaylistView();
    });
    const crumb = el('span', 'playlist-breadcrumb', sec.title);
    header.append(backBtn, crumb);

    const stub = el('div', 'stub-box');
    stub.append(el('h2', '', sec.title), el('p', '', sec.desc));

    stageContent.append(header, stub);
  }

  function renderExtraScoreList() {
    clearStage();
    const sec = EXTRA_PLAYLIST_SECTIONS.find(s => s.key === state.selectedExtraKey);
    if (!sec) {
      state.playlistStep = 'eras';
      renderStaffEras();
      return;
    }

    state.currentTheme = sec.theme || 'horizon';

    const header = el('div', 'playlist-header');
    const backBtn = el('button', 'playlist-back-btn', '← Эпохи');
    backBtn.addEventListener('click', () => {
      state.selectedExtraKey = null;
      state.playlistStep = 'eras';
      renderPlaylistView();
    });
    const crumb = el('span', 'playlist-breadcrumb', sec.title);
    header.append(backBtn, crumb);

    const tracks = state.extraTracks[sec.key] || [];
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
      state.playlistStep = state.selectedExtraKey ? 'extra_tracks' : 'tracks';
      renderPlaylistView();
      return;
    }

    state.currentTheme = track.theme || 'cosmos';

    const header = el('div', 'playlist-header');
    const backBtn = el('button', 'playlist-back-btn', '← Партитура');
    backBtn.addEventListener('click', () => {
      stopCardMedia();
      state.playlistStep = track.extraKey ? 'extra_tracks' : 'tracks';
      renderPlaylistView();
    });
    const crumb = el('span', 'playlist-breadcrumb', track.category);
    header.append(backBtn, crumb);

    const card = el('div', 'song-card');
        card.style.cssText = 'opacity:1 !important;visibility:visible !important;display:flex !important;flex-direction:column;gap:10px;position:relative;z-index:5;';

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

  const slug = (track.audioUrl || '').replace(/\.m4a$/i, '').split('-')[0].toLowerCase() || String(track.id);
  const shareUrl = `${window.location.origin}${window.location.pathname}?track=${encodeURIComponent(slug)}`;

  const shareBtn = el('button', 'admin-btn', 'Скопировать ссылку на песню');
  shareBtn.style.marginTop = '12px';
  shareBtn.addEventListener('click', () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl);
      }
    } catch (_) {}
    shareBtn.textContent = 'Ссылка скопирована ✓';
    setTimeout(() => {
      shareBtn.textContent = 'Скопировать ссылку на песню';
    }, 2000);
  });

  card.append(meta, title, mediaBox, desc, shareBtn);
      stageContent.append(header, card);

  try {
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `?track=${encodeURIComponent(slug)}`);
    }
  } catch (_) {}
}



  /* ========================================================================
     ТИХИЕ РАЗДЕЛЫ: «ЗНАЙ» И «ЗАКАЗ»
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
      'Правовая информация: Все аудиовизуальные произведения, тексты, фонограммы и описания на сайте bora-fm.ru являются объектами авторского и смежных прав (Часть IV ГК РФ, ст. 1259, 1270, 1301, 1311). Прослушивание на сайте разрешено исключительно для личного некоммерческого использования. Любое скачивание, копирование, ретрансляция, а также публичное исполнение (фоновое озвучивание кафе, баров, магазинов, музеев, клубов и иных коммерческих пространств) без прямого лицензионного договора с правообладателем запрещены и влекут гражданско-правовую (компенсация до 5 000 000 ₽), административную (ст. 7.12 КоАП РФ) и уголовную (ст. 146 УК РФ) ответственность. По вопросам коммерческой лицензии для бизнеса (без отчислений в РАО и ВОИС) обращайтесь к автору.'
    );


    const link = el('a', 'action-link-btn', 'Связаться с автором: @' + TG_HANDLE);
    link.href = TG_URL;
    link.target = '_blank';
    link.rel = 'noopener';

    panel.append(h2, p1, h3, ul, legal, link);
    stageContent.appendChild(panel);
  }

  function renderOrderView() {
    clearStage();
    const panel = el('div', 'info-panel');

    const h2 = el('h2', '', 'Заказ и сотрудничество');
    const p1 = el('p', '', 'Предложите героя или историческое событие для новых выпусков Bora FM либо свяжитесь с автором по вопросам сотрудничества и создания персональной композиции.');

    const ul = document.createElement('ul');
    ul.append(
      el('li', '', 'Предложить тему в каталог «Самые первые в истории»'),
      el('li', '', 'Заказать персональную песню о событии или человеке'),
      el('li', '', 'Обсудить сотрудничество и информационное партнёрство')
    );

    const note = el(
      'div',
      'legal-box',
      'Сайт bora-fm.ru не собирает и не обрабатывает персональные данные посетителей. Все заявки и предложения принимаются напрямую в личных сообщениях Telegram.'
    );

    const tgDirect = el('a', 'action-link-btn', 'Написать автору в Telegram (@' + TG_HANDLE + ')');
    tgDirect.href = TG_URL;
    tgDirect.target = '_blank';
    tgDirect.rel = 'noopener';

    panel.append(h2, p1, ul, note, tgDirect);
    stageContent.appendChild(panel);
  }

  function renderStubView(title, desc) {
    clearStage();
    const stub = el('div', 'stub-box');
    stub.append(el('h2', '', title), el('p', '', desc));
    stageContent.appendChild(stub);
  }

  /* ========================================================================
     РАЗДЕЛ «МЕДИА»: РАСШИРЯЕМЫЙ КАТАЛОГ ФОТО (BORA-MEDIA)
     ======================================================================== */
  function getActiveMediaSection() {
    return MEDIA_SECTIONS.find(s => s.key === state.media.sectionKey) || MEDIA_SECTIONS[0];
  }

  function getActiveMediaItems() {
    const sec = getActiveMediaSection();
    return sec ? (state.media.cache[sec.key] || []) : [];
  }

  async function loadMediaSection(sectionKey) {
    const sec = MEDIA_SECTIONS.find(s => s.key === sectionKey) || MEDIA_SECTIONS[0];
    if (!sec) return;
    if (state.media.cache[sec.key]?.length || state.media.isLoading) return;

    state.media.isLoading = true;
    state.media.error = null;

    try {
      const res = await fetch(sec.file, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`Не удалось загрузить каталог ${sec.file}`);
      const list = safeParseJsonArray(await res.text());

      const items = list.map(entry => {
        const fullUrl = entry.file.startsWith('http') ? entry.file : MEDIA_BASE_URL + entry.file;
        return {
          title: entry.title || sec.title,
          objectDate: entry.date || '',
          medium: entry.material || '',
          primaryImageSmall: fullUrl,
          primaryImage: fullUrl
        };
      });

      if (!items.length) throw new Error('Раздел пока наполняется');

      state.media.cache[sec.key] = items;
      state.media.index = 0;
    } catch (err) {
      state.media.error = err.message || 'Ошибка загрузки экспонатов';
    } finally {
      state.media.isLoading = false;
      if (state.activeView === 'media') renderMediaView();
    }
  }

  function selectMediaSection(sectionKey) {
    if (state.media.slideshowTimer) {
      clearInterval(state.media.slideshowTimer);
      state.media.slideshowTimer = null;
    }
    state.media.sectionKey = sectionKey;
    state.media.index = 0;
    state.media.error = null;
    const sec = getActiveMediaSection();
    if (sec?.theme) state.currentTheme = sec.theme;
    renderMediaView();
  }

  function stepMedia(delta) {
    const len = getActiveMediaItems().length;
    if (!len) return;
    state.media.index = (state.media.index + delta + len) % len;
    renderMediaView();
  }

  function shuffleMediaItems() {
    const sec = getActiveMediaSection();
    const arr = [...getActiveMediaItems()];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (sec) state.media.cache[sec.key] = arr;
    state.media.index = 0;
    renderMediaView();
  }

  function toggleMediaSlideshow() {
    if (state.media.slideshowTimer) {
      clearInterval(state.media.slideshowTimer);
      state.media.slideshowTimer = null;
    } else {
      state.media.slideshowTimer = setInterval(() => {
        if (state.activeView !== 'media') {
          clearInterval(state.media.slideshowTimer);
          state.media.slideshowTimer = null;
          return;
        }
        stepMedia(1);
      }, 8000);
    }
    renderMediaView();
  }

  function renderMediaView() {
    clearStage();
    const sec = getActiveMediaSection();
    const items = getActiveMediaItems();

    const wrap = el('div', 'media-view');
    wrap.style.cssText = 'display:flex;flex-direction:column;justify-content:space-between;height:100%;gap:8px;';

    const topCol = el('div', 'media-top-col');
    topCol.style.cssText = 'display:flex;flex-direction:column;gap:6px;align-items:center;width:100%;';

    const live = getLiveBroadcastState();
    const radioBar = el('button', 'live-badge');
    radioBar.style.cssText = 'cursor:pointer;width:100%;max-width:560px;justify-content:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
    radioBar.addEventListener('click', toggleRadioMute);

    const mDot = el('span', `live-dot ${state.isMuted ? 'muted' : ''}`);
    mDot.id = 'media-live-dot';
    const prefix = state.isMuted ? 'Эфир без звука • Включить' : 'Эфир 24/7 • Приглушить';
    const trackLabel = live ? ` • ${live.track.title}` : '';
    const mText = el('span', '', `${prefix}${trackLabel}`);
    mText.id = 'media-live-text';
    mText.style.cssText = 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
    radioBar.append(mDot, mText);
    topCol.appendChild(radioBar);

    if (MEDIA_SECTIONS.length > 1) {
      const tabsRow = el('div', 'media-sections-bar');
      tabsRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;justify-content:center;';
      MEDIA_SECTIONS.forEach(s => {
        const tab = el('button', 'admin-btn', s.title);
        if (s.key === sec.key) {
          tab.style.borderColor = '#F5B041';
          tab.style.color = '#FFE599';
        }
        tab.addEventListener('click', () => selectMediaSection(s.key));
        tabsRow.appendChild(tab);
      });
      topCol.appendChild(tabsRow);
    }

    wrap.appendChild(topCol);

    if (!items.length) {
      const box = el('div', 'stub-box');
      if (state.media.error) {
        const retryBtn = el('button', 'admin-btn', 'Повторить загрузку');
        retryBtn.style.marginTop = '10px';
        retryBtn.addEventListener('click', () => {
          state.media.error = null;
          loadMediaSection(sec.key);
          renderMediaView();
        });
        box.append(el('h2', '', `${sec.title} • Архив Bora FM`), el('p', '', state.media.error), retryBtn);
      } else {
        box.append(el('h2', '', sec.title), el('p', '', `Загрузка экспонатов раздела «${sec.title}»...`));
        loadMediaSection(sec.key);
      }
      wrap.appendChild(box);
      stageContent.appendChild(wrap);
      return;
    }

    const item = items[state.media.index];
    const thumbUrl = item.primaryImageSmall || item.primaryImage;
    const fullUrl = item.primaryImage || item.primaryImageSmall;

    const centerZone = el('div', 'media-center-zone');
    centerZone.style.cssText = 'flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:0;padding:4px 0;';

    const frame = el('a', 'media-art-frame');
    frame.href = fullUrl;
    frame.target = '_blank';
    frame.rel = 'noopener noreferrer';
    frame.title = 'Открыть оригинал в полном разрешении в новой вкладке';
    frame.style.cssText = 'display:flex;align-items:center;justify-content:center;max-height:46vh;max-width:92%;border-radius:14px;overflow:hidden;border:1px solid rgba(245,176,65,0.42);background:rgba(5,8,20,0.72);box-shadow:0 12px 36px rgba(0,0,0,0.65);cursor:zoom-in;transition:transform 0.2s ease;';

    const img = document.createElement('img');
    img.src = thumbUrl;
    img.alt = item.title || sec.title;
    img.style.cssText = 'max-height:45vh;max-width:100%;width:auto;height:auto;object-fit:contain;display:block;';
    frame.appendChild(img);

    let touchStartX = 0;
    frame.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    frame.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 42) {
        e.preventDefault();
        stepMedia(dx < 0 ? 1 : -1);
      }
    });

    centerZone.appendChild(frame);
    wrap.appendChild(centerZone);

    const bottomZone = el('div', 'media-bottom-zone');
    bottomZone.style.cssText = 'background:rgba(7,12,28,0.82);backdrop-filter:blur(8px);border:1px solid rgba(133,193,233,0.22);border-radius:14px;padding:10px 14px;max-width:640px;width:100%;margin:0 auto;text-align:center;';

    const headerTag = el(
      'div',
      'radio-cycle-label',
      `${sec.title} • Экспонат ${state.media.index + 1} из ${items.length} • Архив Bora FM`
    );
    const titleEl = el('div', 'radio-track-title', item.title || 'Без названия');
    titleEl.style.cssText = 'font-size:1.02rem;margin:3px 0;';

    const metaParts = [item.objectDate, item.medium].filter(Boolean);
    const metaEl = el('div', 'staff-node-meta', metaParts.join(' • ') || sec.subtitle);
    metaEl.style.marginBottom = '8px';

    const controls = el('div', 'media-controls');
    controls.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;justify-content:center;';

    const prevBtn = el('button', 'admin-btn', '← Назад');
    prevBtn.addEventListener('click', () => stepMedia(-1));

    const nextBtn = el('button', 'admin-btn', 'Вперёд →');
    nextBtn.addEventListener('click', () => stepMedia(1));

    const slideBtn = el(
      'button',
      'admin-btn',
      state.media.slideshowTimer ? '⏸ Пауза (8с)' : '▶ Слайд-шоу'
    );
    if (state.media.slideshowTimer) {
      slideBtn.style.borderColor = '#F5B041';
      slideBtn.style.color = '#FFE599';
    }
    slideBtn.addEventListener('click', toggleMediaSlideshow);

    const shuffleBtn = el('button', 'admin-btn', 'Перемешать');
    shuffleBtn.addEventListener('click', shuffleMediaItems);

    controls.append(prevBtn, nextBtn, slideBtn, shuffleBtn);
    bottomZone.append(headerTag, titleEl, metaEl, controls);
    wrap.appendChild(bottomZone);

    stageContent.appendChild(wrap);
  }

  /* ========================================================================
     РАЗДЕЛ «МИКС»: 4 ПОСТОЯННЫХ КРУГА (ИСТОРИИ, ЮМОР, ГРУСТЬ, МИКС)
     ======================================================================== */
  async function openMixSection(sec) {
    state.mix.sectionKey = sec.key;
    state.currentTheme = sec.theme || 'cosmos';

    if (!state.mix.cache[sec.key]) {
      try {
        const res = await fetch(sec.file, { cache: 'no-cache' });
        if (res.ok) {
          const raw = safeParseJsonArray(await res.text());
          state.mix.cache[sec.key] = raw.map((t, idx) => ({
            ...t,
            id: t.id || idx + 1,
            fullAudioUrl: resolveAudioUrl(t.audioUrl || t.file || '')
          }));
        } else {
          state.mix.cache[sec.key] = [];
        }
      } catch (_) {
        state.mix.cache[sec.key] = [];
      }
    }

    renderMixView();
  }

    function launchHumorConfetti(container) {
    const emojis = ['😂', '🤣', '🔥', '🐶', '🎉', '😆', '✨'];
    for (let i = 0; i < 18; i++) {
      const spark = el('span', '', emojis[Math.floor(Math.random() * emojis.length)]);
      const left = 15 + Math.random() * 70;
      const drift = (Math.random() - 0.5) * 140;
      spark.style.cssText = `position:absolute;left:${left}%;bottom:60px;font-size:${20 + Math.random() * 14}px;pointer-events:none;z-index:20;transition:transform 1.1s cubic-bezier(.16,.84,.44,1), opacity 1.1s ease;opacity:1;`;
      container.appendChild(spark);
      requestAnimationFrame(() => {
        spark.style.transform = `translate(${drift}px, -${140 + Math.random() * 140}px) rotate(${(Math.random() - 0.5) * 180}deg)`;
        spark.style.opacity = '0';
      });
      setTimeout(() => spark.remove(), 1150);
    }
  }

    function mountBookHourglass(canvas, audioEl) {
    const ctx = canvas.getContext('2d');
    const glyphs = ['A', 'Ω', 'M', 'S', 'L', 'W', 'F', 'R', 'é', 'ç', 'ü', 'ã', '✦', '§', '∞'];
    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vy: -(0.22 + Math.random() * 0.45),
      vx: (Math.random() - 0.5) * 0.3,
      char: glyphs[Math.floor(Math.random() * glyphs.length)],
      size: 11 + Math.floor(Math.random() * 9),
      phase: Math.random() * Math.PI * 2
    }));

    const grains = Array.from({ length: 45 }, () => ({
      t: Math.random(),
      offset: (Math.random() - 0.5) * 3.5,
      speed: 0.012 + Math.random() * 0.014
    }));

    let rafId = null;
    const start = performance.now();

    function draw(now) {
      if (!document.body.contains(canvas)) return;
      const t = (now - start) / 1000;
      const w = canvas.width;
      const h = canvas.height;
      const cx = w * 0.5;
      const cy = h * 0.5;

      ctx.clearRect(0, 0, w, h);

      // Мягкое неоновое ореольное свечение за часами
      const bgGlow = ctx.createRadialGradient(cx, cy, 8, cx, cy, h * 0.48);
      bgGlow.addColorStop(0, 'rgba(255, 200, 87, 0.22)');
      bgGlow.addColorStop(0.55, 'rgba(0, 245, 212, 0.08)');
      bgGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, w, h);

      // Парящие неоновые буквы вокруг часов
      particles.forEach(p => {
        p.y += p.vy;
        p.x += p.vx + Math.sin(t * 1.4 + p.phase) * 0.18;
        if (p.y < -16) {
          p.y = h + 12;
          p.x = Math.random() * w;
        }
        const alpha = 0.28 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.2 + p.phase));
        ctx.font = `600 ${p.size}px Georgia, serif`;
        ctx.fillStyle = p.size % 2 === 0
          ? `rgba(255, 217, 102, ${alpha.toFixed(2)})`
          : `rgba(94, 242, 214, ${alpha.toFixed(2)})`;
        ctx.fillText(p.char, p.x, p.y);
      });

      // Прогресс песка (связан с прогрессом аудио или плавным циклом)
      let progress = (t * 0.04) % 1;
      if (audioEl && audioEl.duration && !Number.isNaN(audioEl.duration) && audioEl.duration > 0) {
        progress = Math.min(0.95, Math.max(0.08, audioEl.currentTime / audioEl.duration));
      } else {
        progress = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.35));
      }

      const glassTop = cy - 68;
      const glassBot = cy + 68;
      const halfW = 46;

      // Верхний неоновый песок
      const topLevel = glassTop + progress * 56;
      if (topLevel < cy - 4) {
        const ratio = (cy - topLevel) / 68;
        const curW = halfW * ratio;
        const topSand = ctx.createLinearGradient(0, topLevel, 0, cy);
        topSand.addColorStop(0, '#FFF1A8');
        topSand.addColorStop(1, '#FF9F1C');
        ctx.fillStyle = topSand;
        ctx.beginPath();
        ctx.moveTo(cx - curW, topLevel);
        ctx.lineTo(cx + curW, topLevel);
        ctx.lineTo(cx + 2, cy - 2);
        ctx.lineTo(cx - 2, cy - 2);
        ctx.closePath();
        ctx.fill();
      }

      // Нижний неоновый песок (горка)
      const botHeight = progress * 58;
      const botTop = glassBot - botHeight;
      const botW = Math.min(halfW - 3, 10 + progress * 38);
      const botSand = ctx.createLinearGradient(0, botTop, 0, glassBot);
      botSand.addColorStop(0, '#FFD166');
      botSand.addColorStop(1, '#F77F00');
      ctx.fillStyle = botSand;
      ctx.beginPath();
      ctx.moveTo(cx - halfW + 2, glassBot);
      ctx.quadraticCurveTo(cx, botTop - 8, cx + halfW - 2, glassBot);
      ctx.closePath();
      ctx.fill();

      // Струйка и искры пересыпающегося неонового песка
      ctx.strokeStyle = 'rgba(255, 232, 133, 0.9)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, botTop);
      ctx.stroke();

      grains.forEach(g => {
        g.t = (g.t + g.speed) % 1;
        const gy = cy + g.t * Math.max(12, botTop - cy);
        const gx = cx + Math.sin(g.t * 12 + g.offset) * 1.8;
        ctx.fillStyle = '#FFF8D6';
        ctx.fillRect(gx, gy, 1.8, 1.8);
      });

      // Стеклянный контур песочных часов с неоновой обводкой
      ctx.save();
      ctx.shadowColor = 'rgba(255, 209, 102, 0.75)';
      ctx.shadowBlur = 12;
      ctx.strokeStyle = '#FFE89E';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx - halfW, glassTop);
      ctx.lineTo(cx + halfW, glassTop);
      ctx.bezierCurveTo(cx + halfW, cy - 22, cx + 5, cy - 10, cx + 4, cy);
      ctx.bezierCurveTo(cx + 5, cy + 10, cx + halfW, cy + 22, cx + halfW, glassBot);
      ctx.lineTo(cx - halfW, glassBot);
      ctx.bezierCurveTo(cx - halfW, cy + 22, cx - 5, cy + 10, cx - 4, cy);
      ctx.bezierCurveTo(cx - 5, cy - 10, cx - halfW, cy - 22, cx - halfW, glassTop);
      ctx.stroke();

      // Верхняя и нижняя крышки часов
      ctx.fillStyle = '#F5B041';
      ctx.fillRect(cx - halfW - 6, glassTop - 5, (halfW + 6) * 2, 5);
      ctx.fillRect(cx - halfW - 6, glassBot, (halfW + 6) * 2, 5);
      ctx.restore();

      rafId = requestAnimationFrame(draw);
    }

    rafId = requestAnimationFrame(draw);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }

  function renderMixView() {
    clearStage();
    if (state.mix.slideTimer) {
      clearInterval(state.mix.slideTimer);
      state.mix.slideTimer = null;
    }

    if (!state.mix.sectionKey) {
      state.mix.selectedItemId = null;
      const wrap = el('div', 'mix-hub');
      wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:18px;';

      const label = el('div', 'playlist-breadcrumb', 'Микс • Выберите настроение');
      const grid = el('div', 'mix-circles-grid');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(2, minmax(126px, 148px));gap:18px;justify-content:center;align-items:center;';

      MIX_SECTIONS.forEach(sec => {
        const circle = el('button', 'mix-circle-btn');
        circle.style.cssText = `width:136px;height:136px;border-radius:50%;border:1.5px solid ${sec.border};background:radial-gradient(circle at 30% 30%, ${sec.color}, rgba(7,12,28,0.86));box-shadow:0 10px 28px rgba(0,0,0,0.55);color:#F4F7FB;font-family:inherit;font-size:1.05rem;font-weight:700;letter-spacing:0.03em;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;transition:transform 0.18s ease, box-shadow 0.18s ease;`;

        const titleSpan = el('span', '', sec.title);
                const subText = sec.key === 'humor' ? 'Видео и шоу'
          : (sec.key === 'books' ? '6 разборов'
          : (sec.key === 'stories' ? '5 выпусков'
          : (sec.key === 'pereskaz' ? 'Сказки и рок-опера' : 'Скоро')));


        const subSpan = el('span', '', subText);
        subSpan.style.cssText = 'font-size:0.72rem;font-weight:400;opacity:0.82;letter-spacing:0.04em;';

        circle.append(titleSpan, subSpan);
        circle.addEventListener('click', () => {
          state.mix.selectedItemId = null;
          openMixSection(sec);
        });
        grid.appendChild(circle);
      });

      wrap.append(label, grid);
      stageContent.appendChild(wrap);
      return;
    }

    const sec = MIX_SECTIONS.find(s => s.key === state.mix.sectionKey) || MIX_SECTIONS[0];
    const tracks = state.mix.cache[sec.key] || [];
    const isHumor = sec.key === 'humor';
    const isBooks = sec.key === 'books';

    // ОТДЕЛЬНЫЙ ПОЛНОЭКРАННЫЙ РЕЖИМ ДЛЯ КАЖДОЙ КНИГИ
    if (isBooks) {
      if (!tracks.length) {
        const header = el('div', 'playlist-header');
        const backBtn = el('button', 'playlist-back-btn', '← Круги');
        backBtn.addEventListener('click', () => {
          state.mix.sectionKey = null;
          state.currentTheme = 'cosmos';
          renderMixView();
        });
        header.append(backBtn, el('span', 'playlist-breadcrumb', 'Микс • Книги'));
        const stub = el('div', 'stub-box');
        stub.append(el('h2', '', 'Книги'), el('p', '', 'Загружаем библиотеку...'));
        stageContent.append(header, stub);
        return;
      }

      // Экран 2: открыта конкретная книга
      if (state.mix.selectedItemId) {
        const idx = tracks.findIndex(t => t.id === state.mix.selectedItemId);
        const book = idx >= 0 ? tracks[idx] : tracks[0];

        const header = el('div', 'playlist-header');
        const backBtn = el('button', 'playlist-back-btn', '← Книги');
        backBtn.addEventListener('click', () => {
          stopCardMedia();
          state.mix.selectedItemId = null;
          renderMixView();
        });
        const crumb = el('span', 'playlist-breadcrumb', `Книга ${idx + 1} из ${tracks.length}`);
        header.append(backBtn, crumb);

        const card = el('div', 'song-card');
        card.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;background:rgba(22,12,34,0.82);border:1.5px solid rgba(245,176,65,0.55);border-radius:18px;padding:14px;box-shadow:0 14px 36px rgba(0,0,0,0.65);';

        const title = el('h2', 'song-card-title', book.title);
        title.style.cssText = 'text-align:center;margin:0;font-size:1.08rem;color:#FFF3D1;';

        const meta = el('div', 'staff-node-meta', book.genre || '');
        meta.style.cssText = 'text-align:center;color:#F5B041;opacity:0.9;';

        // Центральный экран: песочные часы с неоновым песком и парящими буквами
        const canvas = document.createElement('canvas');
        canvas.width = 280;
        canvas.height = 185;
        canvas.style.cssText = 'width:100%;max-width:280px;height:185px;border-radius:14px;background:radial-gradient(circle at center, rgba(45,22,64,0.7), rgba(10,6,20,0.9));border:1px solid rgba(255,217,102,0.28);';

        const audio = document.createElement('audio');
        audio.id = 'mix-audio-player';
        audio.src = book.fullAudioUrl;
        audio.controls = true;
        audio.preload = 'metadata';
        audio.style.cssText = 'width:100%;height:38px;margin-top:2px;';
        audio.addEventListener('play', muteRadioForExternalMedia);

        const desc = el('div', 'song-card-desc', book.fact || '');
        desc.style.cssText = 'font-size:0.85rem;line-height:1.45;opacity:0.94;text-align:left;';

        card.append(title, meta, canvas, audio, desc);

        const navRow = el('div', 'card-nav-row');
        const prevBtn = el('button', 'ghost-btn', '← Предыдущая');
        const nextBtn = el('button', 'ghost-btn', 'Следующая →');
        prevBtn.disabled = idx <= 0;
        nextBtn.disabled = idx >= tracks.length - 1;

        prevBtn.addEventListener('click', () => {
          if (idx > 0) {
            stopCardMedia();
            state.mix.selectedItemId = tracks[idx - 1].id;
            renderMixView();
          }
        });
        nextBtn.addEventListener('click', () => {
          if (idx < tracks.length - 1) {
            stopCardMedia();
            state.mix.selectedItemId = tracks[idx + 1].id;
            renderMixView();
          }
        });

        navRow.append(prevBtn, nextBtn);
        stageContent.append(header, card, navRow);

        mountBookHourglass(canvas, audio);
        audio.play().catch(() => {});
        return;
      }

      // Экран 1: полка выбора из 6 книг
      const header = el('div', 'playlist-header');
      const backBtn = el('button', 'playlist-back-btn', '← Круги');
      backBtn.addEventListener('click', () => {
        stopCardMedia();
        state.mix.sectionKey = null;
        state.currentTheme = 'cosmos';
        renderMixView();
      });
      header.append(backBtn, el('span', 'playlist-breadcrumb', 'Микс • Выберите книгу'));

      const list = el('div', 'score-list');
      tracks.forEach((t, idx) => {
        const row = el('button', 'score-row');
        const num = el('span', 'score-num', String(idx + 1).padStart(2, '0'));
        const info = el('div', 'score-info');
        info.append(
          el('div', 'score-title', t.title || `Книга ${idx + 1}`),
          el('div', 'staff-node-meta', t.genre || '')
        );
        const dur = el('span', 'score-dur', t.duration || '');
        row.append(num, info, dur);
        row.addEventListener('click', () => {
          state.mix.selectedItemId = t.id;
          renderMixView();
        });
        list.appendChild(row);
      });

      stageContent.append(header, list);
      return;
    }
    const isStories = sec.key === 'stories';

    if (isStories) {
      if (!tracks.length) {
        const header = el('div', 'playlist-header');
        const backBtn = el('button', 'playlist-back-btn', '← Круги');
        backBtn.addEventListener('click', () => {
          state.mix.sectionKey = null;
          state.currentTheme = 'cosmos';
          renderMixView();
        });
        header.append(backBtn, el('span', 'playlist-breadcrumb', 'Микс • Истории'));
        const stub = el('div', 'stub-box');
        stub.append(el('h2', '', 'Истории'), el('p', '', 'Загружаем выпуски...'));
        stageContent.append(header, stub);
        return;
      }

      if (state.mix.selectedItemId) {
        const idx = tracks.findIndex(t => t.id === state.mix.selectedItemId);
        const story = idx >= 0 ? tracks[idx] : tracks[0];

        const header = el('div', 'playlist-header');
        const backBtn = el('button', 'playlist-back-btn', '← Истории');
        backBtn.addEventListener('click', () => {
          stopCardMedia();
          state.mix.selectedItemId = null;
          renderMixView();
        });
        const crumb = el('span', 'playlist-breadcrumb', `Выпуск ${idx + 1} из ${tracks.length}`);
        header.append(backBtn, crumb);

        const card = el('div', 'song-card');
        card.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;background:rgba(28,16,14,0.84);border:1.5px solid rgba(245,176,65,0.6);border-radius:18px;padding:14px;box-shadow:0 14px 36px rgba(0,0,0,0.65);';

        const title = el('h2', 'song-card-title', story.title);
        title.style.cssText = 'text-align:center;margin:0;font-size:1.05rem;color:#FFE8B3;';

        const meta = el('div', 'staff-node-meta', story.genre || '');
        meta.style.cssText = 'text-align:center;color:#F5B041;opacity:0.92;';

        const canvas = document.createElement('canvas');
        canvas.width = 280;
        canvas.height = 175;
        canvas.style.cssText = 'width:100%;max-width:280px;height:175px;border-radius:14px;background:radial-gradient(circle at center, rgba(64,30,14,0.75), rgba(12,8,18,0.92));border:1px solid rgba(245,176,65,0.32);';

        const audio = document.createElement('audio');
        audio.id = 'mix-audio-player';
        audio.src = story.fullAudioUrl;
        audio.controls = true;
        audio.preload = 'metadata';
        audio.style.cssText = 'width:100%;height:38px;margin-top:2px;';
        audio.addEventListener('play', muteRadioForExternalMedia);

        const desc = el('div', 'song-card-desc', story.fact || '');
        desc.style.cssText = 'font-size:0.85rem;line-height:1.45;opacity:0.94;text-align:left;';

        card.append(title, meta, canvas, audio, desc);

        const navRow = el('div', 'card-nav-row');
        const prevBtn = el('button', 'ghost-btn', '← Предыдущий');
        const nextBtn = el('button', 'ghost-btn', 'Следующий →');
        prevBtn.disabled = idx <= 0;
        nextBtn.disabled = idx >= tracks.length - 1;

        prevBtn.addEventListener('click', () => {
          if (idx > 0) {
            stopCardMedia();
            state.mix.selectedItemId = tracks[idx - 1].id;
            renderMixView();
          }
        });
        nextBtn.addEventListener('click', () => {
          if (idx < tracks.length - 1) {
            stopCardMedia();
            state.mix.selectedItemId = tracks[idx + 1].id;
            renderMixView();
          }
        });

        navRow.append(prevBtn, nextBtn);
        stageContent.append(header, card, navRow);

        // Анимация солнечного колеса-оберега и лесных искр костра
        const ctx = canvas.getContext('2d');
        const embers = Array.from({ length: 32 }, () => ({
          x: Math.random() * 280,
          y: Math.random() * 175,
          vy: -(0.3 + Math.random() * 0.6),
          r: 1.2 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2
        }));
        const startT = performance.now();
        function drawSlavicSun(now) {
          if (!document.body.contains(canvas)) return;
          const t = (now - startT) / 1000;
          const cx = 140, cy = 88;
          ctx.clearRect(0, 0, 280, 175);

          const glow = ctx.createRadialGradient(cx, cy, 6, cx, cy, 85);
          glow.addColorStop(0, 'rgba(255, 168, 52, 0.35)');
          glow.addColorStop(0.6, 'rgba(231, 76, 60, 0.12)');
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, 280, 175);

          embers.forEach(e => {
            e.y += e.vy;
            e.x += Math.sin(t * 2 + e.phase) * 0.35;
            if (e.y < -6) { e.y = 180; e.x = Math.random() * 280; }
            const a = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 3 + e.phase));
            ctx.fillStyle = `rgba(255, 200, 87, ${a.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
            ctx.fill();
          });

          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(t * 0.25);
          ctx.shadowColor = 'rgba(245, 176, 65, 0.8)';
          ctx.shadowBlur = 12;
          ctx.strokeStyle = '#FFD166';
          ctx.lineWidth = 2;

          ctx.beginPath();
          ctx.arc(0, 0, 52, 0, Math.PI * 2);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, 14, 0, Math.PI * 2);
          ctx.stroke();

          for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx.save();
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.moveTo(0, -14);
            ctx.lineTo(0, -52);
            ctx.lineTo(11, -42);
            ctx.stroke();
            ctx.restore();
          }
          ctx.restore();

          requestAnimationFrame(drawSlavicSun);
        }
        requestAnimationFrame(drawSlavicSun);
        audio.play().catch(() => {});
        return;
      }

      const header = el('div', 'playlist-header');
      const backBtn = el('button', 'playlist-back-btn', '← Круги');
      backBtn.addEventListener('click', () => {
        stopCardMedia();
        state.mix.sectionKey = null;
        state.currentTheme = 'cosmos';
        renderMixView();
      });
      header.append(backBtn, el('span', 'playlist-breadcrumb', 'Микс • Истории (Славяне)'));

      const list = el('div', 'score-list');
      tracks.forEach((t, idx) => {
        const row = el('button', 'score-row');
        const num = el('span', 'score-num', String(idx + 1).padStart(2, '0'));
        const info = el('div', 'score-info');
        info.append(
          el('div', 'score-title', t.title || `Выпуск ${idx + 1}`),
          el('div', 'staff-node-meta', t.genre || '')
        );
        const dur = el('span', 'score-dur', t.duration || '');
        row.append(num, info, dur);
        row.addEventListener('click', () => {
          state.mix.selectedItemId = t.id;
          renderMixView();
        });
        list.appendChild(row);
      });

      stageContent.append(header, list);
      return;
    }
    const isPereskaz = sec.key === 'pereskaz';

    function createAnimatedArtwork(imgFile, options = {}) {
      const wrap = el('div', '');
      wrap.style.cssText = 'position:relative;width:100%;max-width:290px;height:190px;border-radius:16px;overflow:hidden;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at center, rgba(45,22,64,0.85), rgba(10,6,20,0.96));border:1.5px solid rgba(255,217,102,0.45);box-shadow:0 10px 28px rgba(0,0,0,0.65);';

      const img = document.createElement('img');
      img.src = MEDIA_BASE_URL + imgFile;
      img.alt = '';
      img.style.cssText = 'width:100%;height:100%;object-fit:contain;transition:transform 0.4s ease;will-change:transform;';
      wrap.appendChild(img);

      Array.from({ length: 12 }, () => {
        const s = el('span', '', options.sym || '♪');
        const left = 8 + Math.random() * 84;
        const delay = (Math.random() * 3).toFixed(2);
        s.style.cssText = `position:absolute;left:${left}%;bottom:8px;font-size:13px;color:rgba(255,232,133,0.75);pointer-events:none;animation:boraFloatUp 3.2s linear ${delay}s infinite;opacity:0;`;
        wrap.appendChild(s);
        return s;
      });

      let angle = 0;
      const animTimer = setInterval(() => {
        if (!document.body.contains(wrap)) {
          clearInterval(animTimer);
          return;
        }
        angle += 0.08;
        const scale = 1.03 + Math.sin(angle) * 0.035;
        const rot = Math.sin(angle * 0.7) * 1.4;
        img.style.transform = `scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      }, 60);

      if (options.withDonkey) {
        const donkeyBox = el('div', '');
        donkeyBox.title = 'Нажми на осла!';
        donkeyBox.style.cssText = 'position:absolute;right:8px;bottom:6px;width:86px;height:86px;background:rgba(255,250,240,0.92);border-radius:50%;padding:6px;box-shadow:0 6px 18px rgba(0,0,0,0.55);border:2px solid #FFD166;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform 0.55s cubic-bezier(.22,1.15,.36,1), opacity 0.35s ease;z-index:5;user-select:none;';

        const dImg = document.createElement('img');
        dImg.src = MEDIA_BASE_URL + 'donkey.png';
        dImg.alt = 'Осёл';
        dImg.style.cssText = 'width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply;pointer-events:none;';
        donkeyBox.appendChild(dImg);

        const bubble = el('span', '', '');
        bubble.style.cssText = 'position:absolute;top:-22px;left:50%;transform:translateX(-50%);background:#FFD166;color:#1A0826;font-size:0.72rem;font-weight:700;padding:2px 7px;border-radius:10px;white-space:nowrap;opacity:0;transition:opacity 0.25s ease;pointer-events:none;';
        donkeyBox.appendChild(bubble);

        let trickIndex = 0;
        let busy = false;
        const phrases = ['И-а-а! 😂', 'Где обед?!', 'Ой, падаю!', 'Я поскакал!', 'Сальто! 🔥'];

        donkeyBox.addEventListener('click', (e) => {
          e.stopPropagation();
          if (busy) return;
          busy = true;
          const mode = trickIndex % 5;
          trickIndex += 1;

          bubble.textContent = phrases[mode];
          bubble.style.opacity = '1';
          launchHumorConfetti(wrap);

          if (mode === 0) {
            donkeyBox.style.transform = 'translateY(-62px) scale(1.15)';
            setTimeout(() => { donkeyBox.style.transform = 'translateY(0) scale(1)'; }, 320);
          } else if (mode === 1) {
            donkeyBox.style.transform = 'translateX(120px) rotate(18deg)';
            setTimeout(() => { donkeyBox.style.transform = 'translateX(-12px) rotate(-6deg)'; }, 450);
            setTimeout(() => { donkeyBox.style.transform = 'translateX(0) rotate(0deg)'; }, 750);
          } else if (mode === 2) {
            donkeyBox.style.transform = 'translateY(10px) rotate(165deg) scale(0.95)';
            setTimeout(() => { donkeyBox.style.transform = 'translateY(0) rotate(0deg) scale(1)'; }, 650);
          } else if (mode === 3) {
            donkeyBox.style.transform = 'rotate(-22deg) scale(1.1)';
            setTimeout(() => { donkeyBox.style.transform = 'rotate(22deg) scale(1.1)'; }, 180);
            setTimeout(() => { donkeyBox.style.transform = 'rotate(-14deg)'; }, 360);
            setTimeout(() => { donkeyBox.style.transform = 'rotate(0deg) scale(1)'; }, 520);
          } else {
            donkeyBox.style.transform = 'translateY(-45px) rotate(-360deg) scale(1.12)';
            setTimeout(() => { donkeyBox.style.transform = 'translateY(0) rotate(0deg) scale(1)'; }, 550);
          }

          setTimeout(() => {
            bubble.style.opacity = '0';
            busy = false;
          }, 950);
        });

        wrap.appendChild(donkeyBox);
      }

      return wrap;
    }

    if (!document.getElementById('bora-float-style')) {
      const st = document.createElement('style');
      st.id = 'bora-float-style';
      st.textContent = '@keyframes boraFloatUp { 0% { transform: translateY(0) scale(0.8); opacity: 0; } 20% { opacity: 0.85; } 100% { transform: translateY(-165px) scale(1.15); opacity: 0; } }';
      document.head.appendChild(st);
    }

    if (isPereskaz) {
      const bremTracks = state.mix.cache.brem || [];

      if (state.mix.subFolder === 'brem') {
        if (state.mix.selectedItemId && bremTracks.length) {
          const idx = bremTracks.findIndex(t => t.id === state.mix.selectedItemId);
          const item = idx >= 0 ? bremTracks[idx] : bremTracks[0];

          const header = el('div', 'playlist-header');
          const backBtn = el('button', 'playlist-back-btn', '← Бременские');
          backBtn.addEventListener('click', () => {
            stopCardMedia();
            state.mix.selectedItemId = null;
            renderMixView();
          });
          const crumb = el('span', 'playlist-breadcrumb', `Акт ${idx + 1} из ${bremTracks.length}`);
          header.append(backBtn, crumb);

          const card = el('div', 'song-card');
          card.style.cssText = 'position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;background:rgba(42,18,16,0.86);border:1.5px solid rgba(255,217,61,0.65);border-radius:18px;padding:14px;box-shadow:0 14px 36px rgba(255,140,66,0.32);';

          const title = el('h2', 'song-card-title', item.title);
          title.style.cssText = 'width:100%;text-align:center;margin:0;font-size:1.0rem;color:#FFF3B0;';

          const meta = el('div', 'staff-node-meta', item.genre || '');
          meta.style.cssText = 'width:100%;text-align:center;color:#FFBE0B;opacity:0.92;';

          const artStage = createAnimatedArtwork(item.image || `brem${idx + 1}.jpg`, { withDonkey: true, sym: '♫' });

          const rawFile = (item.audioUrl || '').trim();
          const audioSrc = rawFile.toLowerCase().endsWith('.mp3')
            ? AUDIO_BASE_URL + rawFile.replace(/^\/+/, '').toLowerCase()
            : item.fullAudioUrl;

          const audio = document.createElement('audio');
          audio.id = 'mix-audio-player';
          audio.src = audioSrc;
          audio.controls = true;
          audio.preload = 'metadata';
          audio.style.cssText = 'width:100%;height:38px;margin-top:2px;';
          audio.addEventListener('play', muteRadioForExternalMedia);
          audio.addEventListener('ended', () => {
            if (idx < bremTracks.length - 1) {
              state.mix.selectedItemId = bremTracks[idx + 1].id;
              renderMixView();
            }
          });

          const hint = el('div', 'staff-node-meta', 'Нажми на осла в углу картинки — он умеет прыгать, падать и убегать');
          hint.style.cssText = 'font-size:0.74rem;opacity:0.78;text-align:center;';

          const desc = el('div', 'song-card-desc', item.fact || '');
          desc.style.cssText = 'font-size:0.85rem;line-height:1.45;opacity:0.94;text-align:left;';

          card.append(title, meta, artStage, hint, audio, desc);

          const navRow = el('div', 'card-nav-row');
          const prevBtn = el('button', 'ghost-btn', '← Предыдущий акт');
          const nextBtn = el('button', 'ghost-btn', 'Следующий акт →');
          prevBtn.disabled = idx <= 0;
          nextBtn.disabled = idx >= bremTracks.length - 1;

          prevBtn.addEventListener('click', () => {
            if (idx > 0) {
              stopCardMedia();
              state.mix.selectedItemId = bremTracks[idx - 1].id;
              renderMixView();
            }
          });
          nextBtn.addEventListener('click', () => {
            if (idx < bremTracks.length - 1) {
              stopCardMedia();
              state.mix.selectedItemId = bremTracks[idx + 1].id;
              renderMixView();
            }
          });

          navRow.append(prevBtn, nextBtn);
          stageContent.append(header, card, navRow);
          audio.play().catch(() => {});
          return;
        }

        const header = el('div', 'playlist-header');
        const backBtn = el('button', 'playlist-back-btn', '← Пересказ');
        backBtn.addEventListener('click', () => {
          stopCardMedia();
          state.mix.subFolder = null;
          state.mix.selectedItemId = null;
          state.currentTheme = 'pereskaz';
          renderMixView();
        });
        header.append(backBtn, el('span', 'playlist-breadcrumb', 'Пересказ • Бременские (5 песен)'));

        const list = el('div', 'score-list');
        bremTracks.forEach((t, idx) => {
          const row = el('button', 'score-row');
          const num = el('span', 'score-num', String(idx + 1).padStart(2, '0'));
          const info = el('div', 'score-info');
          info.append(
            el('div', 'score-title', t.title || `Часть ${idx + 1}`),
            el('div', 'staff-node-meta', t.genre || '')
          );
          const dur = el('span', 'score-dur', t.duration || '');
          row.append(num, info, dur);
          row.addEventListener('click', () => {
            state.mix.selectedItemId = t.id;
            renderMixView();
          });
          list.appendChild(row);
        });

        stageContent.append(header, list);
        return;
      }

      if (state.mix.selectedItemId && tracks.length) {
        const idx = tracks.findIndex(t => t.id === state.mix.selectedItemId);
        const item = idx >= 0 ? tracks[idx] : tracks[0];

        const header = el('div', 'playlist-header');
        const backBtn = el('button', 'playlist-back-btn', '← Пересказ');
        backBtn.addEventListener('click', () => {
          stopCardMedia();
          state.mix.selectedItemId = null;
          renderMixView();
        });
        const crumb = el('span', 'playlist-breadcrumb', `История ${idx + 1} из ${tracks.length}`);
        header.append(backBtn, crumb);

        const card = el('div', 'song-card');
        card.style.cssText = 'position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;background:rgba(24,12,42,0.86);border:1.5px solid rgba(0,245,212,0.55);border-radius:18px;padding:14px;box-shadow:0 14px 36px rgba(155,89,182,0.35);';

        const title = el('h2', 'song-card-title', item.title);
        title.style.cssText = 'width:100%;text-align:center;margin:0;font-size:1.02rem;color:#E0FBF6;';

        const meta = el('div', 'staff-node-meta', item.genre || '');
        meta.style.cssText = 'width:100%;text-align:center;color:#00F5D4;opacity:0.92;';

        const artStage = createAnimatedArtwork(item.image || 'o_henry.jpg', { withDonkey: false, sym: '✦' });

        const audio = document.createElement('audio');
        audio.id = 'mix-audio-player';
        audio.src = item.fullAudioUrl;
        audio.controls = true;
        audio.preload = 'metadata';
        audio.style.cssText = 'width:100%;height:38px;margin-top:2px;';
        audio.addEventListener('play', muteRadioForExternalMedia);

        const desc = el('div', 'song-card-desc', item.fact || '');
        desc.style.cssText = 'font-size:0.85rem;line-height:1.45;opacity:0.94;text-align:left;';

        card.append(title, meta, artStage, audio, desc);

        const navRow = el('div', 'card-nav-row');
        const prevBtn = el('button', 'ghost-btn', '← Предыдущая');
        const nextBtn = el('button', 'ghost-btn', 'Следующая →');
        prevBtn.disabled = idx <= 0;
        nextBtn.disabled = idx >= tracks.length - 1;

        prevBtn.addEventListener('click', () => {
          if (idx > 0) {
            stopCardMedia();
            state.mix.selectedItemId = tracks[idx - 1].id;
            renderMixView();
          }
        });
        nextBtn.addEventListener('click', () => {
          if (idx < tracks.length - 1) {
            stopCardMedia();
            state.mix.selectedItemId = tracks[idx + 1].id;
            renderMixView();
          }
        });

        navRow.append(prevBtn, nextBtn);
        stageContent.append(header, card, navRow);
        audio.play().catch(() => {});
        return;
      }

      const header = el('div', 'playlist-header');
      const backBtn = el('button', 'playlist-back-btn', '← Круги');
      backBtn.addEventListener('click', () => {
        stopCardMedia();
        state.mix.sectionKey = null;
        state.mix.subFolder = null;
        state.currentTheme = 'cosmos';
        renderMixView();
      });
      header.append(backBtn, el('span', 'playlist-breadcrumb', 'Микс • Пересказ'));

      const bremBanner = el('button', 'score-row');
      bremBanner.style.cssText = 'width:100%;margin-bottom:10px;background:linear-gradient(135deg, rgba(255,140,66,0.28), rgba(255,94,98,0.22));border:1.5px solid rgba(255,217,61,0.75);box-shadow:0 8px 22px rgba(255,140,66,0.25);';
      const bremIcon = el('span', 'score-num', '🐴');
      bremIcon.style.fontSize = '1.25rem';
      const bremInfo = el('div', 'score-info');
      bremInfo.append(
        el('div', 'score-title', 'Бременские музыканты (Рок-опера)'),
        el('div', 'staff-node-meta', '5 частей • Нажми, чтобы открыть цикл')
      );
      const bremArrow = el('span', 'score-dur', '5 песен →');
      bremBanner.append(bremIcon, bremInfo, bremArrow);

      bremBanner.addEventListener('click', async () => {
        state.mix.subFolder = 'brem';
        state.mix.selectedItemId = null;
        state.currentTheme = 'brem';
        if (!state.mix.cache.brem) {
          try {
            const res = await fetch('mix-brem.json', { cache: 'no-cache' });
            if (res.ok) {
              const raw = safeParseJsonArray(await res.text());
              state.mix.cache.brem = raw.map((t, i) => ({
                ...t,
                id: t.id || i + 1,
                fullAudioUrl: resolveAudioUrl(t.audioUrl || t.file || '')
              }));
            } else {
              state.mix.cache.brem = [];
            }
          } catch (_) {
            state.mix.cache.brem = [];
          }
        }
        renderMixView();
      });

      const list = el('div', 'score-list');
      tracks.forEach((t, idx) => {
        const row = el('button', 'score-row');
        const num = el('span', 'score-num', String(idx + 1).padStart(2, '0'));
        const info = el('div', 'score-info');
        info.append(
          el('div', 'score-title', t.title || `История ${idx + 1}`),
          el('div', 'staff-node-meta', t.genre || '')
        );
        const dur = el('span', 'score-dur', t.duration || '');
        row.append(num, info, dur);
        row.addEventListener('click', () => {
          state.mix.selectedItemId = t.id;
          renderMixView();
        });
        list.appendChild(row);
      });

      stageContent.append(header, bremBanner, list);
      return;
    }

    // ОСТАЛЬНЫЕ КРУГИ («ЮМОР» И ДР.)
    const header = el('div', 'playlist-header');
    const backBtn = el('button', 'playlist-back-btn', '← Круги');
    backBtn.addEventListener('click', () => {
      if (state.mix.slideTimer) {
        clearInterval(state.mix.slideTimer);
        state.mix.slideTimer = null;
      }
      stopCardMedia();
      state.mix.sectionKey = null;
      state.currentTheme = 'cosmos';
      renderMixView();
    });
    const crumb = el('span', 'playlist-breadcrumb', `Микс • ${sec.title}`);
    header.append(backBtn, crumb);

    if (!tracks.length) {
      const stub = el('div', 'stub-box');
      stub.append(
        el('h2', '', sec.title),
        el('p', '', `Раздел «${sec.title}» наполняется. Новые выпуски появятся здесь автоматически после загрузки в ${sec.file}.`)
      );
      stageContent.append(header, stub);
      return;
    }

    const playerBox = el('div', 'song-card');
    playerBox.style.cssText = isHumor
      ? 'position:relative;margin-bottom:10px;background:rgba(38,14,48,0.78);border:1.5px solid rgba(255,217,61,0.55);border-radius:16px;padding:12px;box-shadow:0 12px 32px rgba(255,107,107,0.28);'
      : 'position:relative;margin-bottom:10px;';

    const topMetaRow = el('div', '');
    topMetaRow.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;';

    const nowTitle = el('div', 'radio-track-title', tracks[0].title || 'Выпуск 1');
    nowTitle.style.cssText = 'font-size:1.02rem;text-align:left;';
    topMetaRow.appendChild(nowTitle);

    if (isHumor) {
      const funBtn = el('button', 'admin-btn', '😂 Смех!');
      funBtn.style.cssText = 'flex-shrink:0;border-color:#FFD93D;color:#FFF3B0;background:rgba(255,107,107,0.28);font-weight:700;';
      funBtn.addEventListener('click', () => launchHumorConfetti(playerBox));
      topMetaRow.appendChild(funBtn);
    }

    const mediaStage = el('div', '');
    mediaStage.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;margin:6px 0;';

    const descBox = el('div', 'song-card-desc', tracks[0].fact || '');
    descBox.style.cssText = 'font-size:0.84rem;line-height:1.4;margin-top:6px;opacity:0.92;';

    const loadItemIntoStage = (item, autoplay = false) => {
      if (state.mix.slideTimer) {
        clearInterval(state.mix.slideTimer);
        state.mix.slideTimer = null;
      }
      muteRadioForExternalMedia();
      stopCardMedia();
      nowTitle.textContent = item.title || 'Выпуск';
      descBox.textContent = item.fact || '';
      mediaStage.textContent = '';

      if (item.videoUrl) {
        const vUrl = item.videoUrl.startsWith('http') ? item.videoUrl : MEDIA_BASE_URL + item.videoUrl;
        const video = document.createElement('video');
        video.id = 'card-video-player';
        video.src = vUrl + '#t=0.001';
        video.controls = true;
        video.playsInline = true;
        video.setAttribute('playsinline', '');
        video.setAttribute('webkit-playsinline', '');
        video.preload = 'metadata';
        video.style.cssText = 'width:100%;max-height:42vh;border-radius:12px;background:#000;box-shadow:0 8px 24px rgba(0,0,0,0.6);';
        video.addEventListener('play', muteRadioForExternalMedia);
        mediaStage.appendChild(video);
        if (autoplay) video.play().catch(() => {});
      } else {
        if (Array.isArray(item.images) && item.images.length) {
          let imgIdx = 0;
          const slideImg = document.createElement('img');
          const getImgUrl = (name) => name.startsWith('http') ? name : MEDIA_BASE_URL + name;
          slideImg.src = getImgUrl(item.images[0]);
          slideImg.alt = item.title || 'Кадр';
          slideImg.style.cssText = 'max-height:30vh;max-width:100%;border-radius:12px;object-fit:contain;box-shadow:0 8px 22px rgba(0,0,0,0.55);';
          mediaStage.appendChild(slideImg);
          if (item.images.length > 1) {
            state.mix.slideTimer = setInterval(() => {
              if (state.activeView !== 'shara' && state.activeView !== 'mix') {
                clearInterval(state.mix.slideTimer);
                state.mix.slideTimer = null;
                return;
              }
              imgIdx = (imgIdx + 1) % item.images.length;
              slideImg.src = getImgUrl(item.images[imgIdx]);
            }, 4000);
          }
        }
        const audio = document.createElement('audio');
        audio.id = 'mix-audio-player';
        audio.src = item.fullAudioUrl;
        audio.controls = true;
        audio.preload = 'metadata';
        audio.style.cssText = 'width:100%;height:36px;';
        audio.addEventListener('play', muteRadioForExternalMedia);
        mediaStage.appendChild(audio);
        if (autoplay) audio.play().catch(() => {});
      }
    };

    playerBox.append(topMetaRow, mediaStage, descBox);

    const list = el('div', 'score-list');
    tracks.forEach((t, idx) => {
      const row = el('button', 'score-row');
      const num = el('span', 'score-num', String(idx + 1).padStart(2, '0'));
      const info = el('div', 'score-info');
      info.append(
        el('div', 'score-title', t.title || `Выпуск ${idx + 1}`),
        el('div', 'staff-node-meta', t.genre || '')
      );
      const dur = el('span', 'score-dur', t.duration || '');
      row.append(num, info, dur);
      row.addEventListener('click', () => loadItemIntoStage(t, true));
      list.appendChild(row);
    });

   
    stageContent.append(header, playerBox, list);
    loadItemIntoStage(tracks[0], false);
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
     3D-СЦЕНА БЕСКОНЕЧНОСТИ: КОСМОС / НЕБО / ГОРИЗОНТ / ЗЕМЛЯ + ФОН WINDOWS
     ======================================================================== */
  function initInfinityCanvases() {
    const innerCanvas = document.getElementById('infinity-canvas');
    const outerCanvas = document.getElementById('outer-bg-canvas');
    if (!innerCanvas || !outerCanvas) return;

    const iCtx = innerCanvas.getContext('2d');
    const oCtx = outerCanvas.getContext('2d');

    const palettes = {
      cosmos: {
        skyTop: '#050814',
        skyMid: '#0F2352',
        nebulaA: 'rgba(92, 118, 255, 0.18)',
        nebulaB: 'rgba(245, 176, 65, 0.14)',
        sunCore: '#FFE599',
        sunGlow: 'rgba(245, 176, 65, 0.45)',
        groundTop: '#0B1633',
        groundBot: '#040712',
        rayColor: 'rgba(130, 177, 255, 0.28)',
        ringIn: 'rgba(245, 176, 65, 0.34)',
        ringOut: 'rgba(116, 185, 255, 0.24)'
      },
      sky: {
        skyTop: '#060B1A',
        skyMid: '#184487',
        nebulaA: 'rgba(102, 178, 255, 0.22)',
        nebulaB: 'rgba(162, 155, 254, 0.16)',
        sunCore: '#D6EAF8',
        sunGlow: 'rgba(133, 193, 233, 0.5)',
        groundTop: '#0D254C',
        groundBot: '#050C1C',
        rayColor: 'rgba(133, 193, 233, 0.30)',
        ringIn: 'rgba(133, 193, 233, 0.38)',
        ringOut: 'rgba(162, 155, 254, 0.24)'
      },
      horizon: {
        skyTop: '#09091C',
        skyMid: '#36265C',
        nebulaA: 'rgba(243, 156, 18, 0.20)',
        nebulaB: 'rgba(231, 76, 60, 0.14)',
        sunCore: '#FAD7A0',
        sunGlow: 'rgba(243, 156, 18, 0.52)',
        groundTop: '#1E1A3D',
        groundBot: '#070814',
        rayColor: 'rgba(245, 176, 65, 0.30)',
        ringIn: 'rgba(245, 176, 65, 0.40)',
        ringOut: 'rgba(235, 152, 78, 0.24)'
      },
      earth: {
        skyTop: '#050A17',
        skyMid: '#123C52',
        nebulaA: 'rgba(88, 214, 141, 0.19)',
        nebulaB: 'rgba(52, 152, 219, 0.16)',
        sunCore: '#D4EFDF',
        sunGlow: 'rgba(88, 214, 141, 0.46)',
        groundTop: '#0C2B38',
        groundBot: '#040E14',
        rayColor: 'rgba(88, 214, 141, 0.28)',
        ringIn: 'rgba(88, 214, 141, 0.38)',
        ringOut: 'rgba(72, 201, 176, 0.24)'
      },
             humor: {
        skyTop: '#2B0938',
        skyMid: '#FF5E62',
        nebulaA: 'rgba(255, 217, 61, 0.34)',
        nebulaB: 'rgba(0, 245, 212, 0.28)',
        sunCore: '#FFF7AE',
        sunGlow: 'rgba(255, 190, 11, 0.72)',
        groundTop: '#0F6E6E',
        groundBot: '#1A0826',
        rayColor: 'rgba(255, 217, 61, 0.42)',
        ringIn: 'rgba(0, 245, 212, 0.55)',
        ringOut: 'rgba(255, 107, 107, 0.45)'
      },
             books: {
        skyTop: '#160A1E',
        skyMid: '#3B1845',
        nebulaA: 'rgba(245, 176, 65, 0.26)',
        nebulaB: 'rgba(46, 204, 113, 0.16)',
        sunCore: '#FFE6A7',
        sunGlow: 'rgba(245, 176, 65, 0.62)',
        groundTop: '#1E2D4A',
        groundBot: '#0B0614',
        rayColor: 'rgba(245, 176, 65, 0.28)',
        ringIn: 'rgba(245, 176, 65, 0.36)',
        ringOut: 'rgba(88, 214, 141, 0.24)'
      },
             brem: {
        skyTop: '#240B1C',
        skyMid: '#B83B2A',
        nebulaA: 'rgba(255, 190, 11, 0.30)',
        nebulaB: 'rgba(255, 94, 98, 0.24)',
        sunCore: '#FFF3B0',
        sunGlow: 'rgba(255, 159, 28, 0.72)',
        groundTop: '#3B1E32',
        groundBot: '#120714',
        rayColor: 'rgba(255, 209, 102, 0.36)',
        ringIn: 'rgba(255, 190, 11, 0.48)',
        ringOut: 'rgba(255, 94, 98, 0.38)'
      },
      pereskaz: {
        skyTop: '#140826',
        skyMid: '#4A156B',
        nebulaA: 'rgba(0, 245, 212, 0.25)',
        nebulaB: 'rgba(255, 118, 214, 0.22)',
        sunCore: '#D9FFF8',
        sunGlow: 'rgba(0, 245, 212, 0.62)',
        groundTop: '#1D1B4B',
        groundBot: '#090514',
        rayColor: 'rgba(0, 245, 212, 0.30)',
        ringIn: 'rgba(0, 245, 212, 0.42)',
        ringOut: 'rgba(255, 118, 214, 0.32)'
      }



    };

    const warpStars = Array.from({ length: 180 }, () => ({
      angle: Math.random() * Math.PI * 2,
      z: Math.random(),
      speed: 0.0022 + Math.random() * 0.0038,
      size: 0.6 + Math.random() * 1.5,
      twinkle: Math.random() * Math.PI * 2
    }));

    const outerStars = Array.from({ length: 140 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.5 + Math.random() * 1.6,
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
      const speedMult = state.isMuted ? 0.75 : 1.25;
      tick += 0.014 * speedMult;

      const w = innerCanvas.width;
      const h = innerCanvas.height;
      const pal = palettes[state.currentTheme] || palettes.cosmos;
      const horizonY = h * 0.58;
      const cx = w * 0.5;

      const skyGrad = iCtx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, pal.skyTop);
      skyGrad.addColorStop(0.65, pal.skyMid);
      skyGrad.addColorStop(1, pal.groundTop);
      iCtx.fillStyle = skyGrad;
      iCtx.fillRect(0, 0, w, horizonY);

      const neb1X = cx + Math.sin(tick * 0.35) * (w * 0.26);
      const neb1Y = horizonY * 0.42 + Math.cos(tick * 0.28) * (h * 0.06);
      const nebGrad1 = iCtx.createRadialGradient(neb1X, neb1Y, 4, neb1X, neb1Y, w * 0.55);
      nebGrad1.addColorStop(0, pal.nebulaA);
      nebGrad1.addColorStop(1, 'rgba(5, 8, 20, 0)');
      iCtx.fillStyle = nebGrad1;
      iCtx.fillRect(0, 0, w, horizonY);

      const neb2X = cx - Math.cos(tick * 0.25) * (w * 0.28);
      const neb2Y = horizonY * 0.68;
      const nebGrad2 = iCtx.createRadialGradient(neb2X, neb2Y, 4, neb2X, neb2Y, w * 0.48);
      nebGrad2.addColorStop(0, pal.nebulaB);
      nebGrad2.addColorStop(1, 'rgba(5, 8, 20, 0)');
      iCtx.fillStyle = nebGrad2;
      iCtx.fillRect(0, 0, w, horizonY);

      const maxRadius = Math.hypot(w * 0.65, horizonY * 1.15);
      warpStars.forEach(star => {
        const prevZ = star.z;
        star.z += star.speed * speedMult;
        if (star.z >= 1) {
          star.z = 0.02;
          star.angle = Math.random() * Math.PI * 2;
        }

        const rNow = Math.pow(star.z, 1.85) * maxRadius;
        const rPrev = Math.pow(Math.max(0.01, prevZ - star.speed * 1.6), 1.85) * maxRadius;

        const x1 = cx + Math.cos(star.angle) * rPrev;
        const y1 = horizonY + Math.sin(star.angle) * rPrev * 0.72;
        const x2 = cx + Math.cos(star.angle) * rNow;
        const y2 = horizonY + Math.sin(star.angle) * rNow * 0.72;

        if (y2 <= horizonY + 4) {
          const alpha = Math.min(0.95, star.z * (0.65 + 0.35 * Math.sin(tick * 3 + star.twinkle)));
          iCtx.strokeStyle = `rgba(232, 238, 245, ${alpha.toFixed(2)})`;
          iCtx.lineWidth = star.size * (0.4 + star.z * 0.9);
          iCtx.beginPath();
          iCtx.moveTo(x1, y1);
          iCtx.lineTo(x2, y2);
          iCtx.stroke();
        }
      });

      const pulse = 1 + Math.sin(tick * (state.isMuted ? 1.1 : 2.4)) * (state.isMuted ? 0.05 : 0.14);
      const sunRadius = w * 0.13 * pulse;

      const sunHalo = iCtx.createRadialGradient(cx, horizonY, 2, cx, horizonY, sunRadius * 3.4);
      sunHalo.addColorStop(0, pal.sunGlow);
      sunHalo.addColorStop(0.5, pal.nebulaB);
      sunHalo.addColorStop(1, 'rgba(7, 11, 25, 0)');
      iCtx.fillStyle = sunHalo;
      iCtx.beginPath();
      iCtx.arc(cx, horizonY, sunRadius * 3.4, Math.PI, Math.PI * 2);
      iCtx.fill();

      const sunDisk = iCtx.createRadialGradient(cx, horizonY, 1, cx, horizonY, sunRadius);
      sunDisk.addColorStop(0, pal.sunCore);
      sunDisk.addColorStop(0.7, pal.sunGlow);
      sunDisk.addColorStop(1, 'rgba(255, 255, 255, 0)');
      iCtx.fillStyle = sunDisk;
      iCtx.beginPath();
      iCtx.arc(cx, horizonY, sunRadius, Math.PI, Math.PI * 2);
      iCtx.fill();

      const groundGrad = iCtx.createLinearGradient(0, horizonY, 0, h);
      groundGrad.addColorStop(0, pal.groundTop);
      groundGrad.addColorStop(1, pal.groundBot);
      iCtx.fillStyle = groundGrad;
      iCtx.fillRect(0, horizonY, w, h - horizonY);

      const reflGrad = iCtx.createLinearGradient(0, horizonY, 0, h);
      reflGrad.addColorStop(0, pal.sunGlow);
      reflGrad.addColorStop(0.45, pal.nebulaA);
      reflGrad.addColorStop(1, 'rgba(4, 7, 18, 0)');
      iCtx.globalAlpha = 0.32;
      iCtx.beginPath();
      iCtx.moveTo(cx - sunRadius * 1.1, horizonY);
      iCtx.lineTo(cx + sunRadius * 1.1, horizonY);
      iCtx.lineTo(cx + w * 0.42, h);
      iCtx.lineTo(cx - w * 0.42, h);
      iCtx.closePath();
      iCtx.fillStyle = reflGrad;
      iCtx.fill();
      iCtx.globalAlpha = 1;

      iCtx.strokeStyle = pal.rayColor;
      iCtx.lineWidth = 1.1;
      const rays = 14;
      for (let i = -rays; i <= rays; i++) {
        const spread = i / rays;
        iCtx.beginPath();
        iCtx.moveTo(cx + spread * (w * 0.04), horizonY);
        iCtx.lineTo(cx + spread * (w * 1.65), h);
        iCtx.stroke();
      }

      const flowIn = (tick * 0.42) % 1;
      const stepsIn = 9;
      for (let k = 0; k < stepsIn; k++) {
        const t = (k + flowIn) / stepsIn;
        const eased = Math.pow(t, 2.35);
        const y = horizonY + eased * (h - horizonY);
        iCtx.strokeStyle = pal.ringIn;
        iCtx.lineWidth = 0.8 + eased * 1.6;
        iCtx.globalAlpha = 0.25 + eased * 0.65;
        iCtx.beginPath();
        iCtx.moveTo(0, y);
        iCtx.lineTo(w, y);
        iCtx.stroke();
      }

      const flowOut = 1 - ((tick * 0.28) % 1);
      const stepsOut = 6;
      for (let k = 0; k < stepsOut; k++) {
        const t = (k + flowOut) / stepsOut;
        const eased = Math.pow(t, 2.1);
        const y = horizonY + eased * (h - horizonY);
        const halfSpan = (0.18 + eased * 0.82) * (w * 0.5);
        iCtx.strokeStyle = pal.ringOut;
        iCtx.lineWidth = 1.2;
        iCtx.globalAlpha = (1 - eased) * 0.55;
        iCtx.beginPath();
        iCtx.moveTo(cx - halfSpan, y);
        iCtx.lineTo(cx + halfSpan, y);
        iCtx.stroke();
      }
      iCtx.globalAlpha = 1;

      const lineGrad = iCtx.createLinearGradient(0, horizonY, w, horizonY);
      lineGrad.addColorStop(0, 'rgba(255,255,255,0)');
      lineGrad.addColorStop(0.5, pal.sunCore);
      lineGrad.addColorStop(1, 'rgba(255,255,255,0)');
      iCtx.strokeStyle = lineGrad;
      iCtx.lineWidth = 1.6;
      iCtx.beginPath();
      iCtx.moveTo(0, horizonY);
      iCtx.lineTo(w, horizonY);
      iCtx.stroke();

      const ow = outerCanvas.width;
      const oh = outerCanvas.height;
      oCtx.fillStyle = '#03050c';
      oCtx.fillRect(0, 0, ow, oh);

      if (ow > h * 0.62) {
        const outerGlow = oCtx.createRadialGradient(ow * 0.5, oh * 0.55, 10, ow * 0.5, oh * 0.55, ow * 0.55);
        outerGlow.addColorStop(0, pal.nebulaA);
        outerGlow.addColorStop(0.5, pal.nebulaB);
        outerGlow.addColorStop(1, 'rgba(3, 5, 12, 0)');
        oCtx.fillStyle = outerGlow;
        oCtx.fillRect(0, 0, ow, oh);

        outerStars.forEach(os => {
          const ox = ((os.x + tick * 0.004) % 1) * ow;
          const oy = os.y * oh;
          const a = 0.2 + 0.45 * Math.sin(tick * 1.5 + os.phase);
          oCtx.fillStyle = `rgba(232, 238, 245, ${a.toFixed(2)})`;
          oCtx.beginPath();
          oCtx.arc(ox, oy, os.r, 0, Math.PI * 2);
          oCtx.fill();
        });
      }

      requestAnimationFrame(renderFrame);
    }

    requestAnimationFrame(renderFrame);
  }

  /* ========================================================================
     ИНИЦИАЛИЗАЦИЯ
     ======================================================================== */
  async function init() {
    initInfinityCanvases();

    navRadioBtn.addEventListener('click', () => {
      stopCardMedia();
      if (state.activeView === 'radio') {
        toggleRadioMute();
      } else {
        switchView('radio');
      }
    });

    navPlaylistBtn.addEventListener('click', () => {
      stopCardMedia();
      state.selectedExtraKey = null;
      state.playlistStep = 'eras';
      switchView('playlist');
    });

    dockBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        stopCardMedia();
        switchView(btn.dataset.tab);
      });
    });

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

    document.addEventListener('keydown', (e) => {
      if (state.activeView !== 'media') return;
      if (e.key === 'ArrowLeft') stepMedia(-1);
      if (e.key === 'ArrowRight') stepMedia(1);
    });
    await loadCatalog();

    const params = new URLSearchParams(window.location.search);
    const trackParam = (params.get('track') || '').trim().toLowerCase();
    if (trackParam) {
      const allExtra = Object.values(state.extraTracks).flat();
      const pool = [...state.allTracks, ...allExtra];
      const found = pool.find(t => {
        const raw = (t.audioUrl || '').replace(/\.m4a$/i, '').toLowerCase();
        const prefix = raw.split('-')[0];
        return raw === trackParam || prefix === trackParam || String(parseInt(prefix, 10)) === trackParam;
      });
      if (found) {
        state.selectedTrack = found;
        state.selectedExtraKey = found.extraKey || null;
        state.playlistStep = 'card';
        switchView('playlist');
      } else {
        switchView('radio');
      }
    } else {
      switchView('radio');
    }

        setInterval(() => {
      syncRadioStream(false);
      updateRadioUI();
    }, 1000);

    initCookieNotice();
  }

  function initCookieNotice() {
    if (localStorage.getItem('bora_cookie_ok') === '1') return;

    const banner = el('div', 'cookie-banner');
    banner.style.cssText = 'position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:9999;max-width:420px;width:calc(100% - 24px);background:rgba(7,11,25,0.94);backdrop-filter:blur(10px);border:1px solid rgba(245,176,65,0.45);border-radius:12px;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:12px;box-shadow:0 8px 28px rgba(0,0,0,0.7);font-size:0.78rem;line-height:1.35;color:#E8EEF5;';

    const text = el('span', '', 'Мы используем файлы cookie и Яндекс Метрику для работы плеера и статистики.');
    const btn = el('button', 'admin-btn', 'Понятно');
    btn.style.cssText = 'flex-shrink:0;padding:6px 12px;border-color:#F5B041;color:#FFE599;cursor:pointer;';

    btn.addEventListener('click', () => {
      localStorage.setItem('bora_cookie_ok', '1');
      banner.remove();
    });

    banner.append(text, btn);
    document.body.appendChild(banner);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

   
