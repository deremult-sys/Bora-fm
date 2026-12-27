    function initSnow() {
      snowflakes = [];
      for (let i = 0; i < 42; i++) {
        snowflakes.push({
          x: Math.random() * cw,
          y: Math.random() * ch,
          r: 1.2 + Math.random() * 2.4,
          vy: 0.9 + Math.random() * 1.6,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    let eggPickups = [];
    let pickupTimer = 0;

    function spawnEggPickup() {
      const horizonY = ch * 0.52;
      eggPickups.push({
        x: Math.random() > 0.5 ? 24 : cw - 24,
        y: 65 + Math.random() * (horizonY - 95),
        vx: (Math.random() > 0.5 ? 1 : -1) * (1.1 + Math.random() * 0.7),
        vy: (Math.random() - 0.5) * 0.6,
        radius: 15,
        bonus: 3,
        pulse: 0
      });
    }

    function setupLevel() {
      const lvl = getLvl();
      eggsLeft = lvl.eggsTotal;
      eggs = [];
      iceBlocks = [];
      eggPickups = [];
      pickupTimer = 2.5;
      particles = [];
      floatTexts = [];
      calmWindTimer = 0;
      hurricaneTimer = 0;

      wind = (Math.random() - 0.5) * lvl.windMax;
      windTarget = wind;
      windChangeTimer = 0;

      const horizonY = ch * 0.52;

      penguins.length = 0;
      // Синий пингвин (свободный полёт 360° выше линии горизонта)
      penguins.push({
        id: 'blue',
        type: 'blue',
        x: cw * 0.30,
        y: horizonY * 0.42,
        vx: 1.35,
        vy: 0.75,
        angle: 0.4,
        turnSpeed: 0.024,
        speed: 1.65,
        radius: 20,
        color: '#38BDF8',
        belly: '#E0F2FE',
        bobPhase: 0,
        pointerId: null,
        downX: 0,
        downY: 0,
        moved: false,
        cooldown: 0,
        flap: 0
      });

      // Золотой пингвин (свободный полёт 360° выше линии горизонта)
      penguins.push({
        id: 'gold',
        type: 'gold',
        x: cw * 0.70,
        y: horizonY * 0.68,
        vx: -1.25,
        vy: -0.65,
        angle: 2.6,
        turnSpeed: -0.021,
        speed: 1.45,
        radius: 20,
        color: '#FFD166',
        belly: '#FFFBEB',
        bobPhase: 1.7,
        pointerId: null,
        downX: 0,
        downY: 0,
        moved: false,
        cooldown: 0,
        flap: 0
      });

      // Гнёзда-цели внизу экрана
      const groundY = ch - 26;
      nests = lvl.nests.map((n, idx) => ({
        id: idx,
        x: cw * n.rx,
        y: groundY,
        radius: 22,
        iced: n.iced,
        filled: false,
        pulse: Math.random() * Math.PI * 2
      }));

      // Дрейфующие льдины-преграды ниже линии горизонта
      for (let i = 0; i < lvl.iceBlockers; i++) {
        iceBlocks.push({
          x: cw * (0.25 + (i * 0.5) / Math.max(1, lvl.iceBlockers)),
          y: horizonY + 42 + (i % 2) * 48,
          w: 58,
          h: 14,
          vx: (i % 2 === 0 ? 1 : -1) * (0.75 + levelIdx * 0.08)
        });
      }

      // Летающая абсурдная штука (Жаба / чудик эпохи)
      absurdCreature = {
        emoji: lvl.absurdEmoji,
        name: lvl.absurdName,
        x: cw * 0.5,
        y: horizonY + 14,
        vx: 1.35 + levelIdx * 0.12,
        vy: 0.45,
        radius: 22,
        spin: 0,
        hitCooldown: 0,
        scaleAnim: 1
      };

      initSnow();
      updateHud();
    }

    function resetGame() {
      resize();
      levelIdx = 0;
      score = 0;
      isPaused = false;
      pauseBtn.textContent = '⏸';
      lastTick = performance.now();
      setupLevel();
    }

    function spawnEggFromPenguin(p) {
      if (eggsLeft <= 0 || p.cooldown > 0) return;
      eggsLeft -= 1;
      p.cooldown = 0.22;
      p.flap = 1;
      playSfx('drop');

      // Быстрый начальный импульс вниз для динамичного полёта яйца
      eggs.push({
        x: p.x,
        y: p.y + p.radius + 4,
        vx: wind * (p.type === 'gold' ? 0.65 : 0.25) + p.vx * 0.25,
        vy: p.type === 'blue' ? 4.6 : 2.9,
        type: p.type,
        radius: 8,
        rot: 0,
        returningTo: null,
        absurdCooldown: 0
      });

      addBurst(p.x, p.y + 10, p.color, 8);
      updateHud();
    }

    // 8 хаотичных реакций абсурдной жабы при касании яйца!
    function triggerAbsurdReaction(egg, creature) {
      creature.hitCooldown = 0.45;
      creature.scaleAnim = 1.45;
      egg.absurdCooldown = 0.55;
      playSfx('bam');

      const actionIndex = Math.floor(Math.random() * 8);

      if (actionIndex === 0) {
        egg.vx = (Math.random() > 0.5 ? 1 : -1) * (3.6 + Math.random() * 2);
        egg.vy = -5.2;
        addBurst(creature.x, creature.y, '#00F5FF', 18);
        addFloat(creature.x, creature.y - 18, 'БАМ! Рикошет!', '#00F5FF');
      } else if (actionIndex === 1) {
        egg.dead = true;
        addBurst(creature.x, creature.y, '#FF4D6D', 20);
        addFloat(creature.x, creature.y - 18, 'КВА! Съедено (-1)!', '#FF4D6D');
      } else if (actionIndex === 2) {
        const targetP = penguins.find(p => p.type === egg.type) || penguins[0];
        egg.returningTo = targetP;
        addBurst(creature.x, creature.y, '#58D68D', 18);
        addFloat(creature.x, creature.y - 18, 'БУМЕРАНГ (+1 🥚)!', '#58D68D');
      } else if (actionIndex === 3) {
        egg.vx = -2.4;
        egg.vy = -3.2;
        eggs.push({
          x: egg.x + 8,
          y: egg.y,
          vx: 2.4,
          vy: -3.2,
          type: egg.type,
          radius: 8,
          rot: 0,
          returningTo: null,
          absurdCooldown: 0.65
        });
        addBurst(creature.x, creature.y, '#FFD166', 22);
        addFloat(creature.x, creature.y - 18, 'ДВОЙНЯ! ×2 яйца!', '#FFD166');
      } else if (actionIndex === 4) {
        score += 300;
        egg.type = 'gold';
        egg.vy = 2.8;
        addBurst(creature.x, creature.y, '#F5B041', 24);
        addFloat(creature.x, creature.y - 18, 'КУШ! +300 очков!', '#F5B041');
        updateHud();
      } else if (actionIndex === 5) {
        calmWindTimer = 5;
        hurricaneTimer = 0;
        wind = 0;
        windTarget = 0;
        addBurst(creature.x, creature.y, '#00F5D4', 18);
        addFloat(creature.x, creature.y - 18, 'ШТИЛЬ на 5 сек!', '#00F5D4');
        updateHud();
      } else if (actionIndex === 6) {
        hurricaneTimer = 4;
        calmWindTimer = 0;
        wind = (wind >= 0 ? -1 : 1) * (getLvl().windMax * 1.45 + 1.5);
        windTarget = wind;
        addBurst(creature.x, creature.y, '#C084FC', 20);
        addFloat(creature.x, creature.y - 18, 'АПЧХИ! Ураган!', '#C084FC');
        updateHud();
      } else {
        const openNests = nests.filter(n => !n.filled);
        if (openNests.length > 0) {
          const dest = openNests[Math.floor(Math.random() * openNests.length)];
          egg.x = dest.x;
          egg.y = dest.y - 72;
          egg.vx = 0;
          egg.vy = 4.5;
          addBurst(dest.x, egg.y, '#38BDF8', 22);
          addFloat(creature.x, creature.y - 18, 'ТЕЛЕПОРТ к гнезду!', '#38BDF8');
        }
      }
    }

    startBtn.addEventListener('click', () => {
      overlay.style.display = 'none';
      resetGame();
      isRunning = true;
      syncAudio();
    });

    canvas.addEventListener('pointerdown', (e) => {
      if (!isRunning) return;
      if (isPaused) {
        togglePause(false);
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;

      let picked = null;
      let bestDist = Infinity;
      for (const p of penguins) {
        if (p.pointerId !== null) continue;
        const d = Math.hypot(px - p.x, py - p.y);
        if (d <= p.radius * 2.0 && d < bestDist) {
          bestDist = d;
          picked = p;
        }
      }

      if (picked) {
        picked.pointerId = e.pointerId;
        picked.downX = px;
        picked.downY = py;
        picked.moved = false;
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!isRunning || isPaused) return;
      const p = penguins.find(item => item.pointerId === e.pointerId);
      if (!p) return;

      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const horizonLimit = ch * 0.52 - p.radius - 4;

      if (Math.hypot(px - p.downX, py - p.downY) > 9) {
        p.moved = true;
      }
      p.x = Math.max(p.radius + 10, Math.min(cw - p.radius - 10, px));
      p.y = Math.max(p.radius + 12, Math.min(horizonLimit, py));
    });

    function handlePointerUp(e) {
      const p = penguins.find(item => item.pointerId === e.pointerId);
      if (!p) return;
      p.pointerId = null;
      if (!p.moved && isRunning && !isPaused) {
        spawnEggFromPenguin(p);
      }
    }

    canvas.addEventListener('pointerup', handlePointerUp);
    canvas.addEventListener('pointercancel', handlePointerUp);

    function checkRoundStatus() {
      const allFilled = nests.every(n => n.filled);
      if (allFilled) {
        const savedBonus = eggsLeft * 120;
        score += savedBonus;
        updateHud();
        addFloat(cw * 0.5, ch * 0.45, `ЭПОХА ПРОЙДЕНА! +${savedBonus}`, '#FFD166');
        levelIdx += 1;
        setTimeout(() => {
          if (isRunning) setupLevel();
        }, 900);
        return;
      }

      if (eggsLeft <= 0 && eggs.length === 0) {
        isRunning = false;
        const lvl = getLvl();
        ovTitle.textContent = 'Яйца кончились!';
        ovSub.textContent = `${lvl.name}`;
        ovDesc.textContent = `Ваш счёт: ${score} очков. Попробуйте снова рассчитать ветер и ловить бонусы +3 🥚!`;
        startBtn.textContent = 'Повторить попытку';
        overlay.style.display = 'flex';
      }
    }
    function updatePhysics(dt) {
      if (!isRunning || isPaused) return;
      const lvl = getLvl();
      const horizonY = ch * 0.52;

      // Погода и ветер
      if (calmWindTimer > 0) {
        calmWindTimer = Math.max(0, calmWindTimer - dt);
        wind = 0;
        if (calmWindTimer === 0) updateHud();
      } else if (hurricaneTimer > 0) {
        hurricaneTimer = Math.max(0, hurricaneTimer - dt);
        if (hurricaneTimer === 0) {
          windTarget = (Math.random() - 0.5) * lvl.windMax;
          updateHud();
        }
      } else {
        windChangeTimer += dt;
        if (windChangeTimer >= 4.5) {
          windChangeTimer = 0;
          windTarget = (Math.random() * 2 - 1) * lvl.windMax;
        }
        wind += (windTarget - wind) * Math.min(1, dt * 1.8);
        if (Math.random() < 0.08) updateHud();
      }

      // Спавн капсул пополнения запаса яиц (+3 🥚)
      pickupTimer -= dt;
      if (pickupTimer <= 0 && eggPickups.length < 1) {
        pickupTimer = 7.5;
        spawnEggPickup();
      }

      for (let i = eggPickups.length - 1; i >= 0; i--) {
        const pk = eggPickups[i];
        pk.pulse += dt * 5;
        pk.x += pk.vx;
        pk.y += pk.vy + Math.sin(pk.pulse * 0.6) * 0.35;

        if (pk.x < 18 || pk.x > cw - 18) pk.vx *= -1;
        if (pk.y < 32) pk.vy = Math.abs(pk.vy);
        if (pk.y > horizonY - 18) pk.vy = -Math.abs(pk.vy);

        // Если пингвин пролетел через капсулу — пополнение!
        let collected = false;
        for (const p of penguins) {
          if (Math.hypot(p.x - pk.x, p.y - pk.y) < p.radius + pk.radius) {
            collected = true;
            break;
          }
        }
        if (collected) {
          eggsLeft += pk.bonus;
          updateHud();
          playSfx('nest');
          addBurst(pk.x, pk.y, '#FFD166', 18);
          addFloat(pk.x, pk.y - 12, `+${pk.bonus} 🥚 В ЗАПАС!`, '#FFD166');
          eggPickups.splice(i, 1);
        }
      }

      // Свободный полёт пингвинов 360° до линии горизонта
      penguins.forEach(p => {
        p.bobPhase += dt * 3.5;
        if (p.cooldown > 0) p.cooldown = Math.max(0, p.cooldown - dt);
        if (p.flap > 0) p.flap = Math.max(0, p.flap - dt * 3.5);

        if (p.pointerId === null) {
          p.angle += p.turnSpeed + Math.sin(p.bobPhase * 0.4) * 0.014;
          p.vx = Math.cos(p.angle) * p.speed;
          p.vy = Math.sin(p.angle) * p.speed;

          p.x += p.vx;
          p.y += p.vy;

          const minX = p.radius + 12;
          const maxX = cw - p.radius - 12;
          const minY = p.radius + 14;
          const maxY = horizonY - p.radius - 4;

          if (p.x < minX) {
            p.x = minX;
            p.angle = Math.PI - p.angle;
          } else if (p.x > maxX) {
            p.x = maxX;
            p.angle = Math.PI - p.angle;
          }

          if (p.y < minY) {
            p.y = minY;
            p.angle = -p.angle;
          } else if (p.y > maxY) {
            p.y = maxY;
            p.angle = -p.angle;
          }
        }
      });

      // Дрейфующие льдины
      iceBlocks.forEach(b => {
        b.x += b.vx;
        if (b.x - b.w * 0.5 < 10 || b.x + b.w * 0.5 > cw - 10) {
          b.vx *= -1;
        }
      });

      // Летающая абсурдная штука (Жаба / чудик эпохи)
      if (absurdCreature) {
        if (absurdCreature.hitCooldown > 0) absurdCreature.hitCooldown = Math.max(0, absurdCreature.hitCooldown - dt);
        absurdCreature.scaleAnim += (1 - absurdCreature.scaleAnim) * Math.min(1, dt * 8);
        absurdCreature.spin = Math.sin(performance.now() * 0.004) * 0.22;

        absurdCreature.x += absurdCreature.vx;
        absurdCreature.y += Math.sin(performance.now() * 0.0025) * 0.65;
        if (absurdCreature.x < absurdCreature.radius + 16 || absurdCreature.x > cw - absurdCreature.radius - 16) {
          absurdCreature.vx *= -1;
        }
      }

      // Снежинки
      snowflakes.forEach(s => {
        s.phase += dt * 2;
        s.x += wind * 0.8 + Math.sin(s.phase) * 0.35;
        s.y += s.vy;
        if (s.x < 0) s.x += cw;
        if (s.x > cw) s.x -= cw;
        if (s.y > ch) {
          s.y = -4;
          s.x = Math.random() * cw;
        }
      });

      // Быстрый полёт яиц
      for (let i = eggs.length - 1; i >= 0; i--) {
        const egg = eggs[i];
        if (egg.absurdCooldown > 0) egg.absurdCooldown = Math.max(0, egg.absurdCooldown - dt);

        if (egg.returningTo) {
          const dx = egg.returningTo.x - egg.x;
          const dy = egg.returningTo.y - egg.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 18) {
            eggsLeft += 1;
            updateHud();
            addBurst(egg.returningTo.x, egg.returningTo.y, '#58D68D', 12);
            addFloat(egg.returningTo.x, egg.returningTo.y + 18, '+1 🥚 вернулось!', '#58D68D');
            eggs.splice(i, 1);
            checkRoundStatus();
            continue;
          }
          egg.x += (dx / dist) * 8.5;
          egg.y += (dy / dist) * 8.5;
          egg.rot += 0.28;
          continue;
        }

        const isGold = egg.type === 'gold';
        const gravity = isGold ? 0.14 : 0.26;
        const windInfluence = isGold ? 0.075 : 0.028;

        egg.vx += wind * windInfluence;
        egg.vx *= 0.988;
        egg.vy = Math.min(isGold ? 6.8 : 9.8, egg.vy + gravity);

        egg.x += egg.vx;
        egg.y += egg.vy;
        egg.rot += egg.vx * 0.06;

        // Отскок от боковых краёв экрана
        if (egg.x < egg.radius + 4) {
          egg.x = egg.radius + 4;
          egg.vx = Math.abs(egg.vx) * 0.78;
        } else if (egg.x > cw - egg.radius - 4) {
          egg.x = cw - egg.radius - 4;
          egg.vx = -Math.abs(egg.vx) * 0.78;
        }

        // Попадание яйцом в капсулу пополнения запаса (+3 🥚)
        for (let k = eggPickups.length - 1; k >= 0; k--) {
          const pk = eggPickups[k];
          if (Math.hypot(egg.x - pk.x, egg.y - pk.y) < egg.radius + pk.radius) {
            eggsLeft += pk.bonus;
            updateHud();
            playSfx('nest');
            addBurst(pk.x, pk.y, '#FFD166', 20);
            addFloat(pk.x, pk.y - 12, `+${pk.bonus} 🥚 ПОПОЛНЕНИЕ!`, '#FFD166');
            eggPickups.splice(k, 1);
          }
        }

        // Касание абсурдной жабы / чудика
        if (absurdCreature && egg.absurdCooldown <= 0) {
          const dAbsurd = Math.hypot(egg.x - absurdCreature.x, egg.y - absurdCreature.y);
          if (dAbsurd < egg.radius + absurdCreature.radius) {
            triggerAbsurdReaction(egg, absurdCreature);
            if (egg.dead) {
              eggs.splice(i, 1);
              checkRoundStatus();
              continue;
            }
          }
        }

        // Столкновение с дрейфующей льдиной
        for (const b of iceBlocks) {
          if (
            Math.abs(egg.x - b.x) < b.w * 0.5 + egg.radius &&
            Math.abs(egg.y - b.y) < b.h * 0.5 + egg.radius
          ) {
            egg.vy = -Math.abs(egg.vy) * 0.62;
            egg.vx += (egg.x < b.x ? -1.6 : 1.6);
            egg.y = b.y - b.h * 0.5 - egg.radius - 1;
            playSfx('ice_break');
            addBurst(egg.x, egg.y, '#AED6F1', 8);
          }
        }

        // Попадание в гнёзда внизу
        let landed = false;
        for (const n of nests) {
          if (n.filled) continue;
          const distNest = Math.hypot(egg.x - n.x, egg.y - n.y);
          if (distNest < n.radius + egg.radius * 0.65) {
            landed = true;
            if (n.iced) {
              if (egg.type === 'blue') {
                n.iced = false;
                playSfx('ice_break');
                addBurst(n.x, n.y - 6, '#38BDF8', 20);
                addFloat(n.x, n.y - 24, 'ЛЁД ПРОБИТ!', '#38BDF8');
              } else {
                playSfx('miss');
                addBurst(n.x, n.y - 6, '#FFD166', 12);
                addFloat(n.x, n.y - 24, 'Нужен Синий пингвин!', '#FFD166');
              }
            } else {
              n.filled = true;
              const pts = egg.type === 'gold' ? 250 : 150;
              score += pts;
              playSfx('nest');
              addBurst(n.x, n.y - 6, '#58D68D', 24);
              addFloat(n.x, n.y - 24, `В ГНЕЗДО! +${pts}`, '#58D68D');
              updateHud();
            }
            break;
          }
        }

        if (landed) {
          eggs.splice(i, 1);
          checkRoundStatus();
          continue;
        }

        // Падение в снег мимо гнёзд
        if (egg.y > ch - 12) {
          playSfx('miss');
          addBurst(egg.x, ch - 14, '#E8EEF5', 10);
          addFloat(egg.x, ch - 26, 'В сугроб!', '#8FA3BF');
          eggs.splice(i, 1);
          checkRoundStatus();
        }
      }

      // Частицы и текст
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life -= dt * 2.1;
        if (pt.life <= 0) particles.splice(i, 1);
      }

      for (let i = floatTexts.length - 1; i >= 0; i--) {
        const ft = floatTexts[i];
        ft.y -= 26 * dt;
        ft.life -= dt * 0.95;
        if (ft.life <= 0) floatTexts.splice(i, 1);
      }
    }

    function drawPenguin(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      const bank = Math.max(-0.35, Math.min(0.35, p.vx * 0.16));
      ctx.rotate(bank);

      // Крылья (машут при сбросе яйца)
      const wingAngle = p.flap > 0 ? Math.sin(p.flap * Math.PI * 3) * 0.75 : 0.2 + Math.sin(p.bobPhase * 1.4) * 0.12;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(-p.radius + 1, 2, 6, 12, -wingAngle, 0, Math.PI * 2);
      ctx.ellipse(p.radius - 1, 2, 6, 12, wingAngle, 0, Math.PI * 2);
      ctx.fill();

      // Тело пингвина
      ctx.beginPath();
      ctx.ellipse(0, 0, p.radius * 0.85, p.radius, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 2.4;
      ctx.fill();
      ctx.stroke();

      // Светлое брюшко
      ctx.beginPath();
      ctx.ellipse(0, 3, p.radius * 0.54, p.radius * 0.68, 0, 0, Math.PI * 2);
      ctx.fillStyle = p.belly;
      ctx.fill();

      // Глаза и клюв
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-5, -7, 3.2, 0, Math.PI * 2);
      ctx.arc(5, -7, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(-4.5, -7, 1.5, 0, Math.PI * 2);
      ctx.arc(4.5, -7, 1.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.moveTo(-4, -3);
      ctx.lineTo(4, -3);
      ctx.lineTo(0, 2);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    function drawFrame(now) {
      const dt = Math.min(0.05, (now - lastTick) / 1000);
      lastTick = now;
      const lvl = getLvl();
      const horizonY = ch * 0.52;

      updatePhysics(dt);

      // Небо Антарктики
      const bg = ctx.createLinearGradient(0, 0, 0, ch);
      bg.addColorStop(0, lvl.bgTop);
      bg.addColorStop(1, lvl.bgBot);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cw, ch);

      // Светящаяся линия горизонта (ниже неё пингвины не опускаются)
      ctx.save();
      ctx.strokeStyle = 'rgba(133, 193, 233, 0.28)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(12, horizonY);
      ctx.lineTo(cw - 12, horizonY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = 'rgba(133, 193, 233, 0.45)';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('ГОРИЗОНТ', cw - 14, horizonY - 5);
      ctx.restore();

      // Флюгер ветра на линии горизонта по центру
      ctx.save();
      ctx.translate(cw * 0.5, horizonY);
      const wLen = Math.max(-44, Math.min(44, wind * 10));
      if (Math.abs(wLen) > 2) {
        ctx.strokeStyle = hurricaneTimer > 0 ? '#C084FC' : '#38BDF8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(wLen, 0);
        ctx.stroke();
      }
      ctx.restore();

      // Капсулы пополнения запаса яиц (+3 🥚)
      eggPickups.forEach(pk => {
        const r = pk.radius + Math.sin(pk.pulse) * 2;
        ctx.save();
        ctx.translate(pk.x, pk.y);
        ctx.beginPath();
        ctx.arc(0, 0, r + 5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 209, 102, 0.22)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.strokeStyle = '#FFD166';
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FFD166';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('+3🥚', 0, 1);
        ctx.restore();
      });

      // Снежный покров внизу
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(0, ch - 16, cw, 16);

      // Гнёзда-цели
      nests.forEach(n => {
        n.pulse += dt * 3;
        ctx.save();
        ctx.translate(n.x, n.y);

        if (!n.filled) {
          ctx.beginPath();
          ctx.arc(0, -2, n.radius + 6 + Math.sin(n.pulse) * 3, 0, Math.PI * 2);
          ctx.fillStyle = n.iced ? 'rgba(56, 189, 248, 0.22)' : 'rgba(255, 209, 102, 0.25)';
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(0, 0, n.radius, 0, Math.PI);
        ctx.fillStyle = n.filled ? '#10B981' : '#78350F';
        ctx.strokeStyle = n.filled ? '#6EE7B7' : '#F59E0B';
        ctx.lineWidth = 2.4;
        ctx.fill();
        ctx.stroke();

        if (n.filled) {
          ctx.beginPath();
          ctx.ellipse(0, -6, 7, 9.5, 0, 0, Math.PI * 2);
          ctx.fillStyle = '#FEF3C7';
          ctx.fill();
        }

        if (n.iced) {
          ctx.beginPath();
          ctx.arc(0, 2, n.radius + 3, Math.PI, 0);
          ctx.fillStyle = 'rgba(125, 211, 252, 0.42)';
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 2;
          ctx.fill();
          ctx.stroke();
        }

        ctx.restore();
      });

      // Дрейфующие льдины
      iceBlocks.forEach(b => {
        ctx.fillStyle = 'rgba(186, 230, 253, 0.85)';
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(b.x - b.w * 0.5, b.y - b.h * 0.5, b.w, b.h, 6);
        ctx.fill();
        ctx.stroke();
      });

      // Летающая абсурдная штука (Жаба / чудик эпохи)
      if (absurdCreature) {
        ctx.save();
        ctx.translate(absurdCreature.x, absurdCreature.y);
        ctx.rotate(absurdCreature.spin);
        ctx.scale(absurdCreature.scaleAnim, absurdCreature.scaleAnim);

        ctx.beginPath();
        ctx.arc(0, 0, absurdCreature.radius + 4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.strokeStyle = lvl.accent;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 4]);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.font = '28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(absurdCreature.emoji, 0, 2);
        ctx.restore();
      }

      // Яйца в полёте
      eggs.forEach(egg => {
        ctx.save();
        ctx.translate(egg.x, egg.y);
        ctx.rotate(egg.rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, egg.radius * 0.78, egg.radius * 1.05, 0, 0, Math.PI * 2);
        ctx.fillStyle = egg.type === 'gold' ? '#FDE68A' : '#BAE6FD';
        ctx.strokeStyle = egg.type === 'gold' ? '#F59E0B' : '#0284C7';
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      // Полярный туман
      if (lvl.hasFog && calmWindTimer <= 0) {
        const fogWave = 0.34 + Math.sin(now * 0.0014) * 0.14;
        const fogGrad = ctx.createLinearGradient(0, ch * 0.56, 0, ch - 28);
        fogGrad.addColorStop(0, 'rgba(226, 232, 240, 0)');
        fogGrad.addColorStop(0.5, `rgba(226, 232, 240, ${fogWave.toFixed(2)})`);
        fogGrad.addColorStop(1, 'rgba(226, 232, 240, 0.08)');
        ctx.fillStyle = fogGrad;
        ctx.fillRect(0, ch * 0.56, cw, ch * 0.44 - 28);
      }

      // Пингвины сверху
      penguins.forEach(drawPenguin);

      // Снегопад
      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      snowflakes.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Частицы и всплывающие реакции
      particles.forEach(pt => {
        ctx.globalAlpha = Math.max(0, pt.life);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.8, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      floatTexts.forEach(ft => {
        ctx.globalAlpha = Math.max(0, ft.life);
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
      });
      ctx.globalAlpha = 1;

      if (isPaused && isRunning) {
        ctx.fillStyle = 'rgba(4, 10, 24, 0.74)';
        ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = '#FFD166';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ПАУЗА', cw * 0.5, ch * 0.47);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = '12px sans-serif';
        ctx.fillText('Коснитесь поля или нажмите ▶', cw * 0.5, ch * 0.53);
      }

           animId = requestAnimationFrame(drawFrame);
    }

    animId = requestAnimationFrame(drawFrame);
  }

  window.BoraGameBam = {
    mount,
    stop: stopGame
  };
})();
