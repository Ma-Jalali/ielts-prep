/* IELTS Prep · redraw a page in place. Choosing an answer (or saving online) makes app.js draw the page's HTML again.
   Replacing the whole page each time stopped the recording that was playing and made the screen flash, so this file
   compares the new HTML with the HTML drawn before and changes only what is different.
   - draw(root, html)   a new page: replaces everything.
   - patch(root, html)  the same page again: true when it was changed in place, false when it could not be (then draw).
   Everything the page added by itself since then (a playing recording, highlights, open toggles, timers, the scroll of
   each pane) stays, because it is not in either HTML. After a patch, document gets the event 'ielts-patched'. */
(() => {
  const inert = document.implementation.createHTMLDocument('');   // no pictures or recordings load in here
  const parse = html => { const el = inert.createElement('div'); el.innerHTML = html; return el; };
  let root = null, tree = null, live = new WeakMap();   // tree: the HTML drawn last; live: each of its nodes → the node on the page

  function pair(t, l) { live.set(t, l); for (let a = t.firstChild, b = l.firstChild; a && b; a = a.nextSibling, b = b.nextSibling) pair(a, b); }
  function draw(el, html) { el.innerHTML = html; root = el; tree = parse(html); live = new WeakMap(); pair(tree, el); }
  const fresh = n => { const c = document.importNode(n, true); pair(n, c); return c; };
  const same = (a, b) => a.nodeName === b.nodeName && (a.id || '') === (b.id || '');

  /* the header drawings number their colours anew each time (xsa1, xsa2 … and the grain's seed, in js/sheet-art.js): the same drawing otherwise */
  const art = x => x.outerHTML.replace(/\bxsa\d+/g, 'xsa').replace(/ seed="\d+"/g, '');
  const sameArt = (a, b) => a.nodeName.toLowerCase() === 'svg' && b.innerHTML.includes('xsa') && art(a) === art(b);

  function attrs(o, n, l) {
    for (const { name } of [...o.attributes]) if (!n.hasAttribute(name)) { if (name === 'class') o.classList.forEach(c => l.classList.remove(c)); else l.removeAttribute(name); }
    for (const { name, value } of [...n.attributes]) { if (o.getAttribute(name) === value) continue;
      if (name === 'class') { o.classList.forEach(c => { if (!n.classList.contains(c)) l.classList.remove(c); }); n.classList.forEach(c => l.classList.add(c)); }   // classes the page added stay
      else l.setAttribute(name, value); }
  }
  /* a saved field shows the saved answer, whatever was typed or chosen since the last drawing */
  function field(n, l) {
    if (!n.matches('[data-save], [data-sheet-done], [data-done]')) return;
    if (n.type === 'checkbox' || n.type === 'radio') { if (l.checked !== n.hasAttribute('checked')) l.checked = n.hasAttribute('checked'); return; }
    if (!/^(INPUT|SELECT|TEXTAREA)$/.test(n.nodeName) || l.value === n.value) return;
    l.value = n.value;
    const face = n.closest('.xs-pick')?.querySelector('.xs-pick-face'), lf = l.closest('.xs-pick')?.querySelector('.xs-pick-face'); if (face && lf) lf.innerHTML = face.innerHTML;   // the "Choose" box (js/sheet.js)
  }
  /* o → n: false when the page's own node can no longer be found, so the caller swaps the part around it */
  function node(o, n, l) {
    if (o.nodeType !== 1) { if (o.data !== n.data) { if (l.data !== o.data) return false; l.data = n.data; } live.set(n, l); return true; }
    attrs(o, n, l);
    if (!kids(o, n, l)) return false;
    live.set(n, l); field(n, l); return true;
  }
  function kids(o, n, l) {
    const A = [...o.childNodes], B = [...n.childNodes]; let s = 0, e = 0;
    while (s < A.length && s < B.length && same(A[s], B[s])) s++;
    while (e < A.length - s && e < B.length - s && same(A[A.length - 1 - e], B[B.length - 1 - e])) e++;
    const here = x => { const m = live.get(x); return m && m.parentNode === l ? m : null; };
    const one = (a, b) => { const m = here(a);
      if (m && sameArt(a, b)) { live.set(b, m); return true; }
      if (!m) { if (a.isEqualNode(b)) { const k = live.get(a); return k ? node(a, b, k) : true; }   // moved by the page (inside a highlight), and nothing to change
        const i = A.indexOf(a), c = l.childNodes.length === A.length ? l.childNodes[i] : null; if (!c || c.nodeName !== a.nodeName) return false; c.replaceWith(fresh(b)); return true; }
      if (!node(a, b, m)) { if (b.nodeType !== 1) return false; m.replaceWith(fresh(b)); }
      return true; };
    for (let i = 0; i < s; i++) if (!one(A[i], B[i])) return false;
    for (let i = 1; i <= e; i++) if (!one(A[A.length - i], B[B.length - i])) return false;
    const out = A.slice(s, A.length - e), add = B.slice(s, B.length - e); if (!out.length && !add.length) return true;
    const gone = out.map(here); if (gone.includes(null)) return false;
    let at = null;
    if (!gone.length) { if (e) { at = here(A[A.length - e]); if (!at) return false; } else if (s) { const p = here(A[s - 1]); if (!p) return false; at = p.nextSibling; } else at = l.firstChild; }
    else at = gone[gone.length - 1].nextSibling;
    gone.forEach(x => x.remove()); add.forEach(x => l.insertBefore(fresh(x), at)); return true;
  }
  function patch(el, html) {
    if (el !== root || !tree || live.get(tree.firstElementChild)?.parentNode !== el) return false;   // another page was drawn since
    const next = parse(html); if (!node(tree, next, el)) return false;
    tree = next; document.dispatchEvent(new Event('ielts-patched')); return true;
  }
  window.IELTSPatch = { draw, patch };
})();
