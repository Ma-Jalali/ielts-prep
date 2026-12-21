/* IELTS · Grammar · Learn · Lesson 8 — Adverb clauses.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("Group 3: Adverb clause",
   "REDUCTION IN ADVERBIAL CLAUSES", the time-clause tense note). Order: what a clause is → time and place → reason and
   purpose → contrast and result (condition is Lesson 7) → reduction, with an exercise after each pair of steps.
   Reduction is made as easy as possible, as the teacher asked: one check (same subject?) and two changes.
   Corrected from the notes: "Once being produced" and "When being deprived" are not used (they are wrong or awkward);
   the reduced reason clause is taught as "Being tired, I …" (not "Because of being tired"); "I will love with you" fixed.
   Laid out with columns, tabs, chips, lists, tap-to-check questions, "fix the mistake" cards, steps, folds and three tables.
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d8', week: 7, day: 8, sheet: true, illus: 'watch',
  title: 'Adverb clauses',
  duration: 'About 75 minutes',
  journey: 'Clauses that say when, why, what for, although and with what result, and how to make some of them shorter.',
  finish: { title: 'Next', text: 'Adjective clauses' },
  learn: {
    tags: ['Grammar', 'Clauses'],
    jump: [['xl-what', 'What is it?', 'info'], ['xl-time', 'Time and place', 'clock'], ['xl-why', 'Reason and purpose', 'target'], ['xl-ex1', 'Exercise 1', 'pen'], ['xl-con', 'Contrast and result', 'repeat'], ['xl-ex2', 'Exercise 2', 'pen'], ['xl-red', 'Reduction', 'star'], ['xl-ex3', 'Exercise 3', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'cards', anchor: 'xl-what', kicker: 'Step 1 · What is it?', title: 'One word, or a whole clause', cols: 2,
        intro: 'A **clause** is a group of words with a **subject** and a **verb**. An adverb clause does the job of an adverb: it says *when, why, how …*',
        items: [
          { icon: 'abc', t: 'Adverb (one word)', d: 'I woke up **early**. · She left **quickly**.' },
          { icon: 'list', t: 'Adverb clause (subject + verb)', d: 'I woke up **when it was still dark**. · She left **because she was late**.' }] },
      { type: 'note', tone: 'tip', title: 'Two positions, one comma rule', text: 'The clause can come **first** (put a comma after it) or **second** (no comma).\n\n***When it was dark,** I woke up.* / *I woke up **when it was dark**.*' },

      { type: 'tabs', anchor: 'xl-time', kicker: 'Step 2 · Time and place', title: 'When? Where?', intro: 'Tap a tab.',
        items: [
          { label: 'Time', icon: 'clock', lead: 'For the future, use the **present** after these words: ~~When I will arrive~~ → *When I **arrive**, I’ll call you.*', blocks: [
            { type: 'chips', groups: [{ items: ['when', 'while', 'as soon as', 'once', 'until', 'before', 'after', 'whenever', 'since'] }] },
            { type: 'list', items: ['**When I finish school**, I will travel.', '**While I was cooking**, the lights went out.', 'Call me **as soon as you arrive**.', 'Wait **until the light turns green**.', 'Wash your hands **before you eat**.', 'I have lived here **since I was a child**.'] }] },
          { label: 'Place', icon: 'map', blocks: [
            { type: 'list', items: ['I like living **where there are many trees**.', 'My dog follows me **wherever I go**.'] }] }] },
      { type: 'tabs', anchor: 'xl-why', kicker: 'Step 3 · Reason and purpose', title: 'Why? What for?', intro: 'The key question each time: is it followed by a **sentence** or by a **noun / -ing**?',
        items: [
          { label: 'Reason', icon: 'target', blocks: [
            { type: 'table', head: ['+ sentence (subject + verb)', '+ noun / -ing'], rows: [
              ['**because** the bus was late', '**because of** the late bus'],
              ['**since** / **as** I was tired', '**due to** / **owing to** the rain'],
              ['**due to the fact that** it rained (formal)', '**thanks to** your help (a good result)']] }] },
          { label: 'Purpose', icon: 'signpost', lead: 'After *so that*, we usually use *can* (present) or *could* (past).', blocks: [
            { type: 'cards', cols: 2, items: [
              { icon: 'list', t: 'so that + sentence', d: 'I study every day **so that I can pass** the test.' },
              { icon: 'pen', t: 'to / in order to + verb', d: 'I study every day **to pass** the test. · I saved money **in order to buy** a car.' }] }] }] },
      { type: 'reveal', kicker: 'Try it', title: 'Sentence or noun?', intro: 'Choose the word, then tap to check.',
        items: [
          { q: 'We stayed inside (because / because of) the rain.', a: '**because of**: *the rain* is a noun.' },
          { q: 'We stayed inside (because / because of) it was raining.', a: '**because**: a sentence follows.' },
          { q: 'I got up early (so that / to) catch the bus.', a: '**to**: a verb follows.' }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Exercise 1', title: 'Time, reason and purpose', intro: 'Steps 2 and 3.',
        items: [
          { id: 'ieb2w7d8-e1', title: 'Choose the word', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d8-e1-q1', from: 1, instruction: 'Choose the correct answer.',
              items: [
                { q: 'I’ll send you the photos as soon as I ___ home.', options: ['get', 'will get', 'got'], answer: 'A', why: 'present for the future after *as soon as*' },
                { q: 'The flight was delayed ___ the storm.', options: ['because', 'because of', 'so that'], answer: 'B', why: '*the storm* is a noun: *because of*' },
                { q: 'I stayed at home ___ I was sick.', options: ['because', 'due to', 'because of'], answer: 'A', why: 'a sentence follows: *because*' },
                { q: 'She saves money every week ___ she can travel to Japan.', options: ['so that', 'in order to', 'because of'], answer: 'A', why: 'a sentence follows: *so that*' },
                { q: 'He moved to Sydney ___ find a better job.', options: ['so that', 'in order to', 'because'], answer: 'B', why: 'a verb follows: *in order to*' },
                { q: '___ your help, I finished the project on time.', options: ['Thanks to', 'Because', 'Since'], answer: 'A', why: 'a noun follows, and the result is good' }] }] }] },

      { type: 'tabs', anchor: 'xl-con', kicker: 'Step 4 · Contrast and result', title: 'Although …? So … that?', intro: 'Tap a tab. (Conditions with *if* and *unless* are in [Lesson 7](#/ieb2w7d7).)',
        items: [
          { label: 'Contrast', icon: 'repeat', blocks: [
            { type: 'table', head: ['+ sentence', '+ noun / -ing'], rows: [
              ['**Although** it was cold, we swam.', '**Despite** the cold, we swam.'],
              ['**Even though** I was tired, I went out.', '**In spite of** being tired, I went out.']] },
            { type: 'list', items: ['Two things that are different: *I love tea, **while / whereas** my sister loves coffee.*'] }] },
          { label: 'Result', icon: 'star', lead: 'Something is so big, good, bad … that there is a result.', blocks: [
            { type: 'cards', cols: 2, items: [
              { icon: 'ok', t: 'so + adjective / adverb + that', d: 'He was **so tired that** he fell asleep.' },
              { icon: 'ok', t: 'so many / much + noun + that', d: 'There was **so much traffic that** we were late.' },
              { icon: 'star', t: 'such a + adjective + singular noun + that', d: 'It was **such a nice day that** we went out.' },
              { icon: 'star', t: 'such + adjective + plural noun + that', d: 'They are **such kind people that** I feel at home.' }] }] }] },
      { type: 'examples', title: 'Fix the mistake', intro: 'Find the mistake, then tap to check.', hide: true, qLabel: 'Wrong', aLabel: 'Right',
        items: [
          { q: 'Although I was tired, ~~but~~ I went out.', a: 'Although I was tired, I went out.', why: 'No *but* after *although*.' },
          { q: '~~Despite of~~ the rain, we played.', a: '**Despite** the rain, we played.', why: '*despite* or *in spite of*, never *despite of*.' },
          { q: 'It was ~~so~~ a good film that I saw it twice.', a: 'It was **such** a good film that I saw it twice.', why: '*such a* + adjective + noun' }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Exercise 2', title: 'Contrast and result', intro: 'Step 4.',
        items: [
          { id: 'ieb2w7d8-e2', title: 'Choose the word', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d8-e2-q1', from: 1, instruction: 'Choose the correct answer.',
              items: [
                { q: '___ the rain, we enjoyed the trip.', options: ['Although', 'Despite', 'Even though'], answer: 'B', why: '*the rain* is a noun: *despite*' },
                { q: '___ it was expensive, the course was worth it.', options: ['Although', 'In spite of', 'Despite'], answer: 'A', why: 'a sentence follows: *although*' },
                { q: 'Although he studied hard, ___ he failed the test.', options: ['but', '(nothing)', 'so'], answer: 'B', why: 'no *but* after *although*' },
                { q: 'It was ___ hot day that we stayed inside.', options: ['so', 'such a', 'such'], answer: 'B', why: '*such a* + adjective + singular noun' },
                { q: 'The coffee was ___ strong that I couldn’t sleep.', options: ['so', 'such', 'such a'], answer: 'A', why: '*so* + adjective' },
                { q: 'There were so ___ people that we couldn’t get in.', options: ['much', 'many', 'such'], answer: 'B', why: '*so many* + plural noun' }] }] }] },

      { type: 'steps', anchor: 'xl-red', kicker: 'Step 5 · Reduction', title: 'Make the clause shorter in three steps',
        items: [
          { t: 'Check: is the subject the same on both sides?', d: '*While **Jack** was studying, **Jack** met Sara.* Yes → you can reduce. No → you cannot.' },
          { t: 'Take out the subject (and *be*).', d: '*While ~~Jack was~~ studying, Jack met Sara.*' },
          { t: 'Change the verb.', d: ['Active → **-ing**: *After ~~I went~~ **going** home, I had dinner.*', 'Passive → **being + past participle**: *After ~~she was~~ **being** chosen, she trained harder.*'] }] },
      { type: 'table', title: 'Examples', wide: true,
        head: ['Full clause', 'Reduced'],
        rows: [
          ['While Jack was studying, he met Sara.', '**While studying**, Jack met Sara.'],
          ['Before Sara came here, she worked in a café.', '**Before coming** here, Sara worked in a café.'],
          ['After I went home, I had dinner.', '**After going** home, I had dinner.'],
          ['Since I started this course, I have learned a lot.', '**Since starting** this course, I have learned a lot.']] },
      { type: 'folds', title: 'More examples', intro: 'Tap to open.',
        items: [
          { title: 'Passive clauses', icon: 'repeat', sub: 'being + past participle', blocks: [
            { type: 'list', items: ['After John was chosen as manager, … → **After being chosen** as manager, John …', 'Once the cake is baked, … → **Once baked**, the cake is left to cool.'] }] },
          { title: 'Reason clauses', icon: 'target', sub: 'take out *because*', blocks: [
            { type: 'list', items: ['Because I was hungry, I ordered a pizza. → **Being hungry**, I ordered a pizza.'] }] }] },
      { type: 'note', tone: 'warn', title: 'Different subjects: do not reduce', text: '*While **Susan** was eating, **the cat** jumped onto the table.* (Two subjects, so you cannot reduce it.)\n\n~~While eating, the cat jumped onto the table~~ would mean the **cat** was eating!' },

      { type: 'exercises', anchor: 'xl-ex3', kicker: 'Exercise 3', title: 'Reduction', intro: 'Step 5.',
        items: [
          { id: 'ieb2w7d8-e3', title: 'Write the reduced form', kind: 'Gap fill', tip: 'Write the verb in brackets as **-ing** or **being + past participle**.',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d8-e3-q1', from: 1, layout: 'sentences', instruction: 'Complete each reduced clause. Write **ONE or TWO** words.', max: 2,
              text: 'Before [[leaving]] (leave) the house, check that the windows are closed.\nWhile [[living]] (live) in Brisbane, I learned to surf.\nAfter [[being chosen]] (choose) as captain, she trained even harder.\nSince [[moving]] (move) to Australia, my English has improved a lot.\nWhen [[studying]] (study) at school, children should be encouraged to share their ideas.\nAfter [[being published]] (publish), the report was read by thousands of people.' }] },
          { id: 'ieb2w7d8-e4', title: 'Can you reduce it?', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d8-e4-q1', from: 1, instruction: 'Can the clause be reduced? Choose **A** (yes) or **B** (no).',
              items: [
                { q: 'When I was walking home, I saw an accident.', options: ['Yes', 'No'], answer: 'A', why: 'same subject (*I*): *When walking home, I saw an accident.*' },
                { q: 'While I was cooking, my phone rang.', options: ['Yes', 'No'], answer: 'B', why: 'different subjects (*I*, *my phone*)' },
                { q: 'After she finished her degree, she moved to Perth.', options: ['Yes', 'No'], answer: 'A', why: '*After finishing her degree, she moved to Perth.*' },
                { q: 'Before the guests arrived, we cleaned the house.', options: ['Yes', 'No'], answer: 'B', why: 'different subjects (*the guests*, *we*)' }] }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*because* is followed by a sentence; *because of* by a noun or *-ing*.', answer: true, why: '*because it rained* / *because of the rain*' },
          { s: '*Although it was cold, but we went swimming* is correct.', answer: false, why: 'No *but*: *Although it was cold, we went swimming.*' },
          { s: '*When I will finish, I’ll call you* is correct.', answer: false, why: 'Present for the future: *When I **finish**, …*' },
          { s: 'You can reduce a clause only when both parts have the same subject.', answer: true, why: 'Otherwise the meaning changes.' }] },
      { type: 'recap', title: 'Remember',
        items: ['An adverb clause first → **comma**; second → no comma.', 'Time words + **present** for the future.', '**+ sentence**: because, so that, although · **+ noun / -ing**: because of, despite, due to.', '**so** + adjective + that · **such (a)** + adjective + noun + that.', 'Reduction: **same subject?** → take out the subject → **-ing** (active) or **being + p.p.** (passive).'] }
    ]
  },
  sections: [{
    id: 'learn', number: '08', minutes: 75, tone: 'amber', art: 'critical',
    title: 'Adverb clauses', subtitle: 'When, why, although, so … that, and reduction',
    outcome: 'Use adverb clauses of time, reason, purpose, contrast and result, and reduce them when the subject is the same.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 75, grouping: 'Alone', title: 'Adverb clauses', goal: 'Read each step and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'Adverb clauses.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
