/**
 * ═══════════════════════════════════════════════════════════════
 * TECH CLASS CLUE SYSTEM — script.js (v2 — improved)
 * Changes:
 *  - Fixed: access code is now truly tied to the email it was generated for
 *  - Fixed: "(ยังไม่มีคำใบ้)" shows a friendly "coming soon" message
 *  - Fixed: clue URL is hidden — only shows OPEN LINK button, not raw URL in text
 *  - Added: Skip typing animation (tap/click clue box or press Space/Enter)
 *  - Added: visit history stored in localStorage (per studentId)
 *  - Added: Web Share API button on mobile
 *  - Added: Theme toggle (neon-blue / warm-amber / matrix-green)
 *  - Improved: sound toggle hidden on touch-only devices
 * ═══════════════════════════════════════════════════════════════
 */

/* ──────────────────────────────────────────────────────────────
   SECTION 1 · DATA LAYER
   ────────────────────────────────────────────────────────────── */
function _enc(s) {
  return btoa(unescape(encodeURIComponent(s)));
}
function _dec(s) {
  try { return decodeURIComponent(escape(atob(s))); } catch { return ''; }
}

// ── RAW CLUES ────────────────────────────────────────────────
const _rawData = [
  [1, '37906', 'วัชสัณห์ วชิรพันธุ์', '—•— —  —•—•'],
  [2, '37913', 'ณภัทร เลาหโสภณ', 'เเว่น'],
  [3, '37948', 'ชาลี สิริกชกร', 'เก่งฟิสิกส์'],
  [4, '37949', 'วุฒิภัทร พุ่มแจ้ง', 'หลังมอเซอร์กิต'],
  [5, '38122', 'ธนภัทร เผือกวัฒนะ', 'นาฬิกา'],
  [6, '38156', 'ศรุต สหวิชญกุล', 'เลขคู่'],
  [7, '38162', 'ธนวัตน์ มงคลศิลป์', 'ตกคณิตT_T'],
  [8, '38164', 'ธีรโชติ รุ่งเรือง', 'ชาไทย'],
  [9, '38202', 'ธีร์ธวัช ขุนไกรวงษ์', '10+20+10+20+7'],
  [10, '38209', 'ภัทรพัฒน์ หลีกภัย', 'เป็นแผลตามตัว'],
  [11, '38210', 'พุฒิเมธ จันทร์ชู', 'รู้จักเดี๋ยวรักเอง'],
  [12, '38211', 'วชิรวิทย์ พิบูลย์สวัสดิ์', 'รู้จักเดี๋ยวรักเอง'],
  [13, '38241', 'ธัชกร ตรีเมธา', 'พี่มีเเฟนเเล้ว'],
  [14, '38252', 'วสุรมย์ บุญประกอบ', 'เด่นพอตัว'],
  [15, '38278', 'ชานนท์ ไม้จันทร์', 'ตัวแค่นี้🤏'],
  [16, '38320', 'ธนภัทร บุญโสม', '67'],
  [17, '38330', 'วชิรวิทย์ บุญประเทือง', 'ทานตะวัน'],
  [18, '38334', 'อธินันท์ ถนอมทรัพย์', 'oaawz://kvjz.nvvnsl.jvt/kvjbtlua/k/14MIQx79qDxpEFa3UvHb1-vWx1b2hfx9qKPmYmYKP-Rd/lkpa?bzw=zohypun__NOTE__ถอดรหัส Caesar Cipher (Shift ±7) แล้วนำไปเปิดในเบราว์เซอร์เพื่อเข้าถึงลิงก์'],
  [19, '39712', 'ภูเมศ จิตรอารี', 'โก๋'],
  [20, '40018', 'พยนต์ธร เกิดจั่น', 'โยกๆ'],
  [21, '40024', 'จิรพัส รุ่งทิวาพรชัย', 'ดอกไม้'],
  [22, '40027', 'ธานบุญ งามธุระ', 'ขนมปากิม'],
  [23, '40029', 'สุเมษ อูปาทยาย', 'เสพยาดม'],
  [24, '40068', 'ธนวัฒน์ ทองมหา', 'อยู่ในน้ำเยอะๆ'],
  [25, '37969', 'บุษกร วันทอง', 'ทรงเยอะ'],
  [26, '37972', 'พิชญาพร เจนจบเขต', 'ไวนิล'],
  [27, '38180', 'ทิฆัมพร จงศรีวัฒนพร', 'มีแผลเป็นอยู่ที่ข้อศอก 2 ข้าง'],
  [28, '38183', 'ปัทมาพร เวียงเกตุ', 'เคยใส่แว่น'],
  [29, '38192', 'สรัลชนา ณ สงขลา', 'โทรศัพท์เท่สุดแอ็คสุดในห้อง'],
  [30, '38193', 'สุฑาวัลย์ สิทธิบวรสกุล', 'ฟีฟายเวทใหญ่สุด'],
  [31, '38220', 'ฐิติรัตน์ นพนราทิพย์', 'สัปดาห์คณิตศาสตร์'],
  [32, '38259', 'ญาณิศา รักร้อย', 'เล่นดนตรีเก่ง(มั้ง)'],
  [33, '38306', 'บงกชชมพู โสภะ', 'เลขคู่'],
  [34, '38335', 'กฤชอร จันทชำนิ', 'หกสิบเจ็ด'],
  [35, '38347', 'ปันธิตา อารมย์อุ่น', 'โดนัท'],
  [36, '38351', 'วาทิณี สีรุ่ง', 'ดื่มคริสตัล'],
  [37, '40019', 'ภัทร์ฐิตา อภิโชตินวนันท์', 'หน้าตึงไม่พัก'],
  [38, '40033', 'วิชญาพร อุ่นใจ', 'ไม่มีตัง'],
  [39, '40070', 'แพรวา ปานอุทัย', 'รุ่นใหญ่'],
  [40, '40089', 'โยศิญา ช้างแจ้ง', 'สร้อย'],
];

const _clueOverrides = new Map([
  [1, '—•— —  —•—•'],
  [2, 'เเว่น'],
  [3, 'เก่งฟิสิกส์'],
  [4, 'หลังมอเซอร์กิต'],
  [5, 'นาฬิกา'],
  [6, 'เลข"คู่"'],
  [7, 'ตกคณิตT_T'],
  [8, 'ชาไทย'],
  [9, '10+20+10+20+7'],
  [10, 'เป็นแผลตามตัว'],
  [11, 'รู้จักเดี๋ยวรักเอง'],
  [12, 'รู้จักเดี๋ยวรักเอง'],
  [13, 'พี่มีเเฟนเเล้ว'],
  [14, 'เด่นพอตัว'],
  [15, 'ตัวแค่นี้🤏'],
  [16, '67'],
  [17, 'ทานตะวัน'],
  [18, 'oaawz://kvjz.nvvnsl.jvt/kvjbtlua/k/14MIQx79qDxpEFa3UvHb1-vWx1b2hfx9qKPmYmYKP-Rd/lkpa?bzw=zohypun__NOTE__ถอดรหัส Caesar Cipher (Shift ±7) แล้วนำไปเปิดในเบราว์เซอร์เพื่อเข้าถึงลิงก์'],
  [19, 'โก๋'],
  [20, 'โยกๆ'],
  [21, 'ดอกไมั'],
  [22, 'ขนมปากิม'],
  [23, 'เสพยาดม'],
  [24, 'อยู่ในน้ำเยอะๆ'],
  [25, 'ทรงเยอะ'],
  [26, 'ไวนิล'],
  [27, 'มีแผลเป็นอยู่ที่ข้อศอก 2 ข้าง'],
  [28, 'เคยใส่เเว่น'],
  [29, 'โทรศัพท์เท่สุดเเอ็คสุดในห้อง'],
  [30, 'ฟีฟายเวทใหญ่สุด'],
  [31, 'สัปดาห์คณิตศาสตร์'],
  [32, 'เล่นดนตรีเก่ง(มั้ง)'],
  [33, 'เลขคู่'],
  [34, 'หกสิบเจ็ด'],
  [35, 'โดนัท'],
  [36, 'ดื่มคริสตัล'],
  [37, 'หน้าตึงไม่พัก'],
  [38, 'ไม่มีตัง'],
  [39, 'รุ่นใหญ่'],
  [40, 'สร้อย']
]);

// Build encoded lookup
const _store = (() => {
  const m = new Map();
  for (const [num, id, name, clue] of _rawData) {
    const k1 = _enc(id.slice(0, 2));
    const k2 = _enc(id.slice(2));
    const sourceClue = _clueOverrides.has(num) ? _clueOverrides.get(num) : clue;
    const clueVal = sourceClue === null ? '__PENDING__' : sourceClue;
    const v = _enc(`${num}|${id}|${name}|${clueVal}`);
    m.set(k1 + '.' + k2, v);
  }
  return m;
})();

function _lookup(inputId) {
  const id = inputId.trim();
  if (!id || id.length < 4) return null;
  const k1 = _enc(id.slice(0, 2));
  const k2 = _enc(id.slice(2));
  const encoded = _store.get(k1 + '.' + k2);
  if (!encoded) return null;
  const parts = _dec(encoded).split('|');
  if (parts.length < 4) return null;
  return {
    number: parseInt(parts[0], 10),
    id: parts[1],
    name: parts[2],
    clue: parts.slice(3).join('|'),
    pending: parts.slice(3).join('|') === '__PENDING__',
  };
}

/* ──────────────────────────────────────────────────────────────
   SECTION 2 · ANTI-INSPECT
   ────────────────────────────────────────────────────────────── */
(function _protect() {
  document.addEventListener('contextmenu', e => e.preventDefault());
  let _devOpen = false;
  const _threshold = 200;
  setInterval(() => {
    const t0 = performance.now();
    // eslint-disable-next-line no-debugger
    debugger;
    if (performance.now() - t0 > _threshold) {
      if (!_devOpen) {
        _devOpen = true;
        document.body.style.filter = 'blur(8px)';
        const _warn = document.createElement('div');
        _warn.id = 'devwarn';
        _warn.style.cssText = `
          position:fixed;inset:0;z-index:99999;
          display:flex;align-items:center;justify-content:center;
          background:rgba(2,8,18,0.96);
          font-family:monospace;font-size:1rem;color:#ff3a5c;
          text-align:center;padding:2rem;
        `;
        _warn.innerHTML = `
          <div>
            <div style="font-size:2rem;margin-bottom:1rem;">⚠</div>
            <div style="font-family:'Orbitron',monospace;letter-spacing:.2em;font-size:.9rem">
              UNAUTHORIZED ACCESS DETECTED
            </div>
            <div style="margin-top:.5rem;color:#aaa;font-size:.8rem">
              Please close Developer Tools and refresh.
            </div>
          </div>`;
        document.body.appendChild(_warn);
      }
    } else if (_devOpen) {
      _devOpen = false;
      document.body.style.filter = '';
      const w = document.getElementById('devwarn');
      if (w) w.remove();
    }
  }, 1000);

  document.addEventListener('keydown', e => {
    if (e.key === 'F12') { e.preventDefault(); return false; }
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i', 'j', 'c', 'I', 'J', 'C'].includes(e.key)) {
      e.preventDefault(); return false;
    }
    if ((e.ctrlKey || e.metaKey) && (e.key === 'u' || e.key === 'U')) {
      e.preventDefault(); return false;
    }
  });
})();

/* ──────────────────────────────────────────────────────────────
   SECTION 3 · CANVAS BACKGROUND
   ────────────────────────────────────────────────────────────── */
(function _initCanvas() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  if (window.matchMedia('(max-width: 700px), (prefers-reduced-motion: reduce)').matches) {
    canvas.remove();
    return;
  }
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];
  const COLORS = ['#7eb8ff', '#99eedd', '#d966ff', '#ff7ec8', '#ffaacc', '#b899ff'];
  const PARTICLE_COUNT = Math.min(window.innerWidth < 600 ? 40 : 80, 80);

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : -10;
      this.r = Math.random() * 1.5 + 0.5;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = Math.random() * 0.6 + 0.2;
      this.col = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.alpha = Math.random() * 0.5 + 0.2;
      this.life = 0;
      this.maxLife = Math.random() * 300 + 200;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life++;
      if (this.y > H + 10 || this.life > this.maxLife) this.reset(false);
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha * (1 - this.life / this.maxLife);
      ctx.fillStyle = this.col;
      ctx.shadowColor = this.col;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawBackground() {
    const grad = ctx.createRadialGradient(W / 2, H * 0.4, 0, W / 2, H / 2, Math.max(W, H) * 0.7);
    grad.addColorStop(0, 'rgba(8,4,20,1)');
    grad.addColorStop(0.5, 'rgba(12,5,25,1)');
    grad.addColorStop(1, 'rgba(8,5,15,1)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  }

  function drawNebula(t) {
    const blobs = [
      { x: W * 0.2, y: H * 0.3, r: W * 0.3, col: 'rgba(126,184,255,0.05)' },
      { x: W * 0.8, y: H * 0.7, r: W * 0.35, col: 'rgba(255,126,200,0.05)' },
      { x: W * 0.5, y: H * 0.5, r: W * 0.4, col: 'rgba(185,100,255,0.04)' },
    ];
    for (const b of blobs) {
      const pulse = 1 + 0.04 * Math.sin(t * 0.001 + b.x);
      const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * pulse);
      g.addColorStop(0, b.col);
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * pulse, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop(t) {
    requestAnimationFrame(loop);
    drawBackground();
    drawNebula(t);
    for (const p of particles) { p.update(); p.draw(); }
  }

  resize();
  particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());
  loop(0);
  window.addEventListener('resize', resize);
})();

/* ──────────────────────────────────────────────────────────────
   SECTION 4 · CUSTOM CURSOR
   ────────────────────────────────────────────────────────────── */
(function _initCursor() {
  const cursor = document.getElementById('cursorGlow');
  if (cursor) cursor.remove();
  return;

  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
  document.addEventListener('mouseover', e => {
    if (e.target.closest('button, a, input, [data-hover]'))
      cursor.classList.add('cursor-hover');
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest('button, a, input, [data-hover]'))
      cursor.classList.remove('cursor-hover');
  });
})();

/* ──────────────────────────────────────────────────────────────
   SECTION 5 · SOUND EFFECTS
   ────────────────────────────────────────────────────────────── */
const _audio = (() => {
  let ctx;
  let bgm = null, bgmGain = null;
  let enabled = false;
  const isTouch = window.matchMedia('(hover: none)').matches;

  function _getCtx() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    return ctx;
  }
  function beep(freq = 880, dur = 0.07, type = 'sine', vol = 0.08) {
    try {
      const ac = _getCtx();
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.connect(g); g.connect(ac.destination);
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ac.currentTime);
      g.gain.setValueAtTime(vol, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
      osc.start(ac.currentTime);
      osc.stop(ac.currentTime + dur);
    } catch { }
  }
  function startBgm() {
    try {
      const ac = _getCtx();
      if (bgm) return;
      bgm = ac.createOscillator();
      bgmGain = ac.createGain();
      const filter = ac.createBiquadFilter();
      bgm.type = 'sawtooth';
      bgm.frequency.setValueAtTime(55, ac.currentTime);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, ac.currentTime);
      bgmGain.gain.setValueAtTime(0.0001, ac.currentTime);
      bgm.connect(filter); filter.connect(bgmGain); bgmGain.connect(ac.destination);
      bgm.start();
      bgmGain.gain.exponentialRampToValueAtTime(0.018, ac.currentTime + 0.9);
    } catch { }
  }
  function stopBgm() {
    try {
      if (!bgm || !ctx) return;
      bgmGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
      setTimeout(() => { try { bgm.stop(); } catch { } bgm = null; bgmGain = null; }, 420);
    } catch { }
  }

  // Hide sound toggle on pure touch devices
  const soundBtn = document.getElementById('soundToggle');
  if (isTouch && soundBtn) soundBtn.style.display = 'none';

  return {
    click: () => { if (enabled) beep(1200, 0.06, 'square', 0.06); },
    success: () => { if (!enabled) return; beep(660, 0.1, 'sine', 0.08); setTimeout(() => beep(880, 0.12, 'sine', 0.06), 80); },
    error: () => { if (enabled) beep(200, 0.18, 'sawtooth', 0.06); },
    tick: () => { if (enabled) beep(420, 0.08, 'triangle', 0.05); },
    enable: () => { enabled = true; startBgm(); },
    toggle: () => { enabled = !enabled; enabled ? startBgm() : stopBgm(); return enabled; },
    isEnabled: () => enabled,
  };
})();

/* ──────────────────────────────────────────────────────────────
   SECTION 5b · THEME TOGGLE
   ────────────────────────────────────────────────────────────── */
(function _initTheme() {
  const themes = [
    { name: 'NEON BLUE', cls: '' },
    { name: 'AMBER', cls: 'theme-amber' },
    { name: 'MATRIX', cls: 'theme-matrix' },
  ];
  let current = parseInt(localStorage.getItem('clueTheme') || '0', 10);

  function applyTheme(idx) {
    document.body.className = document.body.className
      .replace(/theme-\w+/g, '').trim();
    if (themes[idx].cls) document.body.classList.add(themes[idx].cls);
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = themes[idx].name;
  }

  applyTheme(current);

  const btn = document.getElementById('themeToggle');
  if (btn) {
    btn.addEventListener('click', () => {
      current = (current + 1) % themes.length;
      localStorage.setItem('clueTheme', current);
      applyTheme(current);
      _audio.click();
    });
  }
})();

/* ──────────────────────────────────────────────────────────────
   SECTION 6 · PAGE NAVIGATION
   ────────────────────────────────────────────────────────────── */
const pages = {
  welcome: document.getElementById('page-welcome'),
  verify: document.getElementById('page-verify'),
  clue: document.getElementById('page-clue'),
  quiz: document.getElementById('page-quiz'),
  quizgate: document.getElementById('page-quizgate'),
};

const soundToggle = document.getElementById('soundToggle');
const soundIcon = document.getElementById('soundIcon');
if (soundToggle && soundIcon) {
  soundToggle.addEventListener('click', () => {
    const enabled = _audio.toggle();
    soundToggle.classList.toggle('active', enabled);
    soundIcon.textContent = enabled ? 'SOUND ON' : 'SOUND OFF';
    if (enabled) _audio.success();
  });
}

function showPage(to, from) {
  const fromEl = from ? pages[from] : document.querySelector('.page.active');
  const toEl = pages[to];
  if (!toEl) return;

  if (fromEl && fromEl !== toEl) {
    fromEl.classList.remove('active');
    fromEl.style.pointerEvents = 'none';
    fromEl.style.opacity = '0';
  }
  Object.values(pages).forEach(page => {
    if (page !== toEl) {
      page.classList.remove('active');
      page.style.pointerEvents = 'none';
      page.style.opacity = '0';
    }
  });
  toEl.classList.add('active');
  toEl.style.pointerEvents = 'all';
  toEl.style.opacity = '1';
}

function runCinematicLoader(done) {
  const loader = document.getElementById('cinematicLoader');
  const bar = document.getElementById('loaderBar');
  const subtitle = document.getElementById('loaderSubtitle');
  if (!loader || !bar || !subtitle) { done(); return; }

  const steps = [
    ['Booting secure channel...', 18],
    ['Generating encrypted session...', 42],
    ['Syncing identity gateway...', 68],
    ['Ready for verification.', 100],
  ];
  loader.classList.add('show');
  bar.style.width = '0%';
  steps.forEach(([text, width], index) => {
    setTimeout(() => {
      subtitle.textContent = text;
      bar.style.width = width + '%';
      _audio.tick();
    }, index * 430);
  });
  setTimeout(() => {
    loader.classList.remove('show');
    done();
  }, 1900);
}

function runCountdown(done) {
  const overlay = document.getElementById('countdownOverlay');
  const number = document.getElementById('countdownNumber');
  if (!overlay || !number) { done(); return; }

  let count = 3;
  overlay.classList.add('show');
  number.textContent = count;
  _audio.tick();
  const timer = setInterval(() => {
    count--;
    if (count > 0) {
      number.classList.add('tick');
      void number.offsetWidth;
      number.classList.remove('tick');
      number.textContent = count;
      _audio.tick();
      return;
    }
    clearInterval(timer);
    number.textContent = 'GO';
    _audio.success();
    setTimeout(() => {
      overlay.classList.remove('show');
      done();
    }, 620);
  }, 880);
}

/* ──────────────────────────────────────────────────────────────
   SECTION 7 · WELCOME PAGE
   ────────────────────────────────────────────────────────────── */
document.getElementById('btnEnter').addEventListener('click', () => {
  _audio.enable();
  if (soundToggle && soundIcon) {
    soundToggle.classList.add('active');
    soundIcon.textContent = 'SOUND ON';
  }
  _audio.click();
  runCinematicLoader(() => {
    showPage('verify', 'welcome');
    if (emailEl) { emailEl.value = ''; emailEl.focus(); }
    if (inputEl) inputEl.value = '';
    resetAccessCode();
    resetInputState();
  });
});

/* ──────────────────────────────────────────────────────────────
   SECTION 8 · VERIFY PAGE
   ────────────────────────────────────────────────────────────── */
const inputEl = document.getElementById('studentIdInput');
const inputWrapper = document.getElementById('inputWrapper');
const btnSearch = document.getElementById('btnSearch');
const errorPopup = document.getElementById('errorPopup');
const emailEl = document.getElementById('emailInput');
const emailWrapper = document.getElementById('emailWrapper');
const passwordEl = document.getElementById('passwordInput');
const passwordWrapper = document.getElementById('passwordWrapper');
const btnGenerateCode = document.getElementById('btnGenerateCode');
const accessCodePanel = document.getElementById('accessCodePanel');
const accessCodeValue = document.getElementById('accessCodeValue');
let errorTimer = null;
let activeAccessCode = '';
let activeEmail = '';

const usedCodes = new Set(JSON.parse(localStorage.getItem('clueUsedCodes') || '[]'));
function saveUsedCodes() {
  localStorage.setItem('clueUsedCodes', JSON.stringify([...usedCodes].slice(-800)));
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function makeAccessCode(email) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  let attempts = 0;
  do {
    const bytes = new Uint8Array(6);
    crypto.getRandomValues(bytes);
    code = Array.from(bytes, b => chars[b % chars.length]).join('');
    attempts++;
  } while (usedCodes.has(code) && attempts < 50);
  usedCodes.add(code);
  saveUsedCodes();
  // ✅ FIX: Tie code to the exact email — store both together
  activeAccessCode = code;
  activeEmail = email.trim().toLowerCase();
  return code;
}

function resetAccessCode() {
  activeAccessCode = '';
  activeEmail = '';
  if (passwordEl) passwordEl.value = '';
  if (accessCodeValue) accessCodeValue.textContent = '-----';
  if (accessCodePanel) accessCodePanel.classList.remove('ready');
}

document.getElementById('btnBack').addEventListener('click', () => {
  _audio.click();
  showPage('welcome', 'verify');
  hideError();
});

emailEl.addEventListener('input', () => {
  emailWrapper.classList.remove('error');
  // ✅ FIX: Reset code whenever email changes — old code no longer valid
  resetAccessCode();
});
emailEl.addEventListener('keydown', e => {
  if (e.key === 'Enter') generateAccessCode();
});
passwordEl.addEventListener('input', () => {
  passwordEl.value = passwordEl.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
  passwordWrapper.classList.remove('error');
});
passwordEl.addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('btnSearch').click();
});
btnGenerateCode.addEventListener('click', () => {
  _audio.click();
  generateAccessCode();
});

function generateAccessCode() {
  const email = emailEl.value.trim();
  if (!isValidEmail(email)) {
    _audio.error();
    shakeInput(emailWrapper);
    showError('EMAIL REQUIRED', 'กรุณากรอกอีเมลให้ถูกต้องก่อนรับรหัสผ่าน');
    return;
  }
  btnGenerateCode.disabled = true;
  btnGenerateCode.querySelector('span').textContent = 'GENERATING...';
  setTimeout(() => {
    const code = makeAccessCode(email);
    accessCodeValue.textContent = code;
    accessCodePanel.classList.add('ready');
    passwordEl.value = code;
    passwordEl.focus();
    btnGenerateCode.disabled = false;
    btnGenerateCode.querySelector('span').textContent = 'GENERATE ACCESS CODE';
    _audio.success();
  }, 620);
}

inputEl.addEventListener('input', () => {
  inputEl.value = inputEl.value.replace(/[^0-9]/g, '');
  inputWrapper.classList.remove('error');
});
inputEl.addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('btnSearch').click();
});

btnSearch.addEventListener('click', () => { _audio.click(); handleSearch(); });

function handleSearch() {
  const id = inputEl.value.trim();
  const email = emailEl.value.trim().toLowerCase();
  const password = passwordEl.value.trim().toUpperCase();

  if (!isValidEmail(email)) {
    _audio.error();
    shakeInput(emailWrapper);
    showError('EMAIL REQUIRED', 'กรุณากรอกอีเมลให้ถูกต้องก่อนค้นหาคำใบ้');
    return;
  }
  // ✅ FIX: Verify email matches the one used to generate the code
  if (!activeAccessCode || email !== activeEmail) {
    _audio.error();
    shakeInput(passwordWrapper);
    showError('EMAIL MISMATCH', 'อีเมลไม่ตรงกับที่ใช้รับรหัส กรุณากด Generate Access Code อีกครั้ง');
    return;
  }
  if (password !== activeAccessCode) {
    _audio.error();
    shakeInput(passwordWrapper);
    showError('INVALID ACCESS CODE', 'กรุณากดรับรหัสผ่านใหม่ แล้วใส่รหัสล่าสุดที่ระบบสร้างให้');
    return;
  }
  if (!id) { shakeInput(inputWrapper); return; }

  btnSearch.classList.add('loading');
  btnSearch.disabled = true;
  hideError();

  setTimeout(() => {
    const record = _lookup(id);
    btnSearch.classList.remove('loading');
    btnSearch.disabled = false;

    if (record) {
      _audio.success();
      runCountdown(() => {
        if (typeof _startGate === 'function' && activeEmail !== _PRESIDENT_EMAIL) {
          _startGate(() => showClue(record));
        } else {
          showClue(record);
        }
      });
    } else {
      _audio.error();
      shakeInput(inputWrapper);
      showError();
    }
  }, 900 + Math.random() * 400);
}

function shakeInput(target = inputWrapper) {
  target.classList.remove('error');
  void target.offsetWidth;
  target.classList.add('error');
  setTimeout(() => target.classList.remove('error'), 500);
}

function resetInputState() {
  inputWrapper.classList.remove('error');
  emailWrapper.classList.remove('error');
  passwordWrapper.classList.remove('error');
  btnSearch.classList.remove('loading');
  btnSearch.disabled = false;
}

function showError(title = 'ACCESS DENIED', message = 'ไม่พบข้อมูลของคุณ<br/><small>กรุณาตรวจสอบเลขประจำตัวอีกครั้ง</small>') {
  const titleEl = errorPopup.querySelector('.error-title');
  const msgEl = errorPopup.querySelector('.error-msg');
  if (titleEl) titleEl.textContent = title;
  if (msgEl) msgEl.innerHTML = message;
  const prog = errorPopup.querySelector('.error-progress');
  if (prog) {
    prog.style.animation = 'none';
    void prog.offsetWidth;
    prog.style.animation = 'errorProgress 3s linear forwards';
  }
  errorPopup.classList.add('show');
  clearTimeout(errorTimer);
  errorTimer = setTimeout(hideError, 3200);
}
function hideError() {
  errorPopup.classList.remove('show');
  clearTimeout(errorTimer);
}
document.getElementById('errorClose').addEventListener('click', hideError);

/* ──────────────────────────────────────────────────────────────
   SECTION 8b · VISIT HISTORY
   ────────────────────────────────────────────────────────────── */
function getHistory() {
  try { return JSON.parse(localStorage.getItem('clueHistory') || '{}'); } catch { return {}; }
}
function saveVisit(record) {
  const history = getHistory();
  const key = activeEmail;
  if (!key) return;
  history[key] = { name: record.name, ts: Date.now(), count: (history[key]?.count || 0) + 1 };
  localStorage.setItem('clueHistory', JSON.stringify(history));
}
function getVisitInfo() {
  const h = getHistory();
  const key = activeEmail;
  if (!key) return null;
  return h[key] || null;
}

/* ──────────────────────────────────────────────────────────────
   SECTION 9 · CLUE PAGE
   ────────────────────────────────────────────────────────────── */
let _typingTimer = null;
let _typingActive = false;
let _typingDone = false;
let _currentClueText = '';
let _currentClueUrl = '';
let _currentClueNote = '';
let _currentCluePending = false;
let _currentRecordNumber = null;

const _answerKeyByJunior = new Map([
  [37, ['พี่วิน (1)']],
  [35, ['พี่ซัน']],
  [38, ['พี่ภูมิ']],
  [5, ['พี่เบ็น']],
  [11, ['พี่ภีม']],
  [25, ['พี่เดล']],
  [16, ['พี่พัด']],
  [19, ['พี่อาร์ม']],
  [9, ['พี่หยุง']],
  [6, ['พี่คิว']],
  [1, ['พี่วิน (12)']],
  [4, ['พี่ชิ']],
  [30, ['พี่ลุค']],
  [17, ['พี่ปุ้ง']],
  [40, ['พี่การ์ตูน']],
  [12, ['พี่ซีน']],
  [2, ['พี่แม็ก', 'พี่เเม็ก']],
  [13, ['ปกป้อง', 'พี่ปกป้อง']],
  [24, ['พี่สบายดี']],
  [36, ['พี่อั้ม']],
  [33, ['พี่ที']],
  [32, ['พี่ซันเป่า']],
  [3, ['พี่ซันเป่า']],
  [14, ['พี่ไนท์']],
  [34, ['พี่ลาส']],
  [28, ['พี่ปูเล']],
  [26, ['พี่กัน']],
  [18, ['พี่เฟส']],
  [29, ['พี่กัสใจ๋']],
  [20, ['พี่เปาเปา']],
  [22, ['พี่โต้']],
  [23, ['พี่โม']],
  [39, ['พี่เทค']],
  [27, ['พี่เนย (34)']],
  [7, ['พี่ลีน่า']],
  [8, ['พี่ธิชา']],
  [21, ['พี่นุ่น']],
  [31, ['พี่วุ้นเส้น']],
  [15, ['พี่เนย (39)']],
  [10, ['พี่พีค']]
]);

const _aiTeaseLines = [
  'ระบบรับคำตอบแล้ว แต่ระบบกำลังทำหน้าเหมือนรู้มากกว่าที่พูด',
  'น่าสนใจนะ เหมือนจะใกล้ แต่คำว่าใกล้นี่กว้างเท่าทางช้างเผือกเลย',
  'คำตอบนี้มีพลังมาก พลังแบบทำให้ระบบต้องขอจิบชาแล้วคิดต่อ',
  'อืม... ถ้าเป็นหนังสืบสวน ตอนนี้เพลงประกอบน่าจะดังขึ้นแบบน่าสงสัย',
  'ระบบไม่เฉลยหรอก แต่จะบอกว่าเธอกำลังเดินอยู่บนเส้นทางที่ดูมั่นใจมาก',
  'คำตอบถูกส่งเข้าห้องประชุมลับแล้ว ผลคือทุกคนเงียบแบบมีพิรุธ',
  'มีความเป็นไปได้อยู่ประมาณหนึ่ง ซึ่งหนึ่งนั้นอาจจะหนึ่งนิดเดียวหรือหนึ่งเยอะก็ได้',
  'เดาได้มีสไตล์มาก ระบบขอปรบมือแบบไม่ระบุเหตุผล',
  'คำตอบนี้ทำให้เรดาร์กระพริบ แต่ไม่บอกนะว่ากระพริบเพราะอะไร',
  'เกือบจะพูดอะไรบางอย่างแล้ว แต่ความลับเดินมาปิดปากระบบทันพอดี',
  'ถ้าใจบอกว่าใช่ ก็ให้ใจรับผิดชอบต่อความมั่นใจครั้งนี้เองนะ',
  'ระบบตรวจแล้วพบว่า... เธอควรลองทำหน้าลึกลับใส่เพื่อนสักหนึ่งครั้ง',
  'คำตอบนี้ไม่ธรรมดา แต่คำว่าไม่ธรรมดาไม่ได้แปลว่าอะไรทั้งนั้น แสบไหมล่ะ',
  'สมองระบบหมุนหนึ่งรอบ แล้วตัดสินใจว่ายังไม่ควรทำให้ชีวิตง่ายขึ้น',
  'นี่แหละเสน่ห์ของการเดา มั่นใจได้เต็มที่โดยไม่ต้องมีหลักฐานมากวนใจ'
];

const _freshTeaseLines = [
  'อุ๊ย เดาแบบมั่นใจเหมือนเห็นโพย แต่ระบบขอทำหน้ามึนก่อนนะ',
  'คำตอบนี้ทรงดีมาก ดีจนระบบต้องถามว่าเอาความมั่นใจมาจากไหนก่อน',
  'แรงมากแม่ แต่แรงไปทางไหน ระบบยังไม่ขอระบุ เดี๋ยวเกมไม่สนุก',
  'อันนี้ตอบแบบคนมีของ หรือคนมีความหวัง ระบบแยกไม่ออกจริง ๆ',
  'โอ้โห กล้ามาก กล้าจนระบบเกือบเผลอหลุดยิ้ม',
  'คำตอบเข้าใกล้ความจริงไหมไม่รู้ แต่เข้าใกล้ความวุ่นวายแน่นอน',
  'ระบบเห็นแล้วอยากพูดคำว่า อืมมมมม แบบลากยาวให้หงุดหงิดเล่น',
  'เดาได้มีชั้นเชิง แต่ชั้นไหน ระบบยังไม่เปิดลิฟต์ให้',
  'คำตอบนี้ทำให้วงจรในระบบนั่งไขว่ห้างคิดอยู่',
  'มีแววมาก แววอะไรไม่บอก ให้ไปตีความเองแบบคนเท่',
  'ตอบมาแบบนี้ ระบบขอปรบมือเบา ๆ แต่ไม่บอกว่าปรบให้หรือปรบลา',
  'โอเค รับเรื่องแล้ว เดี๋ยวส่งเข้ากรุ๊ปแชตลับที่ไม่มีใครตอบ',
  'คำตอบนี้มีความน่าสงสัยในระดับที่ระบบต้องใส่แว่นกันแดดตอนกลางคืน',
  'ถ้ามั่นใจแล้วก็มั่นต่อไป อย่าให้ระบบมาทำลายความฝันง่าย ๆ',
  'อันนี้เหมือนจะใช่ แต่คำว่าเหมือนนี่แหละตัวปั่นประจำเรื่อง',
  'ระบบกำลังประมวลผลด้วยท่าทางนิ่ง ๆ แต่ในใจคือหัวเราะเบา ๆ',
  'เดาได้แสบอยู่ แต่แสบแบบพอทายาได้ ยังไม่เฉลยนะ',
  'คำตอบนี้ผ่านด่านความกล้าแล้ว ส่วนด่านความจริงขอปิดม่านไว้ก่อน',
  'โอ้ นี่คือคำตอบ หรือคือการโยนเหรียญแบบมีสไตล์',
  'ระบบอยากบอกมาก แต่ความลับสะกิดไหล่แล้วบอกว่า ใจเย็น',
  'ตอบแล้วหนึ่ง มั่นใจแล้วสอง ระบบปั่นกลับแล้วสาม',
  'เอาจริงนะ คำตอบนี้ทำให้ระบบต้องทำหน้าแบบรู้แต่ไม่พูด',
  'กลิ่นความมั่นใจแรงมาก แต่ระบบเปิดพัดลมไล่หลักฐานแล้ว',
  'อันนี้ไม่ธรรมดา แต่ธรรมดาของใครก็อีกเรื่อง',
  'คำตอบนี้มีออร่า ออร่าแบบทำให้เพื่อนข้าง ๆ เริ่มไม่ไว้ใจ',
  'ระบบขอบันทึกไว้ในแฟ้มชื่อ เดาแรงไว้ก่อนเดี๋ยวจริงเอง',
  'ว้าวมาก แต่ระบบจะว้าวแบบมีระยะห่างทางความลับ',
  'ตอบแบบนี้คือพร้อมรับแรงสั่นสะเทือนจากความไม่แน่นอนแล้วใช่ไหม',
  'ดี ๆ เดาต่อไป ระบบชอบเห็นคนมั่นใจแบบไม่มีสปอยล์',
  'คำตอบนี้เหมือนประตูที่ดูเปิด แต่จริง ๆ อาจเป็นวอลเปเปอร์',
  'มีทรง มีทาง มีความเสี่ยง และมีระบบที่ไม่ยอมเฉลย',
  'ถ้านี่คือการสืบสวน ตอนนี้ผู้กำกับสั่งซูมหน้าเธอแล้ว',
  'ระบบอ่านแล้วพูดในใจว่า น่าสนนะ แต่ปากบอกว่า ต่อไปค่ะ',
  'คำตอบนี้ไม่ได้แย่ แค่ยังไม่ทำให้ระบบใจอ่อน',
  'โอเคเลย ความมั่นใจเต็มสิบ ความเฉลยศูนย์เหมือนเดิม',
  'อันนี้เดาแบบไฟลุก แต่ระบบถือถังน้ำชื่อว่า ไม่บอก',
  'เกือบละมั้ง หรือไม่เกือบเลย อันนี้ระบบขอปั่นแบบมีมารยาท',
  'คำตอบนี้ทำให้ระบบต้องเอียงคอสามองศาแล้วทำเป็นคิดหนัก',
  'ตอบได้เฟี้ยว แต่เฟี้ยวไม่ได้แปลว่าฟันธงนะวัยรุ่น',
  'ระบบรับคำตอบแล้ว และจะเก็บไว้ในกล่องที่เขียนว่า อย่าเพิ่งดีใจ',
  'เหมือนจะมีอะไร แต่ก็เหมือนจะไม่มีอะไร โอเค งงต่อได้',
  'คำตอบนี้ส่งแรงสั่นสะเทือนถึงดาวเทียม แต่เฉลยยังไม่ถึงเธอ',
  'ขออนุญาตไม่ตอบตรง ๆ เพราะความวุ่นวายคือหัวใจของเกม',
  'เดาแบบนี้เพื่อนข้าง ๆ ต้องเริ่มหรี่ตามองแล้วนะ',
  'ระบบขอให้คะแนนความกล้าเต็ม ส่วนความถูกต้องขอทำเป็นเน็ตหลุด',
  'นี่คือคำตอบที่ทำให้ระบบอยากพูดว่า เอ๊ะ แต่พูดแค่นี้พอ',
  'มีความเป็นไปได้แบบปริศนาในซองขนม ไม่มีใครรู้รสจนกว่าจะเปิด',
  'คำตอบนี้ดูจริงจังมาก จนระบบต้องปั่นกลับเพื่อความสมดุล',
  'ถ้าคำตอบนี้ถูก เธอก็เก่ง ถ้าไม่ถูก เธอก็ยังดูมั่นมากอยู่ดี',
  'ระบบขอทำตัวเป็นรุ่นพี่ลึกลับหนึ่งวัน ไม่เฉลย แต่ปั่นเต็มที่'
];
const _teaseStorageKey = 'clueTeaseLinesUsed:v2';

function normalizeGuessText(text) {
  return (text || '')
    .normalize('NFKC')
    .replace(/เเม/g, 'แม')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function resetGuessPanel(lock = false) {
  const panel = document.getElementById('guessPanel');
  const input = document.getElementById('guessInput');
  const response = document.getElementById('guessResponse');
  if (panel) panel.classList.toggle('is-locked', lock);
  if (input) {
    input.value = '';
    input.disabled = lock;
  }
  if (response) response.textContent = '';
}

function getRandomTeaseLine() {
  let used = [];
  try {
    used = JSON.parse(sessionStorage.getItem(_teaseStorageKey) || '[]');
  } catch {
    used = [];
  }

  if (!Array.isArray(used) || used.length >= _freshTeaseLines.length) used = [];

  const usedSet = new Set(used);
  const available = _freshTeaseLines
    .map((_, index) => index)
    .filter(index => !usedSet.has(index));
  const picked = available[Math.floor(Math.random() * available.length)];
  used.push(picked);
  sessionStorage.setItem(_teaseStorageKey, JSON.stringify(used));
  return _freshTeaseLines[picked];
}

function handleGuessSubmit() {
  const input = document.getElementById('guessInput');
  const response = document.getElementById('guessResponse');
  if (!input || !response || _currentCluePending) return;

  const guess = normalizeGuessText(input.value);
  if (!guess) {
    response.textContent = 'ช่องว่างก็เป็นคำตอบได้ แต่ระบบขอทำเป็นไม่เข้าใจไว้ก่อน';
    _audio.error();
    return;
  }

  const accepted = (_answerKeyByJunior.get(Number(_currentRecordNumber)) || []).map(normalizeGuessText);
  const matched = accepted.includes(guess);
  response.textContent = getRandomTeaseLine();
  matched ? _audio.success() : _audio.click();
}

/* ── QUIZ BANK — ฟังก์ชันเอกซ์โพเนนเชียล & ค่าสัมบูรณ์ (ม.4) ── */
/* โจทย์ถูกออกแบบให้ไม่ซ้ำกันโดยใช้ seed จาก studentId เพื่อเลือกชุดที่ต่างกัน */
const _quizBank = [
  /* ── ฟังก์ชันเอกซ์โพเนนเชียล ── */
  { q: 'ค่าของ 2⁵ คือเท่าไหร่', options: ['16', '32', '64', '128'], answer: '32' },
  { q: 'ถ้า f(x) = 3ˣ แล้ว f(2) มีค่าเท่าไหร่', options: ['6', '8', '9', '27'], answer: '9' },
  { q: 'ฟังก์ชัน f(x) = 2ˣ ผ่านจุดใด', options: ['(0, 0)', '(0, 1)', '(1, 0)', '(−1, 2)'], answer: '(0, 1)' },
  { q: 'ค่าของ 4⁻² คือเท่าไหร่', options: ['−16', '1/16', '16', '−1/16'], answer: '1/16' },
  { q: 'ถ้า 2ˣ = 8 แล้ว x มีค่าเท่าไหร่', options: ['2', '3', '4', '6'], answer: '3' },
  { q: 'ฟังก์ชัน f(x) = (1/2)ˣ เป็นฟังก์ชันแบบใด', options: ['เพิ่มขึ้น', 'ลดลง', 'คงที่', 'เป็นวงกลม'], answer: 'ลดลง' },
  { q: 'ค่าของ 5⁰ คือเท่าไหร่', options: ['0', '5', '1', '−1'], answer: '1' },
  { q: 'ถ้า aˣ > 1 เมื่อ x > 0 แสดงว่า a มีค่าอยู่ในช่วงใด', options: ['0 < a < 1', 'a > 1', 'a < 0', 'a = 1'], answer: 'a > 1' },
  { q: 'ค่าของ 3⁻¹ คือเท่าไหร่', options: ['3', '−3', '1/3', '−1/3'], answer: '1/3' },
  { q: 'ถ้า f(x) = 2ˣ แล้ว f(0) + f(1) มีค่าเท่าไหร่', options: ['2', '3', '4', '5'], answer: '3' },
  { q: 'ฐานของฟังก์ชันเอกซ์โพเนนเชียล f(x) = aˣ ต้องเป็นไปตามเงื่อนไขใด', options: ['a > 0 และ a ≠ 1', 'a > 1 เท่านั้น', 'a ≥ 0', 'a เป็นจำนวนจริงใดก็ได้'], answer: 'a > 0 และ a ≠ 1' },
  { q: 'ถ้า 3ˣ = 81 แล้ว x มีค่าเท่าไหร่', options: ['3', '4', '5', '6'], answer: '4' },
  { q: 'กราฟของ f(x) = 2ˣ มีเส้นกำกับในแนวนอน (Asymptote) ที่ใด', options: ['y = 1', 'y = 0', 'x = 0', 'x = 1'], answer: 'y = 0' },
  { q: 'ค่าของ (2³)² คือเท่าไหร่', options: ['32', '48', '64', '256'], answer: '64' },
  { q: 'ถ้า 5ˣ = 1/25 แล้ว x มีค่าเท่าไหร่', options: ['2', '−2', '1/2', '−1/2'], answer: '−2' },
  /* ── ฟังก์ชันค่าสัมบูรณ์ ── */
  { q: '|−8| มีค่าเท่าไหร่', options: ['−8', '8', '0', '64'], answer: '8' },
  { q: '|3 − 7| มีค่าเท่าไหร่', options: ['4', '−4', '10', '−10'], answer: '4' },
  { q: 'ถ้า |x| = 5 แล้ว x มีค่าเท่าไหร่', options: ['5 เท่านั้น', '−5 เท่านั้น', '5 หรือ −5', 'ไม่มีคำตอบ'], answer: '5 หรือ −5' },
  { q: '|−3| + |4| มีค่าเท่าไหร่', options: ['1', '7', '−7', '−1'], answer: '7' },
  { q: 'ถ้า |x − 2| = 3 แล้ว x มีค่าเป็นเท่าไหร่', options: ['5 เท่านั้น', '−1 เท่านั้น', '5 หรือ −1', '1 หรือ −5'], answer: '5 หรือ −1' },
  { q: 'f(x) = |x| มีค่าต่ำสุดเท่าไหร่', options: ['−∞', '0', '1', 'ไม่มีค่าต่ำสุด'], answer: '0' },
  { q: '|2x − 4| = 0 เมื่อ x มีค่าเท่าไหร่', options: ['0', '2', '4', '−2'], answer: '2' },
  { q: 'ค่าของ |−5 × 3| คือเท่าไหร่', options: ['−15', '15', '8', '−8'], answer: '15' },
  { q: 'ถ้า |x + 1| < 3 แล้วช่วงคำตอบของ x คือข้อใด', options: ['x > 2', '−4 < x < 2', 'x < −4 หรือ x > 2', '−2 < x < 4'], answer: '−4 < x < 2' },
  { q: 'กราฟของ y = |x| มีรูปร่างเป็นอย่างไร', options: ['เส้นตรง', 'พาราโบลา', 'รูปตัว V', 'วงกลม'], answer: 'รูปตัว V' },
  { q: '|x²| เมื่อ x เป็นจำนวนจริงใดๆ มีค่าเท่ากับข้อใด', options: ['x²', '−x²', '|x|²', 'ทั้ง x² และ |x|²'], answer: 'ทั้ง x² และ |x|²' },
  { q: 'ถ้า |2x + 1| = 7 แล้ว x มีค่าเท่าไหร่', options: ['3 หรือ −4', '4 หรือ −3', '3 หรือ 4', '−3 หรือ −4'], answer: '3 หรือ −4' },
  { q: 'สมการ |x| = −2 มีคำตอบหรือไม่', options: ['มีคำตอบคือ 2 และ −2', 'มีคำตอบคือ 2 เท่านั้น', 'ไม่มีคำตอบ', 'มีคำตอบคือ −2 เท่านั้น'], answer: 'ไม่มีคำตอบ' },
  { q: '|−6 ÷ 2| มีค่าเท่าไหร่', options: ['−3', '3', '12', '−12'], answer: '3' },
  { q: 'ฟังก์ชัน f(x) = |x − 3| มีค่าต่ำสุดที่ x เท่าไหร่', options: ['0', '3', '−3', 'ไม่มีค่าต่ำสุด'], answer: '3' },
  { q: 'ค่าของ |−10| − |−4| คือเท่าไหร่', options: ['6', '−6', '14', '−14'], answer: '6' },
];
let _quizState = null;

function shuffleItems(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function secondClueKey() {
  const email = (activeEmail || emailEl?.value || '').trim().toLowerCase();
  return `clueSecondUnlockedEmail:${email || 'unknown'}`;
}

// คำใบ้ 3 — จำผลลัพธ์ด้วยอีเมล เหมือนคำใบ้ 2
function thirdClueKey() {
  const email = (activeEmail || emailEl?.value || '').trim().toLowerCase();
  return `clueThirdUnlockedEmail:${email || 'unknown'}`;
}
function saveThirdClueUnlocked() {
  try { localStorage.setItem(thirdClueKey(), '1'); } catch { }
}
function isThirdClueUnlocked() {
  try { return localStorage.getItem(thirdClueKey()) === '1'; } catch { return false; }
}

function showSecondCluePanel() {
  hideQuizUnlockPanel();
  const panel = document.getElementById('secondCluePanel');
  const text = document.getElementById('secondClueText');
  if (panel) panel.classList.remove('is-hidden');
  if (text) text.textContent = '\u0e1c\u0e48\u0e32\u0e19\u0e41\u0e25\u0e49\u0e27\u0e19\u0e30 \u0e40\u0e01\u0e48\u0e07\u0e2d\u0e22\u0e39\u0e48 \u0e41\u0e15\u0e48\u0e04\u0e33\u0e43\u0e1a\u0e49\u0e17\u0e35\u0e48\u0e2a\u0e2d\u0e07\u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e16\u0e39\u0e01\u0e40\u0e1e\u0e34\u0e48\u0e21\u0e43\u0e19\u0e23\u0e30\u0e1a\u0e1a';
  showLuckySignalGate();
}

function hideSecondCluePanel() {
  const panel = document.getElementById('secondCluePanel');
  if (panel) panel.classList.add('is-hidden');
}

function showQuizUnlockPanel() {
  const panel = document.getElementById('quizUnlockPanel');
  if (panel) panel.classList.remove('is-hidden');
}

function hideQuizUnlockPanel() {
  const panel = document.getElementById('quizUnlockPanel');
  if (panel) panel.classList.add('is-hidden');
}

function initSecondClueGate(record) {
  hideQuizUnlockPanel();
  hideSecondCluePanel();
  resetLuckySignalGate(record, false);
  if (!record || record.pending) return;
  if (localStorage.getItem(secondClueKey()) === '1') {
    showSecondCluePanel();
    return;
  }
  showQuizUnlockPanel();
}

function _seededShuffle(arr, seed) {
  // Deterministic Fisher-Yates using LCG seeded by studentId for unique-per-user questions
  let s = (seed || 1) >>> 0;
  function rand() { s = (1664525 * s + 1013904223) & 0xffffffff; return (s >>> 0) / 0xffffffff; }
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startQuizRound() {
  // ใช้ studentId เป็น seed — แต่ละคนได้โจทย์ชุดต่างกัน ไม่ซ้ำกัน
  const sid = Number(_currentRecordNumber) || 0;
  const seed = sid * 7919 + 31337;
  const shuffled = _seededShuffle(_quizBank, seed);
  _quizState = {
    index: 0,
    score: 0,
    answered: false,
    questions: shuffled.slice(0, 10).map(item => ({
      ...item,
      options: shuffleItems(item.options)
    }))
  };
  const panel = document.getElementById('quizPanel');
  const feedback = document.getElementById('quizFeedback');
  const next = document.getElementById('btnQuizNext');
  if (panel) panel.classList.remove('is-hidden');
  if (feedback) feedback.textContent = '';
  if (next) next.classList.add('is-hidden');
  renderQuizQuestion();
}

function renderQuizQuestion() {
  if (!_quizState) return;
  const question = _quizState.questions[_quizState.index];
  const questionEl = document.getElementById('quizQuestion');
  const optionsEl = document.getElementById('quizOptions');
  const progressEl = document.getElementById('quizProgress');
  const scoreEl = document.getElementById('quizScore');
  const feedback = document.getElementById('quizFeedback');
  const next = document.getElementById('btnQuizNext');
  _quizState.answered = false;
  if (questionEl) questionEl.textContent = question.q;
  if (progressEl) progressEl.textContent = `${_quizState.index + 1}/10`;
  if (scoreEl) scoreEl.textContent = `คะแนนตอนนี้ ${_quizState.score}`;
  if (feedback) feedback.textContent = '';
  if (next) {
    next.textContent = _quizState.index === 9 ? 'ดูผล' : 'ข้อต่อไป';
    next.classList.add('is-hidden');
  }
  if (!optionsEl) return;
  optionsEl.innerHTML = '';
  for (const option of question.options) {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.type = 'button';
    btn.textContent = option;
    btn.addEventListener('click', () => answerQuiz(option));
    optionsEl.appendChild(btn);
  }
}

function answerQuiz(option) {
  if (!_quizState || _quizState.answered) return;
  const question = _quizState.questions[_quizState.index];
  const isCorrect = option === question.answer;
  const feedback = document.getElementById('quizFeedback');
  const scoreEl = document.getElementById('quizScore');
  const next = document.getElementById('btnQuizNext');
  _quizState.answered = true;
  if (isCorrect) _quizState.score++;
  document.querySelectorAll('.quiz-option').forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === question.answer) btn.classList.add('is-correct');
    if (btn.textContent === option && !isCorrect) btn.classList.add('is-wrong');
  });
  if (scoreEl) scoreEl.textContent = `คะแนนตอนนี้ ${_quizState.score}`;
  if (feedback) {
    feedback.textContent = isCorrect
      ? 'ถูกแบบมีทรง ระบบเริ่มระแวงความเก่งแล้ว'
      : 'ยังไม่ใช่ แต่ตอบด้วยความมั่นใจนี่แหละคอนเทนต์';
  }
  if (next) next.classList.remove('is-hidden');
  isCorrect ? _audio.success() : _audio.error();
}

function advanceQuiz() {
  if (!_quizState) return;
  if (_quizState.index < 9) {
    _quizState.index++;
    renderQuizQuestion();
    return;
  }
  finishQuizRound();
}

function finishQuizRound() {
  const panel = document.getElementById('quizPanel');
  const feedback = document.getElementById('quizFeedback');
  const next = document.getElementById('btnQuizNext');
  const optionsEl = document.getElementById('quizOptions');
  const questionEl = document.getElementById('quizQuestion');
  if (_quizState.score >= 7) {
    localStorage.setItem(secondClueKey(), '1');
    if (panel) panel.classList.add('is-hidden');
    showSecondCluePanel();
    showPage('clue', 'quiz');
    _audio.success();
    return;
  }
  if (questionEl) questionEl.textContent = `ได้ ${_quizState.score}/10 ยังไม่ถึง 7 นะวัยรุ่น`;
  if (optionsEl) optionsEl.innerHTML = '';
  if (feedback) feedback.textContent = 'ระบบให้โอกาสแก้มือแบบใจดี แต่คำถามจะถูกสับใหม่ให้ปั่นต่อ';
  if (next) {
    next.textContent = 'เริ่มใหม่';
    next.classList.remove('is-hidden');
  }
}

const btnQuizNext = document.getElementById('btnQuizNext');
if (btnQuizNext) {
  btnQuizNext.addEventListener('click', () => {
    _audio.click();
    if (btnQuizNext.textContent === 'เริ่มใหม่') {
      startQuizRound();
      return;
    }
    advanceQuiz();
  });
}

const btnStartQuiz = document.getElementById('btnStartQuiz');
if (btnStartQuiz) {
  btnStartQuiz.addEventListener('click', () => {
    _audio.click();
    startQuizRound();
    showPage('quiz', 'clue');
  });
}

const btnBackQuiz = document.getElementById('btnBackQuiz');
if (btnBackQuiz) {
  btnBackQuiz.addEventListener('click', () => {
    _audio.click();
    showPage('clue', 'quiz');
  });
}

// ── Parse clue: extract URL and display text separately ─────
function parseClue(raw) {
  if (!raw || raw === '__PENDING__') return { display: null, url: '', note: '' };
  // Special format __LINK__url__NOTE__text hides URL from display
  const linkMatch = raw.match(/^__LINK__(.+?)__NOTE__(.*)$/s);
  if (linkMatch) {
    return { display: linkMatch[2].trim() || 'กดปุ่ม OPEN LINK เพื่อเข้าถึงข้อมูล', url: linkMatch[1].trim(), note: '' };
  }
  // Format with just __NOTE__ hint (no link)
  const noteOnlyMatch = raw.match(/^(.+?)__NOTE__(.*)$/s);
  if (noteOnlyMatch) {
    return { display: noteOnlyMatch[1].trim(), url: '', note: noteOnlyMatch[2].trim() };
  }
  // Legacy: scan for URLs in plain text but hide them from display
  const urlMatch = raw.match(/https?:\/\/[^\s<>"']+/i);
  if (urlMatch) {
    const display = raw.replace(/https?:\/\/[^\s<>"']+/gi, '').replace(/\(Caesar Cipher Shift [^)]+\)/gi, '').trim();
    return { display: display || 'กดปุ่ม OPEN LINK เพื่อเข้าถึงข้อมูล', url: urlMatch[0], note: '' };
  }
  return { display: raw, url: '', note: '' };
}

function updateClueActions() {
  const copyStatus = document.getElementById('copyStatus');
  const btnOpenLink = document.getElementById('btnOpenLink');
  const btnShare = document.getElementById('btnShareClue');
  if (copyStatus) copyStatus.textContent = '';
  if (btnOpenLink) btnOpenLink.classList.toggle('is-hidden', !_currentClueUrl);
  // Show share button only if Web Share API available and not pending
  if (btnShare) btnShare.classList.toggle('is-hidden', !navigator.share || _currentCluePending);
}

function updateClueHint() {
  const hintBox = document.getElementById('clueHintBox');
  const hintText = document.getElementById('clueHintText');
  if (!hintBox || !hintText) return;
  if (_currentClueNote) {
    hintText.textContent = _currentClueNote;
    hintBox.classList.remove('is-hidden');
  } else {
    hintBox.classList.add('is-hidden');
    hintText.textContent = '';
  }
}

async function copyClueText() {
  if (!_currentClueText || _currentCluePending) return;
  const textToCopy = _currentClueUrl
    ? _currentClueText + '\n' + _currentClueUrl
    : _currentClueText;
  try {
    await navigator.clipboard.writeText(textToCopy);
    setCopyStatus('คัดลอกข้อความแล้ว ✓');
    _audio.success();
  } catch {
    const clueEl = document.getElementById('clueText');
    if (clueEl) {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(clueEl);
      selection.removeAllRanges();
      selection.addRange(range);
    }
    setCopyStatus('เลือกข้อความไว้แล้ว กด Ctrl+C เพื่อคัดลอก');
  }
}

function setCopyStatus(text) {
  const copyStatus = document.getElementById('copyStatus');
  if (!copyStatus) return;
  copyStatus.textContent = text;
  clearTimeout(setCopyStatus._timer);
  setCopyStatus._timer = setTimeout(() => { copyStatus.textContent = ''; }, 2200);
}

document.getElementById('btnCopyClue').addEventListener('click', () => {
  _audio.click();
  copyClueText();
});
document.getElementById('btnOpenLink').addEventListener('click', () => {
  _audio.click();
  if (_currentClueUrl) window.open(_currentClueUrl, '_blank', 'noopener');
});

// ✅ NEW: Web Share API
const btnGuess = document.getElementById('btnGuess');
const guessInput = document.getElementById('guessInput');
if (btnGuess) {
  btnGuess.addEventListener('click', () => {
    _audio.click();
    handleGuessSubmit();
  });
}
if (guessInput) {
  guessInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') handleGuessSubmit();
  });
}

const btnShareClue = document.getElementById('btnShareClue');
if (btnShareClue) {
  btnShareClue.addEventListener('click', async () => {
    _audio.click();
    if (!navigator.share) return;
    const shareText = _currentClueUrl
      ? `คำใบ้ของฉัน: ${_currentClueText}\n${_currentClueUrl}`
      : `คำใบ้ของฉัน: ${_currentClueText}`;
    try {
      await navigator.share({ title: 'CLUE SYSTEM', text: shareText });
    } catch { }
  });
}

function showClue(record) {
  const parsed = parseClue(record.clue);
  _currentCluePending = record.pending;
  _currentClueText = parsed.display || '';
  _currentClueUrl = parsed.url || '';
  _currentClueNote = parsed.note || '';
  _currentRecordNumber = Number(record.number);
  updateClueActions();
  updateClueHint();
  resetGuessPanel(record.pending);
  initSecondClueGate(record);

  // Save visit history
  saveVisit(record);

  document.getElementById('displayNumber').textContent = record.number;
  document.getElementById('displayName').textContent = record.name;
  document.getElementById('profileInitial').textContent = record.number || '?';

  // ✅ FIX: Show visit history badge
  const visitInfo = getVisitInfo();
  const visitBadge = document.getElementById('visitBadge');
  if (visitBadge && visitInfo && visitInfo.count > 1) {
    visitBadge.textContent = `เปิดดูแล้ว ${visitInfo.count} ครั้ง`;
    visitBadge.classList.remove('hidden');
  } else if (visitBadge) {
    visitBadge.classList.add('hidden');
  }

  const clueEl = document.getElementById('clueText');
  const cursorEl = document.getElementById('clueCursor');
  const skipHint = document.getElementById('skipHint');
  clueEl.textContent = '';
  cursorEl.classList.remove('hidden');
  _typingDone = false;

  // ✅ FIX: Pending clue — friendly message
  if (record.pending) {
    clueEl.innerHTML = `<span style="color:var(--text-dim);font-size:0.85rem">⏳ คำใบ้ยังไม่พร้อม<br><small>กรุณารอการอัปเดตจากผู้ดูแล</small></span>`;
    cursorEl.classList.add('hidden');
    if (skipHint) skipHint.classList.add('hidden');
    showPage('clue', 'verify');
    return;
  }

  if (skipHint) skipHint.classList.remove('hidden');
  showPage('clue', 'verify');

  clearTimeout(_typingTimer);
  _typingActive = true;
  _typingTimer = setTimeout(() => {
    typeText(clueEl, cursorEl, _currentClueText, 40);
  }, 500);
}

// ✅ NEW: Skip typing — tap clue box or press Space/Enter while on clue page
function skipTyping() {
  if (!_typingActive || _typingDone) return;
  clearTimeout(_typingTimer);
  _typingActive = false;
  _typingDone = true;
  const clueEl = document.getElementById('clueText');
  const cursorEl = document.getElementById('clueCursor');
  const skipHint = document.getElementById('skipHint');
  if (clueEl) clueEl.textContent = _currentClueText;
  if (cursorEl) cursorEl.classList.add('hidden');
  if (skipHint) skipHint.classList.add('hidden');
}

const clueBox = document.getElementById('clueBox') || document.querySelector('.clue-box');
if (clueBox) {
  clueBox.addEventListener('click', skipTyping);
  clueBox.addEventListener('touchend', skipTyping, { passive: true });
}
document.addEventListener('keydown', e => {
  const cluePage = document.getElementById('page-clue');
  if (cluePage && cluePage.classList.contains('active')) {
    if (e.key === ' ' || e.key === 'Enter') skipTyping();
  }
});

function typeText(el, cursor, text, speed) {
  let i = 0;
  const skipHint = document.getElementById('skipHint');
  function next() {
    if (!_typingActive) return;
    if (i < text.length) {
      el.textContent += text[i];
      i++;
      _typingTimer = setTimeout(next, speed + Math.random() * 20);
    } else {
      _typingDone = true;
      _typingActive = false;
      if (skipHint) skipHint.classList.add('hidden');
      setTimeout(() => cursor.classList.add('hidden'), 1200);
    }
  }
  next();
}

document.getElementById('btnBackClue').addEventListener('click', goHome);
document.getElementById('btnReturn').addEventListener('click', goHome);

function goHome() {
  _audio.click();
  clearTimeout(_typingTimer);
  _typingActive = false;
  showPage('welcome', 'clue');
  resetAccessCode();
  _currentClueText = '';
  _currentClueUrl = '';
  _currentClueNote = '';
  _currentCluePending = false;
  _currentRecordNumber = null;
  updateClueActions();
  updateClueHint();
  resetGuessPanel(true);
  const quizPanel = document.getElementById('quizPanel');
  if (quizPanel) quizPanel.classList.add('is-hidden');
  hideQuizUnlockPanel();
  hideSecondCluePanel();
  resetLuckySignalGate();
  setTimeout(() => {
    document.getElementById('displayNumber').textContent = '—';
    document.getElementById('displayName').textContent = '—';
    document.getElementById('clueText').textContent = '';
    document.getElementById('profileInitial').textContent = '?';
    document.getElementById('clueCursor').classList.remove('hidden');
    const vb = document.getElementById('visitBadge');
    if (vb) vb.classList.add('hidden');
    const sh = document.getElementById('skipHint');
    if (sh) sh.classList.add('hidden');
  }, 400);
}

/* ──────────────────────────────────────────────────────────────
   SECTION 9b · QUIZ GATE (ประธานรุ่น — ตรวจจากอีเมล)
   ────────────────────────────────────────────────────────────── */
let _startGate = null;
let _PRESIDENT_EMAIL = '';
(function _initQuizGate() {
  'use strict';

  // อีเมลของประธานรุ่น (พี่ไนท์) — เปลี่ยนตรงนี้หากเปลี่ยนประธาน
  const PRESIDENT_EMAIL = 'wasuromb@student.chula.ac.th';
  _PRESIDENT_EMAIL = PRESIDENT_EMAIL;

  const pageQuizGate = document.getElementById('page-quizgate');
  if (!pageQuizGate) return;
  pages['quizgate'] = pageQuizGate;

  const gSlide1 = document.getElementById('qgSlide1');
  const gSlide2 = document.getElementById('qgSlide2');
  const gSlide3 = document.getElementById('qgSlide3');
  const gChoices = pageQuizGate.querySelectorAll('.qg-choice');
  const gResult = document.getElementById('qgResult');

  let _passed = false;
  let _locked = false;
  let _afterGate = null;

  function _transSlide(from, to, delay) {
    setTimeout(() => {
      from.classList.add('exit');
      setTimeout(() => {
        from.classList.add('hidden');
        from.classList.remove('exit');
        to.classList.remove('hidden');
        to.style.animation = 'none';
        void to.offsetWidth;
        to.style.animation = '';
      }, 450);
    }, delay);
  }

  _startGate = function (callback) {
    _afterGate = callback;
    _locked = false;
    _passed = false;
    [gSlide1, gSlide2, gSlide3].forEach(s => {
      if (s) { s.classList.add('hidden'); s.classList.remove('exit'); }
    });
    if (gSlide1) { gSlide1.classList.remove('hidden'); gSlide1.style.animation = 'none'; void gSlide1.offsetWidth; gSlide1.style.animation = ''; }
    gChoices.forEach(c => c.classList.remove('correct', 'wrong', 'selected'));
    if (gResult) { gResult.textContent = ''; gResult.className = 'qg-result'; }
    showPage('quizgate', 'verify');
    if (gSlide1 && gSlide2) _transSlide(gSlide1, gSlide2, 2300);
    if (gSlide2 && gSlide3) setTimeout(() => _transSlide(gSlide2, gSlide3, 2300), 2300 + 500);
  }

  gChoices.forEach(btn => {
    btn.addEventListener('click', function () {
      if (_locked) return;
      _locked = true;
      gChoices.forEach(c => c.classList.remove('selected'));
      this.classList.add('selected');
      const isCorrect = this.dataset.correct === 'true';
      if (isCorrect) {
        this.classList.add('correct');
        if (gResult) { gResult.textContent = '✓ ถูกต้อง! กำลังปลดล็อกคำใบ้…'; gResult.className = 'qg-result correct-msg'; }
        _passed = true;
        _audio.success();
        setTimeout(() => { if (typeof _afterGate === 'function') _afterGate(); }, 1100);
      } else {
        this.classList.add('wrong');
        if (gResult) { gResult.textContent = '✕ ไม่ถูกต้อง กรุณาลองใหม่'; gResult.className = 'qg-result wrong-msg'; }
        _audio.error();
        setTimeout(() => {
          this.classList.remove('selected', 'wrong');
          if (gResult) { gResult.textContent = ''; gResult.className = 'qg-result'; }
          _locked = false;
        }, 1400);
      }
    });
  });

  // Patch btnSearch ให้ผ่าน quiz gate ก่อน
  const _origBtn = document.getElementById('btnSearch');
  if (!_origBtn) return;
  const _newBtn = _origBtn.cloneNode(true);
  _origBtn.parentNode.replaceChild(_newBtn, _origBtn);

  _newBtn.addEventListener('click', () => {
    _audio.click();
    const id = document.getElementById('studentIdInput').value.trim();
    const email = document.getElementById('emailInput').value.trim().toLowerCase();
    const password = document.getElementById('passwordInput').value.trim().toUpperCase();

    if (!isValidEmail(email)) { _audio.error(); shakeInput(emailWrapper); showError('EMAIL REQUIRED', 'กรุณากรอกอีเมลให้ถูกต้องก่อนค้นหาคำใบ้'); return; }
    if (!activeAccessCode || email !== activeEmail) { _audio.error(); shakeInput(passwordWrapper); showError('EMAIL MISMATCH', 'อีเมลไม่ตรงกับที่ใช้รับรหัส กรุณากด Generate Access Code อีกครั้ง'); return; }
    if (password !== activeAccessCode) { _audio.error(); shakeInput(passwordWrapper); showError('INVALID ACCESS CODE', 'กรุณากดรับรหัสผ่านใหม่ แล้วใส่รหัสล่าสุดที่ระบบสร้างให้'); return; }
    if (!id) { shakeInput(inputWrapper); return; }

    _newBtn.classList.add('loading');
    _newBtn.disabled = true;
    hideError();

    setTimeout(() => {
      const record = _lookup(id);
      _newBtn.classList.remove('loading');
      _newBtn.disabled = false;
      if (record) {
        _audio.success();
        runCountdown(() => {
          // ถ้าเป็นประธานรุ่นเอง ข้ามคำถามได้เลย
          if (activeEmail === PRESIDENT_EMAIL) {
            showClue(record);
          } else {
            _startGate(() => showClue(record));
          }
        });
      } else {
        _audio.error();
        shakeInput(inputWrapper);
        showError();
      }
    }, 900 + Math.random() * 400);
  });

  const _sidInput = document.getElementById('studentIdInput');
  if (_sidInput) _sidInput.addEventListener('keydown', e => { if (e.key === 'Enter') _newBtn.click(); });
})();

/* ──────────────────────────────────────────────────────────────
   SECTION 10 · CARD TILT
   ────────────────────────────────────────────────────────────── */
function showScreenshotGuard() {
  const guard = document.getElementById('screenshotGuard');
  if (guard) guard.classList.remove('is-hidden');
}

function hideScreenshotGuard() {
  const guard = document.getElementById('screenshotGuard');
  if (guard) guard.classList.add('is-hidden');
}

const screenshotClose = document.getElementById('screenshotClose');
if (screenshotClose) {
  screenshotClose.addEventListener('click', () => {
    _audio.click();
    hideScreenshotGuard();
  });
}

document.addEventListener('keyup', e => {
  if (e.key === 'PrintScreen') showScreenshotGuard();
});

document.addEventListener('keydown', e => {
  const key = e.key.toLowerCase();
  const shortcutLooksLikeCapture = e.key === 'PrintScreen' || ((e.ctrlKey || e.metaKey) && e.shiftKey && ['s', '5', '4', '3'].includes(key));
  if (shortcutLooksLikeCapture) showScreenshotGuard();
});

(function _initTilt() {
  return;
  const card = document.getElementById('clueCard');
  const inner = document.getElementById('tiltInner');
  if (!card || !inner) return;
  const MAX_TILT = 10;
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    inner.style.transform = `rotateX(${-dy * MAX_TILT}deg) rotateY(${dx * MAX_TILT}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    inner.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
})();

/* ──────────────────────────────────────────────────────────────
   SECTION 11 · INIT
   ────────────────────────────────────────────────────────────── */
(function _init() {
  showPage('welcome');
  let lastTouch = 0;
  document.addEventListener('touchend', e => {
    const now = Date.now();
    if (now - lastTouch < 300) e.preventDefault();
    lastTouch = now;
  }, { passive: false });
  _rawData.length = 0;
})();
/* Lucky Signal System */
const _luckySignalState = {
  isScanning: false,
  unlocked: false,
  rafId: 0,
  timerId: 0,
  record: null,
  lastValue: 0
};

function getLuckySignalEls() {
  return {
    card: document.getElementById('luckySignalCard'),
    title: document.getElementById('luckySignalTitle'),
    lock: document.getElementById('luckySignalLock'),
    message: document.getElementById('luckySignalMessage'),
    display: document.getElementById('luckySignalDisplay'),
    caption: document.getElementById('luckySignalCaption'),
    button: document.getElementById('btnGenerateSignal'),
    buttonText: document.getElementById('luckySignalButtonText'),
    clue3: document.getElementById('clue3Container'),
    clue3Text: document.getElementById('thirdClueText'),
    messagePanel: document.getElementById('seniorMessagePanel'),
    messageInput: document.getElementById('seniorMessageInput'),
    messageButton: document.getElementById('btnSendSeniorMessage'),
    messageStatus: document.getElementById('seniorMessageStatus')
  };
}

function formatLuckySignalValue(value) {
  return String(Math.max(0, Math.min(100, value))).padStart(2, '0');
}

function showLuckySignalGate() {
  const record = _luckySignalState.record || (_currentRecordNumber ? { number: _currentRecordNumber } : null);
  // ถ้าเคยปลดล็อกคำใบ้ 3 แล้ว (จำด้วย studentNumber) ให้โชว์ตรงเลย
  if (isThirdClueUnlocked()) {
    resetLuckySignalGate(record, true);
    const els = getLuckySignalEls();
    if (els.card) { els.card.classList.add('is-success'); }
    if (els.title) els.title.textContent = 'CLUE #3 UNLOCKED';
    if (els.lock) els.lock.textContent = '✅';
    if (els.caption) els.caption.textContent = 'CLUE #3 ACCESS GRANTED';
    if (els.display) els.display.textContent = '✓';
    if (els.button) els.button.hidden = true;
    _luckySignalState.unlocked = true;
    _luckySignalState.lastValue = 100;
    revealLuckySignalClue3(100);
    return;
  }
  resetLuckySignalGate(record, true);
}

function resetLuckySignalGate(record, shouldShow = false) {
  const els = getLuckySignalEls();
  window.cancelAnimationFrame(_luckySignalState.rafId);
  window.clearTimeout(_luckySignalState.timerId);
  _luckySignalState.isScanning = false;
  _luckySignalState.unlocked = false;
  _luckySignalState.record = record || null;
  _luckySignalState.lastValue = 0;

  if (els.card) {
    els.card.classList.remove('is-scanning', 'is-success', 'is-failed');
    els.card.classList.toggle('is-hidden', !shouldShow);
  }
  if (els.title) els.title.textContent = 'CLUE #3 LOCKED';
  if (els.lock) els.lock.textContent = '\uD83D\uDD12';
  if (els.message) els.message.textContent = 'ตอบโจทย์คณิตศาสตร์ ม.5 ให้ถูกเพื่อปลดล็อกคำใบ้ที่ 3';
  if (els.display) els.display.textContent = '00';
  if (els.caption) els.caption.textContent = 'MATH CHALLENGE · ม.5';
  if (els.button) {
    els.button.hidden = false;
    els.button.disabled = false;
  }
  if (els.buttonText) els.buttonText.textContent = 'เริ่มทำโจทย์คณิตศาสตร์';
  if (els.clue3) els.clue3.classList.add('is-hidden');
  if (els.clue3) els.clue3.classList.remove('is-revealed');
  if (els.clue3Text) els.clue3Text.textContent = '\u0e04\u0e33\u0e43\u0e1a\u0e49\u0e17\u0e35\u0e48 3 \u0e16\u0e39\u0e01\u0e1b\u0e25\u0e14\u0e25\u0e47\u0e2d\u0e01\u0e41\u0e25\u0e49\u0e27';
  resetSeniorMessagePanel(els);
  _mathQuizM5State = null;
  // ล้าง choices เก่าถ้ายังค้างอยู่
  if (els.card) { const old = els.card.querySelector('.math-quiz-choices'); if (old) old.remove(); }
}

/* ── MATH QUIZ (ม.5) — ตรีโกณมิติ เมทริกซ์ เวกเตอร์ ── */
const _mathQuizBankM5 = [
  /* ── ฟังก์ชันตรีโกณมิติ ── */
  { q: 'sin 30° มีค่าเท่าไหร่', options: ['1/2', '√2/2', '√3/2', '1'], answer: '1/2' },
  { q: 'cos 60° มีค่าเท่าไหร่', options: ['√3/2', '1/2', '√2/2', '0'], answer: '1/2' },
  { q: 'tan 45° มีค่าเท่าไหร่', options: ['0', '1/2', '1', '√3'], answer: '1' },
  { q: 'sin²θ + cos²θ มีค่าเท่ากับเท่าไหร่เสมอ', options: ['0', '1', '2', 'ขึ้นกับ θ'], answer: '1' },
  { q: 'sin 90° มีค่าเท่าไหร่', options: ['0', '1/2', '√2/2', '1'], answer: '1' },
  { q: 'cos 0° มีค่าเท่าไหร่', options: ['0', '1', '−1', '1/2'], answer: '1' },
  { q: 'tan 0° มีค่าเท่าไหร่', options: ['0', '1', 'undefined', '−1'], answer: '0' },
  { q: 'sin 45° มีค่าเท่าไหร่', options: ['1/2', '√2/2', '√3/2', '1'], answer: '√2/2' },
  { q: 'ค่าของ cos 180° คือเท่าไหร่', options: ['0', '1', '−1', '1/2'], answer: '−1' },
  { q: '1 + tan²θ เท่ากับข้อใด', options: ['sin²θ', 'cos²θ', 'sec²θ', 'csc²θ'], answer: 'sec²θ' },
  { q: 'sin(−θ) เท่ากับข้อใด', options: ['sin θ', '−sin θ', 'cos θ', '−cos θ'], answer: '−sin θ' },
  { q: 'cos(−θ) เท่ากับข้อใด', options: ['cos θ', '−cos θ', 'sin θ', '−sin θ'], answer: 'cos θ' },
  { q: 'คาบของฟังก์ชัน y = sin x คือเท่าไหร่', options: ['π', '2π', 'π/2', '4π'], answer: '2π' },
  { q: 'ช่วงของ y = sin x คือข้อใด', options: ['[0, 1]', '[−1, 1]', '[0, 2π]', 'ทุกจำนวนจริง'], answer: '[−1, 1]' },
  { q: 'tan 90° มีค่าเท่าไหร่', options: ['0', '1', '∞ (ไม่นิยาม)', '−1'], answer: '∞ (ไม่นิยาม)' },
  /* ── เมทริกซ์ ── */
  { q: 'เมทริกซ์ขนาด 2×3 มีกี่สมาชิก', options: ['2', '3', '5', '6'], answer: '6' },
  { q: 'ถ้า A = [[1,2],[3,4]] แล้ว det(A) คือเท่าไหร่', options: ['−2', '2', '10', '−10'], answer: '−2' },
  { q: 'เมทริกซ์เอกลักษณ์ขนาด 2×2 คือข้อใด', options: ['[[0,0],[0,0]]', '[[1,0],[0,1]]', '[[1,1],[1,1]]', '[[0,1],[1,0]]'], answer: '[[1,0],[0,1]]' },
  { q: 'A + B = B + A นี่คือสมบัติใดของการบวกเมทริกซ์', options: ['เปลี่ยนหมู่', 'สลับที่', 'การกระจาย', 'เอกลักษณ์'], answer: 'สลับที่' },
  { q: 'เมทริกซ์ A ขนาด 2×3 และ B ขนาด 3×4 ผลคูณ AB มีขนาดเท่าไหร่', options: ['2×4', '3×3', '2×3', '3×4'], answer: '2×4' },
  { q: 'ถ้า det(A) = 0 แล้ว A มีคุณสมบัติอย่างไร', options: ['มีอินเวอร์ส', 'ไม่มีอินเวอร์ส', 'เป็นเมทริกซ์เอกลักษณ์', 'เป็นเมทริกซ์ศูนย์'], answer: 'ไม่มีอินเวอร์ส' },
  { q: 'Transpose ของเมทริกซ์ [[1,2],[3,4]] คือข้อใด', options: ['[[1,3],[2,4]]', '[[4,3],[2,1]]', '[[1,2],[3,4]]', '[[2,1],[4,3]]'], answer: '[[1,3],[2,4]]' },
  { q: 'เมทริกซ์ขนาด m×n คูณกับ n×p ได้ผลลัพธ์ขนาดใด', options: ['m×p', 'n×n', 'm×n', 'p×m'], answer: 'm×p' },
  /* ── เวกเตอร์ ── */
  { q: 'เวกเตอร์ (3, 4) มีขนาดเท่าไหร่', options: ['5', '7', '12', '25'], answer: '5' },
  { q: 'ผลบวกของเวกเตอร์ (1,2) + (3,4) คือเท่าไหร่', options: ['(4,6)', '(2,2)', '(3,8)', '(1,4)'], answer: '(4,6)' },
  { q: 'ดอตโปรดักต์ (1,2)·(3,4) มีค่าเท่าไหร่', options: ['5', '10', '11', '14'], answer: '11' },
  { q: 'เวกเตอร์สองตัวตั้งฉากกันเมื่อดอตโปรดักต์มีค่าเท่าไหร่', options: ['1', '−1', '0', 'ขึ้นกับขนาด'], answer: '0' },
  { q: 'สเกลาร์ 2 คูณเวกเตอร์ (3, 5) ได้ผลลัพธ์เท่าไหร่', options: ['(6,10)', '(5,7)', '(6,5)', '(3,10)'], answer: '(6,10)' },
  { q: 'เวกเตอร์หน่วย (Unit Vector) มีขนาดเท่าไหร่', options: ['0', '1', '2', 'ขึ้นกับทิศทาง'], answer: '1' },
  { q: '||(2, 2, 1)|| มีค่าเท่าไหร่', options: ['3', '5', '√5', '√9'], answer: '3' },
  { q: 'ถ้าเวกเตอร์ u⃗ // v⃗ แสดงว่า u⃗ × v⃗ มีค่าเท่าไหร่', options: ['1', '0', '−1', 'ขึ้นกับขนาด'], answer: '0' },
];

let _mathQuizM5State = null;

function _getMathQuizM5Question(record) {
  // เลือกโจทย์ตาม studentId — ใช้ seeded shuffle ให้แต่ละคนได้โจทย์ต่างกัน
  const sid = Number((record && record.number) || _currentRecordNumber || 0);
  const seed = sid * 13337 + 54321;
  return _seededShuffle(_mathQuizBankM5, seed)[0];
}

function _renderMathQuizM5(question, els) {
  if (!els.card || !els.display) return;

  // แสดงโจทย์ใน display area
  if (els.display) els.display.textContent = '?';
  if (els.message) els.message.innerHTML =
    '<strong style="color:var(--neon);font-size:1em">' + question.q + '</strong>';
  if (els.caption) els.caption.textContent = 'ตอบให้ถูกเพื่อปลดล็อก CLUE #3';

  // สร้างปุ่มตัวเลือก
  const card = els.card;
  let choicesDiv = card.querySelector('.math-quiz-choices');
  if (!choicesDiv) {
    choicesDiv = document.createElement('div');
    choicesDiv.className = 'math-quiz-choices';
    choicesDiv.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px;padding:0 4px';
    // Insert after the message
    const msgEl = card.querySelector('#luckySignalMessage') || card.querySelector('.lucky-signal-message');
    if (msgEl && msgEl.parentNode) msgEl.parentNode.insertBefore(choicesDiv, msgEl.nextSibling);
    else card.appendChild(choicesDiv);
  }
  choicesDiv.innerHTML = '';

  const shuffledOpts = [...question.options].sort(() => Math.random() - 0.5);
  shuffledOpts.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'btn-clue-action';
    btn.type = 'button';
    btn.textContent = opt;
    btn.style.cssText = 'font-size:0.78rem;padding:0.5rem 0.4rem;text-align:center;white-space:normal;word-break:break-word;min-height:44px;';
    btn.addEventListener('click', () => _answerMathQuizM5(opt, question.answer, els, choicesDiv));
    choicesDiv.appendChild(btn);
  });

  // ซ่อนปุ่ม GENERATE
  if (els.button) els.button.hidden = true;
}

function _answerMathQuizM5(selected, correct, els, choicesDiv) {
  // Disable all buttons
  choicesDiv.querySelectorAll('button').forEach(b => {
    b.disabled = true;
    if (b.textContent === correct) b.style.background = 'rgba(75,220,100,0.2)';
    if (b.textContent === selected && selected !== correct)
      b.style.background = 'rgba(220,60,60,0.2)';
  });

  if (selected === correct) {
    // ถูก — ปลดล็อก
    _luckySignalState.unlocked = true;
    _luckySignalState.lastValue = 100;
    saveThirdClueUnlocked(); // บันทึกว่าปลดล็อกแล้ว (จำด้วย studentNumber)
    if (els.card) { els.card.classList.remove('is-scanning', 'is-failed'); els.card.classList.add('is-success'); }
    if (els.title) els.title.textContent = 'CORRECT! SIGNAL VERIFIED';
    if (els.lock) els.lock.textContent = '✅';
    if (els.display) els.display.textContent = '✓';
    if (els.caption) els.caption.textContent = 'CLUE #3 ACCESS GRANTED';
    if (typeof _audio !== 'undefined' && _audio.success) _audio.success();
    _luckySignalState.timerId = window.setTimeout(() => {
      if (choicesDiv) choicesDiv.remove();
      revealLuckySignalClue3(100);
    }, 900);
  } else {
    // ผิด — ให้ลองใหม่
    if (els.card) { els.card.classList.add('is-failed'); }
    if (els.title) els.title.textContent = 'ตอบผิด — ลองใหม่';
    if (els.lock) els.lock.textContent = '❌';
    if (els.display) els.display.textContent = '✗';
    if (typeof _audio !== 'undefined' && _audio.error) _audio.error();
    window.setTimeout(() => {
      if (choicesDiv) choicesDiv.remove();
      if (els.card) { els.card.classList.remove('is-failed', 'is-scanning'); }
      if (els.button) { els.button.hidden = false; els.button.disabled = false; }
      if (els.buttonText) els.buttonText.textContent = 'ลองใหม่อีกครั้ง';
      if (els.title) els.title.textContent = 'CLUE #3 LOCKED';
      if (els.lock) els.lock.textContent = '🔒';
      if (els.display) els.display.textContent = '00';
      if (els.message) els.message.textContent = 'ตอบผิด — กดปุ่มเพื่อรับโจทย์ใหม่';
      if (els.caption) els.caption.textContent = 'SIGNAL STANDBY';
      // สร้างโจทย์ใหม่ต่างออกไป
      _mathQuizM5State = null;
    }, 1600);
  }
}

function initLuckySignalSystem() {
  const els = getLuckySignalEls();
  if (!els.button || !els.card || !els.display) return;
  resetLuckySignalGate(_luckySignalState.record, false);
  els.button.addEventListener('click', startLuckySignalScan);
  if (els.messageButton) els.messageButton.addEventListener('click', submitSeniorMessage);
}

function startLuckySignalScan() {
  const els = getLuckySignalEls();
  if (_luckySignalState.unlocked || !els.card || !els.display) return;
  if (typeof _audio !== 'undefined' && _audio.click) _audio.click();

  // ล้าง choices เก่า (ถ้ามี)
  const oldChoices = els.card.querySelector('.math-quiz-choices');
  if (oldChoices) oldChoices.remove();

  els.card.classList.remove('is-success', 'is-failed');
  if (els.title) els.title.textContent = 'MATH CHALLENGE · ม.5';
  if (els.lock) els.lock.textContent = '🧮';
  if (els.caption) els.caption.textContent = 'ตอบถูกปลดล็อกทันที';
  if (els.button) els.button.hidden = true;

  // เลือกโจทย์ใหม่แบบสุ่มทุกครั้งที่กด (ถ้ากดใหม่หลังตอบผิด)
  let pool = _seededShuffle(_mathQuizBankM5, Date.now() % 99991);
  // หลีกเลี่ยงโจทย์เดิมถ้ามีสถานะ
  if (_mathQuizM5State && pool[0] && pool[0].q === _mathQuizM5State.q && pool.length > 1) {
    pool = pool.slice(1);
  }
  const question = pool[0];
  _mathQuizM5State = question;

  window.setTimeout(() => _renderMathQuizM5(question, els), 350);
}

function finishLuckySignalScan() {
  // ฟังก์ชันนี้ไม่ถูกเรียกแล้ว (ถูกแทนที่ด้วยระบบโจทย์) — ไว้สำหรับ compatibility
  const els = getLuckySignalEls();
  if (els.card) els.card.classList.remove('is-scanning');
  if (els.button) els.button.disabled = false;
  if (els.buttonText) els.buttonText.textContent = 'ลองใหม่';
}

function revealLuckySignalClue3(signalValue) {
  const els = getLuckySignalEls();
  const recordNumber = _luckySignalState.record && _luckySignalState.record.number ? _luckySignalState.record.number : '?';
  if (els.clue3Text) {
    els.clue3Text.textContent = '\u0e04\u0e33\u0e43\u0e1a\u0e49\u0e17\u0e35\u0e48 3: SIGNAL ' + formatLuckySignalValue(signalValue) + ' \u0e22\u0e37\u0e19\u0e22\u0e31\u0e19\u0e40\u0e1b\u0e49\u0e32\u0e2b\u0e21\u0e32\u0e22\u0e2b\u0e21\u0e32\u0e22\u0e40\u0e25\u0e02 ' + recordNumber;
  }
  if (els.clue3) {
    els.clue3.classList.remove('is-hidden');
    void els.clue3.offsetWidth;
    els.clue3.classList.add('is-revealed');
  }
  showSeniorMessagePanel(els);
}


/* ─── ONE-TIME MESSAGE GUARD (per email) ─────────────────────── */
const _MSG_SENT_KEY = 'clueMsgSentEmails';

function _getSentEmails() {
  try { return JSON.parse(localStorage.getItem(_MSG_SENT_KEY) || '[]'); } catch { return []; }
}
function _markEmailSent(email) {
  const list = _getSentEmails();
  const norm = email.trim().toLowerCase();
  if (!list.includes(norm)) {
    list.push(norm);
    localStorage.setItem(_MSG_SENT_KEY, JSON.stringify(list));
  }
}
function _hasEmailSent(email) {
  return _getSentEmails().includes(email.trim().toLowerCase());
}
/* ──────────────────────────────────────────────────────────────── */

function resetSeniorMessagePanel(els = getLuckySignalEls()) {
  if (els.messagePanel) els.messagePanel.classList.add('is-hidden');
  if (els.messageInput) {
    els.messageInput.value = '';
    els.messageInput.disabled = false;
  }
  if (els.messageButton) {
    els.messageButton.disabled = false;
    els.messageButton.textContent = 'SEND MESSAGE';
  }
  if (els.messageStatus) {
    els.messageStatus.textContent = '';
    els.messageStatus.classList.remove('is-success', 'is-error');
  }
  // Remove already-sent notice if any
  const notice = els.messagePanel?.querySelector('.msg-already-sent');
  if (notice) notice.remove();
}

function showSeniorMessagePanel(els = getLuckySignalEls()) {
  if (!els.messagePanel) return;
  els.messagePanel.classList.remove('is-hidden');

  // Check if this email already sent a message
  const email = (typeof activeEmail !== 'undefined' ? activeEmail : '');
  if (email && _hasEmailSent(email)) {
    _renderAlreadySentNotice(els);
  }
}

function _renderAlreadySentNotice(els) {
  if (!els.messagePanel) return;
  // Hide compose UI
  if (els.messageInput) els.messageInput.disabled = true;
  if (els.messageButton) els.messageButton.disabled = true;

  // Show notice only once
  if (els.messagePanel.querySelector('.msg-already-sent')) return;
  const notice = document.createElement('div');
  notice.className = 'msg-already-sent';
  notice.innerHTML = `
    <div class="msg-already-sent-icon">📡</div>
    <div class="msg-already-sent-title">SIGNAL TRANSMITTED</div>
    <div class="msg-already-sent-desc">อีเมลนี้ได้ส่งข้อความถึงพี่รหัสไปแล้ว<br>1 อีเมล สามารถส่งได้ 1 ครั้งเท่านั้น</div>
    <div class="msg-already-sent-tag">ACCESS LOCKED · ONE-TIME ONLY</div>
  `;
  // Insert before the textarea
  const textarea = els.messagePanel.querySelector('textarea') || els.messagePanel.querySelector('.senior-message-input');
  if (textarea && textarea.parentNode) {
    textarea.parentNode.insertBefore(notice, textarea);
  } else {
    els.messagePanel.appendChild(notice);
  }
}

async function submitSeniorMessage() {
  const els = getLuckySignalEls();
  if (!els.messageInput || !els.messageButton || !els.messageStatus) return;

  // One-time guard check before sending
  const email = (typeof activeEmail !== 'undefined' ? activeEmail : '');
  if (email && _hasEmailSent(email)) {
    _renderAlreadySentNotice(els);
    return;
  }

  const message = els.messageInput.value.trim();
  els.messageStatus.classList.remove('is-success', 'is-error');
  if (!message) {
    els.messageStatus.textContent = 'พิมพ์ข้อความก่อนส่งนะ';
    els.messageStatus.classList.add('is-error');
    return;
  }

  els.messageButton.disabled = true;
  els.messageButton.textContent = 'SENDING...';
  els.messageStatus.textContent = 'กำลังส่งข้อความ...';

  const payload = {
    message,
    studentNumber: _currentRecordNumber || '',
    studentName: (document.getElementById('displayName')?.textContent || '').trim(),
    signalValue: _luckySignalState.lastValue,
    createdAt: new Date().toISOString()
  };

  try {
    const res = await fetch('/.netlify/functions/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Message API unavailable');
    await res.json();

    // ✅ Mark this email as sent — cannot send again
    if (email) _markEmailSent(email);

    els.messageInput.disabled = true;
    els.messageStatus.textContent = 'ส่งแล้ว ✅';
    els.messageStatus.classList.add('is-success');
    if (typeof _audio !== 'undefined' && _audio.success) _audio.success();

    // Show the locked notice after a short delay
    setTimeout(() => _renderAlreadySentNotice(els), 1200);
  } catch (error) {
    els.messageButton.disabled = false;
    els.messageButton.textContent = 'SEND MESSAGE';
    els.messageStatus.textContent = 'ส่งไม่สำเร็จ กรุณาลองใหม่';
    els.messageStatus.classList.add('is-error');
    if (typeof _audio !== 'undefined' && _audio.error) _audio.error();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLuckySignalSystem);
} else {
  initLuckySignalSystem();
}