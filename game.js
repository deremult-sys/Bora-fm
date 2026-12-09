(function () {
  function initHomoBoraTamagotchi() {
    const gameTabBtn = document.querySelector('.tab-btn[data-tab="game"]');
    const gameBox = document.getElementById('game-container');
    const container = document.querySelector('.game-box-preview');
    if (!container) return;

    if (gameTabBtn) gameTabBtn.textContent = '🥚 Хомо Бора';
    if (gameBox) {
      const title = gameBox.querySelector('h2');
      const desc = gameBox.querySelector('p');
      if (title) title.textContent = '🥚 Тамагочи «Хомо Бора»';
      if (desc) desc.innerHTML = 'Вырасти своего героя от клетки до человека! Включи эфир для роста <b>×2</b> • <a href="runner.html" style="color:#f59e0b;text-decoration:underline;">🏃 Играть в Раннер</a>';
    }

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById('tab-' + btn.dataset.tab);
        if (!target) return;
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.tab-section').forEach((s) => s.classList.remove('active'));
        btn.classList.add('active');
        target.classList.add('active');
      });
    });

    const STAGES = [
      { name: 'Загадочное Яйцо', food: 'Тепло воды', bg: '#0c192c', ground: '#162d4c', color: '#fde047', xpMax: 200 },
      { name: 'Головастик LUCA', food: 'Планктон', bg: '#092230', ground: '#113a4f', color: '#38bdf8', xpMax: 500 },
      { name: 'Малыш-Динозаврик', food: 'Папоротник', bg: '#132418', ground: '#1e3b26', color: '#4ade80', xpMax: 950 },
      { name: 'Пушистик-Зверёк', food: 'Лесные ягоды', bg: '#221729', ground: '#382445', color: '#c084fc', xpMax: 1500 },
      { name: 'Австралопитек Люси', food: 'Спелый манго', bg: '#261b12', ground: '#422e1d', color: '#fb923c', xpMax: 2200 },
      { name: 'Первобытный Бора', food: 'Окорок мамонта', bg: '#1f1212', ground: '#381e1e', color: '#f97316', xpMax: 3000 },
      { name: 'Человек Bora FM', food: 'Пицца и кофе', bg: '#111827', ground: '#1f2937', color: '#f59e0b', xpMax: 3000 }
    ];

    let pet = JSON.parse(localStorage.getItem('bora_tama_v1') || 'null') || {
      name: 'Борик',
      stage: 0,
      xp: 0,
      hunger: 85,
      energy: 90,
      sleeping: false,
      lastTick: Date.now()
    };

    const now = Date.now();
    const diffSec = Math.min(3600 * 8, Math.floor((now - pet.lastTick) / 1000));
    if (diffSec > 5) {
      pet.hunger = Math.max(15, pet.hunger - diffSec * 0.008);
      pet.energy = pet.sleeping
        ? Math.min(100, pet.energy + diffSec * 0.03)
        : Math.max(15, pet.energy - diffSec * 0.006);
      pet.lastTick = now;
    }

    function savePet() {
      pet.lastTick = Date.now();
      localStorage.setItem('bora_tama_v1', JSON.stringify(pet));
    }

    function isRadioPlaying() {
      const live = document.getElementById('live-stream-audio');
      const track = document.getElementById('ondemand-audio');
      return (live && !live.paused && live.src) || (track && !track.paused && track.src);
    }

    container.innerHTML = '';
    container.style.display = 'block';
    container.style.width = '100%';
    container.style.boxSizing = 'border-box';
    container.style.border = '1px solid #f59e0b';
    container.style.background = '#090d16';
    container.style.height = 'auto';
    container.style.padding = '12px';
    container.style.borderRadius = '12px';
    container.style.userSelect = 'none';
    container.style.webkitUserSelect = 'none';

    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;font-size:13px;">
        <div><b id="tama-name" style="color:#f59e0b;cursor:pointer;">${pet.name} ✎</b> • <span id="tama-stage" style="color:#e5e7eb;"></span></div>
        <div id="tama-boost" style="padding:2px 8px;border-radius:10px;font-size:11px;font-weight:700;white-space:nowrap;"></div>
      </div>
      <canvas id="tama-canvas" style="width:100%;height:200px;border-radius:10px;display:block;margin-bottom:10px;"></canvas>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:10px;font-size:11px;text-align:center;">
        <div style="background:#111827;padding:6px 4px;border-radius:8px;">🍖 Сытость: <b id="val-hunger" style="color:#4ade80;">100%</b></div>
        <div style="background:#111827;padding:6px 4px;border-radius:8px;">⚡ Бодрость: <b id="val-energy" style="color:#38bdf8;">100%</b></div>
        <div style="background:#111827;padding:6px 4px;border-radius:8px;">🧬 Рост: <b id="val-xp" style="color:#f59e0b;">0%</b></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;">
        <button id="btn-feed" style="background:#1f2937;color:#f3f4f6;border:1px solid #374151;padding:9px 4px;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;">🍖 Покормить</button>
        <button id="btn-play" style="background:#1f2937;color:#f3f4f6;border:1px solid #374151;padding:9px 4px;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;">🎾 Поиграть</button>
        <button id="btn-sleep" style="background:#1f2937;color:#f3f4f6;border:1px solid #374151;padding:9px 4px;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;">💤 Сон</button>
      </div>
    `;

    const canvas = document.getElementById('tama-canvas');
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = 300);
    let height = (canvas.height = 200);
    let frame = 0;
    let bounce = 0;
    let floatText = '';
    let floatTimer = 0;

    function showBubble(txt) {
      floatText = txt;
      floatTimer = 55;
      bounce = -14;
    }

    document.getElementById('tama-name').addEventListener('click', () => {
      const next = prompt('Как назовём питомца?', pet.name);
      if (next && next.trim()) {
        pet.name = next.trim().slice(0, 14);
        document.getElementById('tama-name').textContent = pet.name + ' ✎';
        savePet();
      }
    });
    document.getElementById('btn-feed').addEventListener('click', () => {
      if (pet.sleeping) { showBubble('Тсс, он спит!'); return; }
      const st = STAGES[pet.stage];
      pet.hunger = Math.min(100, pet.hunger + 22);
      pet.xp += isRadioPlaying() ? 24 : 12;
      showBubble('Ням! ' + st.food);
      checkEvolution();
      savePet();
    });

    document.getElementById('btn-play').addEventListener('click', () => {
      if (pet.sleeping) { showBubble('Сначала разбуди!'); return; }
      if (pet.energy < 15) { showBubble('Устал, нужен сон...'); return; }
      pet.energy = Math.max(0, pet.energy - 12);
      pet.hunger = Math.max(0, pet.hunger - 8);
      pet.xp += isRadioPlaying() ? 36 : 18;
      showBubble('Ура! +Опыт');
      checkEvolution();
      savePet();
    });

    document.getElementById('btn-sleep').addEventListener('click', () => {
      pet.sleeping = !pet.sleeping;
      showBubble(pet.sleeping ? 'Баю-бай... Zzz' : 'Доброе утро!');
      savePet();
    });

    function checkEvolution() {
      const st = STAGES[pet.stage];
      if (pet.stage < STAGES.length - 1 && pet.xp >= st.xpMax) {
        pet.stage++;
        pet.xp = 0;
        showBubble('🎉 ЭВОЛЮЦИЯ!');
      }
    }

    setInterval(() => {
      const radioOn = isRadioPlaying();
      const mult = radioOn ? 2 : 1;

      if (pet.sleeping) {
        pet.energy = Math.min(100, pet.energy + 1.8);
        if (pet.energy >= 100) pet.sleeping = false;
      } else {
        pet.hunger = Math.max(0, pet.hunger - 0.14);
        pet.energy = Math.max(0, pet.energy - 0.11);
        if (pet.hunger > 20 && pet.energy > 15) {
          pet.xp += 1.2 * mult;
          checkEvolution();
        }
      }

      const st = STAGES[pet.stage];
      document.getElementById('tama-stage').textContent = st.name;
      document.getElementById('val-hunger').textContent = Math.round(pet.hunger) + '%';
      document.getElementById('val-energy').textContent = Math.round(pet.energy) + '%';
      const pct = pet.stage === STAGES.length - 1 ? 100 : Math.min(100, Math.round((pet.xp / st.xpMax) * 100));
      document.getElementById('val-xp').textContent = pct + '%';
      document.getElementById('btn-sleep').textContent = pet.sleeping ? '☀️ Разбудить' : '💤 Сон';

      const boostEl = document.getElementById('tama-boost');
      if (radioOn) {
        boostEl.textContent = '🎵 Эфир: Рост ×2';
        boostEl.style.background = 'rgba(245,158,11,0.2)';
        boostEl.style.color = '#fbbf24';
      } else {
        boostEl.textContent = '🔇 Включи радио ×2';
        boostEl.style.background = '#1f2937';
        boostEl.style.color = '#9ca3af';
      }
      savePet();
    }, 1000);

    function drawPet() {
      frame++;
      if (canvas.clientWidth > 0 && width !== canvas.clientWidth) {
        width = canvas.width = canvas.clientWidth;
      }
      if (bounce < 0) bounce += 1.2;

      const st = STAGES[pet.stage];
      const radioOn = isRadioPlaying();
      const cx = width / 2;
      const cy = 122 + bounce + (pet.sleeping ? 6 : Math.sin(frame * (radioOn ? 0.16 : 0.06)) * (radioOn ? 5 : 2));

      ctx.fillStyle = pet.sleeping ? '#05070d' : st.bg;
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = pet.sleeping ? '#0c111d' : st.ground;
      ctx.fillRect(0, 152, width, 48);

      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.beginPath();
      ctx.ellipse(cx, 160, 28, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(cx, cy);
      if (radioOn && !pet.sleeping) ctx.rotate(Math.sin(frame * 0.12) * 0.08);

      ctx.fillStyle = st.color;
      if (pet.stage === 0) {
        ctx.beginPath();
        ctx.ellipse(0, 0, 22, 28, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (pet.stage === 1) {
        ctx.beginPath();
        ctx.ellipse(-4, 4, 22, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(16, 4);
        ctx.lineTo(34, -4 + Math.sin(frame * 0.25) * 6);
        ctx.lineTo(34, 12 + Math.sin(frame * 0.25) * 6);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.roundRect(-20, -24, 40, 48, 16);
        ctx.fill();

        if (pet.stage === 2) {
          ctx.fillStyle = '#15803d';
          ctx.fillRect(-6, -32, 12, 10);
        } else if (pet.stage === 3) {
          ctx.beginPath();
          ctx.arc(-14, -24, 8, 0, Math.PI * 2);
          ctx.arc(14, -24, 8, 0, Math.PI * 2);
          ctx.fill();
        } else if (pet.stage === 6) {
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(0, -6, 24, Math.PI, 0);
          ctx.stroke();
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(-27, -10, 7, 14);
          ctx.fillRect(20, -10, 7, 14);
        }
      }

      const blink = frame % 140 < 6;
      if (pet.sleeping || blink) {
        ctx.strokeStyle = '#111827';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-11, -4); ctx.lineTo(-4, -4);
        ctx.moveTo(4, -4); ctx.lineTo(11, -4);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-8, -5, 5.5, 0, Math.PI * 2);
        ctx.arc(8, -5, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#090d16';
        ctx.beginPath();
        ctx.arc(-7, -5, 2.6, 0, Math.PI * 2);
        ctx.arc(9, -5, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = '#111827';
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (pet.hunger < 30) {
        ctx.arc(0, 10, 5, Math.PI, 0);
      } else {
        ctx.arc(0, 5, 6, 0, Math.PI);
      }
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 14px sans-serif';
      if (pet.sleeping) {
        ctx.fillText('Zzz...', cx + 26, cy - 26 - (frame % 30) * 0.4);
      } else if (radioOn) {
        ctx.fillText('♪', cx - 38, cy - 20 - Math.sin(frame * 0.1) * 6);
        ctx.fillText('♫', cx + 30, cy - 26 - Math.cos(frame * 0.1) * 6);
      }

      if (floatTimer > 0) {
        floatTimer--;
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(floatText, cx, 28);
      }

      requestAnimationFrame(drawPet);
    }

    drawPet();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHomoBoraTamagotchi);
  } else {
    initHomoBoraTamagotchi();
  }
})();
