/* IELTS · Grammar · Learn · Lesson 15 — Tense agreement.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes (thinking verbs in the
   present and the past + THAT clause; time clauses with when / while / once / as soon as / until / after / before).
   Persian notes left out.
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d15', week: 7, day: 15, sheet: true, illus: 'books',
  title: 'Tense agreement',
  duration: 'About 45 minutes',
  journey: 'I think you are right, but I thought you were right. Keep the tenses in a sentence together.',
  finish: { title: 'Well done', text: 'You have finished all fifteen grammar lessons.' },
  learn: {
    tags: ['Grammar', 'Tenses'],
    jump: [['xl-think', 'Thinking verbs', 'chat'], ['xl-ex1', 'Exercise 1', 'pen'], ['xl-time', 'Time clauses', 'clock'], ['xl-ex2', 'Exercise 2', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'When the first verb is in the **past**, the verb after it usually goes into the **past** too.', sub: '*I **think** you **are** right.* → *I **thought** you **were** right.*' },
      { type: 'chips', title: 'Thinking and saying verbs', groups: [{ items: ['think', 'believe', 'feel', 'guess', 'know', 'understand', 'expect', 'promise', 'say', 'realize', 'notice', 'imagine', 'hope'] }] },
      { type: 'table', anchor: 'xl-think', kicker: 'Step 1 · Thinking verbs', title: 'Present → present; past → past', wide: true,
        head: ['Present: I think (that) …', 'Past: I thought (that) …'],
        rows: [
          ['I ==know== you ==are studying==.', 'I ==knew== you ==were studying==.'],
          ['I ==believe== you ==can help== me.', 'I ==believed== you ==could help== me.'],
          ['I ==think== you ==will call== me.', 'I ==thought== you ==would call== me.'],
          ['I ==realize== that I ==have made== a mistake.', 'I ==realized== that I ==had made== a mistake.'],
          ['She ==says== she ==is== tired.', 'She ==said== she ==was== tired.']],
        foot: 'The changes: *am/is/are → was/were*, *can → could*, *will → would*, *have done → had done*, *do → did*.' },
      { type: 'note', tone: 'tip', title: 'A useful IELTS sentence', text: '*I **thought** it **would be** easy, but it **was** really difficult.* / *I never **expected** that I **would enjoy** it so much.*' },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Exercise 1', title: 'Keep the tenses together', intro: 'Step 1.',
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

      { type: 'table', anchor: 'xl-time', kicker: 'Step 2 · Time clauses', title: 'when, while, once, as soon as, until, after, before', wide: true,
        intro: 'After these words, use the **present** for the future (not *will*). Use the **past** for the past.',
        head: ['Future', 'Past'],
        rows: [
          ['==When== I ==finish== my degree, I ==will look== for a job.', '==When== I ==finished== my degree, I ==looked== for a job.'],
          ['I ==will call== you ==as soon as== I ==arrive==.', 'I ==called== you ==as soon as== I ==arrived==.'],
          ['==Once== you ==learn== the rules, it ==will be== easy.', '==Once== I ==learned== the rules, it ==was== easy.'],
          ['We ==will wait== here ==until== the rain ==stops==.', 'We ==waited== there ==until== the rain ==stopped==.'],
          ['==Before== I ==go== to bed, I ==will check== my email.', '==Before== I ==went== to bed, I ==checked== my email.']],
        foot: '~~When I will finish~~ my degree … → *When I **finish** my degree …* For clauses like these, see [Lesson 8](#/ieb2w7d8).' },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Exercise 2', title: 'Time clauses', intro: 'Step 2.',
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
