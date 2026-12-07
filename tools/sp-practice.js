/* Speaking · Practise: builds the 20 Part 1 topic pages (ieb2w5d101–120) and the 30 Part 2 & 3 pages (ieb2w5d201–230)
   from tools/data/sp-part1.js and tools/data/sp-part23-a/b/c.js, and lists them in lessons/course.js between the lines
   "sp-practice:start" and "sp-practice:end".
   Run it from the repository folder:  node tools/sp-practice.js
   Change the data and run it again rather than editing the pages. The day id is the key of each student's recordings
   and "I have finished" tick: add new topics at the end and never reorder them. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), FOLDER = 'lessons/b2/speaking';
const P1 = require('./data/sp-part1.js');
const P23 = [...require('./data/sp-part23-a.js'), ...require('./data/sp-part23-b.js'), ...require('./data/sp-part23-c.js')];
const TYPES = { Person: 'person', Place: 'place', Event: 'event or experience', Thing: 'thing', Imagined: 'imagined situation or plan' };
const TAGS = ['Opinion', 'Causes', 'Effects', 'Problems', 'Solutions', 'Advantages', 'Disadvantages', 'Comparing', 'Predicting', 'Evaluating'];
const days = [];
const check = (ok, msg) => { if (!ok) throw new Error(msg); };
const qa = list => list.map(([q, a]) => `**Examiner:** ${q}\n**Student:** ${a}`).join('\n\n');
const revise = ([id, t]) => `Revise the method in [${t}](#/${id}).`;
const sections = (n, title, sub, minutes, outcome, acts) => [{ id: 'learn', number: String(n).padStart(2, '0'), minutes, tone: 'plum', art: 'discussion', title, subtitle: sub, outcome,
  activities: acts.map(([id, short, m, t, g]) => ({ id, short, minutes: m, grouping: 'Alone', title: t, goal: g, blocks: [{ type: 'text', title: short, text: t }] })) }];
const models = {};   // the same pages, compact, for the list that opens each one in place (sp-practice-data.js)
const write = (id, head, L) => { models[id] = { learn: { blocks: L.learn.blocks }, acts: L.sections.flatMap(x => x.activities.map(a => a.id)) }; fs.writeFileSync(path.join(ROOT, FOLDER, `${id}.js`), head + 'window.DEC15_LESSON = ' + JSON.stringify(L, null, 1) + ';\n'); };

/* Part 1 topics */
check(P1.length <= 99, 'Part 1: at most 99 topics');
P1.forEach((t, i) => {
  const n = i + 1, day = 100 + n, id = `ieb2w5d${day}`, next = P1[i + 1];
  check(t.qs.length >= 5 && t.answers.length >= 2 && t.lang.length >= 4, `Part 1 "${t.title}": needs 5+ questions, 4+ phrases, 2+ answers`);
  const blocks = [
    { type: 'key', title: t.title, text: t.intro, sub: 'Answer each question in **2–4 sentences**: answer, reason, example. Record yourself, listen back, then compare with the sample answers.' },
    { type: 'speak', anchor: 'sp-q', kicker: 'The questions', title: 'Answer aloud', intro: 'Questions in the style of the test. Tap **Record**, answer all of them, then listen back.', id: `${id}-sp1`, part: 1, topic: t.title,
      questions: t.qs.map(q => Array.isArray(q) ? { q: q[0], hint: q[1] } : q) },
    { type: 'table', anchor: 'sp-lang', kicker: 'Useful language', title: 'Phrases for this topic', intro: 'Choose two or three and use them in your answers.', head: ['Example', 'Use'], rows: t.lang },
    { type: 'model', anchor: 'sp-model', fold: true, label: `Sample answers · ${t.title}`, show: 'Show the sample answers', text: qa(t.answers),
      notes: ['Each answer starts with a **direct answer**, then adds a reason or an example.', 'The **highlighted** phrases are natural spoken English: borrow them.', 'Answer first, then compare. Don’t learn these by heart: examiners notice memorised answers.'] },
    { type: 'note', tone: 'tip', title: t.tip[0], text: t.tip[1] },
    { type: 'note', tone: 'info', title: 'Need help?', text: revise(t.lesson) }];
  const L = { id, week: 5, day, sheet: true, illus: t.illus, title: t.title, duration: 'About 15 minutes',
    journey: `Part 1 practice: ${t.title.toLowerCase()}. Answer the questions aloud, then compare with the sample answers.`,
    ...(next ? { finish: { title: 'Next topic', text: next.title } } : {}),
    learn: { tags: ['Part 1'], jump: [['sp-q', 'Questions', 'mic'], ['sp-lang', 'Useful language', 'abc'], ['sp-model', 'Sample answers', 'eye']], blocks },
    sections: sections(n, t.title, 'Part 1', 15, 'Answer Part 1 questions on this topic in 2–4 sentences each.',
      [['speak', 'Speak', 10, 'Answer the questions', 'Record your answers.'], ['compare', 'Compare', 5, 'Compare with the samples', 'Notice useful phrases.']]),
    extras: [], glossary: [] };
  write(id, `/* IELTS · Speaking · Practise · Part 1 topic ${n} — ${t.title}.
   Built by tools/sp-practice.js from tools/data/sp-part1.js: change the data and run it again rather than editing this file.
   The id is the key of students' recordings and their "I have finished" tick: never rename it. */\n`, L);
  days.push(`        { id: '${id}', day: ${day}, status: 'ready', title: ${JSON.stringify(t.title)}, sub: '', art: 'discussion', parts: ['Topic ${n}'], stages: ['learn'], tones: ['plum'], scripts: ['${FOLDER}/${id}.js'] },`);
});

/* Part 2 & 3 sets */
check(P23.length <= 99, 'Part 2 & 3: at most 99 sets');
P23.forEach((s, i) => {
  const n = i + 1, day = 200 + n, id = `ieb2w5d${day}`, next = P23[i + 1], kind = TYPES[s.type];
  check(kind, `Part 2 & 3 "${s.title}": unknown type "${s.type}"`);
  check(s.card.say.length === 3 && s.notes.length === 4 && s.p3.length >= 4 && s.p3ans.length >= 2, `Part 2 & 3 "${s.title}": needs 3 prompts, 4 note lines, 4+ Part 3 questions, 2 answers`);
  s.p3.forEach(([q, tag]) => check(TAGS.includes(tag), `Part 2 & 3 "${s.title}": unknown tag "${tag}" on "${q}"`));
  const words = s.talk.replace(/==|\*\*|\*/g, '').split(/\s+/).filter(Boolean).length;
  check(words >= 200 && words <= 340, `Part 2 & 3 "${s.title}": the model talk has ${words} words (aim for 220–320)`);
  const cardText = `**Card:** ${s.card.topic} You should say: ${s.card.say.join(', ')}, and explain ${s.card.explain}`;
  const blocks = [
    { type: 'key', title: `${/^[aeiou]/.test(kind) ? 'An' : 'A'} ${kind} card`, text: `Take **one minute** to make notes, then talk for **up to two minutes**. Cover all four points on the card, and give details and examples.`, sub: revise(s.lesson) },
    { type: 'speak', anchor: 'sp-card', kicker: 'Part 2', title: 'The cue card', intro: 'Start the **Prepare** timer and make notes. When it ends, start **Talk** and **Record**.', id: `${id}-sp1`, part: 2, topic: s.card.topic, say: s.card.say, explain: s.card.explain },
    { type: 'table', anchor: 'sp-notes', kicker: 'Example notes', title: 'One minute of notes', intro: 'Key words only, one line for each point. Compare with your own notes after you have tried.', head: ['Point', 'Notes'], rows: s.notes.map(([p, x]) => [`**${p}**`, x]) },
    { type: 'table', anchor: 'sp-lang', kicker: 'Useful language', title: 'Phrases for this card', head: ['Example', 'Use'], rows: s.lang },
    { type: 'model', anchor: 'sp-model', fold: true, label: 'Model answer · Part 2', show: 'Show the model answer', words: `${words} words · about 2 minutes`, text: `${cardText}\n\n${s.talk}`, notes: s.talkNotes },
    { type: 'speak', anchor: 'sp-p3', kicker: 'Part 3', title: 'The discussion', intro: 'Each question is labelled with what it asks you to do, with a way to start. Answer in **4–6 sentences**: opinion, reason, example.', id: `${id}-sp2`, part: 3, topic: s.p3topic,
      questions: s.p3.map(([q, tag, hint]) => ({ q, tag, hint })) },
    { type: 'model', anchor: 'sp-p3model', fold: true, label: `Sample answers · Part 3 · ${s.p3topic}`, show: 'Show two sample answers', text: qa(s.p3ans),
      notes: ['Each answer gives an opinion, a reason, and an example or a short conclusion.', 'Notice the linking phrases: *On the one hand*, *As a result*, *Having said that*.', 'The language for each kind of question is in [Lesson 13](#/ieb2w5d13) and [Lesson 14](#/ieb2w5d14).'] }];
  const L = { id, week: 5, day, sheet: true, illus: s.illus, title: s.title, duration: 'About 25 minutes',
    journey: `Part 2 and 3 practice: ${s.card.topic.replace(/\.$/, '').replace(/^Describe/, 'describe')}, then a discussion about ${s.p3topic.toLowerCase()}.`,
    ...(next ? { finish: { title: 'Next set', text: next.title } } : {}),
    learn: { tags: ['Part 2', 'Part 3'], jump: [['sp-card', 'Cue card', 'mic'], ['sp-notes', 'Notes', 'pen'], ['sp-lang', 'Useful language', 'abc'], ['sp-model', 'Model answer', 'eye'], ['sp-p3', 'Part 3', 'chat'], ['sp-p3model', 'Part 3 answers', 'eye']], blocks },
    sections: sections(n, s.title, 'Part 2 & 3', 25, 'Talk for two minutes on the card, then discuss related questions.',
      [['part2', 'Part 2', 12, 'Prepare and talk', 'One minute of notes, two minutes of talk.'], ['part3', 'Part 3', 13, 'Discuss', 'Answer the Part 3 questions.']]),
    extras: [], glossary: [] };
  write(id, `/* IELTS · Speaking · Practise · Part 2 & 3 set ${n} — ${s.title} (${s.type}).
   Built by tools/sp-practice.js from tools/data/sp-part23-*.js: change the data and run it again rather than editing this
   file. The id is the key of students' recordings and their "I have finished" tick: never rename it. */\n`, L);
  days.push(`        { id: '${id}', day: ${day}, status: 'ready', title: ${JSON.stringify(s.title)}, sub: '', art: 'discussion', parts: ['Set ${n}'], stages: ['learn'], tones: ['plum'], scripts: ['${FOLDER}/${id}.js'] },`);
});

fs.writeFileSync(path.join(ROOT, FOLDER, 'sp-practice-data.js'), `/* Speaking · Practise topics and sets, all of them, for the list that opens each one in place (js/app.js maFill). Built by ${path.basename(__filename)}: do not edit. */\nwindow.SP_MODELS = Object.assign(window.SP_MODELS || {}, ${JSON.stringify(models)});\n`);
const cf = path.join(ROOT, 'lessons/course.js'), src = fs.readFileSync(cf, 'utf8');
const re = /(\/\* sp-practice:start[^\n]*\n)[\s\S]*?[ \t]*(\/\* sp-practice:end)/;
check(re.test(src), 'lessons/course.js: the sp-practice:start / sp-practice:end lines are missing');
fs.writeFileSync(cf, src.replace(re, (_, a, b) => a + days.join('\n') + '\n        ' + b));
console.log(`Wrote ${P1.length} Part 1 pages and ${P23.length} Part 2 & 3 pages, and listed them in lessons/course.js.`);
