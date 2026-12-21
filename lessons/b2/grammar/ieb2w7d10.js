/* IELTS · Grammar · Learn · Lesson 10 — Noun clauses.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("Noun Clauses": as the
   subject, as the object, after a preposition; "HOW + ADJECTIVE / ADVERB"; "It doesn't matter how / what / who").
   Order: what a noun clause is → as the object (word order, if / whether, question word + to) → as the subject (what …,
   that …, singular verb) → after a preposition (the notes name it but give no examples, so examples are added) → how +
   adjective, with an exercise after each pair of steps. Laid out with columns, steps, tabs, lists, tap-to-check questions,
   folds, "fix the mistake" cards and two tables.
   Layout (v4.09, like Lesson 4): 2 parts, each starting with a part banner (Part n of 2) and ending with its exercise;
   patterns and word lists are in tables (on a phone, a 3-column table shows one card per row).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d10', week: 7, day: 10, sheet: true, illus: 'survey',
  title: 'Noun clauses',
  duration: 'About 60 minutes',
  journey: 'Clauses that work like a noun: I don’t know where he lives, What you eat matters, It depends on how much you study. The big point is the word order.',
  finish: { title: 'Next', text: 'Inversion' },
  learn: {
    tags: ['Grammar', 'Clauses'],
    jump: [['xl-what', 'What is it?', 'info'], ['xl-p1', 'Part 1 · As the object', 'abc'], ['xl-ex1', 'Part 1 · Exercise', 'pen'], ['xl-p2', 'Part 2 · Subject, preposition', 'star'], ['xl-ex2', 'Part 2 · Exercise', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'cards', anchor: 'xl-what', kicker: 'Before you start', title: 'A clause in the place of a noun', cols: 3,
        intro: 'A **noun clause** does the job of a noun. It can be in three places. **Part 1** is the object; **Part 2** is the subject and after a preposition.',
        items: [
          { icon: 'abc', t: 'The object (Part 1)', d: 'I don’t know **his address**. → I don’t know **where he lives**.' },
          { icon: 'star', t: 'The subject (Part 2)', d: '**Your food** matters. → **What you eat** matters.' },
          { icon: 'signpost', t: 'After a preposition (Part 2)', d: 'It depends on **the price**. → It depends on **how much it costs**.' }] },
      { type: 'key', title: 'The most important rule', text: 'A noun clause is **not a question**. Use normal sentence order: **question word + subject + verb**. No *do / does / did*, and no question mark.', sub: '*Where **does he live**?* → *I don’t know where **he lives**.*' },

      { type: 'part', anchor: 'xl-p1', n: 1, of: 2, title: 'A noun clause as the object', text: 'After *I don’t know, Can you tell me, I’m not sure …*, change the question to **sentence order**.', words: ['where he lives', 'if it is open', 'what to do'] },
      { type: 'steps', anchor: 'xl-obj', kicker: 'Part 1 · As the object', title: 'Question → noun clause in three steps', intro: 'Question: *Where **does she work**?*',
        items: [
          { t: 'Start with a phrase like *I don’t know*, *Can you tell me*, *I’m not sure*.', d: '*I don’t know …*' },
          { t: 'Keep the question word.', d: '*I don’t know **where** …*' },
          { t: 'Put subject + verb in sentence order. Take out *do / does / did*.', d: '*I don’t know where **she works**.*' }] },
      { type: 'tabs', kicker: 'Part 1 · Three kinds', title: 'Three kinds of object clause', intro: 'Tap a tab.',
        items: [
          { label: 'Question words', icon: 'abc', lead: 'Change the question to sentence order.', blocks: [
            { type: 'table', head: ['Question', 'Noun clause'], rows: [
              ['Where is he going?', 'I don’t know **where he is going**.'],
              ['What time does it start?', 'Can you tell me **what time it starts**?'],
              ['Where did he go?', 'I’m not sure **where he went**.'],
              ['What should I do?', 'I don’t know **what I should do**.']] }] },
          { label: 'Yes / no questions', icon: 'repeat', lead: 'No question word: use **if** or **whether**. *whether* goes well with *or not*: *I wonder **whether** it will rain **or not**.*', blocks: [
            { type: 'table', head: ['Question', 'Noun clause'], rows: [
              ['Do you have a job?', 'I don’t know **if / whether you have** a job.'],
              ['Is the shop open?', 'I’m not sure **if the shop is** open.'],
              ['Can you swim?', 'Tell me **whether you can swim**.']] }] },
          { label: 'Question word + to', icon: 'signpost', lead: 'When the subject is the same, you can use **to + verb**.', blocks: [
            { type: 'table', head: ['Full clause', 'With to'], rows: [
              ['I don’t know what I should do.', 'I don’t know **what to do**.'],
              ['He doesn’t know where he should go.', 'He doesn’t know **where to go**.'],
              ['I can’t decide if I should go.', 'I can’t decide **whether to go**. (not ~~if to go~~)']] }] }] },
      { type: 'reveal', anchor: 'xl-try', kicker: 'Part 1 · Try it', title: 'Change the question', intro: 'Say the noun clause, then tap to check.',
        items: [
          { q: 'Where is the station? → Can you tell me …', a: 'Can you tell me **where the station is**?' },
          { q: 'What does this word mean? → I don’t know …', a: 'I don’t know **what this word means**.' },
          { q: 'Did she call? → I’m not sure …', a: 'I’m not sure **if / whether she called**.' }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Part 1 · Exercise', title: 'Word order', intro: 'Use Part 1.',
        items: [
          { id: 'ieb2w7d10-e1', title: 'Choose the correct sentence', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d10-e1-q1', from: 1, instruction: 'Choose the correct sentence.',
              items: [
                { q: 'Which is correct?', options: ['I don’t know where does she live.', 'I don’t know where she lives.'], answer: 'B', why: 'sentence order; no *does*' },
                { q: 'Which is correct?', options: ['Can you tell me what time the class starts?', 'Can you tell me what time does the class start?'], answer: 'A', why: 'sentence order; no *does*' },
                { q: 'Which is correct?', options: ['I wonder if he passed the test.', 'I wonder did he pass the test.'], answer: 'A', why: 'a yes / no question → *if / whether*' },
                { q: 'Which is correct?', options: ['I’m not sure how much it costs.', 'I’m not sure how much does it cost.'], answer: 'A', why: 'sentence order' },
                { q: 'Which is correct?', options: ['She asked me where was the station.', 'She asked me where the station was.'], answer: 'B', why: 'subject (*the station*) + verb (*was*)' },
                { q: 'Which is correct?', options: ['I can’t decide what to wear.', 'I can’t decide what I wear to.'], answer: 'A', why: 'question word + *to* + verb' }] }] }] },

      { type: 'part', anchor: 'xl-p2', n: 2, of: 2, title: 'As the subject, and after a preposition', text: 'A noun clause at the **start** of the sentence (singular verb), and after *about, on, of …*', words: ['What you eat has …', 'What I think is …', 'about whether …'] },
      { type: 'tabs', anchor: 'xl-subj', kicker: 'Part 2 · As the subject', title: 'A clause at the start of the sentence', intro: 'Very useful in Writing Task 2. The verb after the clause is **singular**.',
        items: [
          { label: 'What / How / Where …', icon: 'star', blocks: [
            { type: 'list', items: ['**What you eat** **has** an effect on your health.', '**How much you sleep** **is** important.', '**Where you live** **changes** your life.'] }] },
          { label: 'What … is …', icon: 'target', lead: 'A strong way to give an opinion or a suggestion.', blocks: [
            { type: 'table', head: ['Pattern', 'Example'], rows: [
              ['**What … is** + (to) verb', '**What you should do is** rest.'],
              ['**What … is** + -ing', '**What I suggest is** going home early.'],
              ['**What … is that** + sentence', '**What I think is that** we need a break.']] }] },
          { label: 'That …', icon: 'abc', lead: 'A *that* clause can be the subject. It is formal; the *It is … that* form is more common.', blocks: [
            { type: 'table', head: ['Formal', 'More common'], rows: [
              ['**That children need sleep** **is** clear.', '**It is** clear **that** children need sleep.'],
              ['**That prices are rising** **is** a problem.', '**It is** a problem **that** prices are rising.']] }] }] },
      { type: 'folds', anchor: 'xl-prep', kicker: 'Part 2 · After a preposition', title: 'After about, on, of, in …', intro: 'Tap to open each one.',
        items: [
          { title: 'After a preposition', icon: 'signpost', sub: 'about what, on how much …', blocks: [
            { type: 'list', items: ['I’m worried **about what he said**.', 'Your score depends **on how much you practise**.', 'We talked **about where to go** on holiday.'] }] },
          { title: 'how + adjective', icon: 'eye', sub: 'how easy it is', blocks: [
            { type: 'table', head: ['Question', 'Noun clause'], rows: [
              ['How easy is it?', 'I don’t know **how easy it is**.'],
              ['How fast does he drive?', 'You can’t believe **how fast he drives**.']] }] },
          { title: 'It doesn’t matter …', icon: 'repeat', sub: 'how / what / who', blocks: [
            { type: 'list', items: ['**It doesn’t matter how hard it is**; keep trying.', '**It doesn’t matter who you are**; you must follow the rules.'] }] }] },
      { type: 'note', tone: 'warn', title: 'whether, not if', text: 'After a preposition, use *whether*: *We talked about **whether** to move.* (not ~~about if~~)' },
      { type: 'examples', title: 'Fix the mistake', intro: 'Find the mistake, then tap to check.', hide: true, qLabel: 'Wrong', aLabel: 'Right',
        items: [
          { q: 'I don’t know where ~~does she live~~.', a: 'I don’t know where **she lives**.', why: 'sentence order; no *does*' },
          { q: 'What you eat ~~affect~~ your health.', a: 'What you eat **affects** your health.', why: 'A noun clause subject takes a singular verb.' },
          { q: 'Tell me what time ~~is it~~.', a: 'Tell me what time **it is**.', why: 'subject + verb' }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Part 2 · Exercise', title: 'Subject and preposition', intro: 'Use Parts 1 and 2.',
        items: [
          { id: 'ieb2w7d10-e2', title: 'Choose the correct form', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d10-e2-q1', from: 1, instruction: 'Choose the correct answer.',
              items: [
                { q: 'What you do in your free time ___ your mood.', options: ['affect', 'affects'], answer: 'B', why: 'A noun clause subject takes a singular verb.' },
                { q: '___ the government should do is build more houses.', options: ['What', 'That', 'Which'], answer: 'A', why: '*What … is …*' },
                { q: 'It depends on ___ you want to spend.', options: ['how much', 'how much do', 'how much that'], answer: 'A', why: 'question word + subject + verb' },
                { q: 'We discussed ___ to buy a car or not.', options: ['if', 'whether', 'that'], answer: 'B', why: 'after a preposition / before *to*: *whether*' },
                { q: 'I can’t believe how ___.', options: ['expensive is it', 'expensive it is', 'is it expensive'], answer: 'B', why: '*how* + adjective + subject + verb' }] }] },
          { id: 'ieb2w7d10-e3', title: 'Write the noun clause', kind: 'Gap fill', tip: 'Turn the question into a noun clause. Use **sentence order**.',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d10-e3-q1', from: 1, layout: 'sentences', instruction: 'Complete each sentence. Write **NO MORE THAN THREE WORDS**.', max: 3,
              text: '(Where does she work?) I don’t know where [[she works]].\n(When did the film start?) Do you know when [[the film started]]?\n(Is the museum open today?) I’m not sure [[if it is|whether it is|if it’s|whether it’s]] open today.\n(Why are you late?) Tell me why [[you are late|you’re late]].\n(How old is the building?) Nobody knows how [[old it is]].' }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*I don’t know what time is it* is correct.', answer: false, why: 'Sentence order: *what time **it is***.' },
          { s: '*What students need most is support* uses a noun clause as the subject.', answer: true, why: '*What students need most* = the subject.' },
          { s: '*We talked about if we should move* is the best form.', answer: false, why: 'After a preposition: *about **whether** we should move*.' },
          { s: '*I don’t know where to go* means *I don’t know where I should go*.', answer: true, why: 'question word + *to* + verb' }] },
      { type: 'recap', title: 'Remember',
        items: ['A noun clause uses **sentence order**: *where **he lives***, not ~~where does he live~~.', 'Yes / no questions → **if / whether**.', 'Same subject → **question word + to**: *what to do*.', 'A noun clause **subject** takes a **singular** verb: *What you eat **has** …*', 'After a preposition: **whether**, not *if*.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '10', minutes: 60, tone: 'amber', art: 'critical',
    title: 'Noun clauses', subtitle: 'what, where, if, whether, how …',
    outcome: 'Use noun clauses as the object, the subject and after a preposition, with the right word order.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 60, grouping: 'Alone', title: 'Noun clauses', goal: 'Read each step and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'Noun clauses.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
