/* IELTS · Grammar · Learn · Lesson 7 — Conditionals.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("CONDITIONAL SENTENCES").
   Kept short, as the teacher asked: the five types (zero, 1, 2, 3, mixed) with better everyday and IELTS examples, the
   other condition words (unless, as long as, provided that) and in case (which the notes list as a condition word but
   means something different). The notes' "REDUCTION" (Were I you, Had I known, Should you see) is inversion: here it is
   only shown in one note, with a link to Lesson 11 (Inversion), which teaches it.
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d7', week: 7, day: 7, sheet: true, illus: 'globe',
  title: 'Conditionals',
  duration: 'About 50 minutes',
  journey: 'The five kinds of if sentence: real and unreal, present, future and past, and the other words that mean if.',
  finish: { title: 'Next', text: 'Adverb clauses' },
  learn: {
    tags: ['Grammar', 'if sentences'],
    jump: [['xl-types', 'The five types', 'list'], ['xl-ex1', 'Exercise 1', 'pen'], ['xl-words', 'Other words', 'signpost'], ['xl-ex2', 'Exercise 2', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'Ask two questions: **Is it real (possible) or imaginary?** and **Is it about the present, the future or the past?** The answers tell you which type to use.', sub: 'The *if* part can come first (with a comma) or second (no comma): *If it rains, we’ll stay home.* / *We’ll stay home if it rains.*' },
      { type: 'table', anchor: 'xl-types', kicker: 'Step 1 · The five types', title: 'At a glance', wide: true,
        head: ['Type', 'Use', 'if part', 'Main part'],
        rows: [
          ['Zero', 'facts, things that are always true', '**present** simple', '**present** simple'],
          ['Type 1', 'a real possibility in the future', '**present** simple', '**will / can / may** + verb'],
          ['Type 2', 'imaginary, now or in the future', '**past** simple (*were*)', '**would / could / might** + verb'],
          ['Type 3', 'imaginary, in the past (often regrets)', '**had** + past participle', '**would have** + past participle'],
          ['Mixed', 'a past action, a present result', '**had** + past participle', '**would** + verb (now)']] },
      { type: 'tabs', title: 'Examples of each type', intro: 'Tap a tab.',
        items: [
          { label: 'Zero', icon: 'star', lead: 'Facts and things that always happen.', blocks: [
            { type: 'table', head: ['Example'], rows: [
              ['If you ==heat== water to 100 °C, it ==boils==.'],
              ['If you ==stay== in the sun too long, you ==get== sunburnt.'],
              ['If people ==don’t sleep== enough, they ==find== it hard to concentrate.']] }] },
          { label: 'Type 1', icon: 'target', lead: 'Real: it is possible.', blocks: [
            { type: 'table', head: ['Example'], rows: [
              ['If I ==study== hard, I ==will pass== the IELTS test.'],
              ['If it ==rains== tomorrow, we ==can go== to the museum instead.'],
              ['If governments ==invest== in public transport, fewer people ==will drive== to work.']] },
            { type: 'note', tone: 'warn', title: 'No will in the if part', text: '~~If it will rain~~ → *If it **rains**, …*' }] },
          { label: 'Type 2', icon: 'eye', lead: 'Imaginary: it is not true now, or it probably won’t happen.', blocks: [
            { type: 'table', head: ['Example'], rows: [
              ['If I ==had== a million dollars, I ==would buy== a house near the beach.'],
              ['If I ==were== you, I ==wouldn’t do== that. (advice)'],
              ['If I ==lived== closer to the city, I ==could walk== to work.'],
              ['If everyone ==used== public transport, there ==would be== less pollution.']] },
            { type: 'note', tone: 'tip', title: 'Use were', text: 'In formal English, use *were* for every person: *If I **were** …*, *If she **were** …*' }] },
          { label: 'Type 3', icon: 'clock', lead: 'Imaginary past: it did not happen. Often a regret.', blocks: [
            { type: 'table', head: ['Example'], rows: [
              ['If I ==had studied== harder, I ==would have passed== the test. (I didn’t study; I failed.)'],
              ['If you ==had told== me, I ==would have lent== you some money.'],
              ['If we ==had left== earlier, we ==wouldn’t have missed== the flight.']] }] },
          { label: 'Mixed', icon: 'repeat', lead: 'A past action that changes the present.', blocks: [
            { type: 'table', head: ['Example'], rows: [
              ['If I ==had studied== hard last year, I ==would be== at university now.'],
              ['If I ==hadn’t moved== to Sydney, I ==wouldn’t know== my best friend.'],
              ['If she ==had taken== the job, she ==would be living== in Perth now.']] }] }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Exercise 1', title: 'Which type?', intro: 'Step 1.',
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

      { type: 'table', anchor: 'xl-words', kicker: 'Step 2 · Other words', title: 'Other words for “if”', wide: true,
        head: ['Word', 'Meaning', 'Example'],
        rows: [
          ['==unless==', 'if … not', 'You won’t pass ==unless you practise==. (= if you don’t practise)'],
          ['==as long as==, ==so long as==', 'only if', 'You can borrow my car ==as long as you drive carefully==.'],
          ['==provided (that)==, ==providing (that)==, ==on condition that==', 'only if (formal)', 'Students may leave early ==provided that they have finished==.'],
          ['==suppose==, ==supposing==', 'imagine if', '==Suppose you lost your passport==, what would you do?']] },
      { type: 'note', tone: 'warn', title: 'in case is not the same as if', text: '*in case* = to be ready for something that **might** happen. *Take an umbrella **in case** it rains.* (Take it now, because it might rain.) Compare: *Take an umbrella **if** it rains.* (Take it only when it rains.)' },
      { type: 'note', tone: 'info', title: 'A formal way: Were I you …', text: 'In formal writing, *if* can be left out and the verb comes first: *If I were you* → ***Were I** you*; *If I had known* → ***Had I** known*; *If you should see John* → ***Should you** see John*. This is **inversion**: see [Lesson 11 · Inversion](#/ieb2w7d11).' },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Exercise 2', title: 'Other words', intro: 'Step 2.',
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
