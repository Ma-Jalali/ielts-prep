/* IELTS Prep · study time. Counts how long a student actively studies each day and, at 30 minutes, 1, 2, 3 and
   4 hours, shows a short card with their character and an encouraging message that uses their first name.
   - Active means: the app is on screen AND (they clicked, typed, scrolled or moved the pointer in the last 2 minutes,
     OR a recording or video is playing). A tab left open in the background does not count.
   - The count starts again each day (the device's own date). Kept per student on this device (localStorage).
     Two tabs open at once do not count twice: they share one "last counted" time.
   - Each milestone has 12 messages. They come in a shuffled order and none repeats until all 12 have been seen,
     so the same words come back only after about two weeks of daily study.
   - Only for students: the teacher (admin) is not counted. To preview a card, run IELTSStudyTime.preview(60)
     in the browser console (30, 60, 120, 180 or 240).
   Messages: {n} is the student's first name. Change, add or remove messages freely; each list needs at least two. */
(() => {
  const STEP = 15000, IDLE = 120000, SHOW = 9000;
  const MSG = {
    30: [
      'Well done, {n}! That’s 30 minutes of real study today.',
      '{n}, half an hour already. You’ve got this.',
      '30 minutes in, {n}. This is how Band 7 is built: one session at a time.',
      'Look at you, {n}! Half an hour of focus today.',
      'Nice work, {n}. 30 minutes done, and every minute counts.',
      '{n}, you’ve studied for 30 minutes. I’m proud of you.',
      'Half an hour, {n}! Your English is getting stronger right now.',
      '30 minutes today, {n}. Small steps every day make a big difference.',
      'Great start, {n}. That’s 30 focused minutes.',
      '{n}, 30 minutes of IELTS today. Keep this lovely rhythm going.',
      'You showed up today, {n}, and 30 minutes are already behind you. Well done.',
      'Brilliant, {n}! Half an hour well spent.'],
    60: [
      'One full hour, {n}! That’s real commitment.',
      '{n}, you’ve been studying for an hour. Well done, well done!',
      'An hour of IELTS today, {n}. Most people stop long before this.',
      '60 minutes, {n}! Your future self will thank you for this hour.',
      '{n}, one hour done. This is the kind of effort that moves a band score.',
      'A whole hour, {n}. I can see how much you want this.',
      'Well done, {n}. One hour of study, and you’re still going strong.',
      '{n}, that’s an hour today. Be proud of yourself.',
      'One hour, {n}! Step by step, you’re getting closer to Band 7.',
      'Amazing focus, {n}. A full hour of practice today.',
      '{n}, an hour of hard work. That’s how progress happens.',
      'Sixty minutes of IELTS, {n}. That’s a really good day’s work.'],
    120: [
      'Two hours, {n}! That’s serious dedication.',
      '{n}, you’ve studied for 2 hours today. Wow. Maybe stretch your legs for a minute?',
      '2 hours of focus, {n}. Not many students do this. You do.',
      'Well done, {n}! Two full hours. Have a glass of water: you’ve earned it.',
      '{n}, two hours today. Your hard work is going to show on test day.',
      'Two hours, {n}. That’s what real progress looks like.',
      'You’ve given your IELTS 2 hours today, {n}. That’s something to be proud of.',
      '{n}, 2 hours! Take a quick break, then come back fresh.',
      'Two hours of study, {n}. Band 7 gets closer with every one of them.',
      'Incredible effort, {n}. That’s 2 hours today.',
      '{n}, two hours in. You’re building something great here.',
      '2 hours, {n}! A short pause now will help you remember even more.'],
    180: [
      'Three hours, {n}! That’s amazing. Time for a proper break: your brain needs it to remember.',
      '{n}, you’ve studied for 3 hours today. I’m really impressed. Rest your eyes for a few minutes.',
      '3 hours of IELTS, {n}. That’s huge. Go for a short walk; it will help the learning stick.',
      'Wow, {n}. Three full hours. Have something to eat and come back when you’re ready.',
      '{n}, three hours today! You’re working so hard. Be kind to yourself and take a break.',
      'Three hours, {n}. That’s real dedication. A 10-minute break now is part of good studying.',
      '3 hours, {n}! Very few people study like this. Stand up, stretch, breathe.',
      '{n}, that’s 3 hours. You should be proud. Your mind will thank you for a rest.',
      'Three hours of focus, {n}. Brilliant. Step away for a bit: the lessons will still be here.',
      '{n}, 3 hours today! Remember: rest is part of the plan, too.',
      'Incredible, {n}. Three hours. Get some fresh air before the next part.',
      '3 hours in, {n}. You’ve done so much today. A break will help you do even more.'],
    240: [
      'Four hours, {n}! That’s an outstanding day. You’ve done more than enough: rest now.',
      '{n}, 4 hours of study today. I’m so proud of you. Please take a real break.',
      'Four full hours, {n}. That’s extraordinary. Sleep and rest will help all of this stick.',
      '{n}, you’ve given 4 hours to your IELTS today. Time to relax: you’ve earned it.',
      '4 hours, {n}! What a day. Close the books for a while and do something you enjoy.',
      '{n}, four hours. That’s real determination. Tomorrow will be easier because of today.',
      'Four hours of study, {n}. Amazing. Now look after yourself: water, food, rest.',
      '{n}, 4 hours! You’ve worked so hard today. Let your brain rest so it can remember.',
      'An incredible 4 hours, {n}. Be proud, and be kind to yourself tonight.',
      '{n}, four hours today. That’s the effort of someone who is going to reach Band 7.',
      '4 hours, {n}. Wonderful work. A long break now is the smartest next step.',
      'Four hours, {n}! You’ve done a brilliant day’s work. See you tomorrow?']
  };
  const LABEL = { 30: '30 minutes today', 60: '1 hour today', 120: '2 hours today', 180: '3 hours today', 240: '4 hours today' };
  const MILES = Object.keys(MSG).map(Number).sort((a, b) => a - b);

  const G = () => window.IELTS_GATE;
  const student = () => { const g = G(); return g?.member && !g.isAdmin && g.firstName ? g.member : null; };
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage full */ } };
  const today = () => { const t = new Date(); return `${t.getFullYear()}-${t.getMonth() + 1}-${t.getDate()}`; };

  let lastAct = Date.now();
  ['pointerdown', 'pointermove', 'keydown', 'scroll', 'wheel', 'touchstart', 'input'].forEach(e => addEventListener(e, () => { lastAct = Date.now(); }, { passive: true, capture: true }));
  const playing = () => [...document.querySelectorAll('audio, video')].some(m => !m.paused && !m.ended);

  /* the next message for a milestone: a shuffled round of all its messages, none repeated until the round is used up */
  function pick(min, m) {
    const k = 'ielts-study-msgs:' + m.id, all = get(k, {}), list = MSG[min];
    let q = (all[min]?.q || []).filter(i => i < list.length);
    if (!q.length) { q = list.map((_, i) => i); for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; }
      if (q.length > 1 && q[0] === all[min]?.last) q.push(q.shift()); }   // never the same message twice in a row
    const i = q.shift(); all[min] = { q, last: i }; put(k, all);
    return list[i].replace(/\{n\}/g, m.first_name || G().firstName);
  }

  let card = null, hideT = 0;
  function show(min, text, m) {
    card?.remove(); clearTimeout(hideT);
    const pic = window.IELTSCharacter ? window.IELTSCharacter.portrait(m.gender, 56, m.avatar) : '';
    card = document.createElement('div'); card.className = 'st-card'; card.setAttribute('role', 'status'); card.setAttribute('aria-live', 'polite');
    card.innerHTML = `${pic ? `<span class="st-pic">${pic}</span>` : ''}<span class="st-tx"><small>${esc(LABEL[min])}</small><b>${esc(text)}</b></span><button type="button" class="st-x" aria-label="Close">×</button>`;
    document.body.appendChild(card);
    requestAnimationFrame(() => card?.classList.add('is-on'));
    const out = () => { const c = card; if (!c) return; c.classList.remove('is-on'); setTimeout(() => c.remove(), 400); if (card === c) card = null; };
    const later = () => { clearTimeout(hideT); hideT = setTimeout(out, SHOW); };
    card.querySelector('.st-x').onclick = out;
    card.addEventListener('mouseenter', () => clearTimeout(hideT)); card.addEventListener('mouseleave', later);   // stays while the pointer is on it
    later();
  }

  function tick() {
    const m = student(); if (!m || document.visibilityState !== 'visible') return;
    const k = 'ielts-study:' + m.id, now = Date.now();
    let st = get(k, null); if (!st || st.day !== today()) st = { day: today(), ms: 0, shown: [], last: now };
    if (now - lastAct < IDLE || playing()) st.ms += Math.max(0, Math.min(now - (st.last || now), STEP * 2));   // a sleeping laptop does not count
    st.last = now;
    /* a log of every day's study time, kept for the year in review (js/yearreview.js): { since: '2026-12-20', days: { '2026-12-20': ms } } */
    const t = new Date(), iso = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`, lk = 'ielts-study-log:' + m.id;
    const log = get(lk, null) || { since: iso, days: {} }; if (log.days[iso] !== st.ms) { log.days[iso] = st.ms; put(lk, log); }
    const due = MILES.filter(x => st.ms >= x * 60000 && !st.shown.includes(x));
    if (due.length) { st.shown.push(...due); put(k, st); const top = due[due.length - 1]; show(top, pick(top, m), m); return; }   // only the highest, if several are due at once
    put(k, st);
  }
  setInterval(tick, STEP);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { const m = student(); if (m) { const k = 'ielts-study:' + m.id, st = get(k, null); if (st) { st.last = Date.now(); put(k, st); } } } });   // time away does not count

  window.IELTSStudyTime = {
    MSG,
    /* show a card now, e.g. IELTSStudyTime.preview(120); works for the teacher too */
    preview(min = 30) { const m = G()?.member; if (!m || !MSG[min]) return 'Use 30, 60, 120, 180 or 240.'; show(min, pick(min, { ...m, id: m.id + '-preview' }), m); return 'shown'; },
    today() { const m = student(); const st = m && get('ielts-study:' + m.id, null); return st && st.day === today() ? Math.round(st.ms / 60000) + ' min' : '0 min'; }
  };
})();
