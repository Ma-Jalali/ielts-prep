/* Writing Task 2 · Model answers: builds one page for each model answer from tools/data/wt2-models.json.

   node tools/wt2-models.js

   For each answer it writes lessons/b2/writing-task2/ieb2w4dNNN.js (a Learn-style page: the task, then the model
   answer), and it rewrites the list of these pages in lessons/course.js, between the lines "wt2-models:start" and
   "wt2-models:end". It also writes all the answers into lessons/b2/writing-task2/wt2-models-data.js: the Model answers
   list opens each one in place from there, so students don't change page; the pages stay for links and search.

   Data, one object per answer, in the order they should appear:
     { "kind": "advdis", "series": "outweigh", "num": 51, "title": "Food additives",
       "prompt": ["Do the dangers … outweigh the advantages?"], "paras": ["Most foods …", "…"], "words": 298 }
   kind is one of the groups of the Model answers section. Two kinds have two series each, shown under their own
   headings: advdis (what = "What are the advantages and disadvantages?", outweigh = "Do the advantages outweigh the
   disadvantages?") and cause (effect = causes and effects, solution = causes and solutions).
   Each kind has its own hundred of day numbers (opinion 101…, discussion 201…), and a kind's second series starts at
   51 (advdis outweigh 451…): an answer's place in its kind and series gives its number, so add new answers at the end
   of their kind (or series) and never reorder them (the day id is the key of a student's "I have finished" tick).
   prompt is the task as on the exam paper, one string per line. words is counted from the answer. num is only a note
   of where the answer comes from (its place in the source). Useful expressions and collocations are marked ==like this==
   (highlighted on the page, and listed again on the answer's own page as "Words to reuse"): keep to about six or seven an
   answer, only ones a student can reuse in an essay on another topic. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const KINDS = {
  opinion: { base: 100, name: 'an opinion essay', tag: 'Opinion essay' },
  discussion: { base: 200, name: 'a discussion essay', tag: 'Discussion essay' },
  problem: { base: 300, name: 'a problem and solution essay', tag: 'Problem and solution essay' },
  advdis: { base: 400, name: 'an advantages and disadvantages essay', tag: 'Advantages and disadvantages', series: { what: [0, 'What are the advantages and disadvantages?'], outweigh: [50, 'Do the advantages outweigh the disadvantages?'] } },
  cause: { base: 500, name: 'a cause essay', tag: 'Cause essay', series: { effect: [0, 'Causes and effects'], solution: [50, 'Causes and solutions'] } },
  twopart: { base: 600, name: 'a two-part question', tag: 'Two-part question' }
};
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/wt2-models.json'), 'utf8'));
const seen = {}, days = [], inline = {};
data.forEach(m => {
  const k = KINDS[m.kind]; if (!k) throw new Error(`Unknown kind "${m.kind}" (answer ${m.num})`);
  if (!!k.series !== !!m.series || (k.series && !k.series[m.series])) throw new Error(`Answer ${m.num}: kind "${m.kind}" ${k.series ? 'needs series ' + Object.keys(k.series).join(' or ') : 'has no series'}`);
  const key = m.kind + (m.series ? '-' + m.series : ''); seen[key] = (seen[key] || 0) + 1;
  const n = seen[key], off = k.series ? k.series[m.series][0] : 0; if (n > (k.series ? 50 : 99)) throw new Error(`Too many answers in ${key}`);
  const day = k.base + off + n, id = `ieb2w4d${day}`, tag = k.series ? `${k.tag} · ${k.series[m.series][1]}` : k.tag;
  const counted = m.paras.join(' ').replace(/==/g, '').split(/\s+/).filter(Boolean).length;
  if (m.words && m.words !== counted) throw new Error(`Answer ${m.num} (${m.title}): words says ${m.words}, the answer has ${counted}`);
  const marked = /==.+?==/.test(m.paras.join(' '));
  const blocks = [
    { type: 'text', anchor: 'xl-task', kicker: 'The task', title: 'The task', text: m.prompt.map(p => `*${p}*`).join('\n\n') },
    { type: 'model', anchor: 'xl-model', kicker: 'Model answer', title: m.title, intro: marked ? 'Read the task again, then the answer. The **highlighted** words are useful language you can use in your own essays.' : 'Read the task again, then the answer. Notice what each paragraph does.', text: m.paras.join('\n\n'), words: `${counted} words` }
  ];
  const marks = []; m.paras.join(' ').replace(/==(.+?)==/g, (_, x) => { const t = x.trim().replace(/[,.;:]$/, ''); if (t && !marks.some(y => y.toLowerCase() === t.toLowerCase())) marks.push(t); });
  if (marks.length) blocks.push({ type: 'chips', anchor: 'xl-words', kicker: 'Useful language', title: 'Words to reuse', intro: 'The highlighted expressions from this answer, in order. Say each one in a sentence about a different topic.', groups: [{ items: marks }] });
  const L = { id, week: 4, day, sheet: true, illus: 'books', title: m.title, duration: 'About 10 minutes',
    journey: `A model answer for ${k.name}. Read the task first, then the answer.`,
    learn: { tags: ['Model answer', k.tag], jump: [['xl-task', 'The task', 'eye'], ['xl-model', 'Model answer', 'model'], ...(marks.length ? [['xl-words', 'Useful language', 'star']] : [])], blocks },
    sections: [{ id: 'learn', number: String(n).padStart(2, '0'), minutes: 10, tone: 'clay', art: 'essay', title: m.title, subtitle: `Model answer · ${tag}`,
      outcome: 'Study how a strong essay answers this task.',
      activities: [{ id: 'read', short: 'Read', minutes: 10, grouping: 'Alone', title: 'Read the model answer', goal: 'Study the task and the model answer.', blocks: [{ type: 'text', title: 'Model answer', text: m.title }] }] }],
    extras: [], glossary: [] };
  const head = `/* IELTS · Writing Task 2 · Model answers · ${tag} ${n} — ${m.title}.
   Built by tools/wt2-models.js from tools/data/wt2-models.json: change the data and run it again rather than editing
   this file. The id is the key of a student's "I have finished" tick: never rename it. */\n`;
  fs.writeFileSync(path.join(ROOT, `lessons/b2/writing-task2/${id}.js`), head + 'window.DEC15_LESSON = ' + JSON.stringify(L, null, 1) + ';\n');
  inline[id] = { n, title: m.title, prompt: m.prompt.join('\n'), paras: m.paras, words: counted };
  days.push(`        { id: '${id}', day: ${day}, status: 'ready', title: ${JSON.stringify(m.title)}, sub: ${JSON.stringify(k.tag)}, art: 'essay', parts: ['Model answer ${n}'], stages: ['learn'], tones: ['clay'], scripts: ['lessons/b2/writing-task2/${id}.js'] },`);
});
// every answer in one small file: the Model answers list opens them in place (js/app.js, groups with "inline")
fs.writeFileSync(path.join(ROOT, 'lessons/b2/writing-task2/wt2-models-data.js'), `/* Writing Task 2 · Model answers, all of them, for the list that opens each answer in place. Built by tools/wt2-models.js: do not edit. */\nwindow.WT2_MODELS = ${JSON.stringify(inline)};\n`);
const cf = path.join(ROOT, 'lessons/course.js'), src = fs.readFileSync(cf, 'utf8');
const re = /(\/\* wt2-models:start[^\n]*\n)[\s\S]*?(\s*\/\* wt2-models:end)/;
if (!re.test(src)) throw new Error('lessons/course.js: the wt2-models:start / wt2-models:end lines are missing');
fs.writeFileSync(cf, src.replace(re, (_, a, b) => a + days.join('\n') + b));
console.log(`${days.length} model answers: ${Object.entries(seen).map(([k, v]) => `${k} ${v}`).join(', ')}`);
