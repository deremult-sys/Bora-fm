/* ==========================================================================
   BORA FM — Главная логика (app.js)
   - Загрузка 6 тематических JSON-каталогов (148 треков + раздел «Эпосы»)
   - 24/7 онлайн-эфир по Date.now() без паузы (только mute / unmute)
   - Правило одного активного звука
   - Нотный стан (Раздел -> Список треков по хронологии -> Карточка)
   - Бесконечная живая сцена на Canvas (#infinity-canvas и #outer-bg-canvas)
   - Скрытый админ-режим тасовки Фаро (74 + 74) по 5 кликам на заголовок
   ========================================================================== */

(() => {
  'use strict';

  const AUDIO_BASE_URL = 'https://github.io';

  const CATEGORY_FILES = [
    { key: 'nature',     title: 'Природа и Земля',                    subtitle: '13,8 млрд лет назад — 20 тыс. лет назад', file: 'tracks-nature.json',     theme: 'cosmos' },
    { key: 'science',    title: 'Основоположники наук',               subtitle: 'XXVII в. до н. э. — XX век',              file: 'tracks-science.json',    theme: 'sky' },
    { key: 'inventions', title: 'Первые технологии и изобретения',    subtitle: '7000 г. до н. э. — 1969 г.',              file: 'tracks-inventions.json', theme: 'horizon' },
    { key: 'transport',  title: 'Движение и покорение пространства',  subtitle: 'От финикийских кораблей до Луны',         file: 'tracks-transport.json',  theme: 'cosmos' },
    { key: 'explorers',  title: 'Великие первооткрыватели и рекорды', subtitle: '1468 г. — 1985 г.',                       file: 'tracks-explorers.json',  theme: 'earth' },
    { key: 'epics',      title: 'Эпосы и шедевры слова',              subtitle: 'Раздел наполняется',                      file: 'tracks-epics.json',      theme: 'horizon' }
  ];

  /* Состояние приложения */
  const state = {
    categories: [],
    allTracks: [],
    broadcastOrder: [], // Порядок треков в 24/7 эфире (может меняться тасовкой Фаро)
    isMuted: true,
    activeView: 'radio', // 'radio' | 'playlist' | 'know' | 'games' | 'order' | 'media' | 'shara'
    playlistStep: 'categories', // 'categories' | 'tracks' | 'card'
    selectedCategoryKey: null,
    selectedTrack: null,
    currentLiveTrack: null,
    currentTheme: 'cosmos',
    adminClicks: 0,
    adminClickTimer: null
  };

  /* DOM-элементы */
  const stageContent = document.getElementById('stage-content');
  const navRadioBtn = document.getElementById('nav-radio');
  const navPlaylistBtn = document.getElementById('nav-playlist');
  const dockBtns = Array.from(document.querySelectorAll('.dock-btn'));
  const radioAudio = document.getElementById('radio-audio');
  const brandTitle = document.querySelector('.brand-center h1');

  /* ========================================================================
     1. УТИЛИТЫ ВРЕМЕНИ И ДЛИТЕЛЬНОСТИ
     ======================================================================== */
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
    return AUDIO_BASE_URL + url;
  }

  /* ========================================================================
     2. ЗАГРУЗКА 6 JSON-ФАЙЛОВ И ИНИЦИАЛИЗАЦИЯ КАТАЛОГА
     ======================================================================== */
  async function loadCatalog() {
    const loadedCategories = [];

    for (const cat of CATEGORY_FILES) {
      let tracks = [];
      try {
        const res = await fetch(cat.file, { cache: 'no-cache' });
        if (res.ok) {
          tracks = await res.json();
        }
      } catch (e) {
        // Если открыто локально по file:// без сервера, пробуем фоллбэк
        if (Array.isArray(window.BORA_FALLBACK_TRACKS)) {
          tracks = window.BORA_FALLBACK_TRACKS.filter(t => t.category === cat.title);
        }
      }

      const normalized = (Array.isArray(tracks) ? tracks : []).map((t, idx) => ({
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

    // Восстанавливаем сохранённый порядок эфира или формируем стартовый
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

  /* ========================================================================
     3. РАСЧЁТ 24/7 ОНЛАЙН-ЭФИРА ПО DATE.NOW() И УПРАВЛЕНИЕ ЗВУКОМ
     ======================================================================== */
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

  /* Правило одного активного звука: глушим эфир, если запускаем локальный плеер/видео */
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

    // Если трек сменился или ещё не загружен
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

  /* ========================================================================
     4. НАВИГАЦИЯ И РЕНДЕР ЭКРАНОВ
     ======================================================================== */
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

    // При переходе в Игры, Медиа или Шару глушим радио (правило одного звука)
    // В «Знай» и «Заказ» эфир продолжает играть!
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
renderStubView('Игры Bora FM', 'Исторические викторины и хронологические дуэли готовятся к запуску.');
} else if (viewName === 'media') {
renderStubView('Медиатека', 'Клипы, визуальные хроники и документальные вставки скоро появятся в этом разделе.');
} else if (viewName === 'shara') {
renderStubView('Шара и бонусы', 'Поделитесь любимым треком об истории человечества и откройте редкие выпуски.');
}
}
/* --- 4.1 ЭКРАН ОНЛАЙН-РАДИО --- */
function renderRadioView() {
const live = getLiveBroadcastState();
if (!live) {
stageContent.innerHTML = `

Загрузка эфира...
Проверьте наличие JSON-файлов каталога в корне сайта.
`;
return;
}
const { track, elapsedSec, progressPct } = live;
stageContent.innerHTML = `



${state.isMuted ? 'Эфир без звука' : 'Прямой эфир 24/7'}
${state.isMuted
? <svg viewBox="0 0 24 24" fill="none"><path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><line x1="22" y1="9" x2="16" y2="15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="16" y1="9" x2="22" y2="15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg> <span>Включить звук</span>
: <svg viewBox="0 0 24 24" fill="none"><path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M15.54 8.46C16.4774 9.39764 17.004 10.6692 17.004 11.995C17.004 13.3208 16.4774 14.5924 15.54 15.53" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M19.07 4.93C20.9447 6.80528 21.9979 9.34836 21.9979 12C21.9979 14.6516 20.9447 17.1947 19.07 19.07" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg> <span>Выключить звук</span>
}
${track.category} • ${track.year || ''}
${track.title}




${formatTime(elapsedSec)}
${track.duration}



`;
document.getElementById('radio-trigger-btn').addEventListener('click', toggleRadioMute);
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
if (dot) dot.className = live-dot ${state.isMuted ? 'muted' : ''};
if (statusText) statusText.textContent = state.isMuted ? 'Эфир без звука' : 'Прямой эфир 24/7';
if (catEl) catEl.textContent = ${live.track.category} • ${live.track.year || ''};
if (titleEl) titleEl.textContent = live.track.title;
if (fillEl) fillEl.style.width = ${live.progressPct.toFixed(1)}%;
if (elapsedEl) elapsedEl.textContent = formatTime(live.elapsedSec);
if (totalEl) totalEl.textContent = live.track.duration;
if (triggerBtn) {
const wasMuted = triggerBtn.classList.contains('is-muted');
if (wasMuted !== state.isMuted) {
renderRadioView();
}
}
}
/* --- 4.2 НОТНЫЙ ПЛЕЙЛИСТ (НОТНЫЙ СТАН -> СПИСОК -> КАРТОЧКА) --- */
function renderPlaylistView() {
if (state.playlistStep === 'categories') {
renderStaffCategories();
} else if (state.playlistStep === 'tracks') {
renderCategoryTracks();
} else if (state.playlistStep === 'card') {
renderTrackCard();
}
}
function renderStaffCategories() {
state.currentTheme = 'sky';
const itemsHtml = state.categories.map(cat => <button class="staff-node" data-cat="${cat.key}"> <span class="note-head"></span> <div class="staff-node-title">${cat.title}</div> <div class="staff-node-meta">${cat.subtitle} • ${cat.tracks.length} треков</div> </button>).join('');
stageContent.innerHTML = <div class="playlist-header"> <span class="playlist-breadcrumb" style="text-align:left;">Нотный стан • Разделы (${state.allTracks.length})</span> </div> <div class="staff-container"> ${itemsHtml} </div>;
stageContent.querySelectorAll('.staff-node').forEach(btn => {
btn.addEventListener('click', () => {
state.selectedCategoryKey = btn.dataset.cat;
state.playlistStep = 'tracks';
renderPlaylistView();
});
});
}
function renderCategoryTracks() {
const cat = state.categories.find(c => c.key === state.selectedCategoryKey);
if (!cat) {
state.playlistStep = 'categories';
renderStaffCategories();
return;
}
state.currentTheme = cat.theme || 'horizon';
if (!cat.tracks.length) {
stageContent.innerHTML = `

← К разделам
${cat.title}


${cat.title}
Этот раздел скоро пополнится новыми композициями.
`;
document.getElementById('pl-back-btn').addEventListener('click', () => {
state.playlistStep = 'categories';
renderPlaylistView();
});
return;
}
const rowsHtml = cat.tracks.map((track, idx) => <button class="score-row" data-idx="${idx}"> <span class="score-num">${String(idx + 1).padStart(2, '0')}</span> <div class="score-info"> <div class="score-title">${track.title}</div> <div class="staff-node-meta">${track.year || ''} • ${track.genre || ''}</div> </div> <span class="score-dur">${track.duration}</span> </button>).join('');
stageContent.innerHTML = <div class="playlist-header"> <button id="pl-back-btn" class="playlist-back-btn">← К разделам</button> <span class="playlist-breadcrumb">${cat.title}</span> </div> <div class="score-list"> ${rowsHtml} </div>;
document.getElementById('pl-back-btn').addEventListener('click', () => {
state.playlistStep = 'categories';
renderPlaylistView();
});
stageContent.querySelectorAll('.score-row').forEach(row => {
row.addEventListener('click', () => {
const idx = Number(row.dataset.idx);
state.selectedTrack = cat.tracks[idx];
state.playlistStep = 'card';
renderPlaylistView();
});
});
}
function renderTrackCard() {
const track = state.selectedTrack;
if (!track) {
state.playlistStep = 'tracks';
renderPlaylistView();
return;
}
state.currentTheme = track.theme || 'cosmos';
const mediaBlockHtml = track.videoUrl
? `
:
`;
stageContent.innerHTML = <div class="playlist-header"> <button id="pl-back-tracks" class="playlist-back-btn">← К списку</button> <span class="playlist-breadcrumb">${track.category}</span> </div> <div class="song-card"> <div class="song-card-meta">${track.year || ''} • ${track.genre || ''} • ${track.duration}</div> <div class="song-card-title">${track.title}</div> ${mediaBlockHtml} <div class="song-card-desc">${track.fact || ''}</div> </div>;
document.getElementById('pl-back-tracks').addEventListener('click', () => {
stopCardMedia();
state.playlistStep = 'tracks';
renderPlaylistView();
});
// Правило одного активного звука при запуске трека или видео из карточки
const cardAudio = document.getElementById('card-audio-player');
const cardVideo = document.getElementById('card-video-player');
if (cardAudio) {
cardAudio.addEventListener('play', muteRadioForExternalMedia);
}
if (cardVideo) {
cardVideo.addEventListener('play', muteRadioForExternalMedia);
}
}
/* --- 4.3 ТИХИЕ РАЗДЕЛЫ («ЗНАЙ» И «ЗАКАЗ») --- */
function renderKnowView() {
stageContent.innerHTML = `

О проекте BORA FM
Bora FM — музыкальная хроника главных открытий и изобретений в истории Вселенной и человечества: от Большого взрыва до покорения космоса и океанских глубин.
Как устроен эфир
• Радио вещает круглосуточно в едином потоке: все слушатели слышат одну и ту же композицию в одну секунду.
• В разделе «Плейлист» треки сгруппированы по тематическим направлениям и выстроены строго по хронологии.
Все музыкальные композиции и тексты созданы специально для образовательно-просветительского проекта Bora FM. Использование материалов допускается с обязательной ссылкой на источник bora-fm.ru.

Поддержать проект и следить за новинками

`;
}
function renderOrderView() {
stageContent.innerHTML = `

Заказать трек или тему
Предложите учёного, первооткрывателя, изобретение или историческое событие для новых выпусков Bora FM — или закажите персональную песню-историю.
Предложить тему в каталог Bora FM
Заказать персональную песню


Отправить заявку



`;
const form = document.getElementById('order-track-form');
form.addEventListener('submit', (e) => {
e.preventDefault();
const name = document.getElementById('order-name').value.trim();
const type = document.getElementById('order-type').value;
const details = document.getElementById('order-details').value.trim();
const fb = document.getElementById('order-feedback');
fb.style.display = 'block';
fb.innerHTML = Спасибо, <strong>${name}</strong>! Заявка («${type}») сохранена. Вы также можете продублировать её напрямую автору проекта: <em>${details}</em>;
form.reset();
});
}
function renderStubView(title, desc) {
stageContent.innerHTML = `

${title}
${desc}
`;
}
/* ========================================================================
5. СКРЫТЫЙ АДМИН-РЕЖИМ: ТАСОВКА ФАРО (74 + 74)
Активируется 5 быстрыми нажатиями на заголовок «BORA FM»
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
const modal = document.createElement('div');
modal.id = 'admin-faro-modal';
modal.className = 'admin-modal';
modal.innerHTML = <div style="display:flex; justify-content:space-between; align-items:center;"> <h3>Админ: Тасовка Фаро (${state.broadcastOrder.length} треков)</h3> <button id="admin-close-btn" class="playlist-back-btn">Закрыть</button> </div> <div class="admin-controls"> <button id="faro-1-btn" class="admin-btn">Фаро × 1 (74 + 74)</button> <button id="faro-3-btn" class="admin-btn">Фаро × 3 (через 3)</button> <button id="faro-reset-btn" class="admin-btn">Сброс по порядку</button> <button id="faro-copy-btn" class="admin-btn">Копировать JSON</button> </div> <textarea id="admin-faro-out" class="admin-output" readonly></textarea>;
document.querySelector('.center-stage').appendChild(modal);
const outArea = document.getElementById('admin-faro-out');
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
refreshOut();
document.getElementById('faro-1-btn').addEventListener('click', () => {
state.broadcastOrder = faroShuffle(state.broadcastOrder, true);
refreshOut();
});
document.getElementById('faro-3-btn').addEventListener('click', () => {
let arr = [...state.broadcastOrder];
for (let k = 0; k < 3; k++) arr = faroShuffle(arr, true);
state.broadcastOrder = arr;
refreshOut();
});
document.getElementById('faro-reset-btn').addEventListener('click', () => {
state.broadcastOrder = [...state.allTracks];
refreshOut();
});
document.getElementById('faro-copy-btn').addEventListener('click', () => {
outArea.select();
navigator.clipboard?.writeText(outArea.value);
});
document.getElementById('admin-close-btn').addEventListener('click', () => {
modal.remove();
});
}
/* ========================================================================
6. БЕСКОНЕЧНАЯ ЖИВАЯ СЦЕНА (CANVAS: КОСМОС -> НЕБО -> ГОРИЗОНТ -> ЗЕМЛЯ)
======================================================================== */
function initInfinityCanvases() {
const innerCanvas = document.getElementById('infinity-canvas');
const outerCanvas = document.getElementById('outer-bg-canvas');
const iCtx = innerCanvas.getContext('2d');
const oCtx = outerCanvas.getContext('2d');
const palettes = {
cosmos:  ['#070B19', '#0D1B3E', '#162955', '#0B1938'],
sky:     ['#070B19', '#122B5C', '#1F4E8C', '#0B1938'],
horizon: ['#070B19', '#1A2D5A', '#3B426E', '#0B1938'],
earth:   ['#070B19', '#0E2438', '#183A4A', '#0B1938']
};
const stars = Array.from({ length: 90 }, () => ({
x: Math.random(),
y: Math.random() * 0.72,
r: Math.random() * 1.4 + 0.3,
phase: Math.random() * Math.PI * 2,
speed: Math.random() * 0.015 + 0.005
}));
function resize() {
innerCanvas.width = innerCanvas.offsetWidth * (window.devicePixelRatio || 1);
innerCanvas.height = innerCanvas.offsetHeight * (window.devicePixelRatio || 1);
outerCanvas.width = window.innerWidth;
outerCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();
let tick = 0;
function renderFrame() {
tick += 1;
const w = innerCanvas.width;
const h = innerCanvas.height;
const pal = palettes[state.currentTheme] || palettes.cosmos;
// Градиент бесконечности
const grad = iCtx.createLinearGradient(0, 0, 0, h);
grad.addColorStop(0.0, pal[0]);
grad.addColorStop(0.45, pal[1]);
grad.addColorStop(0.78, pal[2]);
grad.addColorStop(1.0, pal[3]);
iCtx.fillStyle = grad;
iCtx.fillRect(0, 0, w, h);
// Звёзды
stars.forEach(s => {
const alpha = 0.35 + 0.55 * Math.sin(tick * s.speed + s.phase);
iCtx.fillStyle = rgba(232, 238, 245, ${alpha.toFixed(2)});
iCtx.beginPath();
iCtx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
iCtx.fill();
});
// Линия перспективы горизонта
const horizonY = h * 0.76;
const glow = iCtx.createRadialGradient(w * 0.5, horizonY, 4, w * 0.5, horizonY, w * 0.55);
glow.addColorStop(0, 'rgba(245, 176, 65, 0.22)');
glow.addColorStop(1, 'rgba(245, 176, 65, 0)');
iCtx.fillStyle = glow;
iCtx.fillRect(0, horizonY - w * 0.3, w, w * 0.6);
// Внешний фон для широких экранов Windows
oCtx.fillStyle = '#03050c';
oCtx.fillRect(0, 0, outerCanvas.width, outerCanvas.height);
requestAnimationFrame(renderFrame);
}
requestAnimationFrame(renderFrame);
}
/* ========================================================================
7. СТАРТ ПРИЛОЖЕНИЯ
======================================================================== */
async function init() {
initInfinityCanvases();
navRadioBtn.addEventListener('click', () => {
stopCardMedia();
switchView('radio');
});
navPlaylistBtn.addEventListener('click', () => {
state.playlistStep = 'categories';
switchView('playlist');
});
dockBtns.forEach(btn => {
btn.addEventListener('click', () => {
stopCardMedia();
switchView(btn.dataset.tab);
});
});
// 5 быстрых кликов по заголовку BORA FM открывают тасовку Фаро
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
// Обновление прогресса и синхронизация эфира каждую секунду
setInterval(() => {
syncRadioStream(false);
updateRadioUI();
}, 1000);
}
document.addEventListener('DOMContentLoaded', init);
})();