/* Speaking · Test: builds the 20 full speaking tests (ieb2w5d2001–2020) from tools/data/sp-tests-21/20/19/18/17.js
   (Cambridge IELTS 21 to 17, four tests each, newest first) and lists them in lessons/course.js between the lines
   "sp-tests:start" and "sp-tests:end".
   Run it from the repository folder:  node tools/sp-tests.js
   Change the data and run it again rather than editing the pages. The day id is the key of each student's recordings
   and "I have finished" tick: add new tests at the end and never reorder them.
   Sample answers: Band 7, B2 language, one candidate per test. Keep ==highlights== few: about one in each Part 1 answer,
   seven in the talk and one or two in each Part 3 answer. The script refuses more than that. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), FOLDER = 'lessons/b2/speaking';
const TESTS = [21, 20, 19, 18, 17].flatMap(b => require(`./data/sp-tests-${b}.js`));
const check = (ok, msg) => { if (!ok) throw new Error(msg); };
const hl = s => (s.match(/==(.+?)==/g) || []).length;
const plain = s => s.replace(/==|\*\*|\*/g, '');
const qa = list => list.map(([q, a]) => `**Examiner:** ${q}\n**Student:** ${a}`).join('\n\n');
const days = [], report = [], models = {};   // models: the same pages, compact, for the list that opens each test in place (sp-tests-data.js)
check(TESTS.length <= 99, 'at most 99 tests');

TESTS.forEach((t, i) => {
  const n = i + 1, day = 2000 + n, id = `ieb2w5d${day}`, next = TESTS[i + 1], name = `Cambridge IELTS ${t.book} · Test ${t.test}`, where = `${name}`;
  const { p1, p2, p3 } = t;
  check(p1.qa.length >= 4 && p2.say.length === 3 && p3.topics.length === 2 && p3.qa.length === 6, `${where}: needs 4+ Part 1 questions, 3 prompts, 2 Part 3 topics and 6 Part 3 questions`);
  p1.qa.forEach(([q, a]) => check(hl(a) <= 2, `${where}: too many highlights in the Part 1 answer to "${q}"`));
  p3.qa.forEach(([q, a]) => check(hl(a) <= 2, `${where}: too many highlights in the Part 3 answer to "${q}"`));
  check(hl(p2.talk) <= 8, `${where}: too many highlights in the talk (${hl(p2.talk)}; keep 8 or fewer)`);
  const words = plain(p2.talk).split(/\s+/).filter(Boolean).length;
  check(words >= 200 && words <= 300, `${where}: the talk has ${words} words (aim for 220–270)`);
  const cardText = `**Card:** ${p2.topic} You should say: ${p2.say.join(', ')}, and explain ${p2.explain}`;
  const p3a = p3.qa.slice(0, 3), p3b = p3.qa.slice(3);
  const blocks = [
    { type: 'key', title: name, text: 'Do all three parts without stopping, as on test day, and record each one.',
      sub: `**Part 1** 4–5 minutes · **Part 2** 1 minute to prepare, up to 2 to talk · **Part 3** 4–5 minutes. Then compare with the sample answers: one candidate, ${t.who} living in Sydney, at about **Band 7**. The ==highlighted== phrases are worth borrowing.` },
    { type: 'speak', anchor: 'sp-p1', kicker: 'Part 1 · 4–5 minutes', title: p1.topic, intro: 'First the examiner asks about you, then about this topic. Answer each question in **2–4 sentences**.', id: `${id}-sp1`, part: 1, topic: p1.topic,
      questions: p1.qa.map(([q]) => q) },
    { type: 'model', fold: true, label: `Sample answers · Part 1 · ${p1.topic}`, show: 'Show the sample answers', text: qa(p1.qa),
      notes: ['A direct answer first, then a reason or an example. Nothing longer than that.', 'Answer first, then compare. Don’t learn these by heart: examiners notice memorised answers.'] },
    { type: 'speak', anchor: 'sp-p2', kicker: 'Part 2 · 3–4 minutes', title: 'The cue card', intro: 'Start the **Prepare** timer and make notes. When it ends, start **Talk** and **Record**, and keep going until the timer stops.', id: `${id}-sp2`, part: 2, topic: p2.topic, say: p2.say, explain: p2.explain },
    { type: 'model', fold: true, label: 'Sample answer · Part 2', show: 'Show the sample talk', words: `${words} words · about 2 minutes`, text: `${cardText}\n\n${p2.talk}`,
      notes: ['It covers the four points on the card in order, one paragraph each, with details and feelings.', 'The ending looks back or ahead, so the talk finishes naturally.'] },
    { type: 'speak', anchor: 'sp-p3', kicker: 'Part 3 · 4–5 minutes', title: 'The discussion', intro: `Two topics: **${p3.topics[0]}**, then **${p3.topics[1]}**. Answer in **4–6 sentences**: opinion, reason, example.`, id: `${id}-sp3`, part: 3, topic: p3.topics.join(' · '),
      questions: p3.qa.map(([q]) => q) },
    { type: 'model', fold: true, label: `Sample answers · Part 3 · ${p3.topics[0]}`, show: `Show the answers · ${p3.topics[0]}`, text: qa(p3a) },
    { type: 'model', fold: true, label: `Sample answers · Part 3 · ${p3.topics[1]}`, show: `Show the answers · ${p3.topics[1]}`, text: qa(p3b),
      notes: ['Each answer gives an opinion, a reason, and an example or the other side.', 'The language for each kind of question is in [Lesson 13](#/ieb2w5d13) and [Lesson 14](#/ieb2w5d14).'] },
    { type: 'list', anchor: 'sp-check', kicker: 'After the test', title: 'Listen back and check', intro: 'Play your recordings and ask yourself:', items: [
      'Part 1: did I answer **directly**, and add a reason or an example each time?',
      'Part 2: did I cover **all four points**, and keep talking for close to two minutes?',
      'Part 3: did I give **opinions with reasons**, and talk about people in general, not only me?',
      'Which **one** thing will I do better in the next test?'] }];
  const L = { id, week: 5, day, sheet: true, illus: t.illus, title: name, duration: 'About 30 minutes',
    journey: `A full speaking test: Part 1 on ${p1.topic.toLowerCase()}, a Part 2 cue card, and a Part 3 discussion. Do all three parts, then compare with the sample answers.`,
    ...(next ? { finish: { title: 'Next test', text: `Cambridge IELTS ${next.book} · Test ${next.test}` } } : {}),
    learn: { tags: ['Part 1', 'Part 2', 'Part 3'], jump: [['sp-p1', 'Part 1', 'mic'], ['sp-p2', 'Part 2', 'mic'], ['sp-p3', 'Part 3', 'chat'], ['sp-check', 'After the test', 'ok']], blocks },
    sections: [{ id: 'learn', number: String(n).padStart(2, '0'), minutes: 30, tone: 'plum', art: 'discussion', title: name, subtitle: 'Full speaking test', outcome: 'Do a full speaking test, then compare with Band 7 sample answers.',
      activities: [['part1', 'Part 1', 5, 'Answer the Part 1 questions', 'Short answers about you.'], ['part2', 'Part 2', 4, 'Prepare and talk', 'One minute of notes, two minutes of talk.'], ['part3', 'Part 3', 5, 'Discuss', 'Answer the Part 3 questions.'], ['check', 'Check', 10, 'Compare and check', 'Listen back and compare with the samples.']]
        .map(([aid, s, m, tt, g]) => ({ id: aid, short: s, minutes: m, grouping: 'Alone', title: tt, goal: g, blocks: [{ type: 'text', title: s, text: tt }] })) }],
    extras: [], glossary: [] };
  models[id] = { learn: { blocks }, acts: L.sections.flatMap(x => x.activities.map(a => a.id)) };
  fs.writeFileSync(path.join(ROOT, FOLDER, `${id}.js`), `/* IELTS · Speaking · Test ${n} — ${name}.
   Built by tools/sp-tests.js from tools/data/sp-tests-${t.book}.js: change the data and run it again rather than editing this
   file. The id is the key of students' recordings and their "I have finished" tick: never rename it. */
window.DEC15_LESSON = ${JSON.stringify(L, null, 1)};\n`);
  const sub = `${p1.topic} · ${p3.topics[0]}`;
  days.push(`        { id: '${id}', day: ${day}, status: 'ready', title: ${JSON.stringify(name)}, book: ${JSON.stringify(name)}, sub: ${JSON.stringify(sub)}, art: 'discussion', parts: ['Test ${t.test}'], stages: ['learn'], tones: ['plum'], scripts: ['${FOLDER}/${id}.js'] },`);
  report.push(`${String(n).padStart(2)} ${name.padEnd(28)} talk ${words}w ${hl(p2.talk)}hl · P1 ${p1.qa.map(x => hl(x[1])).join('')} · P3 ${p3.qa.map(x => hl(x[1])).join('')}`);
});

fs.writeFileSync(path.join(ROOT, FOLDER, 'sp-tests-data.js'), `/* Speaking · Test pages, all of them, for the list that opens each one in place (js/app.js maFill). Built by ${path.basename(__filename)}: do not edit. */\nwindow.SP_MODELS = Object.assign(window.SP_MODELS || {}, ${JSON.stringify(models)});\n`);
const cf = path.join(ROOT, 'lessons/course.js'), src = fs.readFileSync(cf, 'utf8');
const re = /(\/\* sp-tests:start[^\n]*\n)[\s\S]*?[ \t]*(\/\* sp-tests:end)/;
check(re.test(src), 'lessons/course.js: the sp-tests:start / sp-tests:end lines are missing');
fs.writeFileSync(cf, src.replace(re, (_, a, b) => a + days.join('\n') + '\n        ' + b));
console.log(report.join('\n'));
console.log(`Wrote ${TESTS.length} speaking tests and listed them in lessons/course.js.`);
