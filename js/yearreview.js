/* IELTS Prep · the year in review. At the end of the year a student's home page opens a card that looks back on
   their year in the course: fireworks over a night harbour, their character, the lessons they finished (one pressed
   flower for each, in the colour of its skill), the words they saved and the practice tests they marked, and a short
   note for the new year.
   - When: it opens by itself once, on the home page, on the first visit from 31 December to 15 January (the device's
     own date). In that time a small "Your 2026" button stays on the home page so it can be opened again.
     In January it looks back on the year just ended. Change the dates in FROM and UNTIL.
   - What it counts (all on this device): finished lessons (dec15-summary, those last saved in that year), saved words
     (the dictionary's star and "Isla's words" in Chats), and full tests marked (js/ielts.js). Hours and days of study
     come from the log js/studytime.js keeps; they are shown only when that log covers the whole year (it began in
     December 2026, so the first year with hours is 2027).
   - Only for students; the teacher is not shown it. To see it, run IELTSYearReview.preview() in the browser console.
   Words: change NOTE and SIGN below freely. {n} is the student's first name. */
(() => {
  const FROM = [11, 31], UNTIL = [0, 15];   // [month (0 = January), day]: from 31 December to 15 January
  const NOTE = [
    'Thank you for every lesson you showed up for: the early mornings, the late evenings and the hard ones in between.',
    'Every one of those lessons is yours to keep, {n}, wherever your English takes you next.'];
  const SIGN = 'See you in the new year.';
  const KOREAN = '새해 복 많이 받으세요', KOREAN_EN = 'Happy New Year';   // shown only to a student whose first language is Korean (Students page)

  const G = () => window.IELTS_GATE;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage full */ } };
  const student = () => { const g = G(); return g?.member && !g.isAdmin && g.firstName ? g.member : null; };
  const korean = m => (m?.lang || m?.first_language) === 'ko';   // their first language, set by the teacher on the Students page
  const onHome = () => !location.hash || location.hash === '#' || location.hash === '#/';
  const md = d => d.getMonth() * 100 + d.getDate();
  const inWindow = (d = new Date()) => { const t = md(d), a = FROM[0] * 100 + FROM[1], b = UNTIL[0] * 100 + UNTIL[1]; return a <= b ? t >= a && t <= b : t >= a || t <= b; };
  const yearOf = (d = new Date()) => d.getMonth() < 6 ? d.getFullYear() - 1 : d.getFullYear();   // in January, the year just ended

  /* ───────── the year, counted ───────── */
  function count(m, year) {
    const course = window.DEC15_COURSE || { weeks: [] }, sum = get('dec15-summary', {}) || {};
    const skills = course.weeks.map(w => {
      const done = (w.days || []).filter(d => { const s = sum[d.id]; return s && s.total > 0 && s.done === s.total && (!s.updatedAt || new Date(s.updatedAt).getFullYear() === year); });
      return { name: w.short || w.theme, color: w.color || '#2b67d1', n: done.length };
    });
    const lessons = skills.reduce((a, s) => a + s.n, 0);
    const words = new Set([...(get('ielts-dict', {})?.saved || []), ...(get('dec15-my-words', []) || []).map(x => x?.word)].filter(Boolean).map(w => String(w).toLowerCase())).size;
    const tests = (get('ielts-tests-marked:' + m.id, []) || []).length;
    const log = get('ielts-study-log:' + m.id, null), whole = log?.since && log.since <= `${year}-01-15`;
    const days = whole ? Object.entries(log.days || {}).filter(([d, ms]) => d.startsWith(year + '-') && ms >= 60000) : [];
    const hours = whole ? Math.round(days.reduce((a, [, ms]) => a + ms, 0) / 360000) / 10 : 0;
    return { skills, lessons, words, tests, days: days.length, hours, whole };
  }

  /* ───────── the pictures ───────── */
  /* a night harbour: a bridge, the water, the moon and fireworks in the colours of her skills */
  function harbour(colors) {
    const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
    const stars = [...Array(34)].map((_, i) => `<circle cx="${(rnd(i, 1) * 600).toFixed(1)}" cy="${(rnd(i, 2) * 120).toFixed(1)}" r="${(0.5 + rnd(i, 3) * 1.1).toFixed(2)}" fill="#fff" opacity="${(0.35 + rnd(i, 4) * 0.5).toFixed(2)}"/>`).join('');
    const spots = [[120, 62], [300, 40], [470, 70], [215, 96], [395, 100], [545, 44]];
    const bursts = spots.map(([x, y], i) => {
      const c = colors[i % colors.length], rays = 14, r = 26 + (i % 3) * 7;
      const lines = [...Array(rays)].map((_, j) => { const a = (j / rays) * Math.PI * 2; return `<line x1="${(Math.cos(a) * r * .28).toFixed(1)}" y1="${(Math.sin(a) * r * .28).toFixed(1)}" x2="${(Math.cos(a) * r).toFixed(1)}" y2="${(Math.sin(a) * r).toFixed(1)}"/><circle cx="${(Math.cos(a) * r * 1.08).toFixed(1)}" cy="${(Math.sin(a) * r * 1.08).toFixed(1)}" r="1.6"/>`; }).join('');
      return `<g class="yr-fw" style="--d:${(i * 0.55).toFixed(2)}s" transform="translate(${x} ${y})"><g class="yr-fw-in" stroke="${c}" fill="${c}" stroke-width="1.6" stroke-linecap="round">${lines}<circle r="2.4" fill="#fff7d6" stroke="none"/></g></g>`;
    }).join('');
    /* the bridge: one arch with its deck, and the city's lights along the shore */
    const hangers = [...Array(23)].map((_, i) => { const x = 170 + i * 12, t = (x - 300) / 140, y = 120 + 52 * t * t; return `<line x1="${x}" y1="${y.toFixed(1)}" x2="${x}" y2="172"/>`; }).join('');
    const lights = [...Array(40)].map((_, i) => `<rect x="${(i * 15 + rnd(i, 5) * 6).toFixed(1)}" y="${(176 + rnd(i, 6) * 4).toFixed(1)}" width="2" height="2" fill="#ffd98a" opacity="${(0.5 + rnd(i, 7) * 0.5).toFixed(2)}"/>`).join('');
    return `<svg class="yr-sky" viewBox="0 0 600 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="yr-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1238"/><stop offset=".7" stop-color="#26306b"/><stop offset="1" stop-color="#3d3f7e"/></linearGradient>
        <linearGradient id="yr-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2357"/><stop offset="1" stop-color="#0b1030"/></linearGradient></defs>
      <rect width="600" height="230" fill="url(#yr-night)"/>${stars}
      <circle cx="52" cy="36" r="13" fill="#fdf3cf"/><circle cx="58" cy="32" r="12" fill="url(#yr-night)" opacity=".92"/>
      ${bursts}
      <g fill="none" stroke="#141a45" stroke-width="5"><path d="M150 172 Q300 64 450 172"/></g>
      <g stroke="#141a45" stroke-width="1.6">${hangers}</g>
      <rect x="120" y="168" width="360" height="5" fill="#141a45"/><rect x="132" y="150" width="14" height="24" fill="#141a45"/><rect x="454" y="150" width="14" height="24" fill="#141a45"/>
      <path d="M0 178 L60 172 L110 176 L170 168 L240 176 L330 170 L420 177 L500 169 L600 175 L600 182 L0 182 Z" fill="#141a45"/>${lights}
      <rect y="182" width="600" height="48" fill="url(#yr-sea)"/>
      <g opacity=".35">${spots.map(([x], i) => `<rect class="yr-glint" style="--d:${(i * 0.55).toFixed(2)}s" x="${x - 16}" y="${190 + (i % 3) * 9}" width="32" height="2" rx="1" fill="${colors[i % colors.length]}"/>`).join('')}</g>
    </svg>`;
  }
  /* one pressed flower (the same flower as on a finished lesson card, js/app.js), in a skill's colour */
  const flower = (c, k) => `<svg viewBox="-20 -20 40 40" style="transform:rotate(${(k * 47) % 60 - 30}deg)" aria-hidden="true"><path d="M2 4c4 5 7 9 8 15" stroke="#7fa36a" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M6 11c4-1 6 0 8 2-3 1-6 0-8-2z" fill="#8fbf8a"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-7" rx="4.6" ry="7" fill="${c}" opacity=".82" transform="rotate(${a})"/>`).join('')}<circle r="3.2" fill="#f6d77e"/><circle r="3.2" fill="none" stroke="#e3a843" stroke-width=".6"/></svg>`;

  /* ───────── the card ───────── */
  let box = null, back = null;
  function open(m, year) {
    close(true);
    const y = count(m, year), name = m.first_name || G()?.firstName || '', n = esc(name);
    const tint = c => `color-mix(in srgb, ${c} 55%, #f3b8c9)`;   // the skill's colour, softened like a pressed petal
    const colors = [...y.skills.map(s => s.color), '#f6c453'];
    const MAX = 48, all = y.skills.flatMap(s => Array(s.n).fill(s.color)), shown = all.slice(0, MAX);
    const garden = y.lessons
      ? `<div class="yr-flowers">${shown.map((c, i) => `<i style="--i:${i}">${flower(tint(c), i + 1)}</i>`).join('')}${all.length > MAX ? `<span class="yr-more">+${all.length - MAX}</span>` : ''}</div>
         <p class="yr-legend">${y.skills.filter(s => s.n).map(s => `<span><i style="background:${tint(s.color)}"></i>${esc(s.name)} <b>${s.n}</b></span>`).join('')}</p>`
      : `<p class="yr-empty">Your first pressed flower is waiting for you next year.</p>`;
    const tile = (num, label) => `<div class="yr-tile"><b>${num}</b><span>${label}</span></div>`;
    const tiles = [tile(y.lessons, y.lessons === 1 ? 'lesson finished' : 'lessons finished'), tile(y.words, y.words === 1 ? 'word saved' : 'words saved'),
      y.tests ? tile(y.tests, y.tests === 1 ? 'practice test' : 'practice tests') : '',
      y.whole && y.days ? tile(y.days, y.days === 1 ? 'day of study' : 'days of study') : '', y.whole && y.hours ? tile(y.hours, 'hours of focus') : ''].join('');
    const pic = window.IELTSCharacter ? window.IELTSCharacter.portrait(m.gender, 76, m.avatar) : '';
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    back = document.createElement('div'); back.className = 'yr-back'; back.onclick = () => close();
    box = document.createElement('div'); box.className = 'yr-card' + (reduce ? ' is-still' : '');
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'yr-title');
    box.innerHTML = `${harbour(colors)}
      <button type="button" class="yr-x" aria-label="Close">×</button>
      <div class="yr-body">
        ${pic ? `<span class="yr-pic">${pic}</span>` : ''}
        <p class="yr-kick">${year} · A year in the course</p>
        <h2 id="yr-title">A whole year of work${n ? `, ${n}` : ''}.</h2>
        <p class="yr-sub">Look how far you’ve come.</p>
        <div class="yr-tiles">${tiles}</div>
        <h3 class="yr-h">${y.lessons ? 'A pressed flower for every lesson you finished' : 'Your pressed flowers'}</h3>
        ${garden}
        <div class="yr-note">${NOTE.map(p => `<p>${esc(p.replace(/\{n\}/g, name || 'this'))}</p>`).join('')}</div>
        ${korean(m) ? `<p class="yr-ko" lang="ko">${esc(KOREAN)} <small lang="en">${esc(KOREAN_EN)}</small></p>` : ''}
        <p class="yr-sign">${esc(SIGN)}</p>
        <button type="button" class="yr-ok">Into ${year + 1}</button>
      </div>`;
    const was = document.activeElement;
    document.body.append(back, box);
    requestAnimationFrame(() => { back?.classList.add('is-on'); box?.classList.add('is-on'); });
    box.querySelector('.yr-x').onclick = box.querySelector('.yr-ok').onclick = () => close();
    box.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (e.key === 'Tab') { const f = [...box.querySelectorAll('button')], i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
    });
    box._was = was; box.querySelector('.yr-ok').focus({ preventScroll: true });
  }
  function close(now) {
    const b = box, k = back; box = back = null; if (!b) return;
    const was = b._was; b.classList.remove('is-on'); k?.classList.remove('is-on');
    setTimeout(() => { b.remove(); k?.remove(); }, now ? 0 : 350);
    if (!now && was?.focus) was.focus({ preventScroll: true });
  }

  /* ───────── when to show it ───────── */
  let chip = null;
  function paint() {
    const m = student(), here = m && onHome() && inWindow(), year = yearOf();
    if (!here) { chip?.remove(); chip = null; return; }
    if (!chip) {
      chip = document.createElement('button'); chip.type = 'button'; chip.className = 'yr-chip';
      chip.innerHTML = `<svg viewBox="-12 -12 24 24" aria-hidden="true"><g stroke="currentColor" stroke-width="1.8" stroke-linecap="round">${[0, 45, 90, 135].map(a => `<line x1="0" y1="-9" x2="0" y2="9" transform="rotate(${a})"/>`).join('')}</g></svg>Your ${year}`;
      chip.onclick = () => open(student(), year); document.body.appendChild(chip);
    }
    const k = 'ielts-year-seen:' + m.id, seen = get(k, []);
    if (!seen.includes(year)) { put(k, [...seen, year]); setTimeout(() => { if (onHome() && student()) open(student(), year); }, 900); }
  }
  addEventListener('hashchange', paint);
  let tries = 0; const wait = setInterval(() => { if (student() || ++tries > 60) { clearInterval(wait); paint(); } }, 500);   // after sign-in (js/gate.js)

  window.IELTSYearReview = {
    /* open the card now, e.g. IELTSYearReview.preview() or IELTSYearReview.preview(2027); works for the teacher too */
    preview(year = yearOf()) { const m = G()?.member; if (!m) return 'Sign in first.'; open(m, year); return 'shown'; },
    count(year = yearOf()) { const m = G()?.member; return m ? count(m, year) : null; }
  };
})();
