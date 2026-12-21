/* IELTS · Grammar · Learn · Lesson 2 — Prepositions.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("Prepositions").
   Test–teach–test, as the teacher teaches it: students fill in the prepositions FIRST (adjective, verb and noun +
   preposition), then the answers in three tabs (a table for each), tips in tabs, "fix the mistake" cards for verbs with no
   preposition, a scale for in / on / at (time), then new sentences. Persian notes left out; a few sentences rewritten for Sydney students.
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d2', week: 7, day: 2, sheet: true, illus: 'books',
  title: 'Prepositions',
  duration: 'About 60 minutes',
  journey: 'The prepositions that go with adjectives, verbs and nouns, and the ones students most often get wrong. Fill in the gaps first, then read the tips.',
  finish: { title: 'Next', text: 'Nouns: countable and uncountable' },
  learn: {
    tags: ['Grammar', 'Test first'],
    jump: [['xl-try', 'Try first', 'pen'], ['xl-learn', 'Lists', 'list'], ['xl-tips', 'Extra tips', 'tip'], ['xl-none', 'No preposition', 'warn'], ['xl-time', 'Time', 'clock'], ['xl-more', 'Practise', 'target'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'Many adjectives, verbs and nouns **always take the same preposition**: *interested **in***, *depend **on***, *a solution **to***. Learn them together, as one unit.', sub: 'After a preposition, use a **noun** or an **-ing** verb: *interested in **learning***, not ~~interested in learn~~.' },

      { type: 'exercises', anchor: 'xl-try', kicker: 'Step 1 · Try first', title: 'Which preposition?', intro: 'Write one preposition in each gap, then check. Learn the ones you got wrong.',
        items: [
          { id: 'ieb2w7d2-e1', title: 'Adjective + preposition', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d2-e1-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE** preposition in each gap.', max: 1,
              text: 'We weren’t aware [[of]] the problem with our tickets.\nThe film is based [[on]] a best-selling novel.\nAre you familiar [[with]] the software we use?\nAs the manager, I am responsible [[for]] the shop.\nShe is very good [[at]] running and swimming.\nMy grandmother is interested [[in]] gardening.\nMy wife is not very keen [[on]] me buying a sports car.\nMy cousin is fluent [[in]] four languages.\nWe are very satisfied [[with]] the result.\nI am very excited [[about]] my trip to the Blue Mountains.' }] },
          { id: 'ieb2w7d2-e2', title: 'Verb + preposition', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d2-e2-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE** preposition in each gap.', max: 1,
              text: 'She succeeded [[in]] passing her driving test.\nI know I can rely [[on]] you to keep a secret.\nPlease divide the cake [[into]] four equal parts.\nI can’t concentrate [[on]] my work with all that noise outside.\nI’m going to complain to the manager [[about]] this.\nSimon insisted [[on]] paying for everyone.\nCan you translate this letter [[into]] English for me?\nI may have to borrow some money [[from]] my sister.\nIt’s not always a good idea to lend money [[to]] a friend.\nWe’re not sure about the picnic. It depends [[on]] the weather.\nMy brother sometimes helps me [[with]] the housework.\nI usually play games [[on]] my phone.' }] },
          { id: 'ieb2w7d2-e3', title: 'Noun + preposition', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d2-e3-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE** preposition in each gap.', max: 1,
              text: 'There doesn’t seem to be an easy solution [[to|for]] the problem.\nThe reason [[for]] the delay was bad weather.\nThere is a need [[for]] more nurses in small towns.\nMy parents’ attitude [[to|towards|toward]] my job is changing.\nI am having some problems [[with]] my new laptop.\nSocial media has a big effect [[on]] teenagers.' }] }] },

      { type: 'tabs', anchor: 'xl-learn', kicker: 'Step 2 · Learn', title: 'The answers to learn', intro: 'These are the answers to Step 1. Learn the word **and** its preposition together. Tap a tab.',
        items: [
          { label: 'Adjective +', icon: 'star', blocks: [
            { type: 'table', wide: true, head: ['Adjective + preposition', 'Example'], rows: [
              ['aware **of**', 'Are you aware **of** the problem?'],
              ['based **on**', 'The film is based **on** a book.'],
              ['familiar **with**', 'I’m not familiar **with** this app.'],
              ['responsible **for**', 'She is responsible **for** the shop.'],
              ['good **at**', 'He is good **at** maths.'],
              ['interested **in**', 'I’m interested **in** music.'],
              ['keen **on**', 'She isn’t keen **on** cooking.'],
              ['fluent **in**', 'He is fluent **in** French.'],
              ['satisfied **with**', 'We are satisfied **with** the result.'],
              ['excited **about**', 'I’m excited **about** my trip.']] }] },
          { label: 'Verb +', icon: 'pen', blocks: [
            { type: 'table', wide: true, head: ['Verb + preposition', 'Example'], rows: [
              ['succeed **in**', 'She succeeded **in** passing the test.'],
              ['rely **on**', 'You can rely **on** me.'],
              ['depend **on**', 'It depends **on** the weather.'],
              ['concentrate **on**', 'I can’t concentrate **on** my work.'],
              ['insist **on**', 'He insisted **on** paying.'],
              ['complain **about**', 'They complained **about** the noise.'],
              ['divide / translate **into**', 'Translate this **into** English.'],
              ['borrow **from**', 'I borrowed a pen **from** Sam.'],
              ['lend **to**', 'I lent my car **to** a friend.'],
              ['help someone **with**', 'Can you help me **with** my bag?']] }] },
          { label: 'Noun +', icon: 'book', blocks: [
            { type: 'table', wide: true, head: ['Noun + preposition', 'Example'], rows: [
              ['a solution **to**', 'There is no easy solution **to** this.'],
              ['a reason **for**', 'What is the reason **for** the delay?'],
              ['a need **for**', 'There is a need **for** more doctors.'],
              ['an attitude **to / towards**', 'Her attitude **to** work is great.'],
              ['a problem **with**', 'I have a problem **with** my phone.'],
              ['an effect **on**', 'Sleep has an effect **on** your mood.'],
              ['access **to**', 'Do you have access **to** the internet?']] }] }] },
      { type: 'reveal', title: 'Try it', intro: 'Say the preposition. Then tap.',
        items: [
          { q: 'I’m worried ___ my exam.', a: '**about**' },
          { q: 'Can I borrow some money ___ you?', a: '**from**' },
          { q: 'What is the reason ___ the change?', a: '**for**' }] },

      { type: 'tabs', anchor: 'xl-tips', kicker: 'Step 3 · Extra tips', title: 'Small words, big differences', intro: 'These are easy to mix up. Tap a tab.',
        items: [
          { label: 'at or to?', icon: 'target', lead: '**at** = towards a target, often in anger. **to** = so that someone can receive it.', blocks: [
            { type: 'table', head: ['at', 'to'], rows: [
              ['She **shouted at** me. (angry)', 'She **shouted to** me. (so I could hear)'],
              ['He **threw** a stone **at** the window.', 'He **threw** the ball **to** his son.'],
              ['**look / laugh / smile at** someone', '**talk / explain sth to** someone']] }] },
          { label: 'Feelings', icon: 'speak', lead: 'Adjectives of feeling have their own prepositions.', blocks: [
            { type: 'cards', cols: 2, items: [
              { icon: 'star', t: 'excited / worried **about**', d: 'I’m **excited about** the trip.' },
              { icon: 'warn', t: 'angry **with** sb', d: 'Mum was **angry with** me.' },
              { icon: 'eye', t: 'surprised **by / at**', d: 'We were **surprised by** the news.' },
              { icon: 'people', t: 'kind **to** sb', d: 'She is always **kind to** animals.' }] }] },
          { label: 'in or on?', icon: 'map', lead: 'Places, transport and media.', blocks: [
            { type: 'table', head: ['in', 'on'], rows: [
              ['**in** the car, **in** a taxi', '**on** the bus, the train, a plane'],
              ['**in** the room, **in** the garden', '**on** the floor, the wall'],
              ['**in** Sydney, **in** Australia', '**on** George Street'],
              ['**in** the newspaper, **in** a book', '**on** the internet, TV, my phone']] },
            { type: 'note', tone: 'tip', title: 'arrive in or arrive at?', text: '**arrive in** + a city or country (*arrive in Sydney*). **arrive at** + other places (*at the airport*). Never ~~arrive to~~.' }] },
          { label: 'Phrases', icon: 'list', lead: 'Prepositions of more than one word. Useful in Writing Task 2.', blocks: [
            { type: 'cards', cols: 2, items: [
              { icon: 'book', t: '**according to**', d: '*According to* the news, it will rain.' },
              { icon: 'book', t: '**based on**', d: 'The film is *based on* a true story.' },
              { icon: 'book', t: '**along with**', d: 'I bought bread, *along with* some milk.' },
              { icon: 'book', t: '**on behalf of**', d: 'I’m writing *on behalf of* my class.' },
              { icon: 'clock', t: '**at the end of**', d: '*at the end of* the year (= the last part)' },
              { icon: 'clock', t: '**in the end**', d: '*In the end*, we stayed home. (= finally)' }] }] }] },

      { type: 'examples', anchor: 'xl-none', kicker: 'Step 4 · Watch out', title: 'Verbs with no preposition', intro: 'A very common mistake: adding a preposition to these verbs. Think, then tap.', hide: true, qLabel: 'Wrong', aLabel: 'Right',
        items: [
          { q: 'We discussed ~~about~~ the plan.', a: 'We **discussed** the plan.', why: 'But the noun has one: *a discussion **about***.' },
          { q: 'She married ~~with~~ a doctor.', a: 'She **married** a doctor.', why: 'Or: *She **is married to** a doctor.*' },
          { q: 'Please contact ~~with~~ us.', a: 'Please **contact** us.', why: 'Or: *get in contact **with** us*.' },
          { q: 'Could you explain ~~about~~ the rule?', a: 'Could you **explain** the rule?', why: '*explain* + the thing, with no preposition.' },
          { q: 'Could you explain ~~me~~ the rule?', a: 'Could you **explain** the rule **to me**?', why: 'To add the person, use **to**: *explain something **to** someone*.' }] },
      { type: 'table', title: 'Verb or noun?', intro: 'The verb has no preposition, but the noun has one.',
        head: ['Verb: no preposition', 'Noun: with a preposition'],
        rows: [
          ['Sugar **affects** your teeth.', 'Sugar has an **effect on** your teeth.'],
          ['We **discussed** the trip.', 'We had a **discussion about** the trip.'],
          ['Please **answer** the question.', 'I need an **answer to** the question.'],
          ['Students can **access** the library.', 'Students have **access to** the library.']] },
      { type: 'folds', title: 'More verbs with no preposition', items: [
          { title: 'Open the list', icon: 'list', blocks: [{ type: 'chips', groups: [{ items: ['discuss', 'explain', 'affect', 'marry', 'contact', 'attend', 'reach', 'enter', 'join', 'call', 'need', 'describe', 'mention', 'answer', 'emphasise'] }] }] }] },

      { type: 'scale', anchor: 'xl-time', kicker: 'Step 5 · Time', title: 'in, on or at?', intro: 'From big to small: **in** (long periods) → **on** (days) → **at** (exact points).',
        items: [
          { v: 'in', p: 100, words: ['in August', 'in 2001', 'in summer', 'in the morning', 'in the 1990s'], note: 'months, years, seasons, parts of the day' },
          { v: 'on', p: 60, words: ['on Monday', 'on 14 March', 'on my birthday', 'on Friday night'], note: 'days and dates' },
          { v: 'at', p: 25, words: ['at 7 o’clock', 'at night', 'at lunchtime', 'at Christmas'], note: 'clock times and fixed words' }] },

      { type: 'exercises', anchor: 'xl-more', kicker: 'Step 6 · Practise', title: 'Use the tips', intro: 'New sentences, using Steps 2 to 5.',
        items: [
          { id: 'ieb2w7d2-e4', title: 'Preposition or no preposition?', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d2-e4-q1', from: 1, instruction: 'Choose the correct sentence.',
              items: [
                { q: 'Which is correct?', options: ['We discussed about the problem.', 'We discussed the problem.'], answer: 'B', why: '*discuss* has no preposition. The noun does: *a discussion about*.' },
                { q: 'Which is correct?', options: ['Pollution affects on our health.', 'Pollution has an effect on our health.'], answer: 'B', why: '*affect* (verb) + no preposition; *an effect on* (noun).' },
                { q: 'Which is correct?', options: ['She married with an engineer.', 'She married an engineer.'], answer: 'B', why: '*marry sb*, or *be married to sb*.' },
                { q: 'Which is correct?', options: ['We arrived to Melbourne at 9 pm.', 'We arrived in Melbourne at 9 pm.'], answer: 'B', why: '*arrive in* + a city or a country.' },
                { q: 'Which is correct?', options: ['Could you explain about this rule?', 'Could you explain this rule?'], answer: 'B', why: '*explain* takes no preposition: *explain this rule* (or *explain it **to** me*).' },
                { q: 'Which is correct?', options: ['I read about it on the internet.', 'I read about it in the internet.'], answer: 'A', why: '*on* the internet, TV, the radio, my phone.' },
                { q: 'Which is correct?', options: ['He threw the keys at me so I could open the door.', 'He threw the keys to me so I could open the door.'], answer: 'B', why: '*throw to* = so that someone can catch it.' },
                { q: 'Which is correct?', options: ['I am looking forward to meet you.', 'I am looking forward to meeting you.'], answer: 'B', why: '*to* is a preposition here, so it takes *-ing*.' }] }] },
          { id: 'ieb2w7d2-e5', title: 'Time: in, on or at?', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d2-e5-q1', from: 1, layout: 'sentences', instruction: 'Write **in**, **on** or **at**.', max: 1,
              text: 'The course starts [[on]] Monday.\nMy class finishes [[at]] 8.30.\nI was born [[in]] 2001.\nThe shops are busy [[at]] Christmas.\nWe usually go to the beach [[in]] summer.\nI never drink coffee [[at]] night.\nMy sister’s wedding is [[on]] 14 March.\nCars changed a lot [[in]] the twentieth century.' }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*I am interested in learn Japanese* is correct.', answer: false, why: 'After a preposition, use *-ing*: *interested in **learning***.' },
          { s: 'We say *a solution **to** a problem*.', answer: true, why: 'Also *an answer to*, *a key to*.' },
          { s: '*The new law will affect on everyone* is correct.', answer: false, why: '*affect* takes no preposition: *will **affect** everyone*.' },
          { s: 'We say *on the bus* but *in the car*.', answer: true, why: '*in* a car or a taxi; *on* a bus, a train, a plane.' }] },
      { type: 'recap', title: 'Remember',
        items: ['Learn the word **and** its preposition together: *depend **on***, *responsible **for***.', 'After a preposition: a **noun** or **-ing**.', 'Some verbs take **no preposition**: *discuss, explain, affect, marry, contact, attend, reach*.', '*shout / throw **at*** (a target) and *shout / throw **to*** (to receive it).', 'Time: **in** August, **on** Monday, **at** 7 o’clock.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '02', minutes: 60, tone: 'amber', art: 'critical',
    title: 'Prepositions', subtitle: 'The small words that go with adjectives, verbs and nouns',
    outcome: 'Use the right preposition after common adjectives, verbs and nouns, and with times and places.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 60, grouping: 'Alone', title: 'Prepositions', goal: 'Fill in the gaps, read the tips, then practise.', blocks: [{ type: 'text', title: 'Lesson', text: 'Prepositions.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
