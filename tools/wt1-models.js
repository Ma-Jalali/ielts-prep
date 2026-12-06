/* Writing Task 1 · Model answers: builds one page for each model answer from tools/data/wt1-models.json.

   node tools/wt1-models.js

   For each answer it writes lessons/b2/writing-task1/ieb2w3dNNN.js (a Learn-style page: the task and its chart, the model
   answer with the useful language highlighted, and that language again as a list), and it rewrites the list of these pages
   in lessons/course.js, between the lines "wt1-models:start" and "wt1-models:end". It also writes all the answers into
   lessons/b2/writing-task1/wt1-models-data.js: the Model answers list opens each one in place from there (the task, the
   answer and its chart), so students don't change page; the pages stay for links and search.

   Data, one object per answer, in the order they should appear:
     { "kind": "line", "num": 3, "title": "Fish and meat consumption", "prompt": "The graph below shows …",
       "paras": ["The graph ==illustrates changes in== …", "…"], "words": 174, "img": "s03.png", "alt": "…" }
   kind is one of the groups of the Model answers section (line, bar, pie, table, mixed, process, maps). Each kind has its
   own hundred of day numbers (line 101…, bar 201…): an answer's place in its kind gives its number, so add new answers at
   the end of their kind and never reorder them (the day id is the key of a student's "I have finished" tick).
   Underlined phrases of the teacher's booklet are marked ==like this== (highlighted on the page). Include the article when it
   belongs to the phrase (==a greater percentage of==, ==the majority==): students often leave it out.
   "Words to reuse" lists those phrases again; tools/data/wt1-reuse-forms.json gives a verb phrase its base form there
   ("rose to almost": "rise to almost"). Add a line to it for a new answer's past or -ing verb phrases; leave adjectives
   (a marked increase), fixed phrases (according to, followed by) and whole clauses as they are.
   The charts are in assets/lessons/wt1/models/ (sNN.svg, drawn by tools/wt1-model-charts.py from the booklet's data;
   process diagrams are the booklet's own pictures, pNN.webp, because students must learn to read pictures, not only flowcharts). Each
   page shows the chart large under the task, and again small beside the model answer (tap it to see it large). */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const KINDS = {
  line: { base: 100, name: 'line graph', tag: 'Line graph', illus: 'survey' },
  bar: { base: 200, name: 'bar chart', tag: 'Bar chart', illus: 'laptop' },
  pie: { base: 300, name: 'pie chart', tag: 'Pie chart', illus: 'science' },
  table: { base: 400, name: 'table', tag: 'Table', illus: 'books' },
  mixed: { base: 500, name: 'task with two different charts', tag: 'Two different charts', illus: 'grad' },
  process: { base: 600, name: 'process diagram', tag: 'Process diagram', illus: 'science', word: 'diagram' },
  maps: { base: 700, name: 'map', tag: 'Maps', illus: 'map', word: 'map' }
};
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/wt1-models.json'), 'utf8'));
const FORMS = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/wt1-reuse-forms.json'), 'utf8'));
const seen = {}, days = [], inline = {};
data.forEach(m => {
  const k = KINDS[m.kind]; if (!k) throw new Error(`Unknown kind "${m.kind}" (sample ${m.num})`);
  seen[m.kind] = (seen[m.kind] || 0) + 1;
  const n = seen[m.kind], day = k.base + n, id = `ieb2w3d${day}`;
  const pic = k.word || 'chart'; let based = false;
  const marks = []; m.paras.join(' ').replace(/==(.+?)==/g, (_, x) => { let t = x.trim().replace(/[,.;:]$/, ''); if (FORMS[t]) { t = FORMS[t]; based = true; } if (t && !marks.some(y => y.toLowerCase() === t.toLowerCase())) marks.push(t); });
  const blocks = [
    { type: 'image', anchor: 'xl-task', kicker: 'The task', intro: `*${m.prompt}*`, src: `assets/lessons/wt1/models/${m.img}`, alt: m.alt || `The ${k.name} for this task: ${m.title}.`, size: 'chart' },
    { type: 'model', anchor: 'xl-model', kicker: 'Model answer', title: m.title, intro: marks.length ? `Read it with the ${pic} beside you. The **highlighted** words are useful language you can use in your own answers.` : `Read it with the ${pic} beside you.`, text: m.paras.join('\n\n'), words: m.words ? `${m.words} words` : '',
      chart: `assets/lessons/wt1/models/${m.img}`, chartAlt: m.alt || `The ${k.name}: ${m.title}.`, ...(k.word ? { chartWord: k.word } : {}) }
  ];
  if (marks.length) blocks.push({ type: 'chips', anchor: 'xl-words', kicker: 'Useful language', title: 'Words to reuse', intro: `The highlighted words from this answer, in order${based ? ', with verbs in their base form (*rise*, not *rose*)' : ''}. Say each one in a sentence about a different ${pic}.`, groups: [{ items: marks }] });
  const L = { id, week: 3, day, sheet: true, illus: k.illus, title: m.title, duration: 'About 10 minutes',
    journey: `A model answer for a ${k.name}. Look at the task and the ${pic} first, then read the answer and notice the highlighted language.`,
    learn: { tags: ['Model answer', k.tag], jump: [['xl-task', 'The task', 'eye'], ['xl-model', 'Model answer', 'model'], ...(marks.length ? [['xl-words', 'Useful language', 'star']] : [])], blocks },
    sections: [{ id: 'learn', number: String(n).padStart(2, '0'), minutes: 10, tone: 'clay', art: 'chart', title: m.title, subtitle: `Model answer · ${k.tag}`,
      outcome: 'Study how a strong answer describes this chart.',
      activities: [{ id: 'read', short: 'Read', minutes: 10, grouping: 'Alone', title: 'Read the model answer', goal: `Study the task, the ${pic} and the model answer.`, blocks: [{ type: 'text', title: 'Model answer', text: m.title }] }] }],
    extras: [], glossary: [] };
  const head = `/* IELTS · Writing Task 1 (Academic) · Model answers · ${k.tag} ${n} — ${m.title}.
   Built by tools/wt1-models.js from tools/data/wt1-models.json (sample ${m.num} of the teacher's booklet "Classified & Standard
   Samples - Task 1 (AC)"): change the data and run it again rather than editing this file. The id is the key of a student's
   "I have finished" tick: never rename it. */\n`;
  fs.writeFileSync(path.join(ROOT, `lessons/b2/writing-task1/${id}.js`), head + 'window.DEC15_LESSON = ' + JSON.stringify(L, null, 1) + ';\n');
  inline[id] = { n, title: m.title, prompt: m.prompt, paras: m.paras, words: m.words || 0, img: `assets/lessons/wt1/models/${m.img}`, alt: m.alt || `The ${k.name}: ${m.title}.`, word: k.word || 'chart' };
  days.push(`        { id: '${id}', day: ${day}, status: 'ready', title: ${JSON.stringify(m.title)}, sub: '${k.tag}', art: 'chart', parts: ['Model answer ${n}'], stages: ['learn'], tones: ['clay'], scripts: ['lessons/b2/writing-task1/${id}.js'] },`);
});
// every answer in one small file: the Model answers list opens them in place (js/app.js, groups with "inline")
fs.writeFileSync(path.join(ROOT, 'lessons/b2/writing-task1/wt1-models-data.js'), `/* Writing Task 1 · Model answers, all of them, for the list that opens each answer in place. Built by tools/wt1-models.js: do not edit. */\nwindow.WT1_MODELS = ${JSON.stringify(inline)};\n`);
const cf = path.join(ROOT, 'lessons/course.js'), src = fs.readFileSync(cf, 'utf8');
const re = /(\/\* wt1-models:start[^\n]*\n)[\s\S]*?(\s*\/\* wt1-models:end)/;
if (!re.test(src)) throw new Error('lessons/course.js: the wt1-models:start / wt1-models:end lines are missing');
fs.writeFileSync(cf, src.replace(re, (_, a, b) => a + days.join('\n') + b));
console.log(`${days.length} model answers: ${Object.entries(seen).map(([k, v]) => `${k} ${v}`).join(', ')}`);
