// Προπαίδεια Obby - Roblox Style 3D Web Game
(() => {
  const ROUND_DURATION = 5.0; // 5 seconds to reach the doors
  const CORRIDOR_LENGTH = 34;
  const CORRIDOR_WIDTH = 14;
  const MAX_LIVES = 3;
  const HIGHSCORE_KEY = 'propox_roblox_highscore';
  const TOP10_KEY = 'propox_roblox_top10';
  const LAST_NAME_KEY = 'propox_roblox_last_name';
  const CHAR_KEY = 'propox_roblox_char';
  const DIFF_KEY = 'propox_roblox_difficulty';
  const CTRL_MODE_KEY = 'propox_roblox_ctrl_mode';

  function getDoorCount(idx) {
    if (idx < 3) return 2;
    if (idx < 6) return 3;
    return 4;
  }

  const DOOR_COLORS = [0xff4757, 0x1e90ff, 0x2ed573, 0xffa502, 0x9b59b6];

  // DOM Elements
  const container = document.getElementById('game-container');
  const hud = document.getElementById('hud');
  const heartsDisplay = document.getElementById('hearts-display');
  const stageLabel = document.getElementById('stage-label');
  const roundLabel = document.getElementById('round-label');
  const scoreDisplay = document.getElementById('score-display');
  const hudHighscore = document.getElementById('hud-highscore');
  const questionBox = document.getElementById('question-box');
  const questionText = document.getElementById('question-text');
  const timerBarFill = document.getElementById('timer-bar-fill');
  const timerText = document.getElementById('timer-text');
  const feedbackPopup = document.getElementById('feedback-popup');

  const startScreen = document.getElementById('start-screen');
  const startHighscoreBanner = document.getElementById('start-highscore-banner');
  const rulesScreen = document.getElementById('rules-screen');
  const settingsScreen = document.getElementById('settings-screen');
  const leaderboardScreen = document.getElementById('leaderboard-screen');
  const pauseScreen = document.getElementById('pause-screen');
  const pauseStats = document.getElementById('pause-stats');
  const gameoverScreen = document.getElementById('gameover-screen');
  const victoryScreen = document.getElementById('victory-screen');
  const startHighscore = document.getElementById('start-highscore');
  const gameoverScore = document.getElementById('gameover-score');
  const gameoverHighscore = document.getElementById('gameover-highscore');
  const victoryScore = document.getElementById('victory-score');
  const victoryHighscore = document.getElementById('victory-highscore');
  const newRecordGo = document.getElementById('new-record-go');
  const newRecordVic = document.getElementById('new-record-vic');
  const leaderboardList = document.getElementById('leaderboard-list');
  const highscoreNameBox = document.getElementById('highscore-name-box');
  const playerNameInput = document.getElementById('player-name-input');
  const saveScoreBtn = document.getElementById('save-score-btn');
  const saveScoreConfirm = document.getElementById('save-score-confirm');

  const startBtn = document.getElementById('start-btn');
  const rulesBtn = document.getElementById('rules-btn');
  const rulesCloseBtn = document.getElementById('rules-close-btn');
  const leaderboardBtn = document.getElementById('leaderboard-btn');
  const leaderboardCloseBtn = document.getElementById('leaderboard-close-btn');
  const settingsBtn = document.getElementById('settings-btn');
  const settingsCloseBtn = document.getElementById('settings-close-btn');
  const pauseBtn = document.getElementById('pause-btn');
  const resumeBtn = document.getElementById('resume-btn');
  const homeBtn = document.getElementById('home-btn');
  const gameoverHomeBtn = document.getElementById('gameover-home-btn');
  const retryBtn = document.getElementById('retry-btn');
  const playAgainBtn = document.getElementById('play-again-btn');
  const muteBtn = document.getElementById('mute-btn');
  const iconSoundOn = document.getElementById('icon-sound-on');
  const iconSoundOff = document.getElementById('icon-sound-off');
  const mobileControls = document.getElementById('mobile-controls');
  const btnLeft = document.getElementById('btn-left');
  const btnUp = document.getElementById('btn-up');
  const btnRight = document.getElementById('btn-right');
  const charButtons = document.querySelectorAll('.char-btn');
  const diffButtons = document.querySelectorAll('.diff-btn');
  const soundButtons = document.querySelectorAll('.sound-btn');
  const ctrlModeButtons = document.querySelectorAll('.ctrl-mode-btn');

  // Game State
  let state = 'menu'; // 'menu' | 'running' | 'falling' | 'gameover'
  let selectedChar = localStorage.getItem(CHAR_KEY) || 'boy';
  let difficulty = localStorage.getItem(DIFF_KEY) || 'easy';
  let controlMode = localStorage.getItem(CTRL_MODE_KEY) || 'one-right';
  if (controlMode !== 'one-left' && controlMode !== 'one-right') {
    controlMode = 'one-right';
  }
  let roundIndex = 0;
  let lives = MAX_LIVES;
  let score = 0;
  let topScores = loadTopScores();
  let highscore = topScores.length > 0 ? topScores[0].score : parseInt(localStorage.getItem(HIGHSCORE_KEY) || '0', 10);
  let pendingScoreSaved = true;
  let streak = 0;

  function loadTopScores() {
    try {
      const raw = localStorage.getItem(TOP10_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.slice(0, 10);
      }
    } catch (_) {
      // ignore
    }
    const legacy = parseInt(localStorage.getItem(HIGHSCORE_KEY) || '0', 10);
    return legacy > 0 ? [{ name: 'Παίκτης', score: legacy }] : [];
  }

  function saveTopScores() {
    localStorage.setItem(TOP10_KEY, JSON.stringify(topScores));
    highscore = topScores.length > 0 ? topScores[0].score : 0;
    localStorage.setItem(HIGHSCORE_KEY, String(highscore));
    updateHighscoreDisplays();
  }

  function qualifiesForTop10(s) {
    if (s <= 0) return false;
    return topScores.length < 10 || s > topScores[topScores.length - 1].score;
  }

  function commitTopScore(showConfirm = false) {
    if (pendingScoreSaved || score <= 0) return;
    pendingScoreSaved = true;
    const rawName = (playerNameInput.value || '').trim();
    const name = rawName || 'Παίκτης';
    if (rawName) {
      localStorage.setItem(LAST_NAME_KEY, rawName);
    }
    topScores.push({ name, score });
    topScores.sort((a, b) => b.score - a.score);
    topScores = topScores.slice(0, 10);
    saveTopScores();
    highscoreNameBox.classList.add('hidden');
    if (showConfirm && saveScoreConfirm) {
      saveScoreConfirm.classList.remove('hidden');
    }
  }

  function renderLeaderboard() {
    leaderboardList.innerHTML = '';
    if (topScores.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'leaderboard-empty';
      empty.textContent = 'Δεν υπάρχουν ακόμα σκορ. Παίξε για να μπεις στο Top 10!';
      leaderboardList.appendChild(empty);
      return;
    }

    const medals = ['🥇', '🥈', '🥉'];
    topScores.forEach((entry, idx) => {
      const row = document.createElement('div');
      row.className = `leaderboard-row${idx === 0 ? ' top-1' : ''}`;

      const rank = document.createElement('span');
      rank.className = 'leaderboard-rank';
      rank.textContent = medals[idx] || `${idx + 1}.`;

      const nameEl = document.createElement('span');
      nameEl.className = 'leaderboard-name';
      nameEl.textContent = entry.name;

      const scoreEl = document.createElement('span');
      scoreEl.className = 'leaderboard-score';
      scoreEl.textContent = String(entry.score);

      row.append(rank, nameEl, scoreEl);
      leaderboardList.appendChild(row);
    });
  }

  let currentQuestion = null;
  let selectedLane = 0;
  let numDoors = 2;
  let lanePositions = [];
  let roundTimer = 0;
  let lastTickSecond = 5;
  let animTimer = 0;
  let targetX = 0;
  let isBoosting = false;
  let boostTimeLeft = 0;

  // Three.js Globals
  let scene, camera, renderer;
  let playerGroup, leftArm, rightArm, leftLeg, rightLeg;
  let corridorGroup;
  let corridorSegments = [];
  let openingDoors = [];
  let doorObjects = [];
  let particles = [];
  let clouds = [];
  let studTexture;
  let clock = new THREE.Clock();

  // Touch swipe tracking
  let touchStartX = null;
  let touchStartY = null;

  function init() {
    updateHighscoreDisplays();
    initThree();
    bindEvents();
    animate();
  }

  function updateHighscoreDisplays() {
    if (startHighscore) startHighscore.textContent = highscore;
    if (startHighscoreBanner) {
      startHighscoreBanner.classList.toggle('hidden', highscore <= 0);
    }
    hudHighscore.textContent = highscore;
  }

  // Create procedural Roblox stud texture
  function createStudTexture(baseColorHex, studColorHex) {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = baseColorHex;
    ctx.fillRect(0, 0, 128, 128);

    // Subtle tile border
    ctx.strokeStyle = 'rgba(0,0,0,0.12)';
    ctx.lineWidth = 4;
    ctx.strokeRect(0, 0, 128, 128);

    // Roblox studs (2x2 grid per tile)
    const positions = [32, 96];
    positions.forEach((x) => {
      positions.forEach((y) => {
        ctx.beginPath();
        ctx.arc(x, y, 16, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y - 2, 14, 0, Math.PI * 2);
        ctx.fillStyle = studColorHex;
        ctx.fill();
      });
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  // Create text texture for doors, floor, or overhead signs
  function createTextTexture(text, bgColor, textColor = '#ffffff', borderColor = '#ffffff', fontSize = 110) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 16;
    ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

    ctx.font = `bold ${fontSize}px Fredoka, Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillText(text, canvas.width / 2 + 4, canvas.height / 2 + 5);

    ctx.fillStyle = textColor;
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }

  // Create character face texture
  function createFaceTexture(style = 'boy') {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    if (style === 'cat') {
      ctx.fillStyle = '#ff9f1a';
      ctx.fillRect(0, 0, 128, 128);
      // Cute cheeks
      ctx.fillStyle = '#ffcccc';
      ctx.beginPath();
      ctx.arc(28, 72, 10, 0, Math.PI * 2);
      ctx.arc(100, 72, 10, 0, Math.PI * 2);
      ctx.fill();
      // Eyes
      ctx.fillStyle = '#1e272e';
      ctx.beginPath();
      ctx.arc(42, 52, 8, 0, Math.PI * 2);
      ctx.arc(86, 52, 8, 0, Math.PI * 2);
      ctx.fill();
      // Pink triangle nose
      ctx.fillStyle = '#ff6b81';
      ctx.beginPath();
      ctx.moveTo(57, 64);
      ctx.lineTo(71, 64);
      ctx.lineTo(64, 73);
      ctx.closePath();
      ctx.fill();
      // :3 mouth
      ctx.strokeStyle = '#1e272e';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(56, 77, 8, 0, Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(72, 77, 8, 0, Math.PI);
      ctx.stroke();
      // Whiskers
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(10, 62); ctx.lineTo(32, 66);
      ctx.moveTo(10, 76); ctx.lineTo(32, 74);
      ctx.moveTo(118, 62); ctx.lineTo(96, 66);
      ctx.moveTo(118, 76); ctx.lineTo(96, 74);
      ctx.stroke();
    } else if (style === 'hotdog') {
      // Sausage red-brown background with mustard squiggle & face
      ctx.fillStyle = '#d63031';
      ctx.fillRect(0, 0, 128, 128);
      // Mustard zig-zag on lower half
      ctx.strokeStyle = '#ffd32a';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(18, 86);
      ctx.lineTo(42, 74);
      ctx.lineTo(64, 92);
      ctx.lineTo(86, 74);
      ctx.lineTo(110, 88);
      ctx.stroke();
      // Cartoon eyes (white + black)
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(44, 42, 11, 0, Math.PI * 2);
      ctx.arc(84, 42, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e272e';
      ctx.beginPath();
      ctx.arc(44, 42, 5.5, 0, Math.PI * 2);
      ctx.arc(84, 42, 5.5, 0, Math.PI * 2);
      ctx.fill();
      // Big smile
      ctx.strokeStyle = '#1e272e';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(64, 54, 18, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    } else {
      // Boy or Girl Roblox face
      ctx.fillStyle = style === 'girl' ? '#ffe082' : '#ffd32a';
      ctx.fillRect(0, 0, 128, 128);

      // Eyes
      ctx.fillStyle = '#1e272e';
      ctx.beginPath();
      ctx.arc(42, 52, 8, 0, Math.PI * 2);
      ctx.arc(86, 52, 8, 0, Math.PI * 2);
      ctx.fill();

      if (style === 'girl') {
        // Cute eyelashes & blush
        ctx.strokeStyle = '#1e272e';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(32, 44); ctx.lineTo(38, 48);
        ctx.moveTo(96, 44); ctx.lineTo(90, 48);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 107, 129, 0.45)';
        ctx.beginPath();
        ctx.arc(30, 68, 9, 0, Math.PI * 2);
        ctx.arc(98, 68, 9, 0, Math.PI * 2);
        ctx.fill();
      }

      // Smile
      ctx.strokeStyle = '#1e272e';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(64, 68, 22, 0.2 * Math.PI, 0.8 * Math.PI);
      ctx.stroke();
    }

    return new THREE.CanvasTexture(canvas);
  }

  function initThree() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x4bcffa);
    scene.fog = new THREE.Fog(0x4bcffa, 28, 70);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 150);
    camera.position.set(0, 5.2, 8);

    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.85);
    dirLight.position.set(12, 24, 14);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    studTexture = createStudTexture('#2ecc71', '#3ae374');
    studTexture.repeat.set(7, 18);

    createClouds();
    createPlayer();

    corridorGroup = new THREE.Group();
    scene.add(corridorGroup);

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => onResize());
      ro.observe(container);
    }
    window.addEventListener('resize', onResize);
  }

  function createClouds() {
    const cloudMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    for (let i = 0; i < 14; i++) {
      const group = new THREE.Group();
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(5, 1.8, 3), cloudMat);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.5, 2.5), cloudMat);
      b2.position.set(1.2, 1, 0);
      group.add(b1, b2);

      group.position.set(
        (Math.random() - 0.5) * 60,
        11 + Math.random() * 7,
        -Math.random() * 55
      );
      scene.add(group);
      clouds.push(group);
    }
  }

  function createPlayer() {
    playerGroup = new THREE.Group();
    scene.add(playerGroup);
    buildPlayer(selectedChar);
  }

  function buildPlayer(charType) {
    while (playerGroup.children.length > 0) {
      playerGroup.remove(playerGroup.children[0]);
    }

    if (charType === 'hotdog') {
      // Hotdog bun halves (tan) + central sausage (red-brown with mustard & face)
      const bunMat = new THREE.MeshLambertMaterial({ color: 0xf3a683 });
      const leftBun = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.05, 0.95), bunMat);
      leftBun.position.set(-0.48, 1.95, 0);
      leftBun.castShadow = true;

      const rightBun = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.05, 0.95), bunMat);
      rightBun.position.set(0.48, 1.95, 0);
      rightBun.castShadow = true;

      const sausageMat = [
        new THREE.MeshLambertMaterial({ color: 0xd63031 }),
        new THREE.MeshLambertMaterial({ color: 0xd63031 }),
        new THREE.MeshLambertMaterial({ color: 0xd63031 }),
        new THREE.MeshLambertMaterial({ color: 0xd63031 }),
        new THREE.MeshLambertMaterial({ color: 0xd63031 }),
        new THREE.MeshLambertMaterial({ map: createFaceTexture('hotdog') }), // Front (-Z)
      ];
      const sausage = new THREE.Mesh(new THREE.BoxGeometry(0.66, 2.4, 0.85), sausageMat);
      sausage.position.set(0, 2.05, 0);
      sausage.castShadow = true;

      const limbMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
      const armGeo = new THREE.BoxGeometry(0.35, 0.95, 0.35);
      leftArm = new THREE.Mesh(armGeo, limbMat);
      leftArm.position.set(-0.88, 1.75, 0);
      leftArm.castShadow = true;

      rightArm = new THREE.Mesh(armGeo, limbMat);
      rightArm.position.set(0.88, 1.75, 0);
      rightArm.castShadow = true;

      const legGeo = new THREE.BoxGeometry(0.42, 0.95, 0.42);
      leftLeg = new THREE.Mesh(legGeo, limbMat);
      leftLeg.position.set(-0.3, 0.48, 0);
      leftLeg.castShadow = true;

      rightLeg = new THREE.Mesh(legGeo, limbMat);
      rightLeg.position.set(0.3, 0.48, 0);
      rightLeg.castShadow = true;

      playerGroup.add(leftBun, rightBun, sausage, leftArm, rightArm, leftLeg, rightLeg);
      return;
    }

    if (charType === 'cat') {
      // Standing Cat (orange tabby with ears, whiskers, cream belly & tail)
      const furColor = 0xff9f1a;
      const headMat = [
        new THREE.MeshLambertMaterial({ color: furColor }),
        new THREE.MeshLambertMaterial({ color: furColor }),
        new THREE.MeshLambertMaterial({ color: furColor }),
        new THREE.MeshLambertMaterial({ color: furColor }),
        new THREE.MeshLambertMaterial({ color: furColor }),
        new THREE.MeshLambertMaterial({ map: createFaceTexture('cat') }),
      ];
      const head = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.95, 0.95), headMat);
      head.position.y = 2.65;
      head.castShadow = true;

      // Pointed cat ears
      const earGeo = new THREE.ConeGeometry(0.24, 0.45, 4);
      const earMat = new THREE.MeshLambertMaterial({ color: furColor });
      const leftEar = new THREE.Mesh(earGeo, earMat);
      leftEar.position.set(-0.32, 3.3, 0);
      leftEar.rotation.y = Math.PI / 4;
      const rightEar = new THREE.Mesh(earGeo, earMat);
      rightEar.position.set(0.32, 3.3, 0);
      rightEar.rotation.y = Math.PI / 4;

      const torso = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 1.25, 0.65),
        new THREE.MeshLambertMaterial({ color: furColor })
      );
      torso.position.y = 1.55;
      torso.castShadow = true;

      const belly = new THREE.Mesh(
        new THREE.BoxGeometry(0.7, 0.9, 0.08),
        new THREE.MeshLambertMaterial({ color: 0xffeaa7 })
      );
      belly.position.set(0, 1.5, -0.34);

      // Upright cat tail at the back (+Z)
      const tail = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 1.1, 0.22),
        new THREE.MeshLambertMaterial({ color: furColor })
      );
      tail.position.set(0, 1.7, 0.55);
      tail.rotation.x = 0.45;

      const armGeo = new THREE.BoxGeometry(0.42, 1.1, 0.42);
      const furMat = new THREE.MeshLambertMaterial({ color: furColor });
      leftArm = new THREE.Mesh(armGeo, furMat);
      leftArm.position.set(-0.82, 1.55, 0);
      leftArm.castShadow = true;

      rightArm = new THREE.Mesh(armGeo, furMat);
      rightArm.position.set(0.82, 1.55, 0);
      rightArm.castShadow = true;

      const legGeo = new THREE.BoxGeometry(0.48, 1.0, 0.48);
      leftLeg = new THREE.Mesh(legGeo, furMat);
      leftLeg.position.set(-0.3, 0.5, 0);
      leftLeg.castShadow = true;

      rightLeg = new THREE.Mesh(legGeo, furMat);
      rightLeg.position.set(0.3, 0.5, 0);
      rightLeg.castShadow = true;

      playerGroup.add(head, leftEar, rightEar, torso, belly, tail, leftArm, rightArm, leftLeg, rightLeg);
      return;
    }

    // Boy or Girl
    const isGirl = charType === 'girl';
    const skinColor = isGirl ? 0xffe082 : 0xffd32a;
    const headMat = [
      new THREE.MeshLambertMaterial({ color: skinColor }),
      new THREE.MeshLambertMaterial({ color: skinColor }),
      new THREE.MeshLambertMaterial({ color: skinColor }),
      new THREE.MeshLambertMaterial({ color: skinColor }),
      new THREE.MeshLambertMaterial({ color: skinColor }),
      new THREE.MeshLambertMaterial({ map: createFaceTexture(charType) }),
    ];

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.95, 0.95), headMat);
    head.position.y = 2.65;
    head.castShadow = true;

    if (isGirl) {
      // Pink hair cap + two side pigtails
      const hairMat = new THREE.MeshLambertMaterial({ color: 0xff6b81 });
      const hairTop = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.3, 1.04), hairMat);
      hairTop.position.set(0, 3.12, 0);
      const hairBack = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.9, 0.25), hairMat);
      hairBack.position.set(0, 2.65, 0.45);
      const pigtailL = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.85, 0.3), hairMat);
      pigtailL.position.set(-0.62, 2.55, 0.1);
      const pigtailR = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.85, 0.3), hairMat);
      pigtailR.position.set(0.62, 2.55, 0.1);
      playerGroup.add(hairTop, hairBack, pigtailL, pigtailR);
    } else {
      // Boy spiky brown hair
      const hairMat = new THREE.MeshLambertMaterial({ color: 0x5d4037 });
      const hairTop = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.28, 1.02), hairMat);
      hairTop.position.set(0, 3.12, 0);
      const hairBack = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.6, 0.22), hairMat);
      hairBack.position.set(0, 2.8, 0.45);
      playerGroup.add(hairTop, hairBack);
    }

    const torso = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 1.25, 0.65),
      new THREE.MeshLambertMaterial({ color: isGirl ? 0xe84393 : 0x0984e3 })
    );
    torso.position.y = 1.55;
    torso.castShadow = true;

    const armGeo = new THREE.BoxGeometry(0.45, 1.15, 0.45);
    const armMat = new THREE.MeshLambertMaterial({ color: skinColor });

    leftArm = new THREE.Mesh(armGeo, armMat);
    leftArm.position.set(-0.88, 1.55, 0);
    leftArm.castShadow = true;

    rightArm = new THREE.Mesh(armGeo, armMat);
    rightArm.position.set(0.88, 1.55, 0);
    rightArm.castShadow = true;

    const legGeo = new THREE.BoxGeometry(0.52, 1.0, 0.52);
    const legMat = new THREE.MeshLambertMaterial({ color: isGirl ? 0x9b59b6 : 0x2ed573 });

    leftLeg = new THREE.Mesh(legGeo, legMat);
    leftLeg.position.set(-0.32, 0.5, 0);
    leftLeg.castShadow = true;

    rightLeg = new THREE.Mesh(legGeo, legMat);
    rightLeg.position.set(0.32, 0.5, 0);
    rightLeg.castShadow = true;

    playerGroup.add(head, torso, leftArm, rightArm, leftLeg, rightLeg);
  }

  function generateQuestion(doorCount) {
    const maxFactor = difficulty === 'easy' ? 5 : 10;
    const a = Math.floor(Math.random() * maxFactor) + 1; // 1..5 or 1..10
    const b = Math.floor(Math.random() * maxFactor) + 1; // 1..5 or 1..10
    const correct = a * b;

    const answers = new Set([correct]);
    let safety = 0;
    while (answers.size < doorCount && safety < 60) {
      safety++;
      let candidate;
      const r = Math.random();
      if (r < 0.4) {
        // Off-by-one factor
        const delta = Math.random() < 0.5 ? 1 : -1;
        candidate = (a + delta) * b;
      } else if (r < 0.75) {
        // Nearby number
        const maxOffset = difficulty === 'easy' ? 4 : 7;
        const offset = (Math.floor(Math.random() * maxOffset) + 1) * (Math.random() < 0.5 ? 1 : -1);
        candidate = correct + offset;
      } else {
        // Another table product
        candidate = (Math.floor(Math.random() * maxFactor) + 1) * (Math.floor(Math.random() * maxFactor) + 1);
      }

      if (candidate > 0 && candidate !== correct) {
        answers.add(candidate);
      }
    }

    const shuffled = Array.from(answers).sort(() => Math.random() - 0.5);
    const correctIndex = shuffled.indexOf(correct);

    return {
      text: `${a} × ${b} = ?`,
      correct,
      options: shuffled,
      correctIndex,
    };
  }

  function clearCorridorSegments() {
    corridorSegments.forEach((seg) => corridorGroup.remove(seg));
    corridorSegments = [];
    openingDoors = [];
  }

  function buildCorridorForRound(resetPlayer = true) {
    if (resetPlayer) {
      clearCorridorSegments();
    } else {
      // Keep previous segment visible behind player; prune older ones
      while (corridorSegments.length > 2) {
        const oldest = corridorSegments.shift();
        corridorGroup.remove(oldest);
      }
    }
    doorObjects = [];

    const segGroup = new THREE.Group();
    const startZ = -roundIndex * CORRIDOR_LENGTH;
    segGroup.position.z = startZ;

    numDoors = getDoorCount(roundIndex);
    currentQuestion = generateQuestion(numDoors);

    // Compute lane X positions evenly across corridor
    lanePositions = [];
    const usableWidth = CORRIDOR_WIDTH - 2.4;
    const step = usableWidth / numDoors;
    for (let i = 0; i < numDoors; i++) {
      const x = -usableWidth / 2 + step * (i + 0.5);
      lanePositions.push(x);
    }

    if (resetPlayer) {
      selectedLane = Math.floor(numDoors / 2);
      targetX = lanePositions[selectedLane];
      playerGroup.position.set(targetX, 0, startZ);
      playerGroup.rotation.set(0, 0, 0);
    } else {
      // Seamlessly match closest lane to current player X
      let bestLane = 0;
      let bestDist = Infinity;
      lanePositions.forEach((lx, idx) => {
        const d = Math.abs(lx - playerGroup.position.x);
        if (d < bestDist) {
          bestDist = d;
          bestLane = idx;
        }
      });
      selectedLane = bestLane;
      targetX = lanePositions[selectedLane];
    }

    // Corridor Floor (stops right at the door line -CORRIDOR_LENGTH)
    const floorGeo = new THREE.BoxGeometry(CORRIDOR_WIDTH, 1, CORRIDOR_LENGTH + 2);
    const floorMat = new THREE.MeshLambertMaterial({ map: studTexture });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.set(0, -0.5, -CORRIDOR_LENGTH / 2 + 1);
    floor.receiveShadow = true;
    segGroup.add(floor);

    // Side Walls with bright Roblox stud stripes
    const wallTex = createStudTexture('#3742fa', '#5352ed');
    wallTex.repeat.set(16, 2);
    const wallGeo = new THREE.BoxGeometry(0.8, 3.2, CORRIDOR_LENGTH + 2);
    const wallMat = new THREE.MeshLambertMaterial({ map: wallTex });

    const leftWall = new THREE.Mesh(wallGeo, wallMat);
    leftWall.position.set(-CORRIDOR_WIDTH / 2 - 0.4, 1.6, -CORRIDOR_LENGTH / 2 + 1);
    segGroup.add(leftWall);

    const rightWall = new THREE.Mesh(wallGeo, wallMat);
    rightWall.position.set(CORRIDOR_WIDTH / 2 + 0.4, 1.6, -CORRIDOR_LENGTH / 2 + 1);
    segGroup.add(rightWall);

    // Question Sign painted on the corridor floor halfway down
    const floorSignTex = createTextTexture(currentQuestion.text, '#ff9f1a', '#ffffff', '#ffffff', 96);
    const floorSign = new THREE.Mesh(
      new THREE.PlaneGeometry(8.5, 4.2),
      new THREE.MeshBasicMaterial({ map: floorSignTex })
    );
    floorSign.rotation.x = -Math.PI / 2;
    floorSign.position.set(0, 0.03, -CORRIDOR_LENGTH * 0.42);
    segGroup.add(floorSign);

    // Overhead Archway with Question right before the doors
    const archMat = new THREE.MeshLambertMaterial({ color: 0xffbe0b });
    const postGeo = new THREE.BoxGeometry(0.7, 6.2, 0.7);
    const leftPost = new THREE.Mesh(postGeo, archMat);
    leftPost.position.set(-CORRIDOR_WIDTH / 2 + 0.3, 3.1, -CORRIDOR_LENGTH + 2.5);
    const rightPost = new THREE.Mesh(postGeo, archMat);
    rightPost.position.set(CORRIDOR_WIDTH / 2 - 0.3, 3.1, -CORRIDOR_LENGTH + 2.5);
    segGroup.add(leftPost, rightPost);

    const archSignTex = createTextTexture(currentQuestion.text, '#ff4757', '#ffffff', '#ffd32a', 105);
    const archSign = new THREE.Mesh(
      new THREE.BoxGeometry(CORRIDOR_WIDTH, 2.3, 0.6),
      new THREE.MeshBasicMaterial({ map: archSignTex })
    );
    archSign.position.set(0, 5.7, -CORRIDOR_LENGTH + 2.5);
    segGroup.add(archSign);

    // Doors Wall Frame & Doors
    const doorWidth = Math.min(3.0, (CORRIDOR_WIDTH - 1.5) / numDoors - 0.45);
    const doorHeight = 4.2;
    for (let i = 0; i < numDoors; i++) {
      const doorX = lanePositions[i];
      const color = DOOR_COLORS[i % DOOR_COLORS.length];

      const doorGroup = new THREE.Group();
      doorGroup.position.set(doorX, 0, -CORRIDOR_LENGTH);

      // Door panel
      const panelGeo = new THREE.BoxGeometry(doorWidth, doorHeight, 0.45);
      const panelMat = new THREE.MeshLambertMaterial({ color });
      const panel = new THREE.Mesh(panelGeo, panelMat);
      panel.position.y = doorHeight / 2;
      panel.castShadow = true;
      doorGroup.add(panel);

      // Answer number sign on the front of the door (large & crisp)
      const ansTex = createTextTexture(
        String(currentQuestion.options[i]),
        '#ffffff',
        '#1e272e',
        '#ffd32a',
        210
      );
      const ansPlate = new THREE.Mesh(
        new THREE.PlaneGeometry(doorWidth * 0.92, 2.35),
        new THREE.MeshBasicMaterial({ map: ansTex })
      );
      ansPlate.position.set(0, doorHeight * 0.54, 0.25);
      doorGroup.add(ansPlate);

      // Glowing lane guide strip on floor leading to each door
      const strip = new THREE.Mesh(
        new THREE.PlaneGeometry(0.35, CORRIDOR_LENGTH - 3),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.45 })
      );
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(doorX, 0.02, -CORRIDOR_LENGTH / 2);
      segGroup.add(strip);

      segGroup.add(doorGroup);
      doorObjects.push({
        group: doorGroup,
        isCorrect: i === currentQuestion.correctIndex,
        x: doorX,
      });
    }

    corridorGroup.add(segGroup);
    corridorSegments.push(segGroup);

    // Update HUD
    const stageNum = roundIndex < 3 ? 1 : roundIndex < 6 ? 2 : 3;
    stageLabel.textContent = `Επίπεδο ${stageNum} (${numDoors} πόρτες)`;
    roundLabel.textContent = `Γύρος ${roundIndex + 1}`;
    questionText.textContent = currentQuestion.text;
    roundTimer = ROUND_DURATION;
    lastTickSecond = 5;
    isBoosting = false;
    boostTimeLeft = 0;
    if (questionBox) questionBox.classList.remove('boosting');
    updateTimerUI();
  }

  function updateHUD() {
    heartsDisplay.textContent = '❤️'.repeat(Math.max(0, lives)) + '🖤'.repeat(Math.max(0, MAX_LIVES - lives));
    scoreDisplay.textContent = score;
    hudHighscore.textContent = Math.max(highscore, score);
  }

  function updateTimerUI() {
    const pct = Math.max(0, (roundTimer / ROUND_DURATION) * 100);
    timerBarFill.style.width = `${pct}%`;
    timerText.textContent = `${Math.max(0, roundTimer).toFixed(1)}δ`;

    if (pct > 50) {
      timerBarFill.style.backgroundColor = '#00ff87';
    } else if (pct > 25) {
      timerBarFill.style.backgroundColor = '#ffd32a';
    } else {
      timerBarFill.style.backgroundColor = '#ff4757';
    }
  }

  let feedbackTimeoutId = null;

  function showFeedback(text, isCorrect) {
    if (feedbackTimeoutId) {
      clearTimeout(feedbackTimeoutId);
    }
    feedbackPopup.textContent = text;
    feedbackPopup.className = `feedback-popup ${isCorrect ? 'feedback-correct' : 'feedback-wrong'}`;
    void feedbackPopup.offsetWidth; // restart popIn animation
    feedbackTimeoutId = setTimeout(() => {
      feedbackPopup.classList.add('hidden');
      feedbackTimeoutId = null;
    }, 1000);
  }

  function spawnConfetti(pos) {
    const colors = [0xff4757, 0xffd32a, 0x2ed573, 0x1e90ff, 0xff6b81];
    for (let i = 0; i < 32; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: colors[i % colors.length] });
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.22), mat);
      p.position.copy(pos);
      p.position.y += 2;
      p.userData = {
        vx: (Math.random() - 0.5) * 10,
        vy: Math.random() * 8 + 3,
        vz: (Math.random() - 0.5) * 8,
      };
      scene.add(p);
      particles.push(p);
    }
  }

  function startGame() {
    commitTopScore();
    soundManager.init();
    roundIndex = 0;
    lives = MAX_LIVES;
    score = 0;
    streak = 0;
    pendingScoreSaved = true;

    startScreen.classList.add('hidden');
    if (rulesScreen) rulesScreen.classList.add('hidden');
    settingsScreen.classList.add('hidden');
    leaderboardScreen.classList.add('hidden');
    gameoverScreen.classList.add('hidden');
    victoryScreen.classList.add('hidden');
    hud.classList.remove('hidden');

    updateHUD();
    buildCorridorForRound();
    state = 'running';

    if (document.activeElement && document.activeElement.blur) {
      document.activeElement.blur();
    }
    window.focus();
    if (renderer && renderer.domElement) {
      renderer.domElement.tabIndex = 0;
      renderer.domElement.style.outline = 'none';
      renderer.domElement.focus();
    }
  }

  function moveLane(dir) {
    if (state !== 'running') return;
    const next = Math.max(0, Math.min(numDoors - 1, selectedLane + dir));
    if (next !== selectedLane) {
      selectedLane = next;
      targetX = lanePositions[selectedLane];
      soundManager.playMove();
    }
  }

  function selectLaneByScreenX(clientX) {
    if (state !== 'running') return;
    const ratio = clientX / window.innerWidth;
    const lane = Math.min(numDoors - 1, Math.max(0, Math.floor(ratio * numDoors)));
    if (lane !== selectedLane) {
      selectedLane = lane;
      targetX = lanePositions[selectedLane];
      soundManager.playMove();
    }
  }

  function activateBoost() {
    // Safety guard: ignore presses during the first 0.5s of a new round
    if (state !== 'running' || isBoosting || ROUND_DURATION - roundTimer < 0.5) return;
    isBoosting = true;
    boostTimeLeft = Math.max(0, roundTimer);
    if (questionBox) questionBox.classList.add('boosting');
    soundManager.playBoost();
  }

  function handleDoorReached() {
    const chosenDoor = doorObjects[selectedLane];
    if (chosenDoor.isCorrect) {
      // Correct! Seamlessly slide door up and continue running without restarting
      streak++;
      const speedBonus = isBoosting ? Math.round(boostTimeLeft * 30) : 0;
      const points = 100 + (streak - 1) * 25 + speedBonus;
      score += points;
      updateHighscoreIfNeeded();
      updateHUD();

      openingDoors.push(chosenDoor.group);
      soundManager.playCorrect();
      spawnConfetti(playerGroup.position);

      const msg =
        speedBonus > 0
          ? `Μπράβο! +${points} (⚡+${speedBonus})`
          : `Μπράβο! +${points}`;
      showFeedback(msg, true);

      roundIndex++;
      buildCorridorForRound(false);
    } else {
      // Wrong door -> Fall into the void!
      state = 'falling';
      animTimer = 1.35;
      streak = 0;
      lives--;
      updateHUD();

      // Smash/open wrong door
      chosenDoor.group.visible = false;
      soundManager.playFallOof();
      showFeedback('Ωχ! Έπεσες στο κενό!', false);
    }
  }

  function updateHighscoreIfNeeded() {
    if (score > highscore) {
      highscore = score;
      localStorage.setItem(HIGHSCORE_KEY, String(highscore));
      updateHighscoreDisplays();
      return true;
    }
    return false;
  }

  function finishGame(won) {
    hud.classList.add('hidden');
    const isNewRecord = score >= highscore && score > 0;

    if (won) {
      state = 'victory';
      soundManager.playVictory();
      victoryScore.textContent = score;
      victoryHighscore.textContent = highscore;
      newRecordVic.classList.toggle('hidden', !isNewRecord);
      victoryScreen.classList.remove('hidden');
    } else {
      state = 'gameover';
      soundManager.playGameOver();
      gameoverScore.textContent = score;
      gameoverHighscore.textContent = Math.max(highscore, score);
      newRecordGo.classList.toggle('hidden', !isNewRecord);

      if (qualifiesForTop10(score)) {
        pendingScoreSaved = false;
        playerNameInput.value = localStorage.getItem(LAST_NAME_KEY) || '';
        highscoreNameBox.classList.remove('hidden');
      } else {
        pendingScoreSaved = true;
        highscoreNameBox.classList.add('hidden');
      }
      if (saveScoreConfirm) saveScoreConfirm.classList.add('hidden');

      gameoverScreen.classList.remove('hidden');
    }
  }

  function togglePause() {
    if (state === 'running') {
      state = 'paused';
      if (pauseStats) {
        pauseStats.textContent = `Γύρος ${roundIndex + 1} • Σκορ: ${score}`;
      }
      pauseScreen.classList.remove('hidden');
      soundManager.playMove();
    } else if (state === 'paused') {
      state = 'running';
      pauseScreen.classList.add('hidden');
      soundManager.playMove();
      if (renderer && renderer.domElement) {
        renderer.domElement.focus();
      }
    }
  }

  function goToMenu() {
    state = 'menu';
    clearCorridorSegments();
    pauseScreen.classList.add('hidden');
    gameoverScreen.classList.add('hidden');
    victoryScreen.classList.add('hidden');
    hud.classList.add('hidden');
    startScreen.classList.remove('hidden');
    playerGroup.position.set(0, 0, 0);
    playerGroup.rotation.set(0, 0, 0);
  }

  function bindEvents() {
    charButtons.forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.char === selectedChar);
      btn.addEventListener('click', () => {
        selectedChar = btn.dataset.char;
        localStorage.setItem(CHAR_KEY, selectedChar);
        charButtons.forEach((b) => b.classList.toggle('selected', b === btn));
        buildPlayer(selectedChar);
        soundManager.playMove();
      });
    });

    function syncControlModeUI() {
      if (mobileControls) {
        mobileControls.classList.remove('controls-one-left', 'controls-one-right');
        mobileControls.classList.add(`controls-${controlMode}`);
      }
      ctrlModeButtons.forEach((btn) => {
        btn.classList.toggle('selected', btn.dataset.ctrl === controlMode);
      });
    }

    syncControlModeUI();

    ctrlModeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        controlMode = btn.dataset.ctrl;
        localStorage.setItem(CTRL_MODE_KEY, controlMode);
        syncControlModeUI();
        soundManager.playMove();
      });
    });

    diffButtons.forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.diff === difficulty);
      btn.addEventListener('click', () => {
        difficulty = btn.dataset.diff;
        localStorage.setItem(DIFF_KEY, difficulty);
        diffButtons.forEach((b) => b.classList.toggle('selected', b === btn));
        soundManager.playMove();
      });
    });

    function closeRules() {
      rulesScreen.classList.add('hidden');
      startScreen.classList.remove('hidden');
      soundManager.playMove();
      rulesBtn.focus();
    }

    function closeSettings() {
      settingsScreen.classList.add('hidden');
      startScreen.classList.remove('hidden');
      soundManager.playMove();
      settingsBtn.focus();
    }

    function closeLeaderboard() {
      leaderboardScreen.classList.add('hidden');
      startScreen.classList.remove('hidden');
      soundManager.playMove();
      leaderboardBtn.focus();
    }

    if (rulesBtn && rulesScreen && rulesCloseBtn) {
      rulesBtn.addEventListener('click', () => {
        startScreen.classList.add('hidden');
        rulesScreen.classList.remove('hidden');
        soundManager.playMove();
        rulesCloseBtn.focus();
      });

      rulesCloseBtn.addEventListener('click', closeRules);
      rulesScreen.addEventListener('click', (e) => {
        if (e.target === rulesScreen) closeRules();
      });
    }

    settingsBtn.addEventListener('click', () => {
      startScreen.classList.add('hidden');
      settingsScreen.classList.remove('hidden');
      soundManager.playMove();
      settingsCloseBtn.focus();
    });

    settingsCloseBtn.addEventListener('click', closeSettings);
    settingsScreen.addEventListener('click', (e) => {
      if (e.target === settingsScreen) closeSettings();
    });

    leaderboardBtn.addEventListener('click', () => {
      renderLeaderboard();
      startScreen.classList.add('hidden');
      leaderboardScreen.classList.remove('hidden');
      soundManager.playMove();
      leaderboardCloseBtn.focus();
    });

    leaderboardCloseBtn.addEventListener('click', closeLeaderboard);
    leaderboardScreen.addEventListener('click', (e) => {
      if (e.target === leaderboardScreen) closeLeaderboard();
    });

    saveScoreBtn.addEventListener('click', () => {
      commitTopScore(true);
      soundManager.playCorrect();
    });

    playerNameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        commitTopScore(true);
        soundManager.playCorrect();
      }
    });

    startBtn.addEventListener('click', startGame);
    retryBtn.addEventListener('click', startGame);
    playAgainBtn.addEventListener('click', startGame);
    pauseBtn.addEventListener('click', togglePause);
    resumeBtn.addEventListener('click', togglePause);
    homeBtn.addEventListener('click', goToMenu);
    gameoverHomeBtn.addEventListener('click', () => {
      commitTopScore();
      goToMenu();
    });

    function syncSoundUI() {
      if (iconSoundOn && iconSoundOff) {
        iconSoundOn.classList.toggle('hidden', soundManager.muted);
        iconSoundOff.classList.toggle('hidden', !soundManager.muted);
      }
      muteBtn.setAttribute('aria-label', soundManager.muted ? 'Ενεργοποίηση ήχου' : 'Σίγαση ήχου');
      soundButtons.forEach((btn) => {
        const wantsMuted = btn.dataset.sound === 'off';
        btn.classList.toggle('selected', wantsMuted === soundManager.muted);
      });
    }

    syncSoundUI();

    soundButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.setMuted(btn.dataset.sound === 'off');
        syncSoundUI();
        if (!soundManager.muted) {
          soundManager.playMove();
        }
      });
    });

    muteBtn.addEventListener('click', () => {
      soundManager.toggleMute();
      syncSoundUI();
    });

    // Keyboard controls (works on EN & EL layouts, capture phase + preventDefault)
    document.addEventListener(
      'keydown',
      (e) => {
        if (e.code === 'Escape' && !e.repeat) {
          if (rulesScreen && !rulesScreen.classList.contains('hidden')) {
            e.preventDefault();
            closeRules();
            return;
          }
          if (!settingsScreen.classList.contains('hidden')) {
            e.preventDefault();
            closeSettings();
            return;
          }
          if (!leaderboardScreen.classList.contains('hidden')) {
            e.preventDefault();
            closeLeaderboard();
            return;
          }
        }
        if ((e.code === 'Escape' || e.code === 'KeyP') && !e.repeat) {
          if (state === 'running' || state === 'paused') {
            e.preventDefault();
            togglePause();
            return;
          }
        }
        if (state !== 'running') return;
        const isLeft =
          e.code === 'ArrowLeft' ||
          e.key === 'ArrowLeft' ||
          e.code === 'KeyA' ||
          e.key === 'a' ||
          e.key === 'A' ||
          e.key === 'α' ||
          e.key === 'Α';
        const isRight =
          e.code === 'ArrowRight' ||
          e.key === 'ArrowRight' ||
          e.code === 'KeyD' ||
          e.key === 'd' ||
          e.key === 'D' ||
          e.key === 'δ' ||
          e.key === 'Δ';

        const isUp =
          e.code === 'ArrowUp' ||
          e.key === 'ArrowUp' ||
          e.code === 'KeyW' ||
          e.key === 'w' ||
          e.key === 'W' ||
          e.key === 'ς';

        if (isLeft) {
          e.preventDefault();
          moveLane(-1);
        } else if (isRight) {
          e.preventDefault();
          moveLane(1);
        } else if (isUp) {
          e.preventDefault();
          if (!e.repeat) {
            activateBoost();
          }
        }
      },
      true
    );

    // Mobile buttons
    btnLeft.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      moveLane(-1);
    });
    btnUp.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      activateBoost();
    });
    btnRight.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      moveLane(1);
    });

    // Auto-pause when tab loses visibility during gameplay
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && state === 'running') {
        togglePause();
      }
    });
  }

  function onResize() {
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    if (height === 0) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    // Move clouds gently and keep them ahead of the camera
    clouds.forEach((c) => {
      c.position.x += dt * 0.6;
      if (c.position.x > 35) c.position.x = -35;
      if (c.position.z > camera.position.z + 15) {
        c.position.z = camera.position.z - 55 - Math.random() * 25;
      }
    });

    // Slide passed doors upward smoothly
    for (let i = openingDoors.length - 1; i >= 0; i--) {
      const door = openingDoors[i];
      door.position.y += dt * 16;
      if (door.position.y > 10) {
        door.visible = false;
        openingDoors.splice(i, 1);
      }
    }

    // Update confetti particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.position.x += p.userData.vx * dt;
      p.position.y += p.userData.vy * dt;
      p.position.z += p.userData.vz * dt;
      p.userData.vy -= 18 * dt;
      p.rotation.x += 5 * dt;
      p.rotation.y += 5 * dt;
      if (p.position.y < -6) {
        scene.remove(p);
        particles.splice(i, 1);
      }
    }

    if (state === 'running') {
      roundTimer -= dt * (isBoosting ? 4.5 : 1);
      updateTimerUI();

      // Countdown tick in last 2 seconds
      if (!isBoosting) {
        const secCeil = Math.ceil(roundTimer);
        if (secCeil <= 2 && secCeil > 0 && secCeil < lastTickSecond) {
          lastTickSecond = secCeil;
          soundManager.playTick();
        }
      }

      // Advance player forward continuously along world Z
      const startZ = -roundIndex * CORRIDOR_LENGTH;
      const progress = Math.min(1, 1 - roundTimer / ROUND_DURATION);
      playerGroup.position.z = startZ - progress * CORRIDOR_LENGTH;
      playerGroup.position.x += (targetX - playerGroup.position.x) * Math.min(1, dt * 14);

      // Running limb animation
      const animSpeed = isBoosting ? 24 : 14;
      const swing = Math.sin(elapsed * animSpeed) * 0.7;
      leftArm.rotation.x = swing;
      rightArm.rotation.x = -swing;
      leftLeg.rotation.x = -swing;
      rightLeg.rotation.x = swing;
      playerGroup.position.y = Math.abs(Math.sin(elapsed * animSpeed)) * 0.14;

      if (roundTimer <= 0) {
        handleDoorReached();
      }
    } else if (state === 'falling') {
      animTimer -= dt;
      playerGroup.position.z -= dt * 3.5;
      playerGroup.position.y -= dt * 16;
      playerGroup.rotation.x += dt * 4;
      playerGroup.rotation.z += dt * 3;

      if (animTimer <= 0) {
        if (lives <= 0) {
          finishGame(false);
        } else {
          // Respawn at the start of the same round with a new question
          buildCorridorForRound(true);
          state = 'running';
        }
      }
    }

    // Smooth camera follow
    if (state === 'menu') {
      camera.position.set(Math.sin(elapsed * 0.4) * 2, 5.5, 7);
      camera.lookAt(0, 2, -12);
    } else {
      const targetCamX = playerGroup.position.x * 0.45;
      const targetCamZ = playerGroup.position.z + 7.5;
      const targetCamY = Math.max(2.5, playerGroup.position.y + 5.1);
      camera.position.x += (targetCamX - camera.position.x) * Math.min(1, dt * 8);
      camera.position.y += (targetCamY - camera.position.y) * Math.min(1, dt * 8);
      camera.position.z += (targetCamZ - camera.position.z) * Math.min(1, dt * 10);
      camera.lookAt(playerGroup.position.x * 0.6, playerGroup.position.y + 1.1, playerGroup.position.z - 10);
    }

    renderer.render(scene, camera);
  }

  init();
})();
