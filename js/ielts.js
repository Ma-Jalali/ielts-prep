/* IELTS · question types and test screens — the blocks a teacher adds in Studio (Add block → IELTS …).
   app.js calls createIELTSKit(ctx) and adds these block types to the lesson renderer. Every answer is saved in the
   normal lesson state (state.values / state.checked), so it syncs online and appears in My notebook.

   Every question block has: id, from (its first question number, e.g. 14), instruction (the rubric), and optional
   rule (the word limit, e.g. 'NO MORE THAN TWO WORDS AND/OR A NUMBER') with max (the number of words, e.g. 2; it shows the limit — any answer listed is accepted, even a longer form the key allows).
   Students can highlight the words of every question block (data-hl, js/highlight.js).
   Answers are checked without caring about capitals or extra spaces; several right answers are separated by | .

   ieChoice   multiple choice, one answer:  items: [{ q, options: ['…', '…', '…'], answer: 'B' }]   (3 options in Listening, 4 in Reading)
   ieMulti    choose TWO / THREE letters:   q, options: [...], answers: ['A', 'D'], pick: 2
   ieMatch    a box of options matched to questions (features, people, paragraphs, sentence endings, headings,
              classification, map letters):  boxTitle, numbering: 'letters' | 'roman', options: ['…'], reuse: true|false,
              items: [{ q, answer: 'C' }]   (answer is the letter, or the roman numeral for headings)
   ieTFNG     TRUE / FALSE / NOT GIVEN or YES / NO / NOT GIVEN:  kind: 'tfng' | 'ynng', items: [{ q, answer: 'TRUE' }]
   ieGap      completion, typed or from a box:  layout: 'sentences' | 'summary' | 'notes' | 'form' | 'flow' | 'short',
              title, text: lines with gaps written [[answer]] or [[answer|other answer]], bank?: ['A …', 'B …'] (then the
              gaps take a letter, as in "summary completion with a box"). notes: a line starting '# ' is a heading,
              '- ' a bullet. form: 'Label: [[…]]'. flow: one box per line. short: one question per line.
   ieTable    table completion:  title, columns: ['…'], rows: [['cell', 'text with [[answer]]'], …]
   ieDiagram  diagram / map / plan labelling:  src (picture), alt, labels: [{ x, y, answer }] (x, y in % of the picture),
              bank?: ['A …'] (then each label takes a letter)
   ieTest     the computer-delivered test screen: the passage (or a recording) on the left, the questions on the right,
              each scrolling on its own:  title, minutes?, passage: { title, text } (paragraphs split by a blank line;
              a paragraph starting 'A ' … shows its letter), audio?: { src }, blocks: [question blocks]
   ieAudio    a recording from anywhere (mp3/m4a link, Google Drive, Dropbox, OneDrive, SoundCloud, YouTube, Vimeo):
              title, src, once?: true (exam mode: plays once, no pausing or seeking), transcript?
   ieVideo    a video (YouTube, Vimeo, Google Drive, mp4 link):  title, src, caption?
   ieWriting  a Writing task:  task: 1 | 2, prompt, src? (the Task 1 picture), alt?, minutes: 20 | 40, minWords: 150 | 250
              — the task card, the answer box with a live word count and an optional timer
   ieSpeaking a Speaking part:  part: 1 | 2 | 3, topic, questions: ['…'] (Parts 1, 3) or say: ['…'], explain: '…' (Part 2),
              prepare: 60, talk: 120 — the cue card, timers and a voice recorder (recordings stay on the device) */
window.createIELTSKit = function ({ getState, save, rerender, esc, strip, icon, toast, findBlock, confetti, inner }) {
  const st = () => getState();
  const val = k => st().values[k] ?? '';
  const set = (k, v) => { st().values[k] = v; save(); };
  const B = {};
  const LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const ROM = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii', 'xiii', 'xiv', 'xv'];
  const norm = s => String(s ?? '').toLowerCase().replace(/[’']/g, "'").replace(/[.,;:!?]+$/g, '').replace(/\s+/g, ' ').trim();
  const words = s => String(s || '').trim().split(/\s+/).filter(Boolean);
  const alts = a => String(a ?? '').split('|').map(norm).filter(Boolean);
  const ok = (ans, given, max) => { const g = norm(given); if (!g) return false; return alts(ans).includes(g); };   // every listed answer is right, even a longer form the key accepts (e.g. 'the 13th of January'); max only guides the writer
  const from = b => Number(b.from) || 1;
  const range = (b, n) => n > 1 ? `Questions ${from(b)}–${from(b) + n - 1}` : `Question ${from(b)}`;
  const checked = b => !!st().checked[b.id];
  const teacher = () => !!st().teacher;
  const fmt = t => esc(String(t ?? '')).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');   // **bold** in instructions

  /* ───────── shared pieces: the header, the score line, the buttons ───────── */
  const head = (b, n, extra = '') => `<header class="iq-head"><span class="iq-range">${range(b, n)}</span>
    ${b.instruction ? `<p class="iq-inst">${fmt(b.instruction)}</p>` : ''}${b.rule && !norm(b.instruction).includes(norm(b.rule)) ? `<p class="iq-rule">Write <b>${esc(b.rule)}</b> for each answer.</p>` : ''}${extra}</header>${b.title && /^ie(Choice|Multi|Match|TFNG)$/.test(b.type) ? `<h4 class="iq-ttl">${esc(b.title)}</h4>` : ''}`;
  const foot = (b, right, total, kind = 'ie') => `<footer class="iq-foot">${checked(b) ? `<span class="iq-score${right === total ? ' is-full' : ''}"><b>${right}</b> / ${total} correct</span>
      <button type="button" class="btn-quiet" data-ie-reset="${esc(b.id)}">Try again</button>` : `<button type="button" class="btn" data-ie-check="${esc(b.id)}">${icon('check')}Check answers</button>`}</footer>`;
  const num = (n, state = '') => `<span class="iq-n${state}">${n}</span>`;
  const verdict = (b, good, answer) => !checked(b) ? '' : good ? `<span class="iq-v is-ok" aria-label="Correct">${icon('check')}</span>` : `<span class="iq-v is-no"><i aria-hidden="true">✕</i><small>Answer: <b>${esc(String(answer).split('|')[0])}</b></small></span>`;

  /* ───────── ieChoice: multiple choice, one answer ───────── */
  B.ieChoice = b => { const items = b.items || [], n = items.length; let right = 0;
    const body = items.map((it, i) => { const k = `${b.id}-${i}`, v = val(k), good = v && v === String(it.answer).trim().toUpperCase(); if (good) right++;
      return `<li class="iq-item${checked(b) ? (good ? ' is-ok' : ' is-no') : ''}">${num(from(b) + i)}<div class="iq-body"><p class="iq-q">${fmt(it.q)}</p>
        <div class="iq-opts" role="radiogroup" aria-label="Question ${from(b) + i}">${(it.options || []).map((o, j) => { const L = LET[j], on = v === L, isAns = checked(b) && L === String(it.answer).trim().toUpperCase();
          return `<div role="radio" aria-checked="${on}" tabindex="0" class="iq-opt${on ? ' on' : ''}${isAns ? ' is-ans' : ''}" data-ie-pick="${esc(b.id)}" data-i="${i}" data-v="${L}"><span class="iq-let">${L}</span><span>${fmt(o)}</span></div>`; }).join('')}</div>
        ${checked(b) && it.why ? `<p class="iq-why">${fmt(it.why)}</p>` : ''}</div>${verdict(b, good, it.answer)}</li>`; }).join('');
    return `<section class="block iq" id="iq-${esc(b.id)}" data-hl="${esc(b.id)}">${head(b, n)}<ol class="iq-list">${body}</ol>${foot(b, right, n)}</section>`; };

  /* ───────── ieMulti: choose TWO (THREE …) letters ───────── */
  B.ieMulti = b => { const pick = Number(b.pick) || (b.answers || []).length || 2, k = b.id, on = String(val(k)).split(',').filter(Boolean), ans = (b.answers || []).map(x => String(x).trim().toUpperCase());
    const right = on.filter(x => ans.includes(x)).length;
    return `<section class="block iq" id="iq-${esc(b.id)}" data-hl="${esc(b.id)}">${head(b, pick)}<div class="iq-multi">${b.q ? `<p class="iq-q">${fmt(b.q)}</p>` : ''}
      <p class="iq-pickn">Choose <b>${['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE'][pick] || pick}</b> · <span>${on.length} of ${pick} chosen</span></p>
      <div class="iq-opts is-multi">${(b.options || []).map((o, j) => { const L = LET[j], sel = on.includes(L), isAns = checked(b) && ans.includes(L);
        return `<div role="checkbox" aria-checked="${sel}" tabindex="0" class="iq-opt${sel ? ' on' : ''}${isAns ? ' is-ans' : ''}${checked(b) && sel && !isAns ? ' is-wrong' : ''}" data-ie-multi="${esc(b.id)}" data-v="${L}" data-max="${pick}"><span class="iq-let">${L}</span><span>${fmt(o)}</span></div>`; }).join('')}</div></div>
      ${foot(b, right, pick)}</section>`; };

  /* ───────── ieMatch: a box of options, one per question (letters or roman numerals) ───────── */
  /* letters: N (with no options) — a map, plan or set of paragraphs labelled A, B, C … : the choices are just the letters;
     src: a picture shown above the questions (the map or plan) */
  const keys = b => b.letters && !(b.options || []).length ? [...LET.slice(0, Number(b.letters))] : (b.options || []).map((_, j) => b.numbering === 'roman' ? ROM[j] : LET[j]);
  B.ieMatch = b => { const items = b.items || [], n = items.length, K = keys(b); let right = 0;
    const box = !(b.options || []).length ? (b.src ? `<figure class="iq-map"><a href="${esc(b.src)}" target="_blank" rel="noopener" aria-label="Open the picture full size"><img src="${esc(b.src)}" alt="${esc(b.alt || '')}" loading="lazy"></a></figure>` : '') : `${b.src ? `<figure class="iq-map"><img src="${esc(b.src)}" alt="${esc(b.alt || '')}" loading="lazy"></figure>` : ''}<div class="iq-box"><b class="iq-box-t">${esc(b.boxTitle || (b.numbering === 'roman' ? 'List of Headings' : 'Options'))}</b><ul>${(b.options || []).map((o, j) => `<li><span class="iq-let${b.numbering === 'roman' ? ' is-rom' : ''}">${K[j]}</span>${fmt(o)}</li>`).join('')}</ul>${b.reuse ? '<p class="iq-nb"><b>NB</b> You may use any letter more than once.</p>' : ''}</div>`;
    const rows = items.map((it, i) => { const k = `${b.id}-${i}`, v = val(k), good = v && norm(v) === norm(it.answer); if (good) right++;
      return `<li class="iq-item${checked(b) ? (good ? ' is-ok' : ' is-no') : ''}">${num(from(b) + i)}<p class="iq-q">${fmt(it.q)}</p>
        <select class="iq-sel" data-save="${esc(k)}" data-ie-input="${esc(b.id)}" aria-label="Question ${from(b) + i}"><option value="">—</option>${K.map(x => `<option${v === x ? ' selected' : ''}>${x}</option>`).join('')}</select>${verdict(b, good, it.answer)}</li>`; }).join('');
    return `<section class="block iq" id="iq-${esc(b.id)}" data-hl="${esc(b.id)}">${head(b, n)}<div class="iq-match${b.src && !(b.options || []).length ? ' has-map' : ''}">${b.boxFirst === false ? '' : box}<ol class="iq-list is-rows">${rows}</ol>${b.boxFirst === false ? box : ''}</div>${foot(b, right, n)}</section>`; };

  /* ───────── ieTFNG ───────── */
  B.ieTFNG = b => { const items = b.items || [], n = items.length, O = b.kind === 'ynng' ? ['YES', 'NO', 'NOT GIVEN'] : ['TRUE', 'FALSE', 'NOT GIVEN']; let right = 0;
    const key = b.kind === 'ynng' ? [['YES', 'if the statement agrees with the claims of the writer'], ['NO', 'if the statement contradicts the claims of the writer'], ['NOT GIVEN', 'if it is impossible to say what the writer thinks about this']]
      : [['TRUE', 'if the statement agrees with the information'], ['FALSE', 'if the statement contradicts the information'], ['NOT GIVEN', 'if there is no information on this']];
    const rows = items.map((it, i) => { const k = `${b.id}-${i}`, v = val(k), good = v && v === String(it.answer).trim().toUpperCase(); if (good) right++;
      return `<li class="iq-item${checked(b) ? (good ? ' is-ok' : ' is-no') : ''}">${num(from(b) + i)}<div class="iq-body"><p class="iq-q">${fmt(it.q)}</p>
        <div class="iq-seg" role="radiogroup" aria-label="Question ${from(b) + i}">${O.map(o => `<button type="button" role="radio" aria-checked="${v === o}" class="${v === o ? 'on' : ''}${checked(b) && o === String(it.answer).trim().toUpperCase() ? ' is-ans' : ''}" data-ie-pick="${esc(b.id)}" data-i="${i}" data-v="${o}">${o}</button>`).join('')}</div></div>${verdict(b, good, it.answer)}</li>`; }).join('');
    return `<section class="block iq" id="iq-${esc(b.id)}" data-hl="${esc(b.id)}">${head(b, n, `<dl class="iq-key">${key.map(([k, t]) => `<dt>${k}</dt><dd>${t}</dd>`).join('')}</dl>`)}<ol class="iq-list">${rows}</ol>${foot(b, right, n)}</section>`; };

  /* ───────── gaps: [[answer|other]] inside text, numbered in order ───────── */
  const GAP = /\[\[(.+?)\]\]/g;
  const gapsIn = t => [...String(t || '').matchAll(GAP)].map(m => m[1]);
  function gapHTML(b, idx, ans) { const k = `${b.id}-${idx}`, v = val(k), n = from(b) + idx, good = b.bank ? v && norm(v) === norm(ans) : ok(ans, v, Number(b.max) || 0);
    const cls = checked(b) ? (good ? ' is-ok' : ' is-no') : '';
    const field = b.bank ? `<select class="iq-gap-sel" data-save="${esc(k)}" data-ie-input="${esc(b.id)}" aria-label="Question ${n}"><option value="">${n}</option>${b.bank.map((_, j) => `<option${v === LET[j] ? ' selected' : ''}>${LET[j]}</option>`).join('')}</select>`
      : `<input class="iq-gap-in" type="text" autocomplete="off" spellcheck="false" data-save="${esc(k)}" data-ie-input="${esc(b.id)}" data-max="${Number(b.max) || 0}" placeholder="${n}" value="${esc(v)}" aria-label="Question ${n}" size="${Math.max(8, Math.min(24, String(ans).split('|')[0].length + 4))}">`;
    return `<span class="iq-gap${cls}"><span class="iq-gn" aria-hidden="true">${n}</span>${field}${checked(b) && !good ? `<small class="iq-fix">${esc(String(ans).split('|')[0])}</small>` : ''}</span>`; }
  const fillGaps = (b, text, counter) => esc(text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[\[(.+?)\]\]/g, (_, a) => gapHTML(b, counter.i++, a.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"')));
  const scoreGaps = (b, all) => all.filter((a, i) => { const v = val(`${b.id}-${i}`); return b.bank ? v && norm(v) === norm(a) : ok(a, v, Number(b.max) || 0); }).length;
  const bankBox = b => b.bank ? `<div class="iq-box is-bank">${b.bankTitle ? `<b class="iq-box-t">${esc(b.bankTitle)}</b>` : ''}<ul class="is-cols">${b.bank.map((w, j) => `<li><span class="iq-let">${LET[j]}</span>${fmt(String(w).replace(/^[A-Z]\s+/, ''))}</li>`).join('')}</ul></div>` : '';

  B.ieGap = b => { const lines = String(b.text || '').split('\n'), all = gapsIn(b.text), n = all.length, c = { i: 0 }, L = b.layout || 'sentences';
    let body = '';
    if (L === 'summary') body = `<div class="iq-sum">${b.title ? `<h4>${esc(b.title)}</h4>` : ''}${String(b.text || '').split(/\n\s*\n/).map(p => `<p>${fillGaps(b, p.replace(/\n/g, ' '), c)}</p>`).join('')}</div>`;
    else if (L === 'notes') body = `<div class="iq-notes">${b.title ? `<h4>${esc(b.title)}</h4>` : ''}${lines.filter(l => l.trim()).map(l => l.startsWith('# ') ? `<h5>${esc(l.slice(2))}</h5>` : l.startsWith('- ') ? `<p class="is-bul">${fillGaps(b, l.slice(2), c)}</p>` : `<p>${fillGaps(b, l, c)}</p>`).join('')}</div>`;
    else if (L === 'form') body = `<div class="iq-form">${b.title ? `<h4>${esc(b.title)}</h4>` : ''}<dl>${lines.filter(l => l.trim()).map(l => { if (l.startsWith('# ')) return `<dt class="iq-fh">${esc(l.slice(2))}</dt>`; const m = l.match(/^([^:]+):\s*(.*)$/); return m ? `<dt>${esc(m[1])}</dt><dd>${fillGaps(b, m[2], c)}</dd>` : `<dt></dt><dd>${fillGaps(b, l, c)}</dd>`; }).join('')}</dl></div>`;
    else if (L === 'flow') body = `<div class="iq-flow">${b.title ? `<h4>${esc(b.title)}</h4>` : ''}${lines.filter(l => l.trim()).map((l, i, A) => `<div class="iq-fbox">${fillGaps(b, l, c)}</div>${i < A.length - 1 ? '<span class="iq-farrow" aria-hidden="true"></span>' : ''}`).join('')}</div>`;
    else body = `<ol class="iq-lines">${b.title ? `<h4>${esc(b.title)}</h4>` : ''}${lines.filter(l => l.trim()).map(l => `<li>${fillGaps(b, l, c)}</li>`).join('')}</ol>`;
    return `<section class="block iq is-gap" id="iq-${esc(b.id)}" data-hl="${esc(b.id)}">${head(b, n)}${b.bankFirst ? bankBox(b) : ''}${body}${b.bankFirst ? '' : bankBox(b)}${foot(b, scoreGaps(b, all), n)}</section>`; };

  /* ───────── ieTable ───────── */
  B.ieTable = b => { const all = (b.rows || []).flat().flatMap(gapsIn), c = { i: 0 };
    return `<section class="block iq is-gap" id="iq-${esc(b.id)}" data-hl="${esc(b.id)}">${head(b, all.length)}${b.title ? `<h4 class="iq-ttl">${esc(b.title)}</h4>` : ''}
      <div class="table-scroll" tabindex="0" role="region" aria-label="${esc(b.title || 'Table')}"><table class="iq-table"><thead><tr>${(b.columns || []).map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${(b.rows || []).map(r => `<tr>${r.map((cell, ci) => ci === 0 ? `<th scope="row">${fillGaps(b, cell, c)}</th>` : `<td>${fillGaps(b, cell, c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      ${bankBox(b)}${foot(b, scoreGaps(b, all), all.length)}</section>`; };

  /* ───────── ieDiagram: a picture with numbered labels ───────── */
  B.ieDiagram = b => { const labs = b.labels || [], all = labs.map(l => l.answer), c = { i: 0 };
    return `<section class="block iq is-gap" id="iq-${esc(b.id)}" data-hl="${esc(b.id)}">${head(b, labs.length)}${b.title ? `<h4 class="iq-ttl">${esc(b.title)}</h4>` : ''}
      <div class="iq-diagram${b.bank ? ' has-bank' : ''}"><figure class="iq-pic">${b.src ? `<img src="${esc(b.src)}" alt="${esc(b.alt || '')}" loading="lazy">` : '<div class="iq-pic-empty">Add a picture (src)</div>'}
        ${labs.map((l, i) => `<span class="iq-pin" style="left:${Number(l.x) || 0}%;top:${Number(l.y) || 0}%">${from(b) + i}</span>`).join('')}</figure>
        <ol class="iq-lines is-labels">${labs.map(l => `<li>${l.text ? `<span>${esc(l.text)}</span> ` : ''}${gapHTML(b, c.i++, l.answer)}</li>`).join('')}</ol></div>
      ${bankBox(b)}${foot(b, scoreGaps(b, all), labs.length)}</section>`; };

  /* ───────── media: a recording or a video from anywhere ───────── */
  function mediaOf(src) {
    const s = String(src || '').trim(); let m;
    if ((m = s.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/))) return { kind: 'frame', url: `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0`, ratio: '16/9' };
    if ((m = s.match(/vimeo\.com\/(?:video\/)?(\d+)/))) return { kind: 'frame', url: `https://player.vimeo.com/video/${m[1]}`, ratio: '16/9' };
    if ((m = s.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*id=)([\w-]{10,})/))) return { kind: 'drive', url: `https://drive.google.com/file/d/${m[1]}/preview`, direct: `https://drive.google.com/uc?export=download&id=${m[1]}`, view: `https://drive.google.com/file/d/${m[1]}/view` };
    if (/soundcloud\.com\//.test(s)) return { kind: 'frame', url: `https://w.soundcloud.com/player/?url=${encodeURIComponent(s)}&color=%23d6283c&visual=false`, ratio: 'auto', h: 166 };
    if (/dropbox\.com\//.test(s)) return { kind: 'file', url: s.replace(/[?&]dl=0/, '').replace('www.dropbox.com', 'dl.dropboxusercontent.com') };
    if (/1drv\.ms|onedrive\.live\.com/.test(s)) return { kind: 'frame', url: s.replace('redir?', 'embed?'), ratio: 'auto', h: 120 };
    return s ? { kind: 'file', url: s } : null;
  }
  const isVideoFile = u => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(u);
  B.ieAudio = b => { const m = mediaOf(b.src);
    let player = '<p class="iq-media-empty">Paste a link to the recording in <b>src</b>: an mp3 file, Google Drive, Dropbox, OneDrive, SoundCloud or YouTube.</p>';
    if (m?.kind === 'file' || (m?.kind === 'drive' && b.once)) player = b.once
      ? `<div class="iq-once" data-ie-once="${esc(b.id)}"><audio preload="metadata" src="${esc(m.direct || m.url)}"></audio><button type="button" class="iq-play" data-ie-play="${esc(b.id)}" aria-label="Play the recording">${icon('play')}</button><div class="iq-once-tx"><b>Play the recording</b><small>Exam mode: it plays once, as in the test. You cannot pause or go back.</small><span class="iq-once-bar"><i></i></span></div></div>`
      : `<audio class="iq-audio" controls preload="metadata" src="${esc(m.direct || m.url)}"></audio>`;
    /* Google Drive: the recording streams from Drive into the page's own player (nothing is stored on the site); if Drive
       refuses to stream it, the player swaps itself for Drive's own player (see the 'error' listener below) */
    else if (m?.kind === 'drive') player = `<audio class="iq-audio" controls preload="none" src="${esc(m.direct)}" data-ie-drive="${esc(m.url)}" title="${esc(b.title || 'Recording')}"></audio>`;
    if (m?.kind === 'drive') player += `<a class="iq-drive-link" href="${esc(m.view)}" target="_blank" rel="noopener">${icon('open')}Open in Google Drive</a>`;
    else if (m?.kind === 'frame') player = `<iframe class="iq-frame" style="${m.h ? `height:${m.h}px` : `aspect-ratio:${m.ratio}`}" src="${esc(m.url)}" title="${esc(b.title || 'Recording')}" allow="autoplay; encrypted-media" allowfullscreen loading="lazy"></iframe>`;
    return `<section class="block iq-media is-audio"><header><span class="iq-media-ic">${icon('play')}</span><div><h3>${esc(b.title || 'Recording')}</h3>${b.note ? `<p>${fmt(b.note)}</p>` : ''}</div></header>${player}
      ${b.transcript ? `<details class="iq-trans"><summary>Transcript</summary><div>${String(b.transcript).split(/\n\s*\n/).map(p => `<p>${fmt(p)}</p>`).join('')}</div></details>` : ''}</section>`; };
  B.ieVideo = b => { const m = mediaOf(b.src);
    const player = !m ? '<p class="iq-media-empty">Paste a link to the video in <b>src</b>: YouTube, Vimeo, Google Drive or an mp4 file.</p>'
      : m.kind === 'file' && isVideoFile(m.url) ? `<video class="iq-video" controls preload="metadata" playsinline src="${esc(m.url)}"></video>`
      : `<iframe class="iq-frame" style="aspect-ratio:16/9" src="${esc(m.url)}" title="${esc(b.title || 'Video')}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    return `<section class="block iq-media is-video"><header><span class="iq-media-ic">${icon('play')}</span><div><h3>${esc(b.title || 'Video')}</h3>${b.caption ? `<p>${fmt(b.caption)}</p>` : ''}</div></header>${player}</section>`; };

  /* ───────── ieTest: the computer-delivered test screen (passage left, questions right) ───────── */
  const paras = t => String(t || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
  B.ieTest = (b, a) => { const p = b.passage || {}, au = b.audio, aus = (b.audios || []).filter(x => x && x.src);   // audios: several recordings (e.g. the two halves of a Part)
    const left = aus.length ? aus.map((x, i) => B.ieAudio({ ...x, title: x.title || `Recording ${i + 1}` })).join('') : au && au.src ? B.ieAudio({ ...au, title: au.title || b.title || 'Recording' })
      : `<article class="iq-passage"${b.id ? ` data-hl="${esc(b.id)}-passage"` : ''}><span class="iq-passage-k">${esc(p.label || 'Reading passage')}</span>${p.title ? `<h3>${esc(p.title)}</h3>` : ''}${p.subtitle ? `<p class="iq-passage-sub">${esc(p.subtitle)}</p>` : ''}
        ${paras(p.text).map(x => { if (x.startsWith('## ')) return `<h4 class="iq-ph">${fmt(x.slice(3))}</h4>`; if (x.startsWith('* ')) return `<p class="iq-foot">${fmt(x)}</p>`; const m = x.match(p.strict ? /^([A-Z]) {2,3}(.+)$/s : /^([A-Z])\s{1,3}(.+)$/s); return m ? `<p class="has-letter"><b class="iq-plet">${m[1]}</b>${fmt(m[2])}</p>` : `<p>${fmt(x)}</p>`; }).join('')}</article>`;
    return `<section class="block iq-test" id="iqt-${esc(b.id || '')}"><header class="iq-test-bar"><b>${esc(b.title || 'Test')}</b>${b.minutes ? `<span class="iq-timer" data-ie-timer="${Number(b.minutes) * 60}" data-key="${esc(b.id || '')}">${icon('clock')}<span>${b.minutes}:00</span><button type="button" class="iq-timer-go" data-ie-timer-go>Start</button></span>` : ''}</header>
      <div class="iq-split${aus.length || (au && au.src) ? ' is-audio' : ''}"><div class="iq-pane is-left" tabindex="0" role="region" aria-label="${esc(au?.src ? 'Recording' : 'Passage')}">${left}</div><div class="iq-pane is-right" tabindex="0" role="region" aria-label="Questions">${inner(b.blocks, a)}</div></div></section>`; };

  /* ───────── ieExam: a whole published test (e.g. Cambridge IELTS 21, Test 1) in tabs ─────────
     { type: 'ieExam', id, book, test, skill: 'listening' | 'reading', module?: 'Academic', minutes,
       tabs: [{ label: 'Part 1', topic, note?, audios?: [{ title, src }], passage?: { title, subtitle, text }, blocks: [questions] },
              …, { key: true, label: 'Answers & scripts', scripts?: [{ title, text }] }] }
     One tab per part (or passage) and a last tab with the answer key and, for Listening, the recording scripts. The header
     shows the book, the test, a timer and the student's progress; "Check all answers" marks every part and gives a band.
     Scripts: one paragraph per turn ("WOMAN: …"); {{7}} marks where the answer to Question 7 is heard, ==words== the answer. */
  const BANDS = { listening: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [1, 2], [0, 0]],
    academic: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [1, 2], [0, 0]] };
  const ME = () => window.IELTS_GATE?.firstName || '';   // the student's first name (js/gate.js)
  /* full tests she has marked, kept per student on this device: the 1st, 5th and 10th get their own message */
  const firstTests = id => { const k = 'ielts-tests-marked:' + (window.IELTS_GATE?.member?.id || ''); let l = []; try { l = JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) { /* none */ }
    if (l.includes(id)) return 0; l.push(id); try { localStorage.setItem(k, JSON.stringify(l)); } catch (e) { /* full */ } return l.length; };
  const bandOf = (b, r) => (BANDS[b.skill === 'reading' ? 'academic' : 'listening'].find(([lo]) => r >= lo) || [0, 0])[1];
  const examTab = new Map();   // the open tab of each test (kept on re-render and on this device)
  const tabOf = id => { if (!examTab.has(id)) { let v = 0; try { v = Number(localStorage.getItem('ie-exam-tab:' + id)) || 0; } catch (e) {} examTab.set(id, v); } return examTab.get(id); };
  const qBlocks = t => (t.blocks || []).filter(answerable);
  /* every question of a block: its number, the right answer (as shown), the student's answer and whether it is right */
  function rowsOf(b) { const f = from(b), out = [];
    const pretty = a => String(a ?? '').split('|').map(x => x.trim()).filter(Boolean).join(' / ');
    const withText = (L, list) => { const j = LET.indexOf(L); return list && list[j] ? `${L} · ${String(list[j]).replace(/^[A-Z]\s+/, '')}` : L; };
    if (b.type === 'ieMulti') { const ans = (b.answers || []).map(x => String(x).trim().toUpperCase()), on = String(val(b.id)).split(',').filter(Boolean).sort(), pick = Number(b.pick) || ans.length;
      for (let i = 0; i < pick; i++) out.push({ n: f + i, ans: ans.join(', ') + (i ? '' : ''), multi: true, given: on[i] || '', good: !!on[i] && ans.includes(on[i]) });
      return out; }
    if (b.type === 'ieChoice' || b.type === 'ieTFNG') return (b.items || []).map((it, i) => { const v = val(`${b.id}-${i}`), A = String(it.answer).trim().toUpperCase();
      return { n: f + i, ans: b.type === 'ieChoice' ? withText(A, it.options) : A, given: v, good: !!v && v === A }; });
    if (b.type === 'ieMatch') return (b.items || []).map((it, i) => { const v = val(`${b.id}-${i}`);
      return { n: f + i, ans: (b.options || []).length && b.numbering !== 'roman' ? withText(String(it.answer), b.options) : String(it.answer), given: v, good: !!v && norm(v) === norm(it.answer) }; });
    const all = b.type === 'ieTable' ? (b.rows || []).flat().flatMap(gapsIn) : b.type === 'ieDiagram' ? (b.labels || []).map(l => l.answer) : gapsIn(b.text);
    return all.map((a, i) => { const v = val(`${b.id}-${i}`), good = b.bank ? !!v && norm(v) === norm(a) : ok(a, v, Number(b.max) || 0);
      return { n: f + i, ans: b.bank ? withText(String(a), b.bank) : pretty(a), given: v, good }; }); }
  const answered = b => b.type === 'ieMulti' ? Math.min(String(val(b.id)).split(',').filter(Boolean).length, Number(b.pick) || 2) : counts(b)[1] - rowsOf(b).filter(r => !String(r.given).trim()).length;
  const tabRange = t => { const bs = qBlocks(t); if (!bs.length) return ''; const last = bs[bs.length - 1]; return `${from(bs[0])}–${from(last) + counts(last)[1] - 1}`; };
  const scriptHTML = s => String(s || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).map(p => {
    const m = p.match(/^([A-Z][A-Z .’'-]{1,24}):\s*(.*)$/s), body = (m ? m[2] : p);
    const html = esc(body).replace(/\{\{(\d+)\}\}/g, (_, n) => `<span class="ix-mark" title="Question ${n}">${n}</span>`).replace(/==(.+?)==/g, '<mark>$1</mark>').replace(/\n/g, '<br>');
    return m ? `<p class="ix-turn"><b class="ix-who">${esc(m[1].trim())}</b><span>${html}</span></p>` : `<p>${html}</p>`; }).join('');
  /* ───────── the Reading clock: optional, manual, in the sticky tab bar ─────────
     Two ways to time yourself: the whole test (60 minutes) or each passage (20 minutes each, every passage keeps its own
     time). Nothing runs until the student presses it; it turns amber in the last five minutes and says when time is up. */
  const clocks = new Map();   // exam id → { mode, left: { all, p0, p1, p2 }, run: key | null, h }
  const fmtT = t => `${Math.floor(Math.max(0, t) / 60)}:${String(Math.max(0, t) % 60).padStart(2, '0')}`;
  const clockOf = (id, mins = 60, n = 3) => { if (!clocks.has(id)) { let mode = 'all'; try { mode = localStorage.getItem('ie-clock-mode:' + id) || 'all'; } catch (e) {}
      const left = { all: mins * 60 }; for (let k = 0; k < n; k++) left['p' + k] = Math.round(mins * 60 / n); clocks.set(id, { mode, left, run: null, h: 0, n, per: Math.round(mins / n) }); }
    return clocks.get(id); };
  const clockKey = (c, tab) => c.mode === 'all' ? 'all' : 'p' + Math.min(tab, c.n - 1);
  function clockHTML(b, tab, n) { const c = clockOf(b.id, Number(b.minutes) || 60, n), k = c.run || clockKey(c, tab), t = c.left[k], on = !!c.run;
    const what = c.mode === 'all' ? 'Whole test' : `Passage ${Number(k.slice(1)) + 1}`, total = c.mode === 'all' ? (Number(b.minutes) || 60) * 60 : c.per * 60;
    return `<div class="ix-clock${on ? ' is-run' : ''}${t <= 300 && t > 0 && t < total ? ' is-low' : ''}${t <= 0 ? ' is-up' : ''}" data-ix-clock="${esc(b.id)}">
      <button type="button" class="ix-clock-go" data-ix-clock-go="${esc(b.id)}" aria-label="${on ? 'Pause the timer' : 'Start the timer'}">
        <span class="ix-clock-ic" aria-hidden="true">${on ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M9 6v12M15 6v12"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>'}</span>
        <span class="ix-clock-tx"><b class="ix-clock-t" role="timer" aria-live="off">${fmtT(t)}</b><small>${t <= 0 ? 'Time is up' : on ? what : t < total ? `${what} · paused` : what}</small></span></button>
      <button type="button" class="ix-clock-more" data-ix-clock-menu="${esc(b.id)}" aria-label="Timer settings" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
      <div class="ix-clock-pop" role="menu" hidden><span class="ix-clock-h">Time yourself</span>
        <button type="button" role="menuitemradio" aria-checked="${c.mode === 'all'}" data-ix-clock-mode="all" data-id="${esc(b.id)}"><i></i><span><b>Whole test</b><small>${Number(b.minutes) || 60} minutes for all three passages</small></span></button>
        <button type="button" role="menuitemradio" aria-checked="${c.mode === 'part'}" data-ix-clock-mode="part" data-id="${esc(b.id)}"><i></i><span><b>Each passage</b><small>${c.per} minutes for each passage</small></span></button>
        <button type="button" class="ix-clock-reset" data-ix-clock-reset="${esc(b.id)}">Reset the timer</button></div></div>`; }
  function paintClock(id) { const ex = findBlock(id), box = document.querySelector(`[data-ie-exam="${CSS.escape(id)}"]`); if (!ex || !box) return;
    const old = box.querySelector('.ix-clock'), open = old && !old.querySelector('.ix-clock-pop').hidden; if (!old) return;
    old.outerHTML = clockHTML(ex, tabOf(id), (ex.tabs || []).filter(t => !t.key).length);
    if (open) { const nw = box.querySelector('.ix-clock'); nw.querySelector('.ix-clock-pop').hidden = false; nw.querySelector('[data-ix-clock-menu]').setAttribute('aria-expanded', 'true'); } }
  function clockStop(id) { const c = clocks.get(id); if (!c) return; clearInterval(c.h); c.run = null; }
  function clockStart(id, tab) { const c = clockOf(id), k = clockKey(c, tab); if (c.left[k] <= 0) return false; clockStop(id); c.run = k;
    c.h = setInterval(() => { c.left[k]--;
      if (c.left[k] <= 0) { clockStop(id); paintClock(id); toast(c.mode === 'all' ? `Time’s up${ME() ? ', ' + ME() : ''}. That is the end of the test.` : `Time’s up${ME() ? ', ' + ME() : ''}. That is the end of Passage ${Number(k.slice(1)) + 1}.`); return; }
      const el = document.querySelector(`[data-ix-clock="${CSS.escape(id)}"]`); if (!el) return;   // the page is being redrawn: the next second paints it
      el.querySelector('.ix-clock-t').textContent = fmtT(c.left[k]); el.classList.toggle('is-low', c.left[k] <= 300); }, 1000);
    return true; }
  /* a passage's own clock follows the student from passage to passage */
  function clockTab(id, tab) { const c = clocks.get(id); if (!c) return; if (c.mode === 'part' && c.run) { const k = clockKey(c, tab);
      if (k !== c.run) { if (tab >= c.n) clockStop(id); else if (!clockStart(id, tab)) clockStop(id); } } paintClock(id); }
  /* one "Check answers" for the whole part, at the foot of the part beside Next (the question groups have none in a test) */
  function partCheck(b, t, i) { const qs = qBlocks(t); if (!qs.length) return '<span></span>';
    const n = qs.reduce((s, x) => s + counts(x)[1], 0);
    if (qs.every(checked)) { const r = qs.reduce((s, x) => s + counts(x)[0], 0);
      return `<div class="ix-pcheck is-done${r === n ? ' is-full' : ''}"><span class="ix-pscore"><b>${r}</b> / ${n} correct</span><button type="button" class="btn-quiet" data-ie-uncheck-part="${esc(b.id)}" data-i="${i}">Try again</button></div>`; }
    return `<div class="ix-pcheck"><button type="button" class="ix-pcheck-btn" data-ie-check-part="${esc(b.id)}" data-i="${i}">${icon('check')}<span><small>${esc(t.label)}</small><b>Check answers</b></span></button></div>`; }
  B.ieExam = (b, a) => { const tabs = b.tabs || [], cur = Math.min(tabOf(b.id), tabs.length - 1), parts = tabs.filter(t => !t.key), isL = b.skill !== 'reading';
    const allQ = parts.flatMap(qBlocks), total = allQ.reduce((s, x) => s + counts(x)[1], 0), done = allQ.reduce((s, x) => s + answered(x), 0);
    const marked = allQ.length && allQ.every(checked), right = allQ.reduce((s, x) => s + counts(x)[0], 0), band = bandOf(b, right);
    const skill = isL ? 'Listening' : 'Reading', mins = Number(b.minutes) || (isL ? 30 : 60);
    const meta = isL ? [`${parts.length} parts`, `${total} questions`, `About ${mins} minutes`] : [`${parts.length} passages`, `${total} questions`, `${mins} minutes`];
    const ring = (p, inner, cls = '') => `<span class="ix-ring${cls}" style="--p:${Math.round(p * 100)}">${inner}</span>`;
    const head = `<header class="ix-hero">
        <div class="ix-id"><span class="ix-book">${icon('book')}${esc(b.book || 'Cambridge IELTS')}</span>
          <h3 class="ix-title"><span>${skill}</span> Test ${esc(b.test ?? '')}</h3>
          <p class="ix-meta">${b.module ? `<span class="ix-mod">${esc(b.module)}</span>` : ''}${meta.map(x => `<span>${esc(x)}</span>`).join('')}</p></div>
        <div class="ix-side">${isL ? `<span class="iq-timer ix-timer" data-ie-timer="${mins * 60}" data-key="${esc(b.id)}-timer">${icon('clock')}<span>${mins}:00</span><button type="button" class="iq-timer-go" data-ie-timer-go>Start</button></span>` : ''}
          <div class="ix-score">${marked ? ring(right / (total || 1), `<b>${right}</b><small>/ ${total}</small>`, ' is-marked') : ring(done / (total || 1), `<b data-ix-done>${done}</b><small>/ ${total}</small>`)}
            <span class="ix-score-tx">${marked ? `<small>${ME() ? `${esc(ME())}’s score` : 'Your score'}</small><b>Band ${band.toFixed(1)}</b>` : `<small>Answered</small><b>${done === total ? 'All done' : `${total - done} to go`}</b>`}</span></div></div></header>`;
    const nav = `<nav class="ix-tabs${isL ? '' : ' has-clock'}" role="tablist" aria-label="${esc(skill)} Test ${esc(b.test ?? '')}" style="--n:${tabs.length}">${tabs.map((t, i) => { const on = i === cur;
      const qs = t.key ? null : qBlocks(t), n = qs ? qs.reduce((s, x) => s + counts(x)[1], 0) : 0, d = qs ? qs.reduce((s, x) => s + answered(x), 0) : 0, r = qs && marked ? qs.reduce((s, x) => s + counts(x)[0], 0) : 0;
      return `<button type="button" role="tab" class="ix-tab${on ? ' is-on' : ''}${t.key ? ' is-key' : ''}" id="${esc(b.id)}-t${i}" aria-controls="${esc(b.id)}-p${i}" aria-selected="${on}" tabindex="${on ? 0 : -1}" data-ie-tab="${esc(b.id)}" data-i="${i}">
        ${t.key ? `<span class="ix-tab-ic">${icon('key')}</span><span class="ix-tab-tx"><b>${esc(t.label || 'Answers')}</b><small>${isL ? 'Key and scripts' : 'Check and score'}</small></span>`
          : `<span class="ix-tab-n">${i + 1}</span><span class="ix-tab-tx"><b>${esc(t.label)}</b><small>Q ${tabRange(t)}</small></span><span class="ix-tab-bar" aria-hidden="true"><i style="width:${n ? Math.round(100 * (marked ? r : d) / n) : 0}%"></i></span>`}</button>`; }).join('')}${isL ? '' : clockHTML(b, cur, parts.length)}</nav>`;
    const panel = (t, i) => { const on = i === cur;
      if (t.key) return `<div class="ix-panel is-key" role="tabpanel" id="${esc(b.id)}-p${i}" aria-labelledby="${esc(b.id)}-t${i}"${on ? '' : ' hidden'}>${keyPanel(b, parts, { total, right, band, marked, done, isL, t })}</div>`;
      const next = tabs[i + 1], rg = tabRange(t);
      const intro = `<div class="ix-intro"><span class="ix-intro-k">${esc(t.label)}${rg ? ` · Questions ${rg}` : ''}</span>${t.topic ? `<h4>${esc(t.topic)}</h4>` : ''}${t.note ? `<p>${fmt(t.note)}</p>` : ''}</div>`;
      let body;
      if (t.passage) body = B.ieTest({ id: `${b.id}-${i}`, title: `Reading Passage ${i + 1} · Questions ${rg}`, passage: { label: `Reading Passage ${i + 1}`, strict: true, ...t.passage }, blocks: t.blocks }, a);
      else { const aus = (t.audios || []).filter(x => x && x.src), last = Number(String(rg).split('–').pop()) || 0;
        /* the course's own recording player (js/sheet.js + js/player.js); the simple player where it is not loaded */
        const rec = (x, k) => window.IELTSPlayer ? window.IELTSPlayer({ ...x, note: x.note || t.topic }, k, aus.length, last) : B.ieAudio({ ...x, title: x.title || `Recording ${k + 1}` });
        /* each recording sits just above the questions it is for ("Questions 15–20" → before Question 15), as in the exercises */
        const startOf = x => Number((String(x.title || '').match(/(\d+)/) || [])[1]) || 0, used = new Set(); let html = '';
        for (const q of t.blocks || []) { const due = aus.map((x, k) => [x, k]).filter(([x, k]) => !used.has(k) && startOf(x) <= from(q));
          if (due.length) { due.forEach(([, k]) => used.add(k)); html += `<div class="ix-audio${window.IELTSPlayer ? ' is-xp' : ''}">${due.map(([x, k]) => rec(x, k)).join('')}</div>`; }
          html += inner([q], a); }
        const rest = aus.map((x, k) => [x, k]).filter(([, k]) => !used.has(k));
        body = `${intro}${rest.length ? `<div class="ix-audio${window.IELTSPlayer ? ' is-xp' : ''}">${rest.map(([x, k]) => rec(x, k)).join('')}</div>` : ''}<div class="ix-qs">${html}</div>`; }
      return `<div class="ix-panel" role="tabpanel" id="${esc(b.id)}-p${i}" aria-labelledby="${esc(b.id)}-t${i}"${on ? '' : ' hidden'}>${body}
        <div class="ix-next">${partCheck(b, t, i)}${next ? `<button type="button" class="ix-next-btn" data-ie-tab="${esc(b.id)}" data-i="${i + 1}" data-ix-jump><span><small>Next</small><b>${esc(next.label)}${next.key ? '' : ` · Questions ${tabRange(next)}`}</b></span>${icon('arrow')}</button>` : ''}</div></div>`; };
    return `<section class="block ix" id="ix-${esc(b.id)}" data-ie-exam="${esc(b.id)}" data-skill="${isL ? 'listening' : 'reading'}">${head}${nav}<div class="ix-body">${tabs.map(panel).join('')}</div></section>`; };
  function keyPanel(b, parts, { total, right, band, marked, done, isL, t }) {
    const shown = val(`${b.id}-key`) === '1';
    const sum = marked ? `<div class="ix-result"><span class="ix-band"><small>Band</small><b>${band.toFixed(1)}</b></span>
        <div class="ix-result-tx"><h4>${right} out of ${total} correct</h4><p>${isL ? 'Listening' : 'Academic Reading'} band score from the usual conversion table. The right answers are marked in every ${isL ? 'part' : 'passage'} and listed below.</p>
          <div class="ix-parts">${parts.map(p => { const qs = qBlocks(p), r = qs.reduce((s, x) => s + counts(x)[0], 0), n = qs.reduce((s, x) => s + counts(x)[1], 0); return `<span><small>${esc(p.label)}</small><b>${r}<i>/${n}</i></b></span>`; }).join('')}</div>
          <span class="ix-again"><button type="button" class="btn-quiet" data-ie-unmark-all="${esc(b.id)}">Keep my answers, clear the marks</button><button type="button" class="btn" data-restart="page"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/></svg>Start the whole test again</button></span>
          <small class="ix-again-note">Start again clears your answers, highlights and score, so the test is fresh.</small></div></div>`
      : `<div class="ix-result is-todo"><span class="ix-band is-todo">${icon('check')}</span><div class="ix-result-tx"><h4>Finished?</h4><p>${done < total ? `You have answered ${done} of ${total} questions. ` : 'You have answered every question. '}Mark the whole test at once to see your score and your ${isL ? 'Listening' : 'Academic Reading'} band.</p>
          <span class="ix-again"><button type="button" class="btn" data-ie-check-all="${esc(b.id)}">${icon('check')}Check all answers</button>${done ? `<button type="button" class="btn-quiet" data-restart="page"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/></svg>Start again</button>` : ''}</span></div></div>`;
    const grid = parts.map(p => { const rows = qBlocks(p).flatMap(rowsOf);
      return `<section class="ix-kcard"><header><b>${esc(p.label)}</b><small>Questions ${tabRange(p)}</small></header><ol class="ix-klist">${rows.map(r => `<li class="${marked ? (r.good ? 'is-ok' : 'is-no') : ''}"><span class="ix-kn">${r.n}</span><span class="ix-ka">${esc(r.ans)}${r.multi ? '<em>in either order</em>' : ''}</span>${marked ? `<span class="ix-kg">${r.good ? icon('check') : `<s>${esc(r.given || '—')}</s>`}</span>` : ''}</li>`).join('')}</ol></section>`; }).join('');
    const key = `<div class="ix-key${shown ? ' is-shown' : ''}"><div class="ix-kgrid" style="--kc:${parts.length === 4 ? 2 : parts.length}">${grid}</div>${shown ? '' : `<div class="ix-cover"><span class="ix-cover-ic">${icon('lock')}</span><b>The answer key is hidden</b><small>Do the test first. Then open the key to check each answer.</small><button type="button" class="btn" data-ie-show-key="${esc(b.id)}">Show the answers</button></div>`}</div>`;
    const scripts = (t.scripts || []).length ? `<div class="ix-scripts"><h4 class="ix-h">${icon('quote')}Audio scripts</h4><p class="ix-sub">Read the script after you check your answers. The numbers show where each answer is heard, and the answer is highlighted.</p>
        ${t.scripts.map((s, i) => `<details class="ix-script"${i ? '' : ''}><summary><span class="ix-tab-n">${i + 1}</span><b>${esc(s.title || `Part ${i + 1}`)}</b><small>${esc(parts[i]?.topic || '')}</small><i class="lg-fold-chev" aria-hidden="true"></i></summary><div class="ix-script-body">${scriptHTML(s.text)}</div></details>`).join('')}</div>` : '';
    return `${sum}<h4 class="ix-h">${icon('key')}Answer key</h4>${key}${scripts}`; }
  const examBlocks = id => { const b = findBlock(id); return b ? (b.tabs || []).filter(t => !t.key).flatMap(qBlocks) : []; };
  /* "Start again" (js/restart.js): the test goes back to its first part, with both timers stopped and full */
  function resetExam(id) { clockStop(id); clocks.delete(id);
    for (const [k, tm] of timers) if (k === id + '-timer' || k.startsWith(id + '-')) { clearInterval(tm.h); timers.delete(k); }
    examTab.set(id, 0); try { localStorage.removeItem('ie-exam-tab:' + id); } catch (e) { /* private mode */ } }

  /* ───────── ieWriting: a Writing task, as in the test ───────── */
  B.ieWriting = b => { const k = b.id, v = String(val(k)), n = words(v).length, min = Number(b.minWords) || (Number(b.task) === 1 ? 150 : 250), min_ = Number(b.minutes) || (Number(b.task) === 1 ? 20 : 40);
    return `<section class="block iq-writing">
      <div class="iq-wtask"><header><span class="iq-wtag">Writing Task ${Number(b.task) || 1}</span><span class="iq-wtime">${icon('clock')}You should spend about ${min_} minutes on this task.</span></header>
        <div class="iq-wprompt">${String(b.prompt || '').split(/\n\s*\n/).map(p => `<p>${fmt(p)}</p>`).join('')}<p class="iq-wmin">Write at least <b>${min} words</b>.</p></div>
        ${b.src ? `<figure class="iq-wfig"><a href="${esc(b.src)}" target="_blank" rel="noopener" aria-label="Open the picture full size"><img src="${esc(b.src)}" alt="${esc(b.alt || '')}" loading="lazy"></a>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>` : ''}</div>
      <div class="iq-wans"><div class="iq-wbar"><b>Your answer</b><span class="iq-wc${n >= min ? ' is-ok' : ''}" data-ie-wc="${esc(k)}" data-min="${min}"><span>${n}</span> / ${min} words</span>
        <span class="iq-timer" data-ie-timer="${min_ * 60}" data-key="${esc(k)}">${icon('clock')}<span>${min_}:00</span><button type="button" class="iq-timer-go" data-ie-timer-go>Start</button></span></div>
        <textarea data-save="${esc(k)}" data-ie-words="${esc(k)}" rows="${Number(b.task) === 1 ? 12 : 18}" spellcheck="false" placeholder="Start writing here…">${esc(v)}</textarea></div></section>`; };

  /* ───────── ieSpeaking: Part 1, 2 or 3, with timers and a recorder ───────── */
  B.ieSpeaking = b => { const part = Number(b.part) || 1, prep = Number(b.prepare) || 60, talk = Number(b.talk) || 120;
    const card = part === 2 ? `<div class="iq-cue"><span class="iq-cue-k">Candidate task card</span><h4>${fmt(b.topic || 'Describe …')}</h4><p>You should say:</p><ul>${(b.say || []).map(s => `<li>${fmt(s)}</li>`).join('')}</ul>${b.explain ? `<p>and explain ${fmt(b.explain)}</p>` : ''}</div>
        <div class="iq-sp-timers"><span class="iq-timer" data-ie-timer="${prep}" data-key="${esc(b.id)}-prep">${icon('clock')}<b>Prepare</b><span>${Math.floor(prep / 60)}:${String(prep % 60).padStart(2, '0')}</span><button type="button" class="iq-timer-go" data-ie-timer-go>Start</button></span>
        <span class="iq-timer" data-ie-timer="${talk}" data-key="${esc(b.id)}-talk">${icon('clock')}<b>Talk</b><span>${Math.floor(talk / 60)}:${String(talk % 60).padStart(2, '0')}</span><button type="button" class="iq-timer-go" data-ie-timer-go>Start</button></span></div>`
      : `${b.topic ? `<h4 class="iq-sp-topic">${fmt(b.topic)}</h4>` : ''}<ol class="iq-sp-qs">${(b.questions || []).map(q => `<li>${fmt(q)}</li>`).join('')}</ol>`;
    return `<section class="block iq-speaking is-p${part}"><header><span class="iq-sp-tag">Speaking Part ${part}</span><span class="iq-sp-time">${['', '4–5 minutes · questions about you and familiar topics', '3–4 minutes · 1 minute to prepare, then talk for 1–2 minutes', '4–5 minutes · a discussion of more abstract ideas'][part]}</span></header>
      ${card}<div class="iq-rec" data-ie-rec="${esc(b.id)}"><button type="button" class="iq-rec-btn" data-ie-rec-go aria-label="Record your answer"><i></i></button><div class="iq-rec-tx"><b>Record your answer</b><small>Listen back and compare. Nothing is uploaded: it is gone when you leave the page.</small></div><span class="iq-rec-t">0:00</span><div class="iq-rec-out"></div></div></section>`; };

  /* ───────── scoring, notebook labels ───────── */
  function counts(b) {
    if (b.type === 'ieChoice' || b.type === 'ieTFNG') return [(b.items || []).filter((it, i) => val(`${b.id}-${i}`) === String(it.answer).trim().toUpperCase()).length, (b.items || []).length];
    if (b.type === 'ieMulti') { const ans = (b.answers || []).map(x => String(x).trim().toUpperCase()); return [String(val(b.id)).split(',').filter(x => ans.includes(x)).length, Number(b.pick) || ans.length]; }
    if (b.type === 'ieMatch') return [(b.items || []).filter((it, i) => norm(val(`${b.id}-${i}`)) === norm(it.answer)).length, (b.items || []).length];
    const all = b.type === 'ieTable' ? (b.rows || []).flat().flatMap(gapsIn) : b.type === 'ieDiagram' ? (b.labels || []).map(l => l.answer) : gapsIn(b.text);
    return [scoreGaps(b, all), all.length];
  }
  const answerable = b => /^ie(Choice|Multi|Match|TFNG|Gap|Table|Diagram)$/.test(b.type);
  function register(b, reg) {
    if (!answerable(b)) { if (b.type === 'ieWriting') reg(b.id, `Writing Task ${b.task || 1}`); return; }
    const n = counts(b)[1];
    if (b.type === 'ieMulti') { reg(b.id, `${range(b, n)} · ${strip(b.q || 'Choose')}`); return; }
    for (let i = 0; i < n; i++) reg(`${b.id}-${i}`, `Question ${from(b) + i}`);
  }

  /* ───────── events ───────── */
  function showTab(id, i, jump) { const box = document.querySelector(`[data-ie-exam="${CSS.escape(id)}"]`); if (!box) return;
    examTab.set(id, i); try { localStorage.setItem('ie-exam-tab:' + id, i); } catch (e) {}
    box.querySelectorAll(':scope > .ix-tabs [role=tab]').forEach((x, k) => { const on = k === i; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
    box.querySelectorAll(':scope > .ix-body > .ix-panel').forEach((p, k) => { p.hidden = k !== i; });
    const nav = box.querySelector('.ix-tabs'), top = nav.getBoundingClientRect().top;
    if (jump || top < 0) window.scrollTo({ top: window.scrollY + box.getBoundingClientRect().top - 12, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    nav.querySelector('.is-on')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); clockTab(id, i); }
  function onClick(t, d) {
    if (d.ieTab) { showTab(d.ieTab, Number(d.i) || 0, d.ixJump !== undefined); return true; }
    if (d.ixClockGo) { const id = d.ixClockGo, c = clockOf(id); if (c.run) clockStop(id); else if (!clockStart(id, tabOf(id))) toast('Time is up. Reset the timer to start again.'); paintClock(id); return true; }
    if (d.ixClockMenu) { const pop = t.parentElement.querySelector('.ix-clock-pop'), open = pop.hidden; pop.hidden = !open; t.setAttribute('aria-expanded', open); return true; }
    if (d.ixClockMode) { const id = d.id, c = clockOf(id); if (c.mode !== d.ixClockMode) { clockStop(id); c.mode = d.ixClockMode; try { localStorage.setItem('ie-clock-mode:' + id, c.mode); } catch (e) {} } paintClock(id); return true; }
    if (d.ixClockReset) { const id = d.ixClockReset, c = clockOf(id); clockStop(id); clocks.delete(id); const ex = findBlock(id); clockOf(id, Number(ex?.minutes) || 60, c.n); clocks.get(id).mode = c.mode; paintClock(id); toast('The timer is reset.'); return true; }
    if (d.ieCheckAll) { const bs = examBlocks(d.ieCheckAll); bs.forEach(x => { st().checked[x.id] = true; }); st().values[`${d.ieCheckAll}-key`] = '1'; save(); rerender();
      const r = bs.reduce((s, x) => s + counts(x)[0], 0), n = bs.reduce((s, x) => s + counts(x)[1], 0), ex = findBlock(d.ieCheckAll);
      const line = `${r} / ${n} correct · Band ${bandOf(ex, r).toFixed(1)}`, nth = ME() ? firstTests(d.ieCheckAll) : 0;
      toast(!ME() ? line : nth === 1 ? `${ME()}, that is your first full practice test! ${line}` : nth === 5 || nth === 10 ? `${nth} full practice tests, ${ME()}! ${line}` : `${ME()}, ${line}`);
      if (bandOf(ex, r) >= 6.5) window.IELTSFrame?.win();   // a good test: the portrait gets today's reward frame
      if (nth === 1 || nth === 5 || nth === 10) confetti?.(document.getElementById('ix-' + d.ieCheckAll)); else if (r / n >= .85) confetti?.(document.getElementById('ix-' + d.ieCheckAll)); return true; }
    if (d.ieCheckPart) { const ex = findBlock(d.ieCheckPart), tb = ex && ex.tabs[Number(d.i)]; if (!tb) return true; const qs = qBlocks(tb);
      qs.forEach(x => { st().checked[x.id] = true; }); save(); rerender();
      const r = qs.reduce((s, x) => s + counts(x)[0], 0), n = qs.reduce((s, x) => s + counts(x)[1], 0);
      toast(r === n ? `${tb.label}: ${r} / ${n} — all correct!` : `${tb.label}: ${r} / ${n} correct. The right answers are shown.`); if (r === n && n) confetti?.(document.getElementById('ix-' + d.ieCheckPart)); return true; }
    if (d.ieUncheckPart) { const ex = findBlock(d.ieUncheckPart), tb = ex && ex.tabs[Number(d.i)]; if (tb) qBlocks(tb).forEach(x => { delete st().checked[x.id]; }); save(); rerender(); return true; }
    if (d.ieUnmarkAll) { examBlocks(d.ieUnmarkAll).forEach(x => { delete st().checked[x.id]; }); save(); rerender(); return true; }
    if (d.ieShowKey) { set(`${d.ieShowKey}-key`, '1'); rerender(); return true; }
    if (t.matches('.iq-opt') && picked(t)) return true;   // the words of an option were selected (to highlight them), not the option
    if (d.iePick) { set(`${d.iePick}-${d.i}`, d.v); delete st().checked[d.iePick]; rerender(); return true; }
    if (d.ieMulti) { const k = d.ieMulti, on = String(val(k)).split(',').filter(Boolean), max = Number(d.max) || 2;
      const next = on.includes(d.v) ? on.filter(x => x !== d.v) : on.length < max ? [...on, d.v] : (toast(`Choose ${max} letters only — tap one again to change it.`), on);
      set(k, next.join(',')); delete st().checked[k]; rerender(); return true; }
    if (d.ieCheck) { const b = findBlock(d.ieCheck); if (!b) return true; const [r, n] = counts(b);
      st().checked[b.id] = true; save(); rerender(); if (r === n && n) { toast(`${r} / ${n} — all correct!`); confetti?.(document.getElementById('iq-' + b.id)); } else toast(`${r} / ${n} correct. The right answers are shown.`); return true; }
    if (d.ieReset) { delete st().checked[d.ieReset]; save(); rerender(); return true; }
    if (d.iePlay !== undefined) { onceplay(t.closest('[data-ie-once]')); return true; }
    if (d.ieTimerGo !== undefined) { timer(t.closest('[data-ie-timer]')); return true; }
    if (d.ieRecGo !== undefined) { record(t.closest('[data-ie-rec]')); return true; }
    if (d.ieRecDel !== undefined) { deleteTake(t); return true; }
    return false;
  }
  /* an option is a <div>, not a <button>, because the words inside a button cannot be selected (so not highlighted) */
  const picked = t => { const sel = getSelection(); return !!sel && !sel.isCollapsed && t.contains(sel.anchorNode) && !!sel.toString().trim(); };
  document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.iq-opt')) { e.preventDefault(); getSelection()?.removeAllRanges(); e.target.click(); } });
  /* typing does not re-render the page: keep the test's progress (header ring and tab bars) up to date by hand */
  function paintExam(box) { const ex = findBlock(box.dataset.ieExam); if (!ex) return; const tabs = ex.tabs || [];
    let D = 0, N = 0; tabs.forEach((tb, i) => { if (tb.key) return; const qs = qBlocks(tb), n = qs.reduce((s, x) => s + counts(x)[1], 0), d = qs.reduce((s, x) => s + answered(x), 0); D += d; N += n;
      const bar = box.querySelector(`:scope > .ix-tabs [data-i="${i}"] .ix-tab-bar i`); if (bar && !qs.every(checked)) bar.style.width = (n ? Math.round(100 * d / n) : 0) + '%'; });
    const out = box.querySelector('[data-ix-done]'); if (!out) return; out.textContent = D; out.closest('.ix-ring').style.setProperty('--p', Math.round(100 * D / (N || 1)));
    const tx = box.querySelector('.ix-score-tx b'); if (tx) tx.textContent = D === N ? 'All done' : `${N - D} to go`; }
  function onInput(t) {
    const exBox = t.closest?.('[data-ie-exam]'); if (exBox) paintExam(exBox);
    if (t.dataset.ieInput && st().checked[t.dataset.ieInput]) { delete st().checked[t.dataset.ieInput]; save(); }
    if (t.dataset.ieWords) { const c = document.querySelector(`[data-ie-wc="${CSS.escape(t.dataset.ieWords)}"]`); if (c) { const n = words(t.value).length; c.firstElementChild.textContent = n; c.classList.toggle('is-ok', n >= Number(c.dataset.min)); } }
  }
  /* exam-mode audio: once, no pause */
  function onceplay(box) { const au = box?.querySelector('audio'); if (!au || box.classList.contains('is-on') || box.classList.contains('is-done')) return;
    box.classList.add('is-on'); au.play().catch(() => { box.classList.remove('is-on'); toast('The recording could not play. Check the link.'); });
    au.ontimeupdate = () => box.style.setProperty('--p', au.duration ? (au.currentTime / au.duration).toFixed(4) : 0);
    au.onended = () => { box.classList.remove('is-on'); box.classList.add('is-done'); box.querySelector('.iq-once-tx b').textContent = 'The recording has finished'; };
    au.onpause = () => { if (!au.ended) au.play(); }; }
  /* a countdown: Start → Pause → Resume; turns red in the last minute */
  const timers = new Map();
  function timer(el) { if (!el) return; const key = el.dataset.key, total = Number(el.dataset.ieTimer), btn = el.querySelector('[data-ie-timer-go]'), out = el.querySelector('span');
    let tm = timers.get(key) || { left: total, on: false, h: 0 }; timers.set(key, tm);
    const paint = () => { const m = Math.floor(tm.left / 60), s = tm.left % 60; out.textContent = `${m}:${String(s).padStart(2, '0')}`; el.classList.toggle('is-low', tm.left <= 60 && tm.left > 0); el.classList.toggle('is-up', tm.left <= 0); };
    if (tm.on) { clearInterval(tm.h); tm.on = false; btn.textContent = 'Resume'; return; }
    if (tm.left <= 0) tm.left = total;
    tm.on = true; btn.textContent = 'Pause'; el.classList.add('is-run');
    tm.h = setInterval(() => { tm.left--; const live = document.querySelector(`[data-ie-timer][data-key="${CSS.escape(key)}"]`); if (live && live !== el) { el = live; } paint();
      if (tm.left <= 0) { clearInterval(tm.h); tm.on = false; el.querySelector('[data-ie-timer-go]').textContent = 'Again'; toast(`Time’s up${ME() ? ', ' + ME() : ''}.`); } }, 1000); paint(); }
  /* the speaking recorder: MediaRecorder. Takes live only in this page's memory: nothing is uploaded (no Supabase) or
     saved as a file, and they disappear when the page is closed or reloaded. The bin button deletes a take at once. */
  const recs = new Map(), takes = new Map();   // takes: box id → [{ n, url }], kept here so a re-drawn page shows them again
  const BIN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';
  function paintTakes(box) { const list = takes.get(box.dataset.ieRec) || [], out = box.querySelector('.iq-rec-out');
    out.innerHTML = list.map(x => `<div class="iq-take" data-n="${x.n}"><b>Take ${x.n}</b><audio controls src="${x.url}"></audio><button type="button" class="iq-take-del" data-ie-rec-del aria-label="Delete take ${x.n}" title="Delete">${BIN}</button></div>`).join('');
    if (!box.classList.contains('is-rec')) box.querySelector('.iq-rec-tx b').textContent = list.length ? 'Record again' : 'Record your answer'; }
  /* the page is sometimes drawn again (progress, sign-in…): put each box's takes back */
  let pend = 0; new MutationObserver(() => { if (pend || !takes.size) return; pend = requestAnimationFrame(() => { pend = 0;
    document.querySelectorAll('[data-ie-rec]').forEach(box => { const n = (takes.get(box.dataset.ieRec) || []).length;
      if (n && box.querySelectorAll('.iq-take').length !== n) paintTakes(box); }); }); }).observe(document.documentElement, { childList: true, subtree: true });
  async function record(box) { if (!box) return; const id = box.dataset.ieRec, r = recs.get(id);
    if (r?.rec?.state === 'recording') { r.rec.stop(); return; }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { toast('Recording is not available in this browser.'); return; }
    let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { toast('Allow the microphone to record your answer.'); return; }
    const rec = new MediaRecorder(stream), chunks = [], t0 = Date.now(), live = () => document.querySelector(`[data-ie-rec="${CSS.escape(id)}"]`) || box;
    const tick = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000), b = live(); b.classList.add('is-rec'); b.querySelector('.iq-rec-tx b').textContent = 'Recording… tap to stop';
      b.querySelector('.iq-rec-t').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 250);
    rec.ondataavailable = e => chunks.push(e.data);
    rec.onstop = () => { clearInterval(tick); stream.getTracks().forEach(x => x.stop()); const b = live(); b.classList.remove('is-rec');
      const list = takes.get(id) || [], n = (list[list.length - 1]?.n || 0) + 1;
      list.push({ n, url: URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })) }); takes.set(id, list); paintTakes(b); };
    recs.set(id, { rec }); rec.start(); box.classList.add('is-rec'); box.querySelector('.iq-rec-tx b').textContent = 'Recording… tap to stop'; }
  function deleteTake(t) { const take = t.closest('.iq-take'), box = t.closest('[data-ie-rec]'); if (!take || !box) return;
    const id = box.dataset.ieRec, n = Number(take.dataset.n), list = (takes.get(id) || []).filter(x => { if (x.n !== n) return true; URL.revokeObjectURL(x.url); return false; });
    take.querySelector('audio').pause(); if (list.length) takes.set(id, list); else takes.delete(id); paintTakes(box); toast('Recording deleted.'); }

  function notebookItems(b) { const out = [];
    if (!answerable(b)) { if (b.type === 'ieWriting' && String(val(b.id)).trim()) out.push({ t: 'qa', label: `Writing Task ${b.task || 1}`, value: val(b.id) }); return out; }
    if (b.type === 'ieMulti') { if (val(b.id)) out.push({ t: 'qa', label: strip(b.q || range(b, Number(b.pick) || 2)), value: val(b.id) }); return out; }
    const n = counts(b)[1]; for (let i = 0; i < n; i++) { const v = val(`${b.id}-${i}`); if (String(v).trim()) out.push({ t: 'qa', label: `Question ${from(b) + i}`, value: v }); }
    return out; }
  /* the test's tab bar sticks just below the app's top bar, whatever its height (it changes with the screen width) */
  const topBar = () => { const m = document.querySelector('.masthead'); document.documentElement.style.setProperty('--ix-top', (m && getComputedStyle(m).position !== 'static' ? Math.max(0, Math.round(m.getBoundingClientRect().bottom)) : 0) + 'px'); };
  addEventListener('resize', topBar); addEventListener('scroll', () => { if (!topBar.f) topBar.f = requestAnimationFrame(() => { topBar.f = 0; topBar(); }); }, { passive: true });
  if ('ResizeObserver' in window) new MutationObserver((_, mo) => { const m = document.querySelector('.masthead'); if (m) { new ResizeObserver(topBar).observe(m); topBar(); mo.disconnect(); } }).observe(document.documentElement, { childList: true, subtree: true });
  /* the timer's menu closes when you click anywhere else */
  document.addEventListener('click', e => { if (e.target.closest?.('.ix-clock')) return; document.querySelectorAll('.ix-clock-pop:not([hidden])').forEach(p => { p.hidden = true; p.parentElement.querySelector('[data-ix-clock-menu]')?.setAttribute('aria-expanded', 'false'); }); });
  /* the test's tabs: ← → move between parts, Home / End to the first and last */
  document.addEventListener('keydown', e => { const t = e.target.closest?.('.ix-tabs [data-ie-tab]'); if (!t || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    const all = [...t.parentElement.querySelectorAll('[data-ie-tab]')], i = all.indexOf(t), n = all.length, j = e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + n) % n;
    all[j].focus(); showTab(t.dataset.ieTab, j); e.preventDefault(); });
  /* a Google Drive recording that cannot stream into the page's player: use Drive's own player instead */
  document.addEventListener('error', e => { const au = e.target; if (!(au instanceof HTMLMediaElement) || !au.dataset.ieDrive) return;
    const f = document.createElement('iframe'); f.className = 'iq-frame is-audio'; f.src = au.dataset.ieDrive; f.title = au.title || 'Recording'; f.allow = 'autoplay'; au.replaceWith(f); }, true);
  return { B, register, onClick, onInput, notebookItems, resetExam };
};
