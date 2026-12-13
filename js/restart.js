/* IELTS · "Start again": clear an exercise so it can be done again on a clean page.
   A student asked for it: "a button that deletes all my previous answers and clears all the highlights, so when I retry
   the same exercise I start fresh."

   The buttons are drawn by js/sheet.js and js/ielts.js with data-restart:
     "page"      the whole page: a practice exercise, a full Cambridge test, or every exercise on a Learn page
     "ex:<id>"   one exercise inside a Learn page (its id in the lesson file)
   One tap opens a small window that says exactly what will go (answers, highlights and notes, ticks in the answer key,
   the score, where each recording stopped), with "Keep my highlights" as an option. Then everything goes at once:
   the answers on this device and online, the highlights, the recordings rewind, a test's timers and tabs reset, and the
   page scrolls back to the start. For about ten seconds "Undo" puts it all back exactly as it was.

   What stays: the "I have finished" tick (the course map still shows the exercise as done), Writing answers on
   Learn pages, and everything on other pages.

   Online saving: state.cleared remembers which questions were cleared and when (js/cloud.js merge), so a phone or a
   laptop that still holds the old answers cannot bring them back. app.js calls createIELTSRestart(…) once. */
window.createIELTSRestart = function ({ getState, save, rerender, lesson, toast, kit, locked, lockedMsg, me }) {
  const isQ = b => /^ie(Gap|Table|Diagram|Choice|Multi|Match|TFNG)$/.test(b && b.type);
  const hit = (k, p) => k === p || k.startsWith(p + '-');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
  const IC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/></svg>';

  /* every object inside x (the lesson data), depth first */
  const walk = (x, out = []) => { if (Array.isArray(x)) x.forEach(y => walk(y, out)); else if (x && typeof x === 'object') { out.push(x); for (const k in x) if (x[k] && typeof x[k] === 'object') walk(x[k], out); } return out; };

  /* what a button clears: the question ids (answers are saved under "<id>" and "<id>-…"), the other keys, and the highlights */
  function scopeOf(spec) {
    const all = walk(lesson);
    if (spec.startsWith('ex:')) {
      const id = spec.slice(3), ex = all.find(o => o.id === id && Array.isArray(o.blocks) && !o.type);
      if (!ex) return null;
      const qs = walk(ex.blocks).filter(isQ).map(b => b.id).filter(Boolean), ids = new Set(qs);
      return { kind: 'exercise', title: ex.title || 'this exercise', prefixes: [...qs, `${id}-mk`], hl: k => ids.has(k) || k === `${id}-passage`,
        root: () => document.getElementById('ex-' + id), top: () => document.getElementById('ex-' + id) };
    }
    const qs = all.filter(isQ).map(b => b.id).filter(Boolean), exam = all.find(o => o.type === 'ieExam');
    const exs = all.filter(o => o.type === 'exercises').flatMap(o => o.items || []).filter(x => x && x.id);
    const prefixes = [...qs, `${lesson.id}-mk`, ...exs.map(x => `${x.id}-mk`), ...(exam ? [`${exam.id}-key`] : [])];
    return { kind: exam ? 'test' : exs.length > 1 ? 'exercises' : 'exercise', title: lesson.title, exam, many: exs.length, prefixes, hl: () => true,
      root: () => document.querySelector('#main article.xs') || document.getElementById('main'), top: () => document.querySelector('#main article.xs') };
  }
  const owns = (sc, k) => sc.prefixes.some(p => hit(k, p));
  const isMark = (sc, k) => /-mk(-|$)/.test(k) && owns(sc, k);
  const filled = v => v !== undefined && v !== null && v !== '' && v !== false;
  const posKeys = sc => { const r = sc.root(); return r ? [...new Set([...r.querySelectorAll('.xp[data-key]')].map(p => 'ielts-pos-' + p.dataset.key))] : []; };
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };

  /* what there is to clear, for the window */
  function tally(sc) {
    const st = getState(), V = st.values || {};
    let answers = 0, ticks = 0; for (const k in V) if (owns(sc, k) && filled(V[k])) { if (isMark(sc, k)) ticks++; else if (!/-key$/.test(k)) answers++; }
    const marked = Object.keys(st.checked || {}).filter(k => owns(sc, k) && st.checked[k]).length;
    const hl = window.IELTSHighlights ? window.IELTSHighlights.count(sc.hl) : { marks: 0, notes: 0 };
    const rec = posKeys(sc).filter(k => lsGet(k)).length;
    return { answers, ticks, marked, hl, rec, any: answers + ticks + marked + hl.marks + rec > 0 || Object.keys(V).some(k => owns(sc, k)) };
  }

  /* ── the window ── */
  let dlg = null, pendingScope = null;
  function ask(spec, from) {
    if (locked?.()) { toast(lockedMsg || 'Your teacher has closed the answers for now.'); return; }
    const sc = scopeOf(spec); if (!sc) return;
    const t = tally(sc);
    if (!t.any) { toast(sc.kind === 'test' ? 'Nothing to clear yet: this test is already fresh.' : 'Nothing to clear yet: this exercise is already fresh.'); return; }
    pendingScope = { spec, sc, from };
    const what = sc.kind === 'test' ? 'the whole test' : sc.kind === 'exercises' ? `all ${sc.many} exercises on this page` : 'this exercise';
    const rows = [
      t.answers && ['pen', plural(t.answers, 'answer'), 'Every box and choice will be empty again.'],
      t.hl.marks && ['hl', plural(t.hl.marks, 'highlight') + (t.hl.notes ? ` and ${plural(t.hl.notes, 'note')}` : ''), 'Highlights, underlines and the notes on them.', true],
      t.ticks && ['tick', plural(t.ticks, 'tick') + ' in the answer key', 'Your self-marking and your score.'],
      t.marked && !t.ticks && ['tick', sc.kind === 'test' ? 'Your marks and band score' : 'Your checked answers', 'The ticks and crosses from “Check answers”.'],
      t.rec && ['play', plural(t.rec, 'recording') + ' rewound', 'They start again from the beginning.']
    ].filter(Boolean);
    const icon = k => ({ pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>', hl: '<path d="m9 11 6-6 4 4-6 6z"/><path d="M9 11 5 15v4h4l4-4"/>', tick: '<path d="M20 6 9 17l-5-5"/>', play: '<path d="M8 5.5v13l10.5-6.5z"/>' })[k];
    if (!dlg) { dlg = document.createElement('dialog'); dlg.className = 'rs-dlg'; dlg.setAttribute('aria-labelledby', 'rs-title'); document.body.append(dlg);
      dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); const b = e.target.closest('[data-rs]'); if (!b) return; if (b.dataset.rs === 'go') go(); else dlg.close(); });
      dlg.addEventListener('close', () => { pendingScope?.from?.isConnected && pendingScope.from.focus({ preventScroll: true }); }); }
    dlg.innerHTML = `<form method="dialog" class="rs-in">
      <span class="rs-ic">${IC}</span>
      <h2 id="rs-title">${sc.kind === 'test' ? 'Start the test again?' : sc.kind === 'exercises' ? 'Start the exercises again?' : 'Start again?'}</h2>
      <p class="rs-lead">You will do ${what} again on a clean page${sc.kind === 'exercise' && sc.title ? `: <b>${esc(sc.title)}</b>` : ''}. This clears:</p>
      <ul class="rs-list">${rows.map(([k, b, s, isHl]) => `<li${isHl ? ' data-rs-hl' : ''}><span class="rs-li-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon(k)}</svg></span><span><b>${b}</b><small>${s}</small></span></li>`).join('')}</ul>
      ${t.hl.marks ? `<label class="rs-keep"><input type="checkbox" data-rs-keep> <span>Keep my highlights and notes</span></label>` : ''}
      <p class="rs-stays">Your “I have finished” tick and your progress in the course stay. You can undo this for a few seconds.</p>
      <div class="rs-btns"><button type="button" class="btn-quiet" data-rs="no" autofocus>Cancel</button><button type="button" class="btn rs-go" data-rs="go">${IC}<span>Clear and start again</span></button></div></form>`;
    const keep = dlg.querySelector('[data-rs-keep]'); keep?.addEventListener('change', () => dlg.querySelector('[data-rs-hl]')?.classList.toggle('is-kept', keep.checked));
    dlg.showModal();
  }

  /* ── clear, and keep what was there for Undo ── */
  let undoData = null, bar = null, barT = 0;
  function go() {
    const p = pendingScope; if (!p) return; const { sc } = p, keepHl = !!dlg.querySelector('[data-rs-keep]')?.checked; dlg.close();
    const st = getState(), now = Date.now(), snap = { values: {}, checked: {}, revealed: {}, cleared: {}, pos: {}, hl: null };
    const n = tally(sc);
    for (const box of ['values', 'checked', 'revealed']) { const o = st[box] || {}; for (const k of Object.keys(o)) if (owns(sc, k)) { snap[box][k] = o[k]; delete o[k]; } }
    st.cleared = st.cleared || {}; for (const pf of sc.prefixes) { snap.cleared[pf] = st.cleared[pf]; st.cleared[pf] = now; }
    const r = sc.root(); r?.querySelectorAll('audio').forEach(a => { try { a.pause(); a.currentTime = 0; } catch (e) { /* not loaded */ } });
    for (const k of posKeys(sc)) { const v = lsGet(k); if (v !== null) { snap.pos[k] = v; try { localStorage.removeItem(k); } catch (e) { /* private mode */ } } }
    if (!keepHl && window.IELTSHighlights) snap.hl = window.IELTSHighlights.clear(sc.hl);
    if (sc.exam) kit?.resetExam?.(sc.exam.id);
    save(); rerender();
    /* back to the start of the exercise, with its answers folded away */
    requestAnimationFrame(() => { const top = sc.top(); if (!top) return;
      top.querySelectorAll('details.is-key[open], details.xs-fold.is-key[open], details.xl-key[open], details.is-script[open]').forEach(d => { d.open = false; });
      if (top.tagName === 'DETAILS') top.open = true;
      const head = (document.querySelector('.masthead')?.offsetHeight || 0) + 12;
      window.scrollTo({ top: Math.max(0, top.getBoundingClientRect().top + scrollY - head), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
    undoData = { sc, snap };
    const bits = [n.answers && plural(n.answers, 'answer'), !keepHl && n.hl.marks && plural(n.hl.marks, 'highlight')].filter(Boolean);
    showBar(`${me?.() ? `Fresh start, ${esc(me())}!` : 'Fresh start!'} ${bits.length ? `${bits.join(' and ')} cleared.` : 'Everything is cleared.'}`);
  }
  function undo() {
    const u = undoData; if (!u) return; undoData = null; hideBar();
    const st = getState();
    for (const box of ['values', 'checked', 'revealed']) { st[box] = st[box] || {}; Object.assign(st[box], u.snap[box]); }
    st.cleared = st.cleared || {}; for (const [pf, t] of Object.entries(u.snap.cleared)) { if (t === undefined) delete st.cleared[pf]; else st.cleared[pf] = t; }
    if (!Object.keys(st.cleared).length) delete st.cleared;
    for (const [k, v] of Object.entries(u.snap.pos)) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
    if (u.snap.hl && window.IELTSHighlights) window.IELTSHighlights.restore(u.snap.hl);
    save(); rerender(); toast('Your answers are back.');
  }

  /* the little bar at the bottom with Undo (the normal toast has no button) */
  function showBar(msg) { hideBar(); bar = document.createElement('div'); bar.className = 'rs-bar'; bar.setAttribute('role', 'status');
    bar.innerHTML = `<span class="rs-bar-ic">${IC}</span><span class="rs-bar-tx">${msg}</span><button type="button" class="rs-undo">Undo</button><button type="button" class="rs-x" aria-label="Close">×</button><i class="rs-bar-t" aria-hidden="true"></i>`;
    document.body.append(bar); requestAnimationFrame(() => bar?.classList.add('show'));
    bar.querySelector('.rs-undo').addEventListener('click', undo); bar.querySelector('.rs-x').addEventListener('click', () => { undoData = null; hideBar(); });
    barT = setTimeout(() => { undoData = null; hideBar(); }, 10000); }
  function hideBar() { clearTimeout(barT); const b = bar; bar = null; if (!b) return; b.classList.remove('show'); setTimeout(() => b.remove(), 300); }

  document.addEventListener('click', e => { const b = e.target.closest?.('[data-restart]'); if (!b) return; e.preventDefault(); e.stopPropagation(); ask(b.dataset.restart, b); }, true);
  /* leaving the page ends the chance to undo (the bar would point at the wrong exercise) */
  addEventListener('hashchange', () => { undoData = null; hideBar(); });
  return { ask, undo };
};
