/* Checks a Cambridge test lesson file (one ieExam block): every question 1–40 appears once, in order, and prints
   each question's number and right answer(s) so they can be compared with the answer key.
   Usage: node tools/check-exam.js lessons/b2/listening/ieb2w1d2001.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const file = process.argv[2];
if (!file) { console.error('Usage: node tools/check-exam.js <lesson file>'); process.exit(1); }
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.resolve(file), 'utf8'), ctx, { filename: file });
const L = ctx.window.DEC15_LESSON;
if (!L) { console.error('No window.DEC15_LESSON in the file'); process.exit(1); }
const deep = bs => (bs || []).flatMap(b => [b, ...deep(b.blocks), ...(b.tabs || []).flatMap(t => deep(t.blocks))]);
const all = L.sections.flatMap(s => s.activities.flatMap(a => deep(a.blocks)));
const exam = all.find(b => b.type === 'ieExam');
if (!exam) { console.error('No ieExam block'); process.exit(1); }
const gaps = t => [...String(t || '').matchAll(/\[\[(.+?)\]\]/g)].map(m => m[1]);
const LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
let problems = 0, expect = 1; const ids = new Set(), seen = [];
const warn = m => { problems++; console.log('  !! ' + m); };
for (const t of exam.tabs) {
  if (t.key) { console.log(`[${t.label}] scripts: ${(t.scripts || []).length}`); for (const s of t.scripts || []) { const marks = [...String(s.text).matchAll(/\{\{(\d+)\}\}/g)].map(m => +m[1]); console.log(`   ${s.title}: ${String(s.text).length} chars, answer marks: ${marks.join(' ')}`); } continue; }
  console.log(`[${t.label}] ${t.topic || ''}${t.passage ? ` — passage "${t.passage.title}", ${String(t.passage.text).split(/\n\s*\n/).length} paragraphs` : ''}${t.audios ? ` — ${t.audios.length} recording(s)` : ''}`);
  for (const b of t.blocks || []) {
    if (!/^ie(Choice|Multi|Match|TFNG|Gap|Table|Diagram)$/.test(b.type)) { console.log(`   (${b.type})`); continue; }
    if (!b.id) warn('block without id'); else if (ids.has(b.id)) warn('duplicate id ' + b.id); else ids.add(b.id);
    if (b.src && !/^https?:/.test(b.src) && !fs.existsSync(path.resolve(b.src))) warn('missing picture ' + b.src);
    let ans;
    if (b.type === 'ieChoice' || b.type === 'ieTFNG' || b.type === 'ieMatch') ans = (b.items || []).map(i => i.answer);
    else if (b.type === 'ieMulti') ans = [...Array(b.pick || (b.answers || []).length)].map(() => (b.answers || []).join(' & ') + ' (any order)');
    else if (b.type === 'ieTable') ans = (b.rows || []).flat().flatMap(gaps);
    else if (b.type === 'ieDiagram') ans = (b.labels || []).map(l => l.answer);
    else ans = gaps(b.text);
    if ((b.from || 1) !== expect) warn(`${b.id} starts at ${b.from}, expected ${expect}`);
    ans.forEach((a, i) => { const n = (b.from || 1) + i; seen.push(n); console.log(`   ${String(n).padStart(2)}  ${a}   [${b.type}${b.max ? ' max ' + b.max : ''}]`); });
    if (b.type === 'ieChoice') (b.items || []).forEach((it, i) => { if (!LET.slice(0, (it.options || []).length).includes(it.answer)) warn(`Q${b.from + i}: answer ${it.answer} is not an option`); });
    if (b.type === 'ieMatch') { const K = b.letters ? LET.slice(0, b.letters) : (b.options || []).map((_, j) => b.numbering === 'roman' ? ['i','ii','iii','iv','v','vi','vii','viii','ix','x','xi','xii'][j] : LET[j]); (b.items || []).forEach((it, i) => { if (!K.includes(it.answer)) warn(`Q${b.from + i}: answer ${it.answer} not in ${K.join('')}`); }); }
    if (b.bank) { const K = LET.slice(0, b.bank.length); ans.forEach((a, i) => { if (!K.includes(a)) warn(`Q${b.from + i}: answer ${a} is not a letter of the box`); }); }
    if (b.max) ans.forEach((a, i) => a.split('|').forEach(x => { if (x.trim().split(/\s+/).length > b.max) console.log(`   (note) Q${b.from + i}: "${x}" is a longer form the key accepts`); }));
    expect = (b.from || 1) + ans.length;
  }
}
if (seen.length !== 40 || seen.some((n, i) => n !== i + 1)) warn(`questions are not exactly 1–40 in order (found ${seen.length})`);
console.log(problems ? `\n${problems} problem(s)` : '\nOK: 40 questions, numbered 1–40');
process.exit(problems ? 1 : 0);
