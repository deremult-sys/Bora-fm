document.addEventListener('DOMContentLoaded', () => {
  const RADIO_STREAM_URL = 'https://' + 'myradio24.org/bora';
  const AUDIO_BASE_URL = 'https://' + 'deremult-sys.github.io/Bora-audio/';
  const MEDIA_BASE_URL = 'https://' + 'deremult-sys.github.io/Bora-media/';
  const STORAGE_KEY = 'borafm_state_v1';

  const TRACK_FILES = {
    1: '001-big-bang.m4a',
    2: '002-solnechnaya-sistema.m4a',
    3: '003-obrazovanie-luny.m4a',
    4: '004-pervye-kontinenty.m4a',
    5: '005-pervyj-okean.m4a',
    6: '006-355-genov.m4a',
    7: '007-kislorodnaya-revolyuciya.m4a',
    8: '008-slozhnaya-kletka.m4a',
    9: '009-polovoe-razmnozhenie.m4a',
    10: '010-mnogokletochnaya-zhizn.m4a',
    11: '011-kembrijskij-vzryv.m4a',
    12: '012-zhizn-vyhodit-na-sushu.m4a',
    13: '013-pervye-lesa-i-ugol.m4a',
    14: '014-pervye-reptilii-i-pangea.m4a',
    15: '015-velikoe-permskoe-vymiranie.m4a',
    16: '016-epoha-dinozavrov.m4a',
    17: '017-pervye-mlekopitayushchie.m4a',
    18: '018-pervye-cvety-i-pchely.m4a',
    19: '019-asteroid-chikshulub.m4a',
    20: '020-rascvet-mlekopitayushchih.m4a',
    21: '021-pervye-lyudi-gominidy.m4a',
    22: '022-homo-habilis.m4a',
    23: '023-priruchenie-ognya.m4a',
    24: '024-pervye-okhotniki-kopiya.m4a',
    25: '025-pervye-odezhdy-shkury.m4a',
    26: '026-iskusstvo-naskalnaya-zhivopis.m4a',
    27: '027-pervyj-muzykalnyj-instrument.m4a',
    28: '028-priruchenie-sobaki.m4a',
    29: '029-pervye-poseleniya-gobekli-tepe.m4a',
    30: '030-neoliticheskaya-revolyuciya.m4a',
    31: '031-pervaya-keramika.m4a',
    32: '032-pervyj-gorod-ierihon.m4a',
    33: '033-izobretenie-kolesa.m4a',
    34: '034-plavka-medi-bronza.m4a',
    35: '035-izobretenie-pismennosti.m4a',
    36: '036-pervye-zakony-hammurapi.m4a',
    37: '037-piramidy-egipta.m4a',
    38: '038-shelkovyj-put.m4a',
    39: '039-pervye-monety-lidiya.m4a',
    40: '040-demokratiya-afiny.m4a',
    41: '041-velikaya-kitajskaya-stena.m4a',
    42: '042-kompas-kitaj.m4a',
    43: '043-bumaga-caj-lun.m4a',
    44: '044-rimskij-beton-panteon.m4a',
    45: '045-poroh-kitaj.m4a',
    46: '046-knigopechatanie-gutenberg.m4a',
    47: '047-otkrytie-ameriki-kolumb.m4a',
    48: '048-krugosvetnoe-plavanie-magellan.m4a',
    49: '049-teleskop-galilej.m4a'
  };

  const ERAS_CONFIG = [
    { key: 'cosmos', title: 'Эпоха I • Космос и Земля', subtitle: '4.54 млрд — 540 млн лет назад', theme: 'cosmos', filter: t => t.id >= 1 && t.id <= 10 },
    { key: 'life', title: 'Эпоха II • Эволюция жизни', subtitle: '540 млн — 2.5 млн лет назад', theme: 'earth', filter: t => t.id >= 11 && t.id <= 21 },
    { key: 'ancient', title: 'Эпоха III • Древний мир', subtitle: '2.5 млн лет назад — V в. н. э.', theme: 'horizon', filter: t => t.id >= 22 && t.id <= 44 },
    { key: 'modern', title: 'Эпоха IV • Великие открытия', subtitle: 'IX — XX века', theme: 'sky', filter: t => t.id >= 45 }
  ];

  const EXTRA_PLAYLIST_SECTIONS = [
    {
      key: 'gilgamesh',
      title: 'Эпос о Гильгамеше',
      subtitle: 'Древнейший литературный эпос • Аккадский оригинал',
      file: 'tracks-gilgamesh.json',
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
    }
  ];

  const MEDIA_SLIDES = [
    { img: '001.jpg', title: 'Рождение Вселенной', desc: 'Большой взрыв и первые секунды пространства-времени.' },
    { img: '002.jpg', title: 'Солнечная система', desc: 'Формирование Солнца и молодых каменистых планет.' },
    { img: '003.jpg', title: 'Появление Луны', desc: 'Столкновение протоземли с Тейей и рождение спутника.' },
    { img: '004.jpg', title: 'Первые континенты', desc: 'Древнейшие щиты земной коры среди раскалённой магмы.' },
    { img: '005.jpg', title: 'Первый океан', desc: 'Конденсация пара и воды комет в единый мировой океан.' },
    { img: '006.jpg', title: 'LUCA — общий предок', desc: '355 генов, от которых пошла вся живая природа Земли.' },
    { img: '007.jpg', title: 'Кислородная революция', desc: 'Цианобактерии наполняют атмосферу Земли кислородом.' },
    { img: '008.jpg', title: 'Сложная клетка', desc: 'Симбиоз бактерий и появление первых эукариот.' },
    { img: '009.jpg', title: 'Половое размножение', desc: 'Обмен генами ускоряет эволюцию жизни на планете.' },
    { img: '010.jpg', title: 'Многоклеточная жизнь', desc: 'Клетки объединяются в первые сложные организмы.' },
    { img: '011.jpg', title: 'Кембрийский взрыв', desc: 'Бурный расцвет видов, панцирей и первых органов зрения.' },
    { img: '012.jpg', title: 'Выход на сушу', desc: 'Первые растения и животные осваивают берега континентов.' },
    { img: '013.jpg', title: 'Первые леса', desc: 'Гигантские папоротники и хвощи каменноугольного периода.' },
    { img: '014.jpg', title: 'Пангея и рептилии', desc: 'Единый суперконтинент и первые амниоты.' },
    { img: '015.jpg', title: 'Пермское вымирание', desc: 'Крупнейшая катастрофа в истории биосферы Земли.' },
    { img: '016.jpg', title: 'Эпоха динозавров', desc: 'Мезозойская эра и владычество гигантских ящеров.' },
    { img: '017.jpg', title: 'Первые млекопитающие', desc: 'Маленькие теплокровные звери в тени динозавров.' }
  ];

  const defaultState = {
    view: 'radio',
    isPlayingRadio: false,
    playlistStep: 'eras',
    selectedEraKey: null,
    selectedExtraKey: null,
    selectedTrackId: null,
    selectedExtraTrackId: null,
    currentTheme: 'cosmos',
    allTracks: [],
    extraTracks: {},
    mix: {
      sectionKey: null,
      cache: {}
    },
    mediaIndex: 0,
    games: {
      view: 'menu',
      level: 0,
      xp: 0,
      bestScore: 0,
      quizIndex: 0,
      quizScore: 0,
      chronoSelected: []
    },
    order: {
      topic: '',
      era: 'Древний мир',
      style: 'Синтвейв / Электроника',
      contact: '',
      history: []
    },
    know: {
      adminUnlocked: false,
      editTitle: '',
      editBody: '',
      editRadioNote: ''
    },
    customAboutTitle: 'О радиостанции Bora FM',
    customAboutBody: 'Bora FM — первый в мире круглосуточный музыкально-исторический эфир. Каждая песня здесь посвящена великому «самому первому» событию в истории Вселенной, Земли и человечества: от Большого взрыва и первых континентов до изобретения колеса, книгопечатания и выхода в космос.',
    customRadioNote: 'Эфир 24/7 • Случайный микс всех эпох и циклов'
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        mix: { sectionKey: null, cache: {} },
        games: { ...defaultState.games, ...(parsed.games || {}) },
        order: { ...defaultState.order, ...(parsed.order || {}) },
        know: { ...defaultState.know, ...(parsed.know || {}), adminUnlocked: false }
      };
    } catch (_) {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      const toSave = {
        playlistStep: state.playlistStep,
        selectedEraKey: state.selectedEraKey,
        selectedExtraKey: state.selectedExtraKey,
        selectedTrackId: state.selectedTrackId,
        selectedExtraTrackId: state.selectedExtraTrackId,
        mediaIndex: state.mediaIndex,
        games: {
          level: state.games.level,
          xp: state.games.xp,
          bestScore: state.games.bestScore
        },
        order: state.order,
        customAboutTitle: state.customAboutTitle,
        customAboutBody: state.customAboutBody,
        customRadioNote: state.customRadioNote
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch (_) {}
  }

  const stageContent = document.getElementById('stage-content');
  const radioAudio = document.getElementById('radio-audio');
  const navRadioBtn = document.getElementById('nav-radio');
  const navPlaylistBtn = document.getElementById('nav-playlist');
  const dockBtns = Array.from(document.querySelectorAll('.dock-btn'));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function clearStage() {
    stageContent.textContent = '';
  }

  function resolveAudioUrl(track) {
    if (!track) return '';
    let file = (track.audioUrl || '').trim();
    if (!file && TRACK_FILES[track.id]) {
      file = TRACK_FILES[track.id];
    }
    if (!file) return '';
    if (/^https?:\/\//i.test(file)) return file;
    file = file.replace(/^\/+/, '').toLowerCase();
    return AUDIO_BASE_URL + file;
  }

  function normalizeTrack(raw, fallbackId) {
    const id = Number(raw.id || raw.number || fallbackId);
    return {
      id,
      title: raw.title || `Трек #${id}`,
      year: raw.year || '',
      category: raw.category || raw.cycle || '',
      genre: raw.genre || '',
      duration: raw.duration || '',
      fact: raw.fact || raw.description || '',
      lyrics: raw.lyrics || '',
      videoUrl: raw.videoUrl || '',
      audioUrl: raw.audioUrl || '',
      fullAudioUrl: resolveAudioUrl({ ...raw, id })
    };
  }

  function stopCardMedia() {
    const cardAudio = document.getElementById('card-audio-player');
    if (cardAudio) {
      cardAudio.pause();
      cardAudio.currentTime = 0;
    }
    const cardVideo = document.getElementById('card-video-player');
    if (cardVideo) {
      cardVideo.pause();
      cardVideo.currentTime = 0;
    }
    const mixAudio = document.getElementById('mix-audio-player');
    if (mixAudio) {
      mixAudio.pause();
      mixAudio.currentTime = 0;
    }
  }

  function muteRadioForExternalMedia() {
    if (!radioAudio.paused || state.isPlayingRadio) {
      radioAudio.pause();
      state.isPlayingRadio = false;
      updateRadioButtonUI();
    }
  }

  function updateRadioButtonUI() {
    const toggleBtn = document.getElementById('radio-toggle-btn');
    const statusText = document.getElementById('radio-status-text');
    const waveBox = document.getElementById('radio-wave-box');
    if (toggleBtn) {
      toggleBtn.textContent = state.isPlayingRadio ? '❚❚ Пауза' : '▶ Включить эфир';
      toggleBtn.classList.toggle('playing', state.isPlayingRadio);
    }
    if (statusText) {
      statusText.textContent = state.isPlayingRadio ? 'В ЭФИРЕ • BORA FM 24/7' : 'Эфир на паузе • Нажмите для старта';
    }
    if (waveBox) {
      waveBox.classList.toggle('active', state.isPlayingRadio);
    }
  }

  async function toggleRadio() {
    if (state.isPlayingRadio) {
      radioAudio.pause();
      state.isPlayingRadio = false;
      updateRadioButtonUI();
      return;
    }

    stopCardMedia();
    try {
      radioAudio.src = `${RADIO_STREAM_URL}?t=${Date.now()}`;
      await radioAudio.play();
      state.isPlayingRadio = true;
    } catch (_) {
      state.isPlayingRadio = false;
      const statusText = document.getElementById('radio-status-text');
      if (statusText) {
        statusText.textContent = 'Поток временно недоступен. Попробуйте ещё раз.';
      }
    }
    updateRadioButtonUI();
  }

  function setActiveNav(view) {
    state.view = view;
    navRadioBtn.classList.toggle('active', view === 'radio');
    navPlaylistBtn.classList.toggle('active', view === 'playlist');
    dockBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === view);
    });

    if (view === 'radio') {
      state.currentTheme = 'cosmos';
      renderRadioView();
    } else if (view === 'playlist') {
      renderPlaylistView();
    } else if (view === 'know') {
      state.currentTheme = 'sky';
      renderKnowView();
    } else if (view === 'games') {
      state.currentTheme = 'earth';
      renderGamesView();
    } else if (view === 'order') {
      state.currentTheme = 'horizon';
      renderOrderView();
    } else if (view === 'media') {
      state.currentTheme = 'cosmos';
      renderMediaView();
    } else if (view === 'shara') {
      const activeSec = MIX_SECTIONS.find(s => s.key === state.mix.sectionKey);
      state.currentTheme = activeSec ? activeSec.theme : 'cosmos';
      renderMixView();
    }
  }

  navRadioBtn.addEventListener('click', () => setActiveNav('radio'));
  navPlaylistBtn.addEventListener('click', () => setActiveNav('playlist'));
  dockBtns.forEach(btn => {
    btn.addEventListener('click', () => setActiveNav(btn.dataset.tab));
  });

  /* ================= 1. ЭФИР ================= */
  function renderRadioView() {
    clearStage();
    const wrap = el('div', 'radio-view');

    const badge = el('div', 'live-badge');
    badge.append(el('span', 'live-dot'), el('span', '', 'ОНЛАЙН-РАДИОСТАНЦИЯ'));

    const card = el('div', 'radio-card');
    const title = el('h2', 'radio-track-title', 'BORA FM — Самые первые в истории');
    const note = el('p', 'radio-note', state.customRadioNote);

    const wave = el('div', 'radio-wave');
    wave.id = 'radio-wave-box';
    for (let i = 0; i < 14; i++) {
      const bar = el('span', 'wave-bar');
      bar.style.animationDelay = `${(i % 7) * 0.12}s`;
      wave.appendChild(bar);
    }

    const status = el('div', 'radio-status');
    status.id = 'radio-status-text';

    const btn = el('button', 'primary-btn radio-btn');
    btn.id = 'radio-toggle-btn';
    btn.addEventListener('click', toggleRadio);

    const quickRow = el('div', 'quick-links');
    const toListBtn = el('button', 'ghost-btn', 'Открыть все треки →');
    toListBtn.addEventListener('click', () => {
      state.playlistStep = 'eras';
      setActiveNav('playlist');
    });
    const toGameBtn = el('button', 'ghost-btn', 'Играть • Хомо Бора');
    toGameBtn.addEventListener('click', () => setActiveNav('games'));
    quickRow.append(toListBtn, toGameBtn);

    card.append(title, note, wave, status, btn, quickRow);
    wrap.append(badge, card);
    stageContent.appendChild(wrap);
    updateRadioButtonUI();
  }
  /* ================= 2. ПЛЕЙЛИСТ И НОТНЫЙ СТАН ================= */
  function renderPlaylistView() {
    if (state.playlistStep === 'eras') {
      renderStaffEras();
    } else if (state.playlistStep === 'categories') {
      renderEraCategories();
    } else if (state.playlistStep === 'tracks') {
      renderCategoryTracks();
    } else if (state.playlistStep === 'card') {
      renderSongCard();
    } else {
      renderStaffEras();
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
      const meta = el('div', 'staff-node-meta', `${sec.subtitle} • ${extraList.length} треков`);
      btn.append(head, title, meta);

      btn.addEventListener('click', () => {
        state.selectedExtraKey = sec.key;
        state.selectedEraKey = null;
        state.playlistStep = 'tracks';
        renderPlaylistView();
      });

      staff.appendChild(btn);
    });

    stageContent.append(header, staff);
  }

  function renderEraCategories() {
    clearStage();
    const era = ERAS_CONFIG.find(e => e.key === state.selectedEraKey) || ERAS_CONFIG[0];
    state.currentTheme = era.theme;

    const eraTracks = state.allTracks.filter(era.filter);

    const header = el('div', 'playlist-header');
    const backBtn = el('button', 'playlist-back-btn', '← Эпохи');
    backBtn.addEventListener('click', () => {
      state.playlistStep = 'eras';
      renderPlaylistView();
    });
    const crumb = el('span', 'playlist-breadcrumb', `${era.title} • Разделы`);
    header.append(backBtn, crumb);

    const grid = el('div', 'category-grid');

    const allCard = el('button', 'cat-card');
    allCard.append(
      el('div', 'cat-title', 'Все треки эпохи'),
      el('div', 'cat-count', `${eraTracks.length} треков подряд`)
    );
    allCard.addEventListener('click', () => {
      state.selectedCategory = '__ALL__';
      state.playlistStep = 'tracks';
      renderPlaylistView();
    });
    grid.appendChild(allCard);

    const catMap = new Map();
    eraTracks.forEach(t => {
      const cat = t.category || 'Общий цикл';
      catMap.set(cat, (catMap.get(cat) || 0) + 1);
    });

    catMap.forEach((count, catName) => {
      const card = el('button', 'cat-card');
      card.append(
        el('div', 'cat-title', catName),
        el('div', 'cat-count', `${count} треков`)
      );
      card.addEventListener('click', () => {
        state.selectedCategory = catName;
        state.playlistStep = 'tracks';
        renderPlaylistView();
      });
      grid.appendChild(card);
    });

    stageContent.append(header, grid);
  }

  function renderCategoryTracks() {
    clearStage();

    if (state.selectedExtraKey) {
      const sec = EXTRA_PLAYLIST_SECTIONS.find(s => s.key === state.selectedExtraKey) || EXTRA_PLAYLIST_SECTIONS[0];
      state.currentTheme = sec.theme;
      const listTracks = state.extraTracks[sec.key] || [];

      const header = el('div', 'playlist-header');
      const backBtn = el('button', 'playlist-back-btn', '← Эпохи');
      backBtn.addEventListener('click', () => {
        state.selectedExtraKey = null;
        state.playlistStep = 'eras';
        renderPlaylistView();
      });
      const crumb = el('span', 'playlist-breadcrumb', sec.title);
      header.append(backBtn, crumb);

      const list = el('div', 'score-list');
      listTracks.forEach(track => {
        const row = el('button', 'score-row');
        const num = el('span', 'score-num', String(track.id).padStart(2, '0'));
        const info = el('div', 'score-info');
        info.append(
          el('div', 'score-title', track.title),
          el('div', 'staff-node-meta', `${track.year} • ${track.genre}`)
        );
        const dur = el('span', 'score-dur', track.duration);
        row.append(num, info, dur);

        row.addEventListener('click', () => {
          state.selectedExtraTrackId = track.id;
          state.playlistStep = 'card';
          renderPlaylistView();
        });

        list.appendChild(row);
      });

      stageContent.append(header, list);
      return;
    }

    const era = ERAS_CONFIG.find(e => e.key === state.selectedEraKey) || ERAS_CONFIG[0];
    state.currentTheme = era.theme;

    let tracks = state.allTracks.filter(era.filter);
    if (state.selectedCategory && state.selectedCategory !== '__ALL__') {
      tracks = tracks.filter(t => (t.category || 'Общий цикл') === state.selectedCategory);
    }

    const header = el('div', 'playlist-header');
    const backBtn = el('button', 'playlist-back-btn', '← Разделы');
    backBtn.addEventListener('click', () => {
      state.playlistStep = 'categories';
      renderPlaylistView();
    });
    const label = state.selectedCategory === '__ALL__' ? era.title : state.selectedCategory;
    const crumb = el('span', 'playlist-breadcrumb', label);
    header.append(backBtn, crumb);

    const list = el('div', 'score-list');
    tracks.forEach(track => {
      const row = el('button', 'score-row');
      const num = el('span', 'score-num', String(track.id).padStart(3, '0'));
      const info = el('div', 'score-info');
      info.append(
        el('div', 'score-title', track.title),
        el('div', 'staff-node-meta', `${track.year} • ${track.genre}`)
      );
      const dur = el('span', 'score-dur', track.duration);
      row.append(num, info, dur);

      row.addEventListener('click', () => {
        state.selectedTrackId = track.id;
        state.playlistStep = 'card';
        renderPlaylistView();
      });

      list.appendChild(row);
    });

    stageContent.append(header, list);
  }

  function renderSongCard() {
    clearStage();

    const isExtra = Boolean(state.selectedExtraKey);
    const activeList = isExtra
      ? (state.extraTracks[state.selectedExtraKey] || [])
      : state.allTracks;
    const targetId = isExtra ? state.selectedExtraTrackId : state.selectedTrackId;
    const idx = activeList.findIndex(t => t.id === targetId);
    const track = idx >= 0 ? activeList[idx] : activeList[0];

    if (!track) {
      state.playlistStep = 'eras';
      renderPlaylistView();
      return;
    }

    const header = el('div', 'playlist-header');
    const backBtn = el('button', 'playlist-back-btn', '← Партитура');
    backBtn.addEventListener('click', () => {
      stopCardMedia();
      state.playlistStep = 'tracks';
      renderPlaylistView();
    });
    const padLen = isExtra ? 2 : 3;
    const crumb = el('span', 'playlist-breadcrumb', `Трек #${String(track.id).padStart(padLen, '0')} из ${activeList.length}`);
    header.append(backBtn, crumb);

    const card = el('div', 'song-card');

    const title = el('h2', 'song-card-title', track.title);
    const badges = el('div', 'song-badges');
    if (track.year) badges.appendChild(el('span', 'song-badge', track.year));
    if (track.category) badges.appendChild(el('span', 'song-badge', track.category));
    if (track.genre) badges.appendChild(el('span', 'song-badge', track.genre));

    const playerWrap = el('div', 'audio-player-box');
    const audio = document.createElement('audio');
    audio.id = 'card-audio-player';
    audio.controls = true;
    audio.preload = 'metadata';
    audio.src = track.fullAudioUrl;
    audio.addEventListener('play', muteRadioForExternalMedia);
    playerWrap.appendChild(audio);

    card.append(title, badges, playerWrap);

    if (track.videoUrl) {
      const videoWrap = el('div', 'video-player-box');
      const video = document.createElement('video');
      video.id = 'card-video-player';
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.src = track.videoUrl.startsWith('http') ? track.videoUrl : MEDIA_BASE_URL + track.videoUrl;
      video.addEventListener('play', muteRadioForExternalMedia);
      videoWrap.appendChild(video);
      card.appendChild(videoWrap);
    }

    const tabs = el('div', 'card-tabs');
    const factBtn = el('button', 'tab-chip active', 'Исторический факт');
    const lyricsBtn = el('button', 'tab-chip', 'Текст песни');
    tabs.append(factBtn, lyricsBtn);

    const bodyBox = el('div', 'song-card-desc', track.fact || 'Историческая справка для этого выпуска готовится.');

    factBtn.addEventListener('click', () => {
      factBtn.classList.add('active');
      lyricsBtn.classList.remove('active');
      bodyBox.className = 'song-card-desc';
      bodyBox.textContent = track.fact || 'Историческая справка для этого выпуска готовится.';
    });

    lyricsBtn.addEventListener('click', () => {
      lyricsBtn.classList.add('active');
      factBtn.classList.remove('active');
      bodyBox.className = 'song-card-lyrics';
      bodyBox.textContent = track.lyrics || 'Текст песни будет добавлен в следующем обновлении каталога.';
    });

    card.append(tabs, bodyBox);

    const navRow = el('div', 'card-nav-row');
    const prevBtn = el('button', 'ghost-btn', '← Предыдущий');
    const nextBtn = el('button', 'ghost-btn', 'Следующий →');

    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx >= activeList.length - 1;

    prevBtn.addEventListener('click', () => {
      if (idx > 0) {
        stopCardMedia();
        if (isExtra) {
          state.selectedExtraTrackId = activeList[idx - 1].id;
        } else {
          state.selectedTrackId = activeList[idx - 1].id;
        }
        renderSongCard();
      }
    });

    nextBtn.addEventListener('click', () => {
      if (idx < activeList.length - 1) {
        stopCardMedia();
        if (isExtra) {
          state.selectedExtraTrackId = activeList[idx + 1].id;
        } else {
          state.selectedTrackId = activeList[idx + 1].id;
        }
        renderSongCard();
      }
    });

    navRow.append(prevBtn, nextBtn);
    stageContent.append(header, card, navRow);
  }

  /* ================= 3. ЗНАЙ (О ПРОЕКТЕ + АДМИН-РЕЖИМ) ================= */
  function renderKnowView() {
    clearStage();
    const wrap = el('div', 'know-view');

    const aboutCard = el('div', 'info-card');
    aboutCard.append(
      el('h2', '', state.customAboutTitle),
      el('p', '', state.customAboutBody)
    );

    const techCard = el('div', 'info-card');
    techCard.append(
      el('h3', '', 'Как устроен эфир'),
      el('p', '', '• Круглосуточный поток вещает 24/7 без рекламных пауз.\n• В «Плейлисте» собраны хроники по эпохам с историческими справками и текстами песен.\n• В разделе «Игры» можно пройти путь эволюции вместе с Хомо Бора или проверить знания в викторине.')
    );

    const adminBar = el('div', 'admin-bar');
    const adminBtn = el('button', 'admin-btn', state.know.adminUnlocked ? 'Закрыть редактор' : '⚙ Режим редактора');
    adminBtn.addEventListener('click', () => {
      if (state.know.adminUnlocked) {
        state.know.adminUnlocked = false;
        renderKnowView();
        return;
      }
      const pass = prompt('Введите код редактора Bora FM:');
      if (pass === 'bora2026' || pass === '1234') {
        state.know.adminUnlocked = true;
        renderKnowView();
      } else if (pass !== null) {
        alert('Неверный код доступа.');
      }
    });
    adminBar.appendChild(adminBtn);

    wrap.append(aboutCard, techCard, adminBar);

    if (state.know.adminUnlocked) {
      const editor = el('div', 'info-card admin-editor');
      editor.appendChild(el('h3', '', 'Локальное редактирование текстов (сохраняется в браузере)'));

      const titleInp = document.createElement('input');
      titleInp.className = 'field-input';
      titleInp.value = state.customAboutTitle;

      const noteInp = document.createElement('input');
      noteInp.className = 'field-input';
      noteInp.value = state.customRadioNote;

      const bodyArea = document.createElement('textarea');
      bodyArea.className = 'field-textarea';
      bodyArea.rows = 4;
      bodyArea.value = state.customAboutBody;

      const btnRow = el('div', 'card-nav-row');
      const saveBtn = el('button', 'primary-btn', 'Сохранить изменения');
      const resetBtn = el('button', 'ghost-btn', 'Сбросить по умолчанию');

      saveBtn.addEventListener('click', () => {
        state.customAboutTitle = titleInp.value.trim() || defaultState.customAboutTitle;
        state.customRadioNote = noteInp.value.trim() || defaultState.customRadioNote;
        state.customAboutBody = bodyArea.value.trim() || defaultState.customAboutBody;
        saveState();
        renderKnowView();
      });

      resetBtn.addEventListener('click', () => {
        state.customAboutTitle = defaultState.customAboutTitle;
        state.customRadioNote = defaultState.customRadioNote;
        state.customAboutBody = defaultState.customAboutBody;
        saveState();
        renderKnowView();
      });

      btnRow.append(saveBtn, resetBtn);
      editor.append(
        el('label', 'field-label', 'Заголовок о проекте'),
        titleInp,
        el('label', 'field-label', 'Подпись под логотипом эфира'),
        noteInp,
        el('label', 'field-label', 'Описание радиостанции'),
        bodyArea,
        btnRow
      );
      wrap.appendChild(editor);
    }

    stageContent.appendChild(wrap);
  }
  /* ================= 4. ИГРЫ (ХОМО БОРА + ВИКТОРИНА + ХРОНОЛОГИЯ) ================= */
  const QUIZ_QUESTIONS = [
    {
      q: 'Сколько генов было у LUCA — последнего универсального общего предка всей жизни?',
      options: ['355 генов', '12 000 генов', '42 гена', '1 500 генов'],
      answer: 0
    },
    {
      q: 'Какой возраст Вселенной отсчитывается от момента Большого взрыва?',
      options: ['4.54 млрд лет', '13.8 млрд лет', '65 млн лет', '2.1 млрд лет'],
      answer: 1
    },
    {
      q: 'Какое животное человек приручил самым первым в истории?',
      options: ['Лошадь', 'Кошку', 'Собаку (волка)', 'Овцу'],
      answer: 2
    },
    {
      q: 'Где и кем была изобретена первая бумага в 105 году н. э.?',
      options: ['В Египте жрецами', 'В Китае Цай Лунем', 'В Греции Архимедом', 'В Вавилоне Хаммурапи'],
      answer: 1
    },
    {
      q: 'Какое событие положило конец эпохе динозавров 66 млн лет назад?',
      options: ['Пермское вымирание', 'Ледниковый период', 'Удар астероида Чикшулуб', 'Раскол Пангеи'],
      answer: 2
    }
  ];

  const CHRONO_ITEMS = [
    { id: 1, label: 'Большой взрыв (13.8 млрд лет назад)' },
    { id: 4, label: 'Появление первых континентов (4 млрд лет назад)' },
    { id: 16, label: 'Расцвет динозавров (230 млн лет назад)' },
    { id: 23, label: 'Приручение огня (1 млн лет назад)' },
    { id: 33, label: 'Изобретение колеса (3500 г. до н. э.)' },
    { id: 46, label: 'Печатный станок Гутенберга (1450 г.)' }
  ];

  function renderGamesView() {
    clearStage();
    const wrap = el('div', 'games-view');

    if (state.games.view === 'menu') {
      const hero = el('div', 'info-card');
      hero.append(
        el('h2', '', 'Игровая вселенная Bora FM'),
        el('p', '', `Ваш прогресс: Уровень эволюции ${state.games.level + 1} • Опыт: ${state.games.xp} XP • Рекорд раннера: ${state.games.bestScore}`)
      );

      const grid = el('div', 'category-grid');

      const g1 = el('button', 'cat-card');
      g1.append(
        el('div', 'cat-title', '1. Хомо Бора: Путь эволюции'),
        el('div', 'cat-count', 'Аркадный забег сквозь эпохи Земли')
      );
      g1.addEventListener('click', () => {
        state.games.view = 'runner';
        renderGamesView();
      });

      const g2 = el('button', 'cat-card');
      g2.append(
        el('div', 'cat-title', '2. Викторина «Самые первые»'),
        el('div', 'cat-count', 'Проверьте знания по трекам Bora FM')
      );
      g2.addEventListener('click', () => {
        state.games.view = 'quiz';
        state.games.quizIndex = 0;
        state.games.quizScore = 0;
        renderGamesView();
      });

      const g3 = el('button', 'cat-card');
      g3.append(
        el('div', 'cat-title', '3. Лента времени'),
        el('div', 'cat-count', 'Расставьте события от древнейшего к новому')
      );
      g3.addEventListener('click', () => {
        state.games.view = 'chrono';
        state.games.chronoSelected = [];
        renderGamesView();
      });

      grid.append(g1, g2, g3);
      wrap.append(hero, grid);
      stageContent.appendChild(wrap);
      return;
    }

    const header = el('div', 'playlist-header');
    const backBtn = el('button', 'playlist-back-btn', '← Все игры');
    backBtn.addEventListener('click', () => {
      state.games.view = 'menu';
      renderGamesView();
    });
    const titlesMap = {
      runner: 'Хомо Бора • Эволюция',
      quiz: 'Викторина первых открытий',
      chrono: 'Хронология Вселенной'
    };
    header.append(backBtn, el('span', 'playlist-breadcrumb', titlesMap[state.games.view] || 'Игра'));
    wrap.appendChild(header);

    if (state.games.view === 'runner') {
      const box = el('div', 'runner-card');
      const canvas = document.createElement('canvas');
      canvas.id = 'homo-bora-canvas';
      canvas.width = 360;
      canvas.height = 240;
      canvas.className = 'runner-canvas';

      const controls = el('div', 'card-nav-row');
      const jumpBtn = el('button', 'primary-btn', '↑ Прыжок / Старт');
      const hint = el('p', 'radio-note', 'Нажимайте на экран игры или пробел, чтобы перепрыгивать препятствия и собирать артефакты эпох.');

      box.append(canvas, controls, hint);
      controls.appendChild(jumpBtn);
      wrap.appendChild(box);
      stageContent.appendChild(wrap);

      if (typeof window.mountHomoBoraGame === 'function') {
        window.mountHomoBoraGame(canvas, jumpBtn, {
          initialLevel: state.games.level,
          bestScore: state.games.bestScore,
          onProgress: (lvl, xpGain, score) => {
            state.games.level = Math.max(state.games.level, lvl);
            state.games.xp += xpGain;
            if (score > state.games.bestScore) state.games.bestScore = score;
            saveState();
          }
        });
      }
      return;
    }

    if (state.games.view === 'quiz') {
      const idx = state.games.quizIndex;
      const card = el('div', 'info-card');

      if (idx >= QUIZ_QUESTIONS.length) {
        const earned = state.games.quizScore * 25;
        state.games.xp += earned;
        saveState();

        card.append(
          el('h2', '', 'Викторина завершена!'),
          el('p', '', `Правильных ответов: ${state.games.quizScore} из ${QUIZ_QUESTIONS.length}. Начислено +${earned} XP!`)
        );
        const retry = el('button', 'primary-btn', 'Пройти ещё раз');
        retry.addEventListener('click', () => {
          state.games.quizIndex = 0;
          state.games.quizScore = 0;
          renderGamesView();
        });
        card.appendChild(retry);
        wrap.appendChild(card);
        stageContent.appendChild(wrap);
        return;
      }

      const item = QUIZ_QUESTIONS[idx];
      card.append(
        el('div', 'cat-count', `Вопрос ${idx + 1} из ${QUIZ_QUESTIONS.length}`),
        el('h3', '', item.q)
      );

      const optsBox = el('div', 'quiz-options');
      item.options.forEach((optText, optIdx) => {
        const b = el('button', 'ghost-btn quiz-opt-btn', optText);
        b.addEventListener('click', () => {
          if (optIdx === item.answer) {
            state.games.quizScore += 1;
          }
          state.games.quizIndex += 1;
          renderGamesView();
        });
        optsBox.appendChild(b);
      });

      card.appendChild(optsBox);
      wrap.appendChild(card);
      stageContent.appendChild(wrap);
      return;
    }

    if (state.games.view === 'chrono') {
      const card = el('div', 'info-card');
      card.append(
        el('h3', '', 'Нажимайте события строго от самого древнего к более позднему'),
        el('p', '', `Выбрано: ${state.games.chronoSelected.length} из ${CHRONO_ITEMS.length}`)
      );

      const shuffled = [...CHRONO_ITEMS].sort((a, b) => (a.id * 7) % 11 - (b.id * 7) % 11);
      const list = el('div', 'quiz-options');

      shuffled.forEach(item => {
        const pos = state.games.chronoSelected.indexOf(item.id);
        const label = pos >= 0 ? `✓ #${pos + 1}: ${item.label}` : item.label;
        const btn = el('button', pos >= 0 ? 'primary-btn quiz-opt-btn' : 'ghost-btn quiz-opt-btn', label);
        btn.disabled = pos >= 0;
        btn.addEventListener('click', () => {
          state.games.chronoSelected.push(item.id);
          renderGamesView();
        });
        list.appendChild(btn);
      });

      card.appendChild(list);

      if (state.games.chronoSelected.length === CHRONO_ITEMS.length) {
        const expected = CHRONO_ITEMS.map(i => i.id);
        const isCorrect = state.games.chronoSelected.every((val, i) => val === expected[i]);
        const resText = isCorrect
          ? 'Идеально! Хронология полностью верна (+100 XP).'
          : 'Порядок немного сбился — попробуйте выстроить ленту времени ещё раз.';
        if (isCorrect) {
          state.games.xp += 100;
          saveState();
        }
        const res = el('p', 'radio-status', resText);
        const resetBtn = el('button', 'primary-btn', 'Начать заново');
        resetBtn.addEventListener('click', () => {
          state.games.chronoSelected = [];
          renderGamesView();
        });
        card.append(res, resetBtn);
      }

      wrap.appendChild(card);
      stageContent.appendChild(wrap);
    }
  }

  /* ================= 5. ЗАКАЗ (ПРЕДЛОЖИТЬ ПЕСНЮ) ================= */
  function renderOrderView() {
    clearStage();
    const wrap = el('div', 'order-view');

    const card = el('div', 'info-card');
    card.append(
      el('h2', '', 'Заказать песню о первом событии'),
      el('p', '', 'Предложите тему для нового выпуска Bora FM — о первом изобретении, открытии или историческом рекорде.')
    );

    const topicInp = document.createElement('input');
    topicInp.className = 'field-input';
    topicInp.placeholder = 'Например: Первый полёт на воздушном шаре (1783)';
    topicInp.value = state.order.topic;

    const eraSel = document.createElement('select');
    eraSel.className = 'field-input';
    ['Космос и Земля', 'Эволюция жизни', 'Древний мир', 'Великие открытия', 'XX век и космонавтика'].forEach(opt => {
      const o = document.createElement('option');
      o.value = opt;
      o.textContent = opt;
      if (state.order.era === opt) o.selected = true;
      eraSel.appendChild(o);
    });

    const styleSel = document.createElement('select');
    styleSel.className = 'field-input';
    ['Синтвейв / Электроника', 'Эпический оркестр', 'Рок / Баллада', 'Этно / Акустика', 'Рэп / Хип-хоп'].forEach(opt => {
      const o = document.createElement('option');
      o.value = opt;
      o.textContent = opt;
      if (state.order.style === opt) o.selected = true;
      styleSel.appendChild(o);
    });

    const contactInp = document.createElement('input');
    contactInp.className = 'field-input';
    contactInp.placeholder = 'Ваше имя или Telegram для упоминания в эфире';
    contactInp.value = state.order.contact;

    const submitBtn = el('button', 'primary-btn', 'Отправить заявку в редакцию');
    submitBtn.addEventListener('click', () => {
      const topic = topicInp.value.trim();
      if (!topic) {
        alert('Укажите, пожалуйста, тему или событие для будущей песни.');
        return;
      }
      state.order.history.unshift({
        topic,
        era: eraSel.value,
        style: styleSel.value,
        contact: contactInp.value.trim() || 'Слушатель Bora FM',
        date: new Date().toLocaleDateString('ru-RU')
      });
      state.order.topic = '';
      saveState();
      renderOrderView();
    });

    card.append(
      el('label', 'field-label', 'О каком «самом первом» событии спеть?'),
      topicInp,
      el('label', 'field-label', 'Эпоха'),
      eraSel,
      el('label', 'field-label', 'Музыкальный стиль'),
      styleSel,
      el('label', 'field-label', 'От кого заявка'),
      contactInp,
      submitBtn
    );

    wrap.appendChild(card);

    if (state.order.history.length > 0) {
      const histCard = el('div', 'info-card');
      histCard.appendChild(el('h3', '', `Ваши заявки (${state.order.history.length})`));
      state.order.history.slice(0, 5).forEach(item => {
        const row = el('div', 'order-hist-item');
        row.append(
          el('div', 'score-title', item.topic),
          el('div', 'staff-node-meta', `${item.era} • ${item.style} • ${item.date}`)
        );
        histCard.appendChild(row);
      });
      wrap.appendChild(histCard);
    }

    stageContent.appendChild(wrap);
  }

  /* ================= 6. МЕДИА (ВИЗУАЛЬНАЯ ХРОНИКА) ================= */
  function renderMediaView() {
    clearStage();
    const wrap = el('div', 'media-view');

    const total = MEDIA_SLIDES.length;
    const idx = ((state.mediaIndex % total) + total) % total;
    const slide = MEDIA_SLIDES[idx];

    const header = el('div', 'playlist-header');
    header.append(el('span', 'playlist-breadcrumb', `Визуальная хроника • Кадр ${idx + 1} из ${total}`));

    const card = el('div', 'media-card');
    const imgFrame = el('div', 'media-frame');
    const img = document.createElement('img');
    img.src = MEDIA_BASE_URL + slide.img;
    img.alt = slide.title;
    img.loading = 'lazy';
    imgFrame.appendChild(img);

    const title = el('h3', 'song-card-title', slide.title);
    const desc = el('p', 'radio-note', slide.desc);

    const nav = el('div', 'card-nav-row');
    const prev = el('button', 'ghost-btn', '← Назад');
    const next = el('button', 'primary-btn', 'Вперёд →');

    prev.addEventListener('click', () => {
      state.mediaIndex = (idx - 1 + total) % total;
      saveState();
      renderMediaView();
    });

    next.addEventListener('click', () => {
      state.mediaIndex = (idx + 1) % total;
      saveState();
      renderMediaView();
    });

    nav.append(prev, next);
    card.append(imgFrame, title, desc, nav);
    wrap.append(header, card);
    stageContent.appendChild(wrap);
  }

  /* ================= 7. РАЗДЕЛ «МИКС»: 4 ПОСТОЯННЫХ КРУГА ================= */
  async function openMixSection(sec) {
    state.mix.sectionKey = sec.key;
    state.currentTheme = sec.theme;

    if (!state.mix.cache[sec.key]) {
      try {
        const res = await fetch(`${sec.file}?v=${Date.now()}`);
        if (res.ok) {
          const data = await res.json();
          const arr = Array.isArray(data) ? data : (data.tracks || []);
          state.mix.cache[sec.key] = arr.map((t, i) => normalizeTrack(t, i + 1));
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

  function renderMixView() {
    clearStage();

    if (!state.mix.sectionKey) {
      const wrap = el('div', 'mix-hub');
      wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:18px;';

      const label = el('div', 'playlist-breadcrumb', 'Микс • Выберите настроение');
      const grid = el('div', 'mix-circles-grid');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(2, minmax(126px, 148px));gap:18px;justify-content:center;align-items:center;';

      MIX_SECTIONS.forEach(sec => {
        const circle = el('button', 'mix-circle-btn');
        circle.style.cssText = `width:136px;height:136px;border-radius:50%;border:1.5px solid ${sec.border};background:radial-gradient(circle at 30% 30%, ${sec.color}, rgba(7,12,28,0.86));box-shadow:0 10px 28px rgba(0,0,0,0.55);color:#F4F7FB;font-family:inherit;font-size:1.05rem;font-weight:700;letter-spacing:0.03em;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;transition:transform 0.18s ease, box-shadow 0.18s ease;`;

        const titleSpan = el('span', '', sec.title);
        const subText = sec.key === 'humor' ? 'Видео и шоу' : 'Скоро';
        const subSpan = el('span', '', subText);
        subSpan.style.cssText = 'font-size:0.72rem;font-weight:400;opacity:0.82;letter-spacing:0.04em;';

        circle.append(titleSpan, subSpan);
        circle.addEventListener('click', () => openMixSection(sec));
        grid.appendChild(circle);
      });

      wrap.append(label, grid);
      stageContent.appendChild(wrap);
      return;
    }

    const sec = MIX_SECTIONS.find(s => s.key === state.mix.sectionKey) || MIX_SECTIONS[0];
    const tracks = state.mix.cache[sec.key] || [];
    const isHumor = sec.key === 'humor';

    const header = el('div', 'playlist-header');
    const backBtn = el('button', 'playlist-back-btn', '← Круги');
    backBtn.addEventListener('click', () => {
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
    mediaStage.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;margin:6px 0;';

    const descBox = el('div', 'song-card-desc', tracks[0].fact || '');
    descBox.style.cssText = 'font-size:0.84rem;line-height:1.4;margin-top:6px;opacity:0.92;';

    const loadItemIntoStage = (item, autoplay = false) => {
      muteRadioForExternalMedia();
      stopCardMedia();
      nowTitle.textContent = item.title || 'Выпуск';
      descBox.textContent = item.fact || '';
      mediaStage.textContent = '';

      if (item.videoUrl) {
        const vUrl = item.videoUrl.startsWith('http') ? item.videoUrl : MEDIA_BASE_URL + item.videoUrl;
        const video = document.createElement('video');
        video.id = 'card-video-player';
        video.src = vUrl;
        video.controls = true;
        video.playsInline = true;
        video.preload = 'metadata';
        video.style.cssText = 'max-height:38vh;max-width:100%;border-radius:12px;background:#000;box-shadow:0 8px 24px rgba(0,0,0,0.6);';
        video.addEventListener('play', muteRadioForExternalMedia);
        mediaStage.appendChild(video);
        if (autoplay) video.play().catch(() => {});
      } else {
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

  /* ================= 8. СЦЕНА БЕСКОНЕЧНОСТИ (CANVAS) ================= */
  function initInfinityCanvases() {
    const outerCanvas = document.getElementById('outer-bg-canvas');
    const innerCanvas = document.getElementById('infinity-canvas');
    if (!outerCanvas || !innerCanvas) return;

    const oCtx = outerCanvas.getContext('2d');
    const iCtx = innerCanvas.getContext('2d');

    const palettes = {
      cosmos: {
        skyTop: '#040713',
        skyMid: '#0D1E4C',
        nebulaA: 'rgba(130, 120, 255, 0.16)',
        nebulaB: 'rgba(245, 176, 65, 0.12)',
        sunCore: '#FFF3D1',
        sunGlow: 'rgba(245, 176, 65, 0.45)',
        groundTop: '#0E244D',
        groundBot: '#050918',
        rayColor: 'rgba(245, 176, 65, 0.22)',
        ringIn: 'rgba(245, 176, 65, 0.28)',
        ringOut: 'rgba(133, 193, 233, 0.22)'
      },
      sky: {
        skyTop: '#060C22',
        skyMid: '#153478',
        nebulaA: 'rgba(133, 193, 233, 0.22)',
        nebulaB: 'rgba(245, 176, 65, 0.14)',
        sunCore: '#FFE8A3',
        sunGlow: 'rgba(245, 176, 65, 0.55)',
        groundTop: '#132F63',
        groundBot: '#060B1E',
        rayColor: 'rgba(133, 193, 233, 0.28)',
        ringIn: 'rgba(133, 193, 233, 0.34)',
        ringOut: 'rgba(245, 176, 65, 0.25)'
      },
      horizon: {
        skyTop: '#090B24',
        skyMid: '#24235E',
        nebulaA: 'rgba(245, 176, 65, 0.24)',
        nebulaB: 'rgba(235, 112, 98, 0.15)',
        sunCore: '#FFD479',
        sunGlow: 'rgba(245, 176, 65, 0.65)',
        groundTop: '#1B2D5C',
        groundBot: '#070B1C',
        rayColor: 'rgba(245, 176, 65, 0.32)',
        ringIn: 'rgba(245, 176, 65, 0.38)',
        ringOut: 'rgba(255, 255, 255, 0.22)'
      },
      earth: {
        skyTop: '#050A1B',
        skyMid: '#0F2E59',
        nebulaA: 'rgba(88, 214, 141, 0.14)',
        nebulaB: 'rgba(245, 176, 65, 0.14)',
        sunCore: '#FFF0C2',
        sunGlow: 'rgba(245, 176, 65, 0.50)',
        groundTop: '#103554',
        groundBot: '#050A18',
        rayColor: 'rgba(88, 214, 141, 0.24)',
        ringIn: 'rgba(245, 176, 65, 0.30)',
        ringOut: 'rgba(88, 214, 141, 0.24)'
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
      }
    };

    const stars = Array.from({ length: 110 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.62,
      r: 0.6 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.6 + Math.random() * 1.4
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

    function drawInfinityScene(ctx, w, h, t, isOuter) {
      const pal = palettes[state.currentTheme] || palettes.cosmos;
      const horizonY = h * 0.56;
      const cx = w * 0.5;

      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, pal.skyTop);
      skyGrad.addColorStop(1, pal.skyMid);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, horizonY);

      const neb1 = ctx.createRadialGradient(cx - w * 0.18, horizonY * 0.45, 10, cx - w * 0.18, horizonY * 0.45, w * 0.55);
      neb1.addColorStop(0, pal.nebulaA);
      neb1.addColorStop(1, 'transparent');
      ctx.fillStyle = neb1;
      ctx.fillRect(0, 0, w, horizonY);

      const neb2 = ctx.createRadialGradient(cx + w * 0.22, horizonY * 0.35, 10, cx + w * 0.22, horizonY * 0.35, w * 0.5);
      neb2.addColorStop(0, pal.nebulaB);
      neb2.addColorStop(1, 'transparent');
      ctx.fillStyle = neb2;
      ctx.fillRect(0, 0, w, horizonY);

      stars.forEach((s, idx) => {
        if (!isOuter && idx > 65) return;
        const alpha = 0.28 + 0.62 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.fillStyle = `rgba(244, 247, 251, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      const sunR = isOuter ? Math.min(w, h) * 0.08 : Math.min(w, h) * 0.11;
      const glow = ctx.createRadialGradient(cx, horizonY, sunR * 0.1, cx, horizonY, sunR * 3.2);
      glow.addColorStop(0, pal.sunGlow);
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, horizonY, sunR * 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = pal.sunCore;
      ctx.beginPath();
      ctx.arc(cx, horizonY, sunR * 0.48, Math.PI, 0);
      ctx.fill();

      const gGrad = ctx.createLinearGradient(0, horizonY, 0, h);
      gGrad.addColorStop(0, pal.groundTop);
      gGrad.addColorStop(1, pal.groundBot);
      ctx.fillStyle = gGrad;
      ctx.fillRect(0, horizonY, w, h - horizonY);

      ctx.strokeStyle = pal.rayColor;
      ctx.lineWidth = 1;
      const rayCount = isOuter ? 16 : 12;
      for (let i = -rayCount; i <= rayCount; i++) {
        if (i === 0) continue;
        const spread = i / rayCount;
        ctx.beginPath();
        ctx.moveTo(cx + spread * 14, horizonY);
        ctx.lineTo(cx + spread * w * 1.45, h);
        ctx.stroke();
      }

      const ringCount = 6;
      for (let r = 0; r < ringCount; r++) {
        const p = ((t * 0.12 + r / ringCount) % 1);
        const eased = p * p;
        const y = horizonY + eased * (h - horizonY);
        ctx.strokeStyle = r % 2 === 0 ? pal.ringIn : pal.ringOut;
        ctx.lineWidth = 1 + eased * 1.2;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const hLine = ctx.createLinearGradient(0, horizonY, w, horizonY);
      hLine.addColorStop(0, 'transparent');
      hLine.addColorStop(0.5, pal.sunCore);
      hLine.addColorStop(1, 'transparent');
      ctx.strokeStyle = hLine;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(w, horizonY);
      ctx.stroke();
    }

    let start = performance.now();
    function frame(now) {
      const t = (now - start) / 1000;
      drawInfinityScene(oCtx, outerCanvas.width, outerCanvas.height, t, true);
      drawInfinityScene(iCtx, innerCanvas.width, innerCanvas.height, t, false);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ================= 9. ЗАГРУЗКА КАТАЛОГОВ ================= */
  async function loadCatalog() {
    try {
      const res = await fetch(`tracks.json?v=${Date.now()}`);
      if (res.ok) {
        const data = await res.json();
        const arr = Array.isArray(data) ? data : (data.tracks || []);
        state.allTracks = arr.map((t, i) => normalizeTrack(t, i + 1));
      }
    } catch (_) {
      state.allTracks = [];
    }

    await Promise.all(
      EXTRA_PLAYLIST_SECTIONS.map(async sec => {
        try {
          const res = await fetch(`${sec.file}?v=${Date.now()}`);
          if (res.ok) {
            const data = await res.json();
            const arr = Array.isArray(data) ? data : (data.tracks || []);
            state.extraTracks[sec.key] = arr.map((t, i) => normalizeTrack(t, i + 1));
          } else {
            state.extraTracks[sec.key] = [];
          }
        } catch (_) {
          state.extraTracks[sec.key] = [];
        }
      })
    );

    if (state.view === 'playlist') {
      renderPlaylistView();
    }
  }

  initInfinityCanvases();
  setActiveNav('radio');
  loadCatalog();
});
