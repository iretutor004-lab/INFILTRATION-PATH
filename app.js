// ==================== GAME DATA ====================
const MISSIONS = [
  {
    id: "web-server",
    title: "ภารกิจที่ 1: เจาะ Web Server",
    scenario: "แฮกเกอร์ต้องการเจาะเข้าเว็บเซิร์ฟเวอร์ของบริษัทเป้าหมาย เพื่อขโมยข้อมูลลูกค้า คุณต้องเรียงขั้นตอนการโจมตีให้ถูกลำดับ",
    steps: [
      { id: "s1", emoji: "🌐", name: "Whois Lookup", desc: "ค้นหาข้อมูลโดเมนและ IP ของเว็บไซต์เป้าหมาย", phase: "Reconnaissance" },
      { id: "s2", emoji: "📡", name: "Port Scanning (Nmap)", desc: "สแกนหาพอร์ตที่เปิดอยู่ เช่น 80, 443, 22", phase: "Scanning" },
      { id: "s3", emoji: "🔎", name: "Web Vulnerability Scan", desc: "ใช้ Nikto/OWASP ZAP สแกนหาช่องโหว่เว็บ", phase: "Scanning" },
      { id: "s4", emoji: "💉", name: "SQL Injection Attack", desc: "โจมตีผ่านช่องโหว่ SQL Injection ที่พบ", phase: "Exploitation" },
      { id: "s5", emoji: "🔓", name: "Access Database", desc: "เข้าถึงฐานข้อมูลและดึงข้อมูลลูกค้า", phase: "Post-Exploitation" },
      { id: "s6", emoji: "🚪", name: "Install Web Shell", desc: "ติดตั้ง Backdoor เพื่อเข้าถึงระบบในภายหลัง", phase: "Post-Exploitation" }
    ],
    correctOrder: ["s1", "s2", "s3", "s4", "s5", "s6"]
  },
  {
    id: "network",
    title: "ภารกิจที่ 2: เจาะระบบเครือข่าย",
    scenario: "แฮกเกอร์ต้องการเจาะเข้าเครือข่ายภายในขององค์กร ผ่านช่องโหว่ของเซิร์ฟเวอร์ที่เปิดให้เข้าถึงจากภายนอก",
    steps: [
      { id: "n1", emoji: "🔍", name: "OSINT Gathering", desc: "รวบรวมข้อมูลพนักงานและโครงสร้างองค์กรจาก Social Media", phase: "Reconnaissance" },
      { id: "n2", emoji: "📧", name: "Phishing Email", desc: "ส่งอีเมลหลอกลวงให้พนักงานเปิดไฟล์แนบ", phase: "Social Engineering" },
      { id: "n3", emoji: "🦠", name: "Malware Execution", desc: "มัลแวร์ในไฟล์แนบทำงาน เปิดช่องทางเชื่อมต่อกลับ", phase: "Exploitation" },
      { id: "n4", emoji: "🖥️", name: "Reverse Shell", desc: "ได้ Remote Access เข้าเครื่องของเหยื่อ", phase: "Exploitation" },
      { id: "n5", emoji: "⬆️", name: "Privilege Escalation", desc: "ยกระดับสิทธิ์จาก User เป็น Administrator", phase: "Post-Exploitation" },
      { id: "n6", emoji: "📂", name: "Data Exfiltration", desc: "ขโมยข้อมูลความลับส่งออกไปยังเซิร์ฟเวอร์ภายนอก", phase: "Post-Exploitation" }
    ],
    correctOrder: ["n1", "n2", "n3", "n4", "n5", "n6"]
  },
  {
    id: "wifi",
    title: "ภารกิจที่ 3: เจาะ Wi-Fi Network",
    scenario: "แฮกเกอร์ต้องการเจาะเข้าเครือข่าย Wi-Fi ขององค์กร เพื่อดักฟังข้อมูลและเข้าถึงระบบภายใน",
    steps: [
      { id: "w1", emoji: "📻", name: "Wi-Fi Discovery", desc: "ใช้ Airodump-ng สแกนหาเครือข่าย Wi-Fi เป้าหมาย", phase: "Reconnaissance" },
      { id: "w2", emoji: "📦", name: "Capture Handshake", desc: "ดักจับ WPA Handshake ระหว่างอุปกรณ์กับ Access Point", phase: "Scanning" },
      { id: "w3", emoji: "🔑", name: "Crack Password", desc: "ใช้ Aircrack-ng ถอดรหัสผ่าน Wi-Fi จาก Handshake", phase: "Exploitation" },
      { id: "w4", emoji: "🌐", name: "Connect to Network", desc: "เชื่อมต่อเข้าเครือข่ายด้วยรหัสผ่านที่ถอดได้", phase: "Exploitation" },
      { id: "w5", emoji: "👂", name: "Packet Sniffing", desc: "ใช้ Wireshark ดักฟังข้อมูลที่วิ่งในเครือข่าย", phase: "Post-Exploitation" },
      { id: "w6", emoji: "🎭", name: "Man-in-the-Middle", desc: "ปลอมตัวเป็น Gateway เพื่อดักข้อมูลทั้งหมด", phase: "Post-Exploitation" }
    ],
    correctOrder: ["w1", "w2", "w3", "w4", "w5", "w6"]
  }
];

// ==================== GAME STATE ====================
const state = {
  currentMission: 0,
  score: 0,
  correct: 0,
  wrong: 0,
  timeLeft: 120,
  totalTime: 120,
  timer: null,
  totalTimeUsed: 0,
  draggedEl: null,
  touchDragData: null
};

// ==================== DOM ====================
const screens = {
  welcome: document.getElementById('welcome-screen'),
  tutorial: document.getElementById('tutorial-screen'),
  game: document.getElementById('game-screen'),
  final: document.getElementById('final-screen')
};

const ui = {
  missionDisplay: document.getElementById('mission-display'),
  timerDisplay: document.getElementById('timer-display'),
  timerBar: document.getElementById('timer-bar'),
  scoreDisplay: document.getElementById('score-display'),
  briefing: document.getElementById('mission-briefing'),
  briefingTitle: document.getElementById('briefing-title'),
  briefingScenario: document.getElementById('briefing-scenario'),
  sourceItems: document.getElementById('source-items'),
  pathSlots: document.getElementById('path-slots'),
  btnCheck: document.getElementById('btn-check-answer'),
  resultOverlay: document.getElementById('result-overlay'),
  resultContent: document.getElementById('result-content'),
  resultIcon: document.getElementById('result-icon'),
  resultTitle: document.getElementById('result-title'),
  resultDesc: document.getElementById('result-desc'),
  resultExplanation: document.getElementById('result-explanation'),
  resultScorePopup: document.getElementById('result-score-popup'),
  exitModal: document.getElementById('exit-modal')
};

// ==================== INIT ====================
function init() {
  document.getElementById('btn-start').addEventListener('click', () => switchScreen('tutorial'));
  document.getElementById('btn-play').addEventListener('click', startGame);
  document.getElementById('btn-exit-game').addEventListener('click', showExitModal);
  document.getElementById('btn-start-mission').addEventListener('click', startMission);
  document.getElementById('btn-next-mission').addEventListener('click', nextMission);
  document.getElementById('btn-retry').addEventListener('click', restartGame);
  document.getElementById('btn-confirm-exit').addEventListener('click', () => { hideExitModal(); restartGame(); });
  document.getElementById('btn-cancel-exit').addEventListener('click', hideExitModal);
  ui.btnCheck.addEventListener('click', checkAnswer);
  drawGrid();
  drawParticles();
}

function switchScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
}

// ==================== GAME FLOW ====================
function startGame() {
  state.currentMission = 0;
  state.score = 0;
  state.correct = 0;
  state.wrong = 0;
  state.totalTimeUsed = 0;
  ui.scoreDisplay.textContent = '0';
  switchScreen('game');
  loadMission(0);
}

function loadMission(idx) {
  const m = MISSIONS[idx];
  clearInterval(state.timer);
  state.timeLeft = state.totalTime;

  ui.missionDisplay.textContent = `${idx + 1} / ${MISSIONS.length}`;
  ui.timerDisplay.textContent = formatTime(state.timeLeft);
  ui.timerBar.style.width = '100%';
  ui.timerBar.className = 'timer-bar';
  ui.btnCheck.disabled = true;

  ui.briefingTitle.textContent = m.title;
  ui.briefingScenario.textContent = m.scenario;
  ui.briefing.style.display = 'flex';

  // Build source items (shuffled)
  const shuffled = [...m.steps].sort(() => Math.random() - 0.5);
  ui.sourceItems.innerHTML = '';
  shuffled.forEach(step => {
    ui.sourceItems.appendChild(createStepEl(step));
  });

  // Build drop slots
  ui.pathSlots.innerHTML = '';
  m.correctOrder.forEach((_, i) => {
    const slot = document.createElement('div');
    slot.className = 'drop-slot';
    slot.dataset.index = i;
    slot.innerHTML = `<span class="slot-label"><span class="slot-number">${i + 1}</span> วางขั้นตอนที่นี่</span>`;
    setupDropZone(slot);
    ui.pathSlots.appendChild(slot);
    if (i < m.correctOrder.length - 1) {
      const conn = document.createElement('div');
      conn.className = 'path-connector';
      ui.pathSlots.appendChild(conn);
    }
  });
}

function createStepEl(step) {
  const el = document.createElement('div');
  el.className = 'attack-step';
  el.draggable = true;
  el.dataset.id = step.id;
  el.innerHTML = `
    <span class="step-emoji">${step.emoji}</span>
    <div class="step-info">
      <div class="step-name">${step.name}</div>
      <div class="step-desc">${step.desc}</div>
    </div>`;
  // Desktop drag
  el.addEventListener('dragstart', onDragStart);
  el.addEventListener('dragend', onDragEnd);
  // Touch drag
  el.addEventListener('touchstart', onTouchStart, { passive: false });
  el.addEventListener('touchmove', onTouchMove, { passive: false });
  el.addEventListener('touchend', onTouchEnd);
  return el;
}

// ==================== DRAG & DROP (Desktop) ====================
function onDragStart(e) {
  state.draggedEl = e.target.closest('.attack-step');
  state.draggedEl.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', state.draggedEl.dataset.id);
}

function onDragEnd() {
  if (state.draggedEl) state.draggedEl.classList.remove('dragging');
  state.draggedEl = null;
  document.querySelectorAll('.drop-slot').forEach(s => s.classList.remove('drag-over'));
}

function setupDropZone(slot) {
  slot.addEventListener('dragover', e => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    slot.classList.add('drag-over');
  });
  slot.addEventListener('dragleave', () => slot.classList.remove('drag-over'));
  slot.addEventListener('drop', e => {
    e.preventDefault();
    slot.classList.remove('drag-over');
    const id = e.dataTransfer.getData('text/plain');
    handleDrop(slot, id);
  });
  // Click to return
  slot.addEventListener('click', () => {
    if (slot.classList.contains('filled')) {
      returnStepToSource(slot);
    }
  });
}

function handleDrop(slot, stepId) {
  // If slot already has an item, return it first
  if (slot.classList.contains('filled')) {
    returnStepToSource(slot);
  }
  // Find the step element
  let stepEl = document.querySelector(`.attack-step[data-id="${stepId}"]`);
  if (!stepEl) return;

  // If it was in another slot, clear that slot
  const parentSlot = stepEl.closest('.drop-slot');
  if (parentSlot) {
    parentSlot.classList.remove('filled');
    parentSlot.querySelector('.slot-label').style.display = '';
  }

  slot.appendChild(stepEl);
  slot.classList.add('filled');
  checkAllSlotsFilled();
}

function returnStepToSource(slot) {
  const stepEl = slot.querySelector('.attack-step');
  if (!stepEl) return;
  slot.classList.remove('filled');
  slot.querySelector('.slot-label').style.display = '';
  ui.sourceItems.appendChild(stepEl);
  checkAllSlotsFilled();
}

function checkAllSlotsFilled() {
  const slots = document.querySelectorAll('.drop-slot');
  const allFilled = Array.from(slots).every(s => s.classList.contains('filled'));
  ui.btnCheck.disabled = !allFilled;
}

// ==================== TOUCH DRAG ====================
function onTouchStart(e) {
  const stepEl = e.target.closest('.attack-step');
  if (!stepEl) return;
  e.preventDefault();
  const touch = e.touches[0];
  const rect = stepEl.getBoundingClientRect();

  // Create ghost
  const ghost = stepEl.cloneNode(true);
  ghost.className = 'attack-step drag-ghost';
  ghost.style.width = rect.width + 'px';
  ghost.style.left = (touch.clientX - rect.width / 2) + 'px';
  ghost.style.top = (touch.clientY - 30) + 'px';
  document.body.appendChild(ghost);

  state.touchDragData = {
    el: stepEl,
    ghost: ghost,
    id: stepEl.dataset.id,
    offsetX: rect.width / 2,
    offsetY: 30
  };
  stepEl.classList.add('dragging');
}

function onTouchMove(e) {
  if (!state.touchDragData) return;
  e.preventDefault();
  const touch = e.touches[0];
  const g = state.touchDragData.ghost;
  g.style.left = (touch.clientX - state.touchDragData.offsetX) + 'px';
  g.style.top = (touch.clientY - state.touchDragData.offsetY) + 'px';

  // Highlight drop zone under finger
  document.querySelectorAll('.drop-slot').forEach(s => {
    const r = s.getBoundingClientRect();
    if (touch.clientX >= r.left && touch.clientX <= r.right && touch.clientY >= r.top && touch.clientY <= r.bottom) {
      s.classList.add('drag-over');
    } else {
      s.classList.remove('drag-over');
    }
  });
}

function onTouchEnd(e) {
  if (!state.touchDragData) return;
  const data = state.touchDragData;
  data.el.classList.remove('dragging');
  data.ghost.remove();

  // Find drop target
  const touch = e.changedTouches[0];
  const target = document.elementFromPoint(touch.clientX, touch.clientY);
  const slot = target ? target.closest('.drop-slot') : null;

  if (slot) {
    handleDrop(slot, data.id);
  }

  document.querySelectorAll('.drop-slot').forEach(s => s.classList.remove('drag-over'));
  state.touchDragData = null;
}

// ==================== TIMER ====================
function startTimer() {
  state.timeLeft = state.totalTime;
  clearInterval(state.timer);
  state.timer = setInterval(() => {
    state.timeLeft--;
    state.totalTimeUsed++;
    ui.timerDisplay.textContent = formatTime(state.timeLeft);
    const pct = (state.timeLeft / state.totalTime) * 100;
    ui.timerBar.style.width = pct + '%';

    if (pct <= 20) ui.timerBar.className = 'timer-bar danger';
    else if (pct <= 50) ui.timerBar.className = 'timer-bar warning';
    else ui.timerBar.className = 'timer-bar';

    if (state.timeLeft <= 0) {
      clearInterval(state.timer);
      autoSubmit();
    }
  }, 1000);
}

function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

function autoSubmit() {
  // Fill remaining empty slots randomly or just check
  checkAnswer();
}

function startMission() {
  ui.briefing.style.display = 'none';
  startTimer();
}

// ==================== CHECK ANSWER ====================
function checkAnswer() {
  clearInterval(state.timer);
  const m = MISSIONS[state.currentMission];
  const slots = document.querySelectorAll('.drop-slot');
  let correctCount = 0;

  slots.forEach((slot, i) => {
    const stepEl = slot.querySelector('.attack-step');
    slot.classList.remove('correct', 'wrong');
    if (stepEl && stepEl.dataset.id === m.correctOrder[i]) {
      slot.classList.add('correct');
      correctCount++;
    } else {
      slot.classList.add('wrong');
    }
  });

  const total = m.correctOrder.length;
  const allCorrect = correctCount === total;
  const earnedScore = Math.round((correctCount / total) * 100);
  state.score += earnedScore;
  if (allCorrect) state.correct++; else state.wrong++;
  ui.scoreDisplay.textContent = state.score;

  // Show result overlay after animation
  setTimeout(() => showResult(allCorrect, correctCount, total, earnedScore, m), 800);
}

function showResult(allCorrect, correctCount, total, earned, mission) {
  const rc = ui.resultContent;
  rc.classList.remove('success', 'failure');

  if (allCorrect) {
    rc.classList.add('success');
    ui.resultIcon.textContent = '✅';
    ui.resultTitle.textContent = 'ยอดเยี่ยม! เรียงถูกทั้งหมด!';
    ui.resultTitle.style.color = 'var(--green)';
    ui.resultDesc.textContent = 'คุณเข้าใจกระบวนการโจมตีได้อย่างถูกต้อง';
    showScorePopup('+' + earned, true);
  } else {
    rc.classList.add('failure');
    ui.resultIcon.textContent = '⚠️';
    ui.resultTitle.textContent = `เรียงถูก ${correctCount}/${total} ขั้นตอน`;
    ui.resultTitle.style.color = 'var(--yellow)';
    ui.resultDesc.textContent = 'ลองดูลำดับที่ถูกต้องด้านล่าง';
    showScorePopup('+' + earned, earned > 0);
  }

  ui.resultScorePopup.textContent = '+' + earned + ' คะแนน';
  ui.resultScorePopup.className = 'result-score-popup ' + (allCorrect ? 'positive' : 'negative');

  // Show correct path
  let html = '<div style="margin-bottom:8px;color:var(--cyan);font-weight:600;font-size:.9rem;">🗺️ ลำดับที่ถูกต้อง:</div>';
  mission.correctOrder.forEach((id, i) => {
    const step = mission.steps.find(s => s.id === id);
    html += `<div class="correct-path-item">
      <span class="path-num">${i + 1}.</span>
      <span>${step.emoji}</span>
      <span><strong>${step.name}</strong> — ${step.phase}</span>
    </div>`;
  });
  ui.resultExplanation.innerHTML = html;

  const btnText = document.getElementById('btn-next-mission-text');
  btnText.textContent = state.currentMission >= MISSIONS.length - 1 ? '🏆 ดูผลสรุป' : '➡️ ภารกิจถัดไป';

  ui.resultOverlay.classList.add('active');
}

function nextMission() {
  ui.resultOverlay.classList.remove('active');
  // Clear slot states
  document.querySelectorAll('.drop-slot').forEach(s => s.classList.remove('correct', 'wrong'));

  state.currentMission++;
  if (state.currentMission < MISSIONS.length) {
    loadMission(state.currentMission);
  } else {
    endGame();
  }
}

function endGame() {
  switchScreen('final');
  document.getElementById('final-score').textContent = state.score;
  document.getElementById('final-max').textContent = '/ ' + (MISSIONS.length * 100);
  document.getElementById('stat-correct').textContent = state.correct;
  document.getElementById('stat-wrong').textContent = state.wrong;
  document.getElementById('stat-time').textContent = state.totalTimeUsed + 's';

  const rank = document.getElementById('final-rank');
  const title = document.getElementById('final-title');
  if (state.correct === MISSIONS.length) {
    rank.textContent = '🏆';
    title.textContent = 'ผู้เชี่ยวชาญด้านไซเบอร์!';
  } else if (state.correct >= 2) {
    rank.textContent = '⭐';
    title.textContent = 'ทำได้ดีมาก!';
  } else {
    rank.textContent = '📚';
    title.textContent = 'ลองศึกษาเพิ่มเติมนะ!';
  }
}

function restartGame() {
  clearInterval(state.timer);
  switchScreen('welcome');
}

// ==================== EXIT MODAL ====================
function showExitModal() {
  document.getElementById('exit-current-score').textContent = state.score;
  document.getElementById('exit-current-mission').textContent = `${state.currentMission + 1}/${MISSIONS.length}`;
  ui.exitModal.classList.add('show');
}
function hideExitModal() { ui.exitModal.classList.remove('show'); }

// ==================== SCORE POPUP ====================
function showScorePopup(text, positive) {
  const p = document.getElementById('score-popup');
  p.textContent = text;
  p.className = 'score-popup ' + (positive ? 'positive' : 'negative');
  p.classList.add('show');
  setTimeout(() => p.classList.remove('show'), 1500);
}

// ==================== BACKGROUND EFFECTS ====================
function drawGrid() {
  const c = document.getElementById('grid-canvas');
  const ctx = c.getContext('2d');
  function resize() { c.width = innerWidth; c.height = innerHeight; }
  addEventListener('resize', resize); resize();
  (function render() {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.strokeStyle = 'rgba(34,232,255,0.2)';
    ctx.lineWidth = 1;
    const sz = 50, off = (Date.now() / 50) % sz;
    ctx.beginPath();
    for (let x = off; x < c.width; x += sz) { ctx.moveTo(x, 0); ctx.lineTo(x, c.height); }
    for (let y = off; y < c.height; y += sz) { ctx.moveTo(0, y); ctx.lineTo(c.width, y); }
    ctx.stroke();
    requestAnimationFrame(render);
  })();
}

function drawParticles() {
  const c = document.getElementById('particle-canvas');
  const ctx = c.getContext('2d');
  let ps = [];
  function resize() { c.width = innerWidth; c.height = innerHeight; }
  addEventListener('resize', resize); resize();
  class P {
    constructor() { this.x = Math.random() * c.width; this.y = Math.random() * c.height; this.s = Math.random() * 2 + .5; this.sp = Math.random() * .5 + .1; this.col = Math.random() > .5 ? 'rgba(34,232,255,0.5)' : 'rgba(255,68,204,0.5)'; }
    update() { this.y -= this.sp; if (this.y < 0) { this.y = c.height; this.x = Math.random() * c.width; } }
    draw() { ctx.fillStyle = this.col; ctx.beginPath(); ctx.arc(this.x, this.y, this.s, 0, Math.PI * 2); ctx.fill(); }
  }
  for (let i = 0; i < 50; i++) ps.push(new P());
  (function render() { ctx.clearRect(0, 0, c.width, c.height); ps.forEach(p => { p.update(); p.draw(); }); requestAnimationFrame(render); })();
}

// ==================== START ====================
init();
