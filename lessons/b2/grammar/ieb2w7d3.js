/* IELTS · Grammar · Learn · Lesson 3 — Nouns: countable and uncountable.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("Nouns", the quantifier
   tables, containers, means / series / species). Order: singular countable nouns need a determiner → plurals for
   general meaning → irregular plurals → uncountable nouns → nouns with two meanings → quantifiers, with a short
   exercise after each step. The three quantifier tables in the notes are joined into one, with a scale for
   a few / few. Tools: cards, tables, folds of word chips, tabs of two-column cards, a scale, fix-the-mistake cards.
   Persian notes left out.
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d3', week: 7, day: 3, sheet: true, illus: 'food',
  title: 'Nouns: countable and uncountable',
  duration: 'About 60 minutes',
  journey: 'When a noun needs a, the or -s, which nouns are uncountable, and the right word for “how much” or “how many”.',
  finish: { title: 'Next', text: 'Connectors' },
  learn: {
    tags: ['Grammar', 'Nouns'],
    jump: [['xl-sing', 'Singular', 'hash'], ['xl-plural', 'Plural', 'list'], ['xl-ex1', 'Exercise 1', 'pen'], ['xl-unc', 'Uncountable', 'abc'], ['xl-both', 'Two meanings', 'repeat'], ['xl-ex2', 'Exercise 2', 'pen'], ['xl-quant', 'How much, how many', 'target'], ['xl-ex3', 'Exercise 3', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'A **countable** noun can be one or more (*a book, two books*). An **uncountable** noun has no plural and no *a / an* (*information*, *advice*, *traffic*).', sub: 'This decides everything else: *a* or not, *-s* or not, *many* or *much*, *is* or *are*.' },

      { type: 'cards', anchor: 'xl-sing', kicker: 'Step 1 · Singular nouns', title: 'A singular countable noun never stands alone', cols: 2,
        items: [
          { icon: 'warn', t: 'It needs a word in front', d: 'Use *a, the, this, my …*: ~~I have car.~~ → *I have **a** car.*' },
          { icon: 'star', t: 'Even with adjectives', d: '*It was **a** beautiful sunny day.* (Put **a** before the adjectives.)' },
          { icon: 'map', t: 'Exceptions: transport', d: 'by + transport, no *a*: *by car, by bus, by train, by plane, by ferry*.' },
          { icon: 'book', t: 'Exceptions: places', d: '*at home, at school, at work*; *go to school*; *go **home*** (no *to*).' }] },

      { type: 'table', anchor: 'xl-plural', kicker: 'Step 2 · Plural nouns', title: 'Use the plural for things in general',
        head: ['In general (no the)', 'Particular things (the)'],
        rows: [
          ['I like **apples**.', 'I ate **the apples** you bought.'],
          ['**Dogs** are friendly.', '**The dogs** next door are noisy.'],
          ['I enjoy watching **films**.', 'I enjoyed **the films** at the festival.'],
          ['**Most people** like music.', '**Most of the people** at work like music.']],
        foot: 'In IELTS essays, general ideas use plural nouns with no *the*: ~~The children~~ ***Children** need time to play.*' },
      { type: 'folds', title: 'Irregular plurals to learn', intro: 'Open each list.',
        items: [
          { title: 'Everyday', icon: 'people', sub: 'child → children', blocks: [{ type: 'chips', groups: [{ items: ['child → children', 'person → people', 'man → men', 'woman → women', 'foot → feet', 'tooth → teeth', 'mouse → mice'] }] }] },
          { title: 'No change', icon: 'repeat', sub: 'one sheep, two sheep', blocks: [{ type: 'chips', groups: [{ items: ['fish', 'sheep', 'deer', 'means', 'series', 'species'] }] }] },
          { title: 'Academic words', icon: 'book', sub: 'useful in essays', blocks: [{ type: 'chips', groups: [{ items: ['criterion → criteria', 'phenomenon → phenomena', 'medium → media', 'fungus → fungi'] }] }] }] },
      { type: 'reveal', title: 'Try it', intro: 'Is the sentence right or wrong? Tap.',
        items: [
          { q: 'My brother is doctor.', a: 'Wrong: *My brother is **a** doctor.*' },
          { q: 'I go to school by bus.', a: 'Right: *by* + transport, no *a*.' },
          { q: 'The cats are clean animals.', a: 'Wrong: cats in general → ***Cats** are clean animals.*' }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Exercise 1', title: 'Singular and plural', intro: 'Steps 1 and 2.',
        items: [
          { id: 'ieb2w7d3-e1', title: 'Find the right sentence', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d3-e1-q1', from: 1, instruction: 'Choose the correct sentence.',
              items: [
                { q: 'Which is correct?', options: ['I bought new laptop yesterday.', 'I bought a new laptop yesterday.'], answer: 'B', why: 'A singular countable noun needs *a / the / my …*' },
                { q: 'Which is correct?', options: ['I go to work by the train.', 'I go to work by train.'], answer: 'B', why: '*by* + transport, no article.' },
                { q: 'Which is correct?', options: ['The children need time to play outside.', 'Children need time to play outside.'], answer: 'B', why: 'Children in general: plural, no *the*.' },
                { q: 'Which is correct?', options: ['I went to home early.', 'I went home early.'], answer: 'B', why: '*go home* has no *to*.' },
                { q: 'Which is correct?', options: ['There are many criterias for this job.', 'There are many criteria for this job.'], answer: 'B', why: '*criterion* → *criteria*.' },
                { q: 'Which is correct?', options: ['Koalas are one of the best-known species in Australia.', 'Koalas are one of the best-known specieses in Australia.'], answer: 'A', why: '*species* does not change in the plural.' }] }] }] },

      { type: 'chips', anchor: 'xl-unc', kicker: 'Step 3 · Uncountable nouns', title: 'Common uncountable nouns',
        intro: 'No *a / an*, no *-s*, no *many*, no numbers. They take a **singular** verb: *The information **is** useful.*',
        groups: [
          { label: 'Very common in IELTS', items: ['information', 'advice', 'research', 'evidence', 'knowledge', 'progress', 'traffic', 'pollution', 'equipment', 'transport', 'accommodation', 'employment'] },
          { label: 'Everyday', items: ['homework', 'housework', 'weather', 'news', 'furniture', 'luggage', 'music', 'money', 'software', 'stuff', 'rubbish', 'clothing', 'behaviour', 'vocabulary', 'damage', 'harm', 'trouble', 'energy'] }] },
      { type: 'cards', title: 'How to count them', intro: 'Put a countable word in front: ~~two breads~~ → *two **loaves of** bread*.', cols: 3,
        items: [
          { icon: 'hash', t: '**a piece of**', d: 'advice, information, news, furniture' },
          { icon: 'map', t: '**a means / form of**', d: 'transport, entertainment' },
          { icon: 'star', t: '**a loaf / slice of**', d: 'bread, pizza, cake' },
          { icon: 'star', t: '**a bottle / carton of**', d: 'water, milk, juice' },
          { icon: 'star', t: '**a bar / can / jar of**', d: 'chocolate, tuna, jam' },
          { icon: 'list', t: '**an item of**', d: 'equipment, clothing' }] },
      { type: 'tabs', anchor: 'xl-both', kicker: 'Step 4 · Two meanings', title: 'Nouns that can be both', intro: 'Some nouns are uncountable with one meaning and countable with another. Tap a word.',
        items: [
          { label: 'time', icon: 'clock', blocks: [{ type: 'cards', cols: 2, items: [{ icon: 'abc', t: 'Uncountable', d: 'I need more **time**.' }, { icon: 'hash', t: 'Countable (occasions)', d: 'I’ve been to Perth three **times**.' }] }] },
          { label: 'paper', icon: 'book', blocks: [{ type: 'cards', cols: 2, items: [{ icon: 'abc', t: 'Uncountable', d: 'I need **a sheet of paper**.' }, { icon: 'hash', t: 'Countable (newspaper)', d: 'Dad buys **a paper** every day.' }] }] },
          { label: 'work', icon: 'pen', blocks: [{ type: 'cards', cols: 2, items: [{ icon: 'abc', t: 'Uncountable', d: 'I have a lot of **work** today.' }, { icon: 'hash', t: 'Countable (art, books)', d: 'the **works** of Shakespeare' }] }] },
          { label: 'exercise', icon: 'repeat', blocks: [{ type: 'cards', cols: 2, items: [{ icon: 'abc', t: 'Uncountable (sport)', d: 'He doesn’t do much **exercise**.' }, { icon: 'hash', t: 'Countable (tasks)', d: 'There are ten **exercises** in this unit.' }] }] },
          { label: 'hair', icon: 'eye', blocks: [{ type: 'cards', cols: 2, items: [{ icon: 'abc', t: 'Uncountable', d: 'My **hair** is black.' }, { icon: 'hash', t: 'Countable (one strand)', d: 'There are two **hairs** in my soup!' }] }] }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Exercise 2', title: 'Uncountable nouns', intro: 'Steps 3 and 4.',
        items: [
          { id: 'ieb2w7d3-e2', title: 'Correct the noun', kind: 'Gap fill', tip: 'Each sentence has one wrong noun. Write the **correct form** of the word in brackets (sometimes it does not change).',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d3-e2-q1', from: 1, layout: 'sentences', instruction: 'Write the correct form of the noun in brackets.', max: 1,
              text: 'My teacher gave me some useful [[advice]] (advices).\nWe need more [[information]] (informations) before we decide.\nThe gym has a lot of new [[equipment]] (equipments).\nThere is too much [[traffic]] (traffics) on Parramatta Road.\nHave you finished your [[homework]] (homeworks)?\nRecent [[research]] (researches) shows that sleep helps memory.\nI have visited Brisbane four [[times]] (time).\nThere are thirty [[exercises]] (exercise) at the end of the book.' }] }] },

      { type: 'table', anchor: 'xl-quant', kicker: 'Step 5 · How much, how many', title: 'Quantifiers', wide: true,
        head: ['Countable (books, people)', 'Uncountable (money, time)', 'Both'],
        rows: [
          ['**many**, **a large number of**', '**much**, **a great deal of**', '**a lot of**, **plenty of**'],
          ['**a few**, **few**', '**a little**, **little**', '**some**, **any**'],
          ['**fewer**, **the fewest**', '**less**, **the least**', '**more**, **most**'],
          ['**several**, **a couple of**', '—', '**enough**, **no**']] },
      { type: 'scale', title: 'From a lot to nothing', intro: '**a few** / **a little** = some (positive). **few** / **little** = almost none (negative).',
        items: [
          { v: 'a lot', p: 100, words: ['many friends', 'much money'] },
          { v: 'some', p: 60, words: ['a few friends', 'a little money'], note: 'positive: *I have **a few** friends here. Good!*' },
          { v: 'almost none', p: 20, words: ['few friends', 'little money'], note: 'negative: *I have **few** friends here. I feel lonely.*' },
          { v: 'none', p: 4, words: ['no friends', 'no money'] }] },
      { type: 'examples', title: 'Fix the mistake', intro: 'Think, then tap.', hide: true, qLabel: 'Wrong', aLabel: 'Right',
        items: [
          { q: 'Can I give you ~~an advice~~?', a: 'Can I give you **some advice** / **a piece of advice**?', why: '*advice* is uncountable.' },
          { q: 'There are ~~less~~ people here today.', a: 'There are **fewer** people here today.', why: '*people* is countable.' },
          { q: 'How ~~many~~ money do you need?', a: 'How **much** money do you need?', why: '*money* is uncountable.' },
          { q: 'There is too ~~many~~ traffic.', a: 'There is too **much** traffic.', why: '*traffic* is uncountable.' }] },
      { type: 'note', tone: 'tip', title: 'enough: before a noun, after an adjective', text: '*enough **money*** (enough + noun). *old **enough*** (adjective + enough). More in [Lesson 14](#/ieb2w7d14).' },

      { type: 'exercises', anchor: 'xl-ex3', kicker: 'Exercise 3', title: 'Quantifiers', intro: 'Step 5.',
        items: [
          { id: 'ieb2w7d3-e3', title: 'Choose the quantifier', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d3-e3-q1', from: 1, instruction: 'Choose the correct word.',
              items: [
                { q: 'How ___ money do you spend on rent?', options: ['many', 'much'], answer: 'B', why: '*money* is uncountable.' },
                { q: 'There are ___ students from Brazil in my class.', options: ['a large number of', 'a large amount of'], answer: 'A', why: '*students* is countable: *a large number of*.' },
                { q: 'People today do ___ exercise than in the past.', options: ['fewer', 'less'], answer: 'B', why: '*exercise* (sport) is uncountable: *less*.' },
                { q: 'There are ___ cars on the road at night.', options: ['fewer', 'less'], answer: 'A', why: '*cars* is countable: *fewer*.' },
                { q: 'I was hungry, so I had ___ food before class.', options: ['a little', 'a few'], answer: 'A', why: '*food* (uncountable), and the meaning is positive (some).' },
                { q: 'Unfortunately, there is ___ evidence that this works.', options: ['little', 'a little'], answer: 'A', why: 'almost none: *little*.' },
                { q: 'Governments spend a great ___ of money on health.', options: ['number', 'deal'], answer: 'B', why: '*a great deal of* + uncountable noun.' },
                { q: 'There is too ___ noise in this café.', options: ['many', 'much'], answer: 'B', why: '*noise* is uncountable: *too much*.' }] }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*I need an advice* is correct.', answer: false, why: '*advice* is uncountable: *some advice* or *a piece of advice*.' },
          { s: '*Computers play an important role in our lives* uses the plural for a general idea.', answer: true, why: 'No *the*: computers in general.' },
          { s: '*There are less people here today* is correct in formal writing.', answer: false, why: '*people* is countable: ***fewer** people*.' },
          { s: '*I have travelled there three times* uses *time* as a countable noun.', answer: true, why: '*times* = occasions.' }] },
      { type: 'recap', title: 'Remember',
        items: ['A singular countable noun needs a word in front: *a, the, my …*', 'General ideas: **plural** noun, no *the*.', 'Uncountable: no *a*, no *-s*, singular verb: *The **advice** was useful.*', 'Count them with *a piece of*, *a means of*, *a form of*.', '**many / few / fewer** + countable; **much / little / less** + uncountable.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '03', minutes: 60, tone: 'amber', art: 'critical',
    title: 'Nouns: countable and uncountable', subtitle: 'a, -s, many or much?',
    outcome: 'Use countable and uncountable nouns correctly, with the right articles and quantifiers.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 60, grouping: 'Alone', title: 'Nouns: countable and uncountable', goal: 'Read each step and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'Nouns.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
