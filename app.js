const LIVE_STREAM_URL = 'https://' + 'myradio24.org' + '/bora';
const AUDIO_BASE_URL = 'https://' + 'deremult-sys.github.io' + '/Bora-audio/';

const TRACK_FILES = {
  1: '01-big-bang.m4a',
  2: '02-solar-system.m4a',
  3: '03-moon.m4a',
  4: '04-continents.m4a',
  5: '05-ocean.m4a',
  6: '06-luca.m4a',
  7: '07-oxygen.m4a',
  8: '08-eukaryotes.m4a',
  9: '09-cambrian.m4a',
  10: '10-plants.m4a',
  11: '11-first-breath.m4a',
  12: '12-forest.m4a',
  13: '13-flight.m4a',
  14: '14-egg.m4a',
  15: '15-mammals.m4a',
  16: '16-flower.m4a',
  17: '17-dinosaurs.m4a',
  18: '18-lucy.m4a',
  19: '19-fire.m4a',
  20: '20-ice-age.m4a',
  21: '21-homo-sapiens.m4a'
};

const liveAudio = document.getElementById('live-stream-audio');
const livePlayBtn = document.getElementById('live-play-btn');
const liveBtnText = document.getElementById('live-btn-text');
const volumeSlider = document.getElementById('volume-slider');

const ondemandAudio = document.getElementById('ondemand-audio');
const npCard = document.getElementById('now-playing-card');
const npCloseBtn = document.getElementById('np-close-btn');
const npTitle = document.getElementById('np-title');
const npCycle = document.getElementById('np-cycle');
const npFact = document.getElementById('np-fact-text');
const npVideo = document.getElementById('np-video-player');
const btnShowVideo = document.getElementById('btn-show-video');

let allTracks = [];
let currentCycleFilter = 'all';
let isLivePlaying = false;

volumeSlider.addEventListener('input', (e) => {
  const vol = e.target.value;
  liveAudio.volume = vol;
  ondemandAudio.volume = vol;
  npVideo.volume = vol;
});

if (npCloseBtn) {
  npCloseBtn.addEventListener('click', () => {
    ondemandAudio.pause();
    ondemandAudio.src = '';
    npVideo.pause();
    npVideo.src = '';
    npCard.classList.add('hidden');
  });
}

livePlayBtn.addEventListener('click', () => {
  if (isLivePlaying) {
    liveAudio.pause();
    liveAudio.src = '';
    isLivePlaying = false;
    livePlayBtn.classList.remove('playing');
    liveBtnText.textContent = 'Включить Прямой эфир 24/7';
  } else {
    ondemandAudio.pause();
    npVideo.pause();
    liveAudio.src = LIVE_STREAM_URL + '?t=' + Date.now();
    liveAudio.play().then(() => {
      isLivePlaying = true;
      livePlayBtn.classList.add('playing');
      liveBtnText.textContent = 'Остановить эфир';
    }).catch(() => {
      alert('Нажмите ещё раз для запуска эфира или проверьте, запущен ли поток в MyRadio24.');
    });
  }
});

document.querySelectorAll('.subtab-btn').forEach(btn => {
  btn.addEventListener('click', () => switchSubtab(btn.dataset.subtab));
});

function switchSubtab(subtabName) {
  document.querySelectorAll('.subtab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.subtab-pane').forEach(p => p.classList.remove('active'));

  const activeBtn = document.querySelector(`.subtab-btn[data-subtab="${subtabName}"]`);
  const activePane = document.getElementById('subtab-' + subtabName);
  if (activeBtn) activeBtn.classList.add('active');
  if (activePane) activePane.classList.add('active');

  if (subtabName === 'video') {
    ondemandAudio.pause();
  } else {
    npVideo.pause();
  }
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCycleFilter = btn.dataset.cycle;
    renderTracks();
  });
});

document.getElementById('search-input').addEventListener('input', renderTracks);

function getCycleName(cycle) {
  return cycle === 1 ? 'Цикл I: Хроника Земли' : 'Цикл II: Великие первооткрыватели';
}

function playTrack(track) {
  if (isLivePlaying) {
    liveAudio.pause();
    liveAudio.src = '';
    isLivePlaying = false;
    livePlayBtn.classList.remove('playing');
    liveBtnText.textContent = 'Включить Прямой эфир 24/7';
  }

  npCard.classList.remove('hidden');
  npTitle.textContent = `${track.number}. ${track.title}`;
  npCycle.textContent = getCycleName(track.cycle);
  npFact.textContent = track.fact || 'Историческая справка скоро появится.';

  if (track.videoUrl) {
    btnShowVideo.classList.remove('hidden');
    npVideo.src = track.videoUrl;
  } else {
    btnShowVideo.classList.add('hidden');
    npVideo.pause();
    npVideo.src = '';
  }

  switchSubtab('fact');

  const fileName = (track.cycle === 1) ? TRACK_FILES[track.number] : null;

  const finalUrl = fileName ? (AUDIO_BASE_URL + fileName) : (track.audioUrl && !track.audioUrl.startsWith('http') ? AUDIO_BASE_URL + track.audioUrl : track.audioUrl);

  ondemandAudio.src = finalUrl;
  ondemandAudio.load();
  ondemandAudio.play().catch(err => console.log('Playback prevented:', err));

  npCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function renderTracks() {
  const list = document.getElementById('tracks-list');
  const query = document.getElementById('search-input').value.toLowerCase().trim();
  list.innerHTML = '';

  const filtered = allTracks.filter(t => {
    const matchesCycle = currentCycleFilter === 'all' || String(t.cycle) === currentCycleFilter;
    const matchesSearch = !query || t.title.toLowerCase().includes(query) || (t.fact && t.fact.toLowerCase().includes(query));
    return matchesCycle && matchesSearch;
  });

  filtered.forEach(track => {
    const card = document.createElement('div');
    card.className = 'track-card';
    card.innerHTML = `
      <div class="track-info">
        <div class="track-title">${track.number}. ${track.title}</div>
        <div class="track-meta">${getCycleName(track.cycle)} • ${track.duration}</div>
      </div>
      <button class="track-play-icon" aria-label="Слушать">▶</button>
    `;
    card.addEventListener('click', () => playTrack(track));
    list.appendChild(card);
  });
}

Promise.all([
  fetch('tracks.json').then(res => res.json()),
  fetch('tracks-cycle2.json').then(res => res.ok ? res.json() : []).catch(() => [])
])
  .then(([cycle1, cycle2]) => {
    allTracks = [...cycle1, ...cycle2];
    renderTracks();
  })
  .catch(err => console.error('Ошибка загрузки каталога:', err));
