/* IELTS · Grammar · Learn · Lesson 15 — Tense agreement.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes (thinking verbs in the
   present and the past + THAT clause; time clauses with when / while / once / as soon as / until / after / before).
   Persian notes left out. Layout: verb chips, a present / past table, cards for what changes, a try-it, steps for time
   clauses, a future / past table and fix-the-mistake.
   Layout (v4.09, like Lesson 4): 2 parts, each starting with a part banner (Part n of 2) and ending with its exercise;
   patterns and word lists are in tables (on a phone, a 3-column table shows one card per row).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d15', week: 7, day: 15, sheet: true, illus: 'books',
  title: 'Tense agreement',
  duration: 'About 45 minutes',
  journey: 'I think you are right, but I thought you were right. Keep the tenses in a sentence together.',
  finish: { title: 'Well done', text: 'You have finished all fifteen grammar lessons.' },
  learn: {
    tags: ['Grammar', 'Tenses'],
    jump: [['xl-p1', 'Part 1 · Thinking verbs', 'chat'], ['xl-ex1', 'Part 1 · Exercise', 'pen'], ['xl-p2', 'Part 2 · Time clauses', 'clock'], ['xl-ex2', 'Part 2 · Exercise', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'When the first verb is in the **past**, the verb after it usually goes into the **past** too.', sub: '*I **think** you **are** right.* → *I **thought** you **were** right.*' },
      { type: 'part', anchor: 'xl-p1', n: 1, of: 2, title: 'After thinking and saying verbs', text: 'A **past** thinking verb → the next verb goes **one step back**.', words: ['I thought …', 'she said …', 'will → would', 'is → was'] },
      { type: 'chips', anchor: 'xl-think', kicker: 'Part 1 · Thinking verbs', title: 'Thinking and saying verbs', intro: 'These verbs are often followed by *(that)* + a sentence.',
        groups: [{ items: ['think', 'believe', 'feel', 'guess', 'know', 'understand', 'expect', 'promise', 'say', 'realize', 'notice', 'imagine', 'hope'] }] },
      { type: 'table', kicker: 'Part 1 · Examples', title: 'Present → present; past → past', wide: true,
        head: ['Present: I think (that) …', 'Past: I thought (that) …'],
        rows: [
          ['I **know** you **are** busy.', 'I **knew** you **were** busy.'],
          ['I **think** she **will call**.', 'I **thought** she **would call**.'],
          ['I **believe** you **can** do it.', 'I **believed** you **could** do it.'],
          ['I **realize** I **have made** a mistake.', 'I **realized** I **had made** a mistake.']] },
      { type: 'table', kicker: 'Part 1 · What changes?', title: 'What changes?', intro: 'After a past thinking verb, move the second verb one step back.', wide: true,
        head: ['Present', 'Past', 'Example'],
        rows: [
          ['**am / is / are**', '**was / were**', 'She said she **was** tired.'],
          ['**will**', '**would**', 'I thought it **would** rain.'],
          ['**can**', '**could**', 'I knew I **could** win.'],
          ['**have done**', '**had done**', 'I noticed he **had left**.'],
          ['**do / does**', '**did** (past simple)', 'I knew she **liked** cats.'],
          ['**am doing**', '**was doing**', 'I knew you **were studying**.']] },
      { type: 'note', tone: 'tip', title: 'A useful IELTS sentence', text: '*I **thought** it **would be** easy, but it **was** really difficult.*' },
      { type: 'reveal', kicker: 'Part 1 · Try it', title: 'Try it', intro: 'Put the sentence in the past. Tap to check.',
        items: [
          { q: 'I think the test is easy.', a: 'I **thought** the test **was** easy.' },
          { q: 'She says she will come.', a: 'She **said** she **would** come.' },
          { q: 'I know he can swim.', a: 'I **knew** he **could** swim.' }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Part 1 · Exercise', title: 'Keep the tenses together', intro: 'Use Part 1.',
        items: [
          { id: 'ieb2w7d15-e1', title: 'Choose the verb', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d15-e1-q1', from: 1, instruction: 'Choose the correct form.',
              items: [
                { q: 'I thought you ___ me yesterday.', options: ['will call', 'would call'], answer: 'B', why: '*thought* (past) → *would*' },
                { q: 'I knew she ___ the truth.', options: ['was telling', 'is telling'], answer: 'A', why: '*knew* (past) → past continuous' },
                { q: 'I hope you ___ the exam next week.', options: ['would pass', 'will pass'], answer: 'B', why: '*hope* (present) → *will*' },
                { q: 'He promised he ___ me with my homework.', options: ['would help', 'will help'], answer: 'A', why: '*promised* (past) → *would*' },
                { q: 'I realized I ___ my keys at home.', options: ['have left', 'had left'], answer: 'B', why: '*realized* (past) → *had* + past participle' },
                { q: 'I believed I ___ do it on my own.', options: ['can', 'could'], answer: 'B', why: '*believed* (past) → *could*' }] }] }] },

      { type: 'part', anchor: 'xl-p2', n: 2, of: 2, title: 'Time clauses', text: 'After *when, as soon as, until …*: **present** for the future, **past** for the past.', words: ['when I finish', 'as soon as I arrive', 'until it stopped'] },
      { type: 'steps', anchor: 'xl-time', kicker: 'Part 2 · Time clauses', title: 'Time words: three steps',
        items: [
          { t: 'Find the time word.', d: '**when, while, once, as soon as, until, after, before**' },
          { t: 'Is it about the future?', d: 'Use the **present** after the time word, and *will* in the other part: ***When** I **finish**, I **will call** you.*' },
          { t: 'Is it about the past?', d: 'Use the **past** in both parts: ***When** I **finished**, I **called** you.*' }] },
      { type: 'table', kicker: 'Part 2 · Examples', title: 'Future or past?', wide: true,
        head: ['Future', 'Past'],
        rows: [
          ['I’ll call you **as soon as** I **arrive**.', 'I called you **as soon as** I **arrived**.'],
          ['We’ll wait **until** the rain **stops**.', 'We waited **until** the rain **stopped**.'],
          ['**Before** I **go** to bed, I’ll read.', '**Before** I **went** to bed, I read.']],
        foot: 'More on clauses like these in [Lesson 8](#/ieb2w7d8).' },
      { type: 'examples', title: 'Fix the mistake', intro: 'Think, then tap to check.', hide: true, qLabel: 'Wrong', aLabel: 'Right',
        items: [
          { q: '~~When I will finish~~ school, I will travel.', a: '**When I finish** school, I will travel.', why: 'No *will* after the time word.' },
          { q: 'I’ll text you ~~as soon as I will get~~ home.', a: 'I’ll text you **as soon as I get** home.', why: 'present after *as soon as*' },
          { q: 'I thought you ~~will~~ come.', a: 'I thought you **would** come.', why: '*thought* (past) → *would*' }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Part 2 · Exercise', title: 'Time clauses', intro: 'Use Part 2.',
        items: [
          { id: 'ieb2w7d15-e2', title: 'Write the verb', kind: 'Gap fill', tip: 'Future idea → **present** after the time word. Past idea → **past**.',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d15-e2-q1', from: 1, layout: 'sentences', instruction: 'Write the verb in the correct form. Use **ONE** word.', max: 1,
              text: 'I will text you when I [[get]] (get) home.\nShe stayed at the party until it [[finished]] (finish).\nAs soon as the results [[come]] (come) out, I will tell you.\nWe left before the film [[ended]] (end).\nOnce you [[book]] (book) the ticket, you can’t change it.' }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*I thought you will come* is correct.', answer: false, why: '*I thought you **would** come.*' },
          { s: '*When I will get my visa, I will travel* is correct.', answer: false, why: '*When I **get** my visa, I will travel.*' },
          { s: '*I knew he was busy* is correct.', answer: true, why: 'past + past' },
          { s: '*I think it will rain tomorrow* is correct.', answer: true, why: 'present + future' }] },
      { type: 'recap', title: 'Remember',
        items: ['Present thinking verb → any tense that fits (*I think he **will** come*).', 'Past thinking verb → past (*I thought he **would** come*).', '*will → would, can → could, is → was, have done → had done*.', 'After *when, as soon as, until …*: **present** for the future, not *will*.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '15', minutes: 45, tone: 'amber', art: 'critical',
    title: 'Tense agreement', subtitle: 'I thought you would call',
    outcome: 'Keep the tenses together after thinking verbs and in time clauses.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 45, grouping: 'Alone', title: 'Tense agreement', goal: 'Read each step and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'Tense agreement.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
