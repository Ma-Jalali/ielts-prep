/* IELTS · Grammar · Learn · Lesson 9 — Adjective clauses.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("Adjective Clauses", WHO /
   WHICH / WHOSE / WHERE / WHEN / WHY, "PREPOSITION PLACEMENT IN RELATIVE CLAUSES", "one of which / most of whom",
   "Defining and non-defining", "Reduction in adjective clauses"). The notes repeat some parts and the order was mixed;
   here the order is: adjective → adjective clause → who / which / that → no extra pronoun → whose, where, when, why →
   defining and non-defining → prepositions and "most of which" → reduction, with an exercise after each pair of steps.
   Corrected from the notes: commas added before "one of which / most of whom" (they are non-defining), and a few sentences
   made more natural.
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d9', week: 7, day: 9, sheet: true, illus: 'family',
  title: 'Adjective clauses',
  duration: 'About 90 minutes',
  journey: 'Clauses with who, which, that, whose, where, when and why that describe a noun: when to use commas, where the preposition goes, and how to make them shorter.',
  finish: { title: 'Next', text: 'Noun clauses' },
  learn: {
    tags: ['Grammar', 'Clauses', 'Relative clauses'],
    jump: [['xl-what', 'What is it?', 'info'], ['xl-who', 'who, which, that', 'people'], ['xl-ex1', 'Exercise 1', 'pen'], ['xl-whose', 'whose, where, when', 'map'], ['xl-ex2', 'Exercise 2', 'pen'], ['xl-def', 'Commas or not?', 'eye'], ['xl-ex3', 'Exercise 3', 'pen'], ['xl-prep', 'Prepositions', 'abc'], ['xl-ex4', 'Exercise 4', 'pen'], ['xl-red', 'Reduction', 'star'], ['xl-ex5', 'Exercise 5', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'table', anchor: 'xl-what', kicker: 'Step 1 · What is it?', title: 'An adjective describes a noun. So does an adjective clause.',
        intro: 'An **adjective** is one word (*funny, Japanese, easy*). An **adjective clause** is a group of words with a subject and a verb that does the same job.',
        head: ['Adjective (one word)', 'Adjective clause'],
        rows: [
          ['I have a ==funny== friend.', 'I have a friend ==who makes me laugh a lot==.'],
          ['He has a ==Japanese== car.', 'He has a car ==which was made in Japan==.'],
          ['It was an ==easy== test.', 'It was a test ==that everyone passed==.']] },
      { type: 'note', tone: 'tip', title: 'Right after the noun', text: 'Put the clause **right after** the noun it describes. If it is far away, the sentence becomes confusing.' },

      { type: 'tabs', anchor: 'xl-who', kicker: 'Step 2 · who, which, that', title: 'Join two sentences', intro: '**who** for people, **which** for things, **that** for both. Tap a tab.',
        items: [
          { label: 'As the subject', icon: 'people', lead: '*who / which / that* takes the place of *he, she, it, they*.', blocks: [
            { type: 'table', head: ['Two sentences', 'One sentence'], rows: [
              ['I have a friend. ==He== works in a shop.', 'I have a friend ==who== works in a shop.'],
              ['I work with Mrs Kim. ==She== speaks three languages.', 'I work with Mrs Kim, ==who== speaks three languages.'],
              ['I have a book. ==It== has some nice recipes.', 'I have a book ==which / that== has some nice recipes.']] },
            { type: 'note', tone: 'warn', title: 'Look at the noun for the verb', text: 'The verb agrees with the noun before *who / which*: *a book which **has**…*, *books which **have**…*, *one of my friends who **live** in France* (the friends live there).' }] },
          { label: 'As the object', icon: 'abc', lead: '*who / which / that* takes the place of *him, her, it, them*. **Don’t repeat** the pronoun.', blocks: [
            { type: 'table', head: ['Two sentences', 'One sentence'], rows: [
              ['I have a friend. I see ==him== every day.', 'I have a friend (==who==) I see ~~him~~ every day.'],
              ['I have a book. I bought ==it== on Saturday.', 'I have a book (==which==) I bought ~~it~~ on Saturday.'],
              ['These are the people. I work with ==them==.', 'These are the people (==who==) I work with ~~them~~.']] },
            { type: 'note', tone: 'tip', title: 'You can leave it out', text: 'When *who / which / that* is the **object**, you can leave it out: *the book **I bought***. When it is the **subject**, you cannot: *a friend **who works** in a shop*.' }] }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Exercise 1', title: 'Find the mistake', intro: 'Step 2.',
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

      { type: 'tabs', anchor: 'xl-whose', kicker: 'Step 3 · whose, where, when, why', title: 'Four more words', intro: 'Tap a tab.',
        items: [
          { label: 'whose', icon: 'people', lead: '**whose** takes the place of *his, her, its, their*.', blocks: [
            { type: 'table', head: ['Two sentences', 'One sentence'], rows: [
              ['I have a friend. ==Her== name is Janet.', 'I have a friend ==whose== name is Janet.'],
              ['I have two students. ==Their== classes are on Mondays.', 'I have two students ==whose== classes are on Mondays.'],
              ['I have a car. ==Its== window is broken.', 'I have a car ==whose== window is broken.'],
              ['He works with Mr Lee. ==His== father is a surgeon.', 'He works with Mr Lee, ==whose== father is a surgeon.']] }] },
          { label: 'where', icon: 'map', lead: '**where** = in / at that place. Careful: *where* or *which*?', blocks: [
            { type: 'table', head: ['where + subject + verb', 'which + verb'], rows: [
              ['There is a restaurant ==where we can buy== Thai food.', 'There is a restaurant ==which is== near my home.'],
              ['He lives in the house ==where he was born==.', 'He lives in a house ==which has== two bedrooms.'],
              ['The school ==where my children go== is old.', 'There is a school near us ==which has== ten classrooms.']],
              foot: 'Quick test: can you add *there* or *in it* at the end? *We can buy Thai food **there*** → *where*.' }] },
          { label: 'when', icon: 'clock', lead: '**when** after a time word (*day, year, time, moment*).', blocks: [
            { type: 'table', head: ['Example'], rows: [
              ['I remember the day ==when== I arrived in Sydney.'],
              ['Let’s meet on a day ==when== neither of us is busy.']] }] },
          { label: 'why', icon: 'info', lead: '**why** after *the reason*. You can leave it out.', blocks: [
            { type: 'table', head: ['Example'], rows: [
              ['The reason (==why==) I chose this major was my passion for science.'],
              ['There was a lot of traffic. ==That is why== I was late.']] }] }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Exercise 2', title: 'Choose the word', intro: 'Steps 2 and 3.',
        items: [
          { id: 'ieb2w7d9-e2', title: 'who, which, whose, where or when?', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d9-e2-q1', from: 1, layout: 'sentences', instruction: 'Write **who**, **which**, **whose**, **where** or **when**.', max: 1,
              text: 'I have a friend [[who|that]] is a chef.\nI have a friend [[whose]] hair is very long.\nI often go to a café [[which|that]] is near my home.\nI often go to a café [[where]] I can study quietly.\nI know a restaurant [[whose]] decoration is lovely.\n2020 was a year [[when]] many people worked from home.\nThe man [[who|that]] I met yesterday is from Brazil.' }] }] },

      { type: 'table', anchor: 'xl-def', kicker: 'Step 4 · Commas or not?', title: 'Necessary or extra information?', wide: true,
        intro: '**Defining** (necessary): it tells us **which one**. No commas. **Non-defining** (extra): we already know which one. **Commas**, and never *that*.',
        head: ['Necessary: no commas', 'Extra: commas'],
        rows: [
          ['I have a friend ==who / that sells fruit== at the market.', 'Sydney==, which is the largest city in Australia,== is very expensive.'],
          ['People ==who live in this city== are friendly.', 'My father==, who is retired now,== wants to visit Colombia.'],
          ['She has a book ==which / that is about grammar==.', 'I went to Kyoto==, which used to be the capital of Japan.=='],
          ['The boy ==you saw at the party== was Toby.', 'Oscar’s birthday==, which is in June,== is very important to him.']],
        foot: 'Names of people and places (*Sydney, my father, James Bond*) are already clear, so their clauses take **commas**.' },
      { type: 'table', title: 'One comma, two meanings',
        head: ['Sentence', 'Meaning'],
        rows: [
          ['My brother==, who is 27,== has long hair.', 'I have **one** brother. (His age is extra information.)'],
          ['My brother ==who is 27== has long hair.', 'I have **more than one** brother. (The one who is 27 has long hair.)']] },

      { type: 'exercises', anchor: 'xl-ex3', kicker: 'Exercise 3', title: 'Commas or not?', intro: 'Step 4.',
        items: [
          { id: 'ieb2w7d9-e3', title: 'Necessary or extra?', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d9-e3-q1', from: 1, instruction: 'Choose the correctly punctuated sentence.',
              items: [
                { q: 'Which is correct?', options: ['Our college which is new has 25 rooms.', 'Our college, which is new, has 25 rooms.'], answer: 'B', why: 'We have one college: extra information.' },
                { q: 'Which is correct?', options: ['A judge is someone who works in a court.', 'A judge is someone, who works in a court.'], answer: 'A', why: 'It tells us what *someone* means: necessary.' },
                { q: 'Which is correct?', options: ['Melbourne, that is famous for coffee, is in Victoria.', 'Melbourne, which is famous for coffee, is in Victoria.'], answer: 'B', why: 'Never *that* after a comma.' },
                { q: 'Which is correct?', options: ['Was the phone number which you gave me correct?', 'Was the phone number, which you gave me, correct?'], answer: 'A', why: 'It tells us which number: necessary.' },
                { q: 'Which is correct?', options: ['My boss who is from Italy is very kind.', 'My boss, who is from Italy, is very kind.'], answer: 'B', why: 'I have one boss: extra information.' }] }] }] },

      { type: 'tabs', anchor: 'xl-prep', kicker: 'Step 5 · Prepositions', title: 'Where does the preposition go?', intro: 'Very useful for formal writing. Tap a tab.',
        items: [
          { label: 'At the end or in front', icon: 'abc', lead: 'Everyday English puts the preposition at the **end**. Formal English puts it **in front of** *which / whom*.', blocks: [
            { type: 'table', head: ['Everyday', 'Formal'], rows: [
              ['The sport (which) I am interested ==in== is swimming.', 'The sport ==in which== I am interested is swimming.'],
              ['Spiders are the animals (which) I am most afraid ==of==.', 'Spiders are the animals ==of which== I am most afraid.'],
              ['I have a friend (who) I learned a lot ==from==.', 'I have a friend ==from whom== I learned a lot.'],
              ['We have a house (which) we have lived ==in== for 15 years.', 'We have a house ==in which== / ==where== we have lived for 15 years.']] },
            { type: 'note', tone: 'warn', title: 'Two rules', text: 'After a preposition, use **which** (things) or **whom** (people), never *that* or *who*: ~~in that~~, ~~from who~~.\nDon’t use the preposition twice: ~~a house where we live in~~.' }] },
          { label: 'Formal phrases', icon: 'star', lead: 'Phrases for Writing Task 2.', blocks: [
            { type: 'table', head: ['Example'], rows: [
              ['There is a formula ==according to which== we can answer many questions.'],
              ['There are conditions ==under which== people may change their minds.'],
              ['I have a book ==with the help of which== I learned a lot of grammar.'],
              ['This is the website ==through which== students apply.'],
              ['Clean water is something ==without which== we cannot live.'],
              ['There was a storm, ==as a result of which== many flights were cancelled.']] }] },
          { label: 'most of which', icon: 'hash', lead: 'After a plural noun and a comma: *one of, some of, most of, none of, all of, each of* + **which** (things) / **whom** (people).', blocks: [
            { type: 'table', head: ['Two sentences', 'One sentence'], rows: [
              ['Living abroad has many advantages. One of them is learning a language.', 'Living abroad has many advantages, ==one of which== is learning a language.'],
              ['This computer has several problems. Most of them are easy to fix.', 'This computer has several problems, ==most of which== are easy to fix.'],
              ['I had many childhood friends. None of them lives here now.', 'I had many childhood friends, ==none of whom== lives here now.'],
              ['I have many students. Most of them want to study in Australia.', 'I have many students, ==most of whom== want to study in Australia.']] }] }] },

      { type: 'exercises', anchor: 'xl-ex4', kicker: 'Exercise 4', title: 'Prepositions', intro: 'Step 5.',
        items: [
          { id: 'ieb2w7d9-e4', title: 'Complete the formal sentences', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d9-e4-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE** word in each gap.', max: 1,
              text: 'The person with [[whom]] he is negotiating is the chairman of a large company.\nIt is a club [[to]] which many important people belong.\nThe tree under [[which]] they had their picnic was the oldest in the park.\nFast food can cause many problems, one of [[which]] is obesity.\nI met many people at the conference, most of [[whom]] were teachers.\nThere are some situations [[in|under]] which lying is acceptable.' }] }] },

      { type: 'steps', anchor: 'xl-red', kicker: 'Step 6 · Reduction', title: 'Make the clause shorter',
        intro: 'You can reduce the clause when **a verb comes right after** *who / which / that*.',
        items: [
          { t: 'Take out who / which / that (and be)', d: '*People ~~who are~~ invited to the party …*' },
          { t: 'Active verb → -ing', d: '*I have a friend ~~who lives~~ **living** in China.* (*lives, is living, lived …* → *living*)' },
          { t: 'Passive verb → past participle', d: '*Items ~~which are~~ **found** at the airport can be collected at the desk.*' }] },
      { type: 'table', title: 'Examples', wide: true,
        head: ['Full clause', 'Reduced'],
        rows: [
          ['The students who are taking this course enjoy it.', 'The students ==taking== this course enjoy it.'],
          ['He has written books which are used in universities.', 'He has written books ==used== in universities.'],
          ['He avoids foods which contain chemicals.', 'He avoids foods ==containing== chemicals.'],
          ['These articles, which were written years ago, are still popular.', 'These articles, ==written== years ago, are still popular.']],
        foot: 'You cannot reduce it when the clause has **its own subject**: *the book **I bought*** is already short.' },

      { type: 'exercises', anchor: 'xl-ex5', kicker: 'Exercise 5', title: 'Reduction', intro: 'Step 6.',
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
