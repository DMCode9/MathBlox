(() => {
  'use strict';

  const root = document.getElementById('propaideia-root');
  if (!root) return;

  const menuOverlay = document.getElementById('prop-menu-overlay');
  const endOverlay = document.getElementById('prop-end-overlay');
  const lvlGrid = document.getElementById('prop-lvl-grid');
  const modeChoiceBtn = document.getElementById('prop-m-choice');
  const modeWriteBtn = document.getElementById('prop-m-write');
  const startRecMain = document.querySelector('#prop-start-rec .prop-hiscore-main');
  const startRecMode = document.getElementById('prop-start-rec-mode');

  const questionEl = document.getElementById('prop-question');
  const inputDisplay = document.getElementById('prop-input-display');
  const bonusBurst = document.getElementById('prop-bonus-burst');
  const errorBurst = document.getElementById('prop-error-burst');
  const timerEl = document.getElementById('prop-timer');
  const scoreEl = document.getElementById('prop-score');
  const scorePill = document.getElementById('prop-score-pill');
  const scoreBurst = document.getElementById('prop-score-burst');
  const topScoreEl = document.getElementById('prop-top-s');
  const metaPill = document.getElementById('prop-meta-pill');

  const uiChoice = document.getElementById('prop-ui-choice');
  const uiWrite = document.getElementById('prop-ui-write');
  const soundOnIcon = document.getElementById('prop-sound-on');
  const soundOffIcon = document.getElementById('prop-sound-off');

  const endTitleEl = document.getElementById('prop-end-title');
  const endMsgEl = document.getElementById('prop-end-message');
  const endScoreEl = document.getElementById('prop-end-score');
  const endHighscoreEl = document.getElementById('prop-end-highscore');
  const endBadgeEl = document.getElementById('prop-end-badge');

  const HIGHSCORE_KEY_PREFIX = 'prop_hs_v1_';
  const LEVEL_STORAGE_KEY = 'prop_selected_level_v1';
  const MAX_LEVEL = 12;

  let active = false;
  let score = 0;
  let time = 60;
  let ans = 0;
  let interval = null;
  let lvl = 1;
  let mode = 'choice';
  let userInput = '';
  let autoWinTimeout = null;
  let failLock = false;
  let lastQuestionText = '';
  let correctStreak = 0;

  let audioContext = null;
  let masterGainNode = null;
  let compressorNode = null;

  function isMuted() {
    return typeof soundManager !== 'undefined' && soundManager.muted;
  }

  function syncMuteUI() {
    const muted = isMuted();
    if (soundOnIcon) soundOnIcon.classList.toggle('hidden', muted);
    if (soundOffIcon) soundOffIcon.classList.toggle('hidden', !muted);
    const soundBtn = document.getElementById('prop-sound-btn');
    if (soundBtn) {
      soundBtn.setAttribute('aria-label', muted ? 'Άνοιγμα ήχου' : 'Κλείσιμο ήχου');
    }
  }

  function sanitizeLevel(value) {
    if (value === null || value === undefined || value === '') return 1;
    const parsed = Number(value);
    if (parsed === 0) return 0;
    if (Number.isInteger(parsed) && parsed >= 1 && parsed <= MAX_LEVEL) return parsed;
    return 1;
  }

  lvl = sanitizeLevel(localStorage.getItem(LEVEL_STORAGE_KEY) ?? localStorage.getItem('selected_level_v1'));

  const getLevelLabel = (level = lvl) => (level === 0 ? 'Όλα' : String(level));
  const getModeLabel = (gameMode = mode) => (gameMode === 'choice' ? 'Επιλογές' : 'Γράψιμο');
  const getHighScoreKey = (level = lvl, gameMode = mode) => `${HIGHSCORE_KEY_PREFIX}${level}_${gameMode}`;
  const getHS = () => Number(localStorage.getItem(getHighScoreKey()) ?? localStorage.getItem(`hs_v9_${lvl}_${mode}`) ?? 0);

  function saveHighScore() {
    const currentHighScore = getHS();
    if (score <= currentHighScore) return false;
    localStorage.setItem(getHighScoreKey(), String(score));
    return true;
  }

  /* Cartoon Web Audio Synth */
  function ensureAudioContext() {
    if (isMuted()) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioContext) {
      audioContext = new AudioCtx();
      compressorNode = audioContext.createDynamicsCompressor();
      masterGainNode = audioContext.createGain();
      compressorNode.threshold.value = -22;
      compressorNode.knee.value = 18;
      compressorNode.ratio.value = 10;
      compressorNode.attack.value = 0.003;
      compressorNode.release.value = 0.2;
      masterGainNode.gain.value = 1.65;
      compressorNode.connect(masterGainNode);
      masterGainNode.connect(audioContext.destination);
    }
    if (audioContext.state === 'suspended') audioContext.resume();
    return audioContext;
  }

  function playTone({ freq = 440, duration = 0.12, type = 'sine', volume = 0.1, when = 0, slideTo, detune = 0 } = {}) {
    const ctx = ensureAudioContext();
    if (!ctx || freq <= 0) return;
    const startAt = ctx.currentTime + when;
    const endAt = startAt + duration;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startAt);
    osc.detune.setValueAtTime(detune, startAt);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(1, slideTo), endAt);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, endAt);
    osc.connect(gain);
    gain.connect(compressorNode);
    osc.start(startAt);
    osc.stop(endAt + 0.02);
  }

  function playSequence(notes) {
    let cursor = 0;
    notes.forEach((n) => {
      if (n.freq > 0) playTone({ ...n, when: cursor });
      cursor += (n.duration || 0.12) + (n.gap || 0.025);
    });
  }

  function playSound(type) {
    if (isMuted()) return;
    if (type === 'tap') {
      playTone({ freq: 880, duration: 0.05, volume: 0.07, type: 'sine', slideTo: 1400 });
    } else if (type === 'delete') {
      playTone({ freq: 440, duration: 0.12, volume: 0.1, type: 'triangle', slideTo: 110 });
    } else if (type === 'start') {
      playSequence([
        { freq: 440, duration: 0.08, volume: 0.12, type: 'square' },
        { freq: 0, duration: 0.04 },
        { freq: 554.37, duration: 0.08, volume: 0.12, type: 'square' },
        { freq: 0, duration: 0.04 },
        { freq: 659.25, duration: 0.22, volume: 0.15, slideTo: 1320, type: 'triangle' }
      ]);
    } else if (type === 'correct') {
      playSequence([
        { freq: 523, duration: 0.06, volume: 0.12, slideTo: 1046, type: 'triangle' },
        { freq: 1318.51, duration: 0.15, volume: 0.14, type: 'sine' }
      ]);
    } else if (type === 'wrong') {
      playSequence([
        { freq: 392, duration: 0.1, volume: 0.11, slideTo: 311, type: 'square' },
        { freq: 311, duration: 0.1, volume: 0.11, slideTo: 261, type: 'square' },
        { freq: 261, duration: 0.24, volume: 0.1, slideTo: 165, type: 'sawtooth' }
      ]);
    } else if (type === 'record') {
      playSequence([
        { freq: 523.25, duration: 0.09, volume: 0.13, type: 'square' },
        { freq: 659.25, duration: 0.09, volume: 0.14, type: 'triangle' },
        { freq: 783.99, duration: 0.1, volume: 0.15, type: 'triangle' },
        { freq: 1046.5, duration: 0.28, volume: 0.18, type: 'triangle', slideTo: 1318.5 }
      ]);
    } else if (type === 'finish') {
      playSequence([
        { freq: 523, duration: 0.12, volume: 0.1, slideTo: 440, type: 'triangle' },
        { freq: 440, duration: 0.15, volume: 0.08, slideTo: 220, type: 'triangle' }
      ]);
    }
  }

  function safeConfetti(opts) {
    if (typeof confetti === 'function') {
      confetti(opts);
    }
  }

  function triggerHighScoreCelebration() {
    const bursts = [
      { particleCount: 120, spread: 80, startVelocity: 40, origin: { x: 0.5, y: 0.62 } },
      { particleCount: 80, spread: 110, startVelocity: 36, origin: { x: 0.2, y: 0.7 }, angle: 60 },
      { particleCount: 80, spread: 110, startVelocity: 36, origin: { x: 0.8, y: 0.7 }, angle: 120 }
    ];
    bursts.forEach((burst, i) => {
      setTimeout(() => {
        safeConfetti({
          ...burst,
          scalar: 1.1,
          ticks: 240,
          zIndex: 500,
          colors: ['#fbbf24', '#38bdf8', '#10b981', '#9333ea', '#fb7185']
        });
      }, i * 180);
    });
  }

  function restartAnimation(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function clearErrorAnimations() {
    if (questionEl) questionEl.classList.remove('question-error');
    if (inputDisplay) inputDisplay.classList.remove('write-error');
    if (uiWrite) uiWrite.classList.remove('keypad-error');
    if (errorBurst) errorBurst.classList.remove('show');
    uiChoice?.querySelectorAll('.prop-btn-opt.wrong-choice').forEach((b) => b.classList.remove('wrong-choice'));
  }

  function showErrorBurst() {
    const bursts = ['Ωχ!', 'Ξανά!', 'Όχι!', 'Λάθος', 'Μπορείς!'];
    if (errorBurst) {
      errorBurst.textContent = bursts[Math.floor(Math.random() * bursts.length)];
      restartAnimation(errorBurst, 'show');
    }
  }

  function animateScoreChange(delta) {
    if (!scorePill || !scoreBurst) return;
    if (delta > 0) {
      scorePill.classList.remove('score-loss');
      scoreBurst.classList.add('gain');
      scoreBurst.textContent = `+${delta}`;
      restartAnimation(scorePill, 'score-gain');
      restartAnimation(scoreBurst, 'show');
    } else if (delta < 0) {
      scorePill.classList.remove('score-gain');
      scoreBurst.classList.remove('gain');
      scoreBurst.textContent = String(delta);
      restartAnimation(scorePill, 'score-loss');
      restartAnimation(scoreBurst, 'show');
    }
  }

  function refreshMetaAndRecords() {
    const h = getHS();
    if (topScoreEl) topScoreEl.textContent = String(h);
    if (startRecMain) startRecMain.textContent = `Ρεκόρ: ${h} 🏆`;
    if (startRecMode) startRecMode.textContent = getModeLabel();
    if (metaPill) metaPill.textContent = `${getModeLabel()} • Επίπεδο ${getLevelLabel()}`;
  }

  function syncLevelButtons() {
    lvlGrid?.querySelectorAll('.prop-lvl-btn').forEach((btn) => {
      btn.classList.toggle('selected', Number(btn.dataset.level) === lvl);
    });
  }

  function syncModeButtons() {
    if (modeChoiceBtn) modeChoiceBtn.classList.toggle('selected', mode === 'choice');
    if (modeWriteBtn) modeWriteBtn.classList.toggle('selected', mode === 'write');
  }

  function buildLevelButtons() {
    if (!lvlGrid) return;
    lvlGrid.innerHTML = '';
    for (let i = 1; i <= MAX_LEVEL; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'prop-lvl-btn';
      btn.dataset.level = String(i);
      btn.textContent = String(i);
      btn.addEventListener('click', () => {
        playSound('tap');
        lvl = i;
        localStorage.setItem(LEVEL_STORAGE_KEY, String(lvl));
        syncLevelButtons();
        refreshMetaAndRecords();
      });
      lvlGrid.appendChild(btn);
    }
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'prop-lvl-btn prop-lvl-all';
    allBtn.dataset.level = '0';
    allBtn.textContent = 'Όλα (1–12)';
    allBtn.addEventListener('click', () => {
      playSound('tap');
      lvl = 0;
      localStorage.setItem(LEVEL_STORAGE_KEY, '0');
      syncLevelButtons();
      refreshMetaAndRecords();
    });
    lvlGrid.appendChild(allBtn);
    syncLevelButtons();
  }

  function buildNumpad() {
    if (!uiWrite) return;
    uiWrite.innerHTML = '';
    for (let i = 1; i <= 9; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'prop-btn prop-btn-num';
      btn.textContent = String(i);
      btn.addEventListener('click', () => press(i));
      uiWrite.appendChild(btn);
    }
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'prop-btn prop-btn-num prop-btn-del';
    delBtn.setAttribute('aria-label', 'Διαγραφή');
    delBtn.textContent = '⌫';
    delBtn.addEventListener('click', () => press('del'));

    const zeroBtn = document.createElement('button');
    zeroBtn.type = 'button';
    zeroBtn.className = 'prop-btn prop-btn-num';
    zeroBtn.textContent = '0';
    zeroBtn.addEventListener('click', () => press(0));

    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'prop-btn prop-btn-num prop-btn-ok';
    okBtn.textContent = 'OK';
    okBtn.addEventListener('click', () => press('ok'));

    uiWrite.appendChild(delBtn);
    uiWrite.appendChild(zeroBtn);
    uiWrite.appendChild(okBtn);
  }

  function showSetupOverlay() {
    clearInterval(interval);
    clearTimeout(autoWinTimeout);
    failLock = false;
    endOverlay?.classList.add('hidden');
    menuOverlay?.classList.remove('hidden');
    refreshMetaAndRecords();
  }

  function startRound() {
    score = 0;
    time = 60;
    userInput = '';
    failLock = false;
    lastQuestionText = '';
    correctStreak = 0;
    clearTimeout(autoWinTimeout);
    clearErrorAnimations();

    menuOverlay?.classList.add('hidden');
    endOverlay?.classList.add('hidden');

    if (scoreEl) scoreEl.textContent = '0';
    if (timerEl) timerEl.textContent = String(time);
    uiChoice?.classList.toggle('hidden', mode === 'write');
    uiWrite?.classList.toggle('hidden', mode === 'choice');
    inputDisplay?.classList.toggle('hidden', mode === 'choice');

    refreshMetaAndRecords();
    playSound('start');
    nextQuestion();

    clearInterval(interval);
    interval = setInterval(() => {
      time--;
      if (timerEl) timerEl.textContent = String(Math.max(0, time));
      if (time <= 0) endRound();
    }, 1000);
  }

  function nextQuestion() {
    clearErrorAnimations();
    userInput = '';
    if (inputDisplay) inputDisplay.textContent = '';

    let n1, n2, qText = '';
    let attempts = 0;
    do {
      n1 = lvl === 0 ? Math.floor(Math.random() * 12) + 1 : lvl;
      n2 = Math.floor(Math.random() * 10) + 1;
      if (Math.random() > 0.5 && lvl !== 0) [n1, n2] = [n2, n1];
      qText = `${n1} × ${n2}`;
      attempts++;
    } while (qText === lastQuestionText && attempts < 20);

    ans = n1 * n2;
    lastQuestionText = qText;
    if (questionEl) questionEl.textContent = qText;

    if (mode === 'choice' && uiChoice) {
      const opts = [ans];
      while (opts.length < 4) {
        const f = (Math.floor(Math.random() * 12) + 1) * (Math.floor(Math.random() * 10) + 1);
        if (!opts.includes(f)) opts.push(f);
      }
      opts.sort(() => Math.random() - 0.5);
      uiChoice.querySelectorAll('.prop-btn-opt').forEach((btn, i) => {
        btn.textContent = String(opts[i]);
      });
    }
  }

  function win() {
    clearTimeout(autoWinTimeout);
    playSound('correct');
    correctStreak++;
    const basePoints = 10;
    let bonusPoints = 0;
    if (correctStreak % 5 === 0) {
      bonusPoints = 50;
      if (bonusBurst) {
        bonusBurst.textContent = `BONUS +${bonusPoints}!`;
        restartAnimation(bonusBurst, 'show');
      }
    }
    score += basePoints + bonusPoints;
    if (scoreEl) scoreEl.textContent = String(score);
    animateScoreChange(basePoints);
    safeConfetti({ particleCount: 16, spread: 34, origin: { y: 0.8 }, zIndex: 400 });
    nextQuestion();
  }

  function fail(triggerBtn) {
    if (failLock) return;
    failLock = true;
    clearTimeout(autoWinTimeout);
    playSound('wrong');
    correctStreak = 0;
    const prevScore = score;
    score = Math.max(0, score - 5);
    if (scoreEl) scoreEl.textContent = String(score);
    if (prevScore !== score) animateScoreChange(score - prevScore);

    showErrorBurst();
    restartAnimation(questionEl, 'question-error');

    if (mode === 'choice') {
      if (triggerBtn) restartAnimation(triggerBtn, 'wrong-choice');
      setTimeout(() => {
        failLock = false;
      }, 420);
      return;
    }

    restartAnimation(inputDisplay, 'write-error');
    restartAnimation(uiWrite, 'keypad-error');
    setTimeout(() => {
      userInput = '';
      if (inputDisplay) inputDisplay.textContent = '';
      clearErrorAnimations();
      failLock = false;
    }, 560);
  }

  function press(v) {
    if (failLock) return;
    clearTimeout(autoWinTimeout);

    if (v === 'del') {
      userInput = userInput.slice(0, -1);
      playSound('delete');
    } else if (v === 'ok') {
      if (parseInt(userInput, 10) === ans) win();
      else fail();
      return;
    } else if (userInput.length < 3) {
      userInput += String(v);
      playSound('tap');
    }

    if (inputDisplay) inputDisplay.textContent = userInput;
    if (parseInt(userInput, 10) === ans) {
      autoWinTimeout = setTimeout(win, 150);
    }
  }

  function endRound() {
    clearInterval(interval);
    clearTimeout(autoWinTimeout);
    failLock = false;
    const isNewRecord = saveHighScore();
    const highScore = getHS();

    if (isNewRecord) {
      playSound('record');
      triggerHighScoreCelebration();
    } else {
      playSound('finish');
    }
    refreshMetaAndRecords();

    if (endTitleEl) {
      endTitleEl.textContent = isNewRecord ? 'Μπράβο, έκανες νέο ρεκόρ!' : 'Το παιχνίδι ολοκληρώθηκε!';
    }
    if (endMsgEl) {
      endMsgEl.textContent = isNewRecord
        ? `Έσπασες το ρεκόρ στο επίπεδο ${getLevelLabel()} (${getModeLabel()}) με ${score} πόντους!`
        : `Το σκορ σου ήταν ${score}. Το ρεκόρ στο επίπεδο ${getLevelLabel()} (${getModeLabel()}) είναι ${highScore}.`;
    }
    if (endScoreEl) endScoreEl.textContent = String(score);
    if (endHighscoreEl) endHighscoreEl.textContent = String(highScore);
    if (endBadgeEl) endBadgeEl.classList.toggle('hidden', !isNewRecord);

    endOverlay?.classList.remove('hidden');
  }

  function openPropaideia() {
    const startScreen = document.getElementById('start-screen');
    if (startScreen) startScreen.classList.add('hidden');
    root.classList.remove('hidden');
    active = true;
    syncMuteUI();
    showSetupOverlay();
  }

  function closePropaideia() {
    active = false;
    clearInterval(interval);
    clearTimeout(autoWinTimeout);
    failLock = false;
    root.classList.add('hidden');
    const startScreen = document.getElementById('start-screen');
    if (startScreen) startScreen.classList.remove('hidden');
  }

  // Initialize UI & Event Listeners
  buildLevelButtons();
  buildNumpad();
  syncModeButtons();
  refreshMetaAndRecords();

  modeChoiceBtn?.addEventListener('click', () => {
    playSound('tap');
    mode = 'choice';
    syncModeButtons();
    refreshMetaAndRecords();
  });

  modeWriteBtn?.addEventListener('click', () => {
    playSound('tap');
    mode = 'write';
    syncModeButtons();
    refreshMetaAndRecords();
  });

  uiChoice?.querySelectorAll('.prop-btn-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (failLock) return;
      playSound('tap');
      if (parseInt(btn.textContent, 10) === ans) win();
      else fail(btn);
    });
  });

  document.getElementById('prop-start-btn')?.addEventListener('click', startRound);
  document.getElementById('prop-replay-btn')?.addEventListener('click', startRound);
  document.getElementById('prop-change-lvl-btn')?.addEventListener('click', () => {
    playSound('tap');
    showSetupOverlay();
  });
  document.getElementById('prop-back-btn')?.addEventListener('click', () => {
    playSound('tap');
    showSetupOverlay();
  });

  document.getElementById('prop-menu-close-btn')?.addEventListener('click', closePropaideia);
  document.getElementById('prop-home-menu-btn')?.addEventListener('click', closePropaideia);
  document.getElementById('prop-home-btn')?.addEventListener('click', closePropaideia);
  document.getElementById('prop-end-home-btn')?.addEventListener('click', closePropaideia);

  document.getElementById('prop-sound-btn')?.addEventListener('click', () => {
    if (typeof soundManager !== 'undefined') {
      soundManager.toggleMute();
      syncMuteUI();
      if (!isMuted()) playSound('tap');
    }
  });

  document.getElementById('start-propaideia-btn')?.addEventListener('click', openPropaideia);

  // Keyboard support for Write mode when active
  document.addEventListener('keydown', (e) => {
    if (!active) return;
    if (!menuOverlay?.classList.contains('hidden') || !endOverlay?.classList.contains('hidden')) {
      if (e.key === 'Escape') closePropaideia();
      return;
    }
    if (mode === 'write') {
      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        press(Number(e.key));
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        press('del');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        press('ok');
      }
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      showSetupOverlay();
    }
  });

  window.ProploxPropaideia = { open: openPropaideia, close: closePropaideia };
})();
