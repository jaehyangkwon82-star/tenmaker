/* ==========================================================================
   10 만들기 연산 왕국 (Make 10 Math Kingdom) - Game Core Logic Engine & Firebase Integration
   ========================================================================== */

class AudioSynthesizer {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playPop() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.08);
  }

  playFlip() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(200, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(350, this.ctx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }

  playCorrect() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.15, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.2);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.2);
    });
  }

  playWrong() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.setValueAtTime(110, this.ctx.currentTime + 0.1);

    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.25);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.25);
  }

  playBossHit() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(120, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.3);

    gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.3);
  }

  playVictory() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.2, now + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.4);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + i * 0.12);
      osc.stop(now + i * 0.12 + 0.4);
    });
  }
}

class AppState {
  constructor() {
    this.gold = parseInt(localStorage.getItem('m10_gold')) || 0;
    this.clears = parseInt(localStorage.getItem('m10_clears')) || 0;
    this.activeScreen = 'lobby';
    this.currentUser = null;

    // Leaderboards Init (Fallback)
    this.leaderboards = JSON.parse(localStorage.getItem('m10_leaderboards')) || {
      gold: [
        { name: '연산의 신', score: 1500, date: '2026-07-20' },
        { name: '10 마스터', score: 1200, date: '2026-07-21' },
        { name: '숫자왕', score: 950, date: '2026-07-22' },
        { name: '보수 천재', score: 800, date: '2026-07-23' },
        { name: '빛의 연산자', score: 650, date: '2026-07-24' },
        { name: '꼬마 마법사', score: 500, date: '2026-07-25' },
        { name: '스피드 킹', score: 400, date: '2026-07-25' },
        { name: '수학 박사', score: 300, date: '2026-07-26' },
        { name: '탐험가', score: 200, date: '2026-07-26' },
        { name: '초보자', score: 100, date: '2026-07-26' }
      ],
      clears: [
        { name: '10 마스터', score: 45, date: '2026-07-21' },
        { name: '연산의 신', score: 38, date: '2026-07-20' },
        { name: '보수 천재', score: 29, date: '2026-07-23' },
        { name: '스피드 킹', score: 22, date: '2026-07-25' },
        { name: '숫자왕', score: 18, date: '2026-07-22' },
        { name: '빛의 연산자', score: 14, date: '2026-07-24' },
        { name: '꼬마 마법사', score: 10, date: '2026-07-25' },
        { name: '수학 박사', score: 8, date: '2026-07-26' },
        { name: '탐험가', score: 5, date: '2026-07-26' },
        { name: '초보자', score: 2, date: '2026-07-26' }
      ],
      time: [
        { name: '연산의 신', score: 9.85, date: '2026-07-20' },
        { name: '스피드 킹', score: 11.20, date: '2026-07-25' },
        { name: '10 마스터', score: 12.40, date: '2026-07-21' },
        { name: '보수 천재', score: 14.15, date: '2026-07-23' },
        { name: '빛의 연산자', score: 16.50, date: '2026-07-24' },
        { name: '숫자왕', score: 18.30, date: '2026-07-22' },
        { name: '꼬마 마법사', score: 21.10, date: '2026-07-25' },
        { name: '수학 박사', score: 24.80, date: '2026-07-26' },
        { name: '탐험가', score: 28.50, date: '2026-07-26' },
        { name: '초보자', score: 35.00, date: '2026-07-26' }
      ]
    };
  }

  addGold(amount) {
    this.gold += amount;
    localStorage.setItem('m10_gold', this.gold);
    this.updateStatsUI();
  }

  deductGold(amount) {
    if (this.gold >= amount) {
      this.gold -= amount;
      localStorage.setItem('m10_gold', this.gold);
      this.updateStatsUI();
      return true;
    }
    return false;
  }

  incrementClears() {
    this.clears += 1;
    localStorage.setItem('m10_clears', this.clears);
    this.updateStatsUI();
  }

  updateStatsUI() {
    document.getElementById('user-gold').textContent = this.gold.toLocaleString();
    document.getElementById('user-clears').textContent = this.clears.toLocaleString();
  }

  async saveLeaderboardRecord(category, name, score) {
    const today = new Date().toISOString().split('T')[0];

    // 1. Firebase Firestore 연동 저장 시도
    if (typeof db !== 'undefined' && db) {
      try {
        await db.collection('leaderboards').add({
          category,
          name,
          score,
          date: today,
          timestamp: firebase.firestore.FieldValue.serverTimestamp()
        });
        console.log(`🔥 Saved record to Firebase Firestore! [${category}] ${name}: ${score}`);
      } catch (e) {
        console.warn("⚠️ Firebase record save error, fallback to LocalStorage:", e);
      }
    }

    // 2. LocalStorage 저장 (Fallback)
    this.leaderboards[category].push({ name, score, date: today });
    if (category === 'time') {
      this.leaderboards[category].sort((a, b) => a.score - b.score);
    } else {
      this.leaderboards[category].sort((a, b) => b.score - a.score);
    }
    this.leaderboards[category] = this.leaderboards[category].slice(0, 10);
    localStorage.setItem('m10_leaderboards', JSON.stringify(this.leaderboards));
  }
}

class GameEngine {
  constructor() {
    this.state = new AppState();
    this.audio = new AudioSynthesizer();
    this.currentGame = null;
    this.gameTimer = null;
    this.bossTimerInterval = null;

    this.initUIEvents();
    this.initFirebaseAuthListener();
    this.state.updateStatsUI();
  }

  initUIEvents() {
    document.getElementById('btn-sound-toggle').addEventListener('click', () => {
      this.audio.enabled = !this.audio.enabled;
      document.getElementById('sound-icon').textContent = this.audio.enabled ? '🔊' : '🔇';
    });

    document.getElementById('btn-modal-confirm').addEventListener('click', () => {
      this.handleModalConfirm();
    });

    // Firebase Login Modal Actions
    document.getElementById('btn-google-login')?.addEventListener('click', () => this.loginWithGoogle());
    document.getElementById('btn-guest-login')?.addEventListener('click', () => this.loginWithGuest());
    document.getElementById('btn-logout')?.addEventListener('click', () => this.logoutFirebase());
    document.getElementById('btn-save-firebase-cfg')?.addEventListener('click', () => this.saveCustomFirebaseConfig());
  }

  initFirebaseAuthListener() {
    if (typeof auth !== 'undefined' && auth) {
      auth.onAuthStateChanged((user) => {
        if (user) {
          this.state.currentUser = user;
          const name = user.displayName || '게스트 유저';
          document.getElementById('user-name-text').textContent = name.substring(0, 6);
          document.getElementById('user-avatar-icon').textContent = user.isAnonymous ? '👤' : '🌐';
          document.getElementById('auth-user-desc').textContent = `로그인됨: ${name} (${user.email || '익명 계정'})`;
          document.getElementById('btn-logout').style.display = 'block';
        } else {
          this.state.currentUser = null;
          document.getElementById('user-name-text').textContent = '로그인';
          document.getElementById('user-avatar-icon').textContent = '👤';
          document.getElementById('auth-user-desc').textContent = 'Firebase 연동으로 전 세계 유저와 명예의 전당을 공유하세요!';
          document.getElementById('btn-logout').style.display = 'none';
        }
      });
    }
  }

  toggleAuthModal() {
    const modal = document.getElementById('modal-auth');
    modal.classList.toggle('hidden');
  }

  loginWithGoogle() {
    if (!auth) {
      alert("Firebase 설정이 완료되지 않았습니다. [Firebase API 키 직입력 설정]에서 프로젝트 정보를 설정해주세요.");
      return;
    }
    const provider = new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider)
      .then(() => {
        this.toggleAuthModal();
      })
      .catch((err) => {
        alert("구글 로그인 실패: " + err.message);
      });
  }

  loginWithGuest() {
    if (!auth) {
      alert("Firebase 설정이 완료되지 않았습니다. [Firebase API 키 직입력 설정]에서 프로젝트 정보를 설정해주세요.");
      return;
    }
    auth.signInAnonymously()
      .then(() => {
        this.toggleAuthModal();
      })
      .catch((err) => {
        alert("게스트 로그인 실패: " + err.message);
      });
  }

  logoutFirebase() {
    if (auth) {
      auth.signOut().then(() => {
        alert("로그아웃 되었습니다.");
        this.toggleAuthModal();
      });
    }
  }

  saveCustomFirebaseConfig() {
    const apiKey = document.getElementById('cfg-api-key').value.trim();
    const projId = document.getElementById('cfg-proj-id').value.trim();

    if (!apiKey || !projId) {
      alert("API Key와 Project ID를 모두 입력해주세요.");
      return;
    }

    firebaseConfig.apiKey = apiKey;
    firebaseConfig.projectId = projId;
    firebaseConfig.authDomain = `${projId}.firebaseapp.com`;
    firebaseConfig.storageBucket = `${projId}.appspot.com`;

    initFirebase();
    this.initFirebaseAuthListener();
    alert("Firebase 연동 정보가 설정되었습니다!");
  }

  showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(`screen-${screenId}`).classList.add('active');
    this.state.activeScreen = screenId;

    if (screenId === 'hall-of-fame') {
      this.renderHallOfFame('gold');
    }
  }

  /* ------------------------------------------------------------------------
     MINI GAMES CONTROLLER
     ------------------------------------------------------------------------ */

  startMiniGame(gameType) {
    this.showScreen('game');
    const playground = document.getElementById('game-playground');
    playground.innerHTML = '';

    this.currentGame = {
      type: gameType,
      score: 0,
      timeLeft: 25,
      selectedItems: []
    };

    document.getElementById('game-score').textContent = '0';
    document.getElementById('timer-text').textContent = '25';
    document.getElementById('timer-bar-fill').style.width = '100%';

    if (gameType === 1) {
      document.getElementById('game-title-text').textContent = '🫧 짝궁 버블 팡팡';
      this.initBubbleGame(playground);
    } else if (gameType === 2) {
      document.getElementById('game-title-text').textContent = '🃏 카드 기억 짝맞추기';
      this.initMemoryGame(playground);
    } else if (gameType === 3) {
      document.getElementById('game-title-text').textContent = '🧩 10 프레임 블록 드롭';
      this.initTenFrameGame(playground);
    }

    this.startMiniGameTimer();
  }

  startMiniGameTimer() {
    clearInterval(this.gameTimer);
    const totalTime = 25;
    
    this.gameTimer = setInterval(() => {
      this.currentGame.timeLeft -= 1;
      const pct = (this.currentGame.timeLeft / totalTime) * 100;
      
      document.getElementById('timer-text').textContent = this.currentGame.timeLeft;
      document.getElementById('timer-bar-fill').style.width = `${pct}%`;

      if (this.currentGame.timeLeft <= 0) {
        clearInterval(this.gameTimer);
        this.finishMiniGame();
      }
    }, 1000);
  }

  finishMiniGame() {
    const goldEarned = Math.floor(this.currentGame.score * 0.8) + 15;
    this.state.addGold(goldEarned);
    this.state.incrementClears();
    this.audio.playVictory();

    this.showModal({
      icon: '🎉',
      title: '미니게임 완료!',
      message: `최종 점수: ${this.currentGame.score}점`,
      goldEarned: goldEarned,
      showNicknameInput: false,
      category: 'gold',
      scoreToRecord: this.state.gold
    });
  }

  quitGame() {
    clearInterval(this.gameTimer);
    this.showScreen('lobby');
  }

  /* --- Mini Game 1: Bubble Pair Pop --- */
  initBubbleGame(container) {
    container.className = 'game-playground glass-panel bubble-arena';
    this.spawnBubbles(container, 12);
  }

  spawnBubbles(container, count = 12) {
    container.innerHTML = '';
    
    const numbers = [];
    const numPairs = Math.floor(count / 2);
    for (let i = 0; i < numPairs; i++) {
      const a = Math.floor(Math.random() * 9) + 1; // 1~9
      const b = 10 - a;
      numbers.push(a, b);
    }

    numbers.sort(() => Math.random() - 0.5);

    const cols = 4;
    const rows = 3;
    const cellWidth = 82 / cols; // %
    const cellHeight = 78 / rows; // %

    numbers.forEach((num, idx) => {
      const bubble = document.createElement('div');
      bubble.className = 'number-bubble';
      bubble.textContent = num;
      bubble.dataset.val = num;

      const col = idx % cols;
      const row = Math.floor(idx / cols);

      const posX = 5 + col * cellWidth + Math.random() * (cellWidth - 10);
      const posY = 5 + row * cellHeight + Math.random() * (cellHeight - 10);

      bubble.style.left = `${posX}%`;
      bubble.style.top = `${posY}%`;
      bubble.style.animationDelay = `${(idx % 4) * 0.4}s`;

      bubble.addEventListener('click', (e) => this.handleBubbleClick(e.target, container));
      container.appendChild(bubble);
    });
  }

  handleBubbleClick(bubble, container) {
    if (bubble.classList.contains('selected')) {
      bubble.classList.remove('selected');
      this.currentGame.selectedItems = this.currentGame.selectedItems.filter(b => b !== bubble);
      return;
    }

    this.audio.playPop();
    bubble.classList.add('selected');
    this.currentGame.selectedItems.push(bubble);

    if (this.currentGame.selectedItems.length === 2) {
      const [b1, b2] = this.currentGame.selectedItems;
      const v1 = parseInt(b1.dataset.val);
      const v2 = parseInt(b2.dataset.val);

      if (v1 + v2 === 10) {
        this.audio.playCorrect();
        this.currentGame.score += 20;
        document.getElementById('game-score').textContent = this.currentGame.score;

        b1.style.transform = 'scale(0)';
        b2.style.transform = 'scale(0)';

        setTimeout(() => {
          b1.remove();
          b2.remove();
          this.currentGame.selectedItems = [];

          if (container.querySelectorAll('.number-bubble').length < 2) {
            this.spawnBubbles(container, 12);
          }
        }, 200);
      } else {
        this.audio.playWrong();
        setTimeout(() => {
          b1.classList.remove('selected');
          b2.classList.remove('selected');
          this.currentGame.selectedItems = [];
        }, 300);
      }
    }
  }

  /* --- Mini Game 2: Card Memory Match --- */
  initMemoryGame(container) {
    container.className = 'game-playground glass-panel';
    container.innerHTML = '';
    const grid = document.createElement('div');
    grid.className = 'cards-grid';

    const pairs = [];
    for (let i = 0; i < 6; i++) {
      const a = Math.floor(Math.random() * 9) + 1;
      const b = 10 - a;
      pairs.push(a, b);
    }
    pairs.sort(() => Math.random() - 0.5);

    pairs.forEach((val, idx) => {
      const card = document.createElement('div');
      card.className = 'memory-card';
      card.dataset.val = val;
      card.dataset.idx = idx;

      card.innerHTML = `
        <div class="card-inner">
          <div class="card-back">❓</div>
          <div class="card-front">${val}</div>
        </div>
      `;

      card.addEventListener('click', () => this.handleCardFlip(card, grid));
      grid.appendChild(card);
    });

    container.appendChild(grid);
  }

  handleCardFlip(card, grid) {
    if (card.classList.contains('flipped') || card.classList.contains('matched')) return;
    if (this.currentGame.selectedItems.length >= 2) return;

    this.audio.playFlip();
    card.classList.add('flipped');
    this.currentGame.selectedItems.push(card);

    if (this.currentGame.selectedItems.length === 2) {
      const [c1, c2] = this.currentGame.selectedItems;
      const v1 = parseInt(c1.dataset.val);
      const v2 = parseInt(c2.dataset.val);

      if (v1 + v2 === 10) {
        this.audio.playCorrect();
        this.currentGame.score += 25;
        document.getElementById('game-score').textContent = this.currentGame.score;

        setTimeout(() => {
          c1.classList.add('matched');
          c2.classList.add('matched');
          this.currentGame.selectedItems = [];

          if (grid.querySelectorAll('.memory-card:not(.matched)').length === 0) {
            this.initMemoryGame(grid.parentElement);
          }
        }, 400);
      } else {
        this.audio.playWrong();
        setTimeout(() => {
          c1.classList.remove('flipped');
          c2.classList.remove('flipped');
          this.currentGame.selectedItems = [];
        }, 700);
      }
    }
  }

  /* --- Mini Game 3: Ten Frame Block Drop --- */
  initTenFrameGame(container) {
    container.className = 'game-playground glass-panel';
    this.currentFrameSum = 0;
    this.renderTenFrameView(container);
  }

  renderTenFrameView(container) {
    container.innerHTML = `
      <div class="ten-frame-container">
        <div class="frame-target-header">
          10칸 프레임 채우기 (현재: <span id="frame-sum-text" style="color:var(--accent-gold); font-size:1.8rem;">${this.currentFrameSum}</span> / 10)
        </div>
        <div class="ten-frame-grid" id="ten-frame-grid">
          ${Array(10).fill(0).map((_, i) => `<div class="frame-cell ${i < this.currentFrameSum ? 'filled' : ''}">${i < this.currentFrameSum ? '★' : ''}</div>`).join('')}
        </div>
        <div class="block-selection-area" id="block-selection-area">
          <!-- Option Blocks -->
        </div>
        <button class="btn btn-secondary" id="btn-reset-frame" style="margin-top:10px;">프레임 리셋</button>
      </div>
    `;

    document.getElementById('btn-reset-frame').addEventListener('click', () => {
      this.currentFrameSum = 0;
      this.updateTenFrameGrid();
    });

    this.spawnTenFrameBlocks();
  }

  spawnTenFrameBlocks() {
    const area = document.getElementById('block-selection-area');
    area.innerHTML = '';

    const options = [
      Math.floor(Math.random() * 5) + 1,
      Math.floor(Math.random() * 5) + 1,
      10 - this.currentFrameSum,
      Math.floor(Math.random() * 9) + 1
    ].sort(() => Math.random() - 0.5);

    options.forEach(num => {
      const btn = document.createElement('div');
      btn.className = 'number-block-btn';
      btn.textContent = `+${num}`;
      btn.addEventListener('click', () => this.handleTenFrameBlockSelect(num));
      area.appendChild(btn);
    });
  }

  handleTenFrameBlockSelect(num) {
    this.audio.playPop();
    const nextSum = this.currentFrameSum + num;

    if (nextSum === 10) {
      this.currentFrameSum = 10;
      this.updateTenFrameGrid();
      this.audio.playCorrect();
      this.currentGame.score += 30;
      document.getElementById('game-score').textContent = this.currentGame.score;

      setTimeout(() => {
        this.currentFrameSum = 0;
        this.updateTenFrameGrid();
        this.spawnTenFrameBlocks();
      }, 500);

    } else if (nextSum < 10) {
      this.currentFrameSum = nextSum;
      this.updateTenFrameGrid();
    } else {
      this.audio.playWrong();
      this.currentFrameSum = 0;
      this.updateTenFrameGrid();
    }
  }

  updateTenFrameGrid() {
    document.getElementById('frame-sum-text').textContent = this.currentFrameSum;
    const cells = document.querySelectorAll('.frame-cell');
    cells.forEach((cell, i) => {
      if (i < this.currentFrameSum) {
        cell.classList.add('filled');
        cell.textContent = '★';
      } else {
        cell.classList.remove('filled');
        cell.textContent = '';
      }
    });
  }

  /* ------------------------------------------------------------------------
     BOSS BATTLE CONTROLLER
     ------------------------------------------------------------------------ */

  startBossChallenge() {
    if (this.state.gold < 100) {
      alert('보스전에 도전하려면 최소 100 Gold가 필요합니다! 미니게임을 먼저 플레이하세요.');
      return;
    }

    if (!confirm('100 Gold를 사용하여 대마왕 보스전에 도전하시겠습니까?')) {
      return;
    }

    this.state.deductGold(100);
    this.showScreen('boss');

    this.bossState = {
      hp: 10,
      currentQuestionIdx: 0,
      startTime: Date.now(),
      elapsedSeconds: 0,
      questions: this.generateBossQuestions(10)
    };

    document.getElementById('boss-hp-text').textContent = '10';
    document.getElementById('boss-hp-fill').style.width = '100%';
    document.getElementById('boss-avatar').textContent = '👾';
    document.getElementById('boss-speech').textContent = '"10을 만드는 문제 10개를 감히 모두 풀 수 있겠느냐!"';

    this.startBossStopwatch();
    this.renderBossQuestion();
  }

  startBossStopwatch() {
    clearInterval(this.bossTimerInterval);
    const timerElem = document.getElementById('boss-timer');

    this.bossTimerInterval = setInterval(() => {
      const now = Date.now();
      this.bossState.elapsedSeconds = ((now - this.bossState.startTime) / 1000).toFixed(2);
      timerElem.textContent = this.bossState.elapsedSeconds;
    }, 50);
  }

  generateBossQuestions(count) {
    const list = [];
    for (let i = 0; i < count; i++) {
      const qType = i % 3;
      let eqStr = '';
      let correctAns = 0;

      if (qType === 0) {
        const a = Math.floor(Math.random() * 9) + 1;
        correctAns = 10 - a;
        eqStr = `${a} + <span class="blank-box">?</span> = 10`;
      } else if (qType === 1) {
        correctAns = Math.floor(Math.random() * 8) + 1;
        const b = 10 - correctAns;
        eqStr = `10 - <span class="blank-box">?</span> = ${b}`;
      } else {
        const a = Math.floor(Math.random() * 4) + 1;
        const b = Math.floor(Math.random() * 4) + 1;
        correctAns = 10 - (a + b);
        eqStr = `${a} + ${b} + <span class="blank-box">?</span> = 10`;
      }

      const optsSet = new Set([correctAns]);
      while (optsSet.size < 4) {
        const fakeOpt = Math.floor(Math.random() * 9) + 1;
        optsSet.add(fakeOpt);
      }
      const options = Array.from(optsSet).sort(() => Math.random() - 0.5);

      list.push({ eqStr, correctAns, options });
    }
    return list;
  }

  renderBossQuestion() {
    const q = this.bossState.questions[this.bossState.currentQuestionIdx];
    document.getElementById('quiz-progress-text').textContent = `문제 ${this.bossState.currentQuestionIdx + 1} / 10`;
    document.getElementById('quiz-equation').innerHTML = q.eqStr;

    const optGrid = document.getElementById('answer-options');
    optGrid.innerHTML = '';

    q.options.forEach(optVal => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt-btn';
      btn.textContent = optVal;
      btn.addEventListener('click', () => this.handleBossAnswer(optVal));
      optGrid.appendChild(btn);
    });
  }

  handleBossAnswer(chosenVal) {
    const q = this.bossState.questions[this.bossState.currentQuestionIdx];

    if (chosenVal === q.correctAns) {
      this.audio.playBossHit();
      this.bossState.hp -= 1;

      document.getElementById('boss-hp-text').textContent = this.bossState.hp;
      document.getElementById('boss-hp-fill').style.width = `${(this.bossState.hp / 10) * 100}%`;

      const avatar = document.getElementById('boss-avatar');
      avatar.style.transform = 'scale(0.8) rotate(15deg)';
      setTimeout(() => avatar.style.transform = 'scale(1) rotate(0deg)', 200);

      this.bossState.currentQuestionIdx += 1;

      if (this.bossState.currentQuestionIdx >= 10) {
        clearInterval(this.bossTimerInterval);
        const finalTime = parseFloat(this.bossState.elapsedSeconds);
        this.audio.playVictory();

        const rewardGold = 250;
        this.state.addGold(rewardGold);

        const defaultName = this.state.currentUser ? (this.state.currentUser.displayName || '게스트유저') : '';

        this.showModal({
          icon: '👑',
          title: '보스 퇴치 성공!',
          message: `⏱️ 클리어 기록: ${finalTime}초`,
          goldEarned: rewardGold,
          showNicknameInput: true,
          defaultName: defaultName,
          category: 'time',
          scoreToRecord: finalTime
        });
      } else {
        this.renderBossQuestion();
      }
    } else {
      this.audio.playWrong();
      document.getElementById('boss-speech').textContent = '"크하하! 틀렸구나! 더 빠르게 10을 계산해봐라!"';
    }
  }

  /* ------------------------------------------------------------------------
     RESULT MODAL & HALL OF FAME
     ------------------------------------------------------------------------ */

  showModal({ icon, title, message, goldEarned, showNicknameInput, defaultName, category, scoreToRecord }) {
    document.getElementById('modal-icon').textContent = icon;
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-message').textContent = message;
    document.getElementById('modal-gold-earned').textContent = `+ ${goldEarned} G`;

    const nickGroup = document.getElementById('nickname-input-group');
    if (showNicknameInput) {
      nickGroup.classList.remove('hidden');
      document.getElementById('player-nickname-input').value = defaultName || '';
    } else {
      nickGroup.classList.add('hidden');
    }

    this.pendingModalRecord = showNicknameInput ? { category, scoreToRecord } : null;
    document.getElementById('modal-result').classList.remove('hidden');
  }

  async handleModalConfirm() {
    if (this.pendingModalRecord) {
      const input = document.getElementById('player-nickname-input');
      const nickname = input.value.trim() || '용감한연산자';
      
      await this.state.saveLeaderboardRecord(this.pendingModalRecord.category, nickname, this.pendingModalRecord.scoreToRecord);
      this.pendingModalRecord = null;
    }

    document.getElementById('modal-result').classList.add('hidden');
    this.showScreen('hall-of-fame');
  }

  switchHallTab(category) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`tab-${category}`).classList.add('active');
    this.renderHallOfFame(category);
  }

  async renderHallOfFame(category) {
    const tbody = document.getElementById('leaderboard-body');
    const labelHeader = document.getElementById('th-score-label');

    if (category === 'gold') labelHeader.textContent = '보유/누적 골드';
    else if (category === 'clears') labelHeader.textContent = '미니게임 클리어 수';
    else if (category === 'time') labelHeader.textContent = '보스 클리어 타임';

    let records = [];

    // 1. Firebase Firestore에서 실시간 Top 10 불러오기 시도
    if (typeof db !== 'undefined' && db) {
      try {
        const orderDir = (category === 'time') ? 'asc' : 'desc';
        const snapshot = await db.collection('leaderboards')
          .where('category', '==', category)
          .orderBy('score', orderDir)
          .limit(10)
          .get();

        snapshot.forEach(doc => records.push(doc.data()));
        console.log(`🔥 Loaded Top 10 from Firebase Firestore [${category}]`, records);
      } catch (e) {
        console.warn("⚠️ Firestore query fallback to LocalStorage:", e);
        records = [];
      }
    }

    // 2. Firebase 데이터가 없거나 로드 실패 시 LocalStorage Fallback
    if (records.length === 0) {
      records = this.state.leaderboards[category];
    }

    tbody.innerHTML = '';

    records.forEach((rec, idx) => {
      const tr = document.createElement('tr');
      let rankBadge = `${idx + 1}위`;
      if (idx === 0) rankBadge = '🥇 1위';
      else if (idx === 1) rankBadge = '🥈 2위';
      else if (idx === 2) rankBadge = '🥉 3위';

      let scoreDisplay = rec.score;
      if (category === 'gold') scoreDisplay = `${rec.score.toLocaleString()} G`;
      else if (category === 'clears') scoreDisplay = `${rec.score}회`;
      else if (category === 'time') scoreDisplay = `${rec.score}초`;

      tr.className = idx < 3 ? `rank-${idx + 1}` : '';
      tr.innerHTML = `
        <td>${rankBadge}</td>
        <td>${rec.name}</td>
        <td><strong>${scoreDisplay}</strong></td>
        <td>${rec.date || '2026-07-26'}</td>
      `;
      tbody.appendChild(tr);
    });
  }
}

// Global App Instance
let app;
window.addEventListener('DOMContentLoaded', () => {
  app = new GameEngine();
});
