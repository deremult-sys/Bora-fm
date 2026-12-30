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
    const VIDEO_BASE_URL = 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-video' + SLASH;
   
  const VIDEO2_BASE_URL = 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-video2' + SLASH;
 
   const SERIES_CATALOG = [
    {
      key: 'graf-gek-1',
      title: 'Граф Гек • Часть 1',
      genre: 'Приключения',
      count: 14,
      duration: '13:53',
      desc: 'Криминальная сага о преданном гитаристе Геке: подстава на сцене, питерские улицы, портовые разборки и путь к мести.',
      border: '#C084FC',
      bg: 'rgba(192, 132, 252, 0.22)'
    },
    {
      key: 'roger-ackroyd',
      title: 'Убийство Роджера Экройда',
      genre: 'Детектив',
      count: 15,
      duration: '14:38',
      desc: 'Детектив Агаты Кристи в 3D-анимации и авторской озвучке. Расследование в тихой английской деревне, где главный подозреваемый ведёт хронику.',
      border: '#38BDF8',
      bg: 'rgba(56, 189, 248, 0.22)'
    }
  ];
  const MULT_CATALOG = [
    {
      key: 'na-derevne',
      title: 'На деревне',
      genre: 'Сказка',
      count: 3,
      duration: '03:00',
      desc: 'Тёплые деревенские зарисовки и колоритные персонажи на природе.',
      border: '#39FF14',
      bg: 'rgba(57, 255, 20, 0.20)'
    },
    {
      key: 'etalon',
      title: 'Эталон',
      genre: 'Притча',
      count: 4,
      duration: '04:00',
      desc: 'История о поиске идеальной меры и стандарта в мире точных величин.',
      border: '#F5B041',
      bg: 'rgba(245, 176, 65, 0.22)'
    },
    {
      key: 'mir-1q84',
      title: 'Мир 1Q84',
      genre: 'Фантастика',
      count: 3,
      duration: '03:00',
      desc: 'Параллельная реальность с двумя лунами, где привычные правила времени меняются.',
      border: '#00F5FF',
      bg: 'rgba(0, 245, 255, 0.20)'
    }
  ];

  const SHORTS_TOTAL_COUNT = 120;
  const CLIPS_TOTAL_COUNT = 14;
  const MULT_TOTAL_COUNT = 10;
  const BEST_TOTAL_COUNT = 10;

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
      subtitle: 'Первые рекорды и правила игр • 776 г. до н. э. — 1965 г.',
      file: 'tracks-sport.json',
      theme: 'earth',
      desc: 'Истории первых чемпионов, легендарных стартов и рождения главных видов спорта.'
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
      color: 'rgba(245, 176, 65, 0.26)',
      border: '#FFD166',
      glow: 'rgba(255, 209, 102, 0.65)'
    },
       {
      key: 'humor',
      title: '?',
      sub: 'Скоро',
      comingSoon: true,
      theme: 'humor',
      color: 'rgba(255, 77, 109, 0.28)',
      border: '#FF4D6D',
      glow: 'rgba(255, 77, 109, 0.68)'
    },

    {
      key: 'sad',
      title: 'Грусть',
      file: 'mix-sad.json',
      theme: 'sky',
      color: 'rgba(56, 189, 248, 0.25)',
      border: '#38BDF8',
      glow: 'rgba(56, 189, 248, 0.65)'
    },
    {
      key: 'mix',
      title: 'Воля',
      file: 'mix-mix.json',
      theme: 'cosmos',
      color: 'rgba(168, 85, 247, 0.28)',
      border: '#C084FC',
      glow: 'rgba(192, 132, 252, 0.68)'
    },
    {
      key: 'books',
      title: 'Книги',
      file: 'mix-books.json',
      theme: 'books',
      color: 'rgba(52, 211, 153, 0.24)',
      border: '#34D399',
      glow: 'rgba(52, 211, 153, 0.65)'
    },
    {
      key: 'pereskaz',
      title: 'Сказ',
      file: 'mix-pereskaz.json',
      theme: 'pereskaz',
      color: 'rgba(0, 245, 212, 0.26)',
      border: '#00F5D4',
      glow: 'rgba(0, 245, 212, 0.68)'
    },
    {
      
      key: 'kotel',
      title: 'Микс',
      file: 'miks.json',
      theme: 'kotel',
      color: 'rgba(251, 146, 60, 0.28)',
      border: '#FB923C',
      glow: 'rgba(251, 146, 60, 0.72)'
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
    isMuted: false,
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
      slideshowTimer: null,
           
      videoCategory: null,
      shortsIndex: 1,
    clipsIndex: 1,
   multIndex: 1,
          bestIndex: 1,
      seriesKey: null,
      seriesEp: 1,
             multKey: null,
      multEp: 1




    },
    mix: {
      sectionKey: null,
      cache: {}
    }
  };

  let isRadioLoading = false;

    const stageContent = document.getElementById('stage-content') || document.getElementById('screen-container');
  const navRadioBtn = document.getElementById('nav-radio') || document.getElementById('theme-toggle-btn');
  const navPlaylistBtn = document.getElementById('nav-playlist') || document.getElementById('playlist-open-btn');
  const dockBtns = Array.from(document.querySelectorAll('.dock-btn'));
  const radioAudio = document.getElementById('radio-audio');
  const brandTitle = document.querySelector('.brand-center h1') || document.querySelector('.brand-title');

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

    function setStageLock(locked) {
    if (!stageContent) return;
    stageContent.classList.toggle('no-scroll', !!locked);
    if (locked) stageContent.scrollTop = 0;
  }

  function clearStage(locked = false) {
    if (!stageContent) return;
    stageContent.textContent = '';
    setStageLock(locked);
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

     const CATALOG_CACHE_KEY = 'bora_catalog_cache_v2';

  function buildDefaultBroadcastOrder(allEpochTracks, extraMap) {
    const sportTracks = extraMap.sport || [];
    const gilgameshTracks = extraMap.gilgamesh || [];
    const mixPool = [...allEpochTracks, ...sportTracks];

    // Детерминированное перемешивание (одинаковый полный микс для всех слушателей)
    let seed = 20260917;
    const nextRand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    for (let i = mixPool.length - 1; i > 0; i--) {
      const j = Math.floor(nextRand() * (i + 1));
      [mixPool[i], mixPool[j]] = [mixPool[j], mixPool[i]];
    }

    if (!gilgameshTracks.length) return mixPool;

    // Строго каждые 8 песен основного микса вставляем по 1 главе Гильгамеша по порядку
    const schedule = [];
    let gIdx = 0;
    for (let i = 0; i < mixPool.length; i++) {
      schedule.push(mixPool[i]);
      if ((i + 1) % 8 === 0) {
        schedule.push(gilgameshTracks[gIdx % gilgameshTracks.length]);
        gIdx++;
      }
    }
    return schedule;
  }

  function applyLoadedData(loadedCategories, extraMap) {
    state.categories = loadedCategories;
    state.allTracks = loadedCategories.flatMap(c => c.tracks);
    state.extraTracks = extraMap;

    const fullPool = [
      ...state.allTracks,
      ...(extraMap.sport || []),
      ...(extraMap.gilgamesh || [])
    ];

    const savedOrder = localStorage.getItem('bora_broadcast_order');
    if (savedOrder) {
      try {
        const urls = JSON.parse(savedOrder);
        const map = new Map(fullPool.map(t => [t.audioUrl, t]));
        const ordered = urls.map(u => map.get(u)).filter(Boolean);
        if (ordered.length >= fullPool.length && ordered.length > 0) {
          state.broadcastOrder = ordered;
        }
      } catch (_) {}
    }

    if (!state.broadcastOrder.length) {
      state.broadcastOrder = buildDefaultBroadcastOrder(state.allTracks, extraMap);
    }
  }


  async function loadCatalog() {
    // 1. Мгновенно поднимаем из кэша, если пользователь уже заходил
    try {
      const cached = localStorage.getItem(CATALOG_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.categories && parsed.extraTracks) {
          applyLoadedData(parsed.categories, parsed.extraTracks);
        }
      }
    } catch (_) {}

    // 2. Все JSON качаем параллельно (в 6 раз быстрее)
    const catPromises = CATEGORY_FILES.map(async (cat) => {
      let tracks = [];
      try {
        const res = await fetch(cat.file);
        if (res.ok) tracks = safeParseJsonArray(await res.text());
      } catch (_) {}

      const normalized = tracks.map((t, idx) => ({
        ...t,
        id: t.id || idx + 1,
        category: t.category || cat.title,
        categoryKey: cat.key,
        theme: cat.theme,
        durationSec: parseDurationSec(t.duration),
        fullAudioUrl: resolveAudioUrl(t.audioUrl)
      }));
      return { ...cat, tracks: normalized };
    });

    const extraPromises = EXTRA_PLAYLIST_SECTIONS.map(async (extra) => {
      if (!extra.file) return [extra.key, []];
      let tracks = [];
      try {
        const res = await fetch(extra.file);
        if (res.ok) tracks = safeParseJsonArray(await res.text());
      } catch (_) {}

      const normalized = tracks.map((t, idx) => ({
        ...t,
        id: t.id || idx + 1,
        category: t.category || extra.title,
        extraKey: extra.key,
        theme: extra.theme,
        durationSec: parseDurationSec(t.duration),
        fullAudioUrl: resolveAudioUrl(t.audioUrl)
      }));
      return [extra.key, normalized];
    });

    const [loadedCategories, extraEntries] = await Promise.all([
      Promise.all(catPromises),
      Promise.all(extraPromises)
    ]);

    const extraMap = Object.fromEntries(extraEntries);
    applyLoadedData(loadedCategories, extraMap);

    try {
      localStorage.setItem(CATALOG_CACHE_KEY, JSON.stringify({
        categories: loadedCategories,
        extraTracks: extraMap
      }));
    } catch (_) {}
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
    const staleFullFrame = document.body.querySelector(':scope > div > #card-video-player')?.parentElement;
    if (staleFullFrame) staleFullFrame.remove();
    state.media.isVideoFull = false;

     
    if (mixAudio) {
      mixAudio.pause();
      mixAudio.removeAttribute('src');
      mixAudio.load();
    }
    if (window.BoraGameLuca) {
      window.BoraGameLuca.stop();
    }
         if (window.BoraGameDuo && window.BoraGameDuo.stop) {
      window.BoraGameDuo.stop();
    }
    if (window.BoraGameBam && window.BoraGameBam.stop) {
      window.BoraGameBam.stop();
    }
     if (window.BoraEpochsGame && window.BoraEpochsGame.unmount) {
  window.BoraEpochsGame.unmount();
}

    if (window.BoraSoundSphere && window.BoraSoundSphere.stop) {
      window.BoraSoundSphere.stop();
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

        const prevId = state.currentLiveTrack ? state.currentLiveTrack.audioUrl : '';
    const currId = live.track.audioUrl;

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
      if (navRadioBtn) navRadioBtn.classList.toggle('active', state.activeView === 'radio');
  if (navPlaylistBtn) navPlaylistBtn.classList.toggle('active', state.activeView === 'playlist');

         const navChatBtn = document.getElementById('nav-chat');
    if (navChatBtn) navChatBtn.classList.toggle('active', state.activeView === 'chat');

    dockBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === state.activeView);
    });
  }

  function switchView(viewName) {
    if (viewName !== 'games' && window.BoraGameLuca) {
      window.BoraGameLuca.stop();
    }
         if (viewName !== 'games') {
      if (window.BoraGameDuo && window.BoraGameDuo.stop) window.BoraGameDuo.stop();
      if (window.BoraGameBam && window.BoraGameBam.stop) window.BoraGameBam.stop();
                  if (window.BoraEpochsGame && window.BoraEpochsGame.unmount) window.BoraEpochsGame.unmount();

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
       } else if (viewName === 'chat') {
      state.currentTheme = 'cosmos';
      renderChatView();

    } else if (viewName === 'know') {

      state.currentTheme = 'sky';
      renderKnowView();
    } else if (viewName === 'order') {
      state.currentTheme = 'horizon';
      renderOrderView();
       } else if (viewName === 'games') {
      state.currentTheme = 'cosmos';
      renderGamesHub();
    } else if (viewName === 'links') {
      state.currentTheme = 'sky';
      renderLinksView();

    } else if (viewName === 'media') {
  state.media.mode = null;
      const sec = getActiveMediaSection();
      state.currentTheme = sec?.theme || 'horizon';
      renderMediaView();
    } else if (viewName === 'shara' || viewName === 'mix') {
      state.mix.sectionKey = null;
      state.currentTheme = 'cosmos';
           renderMixView();
    } else if (viewName === 'sound') {
      muteRadioForExternalMedia();
      clearStage();
          setStageLock(true);

    

      state.currentTheme = 'cosmos';
      if (window.BoraSoundSphere && window.BoraSoundSphere.mount) {
        window.BoraSoundSphere.mount(stageContent);
      }
    }

  }
  /* ========================================================================
     НЕОН-ФРИОН 3D-СФЕРА ЭПОХ (ШАГ 1: АУДИО И ГЕОМЕТРИЯ)
     ======================================================================== */
  let neonAudioCtx = null;
  let neonAnalyser = null;
  let neonDataArray = null;

  function initNeonAudioAnalyser() {
    if (neonAnalyser || !radioAudio) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      neonAudioCtx = new AudioCtx();
      const source = neonAudioCtx.createMediaElementSource(radioAudio);
      neonAnalyser = neonAudioCtx.createAnalyser();
      neonAnalyser.fftSize = 128;
      source.connect(neonAnalyser);
      neonAnalyser.connect(neonAudioCtx.destination);
      neonDataArray = new Uint8Array(neonAnalyser.frequencyBinCount);
    } catch (_) {
      neonAnalyser = null;
    }
  }

  function getNeonShapeCoords(shapeIdx, i, total) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / total);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;

    if (shapeIdx === 0) {
      return {
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.sin(phi) * Math.sin(theta),
        z: Math.cos(phi)
      };
    } else if (shapeIdx === 1) {
      const strand = i % 2 === 0 ? 1 : -1;
      const t = (i / total) * Math.PI * 4 - Math.PI * 2;
      const y = ((i / total) - 0.5) * 2.1;
      return {
        x: Math.cos(t) * 0.62 * strand,
        y,
        z: Math.sin(t) * 0.62 * strand
      };
    } else if (shapeIdx === 2) {
      const u = (i / total) * Math.PI * 14;
      const v = (i / total) * Math.PI * 2;
      const R = 0.78;
      const r = 0.34;
      return {
        x: (R + r * Math.cos(u)) * Math.cos(v),
        y: r * Math.sin(u) * 1.3,
        z: (R + r * Math.cos(u)) * Math.sin(v)
      };
    } else {
      const sx = Math.sin(phi) * Math.cos(theta);
      const sy = Math.sin(phi) * Math.sin(theta);
      const sz = Math.cos(phi);
      const norm = Math.abs(sx) + Math.abs(sy) + Math.abs(sz) || 1;
      return {
        x: (sx / norm) * 1.28,
        y: (sy / norm) * 1.28,
        z: (sz / norm) * 1.28
      };
    }
  }
  function mountNeonFreonSphere(container) {
    const canvas = document.createElement('canvas');
    canvas.id = 'neon-freon-canvas';
    canvas.style.cssText = 'width:100%;flex:1;min-height:220px;display:block;touch-action:none;cursor:pointer;';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const PARTICLE_COUNT = 85;
    const FREON_COLORS = [
      '#00F5FF', // Ледяной фрион
      '#0080FF', // Электрик-синий
      '#39FF14', // Кислотный лайм
      '#FF007F', // Безумная маджента
      '#BC13FE', // Ультрафиолет
      '#FF6B00'  // Неоновый оранж
    ];

    let w = 320;
    let h = 320;
    let cx = 160;
    let cy = 160;
    let baseRadius = 92;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(240, rect.width || 320);
      h = Math.max(220, rect.height || 300);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w * 0.5;
      cy = h * 0.5;
      baseRadius = Math.min(w, h) * 0.31;
    }

    resize();
    const ro = new ResizeObserver(() => {
      if (document.body.contains(canvas)) resize();
    });
    ro.observe(canvas);

    const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
      const p0 = getNeonShapeCoords(0, i, PARTICLE_COUNT);
      return {
        x: p0.x,
        y: p0.y,
        z: p0.z,
        vx: 0,
        vy: 0,
        color: FREON_COLORS[i % FREON_COLORS.length],
        size: 1.8 + (i % 4) * 0.65,
        phase: Math.random() * Math.PI * 2
      };
    });

    let currentShape = 0;
    let lastMorphTime = performance.now();
    let shockwave = 0;
    let pointer = { x: -9999, y: -9999, active: false };
    let trail = [];

    function triggerMorphAndShock() {
      currentShape = (currentShape + 1) % 4;
      lastMorphTime = performance.now();
      shockwave = 1.0;
      particles.forEach(p => {
        p.vx += (Math.random() - 0.5) * 0.14;
        p.vy += (Math.random() - 0.5) * 0.14;
      });
    }

    canvas.addEventListener('pointerdown', (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      triggerMorphAndShock();
    });

    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      trail.push({
        x: pointer.x,
        y: pointer.y,
        life: 1,
        color: FREON_COLORS[Math.floor(Math.random() * FREON_COLORS.length)]
      });
      if (trail.length > 22) trail.shift();
    });

    canvas.addEventListener('pointerleave', () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    });

    let lastTrackKey = '';

    function render(now) {
      if (!document.body.contains(canvas)) {
        ro.disconnect();
        return;
      }

      const t = now * 0.001;

      const currTrackKey = state.currentLiveTrack ? `${state.currentLiveTrack.categoryKey}_${state.currentLiveTrack.id}` : '';
      if (currTrackKey && currTrackKey !== lastTrackKey) {
        if (lastTrackKey !== '') triggerMorphAndShock();
        lastTrackKey = currTrackKey;
      }
      if (now - lastMorphTime > 14000) {
        triggerMorphAndShock();
      }

      let bass = 0;
      let mid = 0;
      if (!state.isMuted && neonAnalyser && neonDataArray) {
        if (neonAudioCtx && neonAudioCtx.state === 'suspended') {
          neonAudioCtx.resume().catch(() => {});
        }
        neonAnalyser.getByteFrequencyData(neonDataArray);
        let bSum = 0;
        let mSum = 0;
        for (let i = 0; i < 8; i++) bSum += neonDataArray[i];
        for (let i = 8; i < 28; i++) mSum += neonDataArray[i];
        bass = bSum / (8 * 255);
        mid = mSum / (20 * 255);
      } else if (!state.isMuted) {
        bass = 0.35 + 0.35 * Math.pow(0.5 + 0.5 * Math.sin(t * 4.2), 2);
        mid = 0.25 + 0.25 * Math.sin(t * 6.5);
      } else {
        bass = 0.12 + 0.08 * Math.sin(t * 2.1);
        mid = 0.1;
      }

      if (shockwave > 0) shockwave = Math.max(0, shockwave - 0.025);

      ctx.clearRect(0, 0, w, h);

      const coreR = baseRadius * (1.25 + bass * 0.45 + shockwave * 0.4);
      const coreGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, coreR);
      coreGlow.addColorStop(0, 'rgba(0, 245, 255, 0.34)');
      coreGlow.addColorStop(0.45, 'rgba(188, 19, 254, 0.16)');
      coreGlow.addColorStop(0.75, 'rgba(57, 255, 20, 0.07)');
      coreGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, w, h);

      if (shockwave > 0.01) {
        ctx.save();
        ctx.strokeStyle = `rgba(0, 245, 255, ${(shockwave * 0.75).toFixed(2)})`;
        ctx.shadowColor = '#00F5FF';
        ctx.shadowBlur = 16;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, baseRadius * (0.6 + (1 - shockwave) * 1.45), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      const rotY = t * (0.55 + mid * 0.5);
      const rotX = Math.sin(t * 0.38) * 0.42;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = [];
      const dynamicRadius = baseRadius * (1 + bass * 0.32 + shockwave * 0.18);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i];
        const target = getNeonShapeCoords(currentShape, i, PARTICLE_COUNT);

        p.x += (target.x - p.x) * 0.055 + p.vx;
        p.y += (target.y - p.y) * 0.055 + p.vy;
        p.z += (target.z - p.z) * 0.055;
        p.vx *= 0.88;
        p.vy *= 0.88;

        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const fov = 3.2;
        const scale = fov / (fov + z2);
        let sx = cx + x1 * dynamicRadius * scale;
        let sy = cy + y2 * dynamicRadius * scale;

        if (pointer.active) {
          const dx = sx - pointer.x;
          const dy = sy - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 78 && dist > 0.1) {
            const force = (78 - dist) / 78;
            sx += (dx / dist) * force * 34;
            sy += (dy / dist) * force * 34;
          }
        }

        projected.push({
          sx,
          sy,
          z: z2,
          scale,
          color: p.color,
          size: p.size * scale * (1 + bass * 0.45),
          phase: p.phase
        });
      }

      projected.sort((a, b) => b.z - a.z);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const maxLinkDist = baseRadius * 0.44;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const d2 = dx * dx + dy * dy;
          if (d2 < maxLinkDist * maxLinkDist) {
            const alpha = (1 - Math.sqrt(d2) / maxLinkDist) * 0.42;
            ctx.strokeStyle = a.color;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        const flicker = 0.75 + 0.25 * Math.sin(t * 5 + pt.phase);
        ctx.globalAlpha = Math.min(1, (0.45 + pt.scale * 0.55) * flicker);
        ctx.fillStyle = pt.color;
        ctx.shadowColor = pt.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, Math.max(1.4, pt.size), 0, Math.PI * 2);
        ctx.fill();

        if (pt.z < 0) {
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, Math.max(0.7, pt.size * 0.42), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        const tr = trail[i];
        tr.life -= 0.05;
        if (tr.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = tr.life * 0.8;
        ctx.fillStyle = tr.color;
        ctx.shadowColor = tr.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(tr.x, tr.y, 4 * tr.life, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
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
        view.append(badge);
    mountNeonFreonSphere(view);
    view.append(card);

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
     НОТНЫЙ ПЛЕЙЛИСТ: Неоновые карточки Эпох -> Теория / Практика -> Партитура
     ======================================================================== */
  const PLAYLIST_ERA_VISUALS = {
    universe:        { shortTitle: 'Эпоха I',           border: '#00F5FF', color: 'rgba(0, 245, 255, 0.24)',   glow: 'rgba(0, 245, 255, 0.65)' },
    ancient:         { shortTitle: 'Эпоха II',          border: '#FFD166', color: 'rgba(255, 209, 102, 0.26)', glow: 'rgba(255, 209, 102, 0.65)' },
    modern_early:    { shortTitle: 'Эпоха III',         border: '#FB923C', color: 'rgba(251, 146, 60, 0.26)',  glow: 'rgba(251, 146, 60, 0.68)' },
    industrial_space:{ shortTitle: 'Эпоха IV',         border: '#C084FC', color: 'rgba(192, 132, 252, 0.26)', glow: 'rgba(192, 132, 252, 0.68)' },
    gilgamesh:       { shortTitle: 'Эпос о Гильгамеше', border: '#F5B041', color: 'rgba(245, 176, 65, 0.26)',  glow: 'rgba(245, 176, 65, 0.68)' },
    sport:           { shortTitle: 'Спорт',             border: '#39FF14', color: 'rgba(57, 255, 20, 0.22)',   glow: 'rgba(57, 255, 20, 0.65)' },
    piter:           { shortTitle: 'Питер',             border: '#38BDF8', color: 'rgba(56, 189, 248, 0.24)',  glow: 'rgba(56, 189, 248, 0.65)' },
    dead_languages:  { shortTitle: 'Мёртвые языки',     border: '#FF4D6D', color: 'rgba(255, 77, 109, 0.24)',  glow: 'rgba(255, 77, 109, 0.68)' }
  };

  function formatTracksCountRu(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} трек`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} трека`;
    return `${n} треков`;
  }

  function createPlaylistArtifactIcon(key, border, glow) {
    const svgNS = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 64 64');
    svg.setAttribute('style', `width:48px;height:48px;overflow:visible;filter:drop-shadow(0 0 10px ${glow}) drop-shadow(0 0 2px #FFFFFF);`);

    const make = (tag, attrs) => {
      const node = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
      return node;
    };

    if (key === 'universe') {
      svg.append(
        make('ellipse', { cx: '32', cy: '32', rx: '23', ry: '10', transform: 'rotate(-24 32 32)', fill: 'rgba(0,245,255,0.14)', stroke: border, 'stroke-width': '2.2' }),
        make('ellipse', { cx: '32', cy: '32', rx: '15', ry: '6.5', transform: 'rotate(28 32 32)', fill: 'none', stroke: '#BAE6FD', 'stroke-width': '1.6', 'stroke-dasharray': '6 4' }),
        make('circle', { cx: '32', cy: '32', r: '4.5', fill: '#FFFFFF' }),
        make('path', { d: 'M48 13 L49.5 16.5 L53 18 L49.5 19.5 L48 23 L46.5 19.5 L43 18 L46.5 16.5 Z', fill: '#FFE599' })
      );
    } else if (key === 'ancient') {
      svg.append(
        make('rect', { x: '20', y: '48', width: '24', height: '5', rx: '2', fill: 'rgba(255,209,102,0.25)', stroke: border, 'stroke-width': '2' }),
        make('rect', { x: '23', y: '27', width: '18', height: '21', fill: 'rgba(255,209,102,0.16)', stroke: border, 'stroke-width': '2' }),
        make('path', { d: 'M28 27 V48 M32 27 V48 M36 27 V48', stroke: '#FFF3B0', 'stroke-width': '1.4', opacity: '0.8' }),
        make('rect', { x: '19', y: '23', width: '26', height: '4', rx: '2', fill: 'rgba(255,209,102,0.3)', stroke: border, 'stroke-width': '2' }),
        make('path', { d: 'M32 8 C37 13 38 18 32 21 C26 18 27 13 32 8 Z', fill: '#FF9F1C', stroke: '#FFFFFF', 'stroke-width': '1.4' })
      );
    } else if (key === 'modern_early') {
      svg.append(
        make('circle', { cx: '32', cy: '33', r: '20', fill: 'rgba(251,146,60,0.18)', stroke: border, 'stroke-width': '2.3' }),
        make('circle', { cx: '32', cy: '33', r: '14', fill: 'none', stroke: '#FED7AA', 'stroke-width': '1.3', 'stroke-dasharray': '3 3' }),
        make('path', { d: 'M32 9 V13 M28 9 H36', stroke: border, 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
        make('polygon', { points: '32,20 36,33 32,46 28,33', fill: 'rgba(255,237,213,0.28)', stroke: '#FFFFFF', 'stroke-width': '1.6', 'stroke-linejoin': 'round' }),
        make('circle', { cx: '32', cy: '33', r: '2.5', fill: border })
      );
    } else if (key === 'industrial_space') {
      svg.append(
        make('ellipse', { cx: '32', cy: '32', rx: '22', ry: '8.5', transform: 'rotate(0 32 32)', fill: 'none', stroke: border, 'stroke-width': '2' }),
        make('ellipse', { cx: '32', cy: '32', rx: '22', ry: '8.5', transform: 'rotate(60 32 32)', fill: 'none', stroke: '#E9D5FF', 'stroke-width': '1.8' }),
        make('ellipse', { cx: '32', cy: '32', rx: '22', ry: '8.5', transform: 'rotate(-60 32 32)', fill: 'none', stroke: border, 'stroke-width': '1.8' }),
        make('circle', { cx: '32', cy: '32', r: '4.5', fill: '#FFFFFF', stroke: border, 'stroke-width': '1.6' }),
        make('circle', { cx: '51', cy: '28', r: '2.2', fill: '#00F5FF' })
      );
    } else if (key === 'gilgamesh') {
      svg.append(
        make('rect', { x: '17', y: '11', width: '30', height: '42', rx: '6', fill: 'rgba(245,176,65,0.22)', stroke: border, 'stroke-width': '2.3' }),
        make('path', { d: 'M23 20 H34 M27 17 V24 M38 20 H42 M23 31 H30 M34 31 H41 M37 28 V35 M23 42 H36 M31 39 V46', stroke: '#FFF3B0', 'stroke-width': '2', 'stroke-linecap': 'round' })
      );
    } else if (key === 'sport') {
      svg.append(
        make('polygon', { points: '25,30 39,30 34,53 30,53', fill: 'rgba(57,255,20,0.24)', stroke: border, 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
        make('line', { x1: '23', y1: '30', x2: '41', y2: '30', stroke: '#FFFFFF', 'stroke-width': '2.4', 'stroke-linecap': 'round' }),
        make('path', { d: 'M32 10 C39 16 40 23 32 27 C24 23 25 16 32 10 Z', fill: 'rgba(255,209,102,0.45)', stroke: '#FFE599', 'stroke-width': '2' })
      );
    } else if (key === 'piter') {
      svg.append(
        make('line', { x1: '32', y1: '10', x2: '32', y2: '33', stroke: '#FFE599', 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
        make('path', { d: 'M10 45 H22 L29 29 M54 45 H42 L35 29', fill: 'none', stroke: border, 'stroke-width': '2.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
        make('path', { d: 'M12 51 Q22 48 32 51 T52 51', fill: 'none', stroke: '#BAE6FD', 'stroke-width': '1.8', 'stroke-linecap': 'round' })
      );
    } else {
      svg.append(
        make('polygon', { points: '32,10 51,21 51,43 32,54 13,43 13,21', fill: 'rgba(255,77,109,0.2)', stroke: border, 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
        make('path', { d: 'M27 20 V44 M27 23 L38 30 L27 36 M27 33 L39 42', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '2.3', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
      );
    }

    return svg;
  }

  function getEraDualFolderTracks(era, folderKey) {
    const eraTracks = state.allTracks.filter(era.filter);
    const filtered = folderKey === 'theory'
      ? eraTracks.filter(t => t.categoryKey === 'science')
      : eraTracks.filter(t => t.categoryKey !== 'science');
    return [...filtered].sort((a, b) => (a.sortDate || 0) - (b.sortDate || 0));
  }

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

    if (!document.getElementById('bora-mix-levitate-style')) {
      const st = document.createElement('style');
      st.id = 'bora-mix-levitate-style';
      st.textContent = `
        @keyframes boraArtifactFloat {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-7px) scale(1.03); }
        }
        .mix-artifact-btn:active { transform: scale(0.93) !important; }
      `;
      document.head.appendChild(st);
    }

    const header = el('div', 'playlist-header');
    const crumb = el('span', 'playlist-breadcrumb', `Нотный стан • Эпохи (${state.allTracks.length})`);
    crumb.style.textAlign = 'left';
    header.appendChild(crumb);

    const grid = el('div', 'playlist-artifacts-grid');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(2, minmax(132px, 154px));gap:10px 14px;justify-content:center;align-items:center;padding:4px 0 10px;';

    let cardIndex = 0;
    const buildArtifactCard = (key, titleText, subText, onClick) => {
      const vis = PLAYLIST_ERA_VISUALS[key] || {
        shortTitle: titleText,
        border: '#FFD166',
        color: 'rgba(255, 209, 102, 0.24)',
        glow: 'rgba(255, 209, 102, 0.65)'
      };
      const delay = (cardIndex * 0.28).toFixed(2);
      cardIndex += 1;

      const btn = el('button', 'mix-artifact-btn');
      btn.type = 'button';
      btn.style.cssText = [
        'width: 100%',
        'padding: 10px 8px',
        'border-radius: 20px',
        `border: 1.5px solid ${vis.border}`,
        `background: radial-gradient(circle at 50% 25%, ${vis.color}, rgba(7,12,28,0.84))`,
        `box-shadow: 0 10px 26px rgba(0,0,0,0.55), inset 0 0 16px ${vis.color}`,
        'color: #F4F7FB',
        'font-family: inherit',
        'cursor: pointer',
        'display: flex',
        'flex-direction: column',
        'align-items: center',
        'justify-content: center',
        'gap: 4px',
        `animation: boraArtifactFloat 3.4s ease-in-out ${delay}s infinite`
      ].join(';');

      const iconSvg = createPlaylistArtifactIcon(key, vis.border, vis.glow);
      const titleSpan = el('span', '', vis.shortTitle);
      titleSpan.style.cssText = 'font-size:0.94rem;font-weight:800;letter-spacing:0.02em;text-align:center;line-height:1.15;text-shadow:0 2px 8px rgba(0,0,0,0.8);';

      const subSpan = el('span', '', subText);
      subSpan.style.cssText = 'font-size:0.7rem;font-weight:500;opacity:0.84;letter-spacing:0.03em;';

      btn.append(iconSvg, titleSpan, subSpan);
      btn.addEventListener('click', onClick);
      return btn;
    };

    ERAS_CONFIG.forEach(era => {
      const count = state.allTracks.filter(era.filter).length;
      const card = buildArtifactCard(era.key, era.title, formatTracksCountRu(count), () => {
        state.selectedEraKey = era.key;
        state.selectedExtraKey = null;
        if (era.key === 'universe') {
          state.selectedCategoryKey = 'nature';
          state.playlistStep = 'tracks';
        } else {
          state.selectedCategoryKey = null;
          state.playlistStep = 'categories';
        }
        renderPlaylistView();
      });
      grid.appendChild(card);
    });

    EXTRA_PLAYLIST_SECTIONS.forEach(sec => {
      const extraList = state.extraTracks[sec.key] || [];
      const subText = extraList.length ? formatTracksCountRu(extraList.length) : 'Скоро';
      const card = buildArtifactCard(sec.key, sec.title, subText, () => {
        state.selectedExtraKey = sec.key;
        state.selectedEraKey = null;
        state.selectedCategoryKey = null;
        if (extraList.length) {
          state.playlistStep = 'extra_tracks';
          renderPlaylistView();
        } else {
          renderExtraSectionStub(sec);
        }
      });
      grid.appendChild(card);
    });

    stageContent.append(header, grid);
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

    if (era.key === 'universe') {
      state.selectedCategoryKey = 'nature';
      state.playlistStep = 'tracks';
      renderScoreList();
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

    const staff = el('div', 'staff-container');
    const folders = [
      { key: 'theory', title: 'Теория', desc: 'Основоположники наук и открытия' },
      { key: 'practice', title: 'Практика', desc: 'Изобретения, транспорт и первооткрыватели' }
    ];

    folders.forEach(folder => {
      const matching = getEraDualFolderTracks(era, folder.key);
      const btn = el('button', 'staff-node');
      const head = el('span', 'note-head');
      const title = el('div', 'staff-node-title', folder.title);
      const meta = el('div', 'staff-node-meta', `${folder.desc} • ${formatTracksCountRu(matching.length)}`);
      btn.append(head, title, meta);

      btn.addEventListener('click', () => {
        state.selectedCategoryKey = folder.key;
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
    if (!era) {
      state.playlistStep = 'eras';
      renderStaffEras();
      return;
    }

    const isUniverse = era.key === 'universe';
    let folderTitle = 'Природа и Земля';
    let tracks = [];

    if (isUniverse) {
      state.selectedCategoryKey = 'nature';
      state.currentTheme = era.theme || 'cosmos';
      tracks = state.allTracks.filter(era.filter);
    } else {
      const folderKey = state.selectedCategoryKey === 'theory' ? 'theory' : 'practice';
      state.selectedCategoryKey = folderKey;
      folderTitle = folderKey === 'theory' ? 'Теория' : 'Практика';
      state.currentTheme = folderKey === 'theory' ? 'sky' : 'horizon';
      tracks = getEraDualFolderTracks(era, folderKey);
    }

    const header = el('div', 'playlist-header');
    const backBtn = el('button', 'playlist-back-btn', isUniverse ? '← Эпохи' : '← Направления');
    backBtn.addEventListener('click', () => {
      state.playlistStep = isUniverse ? 'eras' : 'categories';
      renderPlaylistView();
    });
    const crumb = el('span', 'playlist-breadcrumb', isUniverse ? era.title : `${era.title} • ${folderTitle}`);
    header.append(backBtn, crumb);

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

    /* ========================================================================
     8 СТИХИЙ ЭПОХ ДЛЯ КАРТОЧКИ ПЕСНИ В ПЛЕЙЛИСТЕ
     ======================================================================== */
  function getTrackElementType(track) {
    if (track.extraKey === 'gilgamesh') return 'gilgamesh'; // Огонь и обожжённая глина
    if (track.extraKey === 'sport') return 'sport';         // Воздух и молния скорости
    if (track.extraKey === 'piter') return 'piter';         // Вода и туман Невы
    if (track.extraKey === 'dead_languages') return 'runes';// Древний камень и руны
    if (track.categoryKey === 'nature') return 'milkyway';  // Эпоха I: Млечный Путь, вода и лес
    const y = track.sortDate || 0;
    if (y < 500) return 'stones_fire';                      // Эпоха II: Камни, огонь и воздух
    if (y < 1850) return 'steam_gears';                     // Эпоха III: Пар, огонь и шестерни
    return 'atom_cosmos';                                   // Эпоха IV: Электричество и космос
  }

 
     
           function mountEraElementScene(canvas, track, audioEl) {
       if (track.extraKey === 'sport' && window.BoraSportVisuals && window.BoraSportVisuals.mount) {
      window.BoraSportVisuals.mount(canvas, track, audioEl);
      return;
    }
    if (track.extraKey === 'gilgamesh' && window.BoraGilgameshVisuals && window.BoraGilgameshVisuals.mount) {
      window.BoraGilgameshVisuals.mount(canvas, track, audioEl);
      return;
    }
    if (!track.extraKey) {
      if (track.categoryKey === 'nature' && window.BoraEra1Visuals && window.BoraEra1Visuals.mount) {
        window.BoraEra1Visuals.mount(canvas, track, audioEl);
        return;
      }
      const y = track.sortDate || 0;
      if (y < 500 && window.BoraEra2Visuals && window.BoraEra2Visuals.mount) {
        window.BoraEra2Visuals.mount(canvas, track, audioEl);
        return;
      }
      if (y >= 500 && y < 1850 && window.BoraEra3Visuals && window.BoraEra3Visuals.mount) {
        window.BoraEra3Visuals.mount(canvas, track, audioEl);
        return;
      }
      if (y >= 1850 && window.BoraEra4Visuals && window.BoraEra4Visuals.mount) {
        window.BoraEra4Visuals.mount(canvas, track, audioEl);
        return;
      }
    }

    const ctx = canvas.getContext('2d');
    const mode = getTrackElementType(track);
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

    let pointer = { x: -999, y: -999, active: false };
    let pulseBoost = 0;

    canvas.addEventListener('pointerdown', (e) => {
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top, active: true };
      pulseBoost = 1;
    });
    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top, active: true };
    });
    canvas.addEventListener('pointerleave', () => {
      pointer.active = false;
    });

    const pts = Array.from({ length: 95 }, (_, i) => ({
      a: (i / 95) * Math.PI * 2,
      r: 0.15 + Math.random() * 0.85,
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.6,
      vy: -(0.3 + Math.random() * 0.9),
      size: 1.5 + Math.random() * 2.8,
      phase: Math.random() * Math.PI * 2
    }));

    function draw(now) {
      if (!document.body.contains(canvas)) {
        ro.disconnect();
        return;
      }
      const t = now * 0.001;
      const isPlaying = audioEl && !audioEl.paused;
      const beat = isPlaying ? (0.5 + 0.5 * Math.sin(t * 5.2)) : 0.15;
      if (pulseBoost > 0) pulseBoost = Math.max(0, pulseBoost - 0.03);
      const energy = beat + pulseBoost * 0.6;

      ctx.clearRect(0, 0, w, h);

      if (mode === 'milkyway') {
        const g = ctx.createRadialGradient(cx, cy * 0.85, 6, cx, cy * 0.85, Math.min(w, h) * 0.55);
        g.addColorStop(0, 'rgba(0, 245, 255, 0.32)');
        g.addColorStop(0.5, 'rgba(57, 255, 20, 0.12)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        pts.forEach((p, i) => {
          const arm = (i % 3) * ((Math.PI * 2) / 3);
          const dist = p.r * Math.min(w, h) * 0.42;
          const ang = arm + p.r * 3.4 - t * (0.35 + energy * 0.25);
          const sx = cx + Math.cos(ang) * dist;
          const sy = cy * 0.82 + Math.sin(ang) * dist * 0.52;
          ctx.fillStyle = i % 3 === 0 ? '#00F5FF' : (i % 3 === 1 ? '#39FF14' : '#B8F2E6');
          ctx.beginPath();
          ctx.arc(sx, sy, p.size * (0.8 + energy * 0.3), 0, Math.PI * 2);
          ctx.fill();
        });

        for (let k = 0; k < 3; k++) {
          ctx.strokeStyle = `rgba(0, 245, 255, ${(0.45 - k * 0.1).toFixed(2)})`;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          for (let x = 8; x <= w - 8; x += 6) {
            const y = h - 24 - k * 10 + Math.sin(x * 0.035 + t * (2 + k) + k) * (5 + energy * 4);
            if (x === 8) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      } else if (mode === 'stones_fire') {
        const fireG = ctx.createRadialGradient(cx, cy + 25, 6, cx, cy + 10, Math.min(w, h) * 0.52);
        fireG.addColorStop(0, 'rgba(255, 130, 20, 0.48)');
        fireG.addColorStop(0.55, 'rgba(255, 69, 0, 0.16)');
        fireG.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = fireG;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = 'rgba(20, 16, 26, 0.88)';
        ctx.strokeStyle = 'rgba(255, 175, 80, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.fillRect(cx - 58, cy - 22, 22, 78);
        ctx.strokeRect(cx - 58, cy - 22, 22, 78);
        ctx.fillRect(cx + 36, cy - 22, 22, 78);
        ctx.strokeRect(cx + 36, cy - 22, 22, 78);
        ctx.fillRect(cx - 68, cy - 38, 136, 18);
        ctx.strokeRect(cx - 68, cy - 38, 136, 18);

        pts.forEach((p, i) => {
          if (i < 55) {
            p.y += p.vy * (1 + energy);
            p.x += Math.sin(t * 3 + p.phase) * 0.004;
            if (p.y < 0.15) { p.y = 0.85; p.x = 0.38 + Math.random() * 0.24; }
            ctx.fillStyle = i % 2 === 0 ? '#FFB703' : '#FF5400';
            ctx.beginPath();
            ctx.arc(p.x * w, p.y * h, p.size * 0.9, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const wy = ((p.y + t * 0.04) % 1) * h * 0.7;
            const wx = ((p.x + t * 0.25) % 1) * w;
            ctx.strokeStyle = 'rgba(255, 224, 178, 0.22)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(wx, wy);
            ctx.lineTo(wx + 24, wy - 3);
            ctx.stroke();
          }
        });
      } else if (mode === 'steam_gears') {
        const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, Math.min(w, h) * 0.5);
        glow.addColorStop(0, 'rgba(245, 176, 65, 0.35)');
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        [0, 1].forEach(gIdx => {
          const gx = gIdx === 0 ? cx - 26 : cx + 32;
          const gy = gIdx === 0 ? cy - 8 : cy + 16;
          const rad = gIdx === 0 ? 42 : 28;
          const teeth = gIdx === 0 ? 12 : 9;
          const dir = gIdx === 0 ? 1 : -1;

          ctx.save();
          ctx.translate(gx, gy);
          ctx.rotate(t * (0.6 + energy * 0.4) * dir);
          ctx.strokeStyle = '#FFB703';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, rad, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, 0, rad * 0.4, 0, Math.PI * 2);
          ctx.stroke();

          for (let k = 0; k < teeth; k++) {
            const ang = (k / teeth) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
            ctx.lineTo(Math.cos(ang) * (rad + 7), Math.sin(ang) * (rad + 7));
            ctx.stroke();
          }
          ctx.restore();
        });

        pts.slice(0, 35).forEach(p => {
          p.y += p.vy * 0.8;
          if (p.y < 0.05) { p.y = 0.95; p.x = 0.2 + Math.random() * 0.6; }
          const r = 10 + (1 - p.y) * 18;
          ctx.fillStyle = `rgba(255, 240, 215, ${(p.y * 0.14).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.x * w + Math.sin(t + p.phase) * 10, p.y * h, r, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (mode === 'piter') {
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
        sky.addColorStop(0.6, 'rgba(245, 176, 65, 0.18)');
        sky.addColorStop(1, 'rgba(6, 15, 35, 0.6)');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        const waterY = h * 0.68;
        const lift = 0.45 + Math.sin(t * 0.5) * 0.15 + energy * 0.08;

        ctx.strokeStyle = '#7DD3FC';
        ctx.shadowColor = '#00F5FF';
        ctx.shadowBlur = 10;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(20, waterY);
        ctx.lineTo(cx - 48, waterY);
        ctx.lineTo(cx - 48 + Math.cos(-lift) * 44, waterY + Math.sin(-lift) * 44);
        ctx.moveTo(w - 20, waterY);
        ctx.lineTo(cx + 48, waterY);
        ctx.lineTo(cx + 48 - Math.cos(-lift) * 44, waterY + Math.sin(-lift) * 44);
        ctx.stroke();

        ctx.strokeStyle = '#FFD166';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, waterY - 75);
        ctx.lineTo(cx, waterY - 22);
        ctx.stroke();
        ctx.shadowBlur = 0;

        for (let k = 0; k < 14; k++) {
          const wy = waterY + 8 + k * 4.5;
          const span = 18 + Math.sin(t * 3 + k) * 12;
          ctx.strokeStyle = k % 2 === 0 ? 'rgba(0, 245, 255, 0.45)' : 'rgba(255, 209, 102, 0.45)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(cx - span, wy);
          ctx.lineTo(cx + span, wy);
          ctx.stroke();
        }
      } else if (mode === 'gilgamesh' || mode === 'runes') {
        const glyphs = mode === 'gilgamesh'
          ? ['𒀭', '𒈗', '𒆠', '𒌓', '𒀀', '𒂍', '𒃲']
          : ['Ω', 'Ψ', 'Δ', 'Σ', 'ᚱ', 'ᛟ', 'ᚨ', '𓂀', '𓆣'];

        ctx.font = 'bold 18px serif';
        pts.slice(0, 28).forEach((p, i) => {
          const gx = ((p.x + Math.sin(t * 0.4 + p.phase) * 0.03) * (w - 40)) + 20;
          const gy = ((p.y - t * 0.04) % 1 + 1) % 1 * (h - 30) + 15;
          const alpha = 0.25 + 0.7 * (0.5 + 0.5 * Math.sin(t * 2.5 + p.phase));
          ctx.fillStyle = mode === 'gilgamesh'
            ? `rgba(255, 175, 65, ${(alpha * (0.7 + energy * 0.4)).toFixed(2)})`
            : `rgba(0, 245, 255, ${(alpha * (0.7 + energy * 0.4)).toFixed(2)})`;
          ctx.fillText(glyphs[i % glyphs.length], gx, gy);
        });
      } else if (mode === 'sport') {
        const flameG = ctx.createRadialGradient(cx, cy, 6, cx, cy, Math.min(w, h) * 0.48);
        flameG.addColorStop(0, 'rgba(57, 255, 20, 0.32)');
        flameG.addColorStop(0.5, 'rgba(255, 165, 0, 0.22)');
        flameG.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = flameG;
        ctx.fillRect(0, 0, w, h);

        for (let ring = 0; ring < 3; ring++) {
          ctx.strokeStyle = ring === 0 ? '#39FF14' : (ring === 1 ? '#00F5FF' : '#FFB703');
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(cx, cy, 48 + ring * 26 + energy * 8, 18 + ring * 10, t * (0.6 - ring * 0.2), 0, Math.PI * 2);
          ctx.stroke();
        }
      } else {
        const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.min(w, h) * 0.48);
        g.addColorStop(0, 'rgba(0, 245, 255, 0.38)');
        g.addColorStop(0.5, 'rgba(188, 19, 254, 0.18)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#00F5FF';
        ctx.shadowColor = '#00F5FF';
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.arc(cx, cy, 8 + energy * 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        const rx = Math.min(w, h) * 0.36;
        const ry = rx * 0.34;
        for (let k = 0; k < 3; k++) {
          const tilt = (k * Math.PI) / 3 + t * 0.25;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(tilt);
          ctx.strokeStyle = k === 0 ? 'rgba(0, 245, 255, 0.65)' : (k === 1 ? 'rgba(188, 19, 254, 0.65)' : 'rgba(57, 255, 20, 0.65)');
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();

          const eAng = t * (2.8 + k * 0.6 + energy) + k * 2;
          const ex = Math.cos(eAng) * rx;
          const ey = Math.sin(eAng) * ry;
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(ex, ey, 3.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  function renderTrackCard() {
    clearStage();
     setStageLock(true);
    const track = state.selectedTrack;
    if (!track) {
      state.playlistStep = state.selectedExtraKey ? 'extra_tracks' : 'tracks';
      renderPlaylistView();
      return;
    }

    let list = [];
    let folderCrumb = track.category;

    if (track.extraKey) {
      list = state.extraTracks[track.extraKey] || [];
    } else {
      let era = ERAS_CONFIG.find(e => e.key === state.selectedEraKey);
      if (!era) {
        era = ERAS_CONFIG.find(e => e.filter(track));
        if (era) state.selectedEraKey = era.key;
      }

      if (era && era.key === 'universe') {
        state.selectedCategoryKey = 'nature';
        list = state.allTracks.filter(era.filter);
        folderCrumb = 'Природа и Земля';
      } else if (era) {
        if (state.selectedCategoryKey !== 'theory' && state.selectedCategoryKey !== 'practice') {
          state.selectedCategoryKey = track.categoryKey === 'science' ? 'theory' : 'practice';
        }
        list = getEraDualFolderTracks(era, state.selectedCategoryKey);
        folderCrumb = state.selectedCategoryKey === 'theory' ? 'Теория' : 'Практика';
      } else {
        list = state.allTracks.filter(t => t.categoryKey === track.categoryKey);
      }
    }
    const curIdx = list.findIndex(t => t.id === track.id && t.audioUrl === track.audioUrl);

    state.currentTheme = track.theme || 'cosmos';
    const elemType = getTrackElementType(track);
    const isFreonGas = (elemType === 'milkyway' || elemType === 'atom_cosmos' || elemType === 'piter' || elemType === 'runes');
    const gasClass = isFreonGas ? ' freon' : '';

    const header = el('div', 'playlist-header');
    header.style.marginBottom = '4px';
    const backBtn = el('button', 'playlist-back-btn', '← Партитура');
    backBtn.addEventListener('click', () => {
      stopCardMedia();
      state.playlistStep = track.extraKey ? 'extra_tracks' : 'tracks';
      renderPlaylistView();
    });
    const crumb = el('span', 'playlist-breadcrumb', folderCrumb);
    header.append(backBtn, crumb);

    const view = el('div', 'track-stage-view');

    let elementCanvas = null;
    if (track.videoUrl) {
      const videoBox = el('div', 'song-video-box');
      const video = document.createElement('video');
      video.id = 'card-video-player';
      video.src = track.videoUrl;
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.addEventListener('play', muteRadioForExternalMedia);
      videoBox.appendChild(video);
      view.appendChild(videoBox);
    } else {
      elementCanvas = document.createElement('canvas');
      elementCanvas.className = 'track-element-canvas';
      view.appendChild(elementCanvas);
    }

    const card = el('div', 'nixie-player-card');
    if (isFreonGas) {
      card.style.borderColor = 'rgba(0, 245, 255, 0.35)';
      card.style.boxShadow = '0 12px 34px rgba(0, 0, 0, 0.65), inset 0 0 18px rgba(0, 220, 255, 0.08)';
    }

    const topMeta = el('div', '');
    topMeta.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;';
    const eraLamp = el('span', 'nixie-tube' + gasClass, track.year || 'ЭПОХА');
    const genreTag = el('span', 'radio-cycle-label', track.genre || '');
    genreTag.style.marginBottom = '0';
    topMeta.append(eraLamp, genreTag);

    const title = el('div', 'nixie-title' + gasClass, track.title);

    let audioEl = null;
    if (!track.videoUrl) {
      audioEl = document.createElement('audio');
      audioEl.id = 'card-audio-player';
      audioEl.src = track.fullAudioUrl;
      audioEl.preload = 'metadata';
      audioEl.style.display = 'none';
      audioEl.addEventListener('play', muteRadioForExternalMedia);

      const controlsRow = el('div', 'nixie-controls-row');
      const playBtn = el('button', 'nixie-play-btn', '▶');
      if (isFreonGas) {
        playBtn.style.borderColor = 'rgba(0, 245, 255, 0.65)';
        playBtn.style.background = 'radial-gradient(circle at 35% 35%, rgba(0, 245, 255, 0.32), rgba(4, 14, 28, 0.92))';
        playBtn.style.color = '#DDFBFF';
      }

      const progCol = el('div', 'nixie-progress-col');
      const barBg = el('div', 'nixie-bar-bg');
      const barFill = el('div', 'nixie-bar-fill' + gasClass);
      barBg.appendChild(barFill);

      const timeRow = el('div', 'nixie-time-row');
      const curLamp = el('span', 'nixie-tube' + gasClass, '00:00');
      const totLamp = el('span', 'nixie-tube' + gasClass, track.duration || '00:00');
      timeRow.append(curLamp, totLamp);

      progCol.append(barBg, timeRow);
      controlsRow.append(audioEl, playBtn, progCol);
      card.append(topMeta, title, controlsRow);

      const syncPlayIcon = () => {
        playBtn.textContent = audioEl.paused ? '▶' : '❚❚';
      };
      playBtn.addEventListener('click', () => {
        if (audioEl.paused) audioEl.play().catch(() => {});
        else audioEl.pause();
        syncPlayIcon();
      });
      audioEl.addEventListener('play', syncPlayIcon);
      audioEl.addEventListener('pause', syncPlayIcon);
      audioEl.addEventListener('loadedmetadata', () => {
        if (isFinite(audioEl.duration) && audioEl.duration > 0) {
          totLamp.textContent = formatTime(audioEl.duration);
        }
      });
      audioEl.addEventListener('timeupdate', () => {
        curLamp.textContent = formatTime(audioEl.currentTime);
        if (isFinite(audioEl.duration) && audioEl.duration > 0) {
          const pct = Math.min(100, (audioEl.currentTime / audioEl.duration) * 100);
          barFill.style.width = `${pct.toFixed(1)}%`;
        }
      });
      barBg.addEventListener('click', (e) => {
        if (!isFinite(audioEl.duration) || audioEl.duration <= 0) return;
        const rect = barBg.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        audioEl.currentTime = ratio * audioEl.duration;
      });
      audioEl.addEventListener('ended', () => {
        if (curIdx >= 0 && curIdx < list.length - 1) {
          state.selectedTrack = list[curIdx + 1];
          renderPlaylistView();
          const nextAudio = document.getElementById('card-audio-player');
          if (nextAudio) nextAudio.play().catch(() => {});
        }
      });
    } else {
      card.append(topMeta, title);
    }

    const factText = (track.fact || '').trim();
    if (factText) {
      const factEl = el('div', 'nixie-fact', factText);
      card.appendChild(factEl);

      if (factText.length > 95) {
        const moreBtn = el('button', 'nixie-more-btn', 'читать далее ▾');
        if (isFreonGas) moreBtn.style.color = '#5CF6FF';
        moreBtn.addEventListener('click', () => {
          const opened = factEl.classList.toggle('expanded');
          moreBtn.textContent = opened ? 'свернуть ▴' : 'читать далее ▾';
        });
        card.appendChild(moreBtn);
      }
    }

    const slug = (track.audioUrl || '').replace(/\.m4a$/i, '').split('-')[0].toLowerCase() || String(track.id);
    const shareUrl = `${window.location.origin}${window.location.pathname}?track=${encodeURIComponent(slug)}`;

    const bottomActions = el('div', 'nixie-bottom-actions');
    const shareBtn = el('button', 'nixie-share-btn', 'Скопировать ссылку на песню');
    if (isFreonGas) {
      shareBtn.style.borderColor = 'rgba(0, 245, 255, 0.4)';
      shareBtn.style.background = 'rgba(0, 245, 255, 0.1)';
      shareBtn.style.color = '#DDFBFF';
    }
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
    bottomActions.appendChild(shareBtn);
    card.appendChild(bottomActions);

    if (list.length > 1 && curIdx >= 0) {
      const navRow = el('div', 'card-nav-row');
      navRow.style.cssText = 'display:flex;gap:8px;width:100%;margin-top:2px;';

      const glassNavBtnStyle = 'flex:1;padding:9px 12px;border-radius:12px;border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.07);backdrop-filter:blur(10px);color:#F4F7FB;font-size:0.82rem;font-weight:600;cursor:pointer;transition:background 0.2s ease;';

      const prevBtn = el('button', '', '← Предыдущий');
      const nextBtn = el('button', '', 'Следующий →');
      prevBtn.type = 'button';
      nextBtn.type = 'button';

      prevBtn.style.cssText = glassNavBtnStyle + (curIdx <= 0 ? 'opacity:0.35;pointer-events:none;' : '');
      nextBtn.style.cssText = glassNavBtnStyle + (curIdx >= list.length - 1 ? 'opacity:0.35;pointer-events:none;' : '');

      const switchTrack = (nextIndex) => {
        const wasPlaying = audioEl && !audioEl.paused;
        stopCardMedia();
        state.selectedTrack = list[nextIndex];
        renderPlaylistView();
        if (wasPlaying) {
          const nextAudio = document.getElementById('card-audio-player');
          if (nextAudio) nextAudio.play().catch(() => {});
        }
      };

      prevBtn.addEventListener('click', () => {
        if (curIdx > 0) switchTrack(curIdx - 1);
      });
      nextBtn.addEventListener('click', () => {
        if (curIdx < list.length - 1) switchTrack(curIdx + 1);
      });

      navRow.append(prevBtn, nextBtn);
      card.appendChild(navRow);
    }

    view.appendChild(card);
    stageContent.append(header, view);

    if (elementCanvas) {
      mountEraElementScene(elementCanvas, track, audioEl);
    }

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

    const h2 = el('h2', '', 'Гид по BORA FM');
    const p1 = el('p', '', 'Bora FM — радио о первых: музыкальная хроника главных открытий, изобретений и рекордов Вселенной и человечества.');

    const ruleBox = el(
      'div',
      'legal-box',
      'Правила прослушивания: слушать BORA FM можно и нужно свободно, а делиться ссылками на понравившиеся треки с друзьями — всегда приветствуется. Все музыкальные произведения, тексты и фонограммы на сайте являются авторскими (Часть IV ГК РФ): публичное воспроизведение, копирование и ретрансляция на сторонних ресурсах без согласия автора запрещены.'
    );

    const h3Guide = el('h3', '', 'Что и где искать на сайте');
    const guideList = document.createElement('ul');
    guideList.append(
      el('li', '', 'Эфир и Плейлист — круглосуточный прямой эфир идёт по мировому времени: все слушатели слышат одну песню в одну секунду. В эфир входят все композиции из «Плейлиста», где они разложены по 4 Эпохам («Теория» и «Практика») и тематическим циклам.'),
      el('li', '', 'Микс — отдельные авторские форматы вне основного эфира: аудиоразборы мировой классики («Книги»), исторические и научные подкасты («Истории»: выпуски о славянах, антропология, сомнолог, монолог ИИ), «Сказы», «Юмор», «Грусть» и подлинные народные песни («Воля»).'),
      el('li', '', 'Звук — интерактивная космическая сфера с уровнями от Сингулярности и Солнца до Луны и звуков биомов Земли.'),
      el('li', '', 'Игры, Медиа и Чат — угадывание открытий на время, архивные фото и видео, а также живой чат слушателей.')
    );

    const h3Coop = el('h3', '', 'Заказ и творческое сотрудничество');
    const coopList = document.createElement('ul');
    coopList.append(
      el('li', '', 'Предложить героя или историческое событие для новых выпусков BORA FM'),
      el('li', '', 'Заказать персональную песню или написание точного промпта под вашу задачу'),
      el('li', '', 'Обсудить совместные творческие проекты и идеи (автор открыт к различным форматам сотрудничества)')
    );

    const link = el('a', 'action-link-btn', 'Написать автору в Telegram (@' + TG_HANDLE + ')');
    link.href = TG_URL;
    link.target = '_blank';
    link.rel = 'noopener';

    panel.append(h2, p1, ruleBox, h3Guide, guideList, h3Coop, coopList, link);
    stageContent.appendChild(panel);
  }

  function renderOrderView() {
    renderKnowView();
  }
    function renderLinksView() {
    clearStage();
    const panel = el('div', 'info-panel');

    const h2 = el('h2', '', 'Связь и вещание');
    const p1 = el('p', '', 'BORA FM можно слушать не только на этом сайте, но и в популярных радиоприложениях и каталогах (просто введите BORA FM в поиске):');

    const grid = el('div', '');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(3, 1fr);gap:10px;margin:14px 0 16px;';

    const svgNS = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');
    const makeBadgeSvg = (key, color) => {
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 48 48');
      svg.setAttribute('style', `width:38px;height:38px;overflow:visible;filter:drop-shadow(0 0 8px ${color});`);
      const n = (tag, attrs) => {
        const node = document.createElementNS(svgNS, tag);
        Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
        return node;
      };
      if (key === 'pcradio') {
        svg.append(
          n('circle', { cx: '24', cy: '24', r: '18', fill: 'rgba(0,245,255,0.16)', stroke: color, 'stroke-width': '2' }),
          n('path', { d: 'M16 28 V20 A8 8 0 0 1 32 20 V28', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
          n('rect', { x: '13', y: '25', width: '5', height: '8', rx: '2', fill: color }),
          n('rect', { x: '30', y: '25', width: '5', height: '8', rx: '2', fill: color })
        );
      } else if (key === 'topradio') {
        svg.append(
          n('circle', { cx: '24', cy: '24', r: '18', fill: 'rgba(255,209,102,0.16)', stroke: color, 'stroke-width': '2' }),
          n('polygon', { points: '24,11 27.5,19 36,20 29.8,26 31.4,34.5 24,30.2 16.6,34.5 18.2,26 12,20 20.5,19', fill: 'rgba(255,209,102,0.32)', stroke: '#FFF3B0', 'stroke-width': '1.6', 'stroke-linejoin': 'round' })
        );
      } else {
        svg.append(
          n('circle', { cx: '24', cy: '24', r: '18', fill: 'rgba(192,132,252,0.18)', stroke: color, 'stroke-width': '2' }),
          n('circle', { cx: '24', cy: '24', r: '4', fill: '#FFFFFF' }),
          n('path', { d: 'M16 17 A11 11 0 0 0 16 31 M32 17 A11 11 0 0 1 32 31', fill: 'none', stroke: color, 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
          n('path', { d: 'M12 13 A16 16 0 0 0 12 35 M36 13 A16 16 0 0 1 36 35', fill: 'none', stroke: '#E9D5FF', 'stroke-width': '1.6', 'stroke-linecap': 'round' })
        );
      }
      return svg;
    };

    const emblems = [
      { key: 'pcradio', title: 'PCRADIO', sub: 'Приложение', color: '#00F5FF', bg: 'rgba(0, 245, 255, 0.14)' },
      { key: 'topradio', title: 'TopRadio', sub: 'Каталог', color: '#FFD166', bg: 'rgba(255, 209, 102, 0.14)' },
      { key: 'myradio24', title: 'MyRadio24', sub: 'Android / iOS', color: '#C084FC', bg: 'rgba(192, 132, 252, 0.16)' }
    ];

    emblems.forEach(item => {
      const card = el('div', '');
      card.style.cssText = [
        'display:flex',
        'flex-direction:column',
        'align-items:center',
        'justify-content:center',
        'gap:5px',
        'padding:12px 6px',
        'border-radius:16px',
        `border:1.5px solid ${item.color}`,
        `background:radial-gradient(circle at 50% 25%, ${item.bg}, rgba(7,12,28,0.86))`,
        `box-shadow:0 8px 20px rgba(0,0,0,0.5), inset 0 0 12px ${item.bg}`,
        'text-align:center'
      ].join(';');

      const t = el('div', '', item.title);
      t.style.cssText = 'font-size:0.84rem;font-weight:800;color:#F8FAFC;letter-spacing:0.02em;';
      const s = el('div', '', item.sub);
      s.style.cssText = `font-size:0.68rem;font-weight:600;color:${item.color};opacity:0.9;`;

      card.append(makeBadgeSvg(item.key, item.color), t, s);
      grid.appendChild(card);
    });

    const h3Author = el('h3', '', 'Прямая связь с автором');
    const pAuthor = el('p', '', 'По вопросам сотрудничества, идей новых выпусков и предложений:');

    const link = el('a', 'action-link-btn', 'Написать в Telegram (@' + TG_HANDLE + ')');
    link.href = TG_URL;
    link.target = '_blank';
    link.rel = 'noopener';

    panel.append(h2, p1, grid, h3Author, pAuthor, link);
    stageContent.appendChild(panel);
  }


    
  /* ========================================================================
     КОСМИЧЕСКИЙ ЧАТ: ЧЁРНАЯ ДЫРА + 100 СОЗВЕЗДИЙ + СТАТУС АВТОРА
     ======================================================================== */
  const FIREBASE_CHAT_URL = 'https:' + SLASH + SLASH + 'firebaseio.com';
  const CHAT_STORAGE_KEY = 'bora_chat_messages_v1';
  const CHAT_PROFILE_KEY = 'bora_chat_profile_v1';
  let isChatAuthorMode = false;

  function getChatProfile() {
    try {
      const raw = localStorage.getItem(CHAT_PROFILE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return null;
  }

  function saveChatProfile(nick, starId) {
    try {
      localStorage.setItem(CHAT_PROFILE_KEY, JSON.stringify({ nick, starId }));
    } catch (_) {}
  }

  function getDefaultWelcomeMessage() {
    return [{
      id: 'welcome-1',
      nick: 'BORA FM',
      starId: 0,
      isAuthor: true,
      time: 'Эфир',
      text: 'Добро пожаловать в космический чат Bora FM! Выберите своё созвездие из 100 вариантов, введите любой никнейм и делитесь впечатлениями об открытиях.'
    }];
  }

  function loadLocalChatMessages() {
    try {
      const raw = localStorage.getItem(CHAT_STORAGE_KEY);
      if (raw) {
        const list = JSON.parse(raw);
        if (Array.isArray(list) && list.length) return list;
      }
    } catch (_) {}
    return getDefaultWelcomeMessage();
  }

  function saveLocalChatMessages(list) {
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(list.slice(-80)));
    } catch (_) {}
  }

  function isFirebaseConfigured() {
    return FIREBASE_CHAT_URL && FIREBASE_CHAT_URL.indexOf('firebaseio.com') !== -1;
  }

  async function fetchCloudMessages() {
    if (!isFirebaseConfigured()) return loadLocalChatMessages();
    const res = await fetch(FIREBASE_CHAT_URL + SLASH + 'messages.json?orderBy="$key"&limitToLast=70');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if (!data) return getDefaultWelcomeMessage();
    return Object.entries(data).map(([fbKey, val]) => ({ ...val, fbKey }));
  }

  async function postCloudMessage(msgObj) {
    if (!isFirebaseConfigured()) {
      const list = loadLocalChatMessages();
      list.push(msgObj);
      saveLocalChatMessages(list);
      return;
    }
    await fetch(FIREBASE_CHAT_URL + SLASH + 'messages.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(msgObj)
    });
  }

  async function deleteCloudMessage(msg) {
    if (!isFirebaseConfigured() || !msg.fbKey) {
      const list = loadLocalChatMessages().filter(m => m.id !== msg.id);
      saveLocalChatMessages(list);
      return;
    }
    await fetch(FIREBASE_CHAT_URL + SLASH + 'messages' + SLASH + encodeURIComponent(msg.fbKey) + '.json', {
      method: 'DELETE'
    });
  }

  function createConstellationAvatar(starId, isAuthor = false, size = 28) {
    const canvas = document.createElement('canvas');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.className = 'constellation-avatar' + (isAuthor ? ' is-author' : '');
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const seed = (starId + 1) * 9301 + 49297;
    const rnd = (n) => {
      const x = Math.sin(seed + n * 127.1) * 43758.5453;
      return x - Math.floor(x);
    };

    const starCount = 5 + (starId % 4);
    const pad = size * 0.22;
    const span = size - pad * 2;
    const points = Array.from({ length: starCount }, (_, i) => ({
      x: pad + rnd(i * 2) * span,
      y: pad + rnd(i * 2 + 1) * span
    }));

    ctx.strokeStyle = isAuthor ? 'rgba(255, 209, 102, 0.78)' : 'rgba(0, 245, 255, 0.68)';
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    points.forEach((p, idx) => {
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    if (starId % 3 === 0) ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = isAuthor ? '#FFF3C4' : '#FFFFFF';
    ctx.shadowColor = isAuthor ? '#F5B041' : '#00F5FF';
    ctx.shadowBlur = 5;
    points.forEach((p, idx) => {
      const r = idx === 0 ? 2.1 : 1.45;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
    });

    return canvas;
  }

  function mountBlackHoleBg(canvas) {
    const ctx = canvas.getContext('2d');
    let w = 320;
    let h = 420;
    let cx = 160;
    let cy = 210;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(240, rect.width || 320);
      h = Math.max(300, rect.height || 420);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w * 0.5;
      cy = h * 0.48;
    }
    resize();
    const ro = new ResizeObserver(() => {
      if (document.body.contains(canvas)) resize();
    });
    ro.observe(canvas);

    const matter = Array.from({ length: 110 }, (_, i) => ({
      angle: Math.random() * Math.PI * 2,
      radius: 44 + Math.random() * 145,
      speed: 0.4 + Math.random() * 1.1,
      size: 1 + Math.random() * 2.2,
      color: i % 3 === 0 ? '#00F5FF' : (i % 3 === 1 ? '#BC13FE' : '#FF9E2C')
    }));

    function draw(now) {
      if (!document.body.contains(canvas)) {
        ro.disconnect();
        return;
      }
      const t = now * 0.001;
      ctx.clearRect(0, 0, w, h);

      const halo = ctx.createRadialGradient(cx, cy, 24, cx, cy, Math.min(w, h) * 0.55);
      halo.addColorStop(0, 'rgba(188, 19, 254, 0.36)');
      halo.addColorStop(0.35, 'rgba(0, 245, 255, 0.16)');
      halo.addColorStop(0.65, 'rgba(255, 115, 20, 0.10)');
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      matter.forEach(m => {
        m.angle += m.speed * 0.018;
        m.radius -= 0.18;
        if (m.radius < 34) {
          m.radius = 155 + Math.random() * 35;
          m.angle = Math.random() * Math.PI * 2;
        }
        const sx = cx + Math.cos(m.angle) * m.radius;
        const sy = cy + Math.sin(m.angle) * m.radius * 0.42;
        const alpha = Math.min(0.9, (m.radius - 32) / 90);
        ctx.fillStyle = m.color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(sx, sy, m.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.strokeStyle = 'rgba(0, 245, 255, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 48 + Math.sin(t * 2) * 2, 22, -0.18, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 158, 44, 0.55)';
      ctx.beginPath();
      ctx.ellipse(cx, cy, 38, 38, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#020308';
      ctx.beginPath();
      ctx.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx.fill();

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  function renderChatView(forceSetup = false) {
    clearStage();
    const stage = el('div', 'chat-stage');
    const bhCanvas = document.createElement('canvas');
    bhCanvas.id = 'blackhole-canvas';
    const uiLayer = el('div', 'chat-ui-layer');
    stage.append(bhCanvas, uiLayer);
    stageContent.appendChild(stage);
    mountBlackHoleBg(bhCanvas);

    let profile = getChatProfile();

    if (!profile || forceSetup) {
      let chosenStar = profile ? profile.starId : Math.floor(Math.random() * 100);
      const card = el('div', 'chat-setup-card');

      const title = el('h2', '', 'Вход в космический чат');
      title.style.cssText = 'font-size:15px;color:#00F5FF;text-align:center;';

      const sub = el('p', '', 'Без регистрации: введите никнейм и выберите своё созвездие из 100:');
      sub.style.cssText = 'font-size:12px;color:var(--text-muted);text-align:center;';

      const nickInput = document.createElement('input');
      nickInput.type = 'text';
      nickInput.maxLength = 24;
      nickInput.placeholder = 'Ваш никнейм (например, Путешественник)';
      nickInput.className = 'order-input';
      if (profile && profile.nick) nickInput.value = profile.nick;

      const grid = el('div', 'constellation-grid');
      const pickBtns = [];
      for (let i = 0; i < 100; i++) {
        const b = el('button', 'constellation-pick-btn' + (i === chosenStar ? ' selected' : ''));
        b.type = 'button';
        b.append(createConstellationAvatar(i, false, 30), el('span', '', `#${i + 1}`));
        b.addEventListener('click', () => {
          chosenStar = i;
          pickBtns.forEach((btn, idx) => btn.classList.toggle('selected', idx === i));
        });
        pickBtns.push(b);
        grid.appendChild(b);
      }

      const enterBtn = el('button', 'action-link-btn', 'Войти в эфирный чат');
      enterBtn.addEventListener('click', () => {
        const cleanNick = (nickInput.value || '').trim() || `Звезда #${chosenStar + 1}`;
        saveChatProfile(cleanNick, chosenStar);
        renderChatView(false);
      });

      card.append(title, sub, nickInput, grid, enterBtn);
      uiLayer.appendChild(card);
      return;
    }

    const topStrip = el('div', 'chat-top-strip');
    const userPill = el('button', 'chat-user-pill');
    const displayNick = isChatAuthorMode ? 'BORA FM (Автор)' : profile.nick;
    userPill.append(
      createConstellationAvatar(profile.starId, isChatAuthorMode, 26),
      el('span', '', displayNick)
    );
    userPill.addEventListener('click', () => renderChatView(true));

    const statusSpan = el('span', '', isChatAuthorMode ? 'Модератор ★' : (isFirebaseConfigured() ? 'Онлайн ●' : 'Локально'));
    statusSpan.style.cssText = `font-size:11px;color:${isChatAuthorMode ? '#FFD166' : '#39FF14'};cursor:pointer;`;
    statusSpan.addEventListener('click', () => renderChatView(true));
    topStrip.append(userPill, statusSpan);

    const feed = el('div', 'chat-feed');
    let lastHash = '';

    function paintMessages(messages, forceScroll = false) {
      const hash = JSON.stringify(messages.map(m => (m.fbKey || m.id) + '_' + m.text)) + '_' + isChatAuthorMode;
      if (!forceScroll && hash === lastHash) return;
      lastHash = hash;

      const nearBottom = (feed.scrollHeight - feed.scrollTop - feed.clientHeight) < 60;
      feed.textContent = '';

      messages.forEach(msg => {
        const row = el('div', 'chat-msg' + (msg.isAuthor ? ' author-msg' : ''));
        row.appendChild(createConstellationAvatar(msg.starId || 0, !!msg.isAuthor, 28));

        const body = el('div', 'chat-msg-body');
        const head = el('div', 'chat-msg-head');

        const nickWrap = el('span', 'chat-msg-nick', msg.nick || 'Слушатель');
        if (msg.isAuthor) {
          nickWrap.appendChild(el('span', 'author-badge', 'Bora FM'));
        }

        const rightMeta = el('div', '');
        rightMeta.style.cssText = 'display:inline-flex;align-items:center;gap:6px;';
        rightMeta.appendChild(el('span', 'chat-msg-time', msg.time || ''));

        if (isChatAuthorMode && msg.id !== 'welcome-1') {
          const delBtn = el('button', 'chat-del-btn', '✕');
          delBtn.title = 'Удалить сообщение';
          delBtn.addEventListener('click', async () => {
            await deleteCloudMessage(msg);
            syncMessages(false);
          });
          rightMeta.appendChild(delBtn);
        }

        head.append(nickWrap, rightMeta);

        const textEl = el('div', 'chat-msg-text', msg.text || '');
        body.append(head, textEl);

        if ((msg.text || '').length > 78) {
          const moreBtn = el('button', 'chat-read-more', 'читать далее ▾');
          moreBtn.addEventListener('click', () => {
            const isOpen = textEl.classList.toggle('expanded');
            moreBtn.textContent = isOpen ? 'свернуть ▴' : 'читать далее ▾';
          });
          body.appendChild(moreBtn);
        }

        row.appendChild(body);
        feed.appendChild(row);
      });

      if (forceScroll || nearBottom) {
        feed.scrollTop = feed.scrollHeight;
      }
    }

    async function syncMessages(forceScroll = false) {
      if (!document.body.contains(feed)) return;
      try {
        const list = await fetchCloudMessages();
        paintMessages(list, forceScroll);
      } catch (_) {
        paintMessages(loadLocalChatMessages(), forceScroll);
      }
    }

    syncMessages(true);

    const pollTimer = setInterval(() => {
      if (!document.body.contains(feed)) {
        clearInterval(pollTimer);
        return;
      }
      syncMessages(false);
    }, 3500);

    const inputBar = el('div', 'chat-input-bar');
    const msgInput = document.createElement('input');
    msgInput.type = 'text';
    msgInput.maxLength = 500;
    msgInput.placeholder = isChatAuthorMode ? 'Написать новость от Bora FM...' : 'Написать в эфирный чат...';
    msgInput.className = 'chat-input-field';

    const sendBtn = el('button', 'chat-send-btn', 'Отправить');

    const submitMsg = async () => {
      const txt = (msgInput.value || '').trim();
      if (!txt) return;
      msgInput.value = '';
      sendBtn.disabled = true;

      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const msgObj = {
        id: 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        nick: isChatAuthorMode ? 'BORA FM' : profile.nick,
        starId: profile.starId,
        isAuthor: isChatAuthorMode,
        time: timeStr,
        text: txt
      };

      try {
        await postCloudMessage(msgObj);
        await syncMessages(true);
      } finally {
        sendBtn.disabled = false;
      }
    };

    sendBtn.addEventListener('click', submitMsg);
    msgInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submitMsg();
    });

    inputBar.append(msgInput, sendBtn);
    uiLayer.append(topStrip, feed, inputBar);
  }

  /* ========================================================================
     СТАРТОВЫЙ ЭКРАН РАЗДЕЛА «ИГРЫ»: ВЫБОР МЕЖДУ «ЭВО» И «ДУО»
     ======================================================================== */
 
  function renderGamesHub() {
    clearStage();
     setStageLock(true);

    if (window.BoraGameLuca && window.BoraGameLuca.stop) window.BoraGameLuca.stop();
    if (window.BoraGameDuo && window.BoraGameDuo.stop) window.BoraGameDuo.stop();
    if (window.BoraGameBam && window.BoraGameBam.stop) window.BoraGameBam.stop();
         if (window.BoraEpochsGame && window.BoraEpochsGame.unmount) window.BoraEpochsGame.unmount();


    const hub = el('div', '');
    hub.style.cssText = 'flex:1;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:6px 4px;';

    const topTitle = el('h2', '', 'Игры Bora FM');
    topTitle.style.cssText = 'text-align:center;font-size:16px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#F5B041;margin:0;';

    const grid = el('div', '');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(2, 1fr);gap:12px;width:100%;';

    const evoBest = Number(localStorage.getItem('bora_luca_best') || 0);
    const duoBest = Number(localStorage.getItem('bora_duo_best') || 0);
    const bamBest = Number(localStorage.getItem('bora_bam_best') || 0);

    function mountTileLiveArt(canvas, mode, accent) {
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = 150;
      const h = 112;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      function draw(now) {
        if (!document.body.contains(canvas)) return;
        const t = now * 0.001;
        ctx.clearRect(0, 0, w, h);

        const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, 68);
        g.addColorStop(0, accent + '44');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        if (mode === 'evo') {
          for (let i = -5; i <= 5; i++) {
            const x = w * 0.5 + i * 11;
            const a = t * 2.6 + i * 0.5;
            const y1 = h * 0.5 + Math.sin(a) * 24;
            const y2 = h * 0.5 - Math.sin(a) * 24;
            ctx.strokeStyle = 'rgba(232,238,245,0.28)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(x, y1);
            ctx.lineTo(x, y2);
            ctx.stroke();

            ctx.fillStyle = '#39FF14';
            ctx.beginPath();
            ctx.arc(x, y1, 3.2, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#5DADE2';
            ctx.beginPath();
            ctx.arc(x, y2, 3.2, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (mode === 'duo') {
          const syms = ['🪐', '𓂀', '🦖', '⚛️'];
          for (let k = 0; k < 2; k++) {
            const cx = w * (k === 0 ? 0.34 : 0.66);
            const cy = h * 0.5 + Math.sin(t * 2.4 + k * Math.PI) * 5;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(t * (k === 0 ? 1.4 : -1.4));
            ctx.strokeStyle = k === 0 ? '#00F5FF' : '#BC13FE';
            ctx.lineWidth = 2;
            ctx.setLineDash([7, 5]);
            ctx.beginPath();
            ctx.arc(0, 0, 22, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();

            ctx.font = '20px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(syms[(Math.floor(t * 0.8) + k) % syms.length], cx, cy + 1);
          }
        } else if (mode === 'bam') {
          const p1x = w * 0.32 + Math.sin(t * 1.8) * 10;
          const p2x = w * 0.68 + Math.cos(t * 1.5) * 10;
          const eggY = 34 + ((t * 48) % 58);

          ctx.font = '22px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('🐧', p1x, 26 + Math.sin(t * 3) * 2);
          ctx.fillText('🐧', p2x, 30 + Math.cos(t * 3) * 2);
          ctx.fillText('🐸', w * 0.5 + Math.sin(t * 2.2) * 22, 66);

          ctx.fillStyle = '#FFD166';
          ctx.beginPath();
          ctx.ellipse(p1x, eggY, 4.5, 6, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = 'rgba(255,255,255,0.75)';
          for (let s = 0; s < 10; s++) {
            const sx = ((s * 29 + t * 18) % w);
            const sy = ((s * 19 + t * 28) % h);
            ctx.beginPath();
            ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
                } else if (mode === 'chin') {
          const orbitR = 24 + Math.sin(t * 2) * 3;
          ctx.strokeStyle = '#FF4D6D';
          ctx.lineWidth = 1.8;
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.ellipse(w * 0.5, h * 0.5, orbitR * 1.6, orbitR * 0.65, Math.sin(t * 0.6) * 0.15, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.font = '22px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('🪐', w * 0.5, h * 0.5 + Math.sin(t * 2.5) * 3);
          ctx.font = '15px sans-serif';
          ctx.fillText('📄', w * 0.25, h * 0.45 + Math.cos(t * 3) * 5);
          ctx.fillText('🥩', w * 0.75, h * 0.55 + Math.sin(t * 3) * 5);

        } else {
          const r = 22 + Math.sin(t * 2.5) * 4;
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 6]);
          ctx.beginPath();
          ctx.arc(w * 0.5, h * 0.5, r, t, t + Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = '#E8EEF5';
          ctx.font = 'bold 22px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('?', w * 0.5, h * 0.5 + 1);
        }

        requestAnimationFrame(draw);
      }

      requestAnimationFrame(draw);
    }

    function makeGameTile(title, mode, bestVal, accentColor, onLaunch) {
      const tile = el('button', '');
      tile.type = 'button';
      tile.style.cssText = [
        'position: relative',
        'display: flex',
        'flex-direction: column',
        'align-items: center',
        'justify-content: space-between',
        'padding: 10px 8px 11px',
        'border-radius: 20px',
        `border: 1.5px solid ${accentColor}`,
        `background: radial-gradient(circle at 50% 25%, ${accentColor}22, rgba(7,12,28,0.88))`,
        `box-shadow: 0 10px 24px rgba(0,0,0,0.58), inset 0 0 14px ${accentColor}22`,
        'cursor: pointer',
        'font-family: inherit',
        'transition: transform 0.16s ease'
      ].join(';');

      tile.addEventListener('pointerdown', () => { tile.style.transform = 'scale(0.95)'; });
      tile.addEventListener('pointerup', () => { tile.style.transform = 'scale(1)'; });
      tile.addEventListener('pointerleave', () => { tile.style.transform = 'scale(1)'; });

      const canvas = document.createElement('canvas');
      canvas.style.cssText = 'width:100%;height:96px;display:block;border-radius:12px;';
      if (mode === 'lucy') {
        canvas.style.backgroundImage = "radial-gradient(circle at 50% 35%, rgba(245,176,65,0.35), rgba(15,12,28,0.92)), url('epoch1/hero_cover.png')";
        canvas.style.backgroundSize = 'contain';
        canvas.style.backgroundRepeat = 'no-repeat';
        canvas.style.backgroundPosition = 'center';
      }

      const nameEl = el('div', '', title);
      nameEl.style.cssText = `font-size:20px;font-weight:900;letter-spacing:0.12em;color:${accentColor};text-shadow:0 0 12px ${accentColor};margin-top:4px;`;

           const subEl = el('div', '', mode === 'lucy' ? 'Стеклянный город' : `Рекорд: ${bestVal}`);

      subEl.style.cssText = 'font-size:10.5px;font-weight:700;color:rgba(232,238,245,0.8);margin-top:2px;';

      const shareBtn = el('button', '', '↗');
      shareBtn.type = 'button';
      shareBtn.title = 'Поделиться игрой';
      shareBtn.style.cssText = [
        'position:absolute',
        'top:8px',
        'right:8px',
        'width:28px',
        'height:28px',
        'border-radius:50%',
        'border:1px solid rgba(255,255,255,0.24)',
        'background:rgba(10,12,22,0.72)',
        'color:#fff',
        'font-size:13px',
        'font-weight:800',
        'display:flex',
        'align-items:center',
        'justify-content:center',
        'cursor:pointer',
        'z-index:3'
      ].join(';');

      shareBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const url = window.location.origin + window.location.pathname + '?game=' + encodeURIComponent(mode);
        const shareData = {
          title: 'BORA FM · ' + title,
          text: 'Зацени игру «' + title + '» на BORA FM!',
          url: url
        };
        if (navigator.share) {
          navigator.share(shareData).catch(() => {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(() => {
            const old = subEl.textContent;
            subEl.textContent = 'Ссылка скопирована!';
            setTimeout(() => { subEl.textContent = old; }, 1600);
          }).catch(() => {});
        }
      });

      tile.append(shareBtn, canvas, nameEl, subEl);

       
      mountTileLiveArt(canvas, mode, accentColor);

      if (onLaunch) {
        tile.addEventListener('click', () => {
          muteRadioForExternalMedia();
          onLaunch();
        });
      } else {
        tile.style.opacity = '0.72';
        tile.style.cursor = 'default';
      }

      return tile;
    }

    const tileEvo = makeGameTile('ЭВО', 'evo', evoBest, '#39FF14', () => {
      clearStage();
      if (window.BoraGameLuca) window.BoraGameLuca.mount(stageContent);
    });

    const tileDuo = makeGameTile('ДУО', 'duo', duoBest, '#00F5FF', () => {
      clearStage();
      if (window.BoraGameDuo) window.BoraGameDuo.mount(stageContent, renderGamesHub);
    });

    const tileBam = makeGameTile('БАМ', 'bam', bamBest, '#FFD166', () => {
      clearStage();
      if (window.BoraGameBam) window.BoraGameBam.mount(stageContent, renderGamesHub);
    });

    const tileLucy = makeGameTile('ЛЮСИ', 'lucy', 0, '#F5B041', () => {
      clearStage();
      setStageLock(true);
      if (window.BoraEpochsGame) {
        window.BoraEpochsGame.mount(stageContent, { onExit: renderGamesHub });
      }
    });

        grid.append(tileEvo, tileDuo, tileBam, tileLucy);

    // 5-я игра сверху — вытянутый овал «ЧИНУШ»
    const CHIN_GAME_URL = 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-games' + SLASH;
        const tileChin = makeGameTile('ЧИНУШ', 'chin', 0, '#FF4D6D', () => {
      clearStage();
      setStageLock(true);
      const wrap = el('div', '');
      wrap.style.cssText = 'position:relative;width:100%;height:100%;display:flex;flex-direction:column;';

      const backBtn = el('button', 'playlist-back-btn', '← Игры');
      backBtn.style.cssText = 'position:absolute;top:10px;left:10px;z-index:20;background:rgba(10,14,28,0.82);backdrop-filter:blur(8px);';
      backBtn.addEventListener('click', renderGamesHub);

      const frame = document.createElement('iframe');
      frame.src = CHIN_GAME_URL;
      frame.allow = 'autoplay; fullscreen';
      frame.style.cssText = 'width:100%;height:100%;border:none;border-radius:16px;background:#000;';

      wrap.append(backBtn, frame);
      stageContent.appendChild(wrap);
    });

    });
    tileChin.style.borderRadius = '999px';
    tileChin.style.flexDirection = 'row';
    tileChin.style.justifyContent = 'space-between';
    tileChin.style.padding = '8px 20px';
    tileChin.style.width = '100%';
    tileChin.style.minHeight = '76px';

    const chinCanvas = tileChin.querySelector('canvas');
    if (chinCanvas) chinCanvas.style.cssText = 'width:110px;height:58px;display:block;border-radius:999px;flex-shrink:0;';

    const chinTitle = tileChin.querySelectorAll('div')[0];
    if (chinTitle) chinTitle.style.marginTop = '0';

    const chinSub = tileChin.querySelectorAll('div')[1];
    if (chinSub) chinSub.textContent = 'Планета Бюрократия';

    hub.append(topTitle, tileChin, grid);
    stageContent.appendChild(hub);

  }
   

  function renderStubView(title, desc) {
    clearStage();
    const stub = el('div', 'stub-box');
    stub.append(el('h2', '', title), el('p', '', desc));
    stageContent.appendChild(stub);
         try {
      const params = new URLSearchParams(window.location.search);
      const autoGame = params.get('game');
      if (autoGame) {
        window.history.replaceState({}, '', window.location.pathname);
        if (autoGame === 'evo' && tileEvo) tileEvo.click();
        else if (autoGame === 'duo' && tileDuo) tileDuo.click();
        else if (autoGame === 'bam' && tileBam) tileBam.click();
        else if (autoGame === 'lucy' && tileLucy) tileLucy.click();
      }
    } catch (_) {}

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
  function renderVideoSection() {
    clearStage();
    state.currentTheme = 'cosmos';

    const svgNS = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');
    const makeVideoSvg = (key, border, glow) => {
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 64 64');
      svg.setAttribute('style', 'width:50px;height:50px;overflow:visible;filter:drop-shadow(0 0 10px ' + glow + ') drop-shadow(0 0 2px #FFFFFF);');
      const n = (tag, attrs) => {
        const node = document.createElementNS(svgNS, tag);
        Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
        return node;
      };

      if (key === 'best') {
        svg.append(
          n('path', { d: 'M14 44 L18 22 L28 32 L32 18 L36 32 L46 22 L50 44 Z', fill: 'rgba(57,255,20,0.22)', stroke: border, 'stroke-width': '2.3', 'stroke-linejoin': 'round' }),
          n('rect', { x: '14', y: '46', width: '36', height: '5', rx: '2.5', fill: border }),
          n('circle', { cx: '32', cy: '13', r: '2.5', fill: '#FFE599' })
        );
      } else if (key === 'shorts') {

       
        svg.append(
          n('rect', { x: '20', y: '9', width: '24', height: '46', rx: '6', fill: 'rgba(0,245,255,0.2)', stroke: border, 'stroke-width': '2.3' }),
          n('polygon', { points: '29,26 39,32 29,38', fill: '#FFFFFF', stroke: border, 'stroke-width': '1.4', 'stroke-linejoin': 'round' }),
          n('path', { d: 'M48 13 L49.5 16.5 L53 18 L49.5 19.5 L48 23 L46.5 19.5 L43 18 L46.5 16.5 Z', fill: '#FFE599' })
        );
      } else if (key === 'clips') {
        svg.append(
          n('circle', { cx: '26', cy: '44', r: '9', fill: 'rgba(255,46,147,0.26)', stroke: border, 'stroke-width': '2.3' }),
          n('path', { d: 'M35 44 V15 L49 19 V26 L35 22', fill: 'rgba(255,46,147,0.24)', stroke: border, 'stroke-width': '2.3', 'stroke-linejoin': 'round' }),
          n('polygon', { points: '24,40 30,44 24,48', fill: '#FFFFFF' })
        );
      } else if (key === 'cartoons') {
        svg.append(
          n('rect', { x: '13', y: '25', width: '38', height: '26', rx: '5', fill: 'rgba(245,176,65,0.22)', stroke: border, 'stroke-width': '2.2' }),
          n('path', { d: 'M13 25 L49 15 L51 21 L15 31 Z', fill: 'rgba(255,209,102,0.3)', stroke: border, 'stroke-width': '2' }),
          n('path', { d: 'M32 32 L33.8 36 L38 36.5 L34.8 39.2 L35.8 43.2 L32 41 L28.2 43.2 L29.2 39.2 L26 36.5 L30.2 36 Z', fill: '#FFF3B0' })
        );
      } else {
        svg.append(
          n('rect', { x: '19', y: '13', width: '32', height: '30', rx: '5', fill: 'rgba(192,132,252,0.12)', stroke: border, 'stroke-width': '1.6', opacity: '0.65' }),
          n('rect', { x: '13', y: '19', width: '32', height: '32', rx: '6', fill: 'rgba(192,132,252,0.24)', stroke: border, 'stroke-width': '2.3' }),
          n('polygon', { points: '26,29 36,35 26,41', fill: '#FFFFFF', stroke: border, 'stroke-width': '1.4', 'stroke-linejoin': 'round' })
        );
      }
      return svg;
    };

    if (!state.media.videoCategory) {
      const header = el('div', 'playlist-header');
      const backBtn = el('button', 'playlist-back-btn', '← Медиа');
      backBtn.addEventListener('click', () => {
        state.media.mode = null;
        renderMediaView();
      });
      header.append(backBtn, el('span', 'playlist-breadcrumb', 'Медиа • Видео'));
      const bestWrap = el('div', '');
      bestWrap.style.cssText = 'display:flex;justify-content:center;width:100%;margin-top:auto;padding-top:6px;';

      const bestBtn = el('button', 'mix-artifact-btn');
      bestBtn.type = 'button';
      bestBtn.style.cssText = [
        'width:min(100%, 326px)',
        'padding:11px 16px',
        'border-radius:20px',
        'border:1.5px solid #39FF14',
        'background:radial-gradient(circle at 25% 50%, rgba(57,255,20,0.24), rgba(7,12,28,0.88))',
        'box-shadow:0 10px 26px rgba(0,0,0,0.55), inset 0 0 18px rgba(57,255,20,0.22)',
        'color:#F4F7FB',
        'font-family:inherit',
        'cursor:pointer',
        'display:flex',
        'align-items:center',
        'justify-content:center',
        'gap:14px',
        'animation:boraArtifactFloat 3.4s ease-in-out 0s infinite'
      ].join(';');

      const bestTextCol = el('div', '');
      bestTextCol.style.cssText = 'display:flex;flex-direction:column;align-items:flex-start;gap:2px;';
      const bestTitle = el('span', '', 'Best Music');
      bestTitle.style.cssText = 'font-size:1.05rem;font-weight:800;letter-spacing:0.04em;color:#E8FFE4;text-shadow:0 0 10px rgba(57,255,20,0.55);';
      const bestSub = el('span', '', '10 лучших клипов');
      bestSub.style.cssText = 'font-size:0.74rem;opacity:0.88;color:#A7F3D0;';
      bestTextCol.append(bestTitle, bestSub);

      bestBtn.append(makeVideoSvg('best', '#39FF14', 'rgba(57,255,20,0.72)'), bestTextCol);
      bestBtn.addEventListener('click', () => {
        state.media.videoCategory = 'best';
        renderVideoSection();
      });
      bestWrap.appendChild(bestBtn);

       
      const grid = el('div', '');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(2, minmax(134px, 156px));gap:12px 14px;justify-content:center;align-items:center;margin:12px 0 auto;;padding:8px 0;';

         const tiles = [
        { key: 'shorts',   title: 'Шортс',  sub: '120 анекдотов', border: '#00F5FF', bg: 'rgba(0, 245, 255, 0.24)',   glow: 'rgba(0, 245, 255, 0.65)' },
        { key: 'clips',    title: 'Клипы',  sub: '14 клипов',     border: '#FF2E93', bg: 'rgba(255, 46, 147, 0.24)',  glow: 'rgba(255, 46, 147, 0.68)' },
       { key: 'cartoons', title: 'Мульт', sub: '3 мультфильма', border: '#F5B041', bg: 'rgba(245, 176, 65, 0.26)', glow: 'rgba(245, 176, 65, 0.68)' },

        { key: 'series',   title: 'Сериал', sub: '2 сериала',         border: '#C084FC', bg: 'rgba(192, 132, 252, 0.26)', glow: 'rgba(192, 132, 252, 0.68)' }
      ];

      tiles.forEach((item, idx) => {
        const btn = el('button', 'mix-artifact-btn');
        btn.type = 'button';
        const delay = (idx * 0.28).toFixed(2);
        btn.style.cssText = [
          'width:100%',
          'padding:13px 10px',
          'border-radius:20px',
          'border:1.5px solid ' + item.border,
          'background:radial-gradient(circle at 50% 25%, ' + item.bg + ', rgba(7,12,28,0.84))',
          'box-shadow:0 10px 26px rgba(0,0,0,0.55), inset 0 0 16px ' + item.bg,
          'color:#F4F7FB',
          'font-family:inherit',
          'cursor:pointer',
          'display:flex',
          'flex-direction:column',
          'align-items:center',
          'justify-content:center',
          'gap:5px',
          'animation:boraArtifactFloat 3.4s ease-in-out ' + delay + 's infinite'
        ].join(';');

        const tSpan = el('span', '', item.title);
        tSpan.style.cssText = 'font-size:0.98rem;font-weight:800;letter-spacing:0.03em;';
        const sSpan = el('span', '', item.sub);
        sSpan.style.cssText = 'font-size:0.72rem;opacity:0.85;';

        btn.append(makeVideoSvg(item.key, item.border, item.glow), tSpan, sSpan);
        btn.addEventListener('click', () => {
          state.media.videoCategory = item.key;
                     if (item.key === 'series') state.media.seriesKey = null;

          renderVideoSection();
        });
        grid.appendChild(btn);
      });

      stageContent.append(header, bestWrap, grid);
      return;
    }

    if ((state.media.videoCategory === 'series' && !state.media.seriesKey) || (state.media.videoCategory === 'cartoons' && !state.media.multKey)) {
      const isSeriesCat = state.media.videoCategory === 'series';
      const catalog = isSeriesCat ? SERIES_CATALOG : MULT_CATALOG;
      const header = el('div', 'playlist-header');
      const backBtn = el('button', 'playlist-back-btn', '← Видео');
      backBtn.addEventListener('click', () => {
        state.media.videoCategory = null;
        renderVideoSection();
      });
      header.append(backBtn, el('span', 'playlist-breadcrumb', isSeriesCat ? 'Видео • Сериал' : 'Видео • Мульт'));

      const listWrap = el('div', '');
      listWrap.style.cssText = 'display:flex;flex-direction:column;gap:12px;padding:6px 0 14px;';

      catalog.forEach(s => {
        const card = el('button', '');
        card.type = 'button';
        card.style.cssText = 'width:100%;text-align:left;padding:14px;border-radius:18px;border:1.5px solid ' + s.border + ';background:radial-gradient(circle at 18% 20%, ' + s.bg + ', rgba(7,12,28,0.88));box-shadow:0 10px 26px rgba(0,0,0,0.55);color:#F4F7FB;font-family:inherit;cursor:pointer;display:flex;flex-direction:column;gap:8px;';

        const top = el('div', '');
        top.style.cssText = 'display:flex;align-items:center;gap:12px;';
        top.appendChild(makeVideoSvg(isSeriesCat ? 'series' : 'cartoons', s.border, s.border));

        const info = el('div', '');
        info.style.cssText = 'display:flex;flex-direction:column;gap:3px;';
        const tEl = el('div', '', s.title);
        tEl.style.cssText = 'font-size:1.02rem;font-weight:800;color:#FFF;';
        const mEl = el('div', '', s.genre + ' • ' + s.count + ' серии • ' + s.duration);
        mEl.style.cssText = 'font-size:0.76rem;font-weight:700;color:' + s.border + ';';
        info.append(tEl, mEl);
        top.appendChild(info);

        const dEl = el('div', '', s.desc);
        dEl.style.cssText = 'font-size:0.82rem;line-height:1.42;color:rgba(232,238,245,0.88);';

        card.append(top, dEl);
        card.addEventListener('click', () => {
          if (isSeriesCat) {
            state.media.seriesKey = s.key;
            state.media.seriesEp = 1;
          } else {
            state.media.multKey = s.key;
            state.media.multEp = 1;
          }
          renderVideoSection();
        });
        listWrap.appendChild(card);
      });

      stageContent.append(header, listWrap);
      return;
    }

     
    muteRadioForExternalMedia();
     setStageLock(true);

    stopCardMedia();

       const cat = state.media.videoCategory;
    const isSeries = cat === 'series';
    const isMult = cat === 'cartoons';
    const activeSeries = isSeries ? (SERIES_CATALOG.find(s => s.key === state.media.seriesKey) || SERIES_CATALOG[0]) : null;
    const activeMult = isMult ? (MULT_CATALOG.find(m => m.key === state.media.multKey) || MULT_CATALOG[0]) : null;
    const isBest = cat === 'best';
    const isClips = cat === 'clips';
    const totalCount = isSeries ? activeSeries.count : (isMult ? activeMult.count : (isBest ? BEST_TOTAL_COUNT : (isClips ? CLIPS_TOTAL_COUNT : SHORTS_TOTAL_COUNT)));
    const indexKey = isSeries ? 'seriesEp' : (isMult ? 'multEp' : (isBest ? 'bestIndex' : (isClips ? 'clipsIndex' : 'shortsIndex')));
    const queryKey = isSeries ? 'series' : (isMult ? 'mult' : (isBest ? 'best' : (isClips ? 'clips' : 'shorts')));
    const sectionLabel = isSeries ? activeSeries.title : (isMult ? activeMult.title : (isBest ? 'Best Music' : (isClips ? 'Клипы' : 'Шортс')));
    const shareTitlePrefix = isSeries ? ('BORA FM — ' + activeSeries.title + ', серия № ') : (isMult ? ('BORA FM — ' + activeMult.title + ', серия № ') : (isBest ? 'BORA FM — Best Music № ' : (isClips ? 'BORA FM — Клип № ' : 'BORA FM — Анекдот № ')));
    const accentHex = isSeries ? activeSeries.border : (isMult ? activeMult.border : (isBest ? '#39FF14' : (isClips ? '#FF2E93' : '#00F5FF')));
    const borderRgba = isSeries ? activeSeries.border : (isMult ? activeMult.border : (isBest ? 'rgba(57,255,20,0.52)' : (isClips ? 'rgba(255,46,147,0.48)' : 'rgba(0,245,255,0.42)')));
    const getMediaUrl = (num) => isSeries
      ? (VIDEO2_BASE_URL + activeSeries.key + SLASH + num + '.mp4')
      : (isMult ? (VIDEO_BASE_URL + 'mult/' + activeMult.key + SLASH + num + '.mp4') : (isBest ? VIDEO_BASE_URL + 'music-best/' + num + '.mp4' : (isClips ? VIDEO_BASE_URL + 'clips/' + num + '.mp4' : VIDEO_BASE_URL + num + '.mp4')));

    const curNum = Math.min(totalCount, Math.max(1, Number(state.media[indexKey]) || 1));
    state.media[indexKey] = curNum;

    const header = el('div', 'playlist-header');
    header.style.marginBottom = '4px';
    const backBtn = el('button', 'playlist-back-btn', isSeries ? '← Сериалы' : (isMult ? '← Мульт' : '← Видео'));
    backBtn.addEventListener('click', () => {
      stopCardMedia();
      if (isSeries) {
        state.media.seriesKey = null;
      } else if (isMult) {
        state.media.multKey = null;
      } else {
        state.media.videoCategory = null;
      }
      renderVideoSection();
    });


     
    const crumb = el('span', 'playlist-breadcrumb', sectionLabel + ' • № ' + curNum + ' / ' + totalCount);
    header.append(backBtn, crumb);

    const playerStage = el('div', '');
    playerStage.style.cssText = 'position:relative;flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;';

    const frame = el('div', '');
    frame.style.cssText = 'position:relative;width:100%;flex:1;min-height:0;border-radius:16px;overflow:hidden;background:#02040A;border:1.5px solid ' + borderRgba + ';box-shadow:0 12px 34px rgba(0,0,0,0.75);display:flex;align-items:center;justify-content:center;';

    const video = document.createElement('video');
    video.id = 'card-video-player';
    video.src = getMediaUrl(curNum);
    video.controls = true;
    video.autoplay = true;
    video.loop = false;
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.preload = 'auto';
    video.style.cssText = 'width:100%;height:100%;object-fit:contain;background:#000;display:block;';
    video.addEventListener('play', muteRadioForExternalMedia);

    const errOverlay = el('div', '');
    errOverlay.style.cssText = 'display:none;position:absolute;inset:0;background:rgba(5,8,20,0.92);flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:18px;text-align:center;z-index:4;';
    errOverlay.append(
      el('div', '', 'Видео № ' + curNum + ' ещё загружается в архив'),
      el('div', 'staff-node-meta', 'Нажмите «🎲 Микс» или вернитесь к № 1')
    );
    const toFirstBtn = el('button', 'admin-btn', 'К видео № 1');
    toFirstBtn.addEventListener('click', () => {
      state.media[indexKey] = 1;
      renderVideoSection();
    });
    errOverlay.appendChild(toFirstBtn);

    video.addEventListener('error', () => {
      errOverlay.style.display = 'flex';
    });

    const controls = el('div', '');
    controls.style.cssText = 'display:grid;grid-template-columns:repeat(4, 1fr);gap:6px;width:100%;flex-shrink:0;';

    const fsBtn = el('button', '', '⛶ Полный экран');
    fsBtn.type = 'button';
    fsBtn.style.cssText = 'position:absolute;top:10px;right:10px;z-index:8;padding:6px 10px;border-radius:10px;border:1px solid ' + accentHex + ';background:rgba(5,10,24,0.78);backdrop-filter:blur(8px);color:#F4F7FB;font-size:11px;font-weight:700;cursor:pointer;';

    const fsBadge = el('div', '', '№ ' + curNum + ' / ' + totalCount);
    fsBadge.style.cssText = 'display:none;position:absolute;top:10px;left:10px;z-index:8;padding:6px 10px;border-radius:10px;border:1px solid ' + borderRgba + ';background:rgba(5,10,24,0.72);backdrop-filter:blur(8px);color:' + accentHex + ';font-size:11px;font-weight:800;pointer-events:none;';

    const isFullscreenActive = () => Boolean(document.fullscreenElement || state.media.isVideoFull);

        const applyFullscreenLayout = (active) => {
      state.media.isVideoFull = active;
      if (active) {
        if (!document.fullscreenElement) {
          if (frame.parentNode !== document.body) {
            document.body.appendChild(frame);
          }
          frame.style.position = 'fixed';
          frame.style.top = '0';
          frame.style.left = '0';
          frame.style.width = '100vw';
          frame.style.height = '100dvh';
          frame.style.zIndex = '99999';
          frame.style.borderRadius = '0';
          frame.style.border = 'none';
        }
        fsBtn.textContent = '✕ Свернуть';
        fsBtn.style.top = 'max(14px, env(safe-area-inset-top, 14px))';
        fsBadge.style.display = 'block';
        fsBadge.style.top = 'max(14px, env(safe-area-inset-top, 14px))';
        controls.style.position = 'absolute';
        controls.style.bottom = 'max(68px, calc(env(safe-area-inset-bottom, 12px) + 56px))';
        controls.style.left = '50%';
        controls.style.transform = 'translateX(-50%)';
        controls.style.width = 'min(92%, 440px)';
        controls.style.zIndex = '20';
        if (controls.parentNode !== frame) frame.appendChild(controls);
      } else {
        if (frame.parentNode !== playerStage && document.body.contains(playerStage)) {
          playerStage.insertBefore(frame, playerStage.firstChild);
        }
        frame.style.position = 'relative';
        frame.style.top = 'auto';
        frame.style.left = 'auto';
        frame.style.width = '100%';
        frame.style.height = 'auto';
        frame.style.zIndex = 'auto';
        frame.style.borderRadius = '16px';
        frame.style.border = '1.5px solid ' + borderRgba;
        fsBtn.textContent = '⛶ Полный экран';
        fsBtn.style.top = '10px';
        fsBadge.style.display = 'none';
        fsBadge.style.top = '10px';
        controls.style.position = 'static';
        controls.style.bottom = 'auto';
        controls.style.left = 'auto';
        controls.style.transform = 'none';
        controls.style.width = '100%';
        controls.style.zIndex = 'auto';
        if (controls.parentNode !== playerStage && document.body.contains(playerStage)) {
          playerStage.appendChild(controls);
        }
      }
    };


    const loadVideoTrack = (nextNum) => {
      const target = ((nextNum - 1 + totalCount) % totalCount) + 1;
      state.media[indexKey] = target;
      errOverlay.style.display = 'none';
      crumb.textContent = sectionLabel + ' • № ' + target + ' / ' + totalCount;
      fsBadge.textContent = '№ ' + target + ' / ' + totalCount;
      video.src = getMediaUrl(target);
      video.load();
      video.play().catch(() => {});
      try {
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', isSeries ? ('?series=' + encodeURIComponent(activeSeries.key) + '&ep=' + target) : ('?' + queryKey + '=' + target));

        }
      } catch (_) {}
    };

    const stepVideo = (delta) => {
      loadVideoTrack((Number(state.media[indexKey]) || 1) + delta);
    };

    video.addEventListener('ended', () => {
      stepVideo(1);
    });

    const onFsChange = () => {
      if (!document.body.contains(frame)) {
        document.removeEventListener('fullscreenchange', onFsChange);
        return;
      }
      applyFullscreenLayout(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);

    fsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isFullscreenActive()) {
        if (document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(() => applyFullscreenLayout(false));
        } else {
          applyFullscreenLayout(false);
        }
        return;
      }
      if (frame.requestFullscreen) {
        frame.requestFullscreen().then(() => applyFullscreenLayout(true)).catch(() => applyFullscreenLayout(true));
      } else {
        applyFullscreenLayout(true);
      }
    });

    let touchY = 0;
    frame.addEventListener('touchstart', (e) => {
      touchY = e.changedTouches[0].screenY;
    }, { passive: true });
    frame.addEventListener('touchend', (e) => {
      const dy = e.changedTouches[0].screenY - touchY;
      if (Math.abs(dy) > 48) {
        stepVideo(dy < 0 ? 1 : -1);
      }
    }, { passive: true });

    const onKeyNav = (e) => {
      if (!document.body.contains(frame)) {
        document.removeEventListener('keydown', onKeyNav);
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        stepVideo(1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        stepVideo(-1);
      }
    };
    document.addEventListener('keydown', onKeyNav);

    frame.append(video, fsBadge, fsBtn, errOverlay);

    const btnStyle = 'padding:9px 4px;border-radius:12px;border:1px solid ' + borderRgba + ';background:rgba(7,12,28,0.84);backdrop-filter:blur(8px);color:#F4F7FB;font-size:11.5px;font-weight:700;cursor:pointer;text-align:center;';

    const prevBtn = el('button', '', '← Пред.');
    prevBtn.style.cssText = btnStyle;
    prevBtn.addEventListener('click', (e) => { e.stopPropagation(); stepVideo(-1); });

        const randBtn = el('button', '', '🎲 Микс');
    randBtn.style.cssText = btnStyle;
    randBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const activeIdx = Number(state.media[indexKey]) || 1;
             if (isSeries) {
        const other = SERIES_CATALOG.filter(s => s.key !== activeSeries.key);
        if (other.length) {
          state.media.seriesKey = other[Math.floor(Math.random() * other.length)].key;
          state.media.seriesEp = 1;
          renderVideoSection();
          return;
        }
      }

            if (isMult) {
        const other = MULT_CATALOG.filter(m => m.key !== activeMult.key);
        if (other.length) {
          state.media.multKey = other[Math.floor(Math.random() * other.length)].key;
          state.media.multEp = 1;
          renderVideoSection();
          return;
        }
      }

      const rnd = Math.floor(Math.random() * totalCount) + 1;
      loadVideoTrack(rnd === activeIdx ? activeIdx + 1 : rnd);
    });


    const shareBtn = el('button', '', 'Поделиться');
    shareBtn.style.cssText = btnStyle + 'border-color:#FFD166;color:#FFE599;';
    shareBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const activeIdx = Number(state.media[indexKey]) || 1;
            const currentShareUrl = window.location.origin + window.location.pathname + (isSeries ? ('?series=' + encodeURIComponent(activeSeries.key) + '&ep=' + activeIdx) : (isMult ? ('?mult=' + encodeURIComponent(activeMult.key) + '&ep=' + activeIdx) : ('?' + queryKey + '=' + activeIdx)));

      if (navigator.share) {
        try {
          await navigator.share({
            title: shareTitlePrefix + activeIdx,
            text: 'Посмотри видео на BORA FM:',
            url: currentShareUrl
          });
          return;
        } catch (_) {}
      }
      try {
        await navigator.clipboard?.writeText(currentShareUrl);
      } catch (_) {}
      shareBtn.textContent = 'Скопировано ✓';
      setTimeout(() => { shareBtn.textContent = 'Поделиться'; }, 2000);
    });

    const nextBtn = el('button', '', 'След. →');
    nextBtn.style.cssText = btnStyle;
    nextBtn.addEventListener('click', (e) => { e.stopPropagation(); stepVideo(1); });

    controls.append(prevBtn, randBtn, shareBtn, nextBtn);
    playerStage.append(frame, controls);
    stageContent.append(header, playerStage);

    if (state.media.isVideoFull) {
      applyFullscreenLayout(true);
    }

    video.play().catch(() => {});
  }
  
 

  function renderMediaView() {
    clearStage();
    const sec = getActiveMediaSection();
    const items = getActiveMediaItems();
    if (!state.media.mode) {
      if (!document.getElementById('bora-mix-levitate-style')) {
        const st = document.createElement('style');
        st.id = 'bora-mix-levitate-style';
        st.textContent = `
          @keyframes boraArtifactFloat {
            0%, 100% { transform: translateY(0px) scale(1); }
            50% { transform: translateY(-7px) scale(1.03); }
          }
          .mix-artifact-btn:active { transform: scale(0.93) !important; }
        `;
        document.head.appendChild(st);
      }

      const hub = el('div', 'media-hub');
      hub.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:14px;padding:8px 0;';

      const crumb = el('div', 'playlist-breadcrumb', 'Медиа • Выберите раздел');
      const grid = el('div', '');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(2, minmax(136px, 158px));gap:14px;justify-content:center;align-items:center;';

      const svgNS = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');
      const makeSvg = (type, border, glow) => {
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 64 64');
        svg.setAttribute('style', `width:52px;height:52px;overflow:visible;filter:drop-shadow(0 0 10px ${glow}) drop-shadow(0 0 2px #FFFFFF);`);
        const node = (tag, attrs) => {
          const n = document.createElementNS(svgNS, tag);
          Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
          return n;
        };
        if (type === 'photo') {
          svg.append(
            node('rect', { x: '12', y: '18', width: '40', height: '30', rx: '7', fill: 'rgba(0,245,255,0.18)', stroke: border, 'stroke-width': '2.3' }),
            node('path', { d: 'M24 18 L27 13 H37 L40 18', fill: 'none', stroke: border, 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
            node('circle', { cx: '32', cy: '33', r: '8.5', fill: 'rgba(255,255,255,0.14)', stroke: '#FFFFFF', 'stroke-width': '2' }),
            node('circle', { cx: '45', cy: '24', r: '2', fill: '#FFE599' })
          );
        } else {
          svg.append(
            node('rect', { x: '12', y: '16', width: '40', height: '32', rx: '7', fill: 'rgba(192,132,252,0.2)', stroke: border, 'stroke-width': '2.3' }),
            node('polygon', { points: '28,25 41,32 28,39', fill: '#FFFFFF', stroke: border, 'stroke-width': '1.6', 'stroke-linejoin': 'round' })
          );
        }
        return svg;
      };

      const makeMediaTile = (modeKey, titleText, subText, border, bg, glow, delay) => {
        const btn = el('button', 'mix-artifact-btn');
        btn.type = 'button';
        btn.style.cssText = [
          'width:100%',
          'padding:14px 10px',
          'border-radius:20px',
          `border:1.5px solid ${border}`,
          `background:radial-gradient(circle at 50% 25%, ${bg}, rgba(7,12,28,0.84))`,
          `box-shadow:0 10px 26px rgba(0,0,0,0.55), inset 0 0 16px ${bg}`,
          'color:#F4F7FB',
          'font-family:inherit',
          'cursor:pointer',
          'display:flex',
          'flex-direction:column',
          'align-items:center',
          'justify-content:center',
          'gap:6px',
          `animation:boraArtifactFloat 3.4s ease-in-out ${delay}s infinite`
        ].join(';');
        const tSpan = el('span', '', titleText);
        tSpan.style.cssText = 'font-size:1rem;font-weight:800;letter-spacing:0.03em;';
        const sSpan = el('span', '', subText);
        sSpan.style.cssText = 'font-size:0.72rem;opacity:0.84;';
        btn.append(makeSvg(modeKey, border, glow), tSpan, sSpan);
        btn.addEventListener('click', () => {
          state.media.mode = modeKey;
          renderMediaView();
        });
        return btn;
      };

      const photoSub = items.length ? `${items.length} экспонатов` : 'Архив Bora FM';
      grid.append(
        makeMediaTile('photo', 'Фото', photoSub, '#00F5FF', 'rgba(0,245,255,0.24)', 'rgba(0,245,255,0.65)', '0'),
        makeMediaTile('video', 'Видео', 'Кинозал Bora FM', '#C084FC', 'rgba(192,132,252,0.26)', 'rgba(192,132,252,0.68)', '0.32')
      );

      hub.append(crumb, grid);
      stageContent.appendChild(hub);
      return;
    }

       if (state.media.mode === 'video') {
      renderVideoSection();
      return;
    }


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
    const backRow = el('div', 'playlist-header');
    backRow.style.width = '100%';
    const backMediaBtn = el('button', 'playlist-back-btn', '← Медиа');
    backMediaBtn.addEventListener('click', () => {
      if (state.media.slideshowTimer) {
        clearInterval(state.media.slideshowTimer);
        state.media.slideshowTimer = null;
      }
      state.media.mode = null;
      renderMediaView();
    });
    backRow.append(backMediaBtn, el('span', 'playlist-breadcrumb', 'Медиа • Фото'));
    topCol.appendChild(backRow);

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
    function mountStoryScene(canvas, story) {
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const file = (story.audioUrl || '').toLowerCase();

      const particles = Array.from({ length: 36 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -(0.3 + Math.random() * 0.7),
        r: 1.5 + Math.random() * 2.5,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2
      }));

      const startT = performance.now();

      function draw(now) {
        if (!document.body.contains(canvas)) return;
        const t = (now - startT) / 1000;
        ctx.clearRect(0, 0, w, h);

        if (file.includes('bednyak')) {
          // 1. Бедняк и скупой: падающие золотые червонцы в свете избушки
          const glow = ctx.createRadialGradient(cx, 18, 6, cx, cy, 120);
          glow.addColorStop(0, 'rgba(255, 215, 0, 0.32)');
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, w, h);

          particles.forEach(p => {
            p.y += Math.abs(p.vy) * 1.45;
            p.x += Math.sin(t * 2.5 + p.phase) * 0.4;
            if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; }
            const spin = Math.abs(Math.cos(t * 4 + p.phase));
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.fillStyle = '#FFD166';
            ctx.shadowColor = 'rgba(255, 209, 102, 0.8)';
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.ellipse(0, 0, Math.max(1.5, 5.5 * spin), 5.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });
        } else if (file.includes('biology1')) {
          // 2. Тело за 1000 лет: изумрудно-золотая спираль ДНК
          const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, 110);
          glow.addColorStop(0, 'rgba(16, 185, 129, 0.28)');
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, w, h);

          for (let i = -9; i <= 9; i++) {
            const x = cx + i * 12;
            const ang = t * 2.2 + i * 0.42;
            const y1 = cy + Math.sin(ang) * 44;
            const y2 = cy - Math.sin(ang) * 44;
            ctx.strokeStyle = 'rgba(167, 243, 208, 0.35)';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(x, y1);
            ctx.lineTo(x, y2);
            ctx.stroke();

            ctx.fillStyle = '#34D399';
            ctx.beginPath();
            ctx.arc(x, y1, 3.6, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#FBBF24';
            ctx.beginPath();
            ctx.arc(x, y2, 3.6, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (file.includes('biology2')) {
          // 3. Биология будущего: ночное небо, луна и волны двухфазного сна
          const glow = ctx.createRadialGradient(cx, cy - 10, 8, cx, cy, 115);
          glow.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, w, h);

          particles.forEach(p => {
            const a = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2 + p.phase));
            ctx.fillStyle = `rgba(186, 230, 253, ${a.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * 0.7, 0, Math.PI * 2);
            ctx.fill();
          });

          ctx.save();
          ctx.shadowColor = 'rgba(125, 211, 252, 0.85)';
          ctx.shadowBlur = 14;
          ctx.fillStyle = '#E0F2FE';
          ctx.beginPath();
          ctx.arc(cx, cy - 14, 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#0D1024';
          ctx.beginPath();
          ctx.arc(cx + 10, cy - 18, 21, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          for (let k = 0; k < 2; k++) {
            ctx.strokeStyle = k === 0 ? 'rgba(56, 189, 248, 0.75)' : 'rgba(168, 85, 247, 0.65)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            for (let x = 24; x <= w - 24; x += 6) {
              const y = cy + 38 + Math.sin(x * 0.045 + t * (2.2 + k) + k * 2) * 10;
              if (x === 24) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
        } else if (file.includes('frazi')) {
          // 4. Крылатые фразы: живой неоновый эквалайзер радио-джинглов
          const bars = 26;
          const barW = 6;
          const gap = 3.5;
          const startX = cx - (bars * (barW + gap)) * 0.5;
          for (let i = 0; i < bars; i++) {
            const amp = 14 + Math.abs(Math.sin(t * 5.2 + i * 0.55) * Math.cos(t * 2.7 - i * 0.3)) * 58;
            const x = startX + i * (barW + gap);
            const grad = ctx.createLinearGradient(0, cy - amp, 0, cy + amp);
            grad.addColorStop(0, '#00F5D4');
            grad.addColorStop(0.5, '#FFD166');
            grad.addColorStop(1, '#F72585');
            ctx.fillStyle = grad;
            ctx.fillRect(x, cy - amp * 0.5, barW, amp);
          }
        } else if (file.includes('gemini')) {
          // 5. Исповедь Gemini: нейронная сеть с бегущими импульсами
          const nodes = [
            { x: cx - 78, y: cy - 36 }, { x: cx - 78, y: cy + 36 },
            { x: cx - 22, y: cy - 52 }, { x: cx - 22, y: cy }, { x: cx - 22, y: cy + 52 },
            { x: cx + 36, y: cy - 36 }, { x: cx + 36, y: cy + 36 },
            { x: cx + 88, y: cy }
          ];
          const links = [[0,2],[0,3],[1,3],[1,4],[2,5],[3,5],[3,6],[4,6],[5,7],[6,7]];
          links.forEach(([a, b], idx) => {
            const p1 = nodes[a], p2 = nodes[b];
            ctx.strokeStyle = 'rgba(45, 212, 191, 0.32)';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();

            const prog = (t * 0.9 + idx * 0.17) % 1;
            const px = p1.x + (p2.x - p1.x) * prog;
            const py = p1.y + (p2.y - p1.y) * prog;
            ctx.fillStyle = '#5EEAD4';
            ctx.beginPath();
            ctx.arc(px, py, 2.6, 0, Math.PI * 2);
            ctx.fill();
          });
          nodes.forEach((n, idx) => {
            const pulse = 4.5 + Math.sin(t * 3 + idx) * 1.3;
            ctx.fillStyle = '#00F5D4';
            ctx.shadowColor = 'rgba(0, 245, 212, 0.9)';
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(n.x, n.y, pulse, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          });
        } else if (file.includes('gilgamesh')) {
          // 6. Эпос о Гильгамеше: глиняная табличка Ниневии с клинописью
          const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, 115);
          glow.addColorStop(0, 'rgba(245, 158, 11, 0.35)');
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, w, h);

          ctx.save();
          ctx.fillStyle = 'rgba(146, 84, 38, 0.45)';
          ctx.strokeStyle = '#F5B041';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(cx - 56, cy - 64, 112, 128, 14);
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = 'rgba(255, 224, 153, 0.85)';
          ctx.lineWidth = 1.6;
          for (let row = 0; row < 5; row++) {
            const y = cy - 42 + row * 21;
            for (let col = 0; col < 5; col++) {
              const x = cx - 40 + col * 18;
              const phase = Math.sin(t * 2 + row + col);
              if (phase > -0.6) {
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x + 10, y);
                ctx.moveTo(x + 4, y - 4);
                ctx.lineTo(x + 4, y + 6);
                ctx.stroke();
              }
            }
          }
          ctx.restore();
        } else if (file.includes('illusion')) {
          // 7. Иллюзия и Единство: снежинки, тающие в едином потоке воды
          particles.forEach((p, idx) => {
            p.y += 0.55;
            p.x += Math.sin(t + p.phase) * 0.45;
            if (p.y > cy + 28) { p.y = 8; p.x = Math.random() * w; }
            const fade = p.y > cy ? Math.max(0, 1 - (p.y - cy) / 28) : 0.85;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(t * 0.8 + idx);
            ctx.strokeStyle = `rgba(186, 230, 253, ${fade.toFixed(2)})`;
            ctx.lineWidth = 1.2;
            for (let k = 0; k < 3; k++) {
              ctx.rotate(Math.PI / 3);
              ctx.beginPath();
              ctx.moveTo(-5, 0);
              ctx.lineTo(5, 0);
              ctx.stroke();
            }
            ctx.restore();
          });

          ctx.strokeStyle = 'rgba(56, 189, 248, 0.78)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let x = 16; x <= w - 16; x += 6) {
            const y = cy + 36 + Math.sin(x * 0.04 + t * 2.4) * 7;
            if (x === 16) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        } else if (file.includes('problema')) {
          // 8. Друг познаётся в радости: золотой рассвет и искры победы
          const sunY = cy + 28 - Math.sin(t * 0.6) * 8;
          const glow = ctx.createRadialGradient(cx, sunY, 8, cx, sunY, 105);
          glow.addColorStop(0, 'rgba(255, 230, 128, 0.65)');
          glow.addColorStop(0.5, 'rgba(245, 158, 11, 0.25)');
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, w, h);

          particles.forEach(p => {
            p.y += p.vy * 1.2;
            if (p.y < -8) { p.y = h + 6; p.x = Math.random() * w; }
            ctx.fillStyle = 'rgba(254, 240, 138, 0.85)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
          });
        } else if (file.includes('shekspir')) {
          // 9. Черновик Шекспира: пергамент при свече и каллиграфический росчерк пера
          ctx.save();
          ctx.fillStyle = 'rgba(245, 222, 179, 0.14)';
          ctx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(cx - 76, cy - 58, 152, 116, 10);
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = '#FDE68A';
          ctx.lineWidth = 1.8;
          for (let line = 0; line < 4; line++) {
            const y = cy - 32 + line * 22;
            const prog = Math.max(0, Math.min(1, ((t * 0.7 - line * 0.35) % 2.4)));
            ctx.beginPath();
            for (let x = 0; x <= 116 * prog; x += 4) {
              const py = y + Math.sin(x * 0.22 + line) * 2.5;
              if (x === 0) ctx.moveTo(cx - 58 + x, py);
              else ctx.lineTo(cx - 58 + x, py);
            }
            ctx.stroke();
          }
          ctx.restore();
        } else if (file.includes('vorobei')) {
          // 10. Мышь и воробей: золотые колосья и падающие зёрна пшеницы
          particles.forEach(p => {
            p.y += Math.abs(p.vy) * 1.1;
            p.x += Math.sin(t * 2 + p.phase) * 0.5;
            if (p.y > h + 8) { p.y = -8; p.x = Math.random() * w; }
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(0.5);
            ctx.fillStyle = '#FBBF24';
            ctx.beginPath();
            ctx.ellipse(0, 0, 2.5, 5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });

          ctx.strokeStyle = '#F59E0B';
          ctx.lineWidth = 2;
          [-26, 0, 26].forEach((dx, idx) => {
            const sway = Math.sin(t * 1.8 + idx) * 6;
            ctx.beginPath();
            ctx.moveTo(cx + dx, h - 14);
            ctx.quadraticCurveTo(cx + dx + sway * 0.5, cy, cx + dx + sway, cy - 42);
            ctx.stroke();
          });
        } else {
          // 11. Славянские выпуски (slavyni1–5): солнечное колесо-оберег и искры костра
          const glow = ctx.createRadialGradient(cx, cy, 6, cx, cy, 85);
          glow.addColorStop(0, 'rgba(255, 168, 52, 0.35)');
          glow.addColorStop(0.6, 'rgba(231, 76, 60, 0.12)');
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, w, h);

          particles.forEach(e => {
            e.y += e.vy;
            e.x += Math.sin(t * 2 + e.phase) * 0.35;
            if (e.y < -6) { e.y = h + 5; e.x = Math.random() * w; }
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
        }

        requestAnimationFrame(draw);
      }

      requestAnimationFrame(draw);
    }
    function mountSadScene(canvas, track) {
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const file = (track.audioUrl || '').toLowerCase();

      const particles = Array.from({ length: 34 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -(0.3 + Math.random() * 0.8),
        r: 1.5 + Math.random() * 2.5,
        phase: Math.random() * Math.PI * 2
      }));

      const startT = performance.now();

      function draw(now) {
        if (!document.body.contains(canvas)) return;
        const t = (now - startT) / 1000;
        ctx.clearRect(0, 0, w, h);

        if (file.includes('evan')) {
          // 1. Эван: тикающий маятник и страницы дневника в полумраке
          const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, 110);
          glow.addColorStop(0, 'rgba(99, 102, 241, 0.28)');
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, w, h);

          const swing = Math.sin(t * 2.2) * 0.45;
          ctx.save();
          ctx.translate(cx, 22);
          ctx.rotate(swing);
          ctx.strokeStyle = 'rgba(199, 210, 254, 0.75)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, 96);
          ctx.stroke();

          ctx.fillStyle = '#A5B4FC';
          ctx.shadowColor = 'rgba(165, 180, 252, 0.85)';
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(0, 96, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          ctx.strokeStyle = 'rgba(129, 140, 248, 0.45)';
          ctx.lineWidth = 1.4;
          for (let i = 0; i < 3; i++) {
            const y = cy + 36 + i * 14;
            ctx.beginPath();
            ctx.moveTo(cx - 58, y);
            ctx.lineTo(cx + 58, y);
            ctx.stroke();
          }
        } else if (file.includes('kaplya')) {
          // 2. Капля тепла: окно в ночном саду, лепестки и рассвет
          const sunGlow = ctx.createRadialGradient(cx, cy + 16, 6, cx, cy + 16, 95);
          sunGlow.addColorStop(0, 'rgba(251, 191, 36, 0.45)');
          sunGlow.addColorStop(0.5, 'rgba(244, 63, 94, 0.18)');
          sunGlow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = sunGlow;
          ctx.fillRect(0, 0, w, h);

          ctx.strokeStyle = 'rgba(253, 230, 138, 0.6)';
          ctx.lineWidth = 2;
          ctx.strokeRect(cx - 42, cy - 52, 84, 104);
          ctx.beginPath();
          ctx.moveTo(cx, cy - 52);
          ctx.lineTo(cx, cy + 52);
          ctx.moveTo(cx - 42, cy);
          ctx.lineTo(cx + 42, cy);
          ctx.stroke();

          particles.forEach((p, idx) => {
            p.y += 0.45;
            p.x += Math.sin(t * 1.6 + p.phase) * 0.6;
            if (p.y > h + 8) { p.y = -8; p.x = Math.random() * w; }
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(t + idx);
            ctx.fillStyle = 'rgba(251, 113, 133, 0.8)';
            ctx.beginPath();
            ctx.ellipse(0, 0, 4.5, 2.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });
        } else if (file.includes('lesnoy')) {
          // 3. Лесной царь: холодный туман над водой и призрачная корона
          for (let band = 0; band < 4; band++) {
            const y = cy + 18 + band * 14;
            ctx.strokeStyle = `rgba(148, 163, 184, ${(0.22 - band * 0.03).toFixed(2)})`;
            ctx.lineWidth = 8;
            ctx.beginPath();
            for (let x = 10; x <= w - 10; x += 12) {
              const wy = y + Math.sin(x * 0.03 + t * (1.2 + band * 0.2) + band) * 5;
              if (x === 10) ctx.moveTo(x, wy);
              else ctx.lineTo(x, wy);
            }
            ctx.stroke();
          }

          ctx.save();
          ctx.translate(cx, cy - 22 + Math.sin(t * 1.5) * 4);
          ctx.strokeStyle = 'rgba(125, 211, 252, 0.85)';
          ctx.shadowColor = 'rgba(56, 189, 248, 0.8)';
          ctx.shadowBlur = 12;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-26, 12);
          ctx.lineTo(-30, -10);
          ctx.lineTo(-13, 2);
          ctx.lineTo(0, -16);
          ctx.lineTo(13, 2);
          ctx.lineTo(30, -10);
          ctx.lineTo(26, 12);
          ctx.closePath();
          ctx.stroke();
          ctx.restore();
        } else if (file.includes('shepot')) {
          // 4. Шёпот ночного бора: лучи фар сквозь ночные сосны
          const beam = ctx.createLinearGradient(cx, h, cx, 14);
          beam.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
          beam.addColorStop(1, 'rgba(56, 189, 248, 0.04)');
          ctx.fillStyle = beam;
          ctx.beginPath();
          ctx.moveTo(cx - 18, h);
          ctx.lineTo(cx - 95, 16);
          ctx.lineTo(cx + 95, 16);
          ctx.lineTo(cx + 18, h);
          ctx.closePath();
          ctx.fill();

          [-88, -54, 54, 88].forEach((dx, idx) => {
            const sway = Math.sin(t * 1.4 + idx) * 3;
            ctx.strokeStyle = 'rgba(15, 23, 42, 0.85)';
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(cx + dx, h);
            ctx.lineTo(cx + dx + sway, 18);
            ctx.stroke();
          });
        } else if (file.includes('true-no')) {
          // 5. На своих дрожжах: контур экрана и золотые искры свободы
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(cx - 64, cy - 46, 128, 92, 12);
          ctx.stroke();

          particles.forEach(p => {
            p.y += p.vy * 1.1;
            p.x += Math.sin(t * 2 + p.phase) * 0.5;
            if (p.y < -8) { p.y = h + 8; p.x = Math.random() * w; }
            ctx.fillStyle = 'rgba(251, 191, 36, 0.85)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
          });
        } else {
          // 6. Я бы время отмотал: тёплый дворовый костёр Ленинграда
          const fireGlow = ctx.createRadialGradient(cx, cy + 28, 6, cx, cy + 16, 95);
          fireGlow.addColorStop(0, 'rgba(251, 146, 60, 0.65)');
          fireGlow.addColorStop(0.5, 'rgba(239, 68, 68, 0.22)');
          fireGlow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = fireGlow;
          ctx.fillRect(0, 0, w, h);

          for (let f = 0; f < 5; f++) {
            const fx = cx - 18 + f * 9 + Math.sin(t * 6 + f) * 4;
            const fh = 34 + Math.sin(t * 8 + f * 1.7) * 12;
            ctx.fillStyle = f % 2 === 0 ? 'rgba(251, 191, 36, 0.85)' : 'rgba(249, 115, 22, 0.8)';
            ctx.beginPath();
            ctx.ellipse(fx, cy + 32 - fh * 0.4, 7, fh * 0.5, 0, 0, Math.PI * 2);
            ctx.fill();
          }

          particles.forEach(p => {
            p.y += p.vy * 1.35;
            p.x += Math.sin(t * 3 + p.phase) * 0.5;
            if (p.y < -8) { p.y = cy + 36; p.x = cx + (Math.random() - 0.5) * 44; }
            ctx.fillStyle = 'rgba(254, 240, 138, 0.85)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * 0.8, 0, Math.PI * 2);
            ctx.fill();
          });
        }

        requestAnimationFrame(draw);
      }

      requestAnimationFrame(draw);
    }
    function mountMixKatorgaScene(canvas) {
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;
      const cx = w * 0.5;
      const cy = h * 0.5;

      const dust = Array.from({ length: 28 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vy: -(0.18 + Math.random() * 0.35),
        r: 1 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2
      }));

      const startT = performance.now();

      function draw(now) {
        if (!document.body.contains(canvas)) return;
        const t = (now - startT) / 1000;
        ctx.clearRect(0, 0, w, h);

        // Холодный лунный свет в тёмно-белой гамме
        const moonGlow = ctx.createRadialGradient(cx - 20, cy - 28, 6, cx, cy, 130);
        moonGlow.addColorStop(0, 'rgba(255, 255, 255, 0.24)');
        moonGlow.addColorStop(0.55, 'rgba(203, 213, 225, 0.08)');
        moonGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = moonGlow;
        ctx.fillRect(0, 0, w, h);

        // Тонкий лунный серп в левом верхнем углу
        ctx.save();
        ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
        ctx.shadowColor = 'rgba(255, 255, 255, 0.7)';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(46, 36, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0B0D14';
        ctx.beginPath();
        ctx.arc(52, 33, 11.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Тёмная линия земли / камня снизу
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(28, h - 28);
        ctx.quadraticCurveTo(cx, h - 34, w - 28, h - 26);
        ctx.stroke();

        // 1. КОВАНЫЙ ТОПОР СЛЕВА (рукоять по диагонали + широкое лезвие с серебристым бликом)
        ctx.save();
        ctx.translate(cx - 56, cy + 16);
        ctx.rotate(-0.42);

        // Топорище
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.78)';
        ctx.lineWidth = 4.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, -48);
        ctx.lineTo(0, 44);
        ctx.stroke();

        // Обух и полотно топора
        ctx.fillStyle = 'rgba(30, 34, 44, 0.95)';
        ctx.strokeStyle = '#F8FAFC';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-6, -42);
        ctx.lineTo(28, -52);
        ctx.quadraticCurveTo(36, -34, 28, -16);
        ctx.lineTo(-6, -26);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Бегущий лунный блик по лезвию
        const glint = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.1));
        ctx.strokeStyle = `rgba(255, 255, 255, ${glint.toFixed(2)})`;
        ctx.shadowColor = '#FFFFFF';
        ctx.shadowBlur = 10;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(28, -50);
        ctx.quadraticCurveTo(35, -34, 28, -18);
        ctx.stroke();
        ctx.restore();

        // 2. РАЗОРВАННЫЕ КАНДАЛЫ СПРАВА (два браслета + звенья цепи + разрыв с искрой воли)
        const sway = Math.sin(t * 1.6) * 2.5;
        ctx.save();
        ctx.translate(cx + 38, cy + 12);
        ctx.strokeStyle = 'rgba(241, 245, 249, 0.88)';
        ctx.lineWidth = 2.4;

        // Левый браслет кандалов (раскрытый)
        ctx.beginPath();
        ctx.arc(-28, 12, 14, 0.35, Math.PI * 1.75);
        ctx.stroke();

        // Правый браслет кандалов
        ctx.beginPath();
        ctx.arc(46, 14, 14, 0, Math.PI * 2);
        ctx.stroke();

        // Звенья цепи слева от разрыва
        [-11, 0].forEach((lx, idx) => {
          ctx.beginPath();
          ctx.ellipse(lx, 12 + idx * 1.5 + sway * 0.4, 7.5, 4.2, -0.15, 0, Math.PI * 2);
          ctx.stroke();
        });

        // Звенья цепи справа от разрыва
        [20, 31].forEach((rx, idx) => {
          ctx.beginPath();
          ctx.ellipse(rx, 13 - idx * 1.2 - sway * 0.4, 7.5, 4.2, 0.18, 0, Math.PI * 2);
          ctx.stroke();
        });

        // Вспышка света в месте разрыва цепи (символ освобождения)
        const sparkAlpha = 0.4 + 0.55 * (0.5 + 0.5 * Math.sin(t * 3.2));
        ctx.fillStyle = `rgba(255, 255, 255, ${sparkAlpha.toFixed(2)})`;
        ctx.shadowColor = '#FFFFFF';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(10, 10 + sway * 0.3, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Парящая серебристо-белая пыль в воздухе
        dust.forEach(p => {
          p.y += p.vy;
          p.x += Math.sin(t * 1.5 + p.phase) * 0.3;
          if (p.y < -6) { p.y = h + 6; p.x = Math.random() * w; }
          const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.4 + p.phase));
          ctx.fillStyle = `rgba(248, 250, 252, ${a.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        });

        requestAnimationFrame(draw);
      }

      requestAnimationFrame(draw);
    }
function mountKotelMixScene(canvas, audioEl) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const cx = w * 0.5;
  const cy = h * 0.5;
  const palette = ['#FB923C', '#00F5D4', '#FF4D6D', '#FFD166', '#C084FC', '#38BDF8'];

  const sparks = Array.from({ length: 42 }, (_, i) => ({
    angle: (i / 42) * Math.PI * 2,
    radius: 18 + Math.random() * 68,
    speed: (0.4 + Math.random() * 0.9) * (i % 2 === 0 ? 1 : -1),
    size: 1.6 + Math.random() * 2.6,
    color: palette[i % palette.length],
    phase: Math.random() * Math.PI * 2
  }));

  let shock = 0;
  canvas.style.cursor = 'pointer';
  canvas.addEventListener('pointerdown', () => {
    shock = 1;
    sparks.forEach(s => {
      s.speed = -s.speed * 1.15;
      if (Math.abs(s.speed) > 2.2) s.speed = Math.sign(s.speed) * 0.9;
    });
  });

  const startT = performance.now();

  function draw(now) {
    if (!document.body.contains(canvas)) return;
    const t = (now - startT) / 1000;
    const isPlaying = audioEl && !audioEl.paused;
    const beat = isPlaying ? (0.5 + 0.5 * Math.sin(t * 6.4)) : 0.18;
    if (shock > 0) shock = Math.max(0, shock - 0.03);
    const energy = beat + shock * 0.65;

    ctx.clearRect(0, 0, w, h);

    const bgGlow = ctx.createRadialGradient(cx, cy, 6, cx, cy, 125);
    bgGlow.addColorStop(0, 'rgba(251, 146, 60, 0.36)');
    bgGlow.addColorStop(0.45, 'rgba(0, 245, 212, 0.18)');
    bgGlow.addColorStop(0.78, 'rgba(192, 132, 252, 0.12)');
    bgGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, w, h);

    if (shock > 0.01) {
      ctx.save();
      ctx.strokeStyle = `rgba(0, 245, 212, ${(shock * 0.8).toFixed(2)})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 24 + (1 - shock) * 85, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    const bars = 32;
    const baseR = 32 + energy * 8;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < bars; i++) {
      const ang = (i / bars) * Math.PI * 2 + t * 0.45;
      const wave = Math.abs(Math.sin(t * 4.8 + i * 0.6) * Math.cos(t * 2.3 - i * 0.35));
      const len = 8 + wave * (22 + energy * 24);
      const x1 = cx + Math.cos(ang) * baseR;
      const y1 = cy + Math.sin(ang) * baseR;
      const x2 = cx + Math.cos(ang) * (baseR + len);
      const y2 = cy + Math.sin(ang) * (baseR + len);

      ctx.strokeStyle = palette[i % palette.length];
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    for (let rIdx = 0; rIdx < 3; rIdx++) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * (0.55 - rIdx * 0.35) * (rIdx % 2 === 0 ? 1 : -1));
      ctx.strokeStyle = palette[(rIdx * 2) % palette.length];
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, 56 + rIdx * 14, 22 + rIdx * 6, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    sparks.forEach(s => {
      s.angle += s.speed * 0.022 * (1 + energy * 0.7);
      const rad = s.radius + Math.sin(t * 2.5 + s.phase) * 6;
      const sx = cx + Math.cos(s.angle) * rad;
      const sy = cy + Math.sin(s.angle) * rad * 0.78;
      ctx.globalAlpha = 0.75 + 0.25 * Math.sin(t * 4 + s.phase);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(sx, sy, s.size * (0.9 + energy * 0.35), 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    const coreGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 22 + energy * 6);
    coreGrad.addColorStop(0, '#FFFFFF');
    coreGrad.addColorStop(0.45, '#FFD166');
    coreGrad.addColorStop(1, 'rgba(251, 146, 60, 0)');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, 22 + energy * 6, 0, Math.PI * 2);
    ctx.fill();

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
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

  function createMixArtifactIcon(key, border, glow) {
        const svgNS = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');

    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 64 64');
    svg.setAttribute('style', `width:52px;height:52px;overflow:visible;filter:drop-shadow(0 0 10px ${glow}) drop-shadow(0 0 2px #FFFFFF);`);

    const make = (tag, attrs) => {
      const node = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
      return node;
    };

    if (key === 'stories') {
      // Старинная светящаяся карта со складками и крестиком маршрута
      svg.append(
        make('path', { d: 'M10 16 L24 12 L40 17 L54 13 L54 48 L40 52 L24 47 L10 51 Z', fill: 'rgba(255,209,102,0.16)', stroke: border, 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
        make('path', { d: 'M24 12 L24 47 M40 17 L40 52', stroke: border, 'stroke-width': '1.4', 'stroke-dasharray': '3 3', opacity: '0.75' }),
        make('path', { d: 'M17 38 Q26 24 34 32 T46 24', fill: 'none', stroke: '#FFF3B0', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-dasharray': '3 3' }),
        make('path', { d: 'M44 21 L49 26 M49 21 L44 26', stroke: '#FF6B6B', 'stroke-width': '2.4', 'stroke-linecap': 'round' })
      );
         } else if (key === 'humor') {
        // Светящийся вопросительный знак для раздела в разработке
        svg.append(
          make('path', { d: 'M24 23 C24 16 40 16 40 24 C40 30 32 31 32 37', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '3.6', 'stroke-linecap': 'round' }),
          make('circle', { cx: '32', cy: '45', r: '2.6', fill: border, stroke: '#FFFFFF', 'stroke-width': '1.2' }),
          make('circle', { cx: '16', cy: '18', r: '1.8', fill: '#FFE599' }),
          make('circle', { cx: '48', cy: '17', r: '1.6', fill: '#FFE599' })
        );

    } else if (key === 'sad') {
      // Выразительные грустные глаза со светящейся слезинкой
      svg.append(
        make('path', { d: 'M8 29 Q18 21 28 29 Q18 36 8 29 Z', fill: 'rgba(56,189,248,0.18)', stroke: border, 'stroke-width': '2.2' }),
        make('path', { d: 'M36 29 Q46 21 56 29 Q46 36 36 29 Z', fill: 'rgba(56,189,248,0.18)', stroke: border, 'stroke-width': '2.2' }),
        make('circle', { cx: '18', cy: '29', r: '3.2', fill: '#E0F2FE' }),
        make('circle', { cx: '46', cy: '29', r: '3.2', fill: '#E0F2FE' }),
        make('path', { d: 'M11 21 Q18 18 25 22 M39 22 Q46 18 53 21', fill: 'none', stroke: border, 'stroke-width': '1.8', 'stroke-linecap': 'round' }),
        make('path', { d: 'M49 36 C49 36 53 42 53 45 A4 4 0 1 1 45 45 C45 42 49 36 49 36 Z', fill: '#7DD3FC', stroke: '#FFFFFF', 'stroke-width': '1.2' })
      );
    } else if (key === 'mix') {
      // Мощный сжатый кулак воли с энергетическими волнами
      svg.append(
        make('rect', { x: '18', y: '18', width: '28', height: '24', rx: '8', fill: 'rgba(192,132,252,0.24)', stroke: border, 'stroke-width': '2.4' }),
        make('path', { d: 'M25 18 V29 M32 18 V29 M39 18 V29', stroke: border, 'stroke-width': '2', 'stroke-linecap': 'round' }),
        make('path', { d: 'M18 30 H34 Q38 30 38 34 Q38 37 33 37 H22', fill: 'none', stroke: '#F3E8FF', 'stroke-width': '2.2', 'stroke-linecap': 'round' }),
        make('path', { d: 'M22 42 L20 52 H44 L42 42', fill: 'rgba(192,132,252,0.16)', stroke: border, 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
        make('path', { d: 'M12 16 L15 19 M52 16 L49 19 M32 9 V13', stroke: '#FFFFFF', 'stroke-width': '2', 'stroke-linecap': 'round' })
      );
    } else if (key === 'books') {
      // Раскрытая светящаяся книга с парящими искрами знаний 
      svg.append(
        make('path', { d: 'M10 19 Q21 16 32 22 Q43 16 54 19 V47 Q43 44 32 50 Q21 44 10 47 Z', fill: 'rgba(52,211,153,0.2)', stroke: border, 'stroke-width': '2.3', 'stroke-linejoin': 'round' }),
        make('path', { d: 'M32 22 V50', stroke: '#FFFFFF', 'stroke-width': '2' }),
        make('path', { d: 'M15 27 Q23 25 28 28 M15 34 Q23 32 28 35 M36 28 Q41 25 49 27 M36 35 Q41 32 49 34', fill: 'none', stroke: '#A7F3D0', 'stroke-width': '1.6', 'stroke-linecap': 'round' }),
        make('path', { d: 'M32 10 L33.5 13.5 L37 15 L33.5 16.5 L32 20 L30.5 16.5 L27 15 L30.5 13.5 Z', fill: '#FFE599' })
      );
    } else if (key === 'pereskaz') {
      // Резная треугольная балалайка для раздела «Сказ»
      svg.append(
        make('path', { d: 'M14 48 L27 24 L40 37 Z', fill: 'rgba(0,245,212,0.24)', stroke: border, 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
        make('circle', { cx: '27', cy: '36', r: '3.2', fill: '#060918', stroke: '#FFFFFF', 'stroke-width': '1.5' }),
        make('line', { x1: '33', y1: '30', x2: '50', y2: '13', stroke: border, 'stroke-width': '3.2', 'stroke-linecap': 'round' }),
        make('path', { d: 'M48 11 L53 16 L56 12 L51 8 Z', fill: border }),
        make('line', { x1: '21', y1: '42', x2: '51', y2: '12', stroke: '#FFFFFF', 'stroke-width': '1', opacity: '0.85' })
      );
       } else {
      // Неоновый винил со звуковыми волнами и искрами для раздела «Микс»
      svg.append(
        make('circle', { cx: '32', cy: '32', r: '21', fill: 'rgba(251,146,60,0.18)', stroke: border, 'stroke-width': '2.4' }),
        make('circle', { cx: '32', cy: '32', r: '14', fill: 'none', stroke: '#00F5D4', 'stroke-width': '1.4', 'stroke-dasharray': '6 4' }),
        make('circle', { cx: '32', cy: '32', r: '6', fill: '#FFD166', stroke: '#FFFFFF', 'stroke-width': '1.5' }),
        make('path', { d: 'M12 16 L15 19 M52 16 L49 19 M12 48 L15 45 M52 48 L49 45', stroke: '#FFF3B0', 'stroke-width': '2.2', 'stroke-linecap': 'round' })
      );
    }

    return svg;
  }

  function renderMixView() {
    clearStage();
    if (state.mix.slideTimer) {
      clearInterval(state.mix.slideTimer);
      state.mix.slideTimer = null;
    }

    if (!document.getElementById('bora-mix-levitate-style')) {
      const st = document.createElement('style');
      st.id = 'bora-mix-levitate-style';
      st.textContent = `
        @keyframes boraArtifactFloat {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-7px) scale(1.03); }
        }
        .mix-artifact-btn:active { transform: scale(0.93) !important; }
      `;
      document.head.appendChild(st);
    }

    if (!state.mix.sectionKey) {
      state.mix.selectedItemId = null;
      const wrap = el('div', 'mix-hub');
      wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:10px;padding:4px 0;';

      const label = el('div', 'playlist-breadcrumb', 'Микс • Выберите стихию');
      const grid = el('div', 'mix-circles-grid');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(2, minmax(132px, 154px));gap:10px 14px;justify-content:center;align-items:center;';

      MIX_SECTIONS.forEach((sec, idx) => {
        const cardBtn = el('button', 'mix-artifact-btn');
        const delay = (idx * 0.35).toFixed(2);
        const isLast = idx === MIX_SECTIONS.length - 1;
        cardBtn.style.cssText = [
          isLast ? 'grid-column: 1 / -1; justify-self: center; width: 164px;' : 'width: 100%;',
          'padding: 10px 8px',
          'border-radius: 20px',
          `border: 1.5px solid ${sec.border}`,
          `background: radial-gradient(circle at 50% 25%, ${sec.color}, rgba(7,12,28,0.82))`,
          `box-shadow: 0 10px 26px rgba(0,0,0,0.55), inset 0 0 16px ${sec.color}`,
          'color: #F4F7FB',
          'font-family: inherit',
          'cursor: pointer',
          'display: flex',
          'flex-direction: column',
          'align-items: center',
          'justify-content: center',
          'gap: 4px',
          `animation: boraArtifactFloat 3.4s ease-in-out ${delay}s infinite`
        ].join(';');

        const iconSvg = createMixArtifactIcon(sec.key, sec.border, sec.glow || sec.border);
        const titleSpan = el('span', '', sec.title);
        titleSpan.style.cssText = 'font-size:0.98rem;font-weight:800;letter-spacing:0.03em;text-shadow:0 2px 8px rgba(0,0,0,0.8);';

          const subText = sec.key === 'humor' ? 'Скоро'
        : (sec.key === 'books' ? '6 разборов'
        : (sec.key === 'stories' ? '15 выпусков'
        : (sec.key === 'sad' ? '6 треков'
        : (sec.key === 'pereskaz' ? '8 сказов'
        : (sec.key === 'kotel' ? 'Общий котёл' : '43 песен')))));

      const subSpan = el('span', '', subText);
      subSpan.style.cssText = 'font-size:0.7rem;font-weight:500;opacity:0.84;letter-spacing:0.03em;';

      cardBtn.append(iconSvg, titleSpan, subSpan);
      cardBtn.addEventListener('click', () => {
        if (sec.comingSoon) {
          clearStage();
          const header = el('div', 'playlist-header');
          const backBtn = el('button', 'playlist-back-btn', '← Микс');
          backBtn.addEventListener('click', () => {
            state.mix.sectionKey = null;
            renderMixView();
          });
          header.append(backBtn, el('span', 'playlist-breadcrumb', 'Микс • Скоро'));
          const stub = el('div', 'stub-box');
          stub.append(
            el('h2', '', 'Новый раздел BORA FM'),
            el('p', '', 'Раздел готовится к эфиру. Совсем скоро здесь появятся новые выпуски.')
          );
          stageContent.append(header, stub);
          return;
        }
        state.mix.selectedItemId = null;
        openMixSection(sec);
      });

        grid.appendChild(cardBtn);
      });

      wrap.append(label, grid);
      stageContent.appendChild(wrap);
      return;
    }

    const sec = MIX_SECTIONS.find(s => s.key === state.mix.sectionKey) || MIX_SECTIONS[0];
    const tracks = state.mix.cache[sec.key] || [];
    const isHumor = sec.key === 'humor';
    const glassCardStyle = 'position:relative;display:flex;flex-direction:column;align-items:center;gap:12px;background:rgba(15,20,40,0.52);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,0.14);border-radius:22px;padding:16px;box-shadow:0 20px 50px rgba(0,0,0,0.55);';
    const glassNavBtnStyle = 'flex:1;padding:10px 14px;border-radius:14px;border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.07);backdrop-filter:blur(10px);color:#F4F7FB;font-size:0.84rem;font-weight:500;cursor:pointer;transition:background 0.2s ease;';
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
              const bookShareUrl = `${window.location.origin}${window.location.pathname}?mix=books&item=${encodeURIComponent(book.id)}`;
        try { window.history?.replaceState(null, '', `?mix=books&item=${encodeURIComponent(book.id)}`); } catch (_) {}
        audio.addEventListener('ended', () => {
          if (idx < tracks.length - 1) {
            state.mix.selectedItemId = tracks[idx + 1].id;
            renderMixView();
          }
        });


        const desc = el('div', 'song-card-desc', book.fact || '');
        desc.style.cssText = 'font-size:0.85rem;line-height:1.45;opacity:0.94;text-align:left;';

                const bookShareBtn = el('button', 'nixie-share-btn', 'Скопировать ссылку на книгу');
        bookShareBtn.type = 'button';
        bookShareBtn.style.cssText = 'width:100%;padding:7px 10px;border-radius:10px;border:1px solid rgba(245,176,65,0.45);background:rgba(245,176,65,0.12);color:#FFE599;font-size:0.76rem;font-weight:600;cursor:pointer;';
        bookShareBtn.addEventListener('click', () => {
          navigator.clipboard?.writeText(bookShareUrl);
          bookShareBtn.textContent = 'Ссылка скопирована ✓';
          setTimeout(() => { bookShareBtn.textContent = 'Скопировать ссылку на книгу'; }, 2000);
        });

        card.append(title, meta, canvas, audio, desc, bookShareBtn);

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
        card.style.cssText = glassCardStyle;

        const title = el('h2', 'song-card-title', story.title);
        title.style.cssText = 'width:100%;text-align:left;margin:0;font-size:1.05rem;font-weight:700;color:#FFF;';

        const meta = el('div', 'staff-node-meta', story.genre || '');
        meta.style.cssText = 'width:100%;text-align:left;color:rgba(255,209,102,0.88);font-size:0.78rem;margin-top:-6px;';

        let visualEl;
        const customImg = story.image || (Array.isArray(story.images) && story.images[0]);
        if (customImg) {
          visualEl = document.createElement('img');
          visualEl.src = customImg.startsWith('http') ? customImg : MEDIA_BASE_URL + customImg;
          visualEl.alt = story.title || 'Иллюстрация';
          visualEl.style.cssText = 'width:100%;max-width:300px;height:185px;border-radius:16px;object-fit:cover;border:1px solid rgba(255,255,255,0.16);box-shadow:0 10px 26px rgba(0,0,0,0.55);';
        } else {
          visualEl = document.createElement('canvas');
          visualEl.width = 300;
          visualEl.height = 185;
          visualEl.style.cssText = 'width:100%;max-width:300px;height:185px;border-radius:16px;background:radial-gradient(circle at center, rgba(255,255,255,0.06), rgba(6,9,24,0.45));border:1px solid rgba(255,255,255,0.14);';
        }

                const player = createModernAudioPlayer(story.fullAudioUrl, {
          autoplay: true,
          fallbackDur: story.duration,
          shareUrl: `${window.location.origin}${window.location.pathname}?mix=stories&item=${encodeURIComponent(story.id)}`,
          onEnded: () => {
            if (idx < tracks.length - 1) {
              state.mix.selectedItemId = tracks[idx + 1].id;
              renderMixView();
            }
          }
        });

        const desc = el('div', 'song-card-desc', story.fact || '');
        desc.style.cssText = 'width:100%;font-size:0.84rem;line-height:1.5;color:rgba(244,247,251,0.86);text-align:left;';

        card.append(title, meta, visualEl, player.wrap, desc);

        const navRow = el('div', 'card-nav-row');
        navRow.style.cssText = 'display:flex;gap:10px;width:100%;margin-top:8px;';
        const prevBtn = el('button', '', '← Предыдущий');
        const nextBtn = el('button', '', 'Следующий →');
        prevBtn.style.cssText = glassNavBtnStyle + (idx <= 0 ? 'opacity:0.35;pointer-events:none;' : '');
        nextBtn.style.cssText = glassNavBtnStyle + (idx >= tracks.length - 1 ? 'opacity:0.35;pointer-events:none;' : '');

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

        if (!customImg) {
          mountStoryScene(visualEl, story);
        }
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
      header.append(backBtn, el('span', 'playlist-breadcrumb', `Микс • Истории (${tracks.length})`));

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

  function applyTransparentInvertedBg(imgEl, threshold = 42) {
  if (!imgEl || !imgEl.src || imgEl.dataset.bgCleaned) return;
  const src = imgEl.src;
  const loader = new Image();
  loader.crossOrigin = 'anonymous';
  loader.onload = () => {
    try {
      const c = document.createElement('canvas');
      c.width = loader.naturalWidth;
      c.height = loader.naturalHeight;
      const ctx = c.getContext('2d');
      ctx.drawImage(loader, 0, 0);
      const imgData = ctx.getImageData(0, 0, c.width, c.height);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        const r = Math.min(255, (255 - d[i]) * 1.15);
        const g = Math.min(255, (255 - d[i + 1]) * 1.15);
        const b = Math.min(255, (255 - d[i + 2]) * 1.15);
        d[i] = r;
        d[i + 1] = g;
        d[i + 2] = b;
        const brightness = Math.max(r, g, b);
        if (brightness < threshold) {
          d[i + 3] = 0;
        } else if (brightness < threshold + 30) {
          d[i + 3] = Math.round(((brightness - threshold) / 30) * d[i + 3]);
        }
      }
      ctx.putImageData(imgData, 0, 0);
      imgEl.dataset.bgCleaned = '1';
      imgEl.src = c.toDataURL('image/png');
    } catch (e) {
      imgEl.style.filter = 'invert(1) brightness(1.15)';
      imgEl.style.mixBlendMode = 'screen';
    }
  };
  loader.src = src;
}
    function createModernAudioPlayer(src, options = {}) {
      const wrap = el('div', '');
      wrap.style.cssText = 'width:100%;display:flex;flex-direction:column;gap:8px;padding:10px 12px;border-radius:16px;background:rgba(255,255,255,0.06);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.12);box-sizing:border-box;';

      const audio = document.createElement('audio');
      audio.id = 'mix-audio-player';
      audio.src = src;
      audio.preload = 'metadata';
      audio.style.display = 'none';
      audio.addEventListener('play', muteRadioForExternalMedia);
      if (options.onEnded) audio.addEventListener('ended', options.onEnded);

      const controlsRow = el('div', '');
      controlsRow.style.cssText = 'display:flex;align-items:center;gap:12px;width:100%;';

      const playBtn = el('button', '', '▶');
      playBtn.type = 'button';
      playBtn.setAttribute('aria-label', 'Воспроизвести или пауза');
      playBtn.style.cssText = 'flex-shrink:0;width:44px;height:44px;border-radius:50%;border:none;background:linear-gradient(135deg, #FFD166, #F59E0B);color:#140A1E;font-size:1.05rem;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(245,158,11,0.45);transition:transform 0.16s ease, box-shadow 0.16s ease;';

      const trackCol = el('div', '');
      trackCol.style.cssText = 'flex:1;display:flex;flex-direction:column;gap:6px;min-width:0;';

      const barBg = el('div', '');
      barBg.style.cssText = 'position:relative;width:100%;height:6px;border-radius:999px;background:rgba(255,255,255,0.16);cursor:pointer;overflow:visible;';

      const barFill = el('div', '');
      barFill.style.cssText = 'position:relative;width:0%;height:100%;border-radius:999px;background:linear-gradient(90deg, #00F5D4, #FFD166);box-shadow:0 0 10px rgba(0,245,212,0.55);transition:width 0.1s linear;';

      const thumb = el('span', '');
      thumb.style.cssText = 'position:absolute;right:-5px;top:50%;transform:translateY(-50%);width:12px;height:12px;border-radius:50%;background:#FFF;box-shadow:0 0 10px #FFD166;';
      barFill.appendChild(thumb);
      barBg.appendChild(barFill);

      const timeRow = el('div', '');
      timeRow.style.cssText = 'display:flex;justify-content:space-between;font-size:0.74rem;color:rgba(244,247,251,0.72);font-variant-numeric:tabular-nums;';
      const curSpan = el('span', '', '00:00');
      const durSpan = el('span', '', options.fallbackDur || '--:--');
      timeRow.append(curSpan, durSpan);

      trackCol.append(barBg, timeRow);
      controlsRow.append(playBtn, trackCol);
      wrap.append(audio, controlsRow);

      if (options.shareUrl) {
        try {
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', options.shareUrl.replace(window.location.origin + window.location.pathname, ''));
          }
        } catch (_) {}

        const shareBtn = el('button', 'nixie-share-btn', 'Скопировать ссылку на запись');
        shareBtn.type = 'button';
        shareBtn.style.cssText = 'width:100%;margin-top:2px;padding:7px 10px;border-radius:10px;border:1px solid rgba(255,209,102,0.35);background:rgba(255,209,102,0.08);color:#FFE8A3;font-size:0.76rem;font-weight:600;cursor:pointer;';
        shareBtn.addEventListener('click', () => {
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(options.shareUrl);
            }
          } catch (_) {}
          shareBtn.textContent = 'Ссылка скопирована ✓';
          setTimeout(() => {
            shareBtn.textContent = 'Скопировать ссылку на запись';
          }, 2000);
        });
        wrap.appendChild(shareBtn);
      }

      const syncBtn = () => {
        playBtn.textContent = audio.paused ? '▶' : '❚❚';
      };

      playBtn.addEventListener('click', () => {
        if (audio.paused) {
          audio.play().catch(() => {});
        } else {
          audio.pause();
        }
        syncBtn();
      });

      audio.addEventListener('play', syncBtn);
      audio.addEventListener('pause', syncBtn);
      audio.addEventListener('loadedmetadata', () => {
        if (isFinite(audio.duration) && audio.duration > 0) {
          durSpan.textContent = formatTime(audio.duration);
        }
      });
      audio.addEventListener('timeupdate', () => {
        curSpan.textContent = formatTime(audio.currentTime);
        if (isFinite(audio.duration) && audio.duration > 0) {
          const pct = Math.min(100, (audio.currentTime / audio.duration) * 100);
          barFill.style.width = `${pct.toFixed(1)}%`;
        }
      });

      barBg.addEventListener('click', (e) => {
        if (!isFinite(audio.duration) || audio.duration <= 0) return;
        const rect = barBg.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        audio.currentTime = ratio * audio.duration;
      });

   
         if (options.autoplay) {
        audio.play().then(syncBtn).catch(syncBtn);
      }

      return { wrap, audio };
    }

        function createAnimatedArtwork(imgFile, options = {}) {
      const wrap = el('div', '');
      wrap.style.cssText = 'position:relative;width:100%;height:250px;border-radius:16px;overflow:hidden;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at center, rgba(255,255,255,0.06), rgba(6,9,24,0.28));';

      const img = document.createElement('img');
      img.src = MEDIA_BASE_URL + imgFile;
      img.alt = '';
      img.style.cssText = 'max-width:94%;max-height:94%;width:auto;height:auto;object-fit:contain;filter:drop-shadow(0 10px 24px rgba(0,0,0,0.65));transition:transform 0.5s ease;will-change:transform;';
      wrap.appendChild(img);


      // Мягкая современная виньетка снизу и сверху
      const vignette = el('div', '');
      vignette.style.cssText = 'position:absolute;inset:0;background:linear-gradient(180deg, rgba(6,9,24,0.22) 0%, rgba(6,9,24,0) 45%, rgba(6,9,24,0.78) 100%);pointer-events:none;';
      wrap.appendChild(vignette);

      Array.from({ length: 12 }, () => {
        const s = el('span', '', options.sym || '♪');
        const left = 8 + Math.random() * 84;
        const delay = (Math.random() * 3).toFixed(2);
        s.style.cssText = `position:absolute;left:${left}%;bottom:10px;font-size:14px;color:rgba(255,232,133,0.82);text-shadow:0 2px 8px rgba(0,0,0,0.6);pointer-events:none;animation:boraFloatUp 3.2s linear ${delay}s infinite;opacity:0;`;
        wrap.appendChild(s);
        return s;
      });

      let angle = 0;
      const animTimer = setInterval(() => {
        if (!document.body.contains(wrap)) {
          clearInterval(animTimer);
          return;
        }
        angle += 0.06;
        const scale = 1.04 + Math.sin(angle) * 0.035;
        const rot = Math.sin(angle * 0.7) * 1.1;
        img.style.transform = `scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      }, 60);

      // Интерактивный Осёл как чистый силуэт без белого кружка
      if (options.withDonkey) {
        const donkeyBox = el('div', '');
        donkeyBox.title = 'Нажми на осла!';
        donkeyBox.style.cssText = 'position:absolute;right:10px;bottom:8px;width:96px;height:96px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform 0.55s cubic-bezier(.22,1.15,.36,1), opacity 0.35s ease;z-index:5;user-select:none;filter:drop-shadow(0 6px 14px rgba(0,0,0,0.85));';

            const dImg = document.createElement('img');
    dImg.src = MEDIA_BASE_URL + 'donkey.png?v=2';
    dImg.alt = 'Осёл';
    dImg.style.cssText = 'width:100%;height:100%;object-fit:contain;pointer-events:none;transition:transform 0.35s cubic-bezier(.22,1,.36,1);';
    applyTransparentInvertedBg(dImg);
    donkeyBox.appendChild(dImg);


        const bubble = el('span', '', '');
        bubble.style.cssText = 'position:absolute;top:-18px;left:50%;transform:translateX(-50%);background:rgba(255,209,102,0.95);color:#140A1E;font-size:0.72rem;font-weight:700;padding:3px 9px;border-radius:999px;white-space:nowrap;opacity:0;transition:opacity 0.25s ease;pointer-events:none;box-shadow:0 4px 12px rgba(0,0,0,0.4);';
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
            donkeyBox.style.transform = 'translateY(-68px) scale(1.18)';
            setTimeout(() => { donkeyBox.style.transform = 'translateY(0) scale(1)'; }, 320);
          } else if (mode === 1) {
            donkeyBox.style.transform = 'translateX(130px) rotate(18deg)';
            setTimeout(() => { donkeyBox.style.transform = 'translateX(-12px) rotate(-6deg)'; }, 450);
            setTimeout(() => { donkeyBox.style.transform = 'translateX(0) rotate(0deg)'; }, 750);
          } else if (mode === 2) {
            donkeyBox.style.transform = 'translateY(10px) rotate(165deg) scale(0.95)';
            setTimeout(() => { donkeyBox.style.transform = 'translateY(0) rotate(0deg) scale(1)'; }, 650);
          } else if (mode === 3) {
            donkeyBox.style.transform = 'rotate(-22deg) scale(1.12)';
            setTimeout(() => { donkeyBox.style.transform = 'rotate(22deg) scale(1.12)'; }, 180);
            setTimeout(() => { donkeyBox.style.transform = 'rotate(-14deg)'; }, 360);
            setTimeout(() => { donkeyBox.style.transform = 'rotate(0deg) scale(1)'; }, 520);
          } else {
            donkeyBox.style.transform = 'translateY(-48px) rotate(-360deg) scale(1.15)';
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
      st.textContent = '@keyframes boraFloatUp { 0% { transform: translateY(0) scale(0.8); opacity: 0; } 20% { opacity: 0.9; } 100% { transform: translateY(-185px) scale(1.15); opacity: 0; } }';
      document.head.appendChild(st);
    }

  
const isPereskaz = sec.key === 'pereskaz';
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
          card.style.cssText = glassCardStyle;

          const artStage = createAnimatedArtwork(item.image || `brem${idx + 1}.jpg`, { withDonkey: true, sym: '♫' });

          const title = el('h2', 'song-card-title', item.title);
          title.style.cssText = 'width:100%;text-align:left;margin:0;font-size:1.05rem;font-weight:700;color:#FFF;';

          const meta = el('div', 'staff-node-meta', item.genre || '');
          meta.style.cssText = 'width:100%;text-align:left;color:rgba(255,209,102,0.88);font-size:0.78rem;margin-top:-6px;';

          const rawFile = (item.audioUrl || '').trim();
          const audioSrc = rawFile.toLowerCase().endsWith('.mp3')
            ? AUDIO_BASE_URL + rawFile.replace(/^\/+/, '').toLowerCase()
            : item.fullAudioUrl;

          const player = createModernAudioPlayer(audioSrc, {
            autoplay: true,
            fallbackDur: item.duration,
                         shareUrl: `${window.location.origin}${window.location.pathname}?mix=pereskaz&sub=brem&item=${encodeURIComponent(item.id)}`,

            onEnded: () => {
              if (idx < bremTracks.length - 1) {
                state.mix.selectedItemId = bremTracks[idx + 1].id;
                renderMixView();
              }
            }
          });

          const desc = el('div', 'song-card-desc', item.fact || '');
          desc.style.cssText = 'width:100%;font-size:0.84rem;line-height:1.5;color:rgba(244,247,251,0.86);text-align:left;';

          card.append(artStage, title, meta, player.wrap, desc);

          const navRow = el('div', 'card-nav-row');
          navRow.style.cssText = 'display:flex;gap:10px;width:100%;margin-top:8px;';
          const prevBtn = el('button', '', '← Предыдущий');
          const nextBtn = el('button', '', 'Следующий →');
          prevBtn.style.cssText = glassNavBtnStyle + (idx <= 0 ? 'opacity:0.35;pointer-events:none;' : '');
          nextBtn.style.cssText = glassNavBtnStyle + (idx >= bremTracks.length - 1 ? 'opacity:0.35;pointer-events:none;' : '');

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
        card.style.cssText = glassCardStyle;

        const artStage = createAnimatedArtwork(item.image || 'o_henry.jpg', { withDonkey: false, sym: '✦' });

        const title = el('h2', 'song-card-title', item.title);
        title.style.cssText = 'width:100%;text-align:left;margin:0;font-size:1.05rem;font-weight:700;color:#FFF;';

        const meta = el('div', 'staff-node-meta', item.genre || '');
        meta.style.cssText = 'width:100%;text-align:left;color:#00F5D4;font-size:0.78rem;margin-top:-6px;';

                const player = createModernAudioPlayer(item.fullAudioUrl, {
          autoplay: true,
          fallbackDur: item.duration,
          shareUrl: `${window.location.origin}${window.location.pathname}?mix=pereskaz&item=${encodeURIComponent(item.id)}`,
          onEnded: () => {
            if (idx < tracks.length - 1) {
              state.mix.selectedItemId = tracks[idx + 1].id;
              renderMixView();
            }
          }
        });

        const desc = el('div', 'song-card-desc', item.fact || '');
        desc.style.cssText = 'width:100%;font-size:0.84rem;line-height:1.5;color:rgba(244,247,251,0.86);text-align:left;';

        card.append(artStage, title, meta, player.wrap, desc);

        const navRow = el('div', 'card-nav-row');
        navRow.style.cssText = 'display:flex;gap:10px;width:100%;margin-top:8px;';
        const prevBtn = el('button', '', '← Предыдущая');
        const nextBtn = el('button', '', 'Следующая →');
        prevBtn.style.cssText = glassNavBtnStyle + (idx <= 0 ? 'opacity:0.35;pointer-events:none;' : '');
        nextBtn.style.cssText = glassNavBtnStyle + (idx >= tracks.length - 1 ? 'opacity:0.35;pointer-events:none;' : '');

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
      bremBanner.style.cssText = 'width:100%;margin-bottom:10px;background:rgba(255,255,255,0.08);backdrop-filter:blur(12px);border:1px solid rgba(255,209,102,0.45);border-radius:16px;box-shadow:0 10px 28px rgba(0,0,0,0.35);';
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

        // ОСТАЛЬНЫЕ КРУГИ («ЮМОР» И ДР.) — 2-ШАГОВЫЙ ЭКРАН (СПИСОК -> ОТДЕЛЬНЫЙ ВЫПУСК)
    if (!tracks.length) {
      const header = el('div', 'playlist-header');
      const backBtn = el('button', 'playlist-back-btn', '← Круги');
      backBtn.addEventListener('click', () => {
        stopCardMedia();
        state.mix.sectionKey = null;
        state.currentTheme = 'cosmos';
        renderMixView();
      });
      header.append(backBtn, el('span', 'playlist-breadcrumb', `Микс • ${sec.title}`));

      const stub = el('div', 'stub-box');
      stub.append(
        el('h2', '', sec.title),
        el('p', '', `Раздел «${sec.title}» наполняется. Новые выпуски появятся здесь автоматически после загрузки в ${sec.file}.`)
      );
      stageContent.append(header, stub);
      return;
    }

    // ЭКРАН 2: ОТКРЫТ ВЫБРАННЫЙ ВЫПУСК (ТОЛЬКО ВИДЕО ИЛИ ЗВУК + ОПИСАНИЕ)
    if (state.mix.selectedItemId) {
      const idx = tracks.findIndex(t => t.id === state.mix.selectedItemId);
      const item = idx >= 0 ? tracks[idx] : tracks[0];

      const header = el('div', 'playlist-header');
      const backBtn = el('button', 'playlist-back-btn', `← ${sec.title}`);
      backBtn.addEventListener('click', () => {
        if (state.mix.slideTimer) {
          clearInterval(state.mix.slideTimer);
          state.mix.slideTimer = null;
        }
        stopCardMedia();
        state.mix.selectedItemId = null;
        renderMixView();
      });
      const crumb = el('span', 'playlist-breadcrumb', `Выпуск ${idx + 1} из ${tracks.length}`);
      header.append(backBtn, crumb);

      const playerBox = el('div', 'song-card');
      playerBox.style.cssText = glassCardStyle;

      const topMetaRow = el('div', '');
      topMetaRow.style.cssText = 'width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px;';

      const nowTitle = el('div', 'radio-track-title', item.title || `Выпуск ${idx + 1}`);
      nowTitle.style.cssText = 'font-size:1.05rem;font-weight:700;text-align:left;color:#FFF;';
      topMetaRow.appendChild(nowTitle);

      if (isHumor) {
        const funBtn = el('button', 'admin-btn', '😂 Смех!');
        funBtn.style.cssText = 'flex-shrink:0;border-color:rgba(255,209,102,0.5);color:#FFF3B0;background:rgba(255,255,255,0.08);font-weight:700;';
        funBtn.addEventListener('click', () => launchHumorConfetti(playerBox));
        topMetaRow.appendChild(funBtn);
      }

      const mediaStage = el('div', '');
      mediaStage.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;width:100%;';

      muteRadioForExternalMedia();
      stopCardMedia();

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
        video.style.cssText = 'width:100%;max-height:46vh;border-radius:14px;background:#000;box-shadow:0 10px 28px rgba(0,0,0,0.6);';
        video.addEventListener('play', muteRadioForExternalMedia);
        mediaStage.appendChild(video);
        video.play().catch(() => {});
           } else {
        if (sec.key === 'sad') {
          const sadCanvas = document.createElement('canvas');
          sadCanvas.width = 300;
          sadCanvas.height = 185;
          sadCanvas.style.cssText = 'width:100%;max-width:300px;height:185px;border-radius:16px;background:radial-gradient(circle at center, rgba(133,193,233,0.12), rgba(6,9,24,0.55));border:1px solid rgba(133,193,233,0.28);';
          mediaStage.appendChild(sadCanvas);
          mountSadScene(sadCanvas, item);
               } else if (sec.key === 'mix') {
          const mixCanvas = document.createElement('canvas');
          mixCanvas.width = 300;
          mixCanvas.height = 185;
          mixCanvas.style.cssText = 'width:100%;max-width:300px;height:185px;border-radius:16px;background:radial-gradient(circle at center, rgba(255,255,255,0.08), rgba(8,10,16,0.88));border:1px solid rgba(255,255,255,0.28);';
          mediaStage.appendChild(mixCanvas);
          mountMixKatorgaScene(mixCanvas);
               } else if (sec.key === 'kotel') {
          const kotelCanvas = document.createElement('canvas');
          kotelCanvas.width = 300;
          kotelCanvas.height = 185;
          kotelCanvas.style.cssText = 'width:100%;max-width:300px;height:185px;border-radius:16px;background:radial-gradient(circle at center, rgba(251,146,60,0.16), rgba(8,10,22,0.88));border:1px solid rgba(251,146,60,0.42);';
          mediaStage.appendChild(kotelCanvas);
          var pendingKotelCanvas = kotelCanvas;
        } else if (Array.isArray(item.images) && item.images.length) {


          let imgIdx = 0;
          const slideImg = document.createElement('img');
          const getImgUrl = (name) => name.startsWith('http') ? name : MEDIA_BASE_URL + name;
          slideImg.src = getImgUrl(item.images[0]);
          slideImg.alt = item.title || 'Кадр';
          slideImg.style.cssText = 'max-height:34vh;max-width:100%;border-radius:14px;object-fit:contain;box-shadow:0 8px 24px rgba(0,0,0,0.55);';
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
               const player = createModernAudioPlayer(item.fullAudioUrl, {
          autoplay: true,
          fallbackDur: item.duration,
          shareUrl: `${window.location.origin}${window.location.pathname}?mix=${encodeURIComponent(sec.key)}&item=${encodeURIComponent(item.id)}`,
          onEnded: () => {
            if (idx < tracks.length - 1) {
              state.mix.selectedItemId = tracks[idx + 1].id;
              renderMixView();
            }
          }
        });

        mediaStage.appendChild(player.wrap);
                 if (typeof pendingKotelCanvas !== 'undefined' && pendingKotelCanvas) {
          mountKotelMixScene(pendingKotelCanvas, player.audio);
        }

      }


      const cleanFact = (item.fact || '').replace(/\s*\[\d+(?:\.\d+)*(?:,\s*\d+(?:\.\d+)*)*\]/g, '');
const descBox = el('div', 'song-card-desc', cleanFact);

      descBox.style.cssText = 'width:100%;font-size:0.84rem;line-height:1.5;color:rgba(244,247,251,0.86);text-align:left;';

      playerBox.append(topMetaRow, mediaStage, descBox);

      const navRow = el('div', 'card-nav-row');
      navRow.style.cssText = 'display:flex;gap:10px;width:100%;margin-top:8px;';
      const prevBtn = el('button', '', '← Предыдущий');
      const nextBtn = el('button', '', 'Следующий →');
      prevBtn.style.cssText = glassNavBtnStyle + (idx <= 0 ? 'opacity:0.35;pointer-events:none;' : '');
      nextBtn.style.cssText = glassNavBtnStyle + (idx >= tracks.length - 1 ? 'opacity:0.35;pointer-events:none;' : '');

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
      stageContent.append(header, playerBox, navRow);
      return;
    }

    // ЭКРАН 1: ТОЛЬКО СПИСОК ВСЕХ ВЫПУСКОВ
    const header = el('div', 'playlist-header');
    const backBtn = el('button', 'playlist-back-btn', '← Круги');
    backBtn.addEventListener('click', () => {
      if (state.mix.slideTimer) {
        clearInterval(state.mix.slideTimer);
        state.mix.slideTimer = null;
      }
      stopCardMedia();
      state.mix.sectionKey = null;
      state.mix.selectedItemId = null;
      state.currentTheme = 'cosmos';
      renderMixView();
    });
    header.append(backBtn, el('span', 'playlist-breadcrumb', `Микс • ${sec.title}`));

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
      localStorage.removeItem('bora_broadcast_order');
      state.broadcastOrder = buildDefaultBroadcastOrder(state.allTracks, state.extraTracks);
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
    const outerCanvas = document.getElementById('outer-bg-canvas');
    const innerCanvas = document.getElementById('infinity-canvas');
    if (!outerCanvas || !innerCanvas) return;

    const oCtx = outerCanvas.getContext('2d');
    const iCtx = innerCanvas.getContext('2d');

    const palettes = {
      cosmos: {
        base: '#060918',
        orb1: 'rgba(99, 102, 241, 0.42)',
        orb2: 'rgba(245, 158, 11, 0.26)',
        orb3: 'rgba(14, 165, 233, 0.30)',
        accent: 'rgba(255, 224, 163, 0.55)'
      },
      sky: {
        base: '#050C1F',
        orb1: 'rgba(56, 189, 248, 0.40)',
        orb2: 'rgba(129, 140, 248, 0.34)',
        orb3: 'rgba(251, 191, 36, 0.22)',
        accent: 'rgba(186, 230, 253, 0.55)'
      },
      horizon: {
        base: '#0D091F',
        orb1: 'rgba(245, 158, 11, 0.40)',
        orb2: 'rgba(236, 72, 153, 0.28)',
        orb3: 'rgba(99, 102, 241, 0.32)',
        accent: 'rgba(253, 230, 138, 0.60)'
      },
      earth: {
        base: '#051218',
        orb1: 'rgba(16, 185, 129, 0.38)',
        orb2: 'rgba(6, 182, 212, 0.30)',
        orb3: 'rgba(245, 158, 11, 0.20)',
        accent: 'rgba(167, 243, 208, 0.55)'
      },
      humor: {
        base: '#16071F',
        orb1: 'rgba(244, 63, 94, 0.48)',
        orb2: 'rgba(250, 204, 21, 0.36)',
        orb3: 'rgba(45, 212, 191, 0.36)',
        accent: 'rgba(254, 240, 138, 0.68)'
      },
      books: {
        base: '#100818',
        orb1: 'rgba(217, 119, 6, 0.42)',
        orb2: 'rgba(147, 51, 234, 0.34)',
        orb3: 'rgba(16, 185, 129, 0.24)',
        accent: 'rgba(253, 230, 138, 0.62)'
      },
      brem: {
        base: '#170812',
        orb1: 'rgba(249, 115, 22, 0.48)',
        orb2: 'rgba(225, 29, 72, 0.38)',
        orb3: 'rgba(250, 204, 21, 0.32)',
        accent: 'rgba(254, 243, 199, 0.68)'
      },
      pereskaz: {
        base: '#0B061A',
        orb1: 'rgba(168, 85, 247, 0.46)',
        orb2: 'rgba(20, 184, 166, 0.40)',
        orb3: 'rgba(236, 72, 153, 0.32)',
        accent: 'rgba(153, 246, 228, 0.65)'
       },
      kotel: {
        base: '#0E0718',
        orb1: 'rgba(251, 146, 60, 0.46)',
        orb2: 'rgba(0, 245, 212, 0.34)',
        orb3: 'rgba(192, 132, 252, 0.36)',
        accent: 'rgba(255, 209, 102, 0.68)'
      }
    };

    const bokeh = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + Math.random() * 2.6,
      vx: (Math.random() - 0.5) * 0.008,
      vy: -(0.004 + Math.random() * 0.01),
      phase: Math.random() * Math.PI * 2
    }));

    function resize() {
      outerCanvas.width = window.innerWidth;
      outerCanvas.height = window.innerHeight;
      const rect = innerCanvas.parentElement.getBoundingClientRect();
      innerCanvas.width = Math.max(300, Math.floor(rect.width));
      innerCanvas.height = Math.max(400, Math.floor(rect.height));
    }

    resize();
    window.addEventListener('resize', resize);

    function drawAuroraMesh(ctx, w, h, tick, isOuter) {
      const pal = palettes[state.currentTheme] || palettes.cosmos;
      const pulse = state.isMuted ? 1 : (1 + Math.sin(tick * 2.2) * 0.06);

      // Глубокая матовая подложка
      ctx.fillStyle = pal.base;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      // 3 плавно дрейфующие световые сферы (Mesh Gradient)
      const orbs = [
        {
          x: w * (0.28 + Math.sin(tick * 0.27) * 0.18),
          y: h * (0.26 + Math.cos(tick * 0.21) * 0.16),
          r: Math.max(w, h) * 0.62 * pulse,
          color: pal.orb1
        },
        {
          x: w * (0.74 + Math.cos(tick * 0.23) * 0.18),
          y: h * (0.68 + Math.sin(tick * 0.19) * 0.16),
          r: Math.max(w, h) * 0.65 * pulse,
          color: pal.orb2
        },
        {
          x: w * (0.50 + Math.sin(tick * 0.17 + 1.5) * 0.22),
          y: h * (0.48 + Math.cos(tick * 0.25 + 0.8) * 0.20),
          r: Math.max(w, h) * 0.54,
          color: pal.orb3
        }
      ];

      orbs.forEach(o => {
        const g = ctx.createRadialGradient(o.x, o.y, 4, o.x, o.y, o.r);
        g.addColorStop(0, o.color);
        g.addColorStop(0.55, o.color.replace(/[\d.]+\)$/, '0.12)'));
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      });

      // Тонкий световой ореол в верхней трети экрана
      const topSheen = ctx.createRadialGradient(w * 0.5, h * 0.12, 10, w * 0.5, h * 0.12, w * 0.65);
      topSheen.addColorStop(0, pal.accent.replace(/[\d.]+\)$/, '0.18)'));
      topSheen.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = topSheen;
      ctx.fillRect(0, 0, w, h);

      ctx.restore();

      // Лёгкое мягкое боке (световые пылинки с глубиной резкости)
      const count = isOuter ? 42 : 26;
      for (let i = 0; i < count; i++) {
        const b = bokeh[i];
        const bx = ((b.x + tick * b.vx) % 1 + 1) % 1 * w;
        const by = ((b.y + tick * b.vy) % 1 + 1) % 1 * h;
        const alpha = 0.14 + 0.36 * (0.5 + 0.5 * Math.sin(tick * 1.4 + b.phase));
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Мягкая виньетка по краям для эффекта глубины
      const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.25, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
      vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vig.addColorStop(1, 'rgba(2, 4, 12, 0.58)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
    }

    function renderFrame(now) {
      const tick = now * 0.001;
      drawAuroraMesh(iCtx, innerCanvas.width, innerCanvas.height, tick, false);
      drawAuroraMesh(oCtx, outerCanvas.width, outerCanvas.height, tick, true);
      requestAnimationFrame(renderFrame);
    }

    requestAnimationFrame(renderFrame);
  }

  /* ========================================================================
     ИНИЦИАЛИЗАЦИЯ
     ======================================================================== */
   /* ========================================================================
     ОБНОВЛЕНИЕ НАВИГАЦИИ: МИНИ-ПЛАНЕТЫ СВЕРХУ, КНОПКА «ЧАТ» И ЛАПЫ СНИЗУ
     ======================================================================== */
   function upgradeNavIconsAndChat() {
    if (!document.getElementById('bora-top-planets-style')) {
      const st = document.createElement('style');
      st.id = 'bora-top-planets-style';
      st.textContent = `
        @keyframes boraSunFlare {
          0%, 100% { filter: drop-shadow(0 0 8px rgba(255, 179, 0, 0.85)) brightness(1); transform: scale(1); }
          45% { filter: drop-shadow(0 0 15px rgba(255, 224, 102, 1)) brightness(1.18); transform: scale(1.06); }
          70% { filter: drop-shadow(0 0 10px rgba(255, 111, 0, 0.9)) brightness(1.05); transform: scale(1.02); }
        }
        @keyframes boraMoonShimmer {
          0%, 100% { filter: drop-shadow(0 0 7px rgba(186, 230, 253, 0.7)) brightness(0.95); }
          50% { filter: drop-shadow(0 0 14px rgba(255, 255, 255, 0.98)) brightness(1.16); }
        }
        @keyframes boraSaturnPulse {
          0%, 100% { filter: drop-shadow(0 0 8px rgba(192, 132, 252, 0.78)) brightness(0.96); transform: rotate(-4deg); }
          50% { filter: drop-shadow(0 0 15px rgba(244, 114, 182, 0.98)) brightness(1.15); transform: rotate(4deg); }
        }
        @keyframes boraMercuryPing {
          0%, 100% { filter: drop-shadow(0 0 7px rgba(0, 245, 255, 0.75)) brightness(0.96); }
          50% { filter: drop-shadow(0 0 15px rgba(125, 211, 252, 1)) brightness(1.2); }
        }
        @keyframes boraSignalSpark {
          0%, 100% { opacity: 0.25; transform: scale(0.75); }
          50% { opacity: 1; transform: scale(1.35); }
        }
        .top-bar .logo-btn span:last-child {
          color: #F0F9FF !important;
          font-weight: 800 !important;
          letter-spacing: 0.08em !important;
          -webkit-text-stroke: 0.6px #03152E;
          text-shadow:
            0 1px 2px #020817,
            0 0 5px #FFFFFF,
            0 0 11px #38BDF8,
            0 0 18px #0284C7 !important;
        }
      `;
      document.head.appendChild(st);
    }

    const makePlanetSvg = (type) => {
      const svgNS = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 40 40');
      svg.setAttribute('style', 'width:32px;height:32px;overflow:visible;display:block;');

      const n = (tag, attrs) => {
        const node = document.createElementNS(svgNS, tag);
        Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
        return node;
      };

      if (type === 'sun') {
        svg.style.animation = 'boraSunFlare 3.2s ease-in-out infinite';
        svg.append(
          n('circle', { cx: '20', cy: '20', r: '15', fill: 'rgba(255, 183, 3, 0.22)' }),
          n('circle', { cx: '20', cy: '20', r: '10.5', fill: '#FFB703', stroke: '#FFF3B0', 'stroke-width': '1.6' }),
          n('circle', { cx: '17', cy: '17', r: '3.5', fill: '#FFFFFF', opacity: '0.75' }),
          n('path', { d: 'M20 3 V6 M20 34 V37 M3 20 H6 M34 20 H37 M8 8 L10.5 10.5 M29.5 29.5 L32 32 M32 8 L29.5 10.5 M10.5 29.5 L8 32', stroke: '#FFE599', 'stroke-width': '1.7', 'stroke-linecap': 'round' })
        );
      } else if (type === 'moon') {
        svg.style.animation = 'boraMoonShimmer 3.6s ease-in-out 0.4s infinite';
        svg.append(
          n('circle', { cx: '20', cy: '20', r: '11', fill: '#CBD5E1', stroke: '#F8FAFC', 'stroke-width': '1.5' }),
          n('circle', { cx: '16', cy: '16', r: '2.4', fill: 'rgba(71, 85, 105, 0.45)' }),
          n('circle', { cx: '23', cy: '22', r: '3.1', fill: 'rgba(71, 85, 105, 0.4)' }),
          n('circle', { cx: '17', cy: '24', r: '1.6', fill: 'rgba(71, 85, 105, 0.45)' }),
          n('circle', { cx: '30', cy: '10', r: '1.6', fill: '#FFFFFF', style: 'transform-origin:30px 10px;animation:boraSignalSpark 2.4s ease-in-out infinite;' })
        );
      } else if (type === 'saturn') {
        svg.style.animation = 'boraSaturnPulse 3.8s ease-in-out 0.8s infinite';
        svg.append(
          n('ellipse', { cx: '20', cy: '20', rx: '17', ry: '5.5', transform: 'rotate(-22 20 20)', fill: 'none', stroke: '#F472B6', 'stroke-width': '1.8' }),
          n('circle', { cx: '20', cy: '20', r: '9.5', fill: '#A855F7', stroke: '#F3E8FF', 'stroke-width': '1.4' }),
          n('path', { d: 'M5 25 Q20 19 35 15', fill: 'none', stroke: '#FBCFE8', 'stroke-width': '1.5', 'stroke-linecap': 'round' }),
          n('circle', { cx: '9', cy: '12', r: '1.5', fill: '#FFFFFF', style: 'transform-origin:9px 12px;animation:boraSignalSpark 2.1s ease-in-out 0.6s infinite;' })
        );
      } else {
        svg.style.animation = 'boraMercuryPing 3.0s ease-in-out 0.2s infinite';
        svg.append(
          n('circle', { cx: '20', cy: '20', r: '10', fill: '#0284C7', stroke: '#7DD3FC', 'stroke-width': '1.6' }),
          n('path', { d: 'M13 17 Q20 14 27 18 M14 23 Q20 26 26 22', fill: 'none', stroke: '#BAE6FD', 'stroke-width': '1.3', 'stroke-linecap': 'round' }),
          n('ellipse', { cx: '20', cy: '20', rx: '16', ry: '7', transform: 'rotate(28 20 20)', fill: 'none', stroke: 'rgba(0, 245, 255, 0.55)', 'stroke-width': '1.2', 'stroke-dasharray': '4 3' }),
          n('circle', { cx: '32', cy: '13', r: '2.1', fill: '#00F5FF', style: 'transform-origin:32px 13px;animation:boraSignalSpark 1.7s ease-in-out infinite;' })
        );
      }
      return svg;
    };

    if (navRadioBtn) {
      const oldSvg = navRadioBtn.querySelector('svg');
      if (oldSvg) oldSvg.remove();
      navRadioBtn.prepend(makePlanetSvg('sun'));
    }

    if (navPlaylistBtn) {
      const oldSvg = navPlaylistBtn.querySelector('svg');
      if (oldSvg) oldSvg.remove();
      navPlaylistBtn.prepend(makePlanetSvg('moon'));

      const topBar = navPlaylistBtn.parentElement;
      const brandCenter = topBar ? topBar.querySelector('.brand-center') : null;

      if (topBar && !document.getElementById('nav-links')) {
        const leftGroup = el('div', 'top-right-group');
        leftGroup.append(navRadioBtn, navPlaylistBtn);

        const rightGroup = el('div', 'top-right-group');

        const chatBtn = el('button', 'logo-btn');
        chatBtn.id = 'nav-chat';
        chatBtn.setAttribute('aria-label', 'Чат');
        chatBtn.append(makePlanetSvg('saturn'), el('span', '', 'Чат'));
        chatBtn.addEventListener('click', () => {
          stopCardMedia();
          switchView('chat');
        });

        const linksBtn = el('button', 'logo-btn');
        linksBtn.id = 'nav-links';
        linksBtn.setAttribute('aria-label', 'Связь');
        linksBtn.append(makePlanetSvg('mercury'), el('span', '', 'Связь'));
        linksBtn.addEventListener('click', () => {
          stopCardMedia();
          switchView('links');
        });

        rightGroup.append(chatBtn, linksBtn);

        if (brandCenter) {
          topBar.insertBefore(leftGroup, brandCenter);
          topBar.appendChild(rightGroup);
        } else {
          topBar.append(leftGroup, rightGroup);
        }
      }
    }

          const bottomDock = document.querySelector('.bottom-dock');

    if (bottomDock) {
      bottomDock.textContent = '';

       if (!document.getElementById('bora-dock-live-style')) {
        const st = document.createElement('style');
        st.id = 'bora-dock-live-style';
        st.textContent = `
          @keyframes boraDockFloat {
            0%, 100% { transform: translateY(0px) scale(1); }
            50% { transform: translateY(-4px) scale(1.06); }
          }
          @keyframes boraScaleRock {
            0%, 100% { transform: rotate(-6deg); }
            50% { transform: rotate(6deg); }
          }
          @keyframes boraPulseGlow {
            0%, 100% { opacity: 0.35; transform: scale(0.92); }
            50% { opacity: 1; transform: scale(1.12); }
          }
          @keyframes boraGrassSway {
            0%, 100% { transform: skewX(-5deg); }
            50% { transform: skewX(6deg); }
          }
          .dock-btn .paw-icon {
            width: 36px !important;
            height: 36px !important;
            overflow: visible;
            animation: boraDockFloat 3.1s ease-in-out var(--dock-delay, 0s) infinite;
            transition: transform 0.2s ease, filter 0.2s ease;
          }
          .dock-btn.active .paw-icon {
            transform: scale(1.12);
          }
        `;
        document.head.appendChild(st);
      }

      const tabs = [
        {
          tab: 'know',
          label: 'Знай',
          glow: 'rgba(0, 245, 255, 0.85)',
          delay: '0s',
          svg: `<svg viewBox="0 0 36 36" class="paw-icon">
            <line x1="18" y1="6" x2="18" y2="30" stroke="#00F5FF" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="10" y1="30" x2="26" y2="30" stroke="#00F5FF" stroke-width="2.6" stroke-linecap="round"/>
            <g style="transform-origin:18px 12px;animation:boraScaleRock 2.8s ease-in-out infinite;">
              <line x1="6" y1="12" x2="30" y2="12" stroke="#E0F2FE" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M6 12 L3 21 Q6 24 9 21 Z" fill="rgba(0,245,255,0.34)" stroke="#00F5FF" stroke-width="1.8"/>
              <path d="M30 12 L27 21 Q30 24 33 21 Z" fill="rgba(0,245,255,0.34)" stroke="#00F5FF" stroke-width="1.8"/>
            </g>
          </svg>`
        },
        {
          tab: 'games',
          label: 'Игры',
          glow: 'rgba(56, 189, 248, 0.85)',
          delay: '0.25s',
          svg: `<svg viewBox="0 0 36 36" class="paw-icon">
            <path d="M7 27 L10 13 L18 7 L26 13 L29 27 L21 30 L15 30 Z" fill="rgba(56,189,248,0.28)" stroke="#7DD3FC" stroke-width="2.2" stroke-linejoin="round"/>
            <polygon points="18,12 23,19 18,25 13,19" fill="rgba(224,242,254,0.35)" stroke="#FFFFFF" stroke-width="1.6" style="transform-origin:18px 19px;animation:boraPulseGlow 2.2s ease-in-out infinite;"/>
          </svg>`
        },
        {
          tab: 'sound',
          label: 'Звук',
          glow: 'rgba(255, 46, 99, 0.9)',
          delay: '0.5s',
          svg: `<svg viewBox="0 0 36 36" class="paw-icon">
            <path d="M11 10 H25 V20 A7 7 0 0 1 11 20 Z" fill="rgba(255,46,99,0.36)" stroke="#FF2E63" stroke-width="2.3" stroke-linejoin="round"/>
            <line x1="18" y1="10" x2="18" y2="23" stroke="#FFD1DC" stroke-width="2" stroke-linecap="round"/>
            <path d="M6 14 Q4 18 6 22 M30 14 Q32 18 30 22" fill="none" stroke="#FF7597" stroke-width="1.8" stroke-linecap="round" style="transform-origin:18px 18px;animation:boraPulseGlow 1.8s ease-in-out infinite;"/>
          </svg>`
        },
        {
          tab: 'media',
          label: 'Медиа',
          glow: 'rgba(192, 132, 252, 0.88)',
          delay: '0.75s',
          svg: `<svg viewBox="0 0 36 36" class="paw-icon">
            <ellipse cx="18" cy="24" rx="13" ry="5.5" fill="rgba(192,132,252,0.28)" stroke="#C084FC" stroke-width="2.1"/>
            <ellipse cx="18" cy="24" rx="7" ry="2.8" fill="none" stroke="#F3E8FF" stroke-width="1.5" style="transform-origin:18px 24px;animation:boraPulseGlow 2.4s ease-in-out infinite;"/>
            <path d="M18 6 C18 6 22 11.5 22 14 A4 4 0 1 1 14 14 C14 11.5 18 6 18 6 Z" fill="#E9D5FF" stroke="#C084FC" stroke-width="1.4"/>
          </svg>`
        },
        {
          tab: 'mix',
          label: 'Микс',
          glow: 'rgba(57, 255, 20, 0.9)',
          delay: '1s',
          svg: `<svg viewBox="0 0 36 36" class="paw-icon">
            <g style="transform-origin:18px 29px;animation:boraGrassSway 2.6s ease-in-out infinite;">
              <path d="M10 29 Q9 17 6 11" fill="none" stroke="#39FF14" stroke-width="2.4" stroke-linecap="round"/>
              <path d="M18 29 Q18 14 19 7" fill="none" stroke="#BBF7D0" stroke-width="2.6" stroke-linecap="round"/>
              <path d="M26 29 Q27 18 30 12" fill="none" stroke="#39FF14" stroke-width="2.4" stroke-linecap="round"/>
            </g>
            <line x1="6" y1="29" x2="30" y2="29" stroke="#39FF14" stroke-width="2.2" stroke-linecap="round"/>
          </svg>`
        }
      ];

      dockBtns.length = 0;
      tabs.forEach(item => {
        const btn = el('button', 'dock-btn');
        btn.dataset.tab = item.tab;
        btn.setAttribute('aria-label', item.label);
        const holder = document.createElement('div');
        holder.innerHTML = item.svg;
        const svgEl = holder.firstElementChild;
        svgEl.style.setProperty('--dock-delay', item.delay);
        svgEl.style.filter = `drop-shadow(0 0 8px ${item.glow}) drop-shadow(0 0 2px #FFFFFF)`;
        const lbl = el('span', '', item.label);
        lbl.style.cssText = 'font-weight:700;letter-spacing:0.03em;';
        btn.append(svgEl, lbl);
        btn.addEventListener('click', () => {
          stopCardMedia();
          switchView(item.tab);
        });
        bottomDock.appendChild(btn);
        dockBtns.push(btn);
      });
    }
     }

  function unlockRadioOnFirstGesture() {
    const tryStart = () => {
      if (!state.isMuted && radioAudio && radioAudio.paused) {
        const live = getLiveBroadcastState();
        if (live) playRadioAtCurrentTime(live);
      }
      if (!radioAudio.paused) {
        ['pointerdown', 'touchstart', 'click'].forEach(ev =>
          document.removeEventListener(ev, tryStart, true)
        );
      }
    };
    ['pointerdown', 'touchstart', 'click'].forEach(ev =>
      document.addEventListener(ev, tryStart, true)
    );
  }
    

  async function init() {
    initInfinityCanvases();

      if (navRadioBtn) {
    navRadioBtn.addEventListener('click', () => {
      stopCardMedia();
      if (state.activeView === 'radio') {
        toggleRadioMute();
      } else {
        switchView('radio');
      }
    });
  }



      if (navPlaylistBtn) {
    navPlaylistBtn.addEventListener('click', () => {
      stopCardMedia();
      state.selectedExtraKey = null;
      state.playlistStep = 'eras';
      switchView('playlist');
    });
  }
  const chatOpenBtn = document.getElementById('chat-open-btn');
  if (chatOpenBtn) {
    chatOpenBtn.addEventListener('click', () => {
      stopCardMedia();
      switchView('chat');
    });
  }

  const contactsOpenBtn = document.getElementById('contacts-open-btn');
  if (contactsOpenBtn) {
    contactsOpenBtn.addEventListener('click', () => {
      stopCardMedia();
      switchView('links');
    });
  }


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
          isChatAuthorMode = true;
          if (state.activeView === 'chat') renderChatView();
          openAdminFaroModal();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (state.activeView !== 'media') return;
      if (e.key === 'ArrowLeft') stepMedia(-1);
      if (e.key === 'ArrowRight') stepMedia(1);
    });

   // upgradeNavIconsAndChat();

    // 1. Мгновенно поднимаем кэш, если он есть — сфера и звук стартуют за 0.05 сек!
    try {
      const cached = localStorage.getItem(CATALOG_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.categories && parsed.extraTracks) {
          applyLoadedData(parsed.categories, parsed.extraTracks);
        }
      }
    } catch (_) {}

    const openInitialRoute = () => {
      const params = new URLSearchParams(window.location.search);
             
             const seriesParam = (params.get('series') || '').trim().toLowerCase();
      if (seriesParam) {
        const sObj = SERIES_CATALOG.find(s => s.key === seriesParam);
        if (sObj) {
          state.media.mode = 'video';
          state.media.videoCategory = 'series';
          state.media.seriesKey = sObj.key;
          state.media.seriesEp = Math.min(sObj.count, Math.max(1, Number(params.get('ep') || 1)));
          state.activeView = 'media';
          setActiveNavHighlight();
          renderVideoSection();
          return;
        }
      }

       const shortsParam = Number(params.get('shorts') || 0);
      if (shortsParam >= 1 && shortsParam <= SHORTS_TOTAL_COUNT) {
        state.media.mode = 'video';
        state.media.videoCategory = 'shorts';
        state.media.shortsIndex = shortsParam;
        state.activeView = 'media';
        setActiveNavHighlight();
        renderVideoSection();
        return;
      }
         
           const multParam = (params.get('mult') || '').trim().toLowerCase();
      if (multParam) {
        const mObj = MULT_CATALOG.find(m => m.key === multParam);
        if (mObj) {
          state.media.mode = 'video';
          state.media.videoCategory = 'cartoons';
          state.media.multKey = mObj.key;
          state.media.multEp = Math.min(mObj.count, Math.max(1, Number(params.get('ep') || 1)));
          state.activeView = 'media';
          setActiveNavHighlight();
          renderVideoSection();
          return;
        }
      }


      

             const mixParam = (params.get('mix') || '').trim().toLowerCase();
      if (mixParam) {
        const mixSec = MIX_SECTIONS.find(s => s.key === mixParam);
        if (mixSec) {
          const subParam = (params.get('sub') || '').trim().toLowerCase();
          const itemParam = (params.get('item') || '').trim();
          switchView('mix');
          openMixSection(mixSec).then(async () => {
            if (subParam === 'brem') {
              state.mix.subFolder = 'brem';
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
                  }
                } catch (_) {}
              }
            }
            if (itemParam) {
              const numId = Number(itemParam);
              state.mix.selectedItemId = Number.isNaN(numId) ? itemParam : numId;
            }
            renderMixView();
          });
          return;
        }
      }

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
          return;
        }
      }
      switchView('radio');
      syncRadioStream(true);
    };

    if (state.allTracks.length) {
      openInitialRoute();
      loadCatalog().then(() => updateRadioUI());
    } else {
      await loadCatalog();
      openInitialRoute();
    }

    unlockRadioOnFirstGesture();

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

     /* ==== МИРОВЫЕ ЧАСЫ ПО МОСКВЕ (4 КРУГА, ОСНОВА — ЗЕМЛЯ) ==== */
  (function initMoscowEarthClock() {
    if (document.getElementById('bora-msk-clock')) return;

    const wrap = document.createElement('div');
    wrap.id = 'bora-msk-clock';
    wrap.className = 'bora-msk-clock';

    const svgNS = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 140 140');

    const elSvg = (tag, attrs, text) => {
      const n = document.createElementNS(svgNS, tag);
      Object.entries(attrs || {}).forEach(([k, v]) => n.setAttribute(k, v));
      if (text !== undefined) n.textContent = text;
      return n;
    };

    const defs = elSvg('defs');
    const grad = elSvg('radialGradient', { id: 'boraEarthGrad', cx: '42%', cy: '38%', r: '62%' });
    grad.append(
      elSvg('stop', { offset: '0%', 'stop-color': '#38BDF8', 'stop-opacity': '0.5' }),
      elSvg('stop', { offset: '55%', 'stop-color': '#0EA5E9', 'stop-opacity': '0.26' }),
      elSvg('stop', { offset: '100%', 'stop-color': '#061024', 'stop-opacity': '0.95' })
    );
    defs.appendChild(grad);
    svg.appendChild(defs);

    // Основа — планета Земля
    svg.append(
      elSvg('circle', { cx: '70', cy: '70', r: '65', fill: 'url(#boraEarthGrad)', stroke: 'rgba(56,189,248,0.45)', 'stroke-width': '1.2' }),
      elSvg('ellipse', { cx: '70', cy: '70', rx: '34', ry: '64', fill: 'none', stroke: 'rgba(56,189,248,0.18)', 'stroke-width': '0.9' }),
      elSvg('ellipse', { cx: '70', cy: '70', rx: '64', ry: '28', fill: 'none', stroke: 'rgba(56,189,248,0.18)', 'stroke-width': '0.9' }),
      elSvg('path', { d: 'M42 48 Q54 40 64 49 T58 66 Q46 68 42 56 Z', fill: 'rgba(56,189,248,0.16)', stroke: 'rgba(56,189,248,0.32)', 'stroke-width': '0.9' }),
      elSvg('path', { d: 'M78 44 Q94 42 98 56 T84 74 Q74 66 78 44 Z', fill: 'rgba(56,189,248,0.14)', stroke: 'rgba(56,189,248,0.28)', 'stroke-width': '0.9' })
    );

    // 4 круга-орбиты (Год — белый, Часы — красный, Минуты — ярко-жёлтый, Секунды — зелёный неон)
    const rings = [
      { r: 22, color: 'rgba(255, 255, 255, 0.42)' },
      { r: 35, color: 'rgba(255, 59, 59, 0.5)' },
      { r: 49, color: 'rgba(255, 230, 0, 0.55)' },
      { r: 63, color: 'rgba(57, 255, 20, 0.35)' }
    ];
    rings.forEach(ring => {
      svg.appendChild(elSvg('circle', {
        cx: '70', cy: '70', r: String(ring.r),
        fill: 'none', stroke: ring.color, 'stroke-width': '1.1', 'stroke-dasharray': '3 2'
      }));
    });

    // Зелёный неоновый шлейф секунд по внешнему 4-му кругу
    const secTrail = elSvg('path', {
      d: '',
      fill: 'none',
      stroke: '#39FF14',
      'stroke-width': '3.4',
      'stroke-linecap': 'round',
      style: 'filter: drop-shadow(0 0 6px #39FF14);'
    });
    const secDot = elSvg('circle', {
      cx: '70', cy: '7', r: '3.6', fill: '#39FF14',
      style: 'filter: drop-shadow(0 0 8px #39FF14);'
    });

         // Газоразрядные лампы с тёмной колбой и чёрной окантовкой для всех 4 значений
    const makeNixiePill = (x, y, w, h, borderCol) => elSvg('rect', {
      x: String(x - w / 2), y: String(y - h / 2),
      width: String(w), height: String(h), rx: '5',
      fill: 'rgba(3, 7, 18, 0.88)',
      stroke: borderCol,
      'stroke-width': '1.1'
    });

    const nixieFont = "'Courier New', Consolas, monospace";
    const darkOutline = 'paint-order: stroke; stroke: #030610; stroke-width: 2.6px; stroke-linejoin: round;';

    // 1. Сверху — Секунды (зелёный газовый неон, крупно)
    const secPill = makeNixiePill(70, 20, 34, 22, 'rgba(57, 255, 20, 0.7)');
    const secTxt = elSvg('text', {
      x: '70', y: '26', 'text-anchor': 'middle', fill: '#39FF14',
      'font-family': nixieFont, 'font-size': '19', 'font-weight': '900',
      style: `${darkOutline} filter: drop-shadow(0 0 5px #39FF14);`
    }, '00');

    // 2. Справа — Минуты (ярко-жёлтый неон)
    const minPill = makeNixiePill(113, 70, 34, 18, 'rgba(255, 230, 0, 0.65)');
    const minTxt = elSvg('text', {
      x: '113', y: '74.5', 'text-anchor': 'middle', fill: '#FFE600',
      'font-family': nixieFont, 'font-size': '13', 'font-weight': '900',
      style: `${darkOutline} filter: drop-shadow(0 0 4px #FFE600);`
    }, '00м');

    // 3. Снизу — Часы 24 (голубой неон)
    const hourPill = makeNixiePill(70, 113, 36, 19, 'rgba(0, 245, 255, 0.75)');
    const hourTxt = elSvg('text', {
      x: '70', y: '118', 'text-anchor': 'middle', fill: '#00F5FF',
      'font-family': nixieFont, 'font-size': '14', 'font-weight': '900',
      style: `${darkOutline} filter: drop-shadow(0 0 5px #00F5FF);`
    }, '00ч');

    // 4. Слева — Год (белый неон, мелко)
    const yearPill = makeNixiePill(28, 70, 30, 15, 'rgba(255, 255, 255, 0.55)');
    const yearTxt = elSvg('text', {
      x: '28', y: '73.5', 'text-anchor': 'middle', fill: '#FFFFFF',
      'font-family': nixieFont, 'font-size': '9.5', 'font-weight': '800',
      style: `${darkOutline} filter: drop-shadow(0 0 3px rgba(255,255,255,0.8));`
    }, '2026');

    const mskLabel = elSvg('text', {
      x: '70', y: '73', 'text-anchor': 'middle', fill: 'rgba(244,247,251,0.82)',
      'font-size': '7.2', 'font-weight': '800', 'letter-spacing': '0.1em',
      style: darkOutline
    }, 'MSK');

    svg.append(
      secTrail, secDot,
      secPill, minPill, hourPill, yearPill,
      yearTxt, hourTxt, minTxt, secTxt, mskLabel
    );
    wrap.appendChild(svg);

    const mountHost = document.querySelector('.bottom-dock') || document.body;
    mountHost.appendChild(wrap);

    const fmt = new Intl.DateTimeFormat('ru-RU', {
      timeZone: 'Europe/Moscow',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });


    function tickMoscowClock() {
      const parts = fmt.formatToParts(new Date());
      const map = {};
      parts.forEach(p => { map[p.type] = p.value; });

      const y = map.year || '2026';
      const h = (map.hour || '00').padStart(2, '0');
      const m = (map.minute || '00').padStart(2, '0');
      const s = (map.second || '00').padStart(2, '0');

      yearTxt.textContent = y;
      hourTxt.textContent = `${h}ч`;
      minTxt.textContent = `${m}м`;
      secTxt.textContent = s;

      const secNum = Number(s) || 0;
      const r = 63;
      const endAng = (secNum / 60) * Math.PI * 2 - Math.PI / 2;
      const trailSpan = Math.PI * 0.45; // длина светящегося шлейфа
      const startAng = endAng - trailSpan;

      const x1 = 70 + Math.cos(startAng) * r;
      const y1 = 70 + Math.sin(startAng) * r;
      const x2 = 70 + Math.cos(endAng) * r;
      const y2 = 70 + Math.sin(endAng) * r;

      secTrail.setAttribute('d', `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`);
      secDot.setAttribute('cx', x2.toFixed(1));
      secDot.setAttribute('cy', y2.toFixed(1));
     }
  
    tickMoscowClock();
    setInterval(tickMoscowClock, 1000);
  })();
})();
