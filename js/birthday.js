/* IELTS Prep · birthday morning. On a student's birthday their home page opens a card: a morning sky with the sun
   coming up, a string of paper lanterns and petals in the air, their character, "Happy birthday" and a short note.
   For a student whose first language is Korean (Students page), also 생일 축하해요 and a small bowl of miyeokguk
   (the seaweed soup eaten on birthdays in Korea).
   - The birthday is the day and month the teacher sets on the Students page (the character designer, Basics), kept
     with the student's character on the server (avatar.birthday = 'MM-DD'), never in the website's files.
     A birthday on 29 February is celebrated on 28 February in other years.
   - It opens by itself once that day, on the home page (the device's own date). All that day a small
     "Your birthday" button on the home page opens it again.
   - Only for students; the teacher is not shown it. To see it, run IELTSBirthday.preview() in the browser console.
   Words: change TITLE, KOREAN, NOTE and SIGN below freely. {n} is the student's first name. */
(() => {
  const TITLE = 'Happy birthday, {n}.';
  const KOREAN = '생일 축하해요', KOREAN_EN = 'Happy birthday';   // the Korean line and the miyeokguk: only for a student whose first language is Korean
  const NOTE = [
    'Today is your day. Be gentle with yourself, eat something delicious, and if you open a lesson at all, let it be just for fun.',
    'The course will be right here tomorrow.'];
  const SOUP = 'Have you had your miyeokguk yet?';
  const SIGN = 'Have a beautiful day.';

  const G = () => window.IELTS_GATE;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage full */ } };
  const student = () => { const g = G(); return g?.member && !g.isAdmin && g.firstName ? g.member : null; };
  const korean = m => (m?.lang || m?.first_language) === 'ko';   // their first language, set by the teacher on the Students page
  const onHome = () => !location.hash || location.hash === '#' || location.hash === '#/';
  const bdayOf = m => { const v = String(m?.avatar?.birthday || ''); return /^\d{2}-\d{2}$/.test(v) ? v.split('-').map(Number) : null; };
  const isToday = (m, d = new Date()) => { const b = bdayOf(m); if (!b) return false; const [bm, bd] = b, leap = new Date(d.getFullYear(), 1, 29).getMonth() === 1;
    return d.getMonth() + 1 === bm && (d.getDate() === bd || (bm === 2 && bd === 29 && !leap && d.getDate() === 28)); };

  /* ───────── the pictures ───────── */
  function morning() {
    const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
    const LAMP = ['#f28bab', '#f6c453', '#ef8a5b', '#a993dd', '#7fc4b8', '#f7b3c8', '#f6c453', '#ef8a5b'];
    /* the string of lanterns, hanging in a soft curve across the sky */
    const cord = 'M-10 30 Q300 92 610 30';
    const at = t => { const x = -10 + 620 * t, y = (1 - t) * (1 - t) * 30 + 2 * (1 - t) * t * 92 + t * t * 30; return [x, y]; };
    const lamps = LAMP.map((c, i) => { const [x, y] = at((i + 0.5) / LAMP.length);
      return `<g class="bd-lamp" style="--d:${(i * .37).toFixed(2)}s" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="bd-sway"><line y1="0" y2="6" stroke="#8a6a4a" stroke-width="1"/>
        <rect x="-7" y="6" width="14" height="3" rx="1" fill="#8a6a4a"/><ellipse cy="20" rx="12" ry="13" fill="${c}"/><ellipse cy="20" rx="12" ry="13" fill="url(#bd-glow)"/>
        <path d="M-6 9 Q-9 20 -6 31 M0 7 V33 M6 9 Q9 20 6 31" stroke="#fff" stroke-opacity=".35" stroke-width="1" fill="none"/><rect x="-6" y="31" width="12" height="3" rx="1" fill="#8a6a4a"/><line y1="34" y2="42" stroke="${c}" stroke-width="1.6"/></g></g>`; }).join('');
    const petals = [...Array(14)].map((_, i) => `<ellipse class="bd-petal" style="--d:${(rnd(i, 1) * 6).toFixed(2)}s;--x:${(rnd(i, 2) * 40 - 20).toFixed(0)}px" cx="${(rnd(i, 3) * 600).toFixed(0)}" cy="${(rnd(i, 4) * 60).toFixed(0)}" rx="3" ry="5" fill="${['#f7b3c8', '#f28bab', '#fde2ea'][i % 3]}" transform="rotate(${(rnd(i, 5) * 180).toFixed(0)} ${(rnd(i, 3) * 600).toFixed(0)} ${(rnd(i, 4) * 60).toFixed(0)})"/>`).join('');
    return `<svg class="bd-sky" viewBox="0 0 600 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="bd-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd7f5"/><stop offset=".55" stop-color="#fde1d3"/><stop offset="1" stop-color="#ffe9c2"/></linearGradient>
        <radialGradient id="bd-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d8"/><stop offset=".55" stop-color="#ffd47a"/><stop offset="1" stop-color="#ffd47a" stop-opacity="0"/></radialGradient>
        <radialGradient id="bd-glow" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
      <rect width="600" height="230" fill="url(#bd-dawn)"/>
      <circle class="bd-sunrays" cx="300" cy="196" r="96" fill="url(#bd-sun)"/><circle cx="300" cy="196" r="34" fill="#ffe08f"/>
      <g fill="#fff" opacity=".8"><ellipse cx="110" cy="120" rx="46" ry="11"/><ellipse cx="140" cy="112" rx="26" ry="11"/><ellipse cx="480" cy="104" rx="40" ry="9"/><ellipse cx="505" cy="97" rx="22" ry="9"/></g>
      <path d="M0 190 Q120 150 240 184 T600 176 V230 H0 Z" fill="#b9d9a8"/><path d="M0 206 Q160 178 330 204 T600 198 V230 H0 Z" fill="#9cc98e"/>
      <g fill="#f7b3c8">${[60, 150, 420, 520, 570].map((x, i) => `<circle cx="${x}" cy="${200 + (i % 2) * 8}" r="3"/><circle cx="${x + 6}" cy="${204 + (i % 2) * 8}" r="2.4" fill="#fde2ea"/>`).join('')}</g>
      <path d="${cord}" fill="none" stroke="#8a6a4a" stroke-width="1.4"/>${lamps}
      ${petals}
    </svg>`;
  }
  /* a small bowl of miyeokguk: a white bowl, seaweed in the broth and a little steam */
  const bowl = `<svg class="bd-bowl" viewBox="0 0 64 52" aria-hidden="true"><g class="bd-steam" fill="none" stroke="#c9ced8" stroke-width="2" stroke-linecap="round"><path d="M24 14c-3-4 3-6 0-11"/><path d="M33 13c-3-4 3-6 0-11"/><path d="M42 14c-3-4 3-6 0-11"/></g>
    <ellipse cx="33" cy="22" rx="26" ry="6" fill="#7d5a3a"/><ellipse cx="33" cy="22" rx="23" ry="4.4" fill="#a7865f"/><path d="M16 21c4 2 8-1 12 1s8 1 12 0 7 2 9 0" stroke="#3f5f3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M7 22h52c0 14-11 24-26 24S7 36 7 22z" fill="#fff"/><path d="M7 22h52c0 3-1 6-2 8H9c-1-2-2-5-2-8z" fill="#f2f4f8"/><path d="M24 44h18l-2 5H26z" fill="#e7e9f0"/>
    <path d="M14 30c6 3 32 3 38 0" stroke="#f28bab" stroke-width="1.6" fill="none" opacity=".7"/></svg>`;

  /* ───────── the card ───────── */
  let box = null, back = null;
  function open(m) {
    close(true);
    const name = m.first_name || G()?.firstName || '', fill = s => s.replace(/\{n\}/g, name).replace(/,\s*\./, '.');
    const pic = window.IELTSCharacter ? window.IELTSCharacter.portrait(m.gender, 76, m.avatar) : '';
    const today = new Date().toLocaleDateString('en-AU', { day: 'numeric', month: 'long' });
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    back = document.createElement('div'); back.className = 'bd-back'; back.onclick = () => close();
    box = document.createElement('div'); box.className = 'bd-card' + (reduce ? ' is-still' : '');
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'bd-title');
    box.innerHTML = `${morning()}
      <button type="button" class="bd-x" aria-label="Close">×</button>
      <div class="bd-body">
        ${pic ? `<span class="bd-pic">${pic}</span>` : ''}
        <p class="bd-kick">${esc(today)}</p>
        <h2 id="bd-title">${esc(fill(TITLE))}</h2>
        ${korean(m) ? `<p class="bd-ko" lang="ko">${esc(KOREAN)} <small lang="en">${esc(KOREAN_EN)}</small></p>` : ''}
        <div class="bd-note">${NOTE.map(p => `<p>${esc(fill(p))}</p>`).join('')}</div>
        ${korean(m) ? `<p class="bd-soup">${bowl}<span>${esc(SOUP)}</span></p>` : ''}
        <p class="bd-sign">${esc(SIGN)}</p>
        <button type="button" class="bd-ok">Thank you</button>
      </div>`;
    const was = document.activeElement;
    document.body.append(back, box);
    requestAnimationFrame(() => { back?.classList.add('is-on'); box?.classList.add('is-on'); });
    box.querySelector('.bd-x').onclick = box.querySelector('.bd-ok').onclick = () => close();
    box.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (e.key === 'Tab') { const f = [...box.querySelectorAll('button')], i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
    });
    box._was = was; box.querySelector('.bd-ok').focus({ preventScroll: true });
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
    const m = student(), here = m && onHome() && isToday(m);
    if (!here) { chip?.remove(); chip = null; return; }
    if (!chip) {
      chip = document.createElement('button'); chip.type = 'button'; chip.className = 'bd-chip';
      chip.innerHTML = `<svg viewBox="-12 -14 24 28" aria-hidden="true"><line y1="-14" y2="-9" stroke="currentColor" stroke-width="1.6"/><ellipse cy="0" rx="8" ry="9" fill="currentColor"/><rect x="-4" y="8" width="8" height="2.4" rx="1" fill="currentColor"/></svg>Your birthday`;
      chip.onclick = () => open(student()); document.body.appendChild(chip);
    }
    const year = new Date().getFullYear(), k = 'ielts-bday-seen:' + m.id, seen = get(k, []);
    if (!seen.includes(year)) { put(k, [...seen, year]); setTimeout(() => { if (onHome() && student()) open(student()); }, 900); }
  }
  addEventListener('hashchange', paint);
  addEventListener('ielts-look', paint);
  let tries = 0; const wait = setInterval(() => { if (student() || ++tries > 60) { clearInterval(wait); paint(); } }, 500);   // after sign-in (js/gate.js)

  window.IELTSBirthday = {
    /* open the card now; works for the teacher too */
    preview() { const m = G()?.member; if (!m) return 'Sign in first.'; open(m); return 'shown'; }
  };
})();
