/* IELTS · Grammar · Learn · Lesson 9 — Adjective clauses.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("Adjective Clauses", WHO /
   WHICH / WHOSE / WHERE / WHEN / WHY, "PREPOSITION PLACEMENT IN RELATIVE CLAUSES", "one of which / most of whom",
   "Defining and non-defining", "Reduction in adjective clauses"). The notes repeat some parts and the order was mixed;
   here the order is: adjective → adjective clause → who / which / that → no extra pronoun → whose, where, when, why →
   defining and non-defining → prepositions and "most of which" → reduction, with an exercise after each pair of steps.
   Corrected from the notes: commas added before "one of which / most of whom" (they are non-defining), and a few sentences
   made more natural. Laid out with columns, tabs, worked examples, lists, a short dialogue, chips, steps, tap-to-check
   questions and three tables.
   Layout (v4.09, like Lesson 4): 5 parts, each starting with a part banner (Part n of 5) and ending with its exercise;
   patterns and word lists are in tables (on a phone, a 3-column table shows one card per row).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d9', week: 7, day: 9, sheet: true, illus: 'family',
  title: 'Adjective clauses',
  duration: 'About 90 minutes',
  journey: 'Clauses with who, which, that, whose, where, when and why that describe a noun: when to use commas, where the preposition goes, and how to make them shorter.',
  finish: { title: 'Next', text: 'Noun clauses' },
  learn: {
    tags: ['Grammar', 'Clauses', 'Relative clauses'],
    jump: [['xl-what', 'What is it?', 'info'], ['xl-p1', 'Part 1 · who, which, that', 'people'], ['xl-ex1', 'Part 1 · Exercise', 'pen'], ['xl-p2', 'Part 2 · whose, where, when', 'map'], ['xl-ex2', 'Part 2 · Exercise', 'pen'], ['xl-p3', 'Part 3 · Commas or not?', 'eye'], ['xl-ex3', 'Part 3 · Exercise', 'pen'], ['xl-p4', 'Part 4 · Prepositions', 'abc'], ['xl-ex4', 'Part 4 · Exercise', 'pen'], ['xl-p5', 'Part 5 · Reduction', 'star'], ['xl-ex5', 'Part 5 · Exercise', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'cards', anchor: 'xl-what', kicker: 'Before you start', title: 'An adjective describes a noun. So does an adjective clause.', cols: 2,
        intro: 'An **adjective** is one word. An **adjective clause** is a group of words with a subject and a verb that does the same job. Put it **right after** the noun.',
        items: [
          { icon: 'abc', t: 'Adjective (one word)', d: 'a **funny** friend · a **Japanese** car · an **easy** test' },
          { icon: 'list', t: 'Adjective clause', d: 'a friend **who makes me laugh** · a car **which was made in Japan** · a test **that everyone passed**' }] },

      { type: 'part', anchor: 'xl-p1', n: 1, of: 5, title: 'who, which, that', text: 'Join two sentences: **who** for people, **which** for things, **that** for both.', words: ['who', 'which', 'that'] },
      { type: 'tabs', anchor: 'xl-who', kicker: 'Part 1 · who, which, that', title: 'Join two sentences', intro: '**who** for people, **which** for things, **that** for both. Tap a tab.',
        items: [
          { label: 'As the subject', icon: 'people', lead: '*who / which / that* takes the place of *he, she, it, they*. The verb agrees with the noun before it: *a book which **has** …*, *books which **have** …*', blocks: [
            { type: 'examples', qLabel: 'Two sentences', aLabel: 'One sentence', items: [
              { q: 'I have a friend. **He** works in a shop.', a: 'I have a friend **who** works in a shop.' },
              { q: 'I have a book. **It** has nice recipes.', a: 'I have a book **which / that** has nice recipes.' }] }] },
          { label: 'As the object', icon: 'abc', lead: '*who / which / that* takes the place of *him, her, it, them*. **Don’t repeat** the pronoun. You can also leave *who / which / that* out.', blocks: [
            { type: 'examples', qLabel: 'Two sentences', aLabel: 'One sentence', items: [
              { q: 'I have a friend. I see **him** every day.', a: 'I have a friend (**who**) I see ~~him~~ every day.' },
              { q: 'This is the bag. I bought **it** on Saturday.', a: 'This is the bag (**which**) I bought ~~it~~ on Saturday.' }] }] }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Part 1 · Exercise', title: 'Find the mistake', intro: 'Use Part 1.',
        items: [
          { id: 'ieb2w7d9-e1', title: 'Which sentence is correct?', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d9-e1-q1', from: 1, instruction: 'Choose the correct sentence.',
              items: [
                { q: 'Which is correct?', options: ['I have a friend who she is a painter.', 'I have a friend who is a painter.'], answer: 'B', why: '*who* is the subject: no *she*.' },
                { q: 'Which is correct?', options: ['I have a book which I bought it last week.', 'I have a book which I bought last week.'], answer: 'B', why: '*which* is the object: no *it*.' },
                { q: 'Which is correct?', options: ['He usually watches programmes which I hate.', 'He usually watches programmes which I hate them.'], answer: 'A', why: 'no *them*' },
                { q: 'Which is correct?', options: ['The flat which I live in it is small.', 'The flat which I live in is small.'], answer: 'B', why: 'no *it*' },
                { q: 'Which is correct?', options: ['I bought a book which has beautiful photos of dolphins.', 'I bought a book which have beautiful photos of dolphins.'], answer: 'A', why: '*a book* is singular: *has*.' },
                { q: 'Which is correct?', options: ['The people who I live with are very friendly.', 'The people who I live with them are very friendly.'], answer: 'A', why: 'no *them*' },
                { q: 'Which is correct?', options: ['She is one of the students who comes in the mornings.', 'She is one of the students who come in the mornings.'], answer: 'B', why: 'The students come in the mornings (plural).' }] }] }] },

      { type: 'part', anchor: 'xl-p2', n: 2, of: 5, title: 'whose, where, when, why', text: 'Four more words: for **his / her / their**, a **place**, a **time** and a **reason**.', words: ['whose', 'where', 'when', 'why'] },
      { type: 'tabs', anchor: 'xl-whose', kicker: 'Part 2 · whose, where, when, why', title: 'Four more words', intro: 'Tap a tab.',
        items: [
          { label: 'whose', icon: 'people', lead: '**whose** takes the place of *his, her, its, their*.', blocks: [
            { type: 'table', wide: true, head: ['Two sentences', 'One sentence'], rows: [
              ['I have a friend. **Her** name is Janet.', 'I have a friend **whose** name is Janet.'],
              ['I have a car. **Its** window is broken.', 'I have a car **whose** window is broken.'],
              ['I know two boys. **Their** dad is a pilot.', 'I know two boys **whose** dad is a pilot.']] }] },
          { label: 'where', icon: 'map', lead: '**where** = in / at that place. Careful: *where* or *which*?', blocks: [
            { type: 'table', head: ['where + subject + verb', 'which + verb'], rows: [
              ['a café **where we can study**', 'a café **which is** near my home'],
              ['the house **where he was born**', 'a house **which has** two bedrooms']],
              foot: 'Quick test: can you add *there* at the end? *We can study **there*** → *where*.' }] },
          { label: 'when', icon: 'clock', lead: '**when** after a time word (*day, year, time, moment*).', blocks: [
            { type: 'list', items: ['I remember the day **when** I met you.', 'Summer is the time **when** we go to the beach.'] }] },
          { label: 'why', icon: 'info', lead: '**why** after *the reason*. You can leave it out.', blocks: [
            { type: 'list', items: ['The reason (**why**) I am late is the traffic.', 'I missed the bus. **That is why** I was late.'] }] }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Part 2 · Exercise', title: 'Choose the word', intro: 'Use Parts 1 and 2.',
        items: [
          { id: 'ieb2w7d9-e2', title: 'who, which, whose, where or when?', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d9-e2-q1', from: 1, layout: 'sentences', instruction: 'Write **who**, **which**, **whose**, **where** or **when**.', max: 1,
              text: 'I have a friend [[who|that]] is a chef.\nI have a friend [[whose]] hair is very long.\nI often go to a café [[which|that]] is near my home.\nI often go to a café [[where]] I can study quietly.\nI know a restaurant [[whose]] decoration is lovely.\n2020 was a year [[when]] many people worked from home.\nThe man [[who|that]] I met yesterday is from Brazil.' }] }] },

      { type: 'part', anchor: 'xl-p3', n: 3, of: 5, title: 'Commas or not?', text: 'Is the clause **necessary** (no commas) or **extra** information (commas)?', words: ['People who live here …', 'Sydney, which is big, …'] },
      { type: 'table', anchor: 'xl-def', kicker: 'Part 3 · Commas or not?', title: 'Necessary or extra information?', wide: true,
        head: ['', 'Necessary (defining)', 'Extra (non-defining)'],
        rows: [
          ['What it does', 'tells us **which one**', 'we already know which one'],
          ['Commas', '**no** commas', '**commas**, and never *that*'],
          ['Example', 'People **who live here** are friendly.', 'Sydney**, which is very big,** is expensive.'],
          ['Example', 'The boy **you saw** was Toby.', 'My dad**, who is retired,** loves golf.']] },
      { type: 'spot', kicker: 'Part 3 · Try it', title: 'One comma, two meanings', intro: 'Read each sentence and answer.',
        items: [
          { lines: [['Ana', 'My brother**, who is 27,** has long hair.']], q: 'How many brothers does Ana have?', options: ['One', 'More than one'], answer: 0, why: 'With commas, *who is 27* is extra information: she has one brother.' },
          { lines: [['Ben', 'My brother **who is 27** has long hair.']], q: 'How many brothers does Ben have?', options: ['One', 'More than one'], answer: 1, why: 'No commas: *who is 27* tells us **which** brother, so Ben has more than one.' }] },

      { type: 'exercises', anchor: 'xl-ex3', kicker: 'Part 3 · Exercise', title: 'Commas or not?', intro: 'Use Part 3.',
        items: [
          { id: 'ieb2w7d9-e3', title: 'Necessary or extra?', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d9-e3-q1', from: 1, instruction: 'Choose the correctly punctuated sentence.',
              items: [
                { q: 'Which is correct?', options: ['Our college which is new has 25 rooms.', 'Our college, which is new, has 25 rooms.'], answer: 'B', why: 'We have one college: extra information.' },
                { q: 'Which is correct?', options: ['A judge is someone who works in a court.', 'A judge is someone, who works in a court.'], answer: 'A', why: 'It tells us what *someone* means: necessary.' },
                { q: 'Which is correct?', options: ['Melbourne, that is famous for coffee, is in Victoria.', 'Melbourne, which is famous for coffee, is in Victoria.'], answer: 'B', why: 'Never *that* after a comma.' },
                { q: 'Which is correct?', options: ['Was the phone number which you gave me correct?', 'Was the phone number, which you gave me, correct?'], answer: 'A', why: 'It tells us which number: necessary.' },
                { q: 'Which is correct?', options: ['My boss who is from Italy is very kind.', 'My boss, who is from Italy, is very kind.'], answer: 'B', why: 'I have one boss: extra information.' }] }] }] },

      { type: 'part', anchor: 'xl-p4', n: 4, of: 5, title: 'Prepositions', text: 'Where the preposition goes, and formal phrases like **in which** and **most of whom**.', words: ['in which', 'from whom', 'without which', 'most of which'] },
      { type: 'tabs', anchor: 'xl-prep', kicker: 'Part 4 · Prepositions', title: 'Where does the preposition go?', intro: 'Very useful for formal writing. Tap a tab.',
        items: [
          { label: 'At the end or in front', icon: 'abc', lead: 'Everyday English puts the preposition at the **end**. Formal English puts it **in front of** *which / whom*.', blocks: [
            { type: 'table', head: ['Everyday', 'Formal'], rows: [
              ['the sport I am interested **in**', 'the sport **in which** I am interested'],
              ['the friend I learned a lot **from**', 'the friend **from whom** I learned a lot'],
              ['the house we live **in**', 'the house **in which** / **where** we live']] },
            { type: 'note', tone: 'warn', title: 'Two rules', text: 'After a preposition, use **which** (things) or **whom** (people), never *that* or *who*: ~~in that~~, ~~from who~~.\nDon’t use the preposition twice: ~~a house where we live in~~.' }] },
          { label: 'Formal phrases', icon: 'star', lead: 'Phrases for Writing Task 2.', blocks: [
            { type: 'chips', groups: [{ items: ['according to which', 'under which', 'through which', 'without which', 'as a result of which'] }] },
            { type: 'list', items: ['Water is something **without which** we cannot live.', 'This is the website **through which** students apply.', 'There was a storm, **as a result of which** flights were cancelled.'] }] },
          { label: 'most of which', icon: 'hash', lead: 'After a plural noun and a comma: *one of, some of, most of, none of, all of* + **which** (things) / **whom** (people).', blocks: [
            { type: 'list', items: ['I have many books, **most of which** are novels.', 'Fast food causes problems, **one of which** is weight gain.', 'I met many people, **most of whom** were teachers.'] }] }] },

      { type: 'exercises', anchor: 'xl-ex4', kicker: 'Part 4 · Exercise', title: 'Prepositions', intro: 'Use Part 4.',
        items: [
          { id: 'ieb2w7d9-e4', title: 'Complete the formal sentences', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d9-e4-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE** word in each gap.', max: 1,
              text: 'The person with [[whom]] he is negotiating is the chairman of a large company.\nIt is a club [[to]] which many important people belong.\nThe tree under [[which]] they had their picnic was the oldest in the park.\nFast food can cause many problems, one of [[which]] is obesity.\nI met many people at the conference, most of [[whom]] were teachers.\nThere are some situations [[in|under]] which lying is acceptable.' }] }] },

      { type: 'part', anchor: 'xl-p5', n: 5, of: 5, title: 'Reduction: a shorter clause', text: 'Take out *who / which / that* and use **-ing** (active) or the **past participle** (passive).', words: ['students taking …', 'cars made in Japan'] },
      { type: 'steps', anchor: 'xl-red', kicker: 'Part 5 · Reduction', title: 'Make the clause shorter',
        intro: 'You can reduce the clause when **a verb comes right after** *who / which / that*. (*the book **I bought*** has its own subject, so it stays.)',
        items: [
          { t: 'Take out who / which / that (and be).', d: '*People ~~who are~~ invited to the party …*' },
          { t: 'Active verb → -ing.', d: '*I have a friend ~~who lives~~ **living** in China.*' },
          { t: 'Passive verb → past participle.', d: '*Bags ~~which are~~ **found** on the bus go to the office.*' }] },
      { type: 'table', kicker: 'Part 5 · Examples', title: 'Full and reduced', wide: true,
        head: ['Full clause', 'Reduced'],
        rows: [
          ['the students who are taking this course', 'the students **taking** this course'],
          ['books which are used in schools', 'books **used** in schools'],
          ['food which contains sugar', 'food **containing** sugar'],
          ['cars which are made in Japan', 'cars **made** in Japan']] },
      { type: 'reveal', kicker: 'Part 5 · Try it', title: 'Make it shorter', intro: 'Reduce the clause, then tap to check.',
        items: [
          { q: 'The man who is standing at the door is my uncle.', a: 'The man **standing** at the door is my uncle.' },
          { q: 'The cake which was made by my mum was delicious.', a: 'The cake **made** by my mum was delicious.' },
          { q: 'Children who play sport are often healthier.', a: 'Children **playing** sport are often healthier.' }] },

      { type: 'exercises', anchor: 'xl-ex5', kicker: 'Part 5 · Exercise', title: 'Reduction', intro: 'Use Part 5.',
        items: [
          { id: 'ieb2w7d9-e5', title: 'Write the reduced form', kind: 'Gap fill', tip: 'Write **one word**: an **-ing** form (active) or a **past participle** (passive).',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d9-e5-q1', from: 1, layout: 'sentences', instruction: 'Rewrite the part in brackets as **ONE** word.', max: 1,
              text: 'The students [[taking]] (who are taking) Dr Chu’s class this term are enjoying it.\nDr Chu has written several books [[used]] (which are used) around the world.\nHe believes we should avoid foods [[containing]] (which contain) preservatives.\nYou are lucky to be in a class [[taught]] (which is taught) by such a good teacher.\nPeople [[living]] (who live) near the airport often complain about the noise.\nCars [[made]] (which are made) in Japan are popular in Australia.' }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*The book which I read it was great* is correct.', answer: false, why: 'no *it*: *The book which I read was great.*' },
          { s: '*Canberra, that is the capital of Australia, is quite small* is correct.', answer: false, why: 'After a comma, use *which*, never *that*.' },
          { s: '*the area in which they live* is a formal way of saying *the area they live in*.', answer: true, why: 'preposition + *which*' },
          { s: '*a place where has good food* is correct.', answer: false, why: '*where* needs a subject: *a place **which** has good food* / *a place **where you can eat** good food*.' }] },
      { type: 'recap', title: 'Remember',
        items: ['**who** (people), **which** (things), **that** (both), **whose** (his / her / its / their), **where, when, why**.', 'Don’t repeat the pronoun: ~~the book which I bought **it**~~.', 'Extra information → **commas**, and never *that*.', 'Formal: **preposition + which / whom**: *in which, from whom, most of which*.', 'Reduction: *who is taking* → **taking**; *which are used* → **used**.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '09', minutes: 90, tone: 'amber', art: 'critical',
    title: 'Adjective clauses', subtitle: 'who, which, that, whose, where, when, why',
    outcome: 'Describe nouns with adjective clauses, with the right commas, prepositions and reduced forms.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 90, grouping: 'Alone', title: 'Adjective clauses', goal: 'Read each step and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'Adjective clauses.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
