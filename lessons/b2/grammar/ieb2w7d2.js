/* IELTS · Grammar · Learn · Lesson 2 — Prepositions.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("Prepositions").
   Test–teach–test, as the teacher teaches it: students fill in the prepositions FIRST (adjective, verb and noun +
   preposition), then the extra tips (at / to, in / on, verbs with no preposition, multi-word prepositions, time),
   then new sentences. Persian notes left out; a few sentences rewritten for Sydney students.
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d2', week: 7, day: 2, sheet: true, illus: 'books',
  title: 'Prepositions',
  duration: 'About 60 minutes',
  journey: 'The prepositions that go with adjectives, verbs and nouns, and the ones students most often get wrong. Fill in the gaps first, then read the tips.',
  finish: { title: 'Next', text: 'Nouns: countable and uncountable' },
  learn: {
    tags: ['Grammar', 'Test first'],
    jump: [['xl-try', 'Try first', 'pen'], ['xl-tips', 'Extra tips', 'tip'], ['xl-none', 'No preposition', 'warn'], ['xl-time', 'Time', 'clock'], ['xl-more', 'Practise', 'target'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'Many adjectives, verbs and nouns **always take the same preposition**: *interested **in***, *depend **on***, *a solution **to***. Learn them together, as one unit.', sub: 'After a preposition, use a **noun** or an **-ing** verb: *interested in **learning***, not ~~interested in learn~~.' },

      { type: 'exercises', anchor: 'xl-try', kicker: 'Step 1 · Try first', title: 'Which preposition?', intro: 'Write one preposition in each gap, then check. Learn the ones you got wrong.',
        items: [
          { id: 'ieb2w7d2-e1', title: 'Adjective + preposition', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d2-e1-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE** preposition in each gap.', max: 1,
              text: 'We weren’t aware [[of]] the problem with our tickets until we got to the airport.\nThe film is based [[on]] a best-selling novel.\nAre you familiar [[with]] the software we use?\nAs the marketing manager, I am responsible [[for]] all our advertising.\nShe is very good [[at]] running and swimming.\nMy grandmother is interested [[in]] gardening.\nMy wife is not very keen [[on]] me buying a sports car.\nMy cousin is fluent [[in]] four languages.\nWe are very satisfied [[with]] the result.\nI am very excited [[about]] my trip to the Blue Mountains.' }] },
          { id: 'ieb2w7d2-e2', title: 'Verb + preposition', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d2-e2-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE** preposition in each gap.', max: 1,
              text: 'The government has succeeded [[in]] reducing unemployment.\nI know I can rely [[on]] you to keep a secret.\nPlease divide the cake [[into]] four equal parts.\nI can’t concentrate [[on]] my work with all that noise outside.\nI’m going to complain to the manager [[about]] this.\nSimon insisted [[on]] paying for everyone.\nCan you translate this letter [[into]] English for me?\nI may have to borrow some money [[from]] my sister.\nIt’s not always a good idea to lend money [[to]] a friend.\nWe’re not sure about the picnic. It depends [[on]] the weather.\nMy brother sometimes helps me [[with]] the housework.\nI usually play games [[on]] my phone.' }] },
          { id: 'ieb2w7d2-e3', title: 'Noun + preposition', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d2-e3-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE** preposition in each gap.', max: 1,
              text: 'There doesn’t seem to be an easy solution [[to|for]] the problem.\nThe reason [[for]] the delay was bad weather.\nThere is an urgent need [[for]] more nurses in rural areas.\nThe government’s attitude [[to|towards|toward]] working parents is changing.\nI am having some problems [[with]] my new laptop.\nSocial media has a big effect [[on]] teenagers.' }] }] },

      { type: 'table', kicker: 'Step 2 · Learn', title: 'The answers as a list to learn', wide: true,
        head: ['Adjective +', 'Verb +', 'Noun +'],
        rows: [
          ['aware ==of==, familiar ==with==, satisfied ==with==', 'succeed ==in==, insist ==on==, depend / rely ==on==', 'a solution ==to==, an answer ==to==, a key ==to=='],
          ['good / bad ==at==, responsible ==for==', 'concentrate ==on==, focus ==on==', 'a reason ==for==, a need ==for==, a demand ==for=='],
          ['interested ==in==, fluent ==in==', 'complain ==about==, worry ==about==', 'an effect / influence / impact ==on=='],
          ['keen ==on==, based ==on==', 'borrow ==from==, lend ==to==, translate ==into==', 'an attitude ==to / towards=='],
          ['excited / passionate ==about==', 'help sb ==with==, divide ==into==', 'a problem ==with==, access ==to==']] },

      { type: 'tabs', anchor: 'xl-tips', kicker: 'Step 2 · Extra tips', title: 'Small words, big differences', intro: 'These pairs are easy to mix up. Tap a tab.',
        items: [
          { label: 'at or to?', icon: 'target', lead: '**at** = towards someone, often in anger or as a target. **to** = so that someone can receive it.', blocks: [
            { type: 'table', head: ['at', 'to'], rows: [
              ['She **shouted at** me. (she was angry)', 'She **shouted to** me across the street. (so I could hear)'],
              ['He **threw** a stone **at** the dog. (to hit it)', 'He **threw** the ball **to** his son. (to catch it)'],
              ['**smile / laugh / stare / look at** someone', '**talk / speak / explain sth to** someone']] }] },
          { label: 'Feelings', icon: 'speak', lead: 'Adjectives of feeling have their own prepositions.', blocks: [
            { type: 'table', head: ['Example', 'Pattern'], rows: [
              ['I’m **excited about** the trip.', 'excited / passionate / enthusiastic / worried ==about== sth'],
              ['She was **angry with** me **about** the noise.', 'angry ==with== sb ==about / at== sth'],
              ['We were **surprised by** the result.', 'surprised / shocked ==by / at== sth'],
              ['This idea is **attractive to** young people.', 'attractive / important / kind ==to== sb']] }] },
          { label: 'in or on?', icon: 'map', lead: 'Places and transport.', blocks: [
            { type: 'table', head: ['in', 'on'], rows: [
              ['**in** the car, **in** a taxi', '**on** the bus, **on** the train, **on** a plane, **on** a bike'],
              ['**in** the room, **in** the garden', '**on** the floor, the wall, the roof, the balcony'],
              ['**in** Sydney, **in** Australia', '**on** George Street, **on** the highway'],
              ['**in** the newspaper, **in** a book', '**on** the internet, TV, the radio, my phone, this website']] },
            { type: 'note', tone: 'tip', title: 'arrive in or arrive at?', text: '**arrive in** + a city or a country (*arrive in Sydney*). **arrive at** + other places (*arrive at the airport*, *at work*). Never ~~arrive to~~.' }] },
          { label: 'Phrases', icon: 'list', lead: 'Prepositions of more than one word. Very useful in Writing Task 2.', blocks: [
            { type: 'table', head: ['Phrase', 'Same meaning'], rows: [
              ['==according to== the report', '==in accordance with== (formal)'],
              ['==based on== this research', '==on the basis of=='],
              ['==along with== other changes', '==in conjunction with== (formal)'],
              ['==in line with== the rules', '==in parallel with=='],
              ['==on behalf of== the company', 'for, representing'],
              ['==at the beginning of==, ==in the middle of==, ==at the end of== the year', '*In the end* = finally, after a long time']] },
            { type: 'note', tone: 'tip', title: 'Verb + someone + preposition + something', text: '*accuse sb **of** sth*, *remind sb **of** sth*, *impose sth **on** sb*: *The government **imposed** a new tax **on** sugary drinks.*' }] }] },

      { type: 'table', anchor: 'xl-none', kicker: 'Step 2 · Watch out', title: 'The verb has no preposition, but the noun has one', wide: true,
        intro: 'A very common mistake: adding a preposition to these verbs.',
        head: ['Verb: no preposition', 'Noun: with a preposition'],
        rows: [
          ['We **discussed** ~~about~~ the plan.', 'We had a **discussion about** the plan.'],
          ['Smoking **affects** your health.', 'Smoking has an **effect on** your health.'],
          ['The report **emphasises** safety.', 'The report places an **emphasis on** safety.'],
          ['Students need to **access** the library.', 'Students need **access to** the library.'],
          ['She **married** ~~with~~ a doctor.', 'She **is married to** a doctor.'],
          ['Please **contact** ~~with~~ us.', 'Please **get in contact with** us.'],
          ['Many students **attend** ~~in~~ this class.', '**Attendance at** this class is high.'],
          ['We need to **answer** ~~to~~ this question.', 'We need an **answer to** this question.'],
          ['Cities must **face** this problem.', '**In the face of** this problem, …'],
          ['The two sides **reached** ~~to~~ an agreement.', 'The two sides **came to** an agreement.']],
        foot: 'More verbs with no preposition: *enter*, *join*, *respect*, *call*, *need*, *teach*, *achieve*, *describe*, *mention*, *explain sth **to** sb* (never ~~explain me~~).' },

      { type: 'tabs', anchor: 'xl-time', kicker: 'Step 2 · Time', title: 'in, on or at?', intro: 'From long periods to exact times: **in** (big) → **on** (a day) → **at** (a point).',
        items: [
          { label: 'in', icon: 'clock', lead: 'Long periods.', blocks: [
            { type: 'table', head: ['Example', 'Use'], rows: [
              ['**in** the morning / afternoon / evening', 'parts of the day'],
              ['**in** August, **in** 1989', 'months and years (no *the*)'],
              ['**in** (the) summer', 'seasons'],
              ['**in** the 1980s, **in** the 21st century', 'decades and centuries']] }] },
          { label: 'on', icon: 'clock', lead: 'Days and dates.', blocks: [
            { type: 'table', head: ['Example', 'Use'], rows: [
              ['**on** Tuesday, **on** Tuesday morning', 'days of the week'],
              ['**on** 27 July', 'dates'],
              ['**on** my birthday, **on** Christmas Day', 'special days'],
              ['**on** holiday, **on** the weekend (US / Australia)', 'some fixed phrases']] }] },
          { label: 'at', icon: 'clock', lead: 'Exact times and some fixed words.', blocks: [
            { type: 'table', head: ['Example', 'Use'], rows: [
              ['**at** 7 o’clock, **at** 6.30', 'clock times'],
              ['**at** night, **at** midnight, **at** noon', 'fixed words'],
              ['**at** lunchtime, **at** dinner', 'meals'],
              ['**at** the weekend (UK), **at** Christmas, **at** Easter', 'holiday periods']] }] }] },

      { type: 'exercises', anchor: 'xl-more', kicker: 'Step 3 · Practise', title: 'Use the tips', intro: 'New sentences, using the tips from Step 2.',
        items: [
          { id: 'ieb2w7d2-e4', title: 'Preposition or no preposition?', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d2-e4-q1', from: 1, instruction: 'Choose the correct sentence.',
              items: [
                { q: 'Which is correct?', options: ['We discussed about the problem.', 'We discussed the problem.'], answer: 'B', why: '*discuss* has no preposition. The noun does: *a discussion about*.' },
                { q: 'Which is correct?', options: ['Pollution affects on our health.', 'Pollution has an effect on our health.'], answer: 'B', why: '*affect* (verb) + no preposition; *an effect on* (noun).' },
                { q: 'Which is correct?', options: ['She married with an engineer.', 'She married an engineer.'], answer: 'B', why: '*marry sb*, or *be married to sb*.' },
                { q: 'Which is correct?', options: ['We arrived to Melbourne at 9 pm.', 'We arrived in Melbourne at 9 pm.'], answer: 'B', why: '*arrive in* + a city or a country.' },
                { q: 'Which is correct?', options: ['Can you explain me this rule?', 'Can you explain this rule to me?'], answer: 'B', why: '*explain sth to sb*.' },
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
        items: ['Learn the word **and** its preposition together: *depend **on***, *responsible **for***.', 'After a preposition: a **noun** or **-ing**.', 'Some verbs take **no preposition**: *discuss, affect, marry, contact, attend, reach*.', '*shout / throw **at*** (a target) and *shout / throw **to*** (to receive it).', 'Time: **in** August, **on** Monday, **at** 7 o’clock.'] }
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
