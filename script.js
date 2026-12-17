/**
 * Horloge — Template Tokyo Night / Omarchy
 * - Navigation fenêtres (pop-in)
 * - Thèmes Omarchy
 * - Langue auto (navigateur)
 * - Horloge / Chronomètre / Minuteur
 */
(() => {
  const buttons = Array.from(document.querySelectorAll('.ws[data-page]'));
  const pages = Array.from(document.querySelectorAll('.page'));
  const windowEl = document.getElementById('window');
  const titleText = document.getElementById('window-title-text');
  const meta = document.getElementById('window-meta');
  const gotoButtons = Array.from(document.querySelectorAll('[data-goto]'));
  const themeSelect = document.getElementById('theme-select');
  const wallpaperImg = document.querySelector('.wallpaper-img');

  const I18N = {
    fr: {
      'site.name': 'omaclock',
      'theme.label': 'thème',
      'page.home': 'horloge',
      'page.about': 'chronomètre',
      'page.contact': 'minuteur',
      'page.desktop': 'sommaire',
      'home.label': 'heure locale',
      'home.timezone': 'fuseau',
      'home.week': 'semaine',
      'home.ov.title': 'Oma<span class="accent">clock</span>.',
      'home.ov.text': "L’heure actuelle, la date et ton fuseau horaire.",
      'sw.label': 'chronomètre',
      'sw.ready': 'prêt',
      'sw.running': 'en cours',
      'sw.paused': 'en pause',
      'sw.start': 'Démarrer',
      'sw.pause': 'Pause',
      'sw.resume': 'Reprendre',
      'sw.lap': 'Tour',
      'sw.reset': 'Réinitialiser',
      'sw.lapName': 'Tour',
      'sw.ov.title': 'Chrono<span class="accent">mètre</span>.',
      'sw.ov.text': 'Mesure le temps avec départ, pause et tours.',
      'timer.label': 'minuteur',
      'timer.ready': 'prêt',
      'timer.running': 'en cours',
      'timer.paused': 'en pause',
      'timer.done': 'terminé !',
      'timer.start': 'Démarrer',
      'timer.pause': 'Pause',
      'timer.resume': 'Reprendre',
      'timer.reset': 'Réinitialiser',
      'timer.ov.title': 'Minu<span class="accent">teur</span>.',
      'timer.ov.text': 'Compte à rebours avec des préréglages rapides.'
    },
    en: {
      'site.name': 'omaclock',
      'theme.label': 'theme',
      'page.home': 'clock',
      'page.about': 'stopwatch',
      'page.contact': 'timer',
      'page.desktop': 'overview',
      'home.label': 'local time',
      'home.timezone': 'timezone',
      'home.week': 'week',
      'home.ov.title': 'Oma<span class="accent">clock</span>.',
      'home.ov.text': 'Current time, date, and your timezone.',
      'sw.label': 'stopwatch',
      'sw.ready': 'ready',
      'sw.running': 'running',
      'sw.paused': 'paused',
      'sw.start': 'Start',
      'sw.pause': 'Pause',
      'sw.resume': 'Resume',
      'sw.lap': 'Lap',
      'sw.reset': 'Reset',
      'sw.lapName': 'Lap',
      'sw.ov.title': 'Stop<span class="accent">watch</span>.',
      'sw.ov.text': 'Measure time with start, pause, and laps.',
      'timer.label': 'timer',
      'timer.ready': 'ready',
      'timer.running': 'running',
      'timer.paused': 'paused',
      'timer.done': 'done!',
      'timer.start': 'Start',
      'timer.pause': 'Pause',
      'timer.resume': 'Resume',
      'timer.reset': 'Reset',
      'timer.ov.title': 'Ti<span class="accent">mer</span>.',
      'timer.ov.text': 'Countdown with quick presets.'
    }
  };

  function detectLang() {
    const prefs = Array.isArray(navigator.languages) && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (const l of prefs) {
      if (String(l).toLowerCase().startsWith('fr')) return 'fr';
    }
    return 'en';
  }

  let currentLang = detectLang();

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || (I18N.en && I18N.en[key]) || key;
  }

  function applyI18n() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      const val = t(key);
      if (val) el.innerHTML = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = t(key);
      if (val) el.setAttribute('placeholder', val);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      const val = t(key);
      if (val) el.setAttribute('title', val);
    });
    // update dynamic statuses
    updateSwStatus();
    updateTimerStatus();
  }

  const labels = {
    home: () => t('page.home'),
    about: () => t('page.about'),
    contact: () => t('page.contact'),
    desktop: () => t('page.desktop'),
  };

  function setActive(pageId, opts = {}) {
    const btn = buttons.find(b => b.dataset.page === pageId);
    if (!btn) return;
    const isDesktop = pageId === 'desktop';
    const overview = document.getElementById('overview');

    buttons.forEach(b => {
      const isActive = b.dataset.page === pageId;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-current', isActive ? 'page' : 'false');
    });

    windowEl.classList.toggle('hidden-window', isDesktop);
    if (overview) overview.hidden = !isDesktop;

    if (isDesktop) {
      const pageName = typeof labels.desktop === 'function' ? labels.desktop() : 'sommaire';
      document.title = `${t('site.name')} — ${pageName}`;
      if (overview && !opts.silent) {
        overview.classList.remove('opening');
        void overview.offsetWidth;
        overview.classList.add('opening');
      }
    } else {
      pages.forEach(p => {
        const isActive = p.id === `page-${pageId}`;
        p.classList.toggle('active', isActive);
        p.hidden = !isActive;
      });
      const label = labels[pageId];
      const pageName = typeof label === 'function' ? label() : (label || pageId);
      titleText.textContent = pageName;
      meta.textContent = `${btn.dataset.index} / ${buttons.length}`;
      document.title = `${t('site.name')} — ${pageName}`;

      if (!opts.silent) {
        windowEl.classList.remove('opening');
        void windowEl.offsetWidth;
        windowEl.classList.add('opening');
      }
    }

    history.replaceState(null, '', `#${pageId}`);
  }

  buttons.forEach(btn => btn.addEventListener('click', () => setActive(btn.dataset.page)));
  gotoButtons.forEach(btn => btn.addEventListener('click', () => setActive(btn.dataset.goto)));

  window.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, select')) return;
    const map = { '1': 'home', '2': 'about', '3': 'contact', '4': 'desktop' };
    if (map[e.key]) { e.preventDefault(); setActive(map[e.key]); }
  });

  // ---------- Horloge ----------
  const hhEl = document.getElementById('clock-hh');
  const mmEl = document.getElementById('clock-mm');
  const ssEl = document.getElementById('clock-ss');
  const dateEl = document.getElementById('clock-date');
  const tzEl = document.getElementById('clock-tz');
  const weekEl = document.getElementById('clock-week');

  function getWeekNumber(d) {
    const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const dayNum = date.getUTCDay() || 7;
    date.setUTCDate(date.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
    return Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
  }

  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    if (hhEl) hhEl.textContent = hh;
    if (mmEl) mmEl.textContent = mm;
    if (ssEl) ssEl.textContent = ss;

    if (dateEl) {
      const locale = currentLang === 'fr' ? 'fr-FR' : 'en-US';
      const fmt = new Intl.DateTimeFormat(locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      dateEl.textContent = fmt.format(now);
    }
    if (tzEl) {
      try {
        tzEl.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone || '—';
      } catch (_) { tzEl.textContent = '—'; }
    }
    if (weekEl) weekEl.textContent = String(getWeekNumber(now));
  }
  // ---------- Chronomètre ----------
  let swRunning = false;
  let swStart = 0;
  let swElapsed = 0;
  let swRaf = null;
  let swLaps = [];
  const swMm = document.getElementById('sw-mm');
  const swSs = document.getElementById('sw-ss');
  const swMs = document.getElementById('sw-ms');
  const swStatus = document.getElementById('sw-status');
  const swStartBtn = document.getElementById('sw-start');
  const swLapBtn = document.getElementById('sw-lap');
  const swResetBtn = document.getElementById('sw-reset');
  const swLapsEl = document.getElementById('sw-laps');

  function fmtSw(ms) {
    const total = Math.max(0, Math.floor(ms));
    const m = Math.floor(total / 60000);
    const s = Math.floor((total % 60000) / 1000);
    const cs = Math.floor((total % 1000) / 10);
    return { m: String(m).padStart(2,'0'), s: String(s).padStart(2,'0'), ms: String(cs).padStart(2,'0') };
  }
  function renderSw(ms) {
    const f = fmtSw(ms);
    if (swMm) swMm.textContent = f.m;
    if (swSs) swSs.textContent = f.s;
    if (swMs) swMs.textContent = f.ms;
  }
  function updateSwStatus() {
    if (!swStatus) return;
    if (swRunning) swStatus.textContent = t('sw.running');
    else if (swElapsed > 0) swStatus.textContent = t('sw.paused');
    else swStatus.textContent = t('sw.ready');
    if (swStartBtn) swStartBtn.textContent = swRunning ? t('sw.pause') : (swElapsed > 0 ? t('sw.resume') : t('sw.start'));
    if (swLapBtn) swLapBtn.textContent = t('sw.lap');
    if (swResetBtn) swResetBtn.textContent = t('sw.reset');
    renderLaps();
  }
  function swTick() {
    if (!swRunning) return;
    renderSw(swElapsed + (performance.now() - swStart));
    swRaf = requestAnimationFrame(swTick);
  }
  function swToggle() {
    if (swRunning) {
      swElapsed += performance.now() - swStart;
      swRunning = false;
      if (swRaf) cancelAnimationFrame(swRaf);
    } else {
      swStart = performance.now();
      swRunning = true;
      swRaf = requestAnimationFrame(swTick);
    }
    updateSwStatus();
  }
  function swReset() {
    swRunning = false;
    if (swRaf) cancelAnimationFrame(swRaf);
    swElapsed = 0;
    swLaps = [];
    renderSw(0);
    updateSwStatus();
  }
  function swLap() {
    if (!swRunning && swElapsed === 0) return;
    const ms = swRunning ? (swElapsed + (performance.now() - swStart)) : swElapsed;
    swLaps.unshift(ms);
    renderLaps();
  }
  function renderLaps() {
    if (!swLapsEl) return;
    swLapsEl.innerHTML = swLaps.map((ms, i) => {
      const n = swLaps.length - i;
      const f = fmtSw(ms);
      return `<div class="lap-row"><span class="lap-name">${t('sw.lapName')} ${n}</span><span class="lap-time">${f.m}:${f.s}.${f.ms}</span></div>`;
    }).join('');
  }
  if (swStartBtn) swStartBtn.addEventListener('click', swToggle);
  if (swResetBtn) swResetBtn.addEventListener('click', swReset);
  if (swLapBtn) swLapBtn.addEventListener('click', swLap);

  // ---------- Minuteur ----------
  let timerTotal = 5 * 60 * 1000;
  let timerRemaining = timerTotal;
  let timerRunning = false;
  let timerEnd = 0;
  let timerRaf = null;
  const tH = document.getElementById('timer-hh');
  const tM = document.getElementById('timer-mm');
  const tS = document.getElementById('timer-ss');
  const timerStatus = document.getElementById('timer-status');
  const timerStartBtn = document.getElementById('timer-start');
  const timerResetBtn = document.getElementById('timer-reset');

  function fmtTimer(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return { h: String(h).padStart(2,'0'), m: String(m).padStart(2,'0'), s: String(s).padStart(2,'0') };
  }
  function renderTimer(ms) {
    const f = fmtTimer(ms);
    if (tH) tH.textContent = f.h;
    if (tM) tM.textContent = f.m;
    if (tS) tS.textContent = f.s;
  }
  function updateTimerStatus() {
    if (!timerStatus) return;
    if (timerRunning) timerStatus.textContent = t('timer.running');
    else if (timerRemaining === 0) timerStatus.textContent = t('timer.done');
    else if (timerRemaining !== timerTotal) timerStatus.textContent = t('timer.paused');
    else timerStatus.textContent = t('timer.ready');
    if (timerStartBtn) timerStartBtn.textContent = timerRunning ? t('timer.pause') : (timerRemaining !== timerTotal && timerRemaining > 0 ? t('timer.resume') : t('timer.start'));
    if (timerResetBtn) timerResetBtn.textContent = t('timer.reset');
  }
  function timerTick() {
    if (!timerRunning) return;
    timerRemaining = Math.max(0, timerEnd - Date.now());
    renderTimer(timerRemaining);
    if (timerRemaining <= 0) {
      timerRunning = false;
      timerRemaining = 0;
      renderTimer(0);
      updateTimerStatus();
      try { navigator.vibrate && navigator.vibrate([200,100,200]); } catch(_) {}
      return;
    }
    timerRaf = requestAnimationFrame(timerTick);
  }
  function timerToggle() {
    if (timerRunning) {
      timerRemaining = Math.max(0, timerEnd - Date.now());
      timerRunning = false;
      if (timerRaf) cancelAnimationFrame(timerRaf);
    } else {
      if (timerRemaining <= 0) timerRemaining = timerTotal;
      timerEnd = Date.now() + timerRemaining;
      timerRunning = true;
      timerRaf = requestAnimationFrame(timerTick);
    }
    updateTimerStatus();
  }
  function timerReset() {
    timerRunning = false;
    if (timerRaf) cancelAnimationFrame(timerRaf);
    timerRemaining = timerTotal;
    renderTimer(timerRemaining);
    updateTimerStatus();
  }
  function setTimerMinutes(mins) {
    timerRunning = false;
    if (timerRaf) cancelAnimationFrame(timerRaf);
    timerTotal = mins * 60 * 1000;
    timerRemaining = timerTotal;
    renderTimer(timerRemaining);
    updateTimerStatus();
  }
  if (timerStartBtn) timerStartBtn.addEventListener('click', timerToggle);
  if (timerResetBtn) timerResetBtn.addEventListener('click', timerReset);
  document.querySelectorAll('.timer-preset').forEach(btn => {
    btn.addEventListener('click', () => {
      const mins = parseInt(btn.dataset.minutes, 10) || 5;
      setTimerMinutes(mins);
    });
  });
  // ---------- Thèmes Omarchy ----------
  const THEME_KEY = 'omarchy-site-theme';

  function hexToRgb(hex) {
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex || '');
    if (!m) return null;
    return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) };
  }
  function rgba(hex, a) {
    const rgb = hexToRgb(hex);
    if (!rgb) return `rgba(0,0,0,${a})`;
    return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${a})`;
  }

  function applyTheme(theme) {
    const root = document.documentElement;
    const isLight = theme.mode === 'light';

    root.style.setProperty('--bg', theme.bg);
    root.style.setProperty('--bg-dark', theme.bgDark);
    root.style.setProperty('--bg-darker', theme.bgDark);
    root.style.setProperty('--bg-lighter', theme.bgLighter);
    root.style.setProperty('--bg-selection', theme.selection);
    root.style.setProperty('--fg', theme.fg);
    root.style.setProperty('--fg-dark', theme.fgDark);
    root.style.setProperty('--fg-light', theme.fg);
    root.style.setProperty('--fg-bright', theme.fgBright);
    root.style.setProperty('--accent', theme.accent);
    root.style.setProperty('--accent-soft', rgba(theme.accent, 0.14));
    root.style.setProperty('--accent-glow', rgba(theme.accent, 0.28));
    root.style.setProperty('--green', theme.green);
    root.style.setProperty('--cyan', theme.cyan);
    root.style.setProperty('--magenta', theme.magenta);
    root.style.setProperty('--border', theme.border);
    root.style.setProperty('--border-active', theme.accent);
    root.style.setProperty('--muted', theme.border);

    document.body.style.background = theme.bgDark;
    if (theme.wallpaper) { wallpaperImg.src = theme.wallpaper; wallpaperImg.alt = `Fond ${theme.name}`; }

    const overlay = document.querySelector('.wallpaper-overlay');
    if (overlay) {
      if (isLight) {
        overlay.style.background = `radial-gradient(ellipse 80% 60% at 50% 40%, ${rgba(theme.bg, 0.10)}, ${rgba(theme.bgDark, 0.35)}), linear-gradient(180deg, ${rgba(theme.bg, 0.10)} 0%, ${rgba(theme.bgDark, 0.30)} 100%)`;
        wallpaperImg.style.filter = 'saturate(0.85) brightness(0.95)';
      } else {
        overlay.style.background = `radial-gradient(ellipse 80% 60% at 50% 40%, ${rgba(theme.bgDark, 0.08)}, ${rgba(theme.bgDark, 0.35)}), linear-gradient(180deg, ${rgba(theme.bgDark, 0.08)} 0%, ${rgba(theme.bgDark, 0.28)} 100%)`;
        wallpaperImg.style.filter = 'saturate(0.9) brightness(0.88)';
      }
    }

    themeSelect.style.background = rgba(theme.bgLighter, 0.85);
    themeSelect.style.color = theme.fg;
    themeSelect.style.borderColor = theme.border;

    try { localStorage.setItem(THEME_KEY, theme.id); } catch (_) {}
  }

  async function initThemes() {
    if (!themeSelect) return;
    let themes = Array.isArray(window.OMARCHY_THEMES) ? window.OMARCHY_THEMES : [];
    if (!themes.length) {
      try {
        const res = await fetch('assets/themes.json');
        themes = await res.json();
      } catch (e) { console.warn('Impossible de charger les thèmes', e); return; }
    }
    themeSelect.innerHTML = '';
    themes.forEach(t => {
      const opt = document.createElement('option');
      opt.value = t.id;
      opt.textContent = t.name;
      themeSelect.appendChild(opt);
    });
    const params = new URLSearchParams(location.search);
    const paramTheme = params.get('theme');
    const saved = (() => { try { return localStorage.getItem(THEME_KEY); } catch (_) { return null; } })();
    const defaultId = 'tokyo-night';
    const picked = paramTheme && themes.find(t => t.id === paramTheme) ? paramTheme : null;
    const initialId = picked || (themes.find(t => t.id === saved) ? saved : defaultId);
    themeSelect.value = initialId;
    const initialTheme = themes.find(t => t.id === initialId) || themes[0];
    if (initialTheme) applyTheme(initialTheme);
    themeSelect.addEventListener('change', () => {
      const t = themes.find(x => x.id === themeSelect.value);
      if (t) applyTheme(t);
    });
  }

  // ---------- Boot ----------
  applyI18n();
  updateClock();
  setInterval(updateClock, 1000);
  renderSw(0);
  renderTimer(timerRemaining);
  updateSwStatus();
  updateTimerStatus();

  const initial = (location.hash || '#home').replace('#', '');
  const valid = buttons.some(b => b.dataset.page === initial) ? initial : 'home';
  setActive(valid, { silent: false });

  initThemes();
})();
