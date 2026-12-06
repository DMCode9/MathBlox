// Proplox - Super Mario-Style Math RPG (Self-contained 2D Platformer + Web Audio API)
(() => {
  const SAVE_KEY = 'proplox_rpg_save_v1';

  const LEVELS = [
    {
      name: 'Κόσμος 1: Πράσινη Κοιλάδα',
      tables: [2, 3],
      skyTop: '#5c94fc',
      skyBottom: '#93c5fd',
      groundTop: '#22c55e',
      groundBody: '#b45309',
      brickColor: '#d97706',
      biome: 'overworld',
      width: 1750,
      pits: [
        { x: 560, w: 110 },
        { x: 1120, w: 120 },
      ],
      platforms: [
        { x: 260, y: -95, w: 150, hasQ: true, qUsed: false, reward: 15 },
        { x: 540, y: -115, w: 150, hasQ: false },
        { x: 850, y: -100, w: 160, hasQ: true, qUsed: false, reward: 20 },
        { x: 1100, y: -120, w: 150, hasQ: false },
      ],
      pipes: [{ x: 430, h: 56 }, { x: 1000, h: 72 }],
      enemies: [
        { type: 'slime', name: 'Goomba Slime', maxHp: 2, bars: 1, reward: 15, x: 360, minX: 220, maxX: 520, speed: 55 },
        { type: 'slime', name: 'Πράσινο Slime', maxHp: 2, bars: 1, reward: 20, x: 780, minX: 700, maxX: 960, speed: 65 },
        { type: 'goal', name: 'Σημαία Κόσμου 1', maxHp: 1, bars: 1, reward: 30, x: 1580 },
      ],
    },
    {
      name: 'Κόσμος 2: Ηλιόλουστη Παραλία',
      tables: [4, 5],
      skyTop: '#0ea5e9',
      skyBottom: '#bae6fd',
      groundTop: '#fde047',
      groundBody: '#d97706',
      brickColor: '#f59e0b',
      biome: 'overworld',
      width: 1800,
      pits: [
        { x: 480, w: 115 },
        { x: 1040, w: 125 },
      ],
      platforms: [
        { x: 230, y: -95, w: 150, hasQ: true, qUsed: false, reward: 20 },
        { x: 465, y: -115, w: 145, hasQ: false },
        { x: 760, y: -105, w: 160, hasQ: true, qUsed: false, reward: 25 },
        { x: 1025, y: -120, w: 155, hasQ: false },
      ],
      pipes: [{ x: 360, h: 52 }, { x: 920, h: 68 }],
      enemies: [
        { type: 'slime', name: 'Καβουράκι Slime', maxHp: 2, bars: 1, reward: 20, x: 300, minX: 180, maxX: 440, speed: 65 },
        { type: 'slime', name: 'Χρυσό Slime', maxHp: 3, bars: 1, reward: 25, x: 740, minX: 630, maxX: 890, speed: 70 },
        { type: 'goal', name: 'Σημαία Κόσμου 2', maxHp: 1, bars: 1, reward: 35, x: 1640 },
      ],
    },
    {
      name: 'Κόσμος 3: Υπόγειο Μπουντρούμι',
      tables: [6, 7],
      skyTop: '#0f172a',
      skyBottom: '#1e1b4b',
      groundTop: '#38bdf8',
      groundBody: '#1e3a8a',
      brickColor: '#3b82f6',
      biome: 'underground',
      width: 1850,
      pits: [
        { x: 500, w: 120 },
        { x: 980, w: 130 },
        { x: 1360, w: 110 },
      ],
      platforms: [
        { x: 240, y: -95, w: 150, hasQ: true, qUsed: false, reward: 25 },
        { x: 490, y: -115, w: 140, hasQ: false },
        { x: 740, y: -100, w: 160, hasQ: true, qUsed: false, reward: 25 },
        { x: 970, y: -120, w: 150, hasQ: false },
        { x: 1340, y: -110, w: 150, hasQ: true, qUsed: false, reward: 30 },
      ],
      pipes: [{ x: 390, h: 60 }, { x: 880, h: 74 }],
      enemies: [
        { type: 'golem', name: 'Πέτρινο Golem', maxHp: 2, bars: 1, reward: 25, x: 320, minX: 180, maxX: 460, speed: 65 },
        { type: 'golem', name: 'Κρυστάλλινο Golem', maxHp: 3, bars: 1, reward: 35, x: 760, minX: 650, maxX: 940, speed: 75 },
        { type: 'goal', name: 'Σημαία Κόσμου 3', maxHp: 1, bars: 1, reward: 40, x: 1680 },
      ],
    },
    {
      name: 'Κόσμος 4: Παγωμένη Κορυφή',
      tables: [7, 8],
      skyTop: '#7dd3fc',
      skyBottom: '#f0f9ff',
      groundTop: '#f8fafc',
      groundBody: '#60a5fa',
      brickColor: '#0284c7',
      biome: 'overworld',
      width: 1900,
      pits: [
        { x: 520, w: 125 },
        { x: 1020, w: 125 },
        { x: 1420, w: 110 },
      ],
      platforms: [
        { x: 250, y: -95, w: 150, hasQ: true, qUsed: false, reward: 25 },
        { x: 505, y: -118, w: 150, hasQ: false },
        { x: 790, y: -100, w: 160, hasQ: true, qUsed: false, reward: 30 },
        { x: 1005, y: -120, w: 155, hasQ: false },
        { x: 1405, y: -115, w: 145, hasQ: true, qUsed: false, reward: 35 },
      ],
      pipes: [{ x: 400, h: 58 }, { x: 1260, h: 70 }],
      enemies: [
        { type: 'golem', name: 'Παγωμένο Golem', maxHp: 3, bars: 1, reward: 30, x: 320, minX: 190, maxX: 480, speed: 70 },
        { type: 'golem', name: 'Γίγας του Πάγου', maxHp: 3, bars: 1, reward: 35, x: 820, minX: 690, maxX: 980, speed: 80 },
        { type: 'goal', name: 'Σημαία Κόσμου 4', maxHp: 1, bars: 1, reward: 45, x: 1730 },
      ],
    },
    {
      name: 'Κόσμος 5: Σκοτεινό Δάσος',
      tables: [8, 9],
      skyTop: '#2e1065',
      skyBottom: '#4c1d95',
      groundTop: '#10b981',
      groundBody: '#3b0764',
      brickColor: '#7c3aed',
      biome: 'underground',
      width: 1950,
      pits: [
        { x: 480, w: 120 },
        { x: 940, w: 130 },
        { x: 1420, w: 120 },
      ],
      platforms: [
        { x: 230, y: -95, w: 150, hasQ: true, qUsed: false, reward: 30 },
        { x: 465, y: -118, w: 150, hasQ: false },
        { x: 720, y: -100, w: 160, hasQ: true, qUsed: false, reward: 35 },
        { x: 925, y: -122, w: 160, hasQ: false },
        { x: 1405, y: -112, w: 150, hasQ: true, qUsed: false, reward: 40 },
      ],
      pipes: [{ x: 370, h: 62 }, { x: 1220, h: 74 }],
      enemies: [
        { type: 'slime', name: 'Σκοτεινό Slime', maxHp: 3, bars: 1, reward: 30, x: 300, minX: 180, maxX: 440, speed: 80 },
        { type: 'golem', name: 'Φύλακας Δάσους', maxHp: 3, bars: 1, reward: 40, x: 750, minX: 630, maxX: 900, speed: 85 },
        { type: 'golem', name: 'Σκιερό Golem', maxHp: 3, bars: 1, reward: 45, x: 1280, minX: 1110, maxX: 1380, speed: 85 },
        { type: 'goal', name: 'Σημαία Κόσμου 5', maxHp: 1, bars: 1, reward: 50, x: 1780 },
      ],
    },
    {
      name: 'Κόσμος 6: Κάστρο του Δράκου',
      tables: [6, 7, 8, 9],
      skyTop: '#450a0a',
      skyBottom: '#1c1917',
      groundTop: '#64748b',
      groundBody: '#334155',
      brickColor: '#475569',
      biome: 'castle',
      width: 1800,
      pits: [
        { x: 460, w: 120 },
        { x: 920, w: 130 },
      ],
      platforms: [
        { x: 250, y: -95, w: 150, hasQ: true, qUsed: false, reward: 35 },
        { x: 450, y: -115, w: 140, hasQ: false },
        { x: 720, y: -100, w: 150, hasQ: true, qUsed: false, reward: 40 },
        { x: 910, y: -115, w: 150, hasQ: false },
      ],
      pipes: [{ x: 640, h: 64 }],
      enemies: [
        { type: 'golem', name: 'Φρουρός Κάστρου', maxHp: 3, bars: 1, reward: 40, x: 340, minX: 200, maxX: 430, speed: 80 },
        { type: 'dragon', name: 'Shadow Dragon (Boss)', maxHp: 6, bars: 3, reward: 120, x: 1480, minX: 1360, maxX: 1600, speed: 60 },
      ],
    },
  ];

  // Procedural Web Audio API SFX (Mario-inspired)
  class MarioSfx {
    constructor() {
      this.ctx = null;
    }

    ensureCtx() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    isMuted() {
      return typeof soundManager !== 'undefined' && soundManager.muted;
    }

    tone(freq, dur, type = 'square', vol = 0.12, delay = 0, slideTo = null) {
      if (this.isMuted()) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
      }
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }

    playJump() {
      this.tone(240, 0.16, 'square', 0.1, 0, 560);
    }

    playAttack() {
      this.tone(440, 0.08, 'square', 0.11, 0);
      this.tone(660, 0.11, 'triangle', 0.14, 0.04);
    }

    playCoin() {
      this.tone(987, 0.07, 'square', 0.11, 0);
      this.tone(1318, 0.22, 'square', 0.12, 0.07);
    }

    playWrong() {
      this.tone(220, 0.12, 'sawtooth', 0.1, 0);
      this.tone(165, 0.2, 'sawtooth', 0.1, 0.09);
    }

    playOneUp() {
      [330, 392, 659, 523, 587, 784].forEach((f, i) => this.tone(f, 0.1, 'square', 0.1, i * 0.07));
    }

    playLevelUp() {
      [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.16, 'triangle', 0.15, i * 0.08));
    }
  }

  const BADGES = [
    { id: 'first_win', icon: '🏁', name: 'Πρώτο Βήμα', desc: 'Ολοκλήρωσε έναν Κόσμο' },
    { id: 'combo_king', icon: '🔥', name: 'Βασιλιάς Combo', desc: 'Φτάσε Combo ×6' },
    { id: 'speed_demon', icon: '⚡', name: 'Ταχύτητα Φωτός', desc: 'Κάνε 5 Critical Hits' },
    { id: 'dragon_slayer', icon: '🐉', name: 'Κυνηγός Δράκων', desc: 'Νίκησε τον Shadow Dragon' },
    { id: 'untouchable', icon: '🛡️', name: 'Αήττητος', desc: 'Πέρασε πίστα χωρίς ζημιά' },
    { id: 'star_collector', icon: '⭐', name: 'Συλλέκτης Αστεριών', desc: 'Μάζεψε 10+ Αστέρια' },
  ];

  const QUEST_TEMPLATES = [
    { id: 'q_defeat', type: 'defeat', target: 5, rewardXp: 40, label: 'Νίκησε 5 εχθρούς' },
    { id: 'q_crit', type: 'critical', target: 3, rewardXp: 35, label: 'Κάνε 3 Critical Hits' },
    { id: 'q_combo', type: 'combo4', target: 1, rewardXp: 30, label: 'Φτάσε Combo ×4' },
    { id: 'q_qblock', type: 'qblock', target: 3, rewardXp: 30, label: 'Άνοιξε 3 ? Blocks' },
    { id: 'q_pipe', type: 'pipe', target: 1, rewardXp: 25, label: 'Βρες 1 Μυστικό Δωμάτιο' },
  ];

  const sfx = new MarioSfx();

  // DOM Elements
  const root = document.getElementById('rpg-root');
  const canvas = document.getElementById('rpg-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const levelEl = document.getElementById('rpg-level');
  const xpFillEl = document.getElementById('rpg-xp-fill');
  const heroHpEl = document.getElementById('rpg-hero-hp');
  const coinsEl = document.getElementById('rpg-coins');
  const comboPillEl = document.getElementById('rpg-combo-pill');
  const comboEl = document.getElementById('rpg-combo');
  const comboMultEl = document.getElementById('rpg-mult');
  const powerPillEl = document.getElementById('rpg-power-pill');
  const zonePillEl = document.getElementById('rpg-zone-pill');
  const pipeHintBtn = document.getElementById('rpg-pipe-hint');
  const levelUpBanner = document.getElementById('rpg-levelup-banner');
  const levelUpNumEl = document.getElementById('rpg-levelup-num');
  const toastEl = document.getElementById('rpg-toast');

  const battleModal = document.getElementById('rpg-battle-modal');
  const battleCard = document.getElementById('rpg-battle-card');
  const enemyBadgeEl = document.getElementById('rpg-enemy-badge');
  const enemyNameEl = document.getElementById('rpg-enemy-name');
  const enemyBarsEl = document.getElementById('rpg-enemy-bars');
  const critWrapEl = document.getElementById('rpg-crit-wrap');
  const critFillEl = document.getElementById('rpg-crit-fill');
  const bossWarnEl = document.getElementById('rpg-boss-warn');
  const promptEl = document.getElementById('rpg-prompt');
  const answerInput = document.getElementById('rpg-answer-input');
  const hintEl = document.getElementById('rpg-hint');
  const keypadEl = document.getElementById('rpg-keypad');

  const endModal = document.getElementById('rpg-end-modal');
  const endBadgeEl = document.getElementById('rpg-end-badge');
  const endTitleEl = document.getElementById('rpg-end-title');
  const endSubEl = document.getElementById('rpg-end-sub');
  const endStarsEl = document.getElementById('rpg-end-stars');
  const endCoinsEl = document.getElementById('rpg-end-coins');
  const endComboEl = document.getElementById('rpg-end-combo');
  const endStarCountEl = document.getElementById('rpg-end-star-count');
  const playerNameInput = document.getElementById('rpg-player-name');
  const replayBtn = document.getElementById('rpg-replay-btn');
  const endHomeBtn = document.getElementById('rpg-end-home-btn');

  const hubBtn = document.getElementById('rpg-hub-btn');
  const hubModal = document.getElementById('rpg-hub-modal');
  const hubCloseBtn = document.getElementById('rpg-hub-close-btn');
  const tabQuestsEl = document.getElementById('rpg-tab-quests');
  const tabBadgesEl = document.getElementById('rpg-tab-badges');
  const tabScoresEl = document.getElementById('rpg-tab-scores');

  const muteBtn = document.getElementById('rpg-mute-btn');
  const soundOnIcon = document.getElementById('rpg-sound-on');
  const soundOffIcon = document.getElementById('rpg-sound-off');
  const homeBtn = document.getElementById('rpg-home-btn');
  const touchPad = document.getElementById('rpg-touch-pad');
  const fireBtn = document.getElementById('rpg-fire-btn');

  // Persistent Progress
  let save = loadSave();
  let active = false;
  let rafId = null;
  let lastTime = 0;

  // Session State
  const MAX_HERO_HP = 3;
  const GRAVITY = 1350;
  const JUMP_VEL = -540;
  const CRIT_WINDOW_SEC = 3.0;
  let heroHp = MAX_HERO_HP;
  let levelIdx = 0;
  let hero = {
    x: 80,
    y: 0, // 0 = ground level, negative = up in the air, positive = falling into pit
    vx: 0,
    vy: 0,
    grounded: true,
    facing: 1,
    walkPhase: 0,
    slashTimer: 0,
    invulnTimer: 0,
    safeX: 80,
    big: false,
    starTimer: 0,
    firePower: false,
    fireCooldown: 0,
  };
  let roomPlatforms = [];
  let entities = [];
  let powerups = [];
  let fireballs = [];
  let particles = [];
  let floaters = [];
  let shakeTimer = 0;
  let combo = 0;
  let runBestCombo = 0;
  let runCoinsEarned = 0;
  let runStarsEarned = 0;
  let runStartTime = 0;
  let levelDamageTaken = 0;
  let currentEncounter = null; // enemy, qblock, or { type: 'revive' }
  let currentQuestion = null;
  let questionStartTime = 0;
  let bossTurnCount = 0;
  let isBossSpecial = false;
  let keys = { up: false, left: false, right: false, down: false };
  let inBonusRoom = false;
  let bonusTimer = 0;
  let bonusCoins = [];
  let savedOverworld = null;
  let toastTimeout = null;
  let lastRecordedScore = null;

  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function buildDailyQuests() {
    const shuffled = [...QUEST_TEMPLATES].sort(() => Math.random() - 0.5).slice(0, 3);
    return {
      date: todayStr(),
      quests: shuffled.map((q) => ({ ...q, progress: 0, claimed: false })),
    };
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const daily = parsed.daily && parsed.daily.date === todayStr() ? parsed.daily : buildDailyQuests();
        return {
          coins: parsed.coins || 0,
          xp: parsed.xp || 0,
          level: parsed.level || 1,
          bestCombo: parsed.bestCombo || 0,
          levelStars: parsed.levelStars && typeof parsed.levelStars === 'object' ? parsed.levelStars : {},
          badges: Array.isArray(parsed.badges) ? parsed.badges : [],
          mistakePairs: parsed.mistakePairs && typeof parsed.mistakePairs === 'object' ? parsed.mistakePairs : {},
          daily,
          stats: parsed.stats || { totalDefeated: 0, dragonsDefeated: 0, fastCriticals: 0 },
          highScores: Array.isArray(parsed.highScores) ? parsed.highScores : [],
          playerName: typeof parsed.playerName === 'string' && parsed.playerName ? parsed.playerName : 'Mario',
        };
      }
    } catch (_) {
      // ignore
    }
    return {
      coins: 0,
      xp: 0,
      level: 1,
      bestCombo: 0,
      levelStars: {},
      badges: [],
      mistakePairs: {},
      daily: buildDailyQuests(),
      stats: { totalDefeated: 0, dragonsDefeated: 0, fastCriticals: 0 },
      highScores: [],
      playerName: 'Mario',
    };
  }

  function persistSave() {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.add('hidden'), 2600);
  }

  function unlockBadge(id) {
    if (save.badges.includes(id)) return;
    const b = BADGES.find((item) => item.id === id);
    if (!b) return;
    save.badges.push(id);
    persistSave();
    sfx.playLevelUp();
    showToast(`🏆 Τρόπαιο: ${b.icon} ${b.name}!`);
  }

  function advanceQuest(type, amount = 1) {
    if (!save.daily || save.daily.date !== todayStr()) {
      save.daily = buildDailyQuests();
    }
    let changed = false;
    save.daily.quests.forEach((q) => {
      if (q.type === type && !q.claimed) {
        q.progress = Math.min(q.target, q.progress + amount);
        changed = true;
        if (q.progress >= q.target) {
          q.claimed = true;
          showToast(`✅ Αποστολή: ${q.label}! +${q.rewardXp} XP`);
          grantXp(q.rewardXp);
        }
      }
    });
    if (changed) persistSave();
  }

  function getComboMultiplier(c) {
    if (c >= 6) return 4;
    if (c >= 4) return 3;
    if (c >= 2) return 2;
    return 1;
  }

  function getTotalStars() {
    return Object.values(save.levelStars || {}).reduce((acc, v) => acc + (v || 0), 0);
  }

  function xpNeeded(lv) {
    return lv * 60;
  }

  function grantXp(amount) {
    save.xp += amount;
    while (save.xp >= xpNeeded(save.level)) {
      save.xp -= xpNeeded(save.level);
      save.level += 1;
      heroHp = Math.min(MAX_HERO_HP + (hero.big ? 1 : 0), heroHp + 1);
      sfx.playLevelUp();
      spawnConfetti();
      if (levelUpBanner && levelUpNumEl) {
        levelUpNumEl.textContent = String(save.level);
        levelUpBanner.classList.remove('hidden');
        setTimeout(() => levelUpBanner.classList.add('hidden'), 1800);
      }
    }
    persistSave();
    updateHud();
  }

  function updateHud() {
    if (levelEl) levelEl.textContent = String(save.level);
    if (xpFillEl) {
      const pct = Math.min(100, (save.xp / xpNeeded(save.level)) * 100);
      xpFillEl.style.width = `${pct}%`;
    }
    const maxHearts = MAX_HERO_HP + (hero.big ? 1 : 0);
    if (heroHpEl) {
      heroHpEl.textContent = '❤️'.repeat(Math.max(0, heroHp)) + '🖤'.repeat(Math.max(0, maxHearts - heroHp));
    }
    if (coinsEl) coinsEl.textContent = String(save.coins);
    if (comboPillEl && comboEl) {
      comboEl.textContent = String(combo);
      comboPillEl.classList.toggle('hidden', combo < 2);
      if (comboMultEl) {
        comboMultEl.textContent = `×${getComboMultiplier(combo)}`;
      }
    }
    if (powerPillEl) {
      const icons = [];
      if (hero.starTimer > 0) icons.push(`⭐ ${Math.ceil(hero.starTimer)}s`);
      if (hero.firePower) icons.push('🌺 Φωτιά (F)');
      else if (hero.big) icons.push('🍄 Super');
      if (icons.length > 0) {
        powerPillEl.textContent = icons.join(' ');
        powerPillEl.classList.remove('hidden');
      } else {
        powerPillEl.classList.add('hidden');
      }
    }
    if (fireBtn) {
      fireBtn.classList.toggle('hidden', !hero.firePower || inBonusRoom);
    }
  }

  function syncMuteUI() {
    const muted = typeof soundManager !== 'undefined' && soundManager.muted;
    if (soundOnIcon && soundOffIcon) {
      soundOnIcon.classList.toggle('hidden', muted);
      soundOffIcon.classList.toggle('hidden', !muted);
    }
  }

  function buildRoom(idx) {
    levelIdx = idx;
    inBonusRoom = false;
    savedOverworld = null;
    levelDamageTaken = 0;
    const lvl = LEVELS[levelIdx];
    if (zonePillEl) zonePillEl.textContent = lvl.name;

    hero.x = 80;
    hero.y = 0;
    hero.vx = 0;
    hero.vy = 0;
    hero.grounded = true;
    hero.facing = 1;
    hero.slashTimer = 0;
    hero.invulnTimer = 0.6;
    hero.safeX = 80;

    powerups = [];
    fireballs = [];
    roomPlatforms = lvl.platforms.map((p) => ({ ...p, brickUsed: false }));
    entities = lvl.enemies.map((enc, i) => ({
      ...enc,
      hp: enc.maxHp,
      y: 0,
      dir: i % 2 === 0 ? 1 : -1,
      defeated: false,
      hitFlash: 0,
      bobOffset: i * 1.3,
    }));
  }

  function spawnPowerup(x, y) {
    const types = ['mushroom', 'flower', 'star'];
    const kind = types[Math.floor(Math.random() * types.length)];
    powerups.push({
      kind,
      x,
      y: y - 10,
      vx: 70 * (Math.random() < 0.5 ? 1 : -1),
      vy: -240,
    });
  }

  function shootFireball() {
    if (!hero.firePower || hero.fireCooldown > 0 || inBonusRoom) return;
    hero.fireCooldown = 0.45;
    sfx.playAttack();
    fireballs.push({
      x: hero.x + hero.facing * 18,
      y: hero.y - 26,
      vx: hero.facing * 360,
      vy: -60,
      life: 2.2,
    });
  }

  function enterBonusRoom() {
    if (inBonusRoom) return;
    savedOverworld = {
      x: hero.x,
      y: hero.y,
      safeX: hero.safeX,
    };
    inBonusRoom = true;
    bonusTimer = 12.0;
    bonusCoins = [];
    for (let i = 0; i < 12; i++) {
      bonusCoins.push({
        x: 150 + i * 52,
        y: -45 - (i % 3) * 32,
        collected: false,
      });
    }
    hero.x = 80;
    hero.y = 0;
    hero.vx = 0;
    hero.vy = 0;
    hero.grounded = true;
    sfx.playOneUp();
    if (zonePillEl) zonePillEl.textContent = '🌟 Μυστικό Δωμάτιο Θησαυρού!';
    if (pipeHintBtn) pipeHintBtn.classList.add('hidden');
    advanceQuest('pipe', 1);
    updateHud();
  }

  function exitBonusRoom() {
    if (!inBonusRoom) return;
    inBonusRoom = false;
    const lvl = LEVELS[levelIdx];
    if (zonePillEl) zonePillEl.textContent = lvl.name;
    if (savedOverworld) {
      hero.x = savedOverworld.x;
      hero.y = savedOverworld.y - 10;
      hero.safeX = savedOverworld.safeX;
      savedOverworld = null;
    }
    hero.vx = 0;
    hero.vy = -220;
    hero.grounded = false;
    hero.invulnTimer = 0.8;
    sfx.playJump();
    updateHud();
  }

  function makeQuestion(tables, isSpecial = false) {
    let a = tables[Math.floor(Math.random() * tables.length)];
    let b = isSpecial ? Math.floor(Math.random() * 5) + 6 : Math.floor(Math.random() * 9) + 2;

    // Spaced repetition: 40% chance to revisit a missed multiplication pair
    const entries = Object.entries(save.mistakePairs || {}).filter(([, w]) => w > 0);
    if (!isSpecial && entries.length > 0 && Math.random() < 0.4) {
      entries.sort((e1, e2) => e2[1] - e1[1]);
      const [pairKey] = entries[Math.floor(Math.random() * Math.min(3, entries.length))];
      const parts = pairKey.split('x').map(Number);
      if (parts.length === 2 && parts[0] && parts[1]) {
        a = parts[0];
        b = parts[1];
      }
    }

    const swap = Math.random() < 0.5;
    const x = swap ? a : b;
    const y = swap ? b : a;
    const ans = x * y;
    const pairKey = `${Math.min(x, y)}x${Math.max(x, y)}`;
    const hint =
      y > 2
        ? `Συμβουλή: ${x} × ${y - 1} = ${x * (y - 1)}, πρόσθεσε άλλα ${x}!`
        : `Συμβουλή: ${x} + ${x} = ${ans}!`;
    return { text: `${x} × ${y} = ?`, answer: ans, hint, pairKey };
  }

  function renderEnemyBars() {
    if (!enemyBarsEl || !currentEncounter) return;
    enemyBarsEl.innerHTML = '';
    if (currentEncounter.type === 'revive' || currentEncounter.type === 'qblock') return;
    const bars = currentEncounter.bars || 1;
    const hpPerBar = currentEncounter.maxHp / bars;
    for (let b = 0; b < bars; b++) {
      const barMin = b * hpPerBar;
      const barFill = Math.max(0, Math.min(1, (currentEncounter.hp - barMin) / hpPerBar));
      const track = document.createElement('div');
      track.className = 'rpg-hp-track';
      const fill = document.createElement('div');
      fill.className = 'rpg-hp-fill';
      fill.style.width = `${barFill * 100}%`;
      track.appendChild(fill);
      enemyBarsEl.appendChild(track);
    }
  }

  function startBattle(enc) {
    currentEncounter = enc;
    keys = { up: false, left: false, right: false, down: false };
    bossTurnCount = 0;
    isBossSpecial = false;
    const lvl = LEVELS[levelIdx];
    currentQuestion = makeQuestion(lvl.tables, false);
    questionStartTime = performance.now();

    if (enemyBadgeEl) {
      if (enc.type === 'revive') {
        enemyBadgeEl.textContent = '1-UP!';
        enemyBadgeEl.className = 'badge gold-badge';
      } else if (enc.type === 'qblock') {
        enemyBadgeEl.textContent = '? BLOCK';
        enemyBadgeEl.className = 'badge gold-badge';
      } else if (enc.type === 'dragon') {
        enemyBadgeEl.textContent = 'BOSS';
        enemyBadgeEl.className = 'badge red-badge';
      } else if (enc.type === 'goal') {
        enemyBadgeEl.textContent = 'ΣΗΜΑΙΑ';
        enemyBadgeEl.className = 'badge gold-badge';
      } else {
        enemyBadgeEl.textContent = 'ΜΑΧΗ';
        enemyBadgeEl.className = 'badge';
      }
    }
    if (enemyNameEl) {
      enemyNameEl.textContent = enc.type === 'revive' ? 'Δεύτερη Ευκαιρία! Λύσε για να σωθείς!' : enc.name;
    }
    if (critWrapEl) {
      critWrapEl.classList.toggle('hidden', enc.type === 'revive' || enc.type === 'qblock' || enc.type === 'goal');
    }
    if (critFillEl) critFillEl.style.width = '100%';
    if (bossWarnEl) bossWarnEl.classList.add('hidden');
    if (promptEl) promptEl.textContent = currentQuestion.text;
    if (hintEl) hintEl.classList.add('hidden');
    if (answerInput) answerInput.value = '';
    renderEnemyBars();

    if (battleModal) battleModal.classList.remove('hidden');
    focusInput();
  }

  function triggerSecondChance() {
    startBattle({ type: 'revive', name: 'Δεύτερη Ευκαιρία!' });
  }

  function focusInput() {
    if (!answerInput || !battleModal || battleModal.classList.contains('hidden')) return;
    setTimeout(() => answerInput.focus({ preventScroll: true }), 10);
  }

  function spawnCoinBurst(x, y, count = 10) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const speed = 70 + Math.random() * 110;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 90,
        life: 0.75 + Math.random() * 0.35,
        color: '#fde047',
        size: 7,
      });
    }
  }

  function spawnConfetti() {
    const colors = ['#fde047', '#38bdf8', '#34d399', '#fb7185', '#c084fc'];
    for (let i = 0; i < 36; i++) {
      particles.push({
        x: hero.x,
        y: hero.y - 45,
        vx: (Math.random() - 0.5) * 260,
        vy: -140 - Math.random() * 160,
        life: 1.1 + Math.random() * 0.5,
        color: colors[i % colors.length],
        size: 8,
      });
    }
  }

  function addFloater(x, y, text, color) {
    floaters.push({ x, y, text, color, life: 0.95 });
  }

  function defeatEnemy(finishedEnc) {
    finishedEnc.defeated = true;
    const mult = getComboMultiplier(combo);
    const earned = finishedEnc.reward * mult;
    save.coins += earned;
    runCoinsEarned += earned;
    if (finishedEnc.type !== 'goal') {
      save.stats.totalDefeated += 1;
      advanceQuest('defeat', 1);
    }
    if (finishedEnc.type === 'dragon') {
      save.stats.dragonsDefeated += 1;
      unlockBadge('dragon_slayer');
    }
    persistSave();
    sfx.playCoin();
    spawnCoinBurst(finishedEnc.x, finishedEnc.y - 25, 14);
    addFloater(finishedEnc.x, finishedEnc.y - 80, `+${earned} 🪙`, '#fde047');

    hero.invulnTimer = 0.8;
    grantXp(25 * mult);
    updateHud();

    if (finishedEnc.type === 'goal' || finishedEnc.type === 'dragon') {
      // Calculate 3-star rating for this world!
      const allQUsed = roomPlatforms.every((p) => !p.hasQ || p.qUsed);
      let stars = 1;
      if (allQUsed) stars += 1;
      if (levelDamageTaken === 0) {
        stars += 1;
        unlockBadge('untouchable');
      }
      runStarsEarned += stars;
      save.levelStars[levelIdx] = Math.max(save.levelStars[levelIdx] || 0, stars);
      persistSave();
      unlockBadge('first_win');
      if (getTotalStars() >= 10) unlockBadge('star_collector');
      showToast(`⭐ Κόσμος ${levelIdx + 1}: ${'⭐'.repeat(stars)}`);

      if (levelIdx < LEVELS.length - 1) {
        setTimeout(() => {
          if (!active) return;
          heroHp = Math.min(MAX_HERO_HP + (hero.big ? 1 : 0), heroHp + 1);
          buildRoom(levelIdx + 1);
          updateHud();
        }, 850);
      } else {
        setTimeout(() => showEndScreen(true), 850);
      }
    }
  }

  function handleCorrectAnswer() {
    if (!currentEncounter) return;

    // Reduce spaced-repetition mistake weight on success
    if (currentQuestion && currentQuestion.pairKey && save.mistakePairs[currentQuestion.pairKey]) {
      save.mistakePairs[currentQuestion.pairKey] = Math.max(0, save.mistakePairs[currentQuestion.pairKey] - 1);
    }

    // Second-chance 1-UP revival!
    if (currentEncounter.type === 'revive') {
      if (battleModal) battleModal.classList.add('hidden');
      currentEncounter = null;
      heroHp = 2;
      hero.x = hero.safeX;
      hero.y = 0;
      hero.vy = 0;
      hero.grounded = true;
      hero.invulnTimer = 1.8;
      sfx.playOneUp();
      spawnConfetti();
      addFloater(hero.x, hero.y - 65, '1-UP! ❤️❤️', '#4ade80');
      updateHud();
      return;
    }

    // ? Block bonus + Power-up spawn!
    if (currentEncounter.type === 'qblock') {
      const blk = currentEncounter.block;
      blk.qUsed = true;
      save.coins += blk.reward;
      runCoinsEarned += blk.reward;
      persistSave();
      sfx.playCoin();
      spawnCoinBurst(blk.x + blk.w / 2, blk.y - 20, 12);
      spawnPowerup(blk.x + blk.w / 2, blk.y - 16);
      addFloater(blk.x + blk.w / 2, blk.y - 45, `+${blk.reward} 🪙`, '#fde047');
      if (battleModal) battleModal.classList.add('hidden');
      currentEncounter = null;
      advanceQuest('qblock', 1);
      grantXp(15);
      updateHud();
      return;
    }

    // Normal enemy / goal / boss
    combo += 1;
    if (combo > runBestCombo) runBestCombo = combo;
    if (combo > save.bestCombo) save.bestCombo = combo;
    if (combo >= 4) advanceQuest('combo4', 1);
    if (combo >= 6) unlockBadge('combo_king');

    const elapsedSec = (performance.now() - questionStartTime) / 1000;
    const isCrit =
      currentEncounter.type !== 'goal' && elapsedSec <= CRIT_WINDOW_SEC;
    let dmgHp = isBossSpecial ? 2 : isCrit ? 2 : 1;
    if (hero.firePower && currentEncounter.type !== 'goal') {
      dmgHp += 0; // Fire power shines in overworld fireballs; keep battle fair
    }

    if (isCrit) {
      save.stats.fastCriticals += 1;
      advanceQuest('critical', 1);
      if (save.stats.fastCriticals >= 5) unlockBadge('speed_demon');
    }

    hero.slashTimer = 0.28;
    shakeTimer = isCrit ? 0.3 : 0.2;
    sfx.playAttack();

    currentEncounter.hp -= dmgHp;
    currentEncounter.hitFlash = 0.25;
    const dmg = 25 * getComboMultiplier(combo) * (isCrit ? 2 : 1);
    addFloater(
      currentEncounter.x,
      currentEncounter.y - 55,
      isCrit ? `⚡ CRIT -${dmg}!` : `-${dmg}!`,
      isCrit ? '#fde047' : '#fb7185'
    );
    renderEnemyBars();

    if (currentEncounter.hp <= 0) {
      if (battleModal) battleModal.classList.add('hidden');
      const finishedEnc = currentEncounter;
      currentEncounter = null;
      defeatEnemy(finishedEnc);
    } else {
      const lvl = LEVELS[levelIdx];
      bossTurnCount += 1;
      isBossSpecial = currentEncounter.type === 'dragon' && bossTurnCount % 2 === 1;
      currentQuestion = makeQuestion(lvl.tables, isBossSpecial);
      questionStartTime = performance.now();
      if (bossWarnEl) bossWarnEl.classList.toggle('hidden', !isBossSpecial);
      if (critFillEl) critFillEl.style.width = '100%';
      if (promptEl) promptEl.textContent = currentQuestion.text;
      if (hintEl) hintEl.classList.add('hidden');
      if (answerInput) answerInput.value = '';
      updateHud();
      focusInput();
    }
  }

  function handleWrongAnswer() {
    if (!currentEncounter || !currentQuestion) return;

    if (currentQuestion.pairKey) {
      save.mistakePairs[currentQuestion.pairKey] = (save.mistakePairs[currentQuestion.pairKey] || 0) + 2;
      persistSave();
    }

    // If they fail the Second-Chance 1-UP question -> Game Over!
    if (currentEncounter.type === 'revive') {
      sfx.playWrong();
      if (battleModal) battleModal.classList.add('hidden');
      currentEncounter = null;
      showEndScreen(false);
      return;
    }

    combo = 0;
    heroHp -= 1;
    levelDamageTaken += 1;
    sfx.playWrong();
    shakeTimer = 0.22;
    updateHud();

    if (battleCard) {
      battleCard.classList.remove('wiggle');
      void battleCard.offsetWidth;
      battleCard.classList.add('wiggle');
    }
    if (hintEl) {
      hintEl.textContent = currentQuestion.hint;
      hintEl.classList.remove('hidden');
    }
    if (answerInput) answerInput.value = '';

    if (heroHp <= 0) {
      if (battleModal) battleModal.classList.add('hidden');
      currentEncounter = null;
      // Lost all hearts -> show Second Chance question!
      triggerSecondChance();
    } else {
      focusInput();
    }
  }

  function submitCurrentInput() {
    if (!currentQuestion || !answerInput) return;
    const raw = answerInput.value.trim();
    if (!raw) return;
    const val = parseInt(raw, 10);
    if (val === currentQuestion.answer) {
      handleCorrectAnswer();
    } else {
      handleWrongAnswer();
    }
  }

  function recordHighScore() {
    const name = (playerNameInput && playerNameInput.value.trim()) || save.playerName || 'Mario';
    save.playerName = name;
    const timeSec = Math.max(1, Math.round((performance.now() - runStartTime) / 1000));
    const entry = {
      name,
      stars: runStarsEarned,
      combo: runBestCombo,
      coins: runCoinsEarned,
      timeSec,
      date: todayStr(),
    };
    lastRecordedScore = entry;
    save.highScores.push(entry);
    save.highScores.sort((a, b) => b.stars - a.stars || b.coins - a.coins || b.combo - a.combo);
    save.highScores = save.highScores.slice(0, 5);
    persistSave();
  }

  function showEndScreen(won) {
    if (!endModal) return;
    if (won) {
      sfx.playLevelUp();
      spawnConfetti();
      endBadgeEl.textContent = 'ΝΙΚΗ!';
      endBadgeEl.className = 'badge gold-badge';
      endTitleEl.textContent = 'Νίκησες τον Δράκο!';
      endSubEl.textContent = 'Έσωσες το βασίλειο της προπαίδειας!';
    } else {
      endBadgeEl.textContent = 'GAME OVER';
      endBadgeEl.className = 'badge red-badge';
      endTitleEl.textContent = 'Έμεινες από καρδιές!';
      endSubEl.textContent = 'Δοκίμασε ξανά, τα πας περίφημα!';
    }
    if (endStarsEl) {
      endStarsEl.textContent = '⭐'.repeat(Math.min(18, runStarsEarned));
      endStarsEl.classList.toggle('hidden', runStarsEarned <= 0);
    }
    if (endCoinsEl) endCoinsEl.textContent = String(runCoinsEarned);
    if (endComboEl) endComboEl.textContent = String(runBestCombo);
    if (endStarCountEl) endStarCountEl.textContent = String(runStarsEarned);
    if (playerNameInput) playerNameInput.value = save.playerName || 'Mario';
    recordHighScore();
    endModal.classList.remove('hidden');
  }

  function renderHub(activeTab = 'quests') {
    if (!save.daily || save.daily.date !== todayStr()) {
      save.daily = buildDailyQuests();
      persistSave();
    }
    if (tabQuestsEl) {
      tabQuestsEl.innerHTML = save.daily.quests
        .map(
          (q) => `<div class="rpg-quest-row${q.claimed ? ' done' : ''}">
            <div>
              <div class="rpg-quest-title">${q.claimed ? '✅ ' : ''}${q.label}</div>
              <div class="rpg-quest-sub">Πρόοδος: ${q.progress} / ${q.target}</div>
            </div>
            <div class="rpg-quest-reward">+${q.rewardXp} XP</div>
          </div>`
        )
        .join('');
    }
    if (tabBadgesEl) {
      tabBadgesEl.innerHTML = `<div class="rpg-badge-grid">${BADGES.map((b) => {
        const has = save.badges.includes(b.id);
        return `<div class="rpg-badge-item${has ? ' unlocked' : ''}">
          <div class="rpg-badge-icon">${b.icon}</div>
          <div class="rpg-badge-name">${b.name}</div>
          <div class="rpg-badge-desc">${b.desc}</div>
        </div>`;
      }).join('')}</div>`;
    }
    if (tabScoresEl) {
      if (!save.highScores.length) {
        tabScoresEl.innerHTML = '<p class="subtitle">Δεν υπάρχουν ρεκόρ ακόμα. Παίξε μια πίστα!</p>';
      } else {
        tabScoresEl.innerHTML = save.highScores
          .map(
            (s, i) => `<div class="rpg-score-row">
              <div>
                <div class="rpg-quest-title">#${i + 1} ${s.name}</div>
                <div class="rpg-quest-sub">⭐ ${s.stars} &bull; 🔥 ×${s.combo} &bull; ${s.timeSec}s</div>
              </div>
              <div class="rpg-quest-reward">${s.coins} 🪙</div>
            </div>`
          )
          .join('');
      }
    }
    if (hubModal) {
      hubModal.querySelectorAll('.rpg-tab').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.tab === activeTab);
      });
    }
    if (tabQuestsEl) tabQuestsEl.classList.toggle('hidden', activeTab !== 'quests');
    if (tabBadgesEl) tabBadgesEl.classList.toggle('hidden', activeTab !== 'badges');
    if (tabScoresEl) tabScoresEl.classList.toggle('hidden', activeTab !== 'scores');
  }

  function isOverPit(x, lvl) {
    return lvl.pits.some((p) => x > p.x + 12 && x < p.x + p.w - 12);
  }

  function drawHero(sx, sy, time) {
    ctx.globalAlpha = 1;
    if (hero.invulnTimer > 0 && Math.floor(time * 14) % 2 === 0) {
      ctx.globalAlpha = 0.55;
    }

    const isMoving = Math.abs(hero.vx) > 10 && hero.grounded;
    const runBob = isMoving ? Math.abs(Math.sin(hero.walkPhase)) * 3.5 : 0;
    const stride = isMoving ? Math.sin(hero.walkPhase) * 6 : (!hero.grounded ? 5 : 0);
    const armSwing = isMoving ? Math.sin(hero.walkPhase) * 7 : (!hero.grounded ? -8 : 0);

    ctx.save();
    ctx.translate(sx, sy);
    const heroScale = hero.big ? 1.14 : 1;
    ctx.scale(hero.facing * heroScale, heroScale);

    // Star Power Rainbow Aura
    if (hero.starTimer > 0) {
      const hue = Math.floor((time * 360) % 360);
      ctx.save();
      ctx.globalAlpha = 0.45;
      ctx.fillStyle = `hsl(${hue}, 95%, 60%)`;
      ctx.beginPath();
      ctx.ellipse(0, -32, 22, 34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Back arm (red sleeve + white glove)
    ctx.save();
    ctx.translate(-6, -33 - runBob);
    ctx.rotate((-armSwing * 0.06));
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-4, 0, 8, 12);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 14, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Back leg + brown boot
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(-7 - stride * 0.7, -17, 9, 11);
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.roundRect(-8 - stride * 0.7, -7, 13, 7, 3);
    ctx.fill();

    // Front leg + brown boot
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(-1 + stride * 0.7, -17, 9, 11);
    ctx.fillStyle = '#92400e';
    ctx.beginPath();
    ctx.roundRect(-1 + stride * 0.7, -7, 14, 7, 3);
    ctx.fill();

    // Red Shirt Torso (White for Fire Mario!)
    ctx.fillStyle = hero.firePower ? '#f8fafc' : '#ef4444';
    ctx.beginPath();
    ctx.roundRect(-12, -37 - runBob, 24, 18, 5);
    ctx.fill();

    // Blue Overalls (Red for Fire Mario!)
    ctx.fillStyle = hero.firePower ? '#dc2626' : '#2563eb';
    ctx.beginPath();
    ctx.roundRect(-11, -27 - runBob, 22, 13, 3);
    ctx.fill();
    ctx.fillRect(-8, -36 - runBob, 5, 10);
    ctx.fillRect(3, -36 - runBob, 5, 10);
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(-5.5, -26 - runBob, 2.1, 0, Math.PI * 2);
    ctx.arc(5.5, -26 - runBob, 2.1, 0, Math.PI * 2);
    ctx.fill();

    // Front arm (red/white sleeve + white glove)
    ctx.save();
    ctx.translate(4, -33 - runBob);
    ctx.rotate((armSwing * 0.06));
    ctx.fillStyle = hero.firePower ? '#f8fafc' : '#ef4444';
    ctx.fillRect(-4, 0, 8, 12);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(1, 14, 4.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Head (peach skin)
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.roundRect(-11, -56 - runBob, 22, 20, 7);
    ctx.fill();

    // Back hair & sideburn + ear
    ctx.fillStyle = '#451a03';
    ctx.fillRect(-12, -52 - runBob, 5, 10);
    ctx.fillRect(-6, -50 - runBob, 3, 6);
    ctx.fillStyle = '#fdba74';
    ctx.beginPath();
    ctx.arc(-8, -45 - runBob, 3, 0, Math.PI * 2);
    ctx.fill();

    // Iconic Red Cap (White for Fire Mario!) + Visor + 'M' Emblem
    ctx.fillStyle = hero.firePower ? '#f8fafc' : '#ef4444';
    ctx.beginPath();
    ctx.roundRect(-13, -63 - runBob, 25, 11, [8, 8, 2, 2]);
    ctx.fill();
    // Cap Visor
    ctx.fillStyle = hero.firePower ? '#e2e8f0' : '#dc2626';
    ctx.beginPath();
    ctx.roundRect(1, -56 - runBob, 15, 4.5, 2);
    ctx.fill();
    // White Emblem Circle + 'M'
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(4, -58.5 - runBob, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 7px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('M', 4, -58.2 - runBob);

    // Big Eye (white + blue iris + pupil)
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(5, -49 - runBob, 2.8, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.ellipse(5.7, -49 - runBob, 1.8, 2.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(6, -49 - runBob, 1.1, 0, Math.PI * 2);
    ctx.fill();

    // Classic Big Nose
    ctx.fillStyle = '#fdba74';
    ctx.beginPath();
    ctx.ellipse(11, -45 - runBob, 4.2, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Bushy Mario Mustache
    ctx.fillStyle = '#451a03';
    ctx.beginPath();
    ctx.arc(3, -41.5 - runBob, 2.5, 0, Math.PI * 2);
    ctx.arc(6.5, -41 - runBob, 2.7, 0, Math.PI * 2);
    ctx.arc(10, -41.5 - runBob, 2.4, 0, Math.PI * 2);
    ctx.fill();

    // Sword when slashing
    if (hero.slashTimer > 0) {
      const slashAngle = Math.sin((hero.slashTimer / 0.28) * Math.PI) * 1.1;
      ctx.save();
      ctx.translate(14, -26 - runBob);
      ctx.rotate(0.35 + slashAngle);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(-3, -24, 6, 22);
      ctx.restore();
    }

    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function drawEnemy(ent, sx, sy, time) {
    if (ent.defeated) return;
    const bob = Math.abs(Math.sin(time * 4 + ent.bobOffset)) * 5;
    const flash = ent.hitFlash > 0;

    if (ent.type === 'slime') {
      ctx.fillStyle = flash ? '#fff' : '#22c55e';
      ctx.fillRect(sx - 18, sy - 26 - bob, 36, 26);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(sx - 9, sy - 18 - bob, 4, 5);
      ctx.fillRect(sx + 5, sy - 18 - bob, 4, 5);
    } else if (ent.type === 'golem') {
      ctx.fillStyle = flash ? '#fff' : '#64748b';
      ctx.fillRect(sx - 20, sy - 42 - bob * 0.4, 40, 42);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(sx - 10, sy - 32 - bob * 0.4, 6, 5);
      ctx.fillRect(sx + 4, sy - 32 - bob * 0.4, 6, 5);
    } else if (ent.type === 'dragon') {
      const wing = Math.sin(time * 6) * 8;
      ctx.fillStyle = '#7c3aed';
      ctx.fillRect(sx - 44, sy - 58 + wing, 22, 18);
      ctx.fillRect(sx + 22, sy - 58 + wing, 22, 18);
      ctx.fillStyle = flash ? '#fff' : '#581c87';
      ctx.fillRect(sx - 26, sy - 54 - bob, 52, 54);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(sx - 12, sy - 40 - bob, 7, 6);
      ctx.fillRect(sx + 5, sy - 40 - bob, 7, 6);
    } else if (ent.type === 'goal') {
      // Mario-style Flagpole!
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(sx - 3, sy - 150, 6, 150);
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(sx, sy - 154, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(sx + 3, sy - 144);
      ctx.lineTo(sx + 46, sy - 126);
      ctx.lineTo(sx + 3, sy - 108);
      ctx.closePath();
      ctx.fill();
    }
  }

  function renderFrame(time) {
    if (!ctx || !canvas) return;
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    const lvl = LEVELS[levelIdx];

    if (inBonusRoom) {
      // Underground Secret Coin Room!
      ctx.fillStyle = '#090d1f';
      ctx.fillRect(0, 0, w, h);
      const groundY = h * 0.72;
      const camX = Math.max(0, Math.min(900 - w, hero.x - w * 0.35));

      // Floor & Ceiling bricks
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(0, groundY, w, h - groundY);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(0, groundY, w, 10);

      // Exit Pipe at x=760
      const exitX = 760 - camX;
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(exitX, groundY - 64, 48, 64);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(exitX - 5, groundY - 64, 58, 16);
      ctx.fillStyle = '#fde047';
      ctx.font = '800 13px Fredoka, Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ΕΞΟΔΟΣ ↑', exitX + 24, groundY - 74);

      // Floating Bonus Coins
      bonusCoins.forEach((c) => {
        if (c.collected) return;
        const cx = c.x - camX;
        const cy = groundY + c.y + Math.sin(time * 5 + c.x) * 4;
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(cx, cy, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      // Timer HUD on canvas
      ctx.fillStyle = '#fde047';
      ctx.font = '800 20px Fredoka, Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`⏱️ ${Math.ceil(bonusTimer)}s`, w / 2, groundY - 170);

      drawHero(hero.x - camX, groundY + hero.y, time);
      return;
    }

    // Sky gradient
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, lvl.skyTop);
    grad.addColorStop(1, lvl.skyBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    if (shakeTimer > 0) {
      ctx.translate((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
    }

    const camX = Math.max(0, Math.min(lvl.width - w, hero.x - w * 0.35));
    const groundY = h * 0.72;

    // Mario-style Clouds & Hills in Overworld
    if (lvl.biome === 'overworld') {
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      for (let i = 0; i < 6; i++) {
        const cx = ((i * 340 - camX * 0.35) % (w + 200)) - 60;
        const cy = h * 0.2 + (i % 2) * 40;
        ctx.beginPath();
        ctx.arc(cx, cy, 24, 0, Math.PI * 2);
        ctx.arc(cx + 22, cy - 8, 28, 0, Math.PI * 2);
        ctx.arc(cx + 46, cy, 22, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#4ade80';
      for (let i = 0; i < 5; i++) {
        const hx = i * 420 - camX * 0.5;
        ctx.beginPath();
        ctx.arc(hx, groundY, 110, Math.PI, 0);
        ctx.fill();
      }
    }

    // Ground & Pits
    const tileW = 48;
    const startCol = Math.floor(camX / tileW);
    const cols = Math.ceil(w / tileW) + 2;
    for (let c = startCol; c < startCol + cols; c++) {
      const worldX = c * tileW;
      const sx = worldX - camX;
      if (isOverPit(worldX + tileW * 0.5, lvl)) {
        if (lvl.biome === 'castle') {
          ctx.fillStyle = '#f97316';
          ctx.fillRect(sx, groundY + 35, tileW + 1, h - groundY);
        }
        continue;
      }
      ctx.fillStyle = lvl.groundTop;
      ctx.fillRect(sx, groundY, tileW + 1, 14);
      ctx.fillStyle = lvl.groundBody;
      ctx.fillRect(sx, groundY + 14, tileW + 1, h - groundY);
      ctx.strokeStyle = 'rgba(0,0,0,0.18)';
      ctx.strokeRect(sx, groundY + 14, tileW, 34);
    }

    // Green Mario Warp Pipes
    lvl.pipes.forEach((pipe) => {
      const px = pipe.x - camX;
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(px, groundY - pipe.h, 48, pipe.h);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(px - 5, groundY - pipe.h, 58, 16);
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 2;
      ctx.strokeRect(px - 5, groundY - pipe.h, 58, 16);
    });

    // Brick Platforms & ? Blocks
    roomPlatforms.forEach((plat) => {
      const px = plat.x - camX;
      const py = groundY + plat.y;
      ctx.fillStyle = lvl.brickColor;
      ctx.fillRect(px, py, plat.w, 26);
      ctx.strokeStyle = 'rgba(0,0,0,0.28)';
      ctx.lineWidth = 2;
      ctx.strokeRect(px, py, plat.w, 26);

      if (plat.hasQ) {
        const qx = px + plat.w / 2 - 16;
        ctx.fillStyle = plat.qUsed ? '#94a3b8' : '#fbbf24';
        ctx.fillRect(qx, py, 32, 26);
        ctx.strokeStyle = '#78350f';
        ctx.strokeRect(qx, py, 32, 26);
        if (!plat.qUsed) {
          ctx.fillStyle = '#78350f';
          ctx.font = '800 18px Fredoka, Nunito, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('?', qx + 16, py + 19);
        }
      }
    });

    // Enemies & Goal
    entities.forEach((e) => drawEnemy(e, e.x - camX, groundY + e.y, time));

    // Power-ups
    powerups.forEach((p) => {
      const px = p.x - camX;
      const py = groundY + p.y;
      ctx.font = '24px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const icon = p.kind === 'mushroom' ? '🍄' : p.kind === 'star' ? '⭐' : '🌺';
      ctx.fillText(icon, px, py - 12);
    });

    // Fireballs
    fireballs.forEach((fb) => {
      const fx = fb.x - camX;
      const fy = groundY + fb.y;
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(fx, fy, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(fx, fy, 3.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Hero
    drawHero(hero.x - camX, groundY + hero.y, time);

    // Particles
    particles.forEach((p) => {
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - camX - p.size / 2, groundY + p.y - p.size / 2, p.size, p.size);
    });

    // Floating numbers
    ctx.font = '800 20px Fredoka, Nunito, sans-serif';
    ctx.textAlign = 'center';
    floaters.forEach((f) => {
      ctx.globalAlpha = Math.max(0, f.life);
      ctx.fillStyle = '#0f172a';
      ctx.fillText(f.text, f.x - camX + 2, groundY + f.y + 2);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x - camX, groundY + f.y);
      ctx.globalAlpha = 1;
    });

    ctx.restore();
  }

  function loop(now) {
    if (!active) return;
    rafId = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - lastTime) / 1000 || 0.016);
    lastTime = now;
    const time = now / 1000;
    const lvl = LEVELS[levelIdx];

    if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
    if (hero.slashTimer > 0) hero.slashTimer = Math.max(0, hero.slashTimer - dt);
    if (hero.invulnTimer > 0) hero.invulnTimer = Math.max(0, hero.invulnTimer - dt);
    if (hero.fireCooldown > 0) hero.fireCooldown = Math.max(0, hero.fireCooldown - dt);
    if (hero.starTimer > 0) {
      hero.starTimer = Math.max(0, hero.starTimer - dt);
      if (Math.floor(hero.starTimer * 10) !== Math.floor((hero.starTimer + dt) * 10)) {
        updateHud();
      }
    }

    // Update Battle Critical Hit Bar
    if (battleModal && !battleModal.classList.contains('hidden') && critFillEl && currentEncounter && currentEncounter.type !== 'revive' && currentEncounter.type !== 'qblock' && currentEncounter.type !== 'goal') {
      const elapsed = (now - questionStartTime) / 1000;
      const pct = Math.max(0, Math.min(100, (1 - elapsed / CRIT_WINDOW_SEC) * 100));
      critFillEl.style.width = `${pct}%`;
    }

    entities.forEach((e) => {
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);
    });

    // Particles & floaters
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 360 * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
    for (let i = floaters.length - 1; i >= 0; i--) {
      const f = floaters[i];
      f.y -= 42 * dt;
      f.life -= dt;
      if (f.life <= 0) floaters.splice(i, 1);
    }

    const inModal =
      (battleModal && !battleModal.classList.contains('hidden')) ||
      (hubModal && !hubModal.classList.contains('hidden')) ||
      (endModal && !endModal.classList.contains('hidden'));

    if (!inModal) {
      const speedMult = hero.starTimer > 0 ? 1.35 : 1;
      // Horizontal move
      const moveDir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      hero.vx = moveDir * 240 * speedMult;
      if (moveDir !== 0) {
        hero.facing = moveDir;
        hero.walkPhase += dt * 14 * speedMult;
      }
      const maxRoomX = inBonusRoom ? 860 : lvl.width - 30;
      hero.x = Math.max(25, Math.min(maxRoomX, hero.x + hero.vx * dt));

      // Jump
      if (keys.up && hero.grounded) {
        hero.vy = JUMP_VEL;
        hero.grounded = false;
        sfx.playJump();
      }

      // Gravity & Vertical collision
      const prevY = hero.y;
      hero.vy += GRAVITY * dt;
      hero.y += hero.vy * dt;
      hero.grounded = false;

      if (inBonusRoom) {
        bonusTimer -= dt;
        if (hero.y >= 0) {
          hero.y = 0;
          hero.vy = 0;
          hero.grounded = true;
        }
        // Collect bonus coins
        bonusCoins.forEach((c) => {
          if (!c.collected && Math.abs(hero.x - c.x) < 26 && Math.abs((hero.y - 28) - c.y) < 32) {
            c.collected = true;
            save.coins += 3;
            runCoinsEarned += 3;
            persistSave();
            sfx.playCoin();
            updateHud();
          }
        });
        if (bonusTimer <= 0 || (hero.x >= 748 && hero.x <= 812 && hero.y >= -66)) {
          exitBonusRoom();
        }
      } else {
        // Platform landing, Brick bump & ? Block head-bump
        for (const plat of roomPlatforms) {
          const withinX = hero.x + 12 > plat.x && hero.x - 12 < plat.x + plat.w;
          if (!withinX) continue;
          // Landing on top
          if (hero.vy >= 0 && prevY <= plat.y && hero.y >= plat.y) {
            hero.y = plat.y;
            hero.vy = 0;
            hero.grounded = true;
          }
          // Bumping ? block or brick from underneath
          if (hero.vy < 0 && prevY - 60 >= plat.y + 26 && hero.y - 60 <= plat.y + 26) {
            hero.vy = 40;
            if (plat.hasQ && !plat.qUsed) {
              startBattle({ type: 'qblock', name: '? Block Θησαυρός', block: plat });
              break;
            } else if (!plat.hasQ && !plat.brickUsed) {
              plat.brickUsed = true;
              save.coins += 2;
              runCoinsEarned += 2;
              persistSave();
              sfx.playCoin();
              spawnCoinBurst(hero.x, plat.y - 10, 5);
              addFloater(hero.x, plat.y - 24, '+2 🪙', '#fde047');
              updateHud();
            }
          }
        }

        // Pipe landing & Secret Warp Pipe entry
        let onPipe = false;
        for (const pipe of lvl.pipes) {
          const withinPipe = hero.x + 10 > pipe.x - 4 && hero.x - 10 < pipe.x + 52;
          const pipeTop = -pipe.h;
          if (withinPipe && hero.vy >= 0 && prevY <= pipeTop + 6 && hero.y >= pipeTop) {
            hero.y = pipeTop;
            hero.vy = 0;
            hero.grounded = true;
            onPipe = true;
          } else if (withinPipe && Math.abs(hero.y - pipeTop) < 6) {
            onPipe = true;
          }
        }
        if (pipeHintBtn) pipeHintBtn.classList.toggle('hidden', !onPipe);
        if (onPipe && keys.down) {
          keys.down = false;
          enterBonusRoom();
        }

        // Ground collision (unless over a pit)
        if (!isOverPit(hero.x, lvl)) {
          if (hero.y >= 0 && prevY <= 12) {
            hero.y = 0;
            hero.vy = 0;
            hero.grounded = true;
            if (!isOverPit(hero.x - 18, lvl) && !isOverPit(hero.x + 18, lvl)) {
              hero.safeX = hero.x;
            }
          }
        } else if (hero.y > 160) {
          // Fell into pit / lava!
          heroHp -= 1;
          levelDamageTaken += 1;
          sfx.playWrong();
          updateHud();
          const respawnX = !isOverPit(hero.safeX, lvl) ? hero.safeX : 80;
          hero.x = respawnX;
          hero.y = 0;
          hero.vy = 0;
          hero.grounded = true;
          hero.invulnTimer = 1.5;
          if (heroHp <= 0) {
            triggerSecondChance();
          }
        }

        // Power-up physics & collection
        for (let i = powerups.length - 1; i >= 0; i--) {
          const p = powerups[i];
          p.vy += GRAVITY * 0.7 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.y >= 0) {
            p.y = 0;
            p.vy = -180;
          }
          if (Math.abs(hero.x - p.x) < 28 && Math.abs(hero.y - p.y) < 42) {
            powerups.splice(i, 1);
            sfx.playOneUp();
            if (p.kind === 'mushroom') {
              hero.big = true;
              heroHp = Math.min(MAX_HERO_HP + 1, heroHp + 1);
              addFloater(hero.x, hero.y - 65, '🍄 SUPER MARIO!', '#4ade80');
            } else if (p.kind === 'star') {
              hero.starTimer = 10.0;
              addFloater(hero.x, hero.y - 65, '⭐ ΑΤΡΩΤΟΣ!', '#fde047');
            } else {
              hero.firePower = true;
              addFloater(hero.x, hero.y - 65, '🌺 FIRE MARIO!', '#fb923c');
            }
            updateHud();
          }
        }

        // Fireballs physics & enemy hit
        for (let i = fireballs.length - 1; i >= 0; i--) {
          const fb = fireballs[i];
          fb.vy += GRAVITY * 0.65 * dt;
          fb.x += fb.vx * dt;
          fb.y += fb.vy * dt;
          fb.life -= dt;
          if (fb.y >= -6) {
            fb.y = -6;
            fb.vy = -260;
          }
          let hit = false;
          for (const enc of entities) {
            if (enc.defeated || enc.type === 'goal') continue;
            if (Math.abs(fb.x - enc.x) < 28 && Math.abs(fb.y - (enc.y - 20)) < 32) {
              hit = true;
              enc.hp -= 1;
              enc.hitFlash = 0.25;
              sfx.playAttack();
              addFloater(enc.x, enc.y - 45, '🔥 -1!', '#fb923c');
              if (enc.hp <= 0) {
                defeatEnemy(enc);
              }
              break;
            }
          }
          if (hit || fb.life <= 0) fireballs.splice(i, 1);
        }

        // Enemy patrol, Stomp & Star auto-defeat
        for (const enc of entities) {
          if (enc.defeated) continue;
          if (enc.speed) {
            enc.x += enc.dir * enc.speed * dt;
            if (enc.x <= enc.minX) enc.dir = 1;
            if (enc.x >= enc.maxX) enc.dir = -1;
          }
          const nearX = Math.abs(hero.x - enc.x) < 38;
          const nearY = Math.abs(hero.y - enc.y) < 46;
          if (!nearX || !nearY) continue;

          if (hero.starTimer > 0 && enc.type !== 'goal') {
            defeatEnemy(enc);
            break;
          }

          if (hero.invulnTimer <= 0) {
            // Stomp check: falling onto enemy head!
            if (enc.type !== 'goal' && hero.vy > 0 && prevY <= enc.y - 14) {
              hero.vy = -340;
              sfx.playJump();
              enc.hp -= 1;
              enc.hitFlash = 0.25;
              addFloater(enc.x, enc.y - 48, '👟 STOMP -1!', '#38bdf8');
              if (enc.hp <= 0) {
                defeatEnemy(enc);
              } else {
                startBattle(enc);
              }
              break;
            }
            startBattle(enc);
            break;
          }
        }
      }
    }

    renderFrame(time);
  }

  function resizeCanvas() {
    if (!canvas || !root) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = root.clientWidth || window.innerWidth;
    const h = root.clientHeight || window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function startNewRun() {
    heroHp = MAX_HERO_HP;
    hero.big = false;
    hero.starTimer = 0;
    hero.firePower = false;
    hero.fireCooldown = 0;
    combo = 0;
    runBestCombo = 0;
    runCoinsEarned = 0;
    runStarsEarned = 0;
    runStartTime = performance.now();
    particles = [];
    floaters = [];
    currentEncounter = null;
    if (battleModal) battleModal.classList.add('hidden');
    if (hubModal) hubModal.classList.add('hidden');
    if (endModal) endModal.classList.add('hidden');
    if (pipeHintBtn) pipeHintBtn.classList.add('hidden');
    buildRoom(0);
    updateHud();
    syncMuteUI();
  }

  function openRpgMode() {
    const startScreen = document.getElementById('start-screen');
    if (startScreen) startScreen.classList.add('hidden');
    if (root) root.classList.remove('hidden');
    active = true;
    resizeCanvas();
    startNewRun();
    lastTime = performance.now();
    rafId = requestAnimationFrame(loop);
  }

  function closeRpgMode() {
    active = false;
    if (rafId) cancelAnimationFrame(rafId);
    if (root) root.classList.add('hidden');
    const startScreen = document.getElementById('start-screen');
    if (startScreen) startScreen.classList.remove('hidden');
  }

  // Event Bindings
  if (root) {
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(resizeCanvas).observe(root);
    }
    window.addEventListener('resize', resizeCanvas);

    if (answerInput) {
      const isTouchDevice = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      if (isTouchDevice) {
        answerInput.readOnly = true;
        answerInput.inputMode = 'none';
      }

      answerInput.addEventListener('input', () => {
        answerInput.value = answerInput.value.replace(/\D/g, '');
      });

      answerInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitCurrentInput();
        }
      });

      answerInput.addEventListener('blur', () => {
        if (!isTouchDevice && active && battleModal && !battleModal.classList.contains('hidden')) {
          focusInput();
        }
      });
    }

    if (keypadEl) {
      keypadEl.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        const btn = e.target.closest('.rpg-key');
        if (!btn || !answerInput) return;
        const k = btn.dataset.key;
        if (k === 'back') {
          answerInput.value = answerInput.value.slice(0, -1);
        } else if (k === 'go') {
          submitCurrentInput();
        } else if (answerInput.value.length < 3) {
          answerInput.value += k;
        }
        focusInput();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (!active) return;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
      if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') keys.up = true;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.down = true;
      if (e.code === 'KeyF' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') shootFireball();
    });

    document.addEventListener('keyup', (e) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
      if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') keys.up = false;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.down = false;
    });

    if (pipeHintBtn) {
      pipeHintBtn.addEventListener('click', enterBonusRoom);
    }

    if (fireBtn) {
      fireBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        shootFireball();
      });
    }

    if (hubBtn && hubModal && hubCloseBtn) {
      hubBtn.addEventListener('click', () => {
        renderHub('quests');
        hubModal.classList.remove('hidden');
      });
      hubCloseBtn.addEventListener('click', () => hubModal.classList.add('hidden'));
      hubModal.addEventListener('click', (e) => {
        if (e.target === hubModal) hubModal.classList.add('hidden');
      });
      hubModal.querySelectorAll('.rpg-tab').forEach((btn) => {
        btn.addEventListener('click', () => renderHub(btn.dataset.tab));
      });
    }

    if (playerNameInput) {
      playerNameInput.addEventListener('change', () => {
        const val = playerNameInput.value.trim();
        if (val) {
          save.playerName = val;
          if (lastRecordedScore) {
            lastRecordedScore.name = val;
          }
          persistSave();
        }
      });
    }

    if (touchPad) {
      touchPad.querySelectorAll('[data-dir]').forEach((btn) => {
        const dir = btn.dataset.dir;
        btn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          keys[dir] = true;
        });
        const stop = () => {
          keys[dir] = false;
        };
        btn.addEventListener('pointerup', stop);
        btn.addEventListener('pointercancel', stop);
        btn.addEventListener('pointerleave', stop);
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        if (typeof soundManager !== 'undefined') {
          soundManager.toggleMute();
          syncMuteUI();
        }
      });
    }

    if (homeBtn) homeBtn.addEventListener('click', closeRpgMode);
    if (endHomeBtn) endHomeBtn.addEventListener('click', closeRpgMode);
    if (replayBtn) replayBtn.addEventListener('click', startNewRun);

    const startRpgBtn = document.getElementById('start-rpg-btn');
    if (startRpgBtn) {
      startRpgBtn.addEventListener('click', openRpgMode);
    }
  }

  window.ProploxRPG = { open: openRpgMode, close: closeRpgMode };
})();
