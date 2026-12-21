/* IELTS · Grammar · Learn · Lesson 7 — Conditionals.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("CONDITIONAL SENTENCES").
   Kept short, as the teacher asked: the five types (zero, 1, 2, 3, mixed) with better everyday and IELTS examples, the
   other condition words (unless, as long as, provided that) and in case (which the notes list as a condition word but
   means something different). The notes' "REDUCTION" (Were I you, Had I known, Should you see) is inversion: here it is
   only shown in one note, with a link to Lesson 11 (Inversion), which teaches it. Laid out with steps, a scale, one table,
   tabs, tap-to-check questions, "fix the mistake" cards, columns and a short dialogue.
   Layout (v4.09, like Lesson 4): 2 parts, each starting with a part banner (Part n of 2) and ending with its exercise;
   patterns and word lists are in tables (on a phone, a 3-column table shows one card per row).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d7', week: 7, day: 7, sheet: true, illus: 'globe',
  title: 'Conditionals',
  duration: 'About 50 minutes',
  journey: 'The five kinds of if sentence: real and unreal, present, future and past, and the other words that mean if.',
  finish: { title: 'Next', text: 'Adverb clauses' },
  learn: {
    tags: ['Grammar', 'if sentences'],
    jump: [['xl-p1', 'Part 1 · The five types', 'list'], ['xl-ex1', 'Part 1 · Exercise', 'pen'], ['xl-p2', 'Part 2 · unless, in case …', 'abc'], ['xl-ex2', 'Part 2 · Exercise', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'Ask two questions: **Is it real (possible) or imaginary?** and **Is it about the present, the future or the past?** The answers tell you which type to use.', sub: 'The *if* part can come first (with a comma) or second (no comma): *If it rains, we’ll stay home.* / *We’ll stay home if it rains.*' },
      { type: 'part', anchor: 'xl-p1', n: 1, of: 2, title: 'The five types', text: 'Choose the type with two questions: **real or imaginary?** and **present, future or past?**', words: ['Zero', 'Type 1', 'Type 2', 'Type 3', 'Mixed'] },
      { type: 'steps', anchor: 'xl-how', kicker: 'Part 1 · How to choose', title: 'Two questions, one answer',
        items: [
          { t: 'Is it always true?', d: 'Yes → **Zero**: *If you **heat** ice, it **melts**.*' },
          { t: 'Is it real and possible in the future?', d: 'Yes → **Type 1**: *If it **rains**, we **will stay** home.*' },
          { t: 'Is it imaginary now or in the future?', d: 'Yes → **Type 2**: *If I **had** a car, I **would drive** to work.*' },
          { t: 'Is it imaginary in the past (it did not happen)?', d: 'Yes → **Type 3**: *If I **had woken up** earlier, I **wouldn’t have missed** the bus.*' },
          { t: 'Did a past action change the present?', d: 'Yes → **Mixed**: *If I **hadn’t eaten** so much, I **wouldn’t feel** sick now.*' }] },
      { type: 'scale', kicker: 'Part 1 · How likely?', title: 'From always true to impossible', intro: 'Each type shows how real the situation is.',
        items: [
          { v: 'Zero', p: 100, words: ['If you **drop** an egg, it **breaks**.'], note: 'always true' },
          { v: 'Type 1', p: 70, words: ['If I **see** Sam, I **will tell** him.'], note: 'possible' },
          { v: 'Type 2', p: 30, words: ['If I **won** the lottery, I **would travel**.'], note: 'imaginary or unlikely' },
          { v: 'Type 3', p: 4, words: ['If I **had known**, I **would have come**.'], note: 'impossible: it is in the past' }] },
      { type: 'table', anchor: 'xl-types', kicker: 'Part 1 · The five types', title: 'The verb forms at a glance', wide: true,
        head: ['Type', 'if part', 'Main part', 'Example'],
        rows: [
          ['Zero', '**present** simple', '**present** simple', 'If you **heat** ice, it **melts**.'],
          ['Type 1', '**present** simple', '**will / can / may** + verb', 'If it **rains**, we**’ll stay** home.'],
          ['Type 2', '**past** simple (*were*)', '**would / could / might** + verb', 'If I **had** a car, I **would drive**.'],
          ['Type 3', '**had** + past participle', '**would have** + past participle', 'If I **had known**, I **would have come**.'],
          ['Mixed', '**had** + past participle', '**would** + verb (now)', 'If I **had slept**, I **wouldn’t be** tired.']] },
      { type: 'tabs', kicker: 'Part 1 · Examples', title: 'More examples of each type', intro: 'Tap a tab.',
        items: [
          { label: 'Zero', icon: 'star', lead: 'Facts and things that always happen.', blocks: [
            { type: 'list', items: ['If you **heat** water to 100 °C, it **boils**.', 'If I **drink** coffee at night, I **can’t** sleep.', 'If you **don’t water** plants, they **die**.'] }] },
          { label: 'Type 1', icon: 'target', lead: 'Real: it is possible. **No *will*** in the *if* part.', blocks: [
            { type: 'list', items: ['If I **study** hard, I **will pass** the test.', 'If it **rains** tomorrow, we **can go** to the cinema.', 'If you **hurry**, you **will catch** the train.'] }] },
          { label: 'Type 2', icon: 'eye', lead: 'Imaginary: it is not true now. Use *were* for every person: *If I **were** …*', blocks: [
            { type: 'list', items: ['If I **had** more money, I **would buy** a new phone.', 'If I **were** you, I **wouldn’t do** that. (advice)', 'If I **lived** near the beach, I **could swim** every day.'] }] },
          { label: 'Type 3', icon: 'clock', lead: 'Imaginary past: it did not happen. Often a regret.', blocks: [
            { type: 'list', items: ['If I **had studied**, I **would have passed**. (I didn’t study.)', 'If you **had told** me, I **would have helped** you.', 'If we **had left** earlier, we **wouldn’t have missed** the flight.'] }] },
          { label: 'Mixed', icon: 'repeat', lead: 'A past action that changes the present.', blocks: [
            { type: 'list', items: ['If I **had gone** to bed early, I **wouldn’t be** tired now.', 'If I **hadn’t moved** to Sydney, I **wouldn’t know** you.', 'If she **had taken** the job, she **would be** rich now.'] }] }] },
      { type: 'reveal', anchor: 'xl-try', kicker: 'Part 1 · Try it', title: 'Which type is it?', intro: 'Decide, then tap to check.',
        items: [
          { q: 'If I were taller, I would play basketball.', a: '**Type 2**: imaginary now (I am not tall).' },
          { q: 'If you freeze water, it turns to ice.', a: '**Zero**: always true.' },
          { q: 'If she had called me, I would have answered.', a: '**Type 3**: the past (she didn’t call).' },
          { q: 'If I miss the bus, I will walk.', a: '**Type 1**: possible in the future.' }] },
      { type: 'examples', title: 'Fix the mistake', intro: 'Find the mistake, then tap to check.', hide: true, qLabel: 'Wrong', aLabel: 'Right',
        items: [
          { q: 'If it ~~will rain~~, we will stay home.', a: 'If it **rains**, we will stay home.', why: 'No *will* in the *if* part.' },
          { q: 'If I ~~would have~~ a car, I would drive.', a: 'If I **had** a car, I would drive.', why: 'Type 2: past simple in the *if* part.' },
          { q: 'If I had known, I ~~would come~~.', a: 'If I had known, I **would have come**.', why: 'Type 3: *would have* + past participle.' },
          { q: 'If I ~~was~~ you, I would apologise. (formal essay)', a: 'If I **were** you, I would apologise.', why: 'Formal English: *were* for every person.' }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Part 1 · Exercise', title: 'Which type?', intro: 'Use Part 1.',
        items: [
          { id: 'ieb2w7d7-e1', title: 'Choose the verb', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d7-e1-q1', from: 1, instruction: 'Choose the correct form.',
              items: [
                { q: 'If you mix red and blue, you ___ purple.', options: ['get', 'will got', 'would get'], answer: 'A', why: 'a fact: zero conditional' },
                { q: 'If I finish work early, I ___ you.', options: ['call', 'will call', 'would have called'], answer: 'B', why: 'a real future possibility: type 1' },
                { q: 'If I ___ you, I would talk to the teacher.', options: ['am', 'were', 'had been'], answer: 'B', why: 'advice: type 2 with *were*' },
                { q: 'If she had set an alarm, she ___ late.', options: ['won’t be', 'wouldn’t be', 'wouldn’t have been'], answer: 'C', why: 'the past: type 3' },
                { q: 'If I had saved more money last year, I ___ a car now.', options: ['would have', 'will have', 'would have had'], answer: 'A', why: 'past action, present result: mixed' },
                { q: 'If it ___ tomorrow, the match will be cancelled.', options: ['will rain', 'rains', 'rained'], answer: 'B', why: 'no *will* in the *if* part' }] }] },
          { id: 'ieb2w7d7-e2', title: 'Write the verb', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d7-e2-q1', from: 1, layout: 'sentences', instruction: 'Write the correct form of the verb in brackets.', max: 3,
              text: 'If I [[had]] (have) more free time, I would learn to surf.\nIf we [[had booked|’d booked]] (book) earlier, we would have got cheaper tickets.\nIf you [[press]] (press) this button, the machine starts.\nIf the government [[builds]] (build) more houses, prices will fall.\nIf I had known about the party, I [[would have come|’d have come]] (come).' }] }] },

      { type: 'part', anchor: 'xl-p2', n: 2, of: 2, title: 'Other words for “if”', text: 'Words that work like *if*, and *in case*, which does **not** mean *if*.', words: ['unless', 'as long as', 'provided', 'suppose', 'in case'] },
      { type: 'table', anchor: 'xl-words', kicker: 'Part 2 · Other words', title: 'Other words for “if”', wide: true,
        head: ['Word', 'Meaning', 'Example'],
        rows: [
          ['**unless**', 'if … not', 'You won’t pass **unless you practise**.'],
          ['**as long as**', 'only if', 'You can borrow my car **as long as you drive carefully**.'],
          ['**provided (that)**', 'only if (formal)', 'You can leave early **provided that you finish**.'],
          ['**suppose / supposing**', 'imagine if', '**Suppose you lost your phone**, what would you do?']] },
      { type: 'spot', kicker: 'Part 2 · in case', title: 'in case is not the same as if', intro: '*in case* = to be ready for something that **might** happen.',
        items: [
          { lines: [['Mum', 'Take an umbrella **in case** it rains.'], ['Leo', 'But it’s sunny now!']], q: 'When should Leo take the umbrella?', options: ['Now, because it might rain later', 'Only when it starts raining'], answer: 0, why: '*in case* = do it now, to be ready. *Take an umbrella **if** it rains* = only when it rains.' }] },
      { type: 'note', tone: 'info', title: 'A formal way: Were I you …', text: 'In formal writing, *if* can be left out and the verb comes first: *If I were you* → ***Were I** you*; *If I had known* → ***Had I** known*. This is **inversion**: see [Lesson 11 · Inversion](#/ieb2w7d11).' },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Part 2 · Exercise', title: 'Other words', intro: 'Use Part 2.',
        items: [
          { id: 'ieb2w7d7-e3', title: 'Choose the word', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d7-e3-q1', from: 1, instruction: 'Choose the best word.',
              items: [
                { q: 'I won’t go ___ you come with me.', options: ['if', 'unless', 'in case'], answer: 'B', why: '= if you don’t come with me' },
                { q: 'Take some snacks ___ you get hungry on the trip.', options: ['unless', 'in case', 'provided'], answer: 'B', why: 'to be ready in case it happens' },
                { q: 'You can use the computer lab ___ you show your student card.', options: ['as long as', 'unless', 'in case'], answer: 'A', why: '= only if' },
                { q: '___ you won the lottery, what would you buy first?', options: ['Unless', 'Suppose', 'In case'], answer: 'B', why: '= imagine if' }] }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*If I will see him, I will tell him* is correct.', answer: false, why: '*If I **see** him, I will tell him.*' },
          { s: 'Type 3 talks about the past: things that did not happen.', answer: true, why: '*If I had known, I would have helped.*' },
          { s: '*unless* means *if … not*.', answer: true, why: '*Unless you hurry* = *If you don’t hurry*.' },
          { s: '*If I was you* is the best form for a formal essay.', answer: false, why: 'Use *If I **were** you* in formal writing.' }] },
      { type: 'recap', title: 'Remember',
        items: ['**Zero**: present + present (facts).', '**Type 1**: present + *will* (real future). No *will* after *if*.', '**Type 2**: past + *would* (imaginary now). *If I were …*', '**Type 3**: *had + p.p.* + *would have + p.p.* (imaginary past).', '**Mixed**: *had + p.p.* + *would* + verb (past action, present result).', '*unless* = if not; *as long as / provided that* = only if; *in case* = to be ready.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '07', minutes: 50, tone: 'amber', art: 'critical',
    title: 'Conditionals', subtitle: 'Real and imaginary if sentences',
    outcome: 'Choose the right conditional for real and imaginary situations in the present, future and past.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 50, grouping: 'Alone', title: 'Conditionals', goal: 'Read each step and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'Conditionals.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
