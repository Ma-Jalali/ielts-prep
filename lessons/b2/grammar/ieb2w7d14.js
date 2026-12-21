/* IELTS · Grammar · Learn · Lesson 14 — too, enough, so and as … as (+ exclamations).
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("Too", "Enough", "So",
   "As … as", "Exclamations"). Persian notes left out; the notes' Tehran examples are rewritten with other cities.
   Layout: tabs for the too patterns, a too / very table, cards for enough and the exclamations, fix-the-mistake, an
   as … as table with folds for more patterns, a try-it and short dialogues.
   Layout (v4.09, like Lesson 4): 3 parts, each starting with a part banner (Part n of 3) and ending with its exercise;
   patterns and word lists are in tables (on a phone, a 3-column table shows one card per row).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d14', week: 7, day: 14, sheet: true, illus: 'sport',
  title: 'too, enough and as … as',
  duration: 'About 50 minutes',
  journey: 'Too hot, warm enough, as big as and What a day! Short patterns that make your speaking and writing more natural.',
  finish: { title: 'Next', text: 'Tense agreement' },
  learn: {
    tags: ['Grammar', 'Comparison'],
    jump: [['xl-p1', 'Part 1 · too and enough', 'warn'], ['xl-ex1', 'Part 1 · Exercise', 'pen'], ['xl-p2', 'Part 2 · as … as', 'repeat'], ['xl-ex2', 'Part 2 · Exercise', 'pen'], ['xl-p3', 'Part 3 · How … ! What … !', 'star'], ['xl-ex3', 'Part 3 · Exercise', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: '**too** = more than you want (a problem). **enough** = the right amount. **as … as** = the same.', sub: '*The tea is **too** hot to drink. / The tea is warm **enough** to drink. / Tea is **as** popular **as** coffee.*' },
      { type: 'part', anchor: 'xl-p1', n: 1, of: 3, title: 'too and enough', text: '**too** = more than you want (a problem). **enough** = the right amount.', words: ['too heavy', 'too much', 'big enough', 'enough chairs'] },
      { type: 'table', anchor: 'xl-too', kicker: 'Part 1 · too', title: 'too: more than you want', wide: true,
        head: ['Pattern', 'Examples'],
        rows: [
          ['**too** + adjective / adverb', 'This bag is **too heavy**. · He speaks **too fast**.'],
          ['**too** + adjective + **to** + verb (= so we can’t)', 'The box is **too heavy to carry**. · She was **too tired to study**.'],
          ['**too many** + plural noun', 'There are **too many cars** in the city.'],
          ['**too much** + uncountable noun', 'I spend **too much time** on my phone.']] },
      { type: 'table', kicker: 'Part 1 · too or very?', title: 'too or very?', wide: true,
        head: ['very: a lot, but OK', 'too: a problem'],
        rows: [
          ['It’s **very** hot, but we can go out.', 'It’s **too** hot to go out.'],
          ['The bag is **very** big. Great!', 'The bag is **too** big. It won’t fit.']] },
      { type: 'note', tone: 'tip', title: 'so … that', text: 'A similar pattern: **so** + adjective + **that** + sentence. *The box was **so heavy that** I couldn’t carry it.* More in [Lesson 8](#/ieb2w7d8).' },

      { type: 'table', anchor: 'xl-eno', kicker: 'Part 1 · enough', title: 'enough: the right amount', wide: true,
        head: ['Pattern', 'Example'],
        rows: [
          ['adjective + **enough**', 'Is the room **big enough**?'],
          ['**enough** + noun', 'We don’t have **enough chairs**.'],
          ['adjective + **enough to** + verb', 'She is **old enough to drive**.'],
          ['**not** … **enough** (= too …)', 'The room is **not big enough**. = It’s **too small**.']] },
      { type: 'examples', title: 'Fix the mistake', intro: 'Think, then tap to check.', hide: true, qLabel: 'Wrong', aLabel: 'Right',
        items: [
          { q: 'He isn’t ~~enough tall~~.', a: 'He isn’t **tall enough**.', why: '*enough* comes **after** an adjective.' },
          { q: 'We don’t have ~~money enough~~.', a: 'We don’t have **enough money**.', why: '*enough* comes **before** a noun.' },
          { q: 'There is ~~too many~~ traffic.', a: 'There is **too much** traffic.', why: '*traffic* is uncountable.' }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Part 1 · Exercise', title: 'too or enough?', intro: 'Use Part 1.',
        items: [
          { id: 'ieb2w7d14-e1', title: 'Choose the answer', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d14-e1-q1', from: 1, instruction: 'Choose the correct option.',
              items: [
                { q: 'I can’t drink this tea. It’s ___ hot.', options: ['too', 'enough', 'very much'], answer: 'A', why: 'more than you want: *too*' },
                { q: 'He isn’t ___ to join the team.', options: ['enough tall', 'tall enough', 'too tall'], answer: 'B', why: 'adjective + *enough*' },
                { q: 'There is ___ traffic in the city in the morning.', options: ['too many', 'too much', 'enough many'], answer: 'B', why: '*traffic* is uncountable' },
                { q: 'Do we have ___ for everyone?', options: ['enough food', 'food enough', 'too food'], answer: 'A', why: '*enough* + noun' },
                { q: 'The film was ___ boring that I fell asleep.', options: ['too', 'so', 'enough'], answer: 'B', why: '*so* + adjective + *that*' },
                { q: 'There are ___ students in this class. We need a bigger room.', options: ['too much', 'too many', 'enough'], answer: 'B', why: '*students* is plural' }] }] }] },

      { type: 'part', anchor: 'xl-p2', n: 2, of: 3, title: 'as … as', text: '**as … as** = the same. **not as … as** = less.', words: ['as tall as', 'not as fast as', 'twice as big as'] },
      { type: 'table', anchor: 'xl-as', kicker: 'Part 2 · as … as', title: 'The same, or not the same', wide: true,
        head: ['Pattern', 'Example'],
        rows: [
          ['**as** + adjective + **as**', 'My sister is **as tall as** me.'],
          ['**as** + adverb + **as**', 'She runs **as fast as** her brother.'],
          ['**not as** … **as** (= less)', 'The bus is **not as fast as** the train.']],
        foot: 'Not *as … than*: ~~as big than~~ → *as big as*.' },
      { type: 'table', title: 'More ways to compare', wide: true,
        head: ['Pattern', 'Example'],
        rows: [
          ['**as much / as many** + noun + **as**', 'I don’t have **as much time as** you.'],
          ['number + **times as** … **as**', 'My new flat is **twice as big as** my old one.'],
          ['**the same** + noun + **as**', 'My bag is **the same colour as** yours.']] },
      { type: 'reveal', kicker: 'Part 2 · Try it', title: 'Try it', intro: 'Say it with *as … as*. Tap to check.',
        items: [
          { q: 'Tom is 1.80 m. Sam is 1.80 m. (*tall*)', a: 'Tom is **as tall as** Sam.' },
          { q: 'A bike is slower than a car. (*not / fast*)', a: 'A bike is **not as fast as** a car.' }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Part 2 · Exercise', title: 'as … as', intro: 'Use Part 2.',
        items: [
          { id: 'ieb2w7d14-e2', title: 'Write the word', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d14-e2-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE** word in each gap.', max: 1,
              text: 'My sister is as tall [[as]] my father.\nThe bus is not as fast [[as]] the train.\nThis laptop is three [[times]] as expensive as that one.\nI don’t have as [[much]] free time as I did last year.\nThere aren’t as [[many]] tourists in winter as in summer.\nHer bag is the [[same]] colour as mine.' }] }] },

      { type: 'part', anchor: 'xl-p3', n: 3, of: 3, title: 'How … ! and What … !', text: 'Exclamations show **strong feelings**. They are not questions.', words: ['How beautiful!', 'What a lovely day!', 'What nice shoes!'] },
      { type: 'table', anchor: 'xl-exc', kicker: 'Part 3 · Exclamations', title: 'How … ! and What … !', intro: 'The subject + verb go at the **end**: it is not a question.', wide: true,
        head: ['Pattern', 'Example'],
        rows: [
          ['**How** + adjective / adverb', '**How beautiful** this beach is! · **How fast** she runs!'],
          ['**What a / an** + (adjective) + singular noun', '**What a lovely day**! · **What an idea**!'],
          ['**What** + (adjective) + plural noun', '**What nice shoes**!'],
          ['**What** + (adjective) + uncountable noun', '**What terrible weather**!']] },
      { type: 'spot', kicker: 'Part 3 · Try it', title: 'In conversation', intro: 'Choose what B says.',
        items: [
          { lines: [['A', 'I got Band 7!'], ['B', '…']], q: 'Which is correct?', options: ['What great news!', 'What a great news!', 'How great news!'], answer: 0, why: '*news* is uncountable: no *a*.' },
          { lines: [['A', 'Look at the view from here.'], ['B', '…']], q: 'Which is correct?', options: ['What beautiful!', 'How beautiful it is!', 'How beautiful is it!'], answer: 1, why: '*How* + adjective, then subject + verb.' }] },

      { type: 'exercises', anchor: 'xl-ex3', kicker: 'Part 3 · Exercise', title: 'How or What?', intro: 'Use Part 3.',
        items: [
          { id: 'ieb2w7d14-e3', title: 'Write the word', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d14-e3-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE OR TWO** words: *How*, *What*, *What a* or *What an*.', max: 2,
              text: '[[How]] fast she runs!\n[[What a]] lovely house you have!\n[[What]] terrible weather!\n[[How]] delicious this soup is!\n[[What an]] interesting idea!\n[[What]] beautiful flowers!' }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*She is enough old to vote* is correct.', answer: false, why: '*She is **old enough** to vote.*' },
          { s: '*It’s too cold to swim* means we can’t swim.', answer: true, why: '*too* shows a problem.' },
          { s: '*Paris is as beautiful than Rome* is correct.', answer: false, why: '*as beautiful as*' },
          { s: '*What a nice weather!* is correct.', answer: false, why: '*weather* is uncountable: *What nice weather!*' }] },
      { type: 'recap', title: 'Remember',
        items: ['**too** + adjective (+ to verb): a problem.', '**too many** + plural; **too much** + uncountable.', 'adjective + **enough**; **enough** + noun.', '**as** … **as** = the same; **not as** … **as** = less.', '**How** + adjective! / **What (a)** + noun!'] }
    ]
  },
  sections: [{
    id: 'learn', number: '14', minutes: 50, tone: 'amber', art: 'critical',
    title: 'too, enough and as … as', subtitle: 'Too hot, warm enough, as big as',
    outcome: 'Use too, enough, as … as and exclamations correctly.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 50, grouping: 'Alone', title: 'too, enough and as … as', goal: 'Read each step and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'too, enough and as … as.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
