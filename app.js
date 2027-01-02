/* ==========================================================================
   BORA FM — Главная логика (app.js)
   Собственный бесплатный 24/7 онлайн-эфир на JS + бесшовный 3D-космос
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
      key: 'ancient_languages',
      title: 'Древние языки',
      subtitle: 'Голоса древних цивилизаций • 2 трека',
      file: 'tracks-ancient-languages.json',
      theme: 'cosmos',
      desc: 'Композиции и реконструкции на старославянском, шумерском, аккадском и других древних языках.'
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
    warpBoost: 0,
    isWarping: false,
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

  /* ========================================================================
     1.5-СЕКУНДНЫЙ 3D-ПОДЛЁТ КАМЕРЫ К ПЛАНЕТЕ ИЛИ ПАПКЕ
     ======================================================================== */
  function flyIntoTarget(targetEl, onArrive) {
    if (state.isWarping) return;
    if (!stageContent || !targetEl || typeof targetEl.getBoundingClientRect !== 'function') {
      if (onArrive) onArrive();
      return;
    }

    state.isWarping = true;
    state.warpBoost = 1;

    const stageRect = stageContent.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();

    const targetCx = targetRect.left + targetRect.width * 0.5;
    const targetCy = targetRect.top + targetRect.height * 0.5;
    const stageCx = stageRect.left + stageRect.width * 0.5;
    const stageCy = stageRect.top + stageRect.height * 0.5;

    const originX = Math.max(0, Math.min(100, ((targetCx - stageRect.left) / Math.max(1, stageRect.width)) * 100));
    const originY = Math.max(0, Math.min(100, ((targetCy - stageRect.top) / Math.max(1, stageRect.height)) * 100));
    const dx = (stageCx - targetCx) * 0.85;
    const dy = (stageCy - targetCy) * 0.85;

    stageContent.style.pointerEvents = 'none';
    stageContent.style.transformOrigin = `${originX.toFixed(1)}% ${originY.toFixed(1)}%`;
    stageContent.style.willChange = 'transform, opacity, filter';
    stageContent.style.transition = 'transform 1.35s cubic-bezier(0.22, 0.85, 0.32, 1), opacity 0.45s ease 0.95s, filter 1.2s ease';

    requestAnimationFrame(() => {
      stageContent.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(4.2)`;
      stageContent.style.filter = 'brightness(1.45)';
      stageContent.style.opacity = '0';
    });

    setTimeout(() => {
      stageContent.style.transition = 'none';
      stageContent.style.transform = 'none';
      stageContent.style.filter = 'none';
      stageContent.style.opacity = '1';
      stageContent.style.willChange = 'auto';
      stageContent.style.pointerEvents = 'auto';
      state.isWarping = false;
      if (onArrive) onArrive();
    }, 1450);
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
    const ancientLangTracks = extraMap.ancient_languages || [];
    const gilgameshTracks = extraMap.gilgamesh || [];
    const mixPool = [...allEpochTracks, ...sportTracks, ...ancientLangTracks];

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
      ...(extraMap.gilgamesh || []),
       ...(extraMap.ancient_languages || [])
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
    try {
      const cached = localStorage.getItem(CATALOG_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.categories && parsed.extraTracks) {
          applyLoadedData(parsed.categories, parsed.extraTracks);
        }
      }
    } catch (_) {}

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

  function updateMediaSessionMetadata(track) {
    if (!('mediaSession' in navigator) || !track) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title || 'Прямой эфир 24/7',
        artist: 'BORA FM',
        album: track.category || 'Самые первые в истории'
      });
      navigator.mediaSession.playbackState = state.isMuted ? 'paused' : 'playing';
      navigator.mediaSession.setActionHandler('play', () => {
        if (state.isMuted) toggleRadioMute();
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        if (!state.isMuted) toggleRadioMute();
      });
    } catch (_) {}
  }

  function muteRadioForExternalMedia() {
    if (!state.isMuted) {
      state.isMuted = true;
      isRadioLoading = false;
      radioAudio.pause();
      if ('mediaSession' in navigator) {
        try { navigator.mediaSession.playbackState = 'paused'; } catch (_) {}
      }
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
    if (window.BoraGameLuca) window.BoraGameLuca.stop();
    if (window.BoraGameDuo && window.BoraGameDuo.stop) window.BoraGameDuo.stop();
    if (window.BoraGameBam && window.BoraGameBam.stop) window.BoraGameBam.stop();
    if (window.BoraEpochsGame && window.BoraEpochsGame.unmount) window.BoraEpochsGame.unmount();
    if (window.BoraSoundSphere && window.BoraSoundSphere.stop) window.BoraSoundSphere.stop();
  }

  /* ========================================================================
     НЕПРЕРЫВНЫЙ ЭФИР В НАУШНИКАХ НА IPHONE (СИНХРОННЫЙ PLAY ПРИ СМЕНЕ ТРЕКА)
     ======================================================================== */
  const LIVE_STREAM_URL = 'https:' + SLASH + SLASH + 'stream.bora-fm.ru' + SLASH + 'live';
  const LIVE_STATUS_URL = 'https:' + SLASH + SLASH + 'stream.bora-fm.ru' + SLASH + 'status-json.xsl';

  let realIcecastTitle = '';
  let streamErrorMsg = '';

  async function pollIcecastMetadata() {
    try {
      const res = await fetch(LIVE_STATUS_URL, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      const sources = data?.icestats?.source;
      const list = Array.isArray(sources) ? sources : (sources ? [sources] : []);
      const liveSrc = list.find(s => (s.listenurl || '').endsWith('/live')) || list[0];
      if (liveSrc && liveSrc.title) {
        realIcecastTitle = liveSrc.title.replace(/^Bora FM\s*-\s*/i, '').trim();
        streamErrorMsg = '';
        updateRadioUI();
      }
    } catch (_) {}
  }

  setInterval(pollIcecastMetadata, 8000);
  pollIcecastMetadata();

  function playRadioAtCurrentTime(live) {
    if (state.isMuted) return;

    radioAudio.removeAttribute('crossorigin');

    if (!radioAudio.src || !radioAudio.src.startsWith(LIVE_STREAM_URL)) {
      radioAudio.src = LIVE_STREAM_URL;
      radioAudio.load();
    }

    updateMediaSessionMetadata({
      title: realIcecastTitle || (live?.track?.title) || 'Прямой эфир 24/7',
      category: 'Самые первые в истории'
    });

    if (radioAudio.paused && !isRadioLoading) {
      isRadioLoading = true;
      streamErrorMsg = 'Подключение к потоку...';
      updateRadioUI();

      radioAudio.play().then(() => {
        isRadioLoading = false;
        streamErrorMsg = '';
        updateRadioUI();
      }).catch(() => {
        isRadioLoading = false;
        state.isMuted = true;
        streamErrorMsg = 'Нажмите, чтобы включить звук';
        updateRadioUI();
      });
    }
  }

  radioAudio.addEventListener('playing', () => {
    isRadioLoading = false;
    streamErrorMsg = '';
    updateRadioUI();
  });

  radioAudio.addEventListener('error', () => {
    isRadioLoading = false;
    if (state.isMuted) return;
    streamErrorMsg = 'Поток недоступен • Повтор...';
    updateRadioUI();

    setTimeout(() => {
      if (!state.isMuted) {
        radioAudio.src = LIVE_STREAM_URL + '?r=' + Date.now();
        radioAudio.load();
        radioAudio.play().catch(() => {});
      }
    }, 3000);
  });


  function syncRadioStream() {
    const live = getLiveBroadcastState();
    if (live) {
      state.currentLiveTrack = live.track;
      if (state.activeView === 'radio') {
        state.currentTheme = live.track.theme || 'cosmos';
      }
    }
   if (state.isMuted) {
   if (!radioAudio.paused) radioAudio.pause();
   return;
    }
    if (radioAudio.paused && !isRadioLoading) {
      playRadioAtCurrentTime(live);
    }
  }

  function toggleRadioMute() {
    stopCardMedia();
    if (!state.isMuted && radioAudio.paused) {
      isRadioLoading = false;
      playRadioAtCurrentTime(getLiveBroadcastState());
      updateRadioUI();
      return;
    }
    state.isMuted = !state.isMuted;

    if (state.isMuted) {
      isRadioLoading = false;
      radioAudio.pause();
      radioAudio.removeAttribute('src');
      radioAudio.load();
      if ('mediaSession' in navigator) {
        try { navigator.mediaSession.playbackState = 'paused'; } catch (_) {}
      }
    } else {
      isRadioLoading = false;
      playRadioAtCurrentTime(getLiveBroadcastState());
    }
    updateRadioUI();
  }


  function setActiveNavHighlight() {
    if (navRadioBtn) navRadioBtn.classList.toggle('active', state.activeView === 'radio');
    if (navPlaylistBtn) navPlaylistBtn.classList.toggle('active', state.activeView === 'playlist');

    const navChatBtn = document.getElementById('nav-chat') || document.getElementById('chat-open-btn');
    if (navChatBtn) navChatBtn.classList.toggle('active', state.activeView === 'chat');

    dockBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === state.activeView);
    });
  }

  function switchView(viewName) {
    if (viewName !== 'games' && window.BoraGameLuca) window.BoraGameLuca.stop();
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
      clearStage(true);
      state.currentTheme = 'cosmos';
      if (window.BoraSoundSphere && window.BoraSoundSphere.mount) {
        window.BoraSoundSphere.mount(stageContent);
      }
    }
  }

  /* ========================================================================
     НЕОН-ФРИОН 3D-СФЕРА («МЕДУЗА») И ПЛАНЕТЫ-ЯРЛЫКИ ВОКРУГ НЕЁ
     ======================================================================== */
  let neonAudioCtx = null;
  let neonAnalyser = null;
  let neonDataArray = null;

   function initNeonAudioAnalyser() {
    neonAnalyser = null;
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
    const stageWrap = document.createElement('div');
    stageWrap.style.cssText = 'position:relative;width:100%;flex:1;min-height:220px;display:flex;align-items:center;justify-content:center;';
    container.appendChild(stageWrap);

    const canvas = document.createElement('canvas');
    canvas.id = 'neon-freon-canvas';
    canvas.style.cssText = 'width:100%;height:100%;display:block;touch-action:none;cursor:pointer;';
    stageWrap.appendChild(canvas);

    // 6 парящих планет-ярлыков вокруг «медузы» (без квадратов и рамок)
    const PLANET_SHORTCUTS = [
      { view: 'playlist', label: 'Эпохи',    x: 15, y: 18, c1: '#FFD166', c2: '#B45309', ring: false },
      { view: 'games',    label: 'Игры',     x: 85, y: 18, c1: '#39FF14', c2: '#065F46', ring: true  },
      { view: 'sound',    label: 'Звук',     x: 11, y: 51, c1: '#FF4D6D', c2: '#881337', ring: false },
      { view: 'media',    label: 'Медиа',    x: 89, y: 51, c1: '#C084FC', c2: '#4C1D95', ring: true  },
      { view: 'mix',      label: 'Микс',     x: 16, y: 83, c1: '#FB923C', c2: '#7C2D12', ring: false },
      { view: 'chat',     label: 'Чат',      x: 84, y: 83, c1: '#00F5FF', c2: '#0E7490', ring: true  }
    ];

    PLANET_SHORTCUTS.forEach((pl, idx) => {
      const btn = el('button', 'planet-shortcut-btn');
      btn.type = 'button';
      btn.setAttribute('aria-label', pl.label);
      const delay = (idx * 0.42).toFixed(2);
      btn.style.cssText = [
        'position:absolute',
        `left:${pl.x}%`,
        `top:${pl.y}%`,
        'transform:translate(-50%, -50%)',
        'background:none',
        'border:none',
        'padding:4px',
        'display:flex',
        'flex-direction:column',
        'align-items:center',
        'gap:3px',
        'cursor:pointer',
        'z-index:3',
        `animation:boraArtifactFloat 3.6s ease-in-out ${delay}s infinite`
      ].join(';');

      const orb = document.createElement('div');
      orb.style.cssText = [
        'position:relative',
        'width:34px',
        'height:34px',
        'border-radius:50%',
        `background:radial-gradient(circle at 30% 28%, #FFFFFF 0%, ${pl.c1} 36%, ${pl.c2} 85%, #030612 100%)`,
        `box-shadow:0 0 14px ${pl.c1}aa, inset -4px -5px 9px rgba(0,0,0,0.65)`
      ].join(';');

      if (pl.ring) {
        const ring = document.createElement('div');
        ring.style.cssText = [
          'position:absolute',
          'left:50%',
          'top:50%',
          'width:48px',
          'height:14px',
          'transform:translate(-50%, -50%) rotate(-24deg)',
          'border-radius:50%',
          `border:1.5px solid ${pl.c1}`,
          `box-shadow:0 0 8px ${pl.c1}88`,
          'pointer-events:none'
        ].join(';');
        orb.appendChild(ring);
      }

      const lbl = el('span', '', pl.label);
      lbl.style.cssText = `font-size:10px;font-weight:800;letter-spacing:0.04em;color:#F8FAFC;text-shadow:0 1px 5px #000, 0 0 8px ${pl.c1};`;

      btn.append(orb, lbl);
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        stopCardMedia();
        if (pl.view === 'playlist') {
          state.selectedExtraKey = null;
          state.playlistStep = 'eras';
        }
        flyIntoTarget(orb, () => switchView(pl.view));
      });

      stageWrap.appendChild(btn);
    });

    const ctx = canvas.getContext('2d');
    const PARTICLE_COUNT = 85;
    const FREON_COLORS = ['#00F5FF', '#0080FF', '#39FF14', '#FF007F', '#BC13FE', '#FF6B00'];

    let w = 320;
    let h = 320;
    let cx = 160;
    let cy = 160;
    let baseRadius = 82;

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
      baseRadius = Math.min(w, h) * 0.27;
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
    clearStage(true);
    const live = getLiveBroadcastState();
    if (!live) {
      const stub = el('div', 'stub-box');
      stub.append(
        el('h2', '', 'Нет данных эфира'),
        el('p', '', 'Загрузите файлы на GitHub Pages или откройте через локальный сервер.')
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
   const statusText = el('span', '', streamErrorMsg || (state.isMuted ? 'Нажмите, чтобы включить эфир' : 'Прямой эфир 24/7'));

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
       mText.textContent = `${prefix} • ${realIcecastTitle || live.track.title}`;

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
    if (statusText) statusText.textContent = streamErrorMsg || (state.isMuted ? 'Нажмите, чтобы включить эфир' : 'Прямой эфир 24/7');

    const matchedTrack = realIcecastTitle
      ? (typeof TRACKS !== 'undefined' ? TRACKS : (live?.allTracks || [])).find(t =>
          t.title && t.title.toLowerCase().trim() === realIcecastTitle.toLowerCase().trim()
        )
      : null;

    const currentTitle = realIcecastTitle || live.track.title;
    if (catEl) {
      if (matchedTrack) {
        catEl.textContent = `${matchedTrack.category} • ${matchedTrack.year || ''}`;
      } else if (realIcecastTitle) {
        catEl.textContent = 'ПРЯМОЙ ЭФИР • BORA FM';
      } else {
        catEl.textContent = `${live.track.category} • ${live.track.year || ''}`;
      }
    }
    if (titleEl) titleEl.textContent = currentTitle;

    if (realIcecastTitle) {
      if (fillEl) fillEl.style.width = '100%';
      if (elapsedEl) elapsedEl.textContent = 'LIVE';
      if (totalEl) totalEl.textContent = matchedTrack?.duration || '24/7';
    } else {
      if (fillEl) fillEl.style.width = `${live.progressPct.toFixed(1)}%`;
      if (elapsedEl) elapsedEl.textContent = formatTime(live.elapsedSec);
      if (totalEl) totalEl.textContent = live.track.duration;
    }
  }


     
  /* ========================================================================
     НОТНЫЙ ПЛЕЙЛИСТ: Парящие артефакты Эпох -> Теория / Практика -> Партитура
     ======================================================================== */
  const PLAYLIST_ERA_VISUALS = {
    universe:        { shortTitle: 'Эпоха I',           border: '#00F5FF', color: 'rgba(0, 245, 255, 0.24)',   glow: 'rgba(0, 245, 255, 0.65)' },
    ancient:         { shortTitle: 'Эпоха II',          border: '#FFD166', color: 'rgba(255, 209, 102, 0.26)', glow: 'rgba(255, 209, 102, 0.65)' },
    modern_early:    { shortTitle: 'Эпоха III',         border: '#FB923C', color: 'rgba(251, 146, 60, 0.26)',  glow: 'rgba(251, 146, 60, 0.68)' },
    industrial_space:{ shortTitle: 'Эпоха IV',         border: '#C084FC', color: 'rgba(192, 132, 252, 0.26)', glow: 'rgba(192, 132, 252, 0.68)' },
    gilgamesh:       { shortTitle: 'Эпос о Гильгамеше', border: '#F5B041', color: 'rgba(245, 176, 65, 0.26)',  glow: 'rgba(245, 176, 65, 0.68)' },
    sport:           { shortTitle: 'Спорт',             border: '#39FF14', color: 'rgba(57, 255, 20, 0.22)',   glow: 'rgba(57, 255, 20, 0.65)' },
    piter:           { shortTitle: 'Питер',             border: '#38BDF8', color: 'rgba(56, 189, 248, 0.24)',  glow: 'rgba(56, 189, 248, 0.65)' },
      ancient_languages: { shortTitle: 'Древние языки',     border: '#FF4D6D', color: 'rgba(255, 77, 109, 0.24)',  glow: 'rgba(255, 77, 109, 0.68)' }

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
    svg.setAttribute('style', `width:52px;height:52px;overflow:visible;filter:drop-shadow(0 0 12px ${glow}) drop-shadow(0 0 2px #FFFFFF);`);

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
    clearStage(true);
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
    header.style.marginBottom = '2px';
    const crumb = el('span', 'playlist-breadcrumb', `Хроники • Каталог (${state.allTracks.length})`);
    crumb.style.textAlign = 'center';
    header.appendChild(crumb);

    const wrap = el('div', '');
    wrap.style.cssText = 'flex:1;display:flex;flex-direction:column;justify-content:space-evenly;gap:4px;padding:0 2px;overflow:hidden;';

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
        'padding: 3px 2px',
        'border: none',
        'background: transparent',
        'box-shadow: none',
        'color: #F4F7FB',
        'font-family: inherit',
        'cursor: pointer',
        'display: flex',
        'flex-direction: column',
        'align-items: center',
        'justify-content: center',
        'gap: 2px',
        `animation: boraArtifactFloat 3.4s ease-in-out ${delay}s infinite`
      ].join(';');

      const iconSvg = createPlaylistArtifactIcon(key, vis.border, vis.glow);
      iconSvg.style.width = '42px';
      iconSvg.style.height = '42px';

      const titleSpan = el('span', '', vis.shortTitle);
      titleSpan.style.cssText = 'font-size:0.84rem;font-weight:800;letter-spacing:0.02em;text-align:center;line-height:1.12;text-shadow:0 2px 8px rgba(0,0,0,0.95);';

      const subSpan = el('span', '', subText);
      subSpan.style.cssText = `font-size:0.64rem;font-weight:600;color:${vis.border};text-shadow:0 1px 6px rgba(0,0,0,0.95);letter-spacing:0.03em;`;

      btn.append(iconSvg, titleSpan, subSpan);
      btn.addEventListener('click', () => flyIntoTarget(iconSvg, onClick));
      return btn;
    };

    const erasLabel = el('div', '', 'Лента времени • Эпохи');
    erasLabel.style.cssText = 'font-size:10px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:rgba(0,245,255,0.85);text-align:center;text-shadow:0 1px 6px #000;';

    const erasGrid = el('div', '');
    erasGrid.style.cssText = 'display:grid;grid-template-columns:repeat(2, 1fr);gap:4px 8px;justify-items:center;align-items:center;';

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
      erasGrid.appendChild(card);
    });

    const cyclesLabel = el('div', '', 'Спецциклы и миры');
    cyclesLabel.style.cssText = 'font-size:10px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:rgba(255,209,102,0.88);text-align:center;text-shadow:0 1px 6px #000;margin-top:2px;';

    const cyclesGrid = el('div', '');
    cyclesGrid.style.cssText = 'display:grid;grid-template-columns:repeat(2, 1fr);gap:4px 8px;justify-items:center;align-items:center;';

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
      cyclesGrid.appendChild(card);
    });

    wrap.append(erasLabel, erasGrid, cyclesLabel, cyclesGrid);
    stageContent.append(header, wrap);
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
        flyIntoTarget(row, () => {
          state.selectedTrack = track;
          state.playlistStep = 'card';
          renderPlaylistView();
        });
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
        flyIntoTarget(btn, () => {
          state.selectedCategoryKey = folder.key;
          state.playlistStep = 'tracks';
          renderPlaylistView();
        });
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
        flyIntoTarget(row, () => {
          state.selectedTrack = track;
          state.playlistStep = 'card';
          renderPlaylistView();
        });
      });

      list.appendChild(row);
    });

    stageContent.append(header, list);
  }

  /* ========================================================================
     8 СТИХИЙ ЭПОХ ДЛЯ КАРТОЧКИ ПЕСНИ В ПЛЕЙЛИСТЕ
     ======================================================================== */
  function getTrackElementType(track) {
    if (track.extraKey === 'gilgamesh') return 'gilgamesh';
    if (track.extraKey === 'sport') return 'sport';
    if (track.extraKey === 'piter') return 'piter';
       if (track.extraKey === 'ancient_languages') return 'runes';

    if (track.categoryKey === 'nature') return 'milkyway';
    const y = track.sortDate || 0;
    if (y < 500) return 'stones_fire';
    if (y < 1850) return 'steam_gears';
    return 'atom_cosmos';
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
    let h = 250;
    let cx = 160;
    let cy = 125;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(240, rect.width || 320);
      h = Math.max(210, rect.height || 250);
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

    let pulseBoost = 0;
    canvas.addEventListener('pointerdown', () => { pulseBoost = 1; });

    const pts = Array.from({ length: 95 }, (_, i) => ({
      a: (i / 95) * Math.PI * 2,
      r: 0.15 + Math.random() * 0.85,
      x: Math.random(),
      y: Math.random(),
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

      if (mode === 'piter') {
        const waterY = h * 0.68;
        const lift = 0.45 + Math.sin(t * 0.5) * 0.15 + energy * 0.08;
        ctx.strokeStyle = '#7DD3FC';
        ctx.shadowColor = '#00F5FF';
        ctx.shadowBlur = 12;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(20, waterY);
        ctx.lineTo(cx - 48, waterY);
        ctx.lineTo(cx - 48 + Math.cos(-lift) * 48, waterY + Math.sin(-lift) * 48);
        ctx.moveTo(w - 20, waterY);
        ctx.lineTo(cx + 48, waterY);
        ctx.lineTo(cx + 48 - Math.cos(-lift) * 48, waterY + Math.sin(-lift) * 48);
        ctx.stroke();
        ctx.shadowBlur = 0;
          } else if (mode === 'runes') {
        const file = (track.audioUrl || '').toLowerCase();
        const isSlav2 = file.includes('slav2');

        const slavLetters = [
          'АЗЪ', 'БУКИ', 'ВѢДИ', 'ГЛАГОЛЬ', 'ДОБРО', 'ѤСТЬ', 'ЖИВѢТЕ', 'ЅѢЛО',
          'ЗЕМЛЯ', 'ИЖЕ', 'КАКО', 'ЛЮДИѤ', 'МЫСЛѢТЕ', 'НАШЬ', 'ОНЪ', 'ПОКОИ',
          'РЬЦИ', 'СЛОВО', 'ТВРЬДО', 'УКЪ', 'ФРЬТЪ', 'ХѢРЪ', 'ЦЫ', 'ЧРЬВЬ',
          'ША', 'ШТА', 'ѤРЪ', 'ѤРЫ', 'ѤРЬ', 'ѢТЬ', 'ЮСЪ', 'ѲИТА', 'ѴЖИЦА'
        ];
        const glagolitic = ['Ⰰ', 'Ⰱ', 'Ⰲ', 'Ⰳ', 'Ⰴ', 'Ⰵ', 'Ⰶ', 'Ⰷ', 'Ⰸ', 'Ⰹ', 'Ⰺ', 'Ⰻ', 'Ⰼ', 'Ⰽ', 'Ⰾ', 'Ⰿ', 'Ⱀ', 'Ⱁ', 'Ⱂ', 'Ⱃ', 'Ⱄ', 'Ⱅ', 'Ⱆ', 'Ⱇ', 'Ⱈ', 'Ⱉ', 'Ⱊ', 'Ⱋ', 'Ⱌ', 'Ⱍ', 'Ⱎ', 'Ⱏ'];
        const maxR = Math.min(w, h) * 0.49;

        if (pulseBoost > 0.02) {
          ctx.save();
          ctx.strokeStyle = isSlav2
            ? `rgba(255, 77, 109, ${pulseBoost.toFixed(2)})`
            : `rgba(255, 209, 102, ${pulseBoost.toFixed(2)})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(cx, cy, maxR * (0.2 + (1 - pulseBoost) * 0.98), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        if (isSlav2) {
          // === ПЕСНЯ 2: НОЧНОЙ ВЕТЕР, ПОЛУМЕСЯЦ И КОСТЁР ===
          const skyAura = ctx.createRadialGradient(w * 0.76, h * 0.22, 10, w * 0.76, h * 0.22, maxR * 1.35);
          skyAura.addColorStop(0, 'rgba(255, 77, 109, 0.30)');
          skyAura.addColorStop(0.5, 'rgba(99, 102, 241, 0.16)');
          skyAura.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = skyAura;
          ctx.fillRect(0, 0, w, h);

          const moonX = w * 0.78;
          const moonY = h * 0.22 + Math.sin(t * 1.2) * 5;
          const moonR = 26 + energy * 5;
          ctx.save();
          ctx.fillStyle = '#FFE8A3';
          ctx.shadowColor = '#FF4D6D';
          ctx.shadowBlur = 24;
          ctx.beginPath();
          ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalCompositeOperation = 'destination-out';
          ctx.beginPath();
          ctx.arc(moonX - moonR * 0.38, moonY - moonR * 0.18, moonR * 0.86, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          ctx.save();
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const streamCount = 28;
          for (let i = 0; i < streamCount; i++) {
            const lane = i % 4;
            const speed = 0.055 + lane * 0.014;
            const progress = ((i / streamCount) + t * speed) % 1;
            const lx = 24 + progress * (w - 48);
            const baseY = h * (0.24 + lane * 0.14);
            const ly = baseY + Math.sin(progress * Math.PI * 3 + t * 2.4 + i) * (18 + energy * 10);

            const edgeFade = Math.sin(progress * Math.PI);
            const label = i % 3 === 0 ? glagolitic[i % glagolitic.length] : slavLetters[(i * 2) % slavLetters.length];
            const fontSize = Math.round((label.length > 1 ? 12 : 18) + (lane % 2) * 4 + energy * 4);
            ctx.font = `bold ${fontSize}px serif`;

            if (lane === 0 || lane === 2) {
              ctx.fillStyle = `rgba(255, 115, 145, ${(edgeFade * 0.92).toFixed(2)})`;
              ctx.shadowColor = '#FF4D6D';
            } else {
              ctx.fillStyle = `rgba(120, 235, 255, ${(edgeFade * 0.88).toFixed(2)})`;
              ctx.shadowColor = '#00F5FF';
            }
            ctx.shadowBlur = 10;
            ctx.fillText(label, lx, ly);
          }
          ctx.restore();

          ctx.save();
          for (let wIdx = 0; wIdx < 4; wIdx++) {
            ctx.strokeStyle = wIdx % 2 === 0
              ? 'rgba(255, 77, 109, 0.58)'
              : 'rgba(255, 209, 102, 0.42)';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            for (let x = 10; x <= w - 10; x += 8) {
              const y = h * 0.76 + wIdx * 13 + Math.sin(x * 0.025 + t * 3.4 + wIdx * 1.1) * (10 + energy * 8);
              if (x === 10) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
          ctx.restore();

          ctx.save();
          pts.slice(0, 44).forEach((p, idx) => {
            p.y += p.vy * (0.9 + energy * 0.9);
            p.x += Math.sin(t * 2.5 + p.phase) * 0.003;
            if (p.y < 0.08) {
              p.y = 0.94;
              p.x = 0.25 + Math.random() * 0.5;
            }
            ctx.fillStyle = idx % 2 === 0 ? 'rgba(255, 140, 66, 0.85)' : 'rgba(255, 77, 109, 0.78)';
            ctx.beginPath();
            ctx.arc(p.x * w, p.y * h, p.r * (0.9 + energy * 0.4), 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.restore();

        } else {
          // === ПЕСНЯ 1: 3D-ВИХРЬ КИРИЛЛИЦЫ И ГЛАГОЛИЦЫ ===
          const bgAura = ctx.createRadialGradient(cx, cy, 6, cx, cy, maxR * 1.2);
          bgAura.addColorStop(0, 'rgba(255, 209, 102, 0.36)');
          bgAura.addColorStop(0.45, 'rgba(0, 245, 255, 0.18)');
          bgAura.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = bgAura;
          ctx.fillRect(0, 0, w, h);

          ctx.save();
          for (let ring = 0; ring < 3; ring++) {
            const rX = Math.min(w * 0.46, maxR * (0.58 + ring * 0.28)) * (1 + energy * 0.06);
            const rY = rX * (0.44 + ring * 0.07);
            const rot = t * (ring % 2 === 0 ? 0.32 : -0.25) + ring * 0.85;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(rot);
            ctx.strokeStyle = ring === 0
              ? 'rgba(255, 209, 102, 0.55)'
              : (ring === 1 ? 'rgba(0, 245, 255, 0.45)' : 'rgba(255, 77, 109, 0.42)');
            ctx.lineWidth = 1.6;
            ctx.setLineDash([10, 8]);
            ctx.beginPath();
            ctx.ellipse(0, 0, rX, rY, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
          ctx.restore();

          ctx.save();
          const coreR = 24 + energy * 8;
          ctx.fillStyle = 'rgba(255, 209, 102, 0.22)';
          ctx.strokeStyle = '#FFD166';
          ctx.shadowColor = '#FFD166';
          ctx.shadowBlur = 22;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.font = 'bold 28px serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#FFFFFF';
          ctx.fillText('А', cx, cy + 1);
          ctx.restore();

          ctx.save();
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const itemsCount = 30;
          for (let i = 0; i < itemsCount; i++) {
            const orbit = i % 3;
            const speed = (orbit === 0 ? 0.48 : (orbit === 1 ? -0.36 : 0.28));
            const angle = (i / itemsCount) * Math.PI * 2 + t * speed + orbit * 1.1;
            const radiusX = Math.min(w * 0.45, maxR * (0.48 + orbit * 0.29));
            const radiusY = radiusX * 0.56;

            const lx = cx + Math.cos(angle) * radiusX;
            const ly = cy + Math.sin(angle) * radiusY;
            const depth = 0.55 + 0.45 * Math.sin(angle);

            const label = i % 4 === 0
              ? glagolitic[i % glagolitic.length]
              : slavLetters[i % slavLetters.length];

            const fontSize = Math.round((label.length > 1 ? 11 : 17) + depth * (8 + energy * 4));
            ctx.font = `bold ${fontSize}px serif`;

            const alpha = (0.35 + depth * 0.65) * (0.78 + energy * 0.32);
            if (orbit === 0) {
              ctx.fillStyle = `rgba(255, 224, 130, ${Math.min(1, alpha).toFixed(2)})`;
              ctx.shadowColor = '#FFD166';
            } else if (orbit === 1) {
              ctx.fillStyle = `rgba(0, 245, 255, ${Math.min(1, alpha).toFixed(2)})`;
              ctx.shadowColor = '#00F5FF';
            } else {
              ctx.fillStyle = `rgba(255, 110, 150, ${Math.min(1, alpha).toFixed(2)})`;
              ctx.shadowColor = '#FF4D6D';
            }
            ctx.shadowBlur = depth > 0.75 ? 12 : 4;
            ctx.fillText(label, lx, ly);
          }
          ctx.restore();

          ctx.save();
          pts.slice(0, 42).forEach((p, idx) => {
            p.y += p.vy * (0.7 + energy * 0.8);
            p.x += Math.sin(t * 2 + p.phase) * 0.002;
            if (p.y < 0) {
              p.y = 1;
              p.x = Math.random();
            }
            ctx.fillStyle = idx % 2 === 0 ? 'rgba(255, 209, 102, 0.78)' : 'rgba(0, 245, 255, 0.72)';
            ctx.beginPath();
            ctx.arc(p.x * w, p.y * h, p.r * (0.8 + energy * 0.4), 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.restore();
           }

               
      } else {
        const rx = Math.min(w, h) * 0.4;
        const ry = rx * 0.36;
        ctx.fillStyle = '#00F5FF';
        ctx.shadowColor = '#00F5FF';
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.arc(cx, cy, 9 + energy * 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        for (let k = 0; k < 3; k++) {
          const tilt = (k * Math.PI) / 3 + t * 0.25;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(tilt);
          ctx.strokeStyle = k === 0 ? 'rgba(0, 245, 255, 0.7)' : (k === 1 ? 'rgba(188, 19, 254, 0.7)' : 'rgba(57, 255, 20, 0.7)');
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  function renderTrackCard() {
    clearStage(true);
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
    header.style.marginBottom = '2px';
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
       elementCanvas.style.cssText = 'flex:1;width:100%;min-height:290px;display:block;';

      view.appendChild(elementCanvas);
    }

    const card = el('div', 'nixie-player-card');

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
        playBtn.style.background = 'radial-gradient(circle at 35% 35%, rgba(0, 245, 255, 0.32), rgba(4, 14, 28, 0.85))';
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
    }

    const slug = (track.audioUrl || '').replace(/\.m4a$/i, '').split('-')[0].toLowerCase() || String(track.id);
    const shareUrl = `${window.location.origin}${window.location.pathname}?track=${encodeURIComponent(slug)}`;

    const navRow = el('div', 'card-nav-row');
    navRow.style.cssText = 'display:flex;gap:6px;width:100%;margin-top:2px;';

    const glassNavBtnStyle = 'flex:1;padding:8px 8px;border-radius:12px;border:1px solid rgba(255,255,255,0.16);background:rgba(255,255,255,0.08);backdrop-filter:blur(8px);color:#F4F7FB;font-size:0.78rem;font-weight:700;cursor:pointer;text-align:center;';

    const prevBtn = el('button', '', '← Пред.');
    const shareBtn = el('button', '', 'Поделиться');
    const nextBtn = el('button', '', 'След. →');
    prevBtn.type = 'button';
    shareBtn.type = 'button';
    nextBtn.type = 'button';

    prevBtn.style.cssText = glassNavBtnStyle + (curIdx <= 0 ? 'opacity:0.35;pointer-events:none;' : '');
    shareBtn.style.cssText = glassNavBtnStyle + (isFreonGas ? 'border-color:rgba(0,245,255,0.45);color:#DDFBFF;' : 'border-color:rgba(255,165,60,0.45);color:#FFE4BD;');
    nextBtn.style.cssText = glassNavBtnStyle + (curIdx < 0 || curIdx >= list.length - 1 ? 'opacity:0.35;pointer-events:none;' : '');

    shareBtn.addEventListener('click', async () => {
      if (navigator.share) {
        try {
          await navigator.share({
            title: `BORA FM · ${track.title}`,
            text: `Послушай «${track.title}» на BORA FM:`,
            url: shareUrl
          });
          return;
        } catch (_) {}
      }
      try {
        await navigator.clipboard?.writeText(shareUrl);
      } catch (_) {}
      shareBtn.textContent = 'Скопировано ✓';
      setTimeout(() => { shareBtn.textContent = 'Поделиться'; }, 2000);
    });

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
      if (curIdx >= 0 && curIdx < list.length - 1) switchTrack(curIdx + 1);
    });

    navRow.append(prevBtn, shareBtn, nextBtn);
    card.appendChild(navRow);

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
     ТИХИЕ РАЗДЕЛЫ: «ЗНАЙ» И «СВЯЗЬ»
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
      el('li', '', 'Микс — отдельные авторские форматы вне основного эфира: аудиоразборы мировой классики («Книги»), исторические и научные подкасты («Истории»), «Сказы», «Грусть», «Воля» и «Общий котёл».'),
      el('li', '', 'Звук — интерактивная космическая сфера с уровнями от Сингулярности и Солнца до Луны и звуков биомов Земли.'),
      el('li', '', 'Игры, Медиа и Чат — космические аркады, архивные фото и видео, а также живой чат слушателей.')
    );

    const h3Coop = el('h3', '', 'Заказ и творческое сотрудничество');
    const coopList = document.createElement('ul');
    coopList.append(
      el('li', '', 'Предложить героя или историческое событие для новых выпусков BORA FM'),
      el('li', '', 'Заказать персональную песню или написание точного промпта под вашу задачу'),
      el('li', '', 'Обсудить совместные творческие проекты и идеи')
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
      { key: 'pcradio', title: 'PCRADIO', sub: 'Приложение', color: '#00F5FF' },
      { key: 'topradio', title: 'TopRadio', sub: 'Каталог', color: '#FFD166' },
      { key: 'myradio24', title: 'MyRadio24', sub: 'Android / iOS', color: '#C084FC' }
    ];

    emblems.forEach(item => {
      const card = el('div', '');
      card.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:10px 4px;text-align:center;';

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
    clearStage(true);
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
     РАЗДЕЛ «ИГРЫ»: 5 ПАРЯЩИХ МИРОВ В КОСМОСЕ БЕЗ КВАДРАТОВ И РАМОК
     ======================================================================== */
  function renderGamesHub() {
    clearStage(true);

    if (window.BoraGameLuca && window.BoraGameLuca.stop) window.BoraGameLuca.stop();
    if (window.BoraGameDuo && window.BoraGameDuo.stop) window.BoraGameDuo.stop();
    if (window.BoraGameBam && window.BoraGameBam.stop) window.BoraGameBam.stop();
    if (window.BoraEpochsGame && window.BoraEpochsGame.unmount) window.BoraEpochsGame.unmount();

    const hub = el('div', '');
    hub.style.cssText = 'flex:1;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:4px 2px;overflow:hidden;';

    const topTitle = el('h2', '', 'Игры Bora FM');
    topTitle.style.cssText = 'text-align:center;font-size:14px;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;color:#F5B041;margin:0;text-shadow:0 2px 10px #000;';

    const grid = el('div', '');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(2, 1fr);gap:8px 12px;width:100%;justify-items:center;align-items:center;';

    const evoBest = Number(localStorage.getItem('bora_luca_best') || 0);
    const duoBest = Number(localStorage.getItem('bora_duo_best') || 0);
    const bamBest = Number(localStorage.getItem('bora_bam_best') || 0);

    function mountTileLiveArt(canvas, mode, accent) {
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = 136;
      const h = 84;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      function draw(now) {
        if (!document.body.contains(canvas)) return;
        const t = now * 0.001;
        ctx.clearRect(0, 0, w, h);

        const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, 42);
        g.addColorStop(0, accent + '48');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        if (mode === 'evo') {
          for (let i = -4; i <= 4; i++) {
            const x = w * 0.5 + i * 10;
            const a = t * 2.6 + i * 0.5;
            const y1 = h * 0.5 + Math.sin(a) * 18;
            const y2 = h * 0.5 - Math.sin(a) * 18;
            ctx.strokeStyle = 'rgba(232,238,245,0.32)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(x, y1);
            ctx.lineTo(x, y2);
            ctx.stroke();

            ctx.fillStyle = '#39FF14';
            ctx.beginPath();
            ctx.arc(x, y1, 3, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#5DADE2';
            ctx.beginPath();
            ctx.arc(x, y2, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (mode === 'duo') {
          const syms = ['🪐', '𓂀', '🦖', '⚛️'];
          for (let k = 0; k < 2; k++) {
            const cx = w * (k === 0 ? 0.34 : 0.66);
            const cy = h * 0.5 + Math.sin(t * 2.4 + k * Math.PI) * 4;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(t * (k === 0 ? 1.4 : -1.4));
            ctx.strokeStyle = k === 0 ? '#00F5FF' : '#BC13FE';
            ctx.lineWidth = 1.8;
            ctx.setLineDash([6, 4]);
            ctx.beginPath();
            ctx.arc(0, 0, 18, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();

            ctx.font = '17px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(syms[(Math.floor(t * 0.8) + k) % syms.length], cx, cy + 1);
          }
        } else if (mode === 'bam') {
          const p1x = w * 0.34 + Math.sin(t * 1.8) * 8;
          const p2x = w * 0.66 + Math.cos(t * 1.5) * 8;
          const eggY = 26 + ((t * 44) % 44);

          ctx.font = '19px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('🐧', p1x, 22 + Math.sin(t * 3) * 2);
          ctx.fillText('🐧', p2x, 25 + Math.cos(t * 3) * 2);
          ctx.fillText('🐸', w * 0.5 + Math.sin(t * 2.2) * 18, 56);

          ctx.fillStyle = '#FFD166';
          ctx.beginPath();
          ctx.ellipse(p1x, eggY, 4, 5.5, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (mode === 'chin') {
          const orbitR = 20 + Math.sin(t * 2) * 2.5;
          ctx.strokeStyle = '#FF4D6D';
          ctx.lineWidth = 1.8;
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.ellipse(w * 0.5, h * 0.5, orbitR * 1.6, orbitR * 0.65, Math.sin(t * 0.6) * 0.15, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.font = '20px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('🪐', w * 0.5, h * 0.5 + Math.sin(t * 2.5) * 3);
          ctx.font = '13px sans-serif';
          ctx.fillText('📄', w * 0.25, h * 0.45 + Math.cos(t * 3) * 4);
          ctx.fillText('🥩', w * 0.75, h * 0.55 + Math.sin(t * 3) * 4);
        } else {
          const r = 20 + Math.sin(t * 2.5) * 3;
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 5]);
          ctx.beginPath();
          ctx.arc(w * 0.5, h * 0.5, r, t, t + Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        requestAnimationFrame(draw);
      }

      requestAnimationFrame(draw);
    }

    function makeGameTile(title, mode, bestVal, accentColor, onLaunch) {
      const tile = el('div', '');
      tile.style.cssText = 'position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2px;background:transparent;border:none;box-shadow:none;cursor:pointer;user-select:none;transition:transform 0.16s ease;';

      tile.addEventListener('pointerdown', () => { tile.style.transform = 'scale(0.94)'; });
      tile.addEventListener('pointerup', () => { tile.style.transform = 'scale(1)'; });
      tile.addEventListener('pointerleave', () => { tile.style.transform = 'scale(1)'; });

      const canvas = document.createElement('canvas');
      canvas.style.cssText = 'width:128px;height:78px;display:block;';
      if (mode === 'lucy') {
        canvas.style.backgroundImage = "url('epoch1/hero_cover.png')";
        canvas.style.backgroundSize = 'contain';
        canvas.style.backgroundRepeat = 'no-repeat';
        canvas.style.backgroundPosition = 'center';
      }

      const nameRow = el('div', '');
      nameRow.style.cssText = 'display:inline-flex;align-items:center;gap:6px;margin-top:2px;';

      const nameEl = el('span', '', title);
      nameEl.style.cssText = `font-size:17px;font-weight:900;letter-spacing:0.1em;color:${accentColor};text-shadow:0 2px 8px #000, 0 0 12px ${accentColor};`;

      const shareBtn = el('button', '', '↗');
      shareBtn.type = 'button';
      shareBtn.title = 'Поделиться игрой';
      shareBtn.style.cssText = 'width:22px;height:22px;border-radius:50%;border:1px solid rgba(255,255,255,0.28);background:rgba(10,12,22,0.55);color:#fff;font-size:11px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;';

      nameRow.append(nameEl, shareBtn);

      const subEl = el('div', '', mode === 'lucy' ? 'Стеклянный город' : (mode === 'chin' ? 'Планета Бюрократия' : `Рекорд: ${bestVal}`));
      subEl.style.cssText = 'font-size:10px;font-weight:700;color:rgba(232,238,245,0.85);text-shadow:0 1px 5px #000;height:14px;line-height:14px;';

      shareBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const url = window.location.origin + window.location.pathname + '?game=' + encodeURIComponent(mode);
        const shareData = {
          title: 'BORA FM · ' + title,
          text: 'Зацени игру «' + title + '» на BORA FM!',
          url
        };
        if (navigator.share) {
          navigator.share(shareData).catch(() => {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(() => {
            const old = subEl.textContent;
            subEl.textContent = 'Скопировано!';
            setTimeout(() => { subEl.textContent = old; }, 1600);
          }).catch(() => {});
        }
      });

      tile.append(canvas, nameRow, subEl);
      mountTileLiveArt(canvas, mode, accentColor);

      if (onLaunch) {
        tile.addEventListener('click', () => {
          muteRadioForExternalMedia();
          flyIntoTarget(canvas, onLaunch);
        });
      }

      return tile;
    }

    const tileEvo = makeGameTile('ЭВО', 'evo', evoBest, '#39FF14', () => {
      clearStage(true);
      if (window.BoraGameLuca) window.BoraGameLuca.mount(stageContent);
    });

    const tileDuo = makeGameTile('ДУО', 'duo', duoBest, '#00F5FF', () => {
      clearStage(true);
      if (window.BoraGameDuo) window.BoraGameDuo.mount(stageContent, renderGamesHub);
    });

    const tileBam = makeGameTile('БАМ', 'bam', bamBest, '#FFD166', () => {
      clearStage(true);
      if (window.BoraGameBam) window.BoraGameBam.mount(stageContent, renderGamesHub);
    });

    const tileLucy = makeGameTile('ЛЮСИ', 'lucy', 0, '#F5B041', () => {
      clearStage(true);
      if (window.BoraEpochsGame) {
        window.BoraEpochsGame.mount(stageContent, { onExit: renderGamesHub });
      }
    });

    grid.append(tileEvo, tileDuo, tileBam, tileLucy);

    const CHIN_GAME_URL = 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-games' + SLASH;
    const tileChin = makeGameTile('ЧИНУШ', 'chin', 0, '#FF4D6D', () => {
      clearStage(true);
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

    hub.append(topTitle, tileChin, grid);
    stageContent.appendChild(hub);
  }

  function renderStubView(title, desc) {
    clearStage();
    const stub = el('div', 'stub-box');
    stub.append(el('h2', '', title), el('p', '', desc));
    stageContent.appendChild(stub);
  }
  /* ========================================================================
     РАЗДЕЛ «МЕДИА»: РАСШИРЯЕМЫЙ КАТАЛОГ ФОТО И ВИДЕО БЕЗ РАМОК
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
      svg.setAttribute('style', 'width:54px;height:54px;overflow:visible;filter:drop-shadow(0 0 12px ' + glow + ') drop-shadow(0 0 2px #FFFFFF);');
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
      setStageLock(true);
      const header = el('div', 'playlist-header');
      const backBtn = el('button', 'playlist-back-btn', '← Медиа');
      backBtn.addEventListener('click', () => {
        state.media.mode = null;
        renderMediaView();
      });
      header.append(backBtn, el('span', 'playlist-breadcrumb', 'Медиа • Видео'));

      const bestWrap = el('div', '');
      bestWrap.style.cssText = 'display:flex;justify-content:center;width:100%;margin-top:auto;padding-top:4px;';

      const bestBtn = el('button', 'mix-artifact-btn');
      bestBtn.type = 'button';
      bestBtn.style.cssText = 'padding:8px 14px;border:none;background:transparent;box-shadow:none;color:#F4F7FB;font-family:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;animation:boraArtifactFloat 3.4s ease-in-out 0s infinite;';

      const bestSvg = makeVideoSvg('best', '#39FF14', 'rgba(57,255,20,0.72)');
      const bestTitle = el('span', '', 'Best Music');
      bestTitle.style.cssText = 'font-size:1rem;font-weight:800;letter-spacing:0.04em;color:#E8FFE4;text-shadow:0 2px 8px #000;';
      const bestSub = el('span', '', '10 лучших клипов');
      bestSub.style.cssText = 'font-size:0.72rem;color:#39FF14;text-shadow:0 1px 6px #000;';
      bestBtn.append(bestSvg, bestTitle, bestSub);
      bestBtn.addEventListener('click', () => {
        flyIntoTarget(bestSvg, () => {
          state.media.videoCategory = 'best';
          renderVideoSection();
        });
      });
      bestWrap.appendChild(bestBtn);

      const grid = el('div', '');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(2, 1fr);gap:10px 14px;width:100%;justify-items:center;align-items:center;margin:10px 0 auto;padding:4px 0;';

      const tiles = [
        { key: 'shorts',   title: 'Шортс',  sub: '120 анекдотов',  border: '#00F5FF', glow: 'rgba(0, 245, 255, 0.65)' },
        { key: 'clips',    title: 'Клипы',  sub: '14 клипов',      border: '#FF2E93', glow: 'rgba(255, 46, 147, 0.68)' },
        { key: 'cartoons', title: 'Мульт',  sub: '3 мультфильма',  border: '#F5B041', glow: 'rgba(245, 176, 65, 0.68)' },
        { key: 'series',   title: 'Сериал', sub: '2 сериала',      border: '#C084FC', glow: 'rgba(192, 132, 252, 0.68)' }
      ];

      tiles.forEach((item, idx) => {
        const btn = el('button', 'mix-artifact-btn');
        btn.type = 'button';
        const delay = (idx * 0.28).toFixed(2);
        btn.style.cssText = `padding:8px;border:none;background:transparent;box-shadow:none;color:#F4F7FB;font-family:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;animation:boraArtifactFloat 3.4s ease-in-out ${delay}s infinite;`;

        const svgEl = makeVideoSvg(item.key, item.border, item.glow);
        const tSpan = el('span', '', item.title);
        tSpan.style.cssText = 'font-size:0.96rem;font-weight:800;letter-spacing:0.03em;text-shadow:0 2px 8px #000;';
        const sSpan = el('span', '', item.sub);
        sSpan.style.cssText = `font-size:0.7rem;color:${item.border};text-shadow:0 1px 6px #000;`;

        btn.append(svgEl, tSpan, sSpan);
        btn.addEventListener('click', () => {
          flyIntoTarget(svgEl, () => {
            state.media.videoCategory = item.key;
            if (item.key === 'series') state.media.seriesKey = null;
            if (item.key === 'cartoons') state.media.multKey = null;
            renderVideoSection();
          });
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
        card.style.cssText = 'width:100%;text-align:left;padding:14px;border-radius:18px;border:1px solid rgba(255,255,255,0.14);background:rgba(7,12,28,0.45);backdrop-filter:blur(10px);color:#F4F7FB;font-family:inherit;cursor:pointer;display:flex;flex-direction:column;gap:8px;';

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
          flyIntoTarget(card, () => {
            if (isSeriesCat) {
              state.media.seriesKey = s.key;
              state.media.seriesEp = 1;
            } else {
              state.media.multKey = s.key;
              state.media.multEp = 1;
            }
            renderVideoSection();
          });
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
      if (isSeries) state.media.seriesKey = null;
      else if (isMult) state.media.multKey = null;
      else state.media.videoCategory = null;
      renderVideoSection();
    });

    const crumb = el('span', 'playlist-breadcrumb', sectionLabel + ' • № ' + curNum + ' / ' + totalCount);
    header.append(backBtn, crumb);

    const playerStage = el('div', '');
    playerStage.style.cssText = 'position:relative;flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;';

    const frame = el('div', '');
    frame.style.cssText = 'position:relative;width:100%;flex:1;min-height:0;border-radius:16px;overflow:hidden;background:#02040A;display:flex;align-items:center;justify-content:center;';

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
          if (frame.parentNode !== document.body) document.body.appendChild(frame);
          frame.style.position = 'fixed';
          frame.style.top = '0';
          frame.style.left = '0';
          frame.style.width = '100vw';
          frame.style.height = '100dvh';
          frame.style.zIndex = '99999';
          frame.style.borderRadius = '0';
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

    video.addEventListener('ended', () => stepVideo(1));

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
      if (Math.abs(dy) > 48) stepVideo(dy < 0 ? 1 : -1);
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

    const btnStyle = 'padding:9px 4px;border-radius:12px;border:1px solid ' + borderRgba + ';background:rgba(7,12,28,0.65);backdrop-filter:blur(8px);color:#F4F7FB;font-size:11.5px;font-weight:700;cursor:pointer;text-align:center;';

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
      setStageLock(true);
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
      hub.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:18px;padding:8px 0;';

      const crumb = el('div', 'playlist-breadcrumb', 'Медиа • Выберите раздел');
      crumb.style.textAlign = 'center';
      const grid = el('div', '');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(2, 1fr);gap:20px;width:100%;justify-items:center;align-items:center;';

      const svgNS = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');
      const makeSvg = (type, border, glow) => {
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 64 64');
        svg.setAttribute('style', `width:58px;height:58px;overflow:visible;filter:drop-shadow(0 0 12px ${glow}) drop-shadow(0 0 2px #FFFFFF);`);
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

      const makeMediaTile = (modeKey, titleText, subText, border, glow, delay) => {
        const btn = el('button', 'mix-artifact-btn');
        btn.type = 'button';
        btn.style.cssText = `padding:10px;border:none;background:transparent;box-shadow:none;color:#F4F7FB;font-family:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;animation:boraArtifactFloat 3.4s ease-in-out ${delay}s infinite;`;
        const svgEl = makeSvg(modeKey, border, glow);
        const tSpan = el('span', '', titleText);
        tSpan.style.cssText = 'font-size:1rem;font-weight:800;letter-spacing:0.03em;text-shadow:0 2px 8px #000;';
        const sSpan = el('span', '', subText);
        sSpan.style.cssText = `font-size:0.72rem;color:${border};text-shadow:0 1px 6px #000;`;
        btn.append(svgEl, tSpan, sSpan);
        btn.addEventListener('click', () => {
          flyIntoTarget(svgEl, () => {
            state.media.mode = modeKey;
            renderMediaView();
          });
        });
        return btn;
      };

      const photoSub = items.length ? `${items.length} экспонатов` : 'Архив Bora FM';
      grid.append(
        makeMediaTile('photo', 'Фото', photoSub, '#00F5FF', 'rgba(0,245,255,0.65)', '0'),
        makeMediaTile('video', 'Видео', 'Кинозал Bora FM', '#C084FC', 'rgba(192,132,252,0.68)', '0.32')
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
    frame.style.cssText = 'display:flex;align-items:center;justify-content:center;max-height:48vh;max-width:94%;border-radius:14px;overflow:hidden;cursor:zoom-in;';

    const img = document.createElement('img');
    img.src = thumbUrl;
    img.alt = item.title || sec.title;
    img.style.cssText = 'max-height:47vh;max-width:100%;width:auto;height:auto;object-fit:contain;display:block;';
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
    bottomZone.style.cssText = 'padding:6px 8px;max-width:640px;width:100%;margin:0 auto;text-align:center;';

    const headerTag = el(
      'div',
      'radio-cycle-label',
      `${sec.title} • Экспонат ${state.media.index + 1} из ${items.length}`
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
     РАЗДЕЛ «МИКС»: ПАРЯЩИЕ СТИХИИ БЕЗ РАМОК И 13 ИНДИВИДУАЛЬНЫХ СЦЕН «ВОЛИ»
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

  function mountVolyaSongScene(canvas, track, audioEl) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const file = (track.audioUrl || '').toLowerCase();

    const pts = Array.from({ length: 40 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.8,
      vy: -(0.3 + Math.random() * 0.9),
      r: 1.4 + Math.random() * 2.4,
      phase: Math.random() * Math.PI * 2
    }));

    const startT = performance.now();

    function draw(now) {
      if (!document.body.contains(canvas)) return;
      const t = (now - startT) / 1000;
      const playing = audioEl && !audioEl.paused;
      const beat = playing ? (0.5 + 0.5 * Math.sin(t * 5.2)) : 0.15;
      ctx.clearRect(0, 0, w, h);

      if (file.includes('katorga1.')) {
        // 1. Александровский централ — лунный луч сквозь решётку острога и падающий снег
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
        ctx.lineWidth = 3;
        for (let i = -3; i <= 3; i++) {
          ctx.beginPath();
          ctx.moveTo(cx + i * 24, 14);
          ctx.lineTo(cx + i * 24, h - 14);
          ctx.stroke();
        }
        ctx.lineWidth = 2;
        [-36, 36].forEach(dy => {
          ctx.beginPath();
          ctx.moveTo(cx - 86, cy + dy);
          ctx.lineTo(cx + 86, cy + dy);
          ctx.stroke();
        });
        pts.forEach(p => {
          p.y += 0.55;
          p.x += Math.sin(t + p.phase) * 0.4;
          if (p.y > h) { p.y = 0; p.x = Math.random() * w; }
          ctx.fillStyle = 'rgba(248, 250, 252, 0.78)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.8, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (file.includes('katorga2.')) {
        // 2. Байкал перед бродягой — суровые синие волны Байкала и путеводная звезда
        ctx.fillStyle = '#E0F2FE';
        ctx.shadowColor = '#38BDF8';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(cx, 32, 4 + beat * 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        for (let k = 0; k < 5; k++) {
          ctx.strokeStyle = k % 2 === 0 ? 'rgba(56, 189, 248, 0.78)' : 'rgba(186, 230, 253, 0.45)';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          for (let x = 14; x <= w - 14; x += 6) {
            const y = cy + 12 + k * 14 + Math.sin(x * 0.04 + t * (2.2 + k * 0.25) + k) * (7 + beat * 4);
            if (x === 14) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      } else if (file.includes('katorga3.')) {
        // 3. Беглые по Волге — скользящая по ночной воде лодка и след от вёсел
        const bx = cx + Math.sin(t * 1.1) * 36;
        const by = cy + Math.cos(t * 2.2) * 4;
        ctx.strokeStyle = '#7DD3FC';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(bx - 34, by);
        ctx.quadraticCurveTo(bx, by + 16, bx + 34, by);
        ctx.closePath();
        ctx.stroke();

        const oar = Math.sin(t * 3.5) * 14;
        ctx.beginPath();
        ctx.moveTo(bx - 6, by + 4);
        ctx.lineTo(bx - 18, by + 24 + oar);
        ctx.moveTo(bx + 6, by + 4);
        ctx.lineTo(bx + 18, by + 24 - oar);
        ctx.stroke();

        for (let r = 1; r <= 3; r++) {
          ctx.strokeStyle = `rgba(125, 211, 252, ${(0.45 - r * 0.1).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(bx, by + 10, 20 + ((t * 26 + r * 18) % 55), 0.2, Math.PI - 0.2);
          ctx.stroke();
        }
      } else if (file.includes('katorga4.')) {
        // 4. Во сне привиделось — светящийся силуэт родного дома и растаявшие цепи
        ctx.strokeStyle = 'rgba(255, 224, 153, 0.85)';
        ctx.shadowColor = '#FFD166';
        ctx.shadowBlur = 12;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - 42, cy + 4);
        ctx.lineTo(cx, cy - 34);
        ctx.lineTo(cx + 42, cy + 4);
        ctx.stroke();
        ctx.strokeRect(cx - 30, cy + 4, 60, 44);
        ctx.fillStyle = 'rgba(255, 209, 102, 0.55)';
        ctx.fillRect(cx - 10, cy + 16, 20, 20);
        ctx.shadowBlur = 0;

        pts.slice(0, 22).forEach(p => {
          p.y += p.vy * 0.8;
          if (p.y < 10) { p.y = h - 10; p.x = cx + (Math.random() - 0.5) * 90; }
          ctx.fillStyle = 'rgba(255, 243, 176, 0.7)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (file.includes('katorga6.')) {
        // 5. Волга-матушка — широкий золотисто-лазурный поток и парящая чайка
        for (let k = 0; k < 6; k++) {
          ctx.strokeStyle = k < 3 ? 'rgba(56, 189, 248, 0.65)' : 'rgba(255, 209, 102, 0.5)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let x = 10; x <= w - 10; x += 8) {
            const y = cy + 8 + k * 11 + Math.sin(x * 0.025 - t * 2 + k) * 6;
            if (x === 10) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        const wing = Math.sin(t * 5) * 9;
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx - 22, cy - 34 + wing);
        ctx.quadraticCurveTo(cx - 10, cy - 46, cx, cy - 34);
        ctx.quadraticCurveTo(cx + 10, cy - 46, cx + 22, cy - 34 + wing);
        ctx.stroke();
      } else if (file.includes('katorga9.')) {
        // 6. К Астрахани — косой парус струга под южным ветром и звёзды Каспия
        const sway = Math.sin(t * 1.8) * 5;
        ctx.strokeStyle = '#FFD166';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy + 44);
        ctx.lineTo(cx, cy - 46);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 209, 102, 0.24)';
        ctx.strokeStyle = '#FFF3B0';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 42);
        ctx.quadraticCurveTo(cx + 46 + sway, cy - 10, cx + 38, cy + 24);
        ctx.lineTo(cx, cy + 24);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#38BDF8';
        ctx.beginPath();
        ctx.moveTo(cx - 46, cy + 34);
        ctx.quadraticCurveTo(cx, cy + 52, cx + 46, cy + 34);
        ctx.stroke();
      } else if (file.includes('katorga10.')) {
        // 7. Ли сербиянка — пульсирующие звуковые кольца и цветущие искры
        for (let r = 0; r < 4; r++) {
          const rad = 18 + r * 18 + Math.sin(t * 3 - r) * 5;
          ctx.strokeStyle = r % 2 === 0 ? 'rgba(244, 114, 182, 0.72)' : 'rgba(255, 209, 102, 0.58)';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.stroke();
        }
        pts.slice(0, 24).forEach((p, i) => {
          const ang = (i / 24) * Math.PI * 2 + t * 0.7;
          const dist = 34 + Math.sin(t * 2 + i) * 18;
          ctx.fillStyle = i % 2 === 0 ? '#F472B6' : '#FFE599';
          ctx.beginPath();
          ctx.arc(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist, 2.6, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (file.includes('katorga11.')) {
        // 8. Люди вольные — парящий орёл в свободном небе над облаками
        const flap = Math.sin(t * 4.2) * 14;
        ctx.strokeStyle = '#F8FAFC';
        ctx.shadowColor = '#00F5FF';
        ctx.shadowBlur = 12;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(cx - 48, cy - 10 + flap);
        ctx.quadraticCurveTo(cx - 22, cy - 32, cx, cy - 12);
        ctx.quadraticCurveTo(cx + 22, cy - 32, cx + 48, cy - 10 + flap);
        ctx.stroke();
        ctx.shadowBlur = 0;

        pts.slice(0, 26).forEach(p => {
          p.x -= 1.2;
          if (p.x < 0) p.x = w;
          ctx.strokeStyle = 'rgba(0, 245, 255, 0.35)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + 18, p.y);
          ctx.stroke();
        });
      } else if (file.includes('katorga12.')) {
        // 9. Свободу проиграл — падающая игральная карта и треснувший луч
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.sin(t * 1.4) * 0.35);
        ctx.strokeStyle = '#FF4D6D';
        ctx.shadowColor = '#FF4D6D';
        ctx.shadowBlur = 12;
        ctx.lineWidth = 2.2;
        ctx.strokeRect(-26, -36, 52, 72);
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.lineTo(12, 0);
        ctx.lineTo(0, 14);
        ctx.lineTo(-12, 0);
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      } else if (file.includes('katorga13.')) {
        // 10. Ты катись, солнце красное — алый закатный диск у горизонта и лучи
        const sunY = cy + 14 + Math.sin(t * 0.7) * 8;
        const g = ctx.createRadialGradient(cx, sunY, 6, cx, sunY, 78);
        g.addColorStop(0, '#FFD166');
        g.addColorStop(0.45, 'rgba(255, 77, 109, 0.65)');
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, sunY, 78, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FF5400';
        ctx.beginPath();
        ctx.arc(cx, sunY, 26 + beat * 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 209, 102, 0.55)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(20, cy + 42);
        ctx.lineTo(w - 20, cy + 42);
        ctx.stroke();
      } else if (file.includes('katorga14.')) {
        // 11. Царь Океана — грозный вал шторма и трезубец морской стихии
        ctx.strokeStyle = '#00F5FF';
        ctx.shadowColor = '#00F5FF';
        ctx.shadowBlur = 12;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(cx, cy + 46);
        ctx.lineTo(cx, cy - 42);
        ctx.moveTo(cx - 20, cy - 16);
        ctx.lineTo(cx + 20, cy - 16);
        ctx.moveTo(cx - 20, cy - 16);
        ctx.lineTo(cx - 20, cy - 38);
        ctx.moveTo(cx + 20, cy - 16);
        ctx.lineTo(cx + 20, cy - 38);
        ctx.stroke();
        ctx.shadowBlur = 0;

        for (let k = 0; k < 3; k++) {
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let x = 16; x <= w - 16; x += 6) {
            const y = cy + 28 + k * 10 + Math.sin(x * 0.05 + t * 4 + k) * 8;
            if (x === 16) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      } else if (file.includes('katorga15.')) {
        // 12. Цыганка шальная — вращающееся колесо кибитки и золотые искры костра
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * 1.1);
        ctx.strokeStyle = '#FFD166';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, 42, 0, Math.PI * 2);
        ctx.stroke();
        for (let s = 0; s < 8; s++) {
          const a = (s / 8) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * 42, Math.sin(a) * 42);
          ctx.stroke();
        }
        ctx.restore();

        pts.slice(0, 20).forEach(p => {
          p.y += p.vy * 1.2;
          if (p.y < 10) { p.y = h - 10; p.x = Math.random() * w; }
          ctx.fillStyle = '#FF4D6D';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
        // 13. Четверо товарищей — 4 звезды братства, соединённые лучами у костра
        const corners = [
          { x: cx - 54, y: cy - 32 },
          { x: cx + 54, y: cy - 32 },
          { x: cx + 54, y: cy + 32 },
          { x: cx - 54, y: cy + 32 }
        ];
        ctx.strokeStyle = 'rgba(255, 209, 102, 0.55)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        corners.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
          ctx.moveTo(pt.x, pt.y);
          ctx.lineTo(cx, cy);
        });
        ctx.closePath();
        ctx.stroke();

        corners.forEach((pt, idx) => {
          ctx.fillStyle = '#FFF3B0';
          ctx.shadowColor = '#FFD166';
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 5 + Math.sin(t * 3 + idx) * 1.2, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = '#FF6B00';
        ctx.beginPath();
        ctx.arc(cx, cy, 8 + beat * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }
  function mountMixSectionScene(canvas, secKey, track, audioEl) {
    if (secKey === 'mix') {
      mountVolyaSongScene(canvas, track, audioEl);
      return;
    }

    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const file = (track.audioUrl || track.file || '').toLowerCase();

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.8,
      vy: -(0.3 + Math.random() * 0.8),
      r: 1.5 + Math.random() * 2.5,
      phase: Math.random() * Math.PI * 2
    }));

    const glyphs = ['А', 'Ω', 'Я', '✦', 'Σ', '∞', 'Δ', 'Ж'];
    const startT = performance.now();

    function draw(now) {
      if (!document.body.contains(canvas)) return;
      const t = (now - startT) / 1000;
      const playing = audioEl && !audioEl.paused;
      const beat = playing ? (0.5 + 0.5 * Math.sin(t * 5.2)) : 0.15;

      ctx.clearRect(0, 0, w, h);

      if (secKey === 'stories') {
        const ringR = 52 + beat * 8;
        ctx.strokeStyle = 'rgba(255, 209, 102, 0.45)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 12; i++) {
          const ang = (i / 12) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * (ringR - 6), cy + Math.sin(ang) * (ringR - 6));
          ctx.lineTo(cx + Math.cos(ang) * ringR, cy + Math.sin(ang) * ringR);
          ctx.stroke();
        }

        const minAng = t * 0.6;
        const hrAng = t * 0.1;
        ctx.strokeStyle = '#FFD166';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(hrAng) * 28, cy + Math.sin(hrAng) * 28);
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(minAng) * 42, cy + Math.sin(minAng) * 42);
        ctx.stroke();

        particles.slice(0, 20).forEach(p => {
          p.y += p.vy * 0.6;
          if (p.y < 0) p.y = h;
          ctx.fillStyle = 'rgba(255, 224, 153, 0.72)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.75, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (secKey === 'humor') {
        const colors = ['#FF4D6D', '#FFD166', '#39FF14', '#00F5FF', '#C084FC'];
        particles.forEach((p, idx) => {
          p.y += 1.15;
          p.x += Math.sin(t * 2.5 + p.phase) * 0.9;
          if (p.y > h) { p.y = -6; p.x = Math.random() * w; }
          ctx.fillStyle = colors[idx % colors.length];
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r + beat * 1.2, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.strokeStyle = '#FF4D6D';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(cx, cy - 4, 34 + beat * 4, 0.18 * Math.PI, 0.82 * Math.PI);
        ctx.stroke();
      } else if (secKey === 'sad') {
        if (file.includes('evan')) {
          for (let s = -1; s <= 1; s += 2) {
            ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
            ctx.strokeStyle = '#7DD3FC';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.ellipse(cx + s * 22, cy - 8, 20, 12 + Math.sin(t * 7) * 5, s * 0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
          ctx.font = 'bold 12px monospace';
          ctx.fillStyle = 'rgba(186, 230, 253, 0.8)';
          ctx.fillText('2004 ↺ 1991', cx - 38, cy + 36);
        } else if (file.includes('kaplya')) {
          const dropY = cy - 46 + ((t * 48) % 68);
          ctx.fillStyle = '#38BDF8';
          ctx.beginPath();
          ctx.arc(cx, dropY, 4.5, 0, Math.PI * 2);
          ctx.fill();

          const r = 10 + ((t * 42) % 64);
          ctx.strokeStyle = `rgba(255, 209, 102, ${(1 - r / 74).toFixed(2)})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy + 28, r, 0, Math.PI * 2);
          ctx.stroke();
        } else if (file.includes('lesnoy')) {
          ctx.strokeStyle = 'rgba(125, 211, 252, 0.45)';
          ctx.lineWidth = 2;
          for (let i = 0; i < 7; i++) {
            const tx = ((i * 58 - t * 65) % (w + 60) + (w + 60)) % (w + 60) - 30;
            ctx.beginPath();
            ctx.moveTo(tx, 10);
            ctx.lineTo(tx, h - 10);
            ctx.stroke();
          }
          ctx.fillStyle = '#39FF14';
          ctx.beginPath();
          ctx.arc(cx - 12, cy - 12, 3, 0, Math.PI * 2);
          ctx.arc(cx + 12, cy - 12, 3, 0, Math.PI * 2);
          ctx.fill();
        } else if (file.includes('shepot')) {
          ctx.fillStyle = 'rgba(255, 243, 176, 0.14)';
          ctx.beginPath();
          ctx.moveTo(cx - 8, h - 18);
          ctx.lineTo(cx - 68, 18);
          ctx.lineTo(cx + 68, 18);
          ctx.lineTo(cx + 8, h - 18);
          ctx.closePath();
          ctx.fill();

          particles.slice(0, 22).forEach(p => {
            p.x += Math.sin(t * 1.5 + p.phase) * 0.7;
            ctx.fillStyle = 'rgba(186, 230, 253, 0.35)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * 1.8, 0, Math.PI * 2);
            ctx.fill();
          });
        } else if (file.includes('true-no')) {
          ctx.strokeStyle = '#FFD166';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(cx - 56, cy + 16);
          ctx.quadraticCurveTo(cx, cy - 30 - beat * 12, cx + 56, cy + 16);
          ctx.stroke();

          ctx.fillStyle = '#38BDF8';
          ctx.beginPath();
          ctx.arc(cx, cy + 22, 6 + beat * 4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          for (let c = 0; c < 3; c++) {
            const r = 20 + c * 18 - ((t * 18) % 18);
            ctx.strokeStyle = 'rgba(255, 209, 102, 0.55)';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(cx, cy, Math.max(4, r), 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.font = 'bold 14px monospace';
          ctx.fillStyle = '#FFE599';
          ctx.fillText('1995 ◄◄', cx - 32, cy + 5);
        }
      } else if (secKey === 'books') {
        const flap = Math.sin(t * 2.2) * 10;
        ctx.strokeStyle = '#34D399';
        ctx.fillStyle = 'rgba(52, 211, 153, 0.16)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy + 28);
        ctx.quadraticCurveTo(cx - 34, cy + 14 - flap, cx - 64, cy + 22 - flap);
        ctx.lineTo(cx - 64, cy - 26 - flap);
        ctx.quadraticCurveTo(cx - 34, cy - 34 - flap, cx, cy - 20);
        ctx.quadraticCurveTo(cx + 34, cy - 34 - flap, cx + 64, cy - 26 - flap);
        ctx.lineTo(cx + 64, cy + 22 - flap);
        ctx.quadraticCurveTo(cx + 34, cy + 14 - flap, cx, cy + 28);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.font = 'bold 14px serif';
        particles.slice(0, 14).forEach((p, idx) => {
          p.y += p.vy * 0.7;
          if (p.y < 14) { p.y = cy; p.x = cx + (Math.random() - 0.5) * 90; }
          ctx.fillStyle = 'rgba(167, 243, 208, 0.8)';
          ctx.fillText(glyphs[idx % glyphs.length], p.x, p.y);
        });
      } else if (secKey === 'pereskaz') {
        const r = 34 + beat * 8;
        const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, r * 1.4);
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.35, '#00F5D4');
        grad.addColorStop(0.75, 'rgba(0, 245, 212, 0.25)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.4, 0, Math.PI * 2);
        ctx.fill();

        for (let k = 0; k < 3; k++) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(t * (0.9 + k * 0.35) + k);
          ctx.strokeStyle = k % 2 === 0 ? '#00F5D4' : '#38BDF8';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(0, 0, r + 14, (r + 14) * 0.38, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      } else {
        const colors = ['#FB923C', '#FFD166', '#00F5FF', '#C084FC', '#39FF14'];
        for (let ring = 1; ring <= 3; ring++) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(t * (ring % 2 === 0 ? -1.1 : 1.3));
          ctx.strokeStyle = colors[ring];
          ctx.lineWidth = 1.8;
          ctx.setLineDash([12, 8]);
          ctx.beginPath();
          ctx.arc(0, 0, ring * 22 + beat * 5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        particles.slice(0, 24).forEach((p, idx) => {
          const ang = t * 1.8 + idx * 0.5;
          const dist = 14 + (idx * 2.5);
          ctx.fillStyle = colors[idx % colors.length];
          ctx.beginPath();
          ctx.arc(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist, 2.4, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  function renderMixTrackCard(sec, tracks, index) {
    clearStage(true);
    stopCardMedia();
    muteRadioForExternalMedia();

    const total = tracks.length;
    const safeIdx = ((index % total) + total) % total;
    const track = tracks[safeIdx];

    const header = el('div', 'playlist-header');
    header.style.marginBottom = '2px';
    const backBtn = el('button', 'playlist-back-btn', `← ${sec.title}`);
    backBtn.addEventListener('click', () => {
      stopCardMedia();
      renderMixView();
    });
    const crumb = el('span', 'playlist-breadcrumb', `Выпуск ${safeIdx + 1} из ${total}`);
    header.append(backBtn, crumb);

    const view = el('div', 'track-stage-view');

    const sceneCanvas = document.createElement('canvas');
    sceneCanvas.className = 'track-element-canvas';
    sceneCanvas.width = 480;
    sceneCanvas.height = 280;
    view.appendChild(sceneCanvas);

    const card = el('div', 'nixie-player-card');

    const titleEl = el('div', 'nixie-title', track.title || `Выпуск #${safeIdx + 1}`);
    titleEl.style.color = '#FFFFFF';
    titleEl.style.textShadow = `0 2px 10px #000, 0 0 12px ${sec.glow}`;

    const audioEl = document.createElement('audio');
    audioEl.id = 'mix-audio-player';
    audioEl.src = track.fullAudioUrl;
    audioEl.preload = 'metadata';
    audioEl.style.display = 'none';
    audioEl.addEventListener('play', muteRadioForExternalMedia);

    const controlsRow = el('div', 'nixie-controls-row');
    const playBtn = el('button', 'nixie-play-btn', '▶');
    playBtn.style.borderColor = sec.border;
    playBtn.style.background = `radial-gradient(circle at 35% 35%, ${sec.color}, rgba(10, 14, 28, 0.85))`;
    playBtn.style.boxShadow = `0 0 14px ${sec.glow}`;
    playBtn.style.color = '#FFFFFF';

    const progCol = el('div', 'nixie-progress-col');
    const barBg = el('div', 'nixie-bar-bg');
    const barFill = el('div', 'nixie-bar-fill');
    barFill.style.background = `linear-gradient(90deg, ${sec.border}, #FFFFFF)`;
    barFill.style.boxShadow = `0 0 10px ${sec.glow}`;
    barBg.appendChild(barFill);

    const timeRow = el('div', 'nixie-time-row');
    const curLamp = el('span', '', '00:00');
    curLamp.style.cssText = 'font-size:0.75rem;color:#CBD5E1;font-variant-numeric:tabular-nums;text-shadow:0 1px 6px #000;';
    const totLamp = el('span', '', track.duration || '00:00');
    totLamp.style.cssText = 'font-size:0.75rem;color:#CBD5E1;font-variant-numeric:tabular-nums;text-shadow:0 1px 6px #000;';
    timeRow.append(curLamp, totLamp);

    progCol.append(barBg, timeRow);
    controlsRow.append(audioEl, playBtn, progCol);
    card.append(titleEl, controlsRow);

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
      renderMixTrackCard(sec, tracks, safeIdx + 1);
      const nextAudio = document.getElementById('mix-audio-player');
      if (nextAudio) nextAudio.play().catch(() => {});
    });

    const factText = (track.fact || '').trim();
    if (factText) {
      const factEl = el('div', 'nixie-fact', factText);
      card.appendChild(factEl);
    }

    const shareUrl = `${window.location.origin}${window.location.pathname}?mix=${encodeURIComponent(sec.key)}&item=${safeIdx + 1}`;
    const navRow = el('div', 'card-nav-row');
    navRow.style.cssText = 'display:flex;gap:6px;width:100%;margin-top:2px;';

    const glassBtn = 'flex:1;padding:8px 8px;border-radius:12px;border:1px solid rgba(255,255,255,0.16);background:rgba(255,255,255,0.08);backdrop-filter:blur(8px);color:#F4F7FB;font-size:0.78rem;font-weight:700;cursor:pointer;text-align:center;';

    const prevBtn = el('button', '', '← Пред.');
    const shareBtn = el('button', '', 'Поделиться');
    const nextBtn = el('button', '', 'След. →');
    prevBtn.type = 'button';
    shareBtn.type = 'button';
    nextBtn.type = 'button';

    prevBtn.style.cssText = glassBtn;
    shareBtn.style.cssText = glassBtn + `border-color:${sec.border};`;
    nextBtn.style.cssText = glassBtn;

    shareBtn.addEventListener('click', async () => {
      if (navigator.share) {
        try {
          await navigator.share({
            title: `BORA FM · ${track.title}`,
            text: `Послушай «${track.title}» на BORA FM:`,
            url: shareUrl
          });
          return;
        } catch (_) {}
      }
      try {
        await navigator.clipboard?.writeText(shareUrl);
      } catch (_) {}
      shareBtn.textContent = 'Скопировано ✓';
      setTimeout(() => { shareBtn.textContent = 'Поделиться'; }, 2000);
    });

    const switchTrack = (nextIndex) => {
      const wasPlaying = !audioEl.paused;
      stopCardMedia();
      renderMixTrackCard(sec, tracks, nextIndex);
      if (wasPlaying) {
        const nextAudio = document.getElementById('mix-audio-player');
        if (nextAudio) nextAudio.play().catch(() => {});
      }
    };

    prevBtn.addEventListener('click', () => switchTrack(safeIdx - 1));
    nextBtn.addEventListener('click', () => switchTrack(safeIdx + 1));

    navRow.append(prevBtn, shareBtn, nextBtn);
    card.appendChild(navRow);

    view.appendChild(card);
    stageContent.append(header, view);

    mountMixSectionScene(sceneCanvas, sec.key, track, audioEl);

    try {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', `?mix=${encodeURIComponent(sec.key)}&item=${safeIdx + 1}`);
      }
    } catch (_) {}
  }
  function createMixArtifactIcon(key, border, glow) {
    const svgNS = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 64 64');
    svg.setAttribute('style', `width:52px;height:52px;overflow:visible;filter:drop-shadow(0 0 11px ${glow}) drop-shadow(0 0 2px #FFFFFF);`);

    const make = (tag, attrs) => {
      const node = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
      return node;
    };

    if (key === 'stories') {
      svg.append(
        make('circle', { cx: '32', cy: '32', r: '22', fill: 'rgba(255,209,102,0.16)', stroke: border, 'stroke-width': '2.4' }),
        make('circle', { cx: '32', cy: '32', r: '16', fill: 'none', stroke: '#FFF3B0', 'stroke-width': '1.2', 'stroke-dasharray': '3 3' }),
        make('path', { d: 'M32 19 V32 L41 37', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '2.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
        make('circle', { cx: '32', cy: '32', r: '2.5', fill: border })
      );
    } else if (key === 'humor') {
      svg.append(
        make('circle', { cx: '32', cy: '32', r: '21', fill: 'rgba(255,77,109,0.18)', stroke: border, 'stroke-width': '2.4' }),
        make('path', { d: 'M27 25 A5.5 5.5 0 1 1 36 29.5 C33.5 31.5 32 33 32 36', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '2.8', 'stroke-linecap': 'round' }),
        make('circle', { cx: '32', cy: '42', r: '2.2', fill: '#FFD166' }),
        make('path', { d: 'M48 13 L49.5 16.5 L53 18 L49.5 19.5 L48 23 L46.5 19.5 L43 18 L46.5 16.5 Z', fill: '#FFE599' })
      );
    } else if (key === 'sad') {
      svg.append(
        make('path', { d: 'M32 12 C32 12 46 27 46 37 A14 14 0 0 1 18 37 C18 27 32 12 32 12 Z', fill: 'rgba(56,189,248,0.22)', stroke: border, 'stroke-width': '2.4', 'stroke-linejoin': 'round' }),
        make('path', { d: 'M25 36 A7 7 0 0 0 31 44', fill: 'none', stroke: '#E0F2FE', 'stroke-width': '2', 'stroke-linecap': 'round' })
      );
    } else if (key === 'mix') {
      svg.append(
        make('path', { d: 'M14 27 L32 16 L50 27 L32 38 Z', fill: 'rgba(192,132,252,0.22)', stroke: border, 'stroke-width': '2.3', 'stroke-linejoin': 'round' }),
        make('path', { d: 'M14 37 L32 48 L50 37', fill: 'none', stroke: '#E9D5FF', 'stroke-width': '2.3', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
        make('circle', { cx: '32', cy: '27', r: '3', fill: '#FFFFFF' })
      );
    } else if (key === 'books') {
      svg.append(
        make('path', { d: 'M32 45 C25 41 18 41 12 44 V20 C18 17 25 17 32 21 C39 17 46 17 52 20 V44 C46 41 39 41 32 45 Z', fill: 'rgba(52,211,153,0.2)', stroke: border, 'stroke-width': '2.3', 'stroke-linejoin': 'round' }),
        make('line', { x1: '32', y1: '21', x2: '32', y2: '45', stroke: '#A7F3D0', 'stroke-width': '2' })
      );
    } else if (key === 'pereskaz') {
      svg.append(
        make('path', { d: 'M32 10 L36.5 27.5 L54 32 L36.5 36.5 L32 54 L27.5 36.5 L10 32 L27.5 27.5 Z', fill: 'rgba(0,245,212,0.22)', stroke: border, 'stroke-width': '2.2', 'stroke-linejoin': 'round' }),
        make('circle', { cx: '32', cy: '32', r: '4', fill: '#FFFFFF' })
      );
    } else {
      svg.append(
        make('ellipse', { cx: '32', cy: '32', rx: '22', ry: '10', transform: 'rotate(-28 32 32)', fill: 'none', stroke: border, 'stroke-width': '2.2' }),
        make('ellipse', { cx: '32', cy: '32', rx: '22', ry: '10', transform: 'rotate(28 32 32)', fill: 'none', stroke: '#FED7AA', 'stroke-width': '2.2' }),
        make('circle', { cx: '32', cy: '32', r: '5.5', fill: '#FFFFFF', stroke: border, 'stroke-width': '2' })
      );
    }

    return svg;
  }

  function renderMixView() {
    clearStage();
    const activeSec = MIX_SECTIONS.find(s => s.key === state.mix.sectionKey);

    if (!activeSec) {
      setStageLock(true);
      const wrap = el('div', '');
      wrap.style.cssText = 'flex:1;height:100%;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:4px 0;';

      const crumb = el('div', 'playlist-breadcrumb', 'Микс • Выберите формат');
      crumb.style.textAlign = 'center';

      const grid = el('div', '');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(2, 1fr);gap:8px 10px;justify-items:center;align-items:center;';

      MIX_SECTIONS.forEach((sec, idx) => {
        const isLastSingle = idx === MIX_SECTIONS.length - 1 && MIX_SECTIONS.length % 2 === 1;
        const btn = el('button', 'mix-artifact-btn');
        btn.type = 'button';
        const delay = (idx * 0.35).toFixed(2);
        btn.style.cssText = [
          isLastSingle ? 'grid-column: 1 / -1; width: 48%' : 'width: 100%',
          'padding: 6px 4px',
          'border: none',
          'background: transparent',
          'box-shadow: none',
          'color: #F4F7FB',
          'font-family: inherit',
          'cursor: pointer',
          'display: flex',
          'flex-direction: column',
          'align-items: center',
          'justify-content: center',
          'gap: 3px',
          `animation: boraArtifactFloat 3.4s ease-in-out ${delay}s infinite`
        ].join(';');

        const iconSvg = createMixArtifactIcon(sec.key, sec.border, sec.glow);
        const titleSpan = el('span', '', sec.title);
        titleSpan.style.cssText = sec.comingSoon
          ? `font-size:1.3rem;font-weight:900;line-height:1;color:${sec.border};text-shadow:0 0 12px ${sec.glow};`
          : 'font-size:0.9rem;font-weight:800;letter-spacing:0.03em;text-align:center;text-shadow:0 2px 8px #000;';

        btn.append(iconSvg, titleSpan);

        if (sec.sub) {
          const subSpan = el('span', '', sec.sub);
          subSpan.style.cssText = `font-size:0.68rem;font-weight:700;color:${sec.border};opacity:0.9;text-shadow:0 1px 6px #000;`;
          btn.appendChild(subSpan);
        }

        btn.addEventListener('click', () => {
          flyIntoTarget(iconSvg, () => {
            if (sec.comingSoon) {
              state.mix.sectionKey = sec.key;
              state.currentTheme = sec.theme || 'humor';
              renderMixView();
              return;
            }
            openMixSection(sec);
          });
        });

        grid.appendChild(btn);
      });

      wrap.append(crumb, grid);
      stageContent.appendChild(wrap);
      return;
    }

    const header = el('div', 'playlist-header');
    const backBtn = el('button', 'playlist-back-btn', '← Микс');
    backBtn.addEventListener('click', () => {
      state.mix.sectionKey = null;
      state.currentTheme = 'cosmos';
      renderMixView();
    });
    const crumb = el('span', 'playlist-breadcrumb', activeSec.title);
    header.append(backBtn, crumb);

    if (activeSec.comingSoon) {
      const box = el('div', 'stub-box');
      box.style.borderColor = activeSec.border;
      box.append(
        el('h2', '', 'Раздел готовится к эфиру'),
        el('p', '', 'Здесь совсем скоро появится новый авторский формат Bora FM.')
      );
      stageContent.append(header, box);
      return;
    }

    const tracks = state.mix.cache[activeSec.key] || [];
    if (!tracks.length) {
      const box = el('div', 'stub-box');
      box.append(
        el('h2', '', activeSec.title),
        el('p', '', `Раздел «${activeSec.title}» наполняется. Скоро здесь появятся выпуски (${activeSec.file}).`)
      );
      stageContent.append(header, box);
      return;
    }

    const list = el('div', 'score-list');
    tracks.forEach((track, idx) => {
      const row = el('button', 'score-row');
      const num = el('span', 'score-num', String(idx + 1).padStart(2, '0'));
      const info = el('div', 'score-info');
      const tTitle = el('div', 'score-title', track.title || `Выпуск #${idx + 1}`);
      const tMeta = el('div', 'staff-node-meta', `${track.year || activeSec.title} • ${track.genre || 'Bora FM'}`);
      info.append(tTitle, tMeta);
      const dur = el('span', 'score-dur', track.duration || '');

      row.append(num, info, dur);
      row.addEventListener('click', () => {
        flyIntoTarget(row, () => {
          renderMixTrackCard(activeSec, tracks, idx);
        });
      });

      list.appendChild(row);
    });

    stageContent.append(header, list);
  }

  /* ========================================================================
     ЕДИНЫЙ ЖИВОЙ КОСМОС СО ЗВЁЗДАМИ, МЕТЕОРИТАМИ И ГИПЕРПРЫЖКАМИ
     ======================================================================== */
  function initInfinityCanvases() {
    const outerCanvas = document.getElementById('outer-bg-canvas');
    const innerCanvas = document.getElementById('infinity-canvas');
    const canvases = [outerCanvas, innerCanvas].filter(Boolean);
    if (!canvases.length) return;

    const paletteMap = {
      cosmos:  { top: [4, 7, 18],   bottom: [11, 25, 56],  accent: [120, 175, 255] },
      sky:     { top: [5, 11, 28],  bottom: [16, 40, 86],  accent: [145, 200, 255] },
      horizon: { top: [6, 12, 32],  bottom: [20, 48, 98],  accent: [245, 176, 65]  },
      earth:   { top: [5, 10, 24],  bottom: [14, 34, 74],  accent: [95, 195, 175]  },
      humor:   { top: [18, 6, 26],  bottom: [48, 12, 54],  accent: [255, 77, 109]  },
      books:   { top: [5, 16, 22],  bottom: [12, 44, 52],  accent: [52, 211, 153]  },
      pereskaz:{ top: [4, 15, 28],  bottom: [10, 42, 68],  accent: [0, 245, 212]   },
      kotel:   { top: [16, 9, 26],  bottom: [44, 22, 52],  accent: [251, 146, 60]  }
    };

    const currentColor = {
      top: [4, 7, 18],
      bottom: [11, 25, 56],
      accent: [120, 175, 255]
    };

    const stars = Array.from({ length: 130 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + (i % 4) * 0.45,
      speed: 0.004 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      tint: i % 5 === 0 ? 'rgba(0,245,255,' : (i % 7 === 0 ? 'rgba(255,209,102,' : 'rgba(232,238,245,')
    }));

    const meteors = [];
    let nextMeteorAt = performance.now() + 2600;

    function resizeCanvases() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvases.forEach(c => {
        const rect = c.getBoundingClientRect();
        c.width = Math.max(1, Math.floor(rect.width * dpr));
        c.height = Math.max(1, Math.floor(rect.height * dpr));
      });
    }

    resizeCanvases();
    window.addEventListener('resize', resizeCanvases);

    let lastTime = performance.now();

    function drawFrame(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      if (state.warpBoost > 0) {
        state.warpBoost = Math.max(0, state.warpBoost - dt * 0.72);
      }

      const target = paletteMap[state.currentTheme] || paletteMap.cosmos;
      for (let i = 0; i < 3; i++) {
        currentColor.top[i] += (target.top[i] - currentColor.top[i]) * dt * 1.6;
        currentColor.bottom[i] += (target.bottom[i] - currentColor.bottom[i]) * dt * 1.6;
        currentColor.accent[i] += (target.accent[i] - currentColor.accent[i]) * dt * 1.6;
      }

      if (now >= nextMeteorAt) {
        meteors.push({
          x: 0.15 + Math.random() * 0.85,
          y: -0.05,
          vx: -(0.32 + Math.random() * 0.25),
          vy: 0.45 + Math.random() * 0.3,
          len: 55 + Math.random() * 55,
          life: 1
        });
        nextMeteorAt = now + 4200 + Math.random() * 5500;
      }

      for (let m = meteors.length - 1; m >= 0; m--) {
        const met = meteors[m];
        met.x += met.vx * dt;
        met.y += met.vy * dt;
        met.life -= dt * 0.65;
        if (met.life <= 0 || met.y > 1.15 || met.x < -0.15) {
          meteors.splice(m, 1);
        }
      }

      const topRgb = currentColor.top.map(Math.round).join(',');
      const botRgb = currentColor.bottom.map(Math.round).join(',');
      const accRgb = currentColor.accent.map(Math.round).join(',');

      canvases.forEach((c) => {
        const ctx = c.getContext('2d');
        const w = c.width;
        const h = c.height;
        const cx = w * 0.5;
        const cy = h * 0.5;

        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, `rgb(${topRgb})`);
        grad.addColorStop(1, `rgb(${botRgb})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        const glowX = w * (0.5 + Math.sin(t * 0.22) * 0.14);
        const glowY = h * (0.42 + Math.cos(t * 0.18) * 0.1);
        const rad = ctx.createRadialGradient(glowX, glowY, 10, glowX, glowY, Math.max(w, h) * 0.68);
        rad.addColorStop(0, `rgba(${accRgb}, 0.16)`);
        rad.addColorStop(1, `rgba(${accRgb}, 0)`);
        ctx.fillStyle = rad;
        ctx.fillRect(0, 0, w, h);

        // Звёзды (при гиперпрыжке вытягиваются в лучи от центра!)
        const warp = state.warpBoost;
        stars.forEach(s => {
          s.y = (s.y + s.speed * dt * (1 + warp * 14)) % 1;
          const sx = s.x * w;
          const sy = s.y * h;
          const alpha = 0.28 + 0.62 * (0.5 + 0.5 * Math.sin(t * 2.2 + s.phase));

          if (warp > 0.05) {
            const dx = sx - cx;
            const dy = sy - cy;
            const dist = Math.hypot(dx, dy) || 1;
            const streak = warp * 38 * (dist / Math.max(w, h));
            ctx.strokeStyle = `${s.tint}${(alpha * 0.9).toFixed(2)})`;
            ctx.lineWidth = s.r * 1.4;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx + (dx / dist) * streak, sy + (dy / dist) * streak);
            ctx.stroke();
          } else {
            ctx.fillStyle = `${s.tint}${alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        // Падающие метеориты
        meteors.forEach(met => {
          const mx = met.x * w;
          const my = met.y * h;
          const tailX = mx - met.vx * met.len * 2.4;
          const tailY = my - met.vy * met.len * 2.4;
          const mg = ctx.createLinearGradient(mx, my, tailX, tailY);
          mg.addColorStop(0, `rgba(255, 255, 255, ${met.life.toFixed(2)})`);
          mg.addColorStop(0.35, `rgba(0, 245, 255, ${(met.life * 0.65).toFixed(2)})`);
          mg.addColorStop(1, 'rgba(0, 245, 255, 0)');
          ctx.strokeStyle = mg;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(mx, my);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
        });
      });

      requestAnimationFrame(drawFrame);
    }

    requestAnimationFrame(drawFrame);
  }
  /* ========================================================================
     ОБНОВЛЕНИЕ ИКОНОК НАВИГАЦИИ, МИРОВЫЕ ЧАСЫ И РАБОЧИЙ РОУТЕР ССЫЛОК
     ======================================================================== */
    function upgradeNavIconsAndChat() {
    const appShell = document.getElementById('app') || document.querySelector('.app-shell');
    const topBar = document.querySelector('.top-bar');
    const centerStage = document.querySelector('.center-stage');
    const bottomDock = document.querySelector('.bottom-dock');
    if (!appShell || !topBar || !centerStage || !bottomDock) return;

    const brandContainer = topBar.querySelector('.brand-center') || topBar.querySelector('.brand-title');
    if (brandContainer && !brandContainer.querySelector('.bora-logo-lockup')) {
      brandContainer.textContent = '';
      const lockup = el('div', 'bora-logo-lockup');
      lockup.append(
        el('span', 'bora-logo-main', 'Bora-fm'),
        el('span', 'bora-logo-ru', '.ru')
      );
      const sub = el('div', 'bora-logo-sub', 'Самые первые в истории');
      brandContainer.append(lockup, sub);
    }

    function makeCosmicBodyVisual(item) {
      const wrap = document.createElement('div');
      wrap.className = 'cb-orb';
      wrap.style.cssText = 'position:relative;width:32px;height:32px;display:flex;align-items:center;justify-content:center;transition:transform 0.25s ease;';

      if (item.kind === 'meteor') {
        const svgNS = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 40 40');
        svg.style.cssText = 'width:32px;height:32px;overflow:visible;filter:drop-shadow(0 0 8px #39FF14);';
        const tail = document.createElementNS(svgNS, 'path');
        tail.setAttribute('d', 'M28 8 L14 22 L18 26 L32 12 Z');
        tail.setAttribute('fill', 'rgba(57,255,20,0.45)');
        const spark = document.createElementNS(svgNS, 'path');
        spark.setAttribute('d', 'M34 6 L20 20');
        spark.setAttribute('stroke', '#AEFF80');
        spark.setAttribute('stroke-width', '2');
        spark.setAttribute('stroke-linecap', 'round');
        const head = document.createElementNS(svgNS, 'circle');
        head.setAttribute('cx', '14');
        head.setAttribute('cy', '26');
        head.setAttribute('r', '6.5');
        head.setAttribute('fill', '#39FF14');
        head.setAttribute('stroke', '#FFFFFF');
        head.setAttribute('stroke-width', '1.4');
        svg.append(tail, spark, head);
        wrap.appendChild(svg);
        return wrap;
      }

      if (item.kind === 'satellite') {
        const svgNS = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 40 40');
        svg.style.cssText = 'width:32px;height:32px;overflow:visible;filter:drop-shadow(0 0 8px #FF9F1C);';
        const make = (t, a) => {
          const n = document.createElementNS(svgNS, t);
          Object.entries(a).forEach(([k, v]) => n.setAttribute(k, v));
          return n;
        };
        svg.append(
          make('rect', { x: '4', y: '14', width: '9', height: '12', rx: '2', fill: 'rgba(0,245,255,0.35)', stroke: '#00F5FF', 'stroke-width': '1.6' }),
          make('rect', { x: '27', y: '14', width: '9', height: '12', rx: '2', fill: 'rgba(0,245,255,0.35)', stroke: '#00F5FF', 'stroke-width': '1.6' }),
          make('rect', { x: '15', y: '12', width: '10', height: '16', rx: '3', fill: '#FFD166', stroke: '#FFFFFF', 'stroke-width': '1.4' }),
          make('path', { d: 'M16 32 A6 6 0 0 0 24 32', fill: 'none', stroke: '#FF9F1C', 'stroke-width': '1.8', 'stroke-linecap': 'round' })
        );
        wrap.appendChild(svg);
        return wrap;
      }

      const orb = document.createElement('div');
      orb.style.cssText = [
        'position:relative',
        'width:26px',
        'height:26px',
        'border-radius:50%',
        `background:radial-gradient(circle at 30% 28%, #FFFFFF 0%, ${item.c1} 38%, ${item.c2} 86%, #030612 100%)`,
        `box-shadow:0 0 11px ${item.c1}aa, inset -3px -4px 7px rgba(0,0,0,0.65)`
      ].join(';');

      if (item.ring) {
        const ring = document.createElement('div');
        ring.style.cssText = [
          'position:absolute',
          'left:50%',
          'top:50%',
          'width:38px',
          'height:11px',
          'transform:translate(-50%, -50%) rotate(-24deg)',
          'border-radius:50%',
          `border:1.4px solid ${item.c1}`,
          `box-shadow:0 0 6px ${item.c1}88`,
          'pointer-events:none'
        ].join(';');
        orb.appendChild(ring);
      }

      wrap.appendChild(orb);
      return wrap;
    }

    function createCosmicBtn(item) {
      const btn = el('button', 'cosmic-body-btn');
      btn.type = 'button';
      btn.dataset.view = item.view;
      const orbEl = makeCosmicBodyVisual(item);
      const lbl = el('span', 'cb-label', item.label);
      btn.append(orbEl, lbl);

      btn.addEventListener('click', () => {
        stopCardMedia();
        if (item.view === 'playlist') {
          state.selectedExtraKey = null;
          state.playlistStep = 'eras';
        }
        if (state.activeView === item.view) {
          switchView(item.view);
        } else {
          flyIntoTarget(orbEl, () => switchView(item.view));
        }
        setTimeout(() => {
          const cur = state.activeView === 'shara' ? 'mix' : state.activeView;
          document.querySelectorAll('.cosmic-body-btn').forEach(b => b.classList.toggle('active', b.dataset.view === cur));
        }, 1500);
      });
      return btn;
    }

    if (!document.getElementById('cosmic-nav-top')) {
      const topNav = el('div', 'cosmic-nav-top');
      topNav.id = 'cosmic-nav-top';
      const TOP_4 = [
        { view: 'radio',    label: 'Эфир',    kind: 'planet',    c1: '#00F5FF', c2: '#0284C7', ring: true  },
        { view: 'playlist', label: 'Хроники', kind: 'planet',    c1: '#FFD166', c2: '#B45309', ring: false },
        { view: 'know',     label: 'Знай',    kind: 'meteor' },
        { view: 'links',    label: 'Связь',   kind: 'satellite' }
      ];
      TOP_4.forEach(item => topNav.appendChild(createCosmicBtn(item)));
      appShell.insertBefore(topNav, centerStage);
    }

    if (!document.getElementById('cosmic-nav-bottom')) {
      const botNav = el('div', 'cosmic-nav-bottom');
      botNav.id = 'cosmic-nav-bottom';
      const BOTTOM_5 = [
        { view: 'games', label: 'Игры',  kind: 'planet', c1: '#39FF14', c2: '#065F46', ring: true  },
        { view: 'sound', label: 'Звук',  kind: 'planet', c1: '#FF4D6D', c2: '#881337', ring: false },
        { view: 'media', label: 'Медиа', kind: 'planet', c1: '#C084FC', c2: '#4C1D95', ring: true  },
        { view: 'mix',   label: 'Микс',  kind: 'planet', c1: '#FB923C', c2: '#7C2D12', ring: false },
        { view: 'chat',  label: 'Чат',   kind: 'planet', c1: '#38BDF8', c2: '#0E7490', ring: true  }
      ];
      BOTTOM_5.forEach(item => botNav.appendChild(createCosmicBtn(item)));
      bottomDock.insertBefore(botNav, bottomDock.firstChild);
    }

    document.querySelectorAll('.cosmic-body-btn').forEach(b => b.classList.toggle('active', b.dataset.view === 'radio'));
  }


         
  /* ========================================================================
     СЕКРЕТНЫЙ АДМИН-РЕЖИМ (FARO SHUFFLE 74 + 74 + РЕЖИМ АВТОРА В ЧАТЕ)
     ======================================================================== */
  function openAdminModal() {
    if (document.querySelector('.admin-modal')) return;

    const modal = el('div', 'admin-modal');
    const title = el('h3', '', 'Админ-панель BORA FM • Эфир и Чат');
    const desc = el(
      'p',
      'staff-node-meta',
      'Faro Shuffle делит каталог пополам и перетасовывает 1 через 1. Статус «Автор» позволяет публиковать новости и удалять сообщения в чате.'
    );

    const controls = el('div', 'admin-controls');
    const btnShuffle = el('button', 'admin-btn', 'Faro Shuffle (1 через 1)');
    const btnReset = el('button', 'admin-btn', 'Сброс в хронологию');
    const btnAuthor = el('button', 'admin-btn', isChatAuthorMode ? 'Чат: Автор ВКЛ ★' : 'Чат: Режим Автора');
    const btnClose = el('button', 'admin-btn', 'Закрыть');

    if (isChatAuthorMode) {
      btnAuthor.style.borderColor = '#FFD166';
      btnAuthor.style.color = '#FFD166';
    }

    const output = el('textarea', 'admin-output');
    output.readOnly = true;

    function updateOutputText() {
      output.value = JSON.stringify(
        state.broadcastOrder.map((t, i) => `${i + 1}. [${t.year || ''}] ${t.title} (${t.audioUrl})`),
        null,
        2
      );
    }

    btnShuffle.addEventListener('click', () => {
      const list = [...state.broadcastOrder];
      const half = Math.ceil(list.length / 2);
      const firstHalf = list.slice(0, half);
      const secondHalf = list.slice(half);
      const interleaved = [];

      for (let i = 0; i < half; i++) {
        if (firstHalf[i]) interleaved.push(firstHalf[i]);
        if (secondHalf[i]) interleaved.push(secondHalf[i]);
      }

      state.broadcastOrder = interleaved;
      localStorage.setItem('bora_broadcast_order', JSON.stringify(interleaved.map(t => t.audioUrl)));
      updateOutputText();
      syncRadioStream(true);
      ;
    });

    btnReset.addEventListener('click', () => {
      localStorage.removeItem('bora_broadcast_order');
      state.broadcastOrder = buildDefaultBroadcastOrder(state.allTracks, state.extraTracks);
      updateOutputText();
      syncRadioStream(true);
      updateRadioUI();
    });

    btnAuthor.addEventListener('click', () => {
      isChatAuthorMode = !isChatAuthorMode;
      btnAuthor.textContent = isChatAuthorMode ? 'Чат: Автор ВКЛ ★' : 'Чат: Режим Автора';
      btnAuthor.style.borderColor = isChatAuthorMode ? '#FFD166' : 'rgba(245, 176, 65, 0.7)';
      btnAuthor.style.color = isChatAuthorMode ? '#FFD166' : 'var(--text-main)';
      if (state.activeView === 'chat') {
        renderChatView(false);
      }
    });

    btnClose.addEventListener('click', () => modal.remove());

    controls.append(btnShuffle, btnReset, btnAuthor, btnClose);
    modal.append(title, desc, controls, output);
    updateOutputText();

    const centerStage = document.querySelector('.center-stage') || stageContent;
    centerStage.appendChild(modal);
  }

  /* ========================================================================
     МИРОВЫЕ ЧАСЫ ПО МОСКВЕ (4 КРУГА, ВНУТРИ — ЗЕМЛЯ)
     ======================================================================== */
  function initMoscowWorldClock() {
    const dock = document.querySelector('.bottom-dock');
    if (!dock || document.getElementById('bora-msk-clock')) return;

    const svgNS = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');
    const createSvgEl = (tag, attrs = {}) => {
      const node = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
      return node;
    };

    const wrap = document.createElement('div');
    wrap.id = 'bora-msk-clock';
    wrap.className = 'bora-msk-clock';
    wrap.setAttribute('aria-label', 'Мировое время по Москве');

    const svg = createSvgEl('svg', { viewBox: '0 0 120 120' });
    const defs = createSvgEl('defs');

    const earthGrad = createSvgEl('radialGradient', { id: 'boraEarthGrad', cx: '38%', cy: '32%', r: '68%' });
    earthGrad.append(
      createSvgEl('stop', { offset: '0%', 'stop-color': '#5CE1E6' }),
      createSvgEl('stop', { offset: '45%', 'stop-color': '#1D6FA5' }),
      createSvgEl('stop', { offset: '85%', 'stop-color': '#0B2B5B' }),
      createSvgEl('stop', { offset: '100%', 'stop-color': '#05122B' })
    );

    const earthClip = createSvgEl('clipPath', { id: 'boraEarthClip' });
    earthClip.append(createSvgEl('circle', { cx: '60', cy: '60', r: '18' }));

    defs.append(earthGrad, earthClip);
    svg.append(defs);

    const secArc = createSvgEl('circle', {
      cx: '60', cy: '60', r: '55',
      fill: 'none', stroke: '#39FF14', 'stroke-width': '2.6',
      'stroke-linecap': 'round',
      transform: 'rotate(-90 60 60)'
    });

    const minArc = createSvgEl('circle', {
      cx: '60', cy: '60', r: '46',
      fill: 'none', stroke: '#00F5FF', 'stroke-width': '3',
      'stroke-linecap': 'round',
      transform: 'rotate(-90 60 60)'
    });

    const hourArc = createSvgEl('circle', {
      cx: '60', cy: '60', r: '37',
      fill: 'none', stroke: '#FFD166', 'stroke-width': '3.4',
      'stroke-linecap': 'round',
      transform: 'rotate(-90 60 60)'
    });

    const dayArc = createSvgEl('circle', {
      cx: '60', cy: '60', r: '28',
      fill: 'none', stroke: '#FF2E93', 'stroke-width': '3.2',
      'stroke-linecap': 'round',
      transform: 'rotate(-90 60 60)'
    });

    [55, 46, 37, 28].forEach((r, idx) => {
      const trackColors = [
        'rgba(57,255,20,0.16)',
        'rgba(0,245,255,0.16)',
        'rgba(255,209,102,0.16)',
        'rgba(255,46,147,0.16)'
      ];
      svg.append(createSvgEl('circle', {
        cx: '60', cy: '60', r: String(r),
        fill: 'none', stroke: trackColors[idx], 'stroke-width': '2.4'
      }));
    });

    svg.append(secArc, minArc, hourArc, dayArc);

    const earthGroup = createSvgEl('g', { 'clip-path': 'url(#boraEarthClip)' });
    earthGroup.append(createSvgEl('circle', { cx: '60', cy: '60', r: '18', fill: 'url(#boraEarthGrad)' }));

    const continents = createSvgEl('g', { fill: '#39FF14', opacity: '0.68' });
    continents.append(
      createSvgEl('path', { d: 'M46,50 Q52,46 57,51 T64,55 Q59,61 52,58 T46,50 Z' }),
      createSvgEl('path', { d: 'M65,49 Q72,48 76,54 T71,65 Q65,64 64,57 Z' }),
      createSvgEl('path', { d: 'M51,63 Q57,62 60,68 T55,75 Q49,72 51,63 Z' }),
      createSvgEl('path', { d: 'M82,50 Q88,46 93,51 T100,55 Q95,61 88,58 T82,50 Z' })
    );
    earthGroup.append(continents);
    svg.append(earthGroup);

       svg.append(createSvgEl('circle', {
      cx: '60', cy: '60', r: '18',
      fill: 'rgba(3, 8, 22, 0.62)', stroke: 'rgba(92,225,230,0.95)', 'stroke-width': '1.4'
    }));

    const timeText = createSvgEl('text', {
      x: '60', y: '61.5',
      'text-anchor': 'middle',
      fill: '#FFFFFF',
      'font-size': '11.2',
      'font-weight': '900',
      'font-family': 'system-ui, -apple-system, sans-serif',
      style: 'text-shadow: 0 1px 4px #000, 0 0 6px rgba(0, 245, 255, 0.85);'
    });
    const dateText = createSvgEl('text', {
      x: '60', y: '71',
      'text-anchor': 'middle',
      fill: '#FFE599',
      'font-size': '7.6',
      'font-weight': '800',
      'font-family': 'system-ui, -apple-system, sans-serif',
      style: 'text-shadow: 0 1px 3px #000;'
    });

    svg.append(timeText, dateText);

    wrap.append(svg);
    dock.append(wrap);

    const C_SEC = 2 * Math.PI * 55;
    const C_MIN = 2 * Math.PI * 46;
    const C_HOUR = 2 * Math.PI * 37;
    const C_DAY = 2 * Math.PI * 28;

    secArc.setAttribute('stroke-dasharray', String(C_SEC));
    minArc.setAttribute('stroke-dasharray', String(C_MIN));
    hourArc.setAttribute('stroke-dasharray', String(C_HOUR));
    dayArc.setAttribute('stroke-dasharray', String(C_DAY));

    const pad2 = n => String(n).padStart(2, '0');

    function tickClock() {
      const nowMs = Date.now();
      const mskDate = new Date(nowMs + 3 * 3600 * 1000);
      const hrs = mskDate.getUTCHours();
      const mins = mskDate.getUTCMinutes();
      const secs = mskDate.getUTCSeconds();
      const ms = mskDate.getUTCMilliseconds();
      const day = mskDate.getUTCDate();
      const month = mskDate.getUTCMonth();
      const year = mskDate.getUTCFullYear();
      const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

      const secProgress = (secs + ms / 1000) / 60;
      const minProgress = (mins + secProgress) / 60;
      const hourProgress = ((hrs % 12) + minProgress) / 12;
      const dayProgress = Math.min(1, Math.max(0.03, day / daysInMonth));

      secArc.setAttribute('stroke-dashoffset', String(C_SEC * (1 - secProgress)));
      minArc.setAttribute('stroke-dashoffset', String(C_MIN * (1 - minProgress)));
      hourArc.setAttribute('stroke-dashoffset', String(C_HOUR * (1 - hourProgress)));
      dayArc.setAttribute('stroke-dashoffset', String(C_DAY * (1 - dayProgress)));

      const spinX = -((nowMs / 450) % 36);
      continents.setAttribute('transform', `translate(${spinX.toFixed(2)}, 0)`);

      timeText.textContent = `${pad2(hrs)}:${pad2(mins)}`;
      dateText.textContent = `${pad2(day)}.${pad2(month + 1)}`;

      requestAnimationFrame(tickClock);
    }

    requestAnimationFrame(tickClock);
  }

  /* ========================================================================
     РАБОЧИЙ РОУТЕР ПРЯМЫХ ССЫЛОК (?game=, ?track=, ?mix=, ?clips=, ?best=...)
     ======================================================================== */
  async function openInitialRoute() {
    try {
      const params = new URLSearchParams(window.location.search);

      // 1. Прямая ссылка на игру (?game=evo | duo | bam | lucy | chin)
      const gameParam = (params.get('game') || '').trim().toLowerCase();
      if (gameParam) {
        muteRadioForExternalMedia();
        state.activeView = 'games';
        setActiveNavHighlight();
        clearStage(true);
        if (gameParam === 'evo' && window.BoraGameLuca) {
          window.BoraGameLuca.mount(stageContent);
          return;
        }
        if (gameParam === 'duo' && window.BoraGameDuo) {
          window.BoraGameDuo.mount(stageContent, renderGamesHub);
          return;
        }
        if (gameParam === 'bam' && window.BoraGameBam) {
          window.BoraGameBam.mount(stageContent, renderGamesHub);
          return;
        }
        if (gameParam === 'lucy' && window.BoraEpochsGame) {
          window.BoraEpochsGame.mount(stageContent, { onExit: renderGamesHub });
          return;
        }
        if (gameParam === 'chin') {
          const CHIN_GAME_URL = 'https:' + SLASH + SLASH + AUDIO_USER + '.github.io' + SLASH + 'Bora-games' + SLASH;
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
          return;
        }
        renderGamesHub();
        return;
      }

      // 2. Сериал (?series=...&ep=...)
      const seriesParam = params.get('series');
      if (seriesParam) {
        const sObj = SERIES_CATALOG.find(s => s.key === seriesParam) || SERIES_CATALOG[0];
        const epNum = Math.min(sObj.count, Math.max(1, parseInt(params.get('ep') || '1', 10) || 1));
        state.media.mode = 'video';
        state.media.videoCategory = 'series';
        state.media.seriesKey = sObj.key;
        state.media.seriesEp = epNum;
        state.activeView = 'media';
        setActiveNavHighlight();
        renderVideoSection();
        return;
      }

      // 3. Шортс (?shorts=...)
      const shortsParam = params.get('shorts');
      if (shortsParam) {
        const num = parseInt(shortsParam, 10);
        if (num >= 1 && num <= SHORTS_TOTAL_COUNT) {
          state.media.mode = 'video';
          state.media.videoCategory = 'shorts';
          state.media.shortsIndex = num;
          state.activeView = 'media';
          setActiveNavHighlight();
          renderVideoSection();
          return;
        }
      }

      // 4. Клипы и Best Music (?clips=... / ?best=...)
      const clipsParam = params.get('clips');
      if (clipsParam) {
        const num = Math.min(CLIPS_TOTAL_COUNT, Math.max(1, parseInt(clipsParam, 10) || 1));
        state.media.mode = 'video';
        state.media.videoCategory = 'clips';
        state.media.clipsIndex = num;
        state.activeView = 'media';
        setActiveNavHighlight();
        renderVideoSection();
        return;
      }

      const bestParam = params.get('best');
      if (bestParam) {
        const num = Math.min(BEST_TOTAL_COUNT, Math.max(1, parseInt(bestParam, 10) || 1));
        state.media.mode = 'video';
        state.media.videoCategory = 'best';
        state.media.bestIndex = num;
        state.activeView = 'media';
        setActiveNavHighlight();
        renderVideoSection();
        return;
      }

      // 5. Мультфильмы (?mult=...&ep=...)
      const multParam = params.get('mult');
      if (multParam) {
        const mObj = MULT_CATALOG.find(m => m.key === multParam) || MULT_CATALOG[0];
        const epNum = Math.min(mObj.count, Math.max(1, parseInt(params.get('ep') || '1', 10) || 1));
        state.media.mode = 'video';
        state.media.videoCategory = 'cartoons';
        state.media.multKey = mObj.key;
        state.media.multEp = epNum;
        state.activeView = 'media';
        setActiveNavHighlight();
        renderVideoSection();
        return;
      }

      // 6. Раздел «Микс» (?mix=...&item=...)
      const mixKey = params.get('mix');
      if (mixKey) {
        const sec = MIX_SECTIONS.find(s => s.key === mixKey);
        if (sec && !sec.comingSoon) {
          state.activeView = 'mix';
          setActiveNavHighlight();
          await openMixSection(sec);
          const tracks = state.mix.cache[sec.key] || [];
          const itemNum = parseInt(params.get('item') || '0', 10);
          if (itemNum >= 1 && itemNum <= tracks.length) {
            renderMixTrackCard(sec, tracks, itemNum - 1);
          }
          return;
        }
      }

      // 7. Песня из Плейлиста / Гильгамеша / Спорта (?track=...)
      const trackSlug = (params.get('track') || '').trim().toLowerCase();
      const fullPool = [
        ...state.allTracks,
        ...(state.extraTracks.sport || []),
        ...(state.extraTracks.gilgamesh || [])
      ];
      if (trackSlug && fullPool.length) {
        const found = fullPool.find(t => {
          const urlSlug = (t.audioUrl || '').replace(/\.m4a$/i, '').split('-')[0].toLowerCase();
          return urlSlug === trackSlug || String(t.id) === trackSlug || (t.audioUrl || '').toLowerCase().startsWith(trackSlug);
        });
        if (found) {
          state.selectedTrack = found;
          state.selectedExtraKey = found.extraKey || null;
          state.playlistStep = 'card';
          switchView('playlist');
          return;
        }
      }
    } catch (_) {}

    switchView('radio');
  }

  /* ========================================================================
     ЗАПУСК ПРИЛОЖЕНИЯ И ПРИВЯЗКА СОБЫТИЙ
     ======================================================================== */
  async function init() {
    initInfinityCanvases();
    upgradeNavIconsAndChat();
    initMoscowWorldClock();

    if (navRadioBtn) {
      navRadioBtn.addEventListener('click', () => {
        stopCardMedia();
        switchView('radio');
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

    dockBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        stopCardMedia();
        const tab = btn.dataset.tab;
        switchView(tab);
      });
    });

    if (brandTitle) {
      brandTitle.style.cursor = 'pointer';
      brandTitle.addEventListener('click', () => {
        state.adminClicks += 1;
        clearTimeout(state.adminClickTimer);
        state.adminClickTimer = setTimeout(() => {
          state.adminClicks = 0;
        }, 2000);

        if (state.adminClicks >= 5) {
          state.adminClicks = 0;
          openAdminModal();
        }
      });
    }

    await loadCatalog();
    await openInitialRoute();

    const unlockAudio = () => {
      initNeonAudioAnalyser();
      if (neonAudioCtx && neonAudioCtx.state === 'suspended') {
        neonAudioCtx.resume().catch(() => {});
      }
      if (!state.isMuted && radioAudio.paused) {
        const live = getLiveBroadcastState();
        playRadioAtCurrentTime(live);
      }
      document.removeEventListener('pointerdown', unlockAudio);
      document.removeEventListener('keydown', unlockAudio);
    };
    document.addEventListener('pointerdown', unlockAudio);
    document.addEventListener('keydown', unlockAudio);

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
