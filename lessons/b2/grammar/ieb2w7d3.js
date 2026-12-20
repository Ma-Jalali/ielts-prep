/* IELTS · Grammar · Learn · Lesson 3 — Nouns: countable and uncountable.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("Nouns", the quantifier
   tables, containers, means / series / species). Order: singular countable nouns need a determiner → plurals for
   general meaning → irregular plurals → uncountable nouns → nouns with two meanings → quantifiers, with a short
   exercise after each step. The three quantifier tables in the notes are joined into one. Persian notes left out.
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
          { icon: 'warn', t: 'It needs a word in front', d: '*a / an*, *the*, *this / that*, *my / his / her …*: ~~I have car.~~ → *I have **a** car.* / *I sold **my** car.*' },
          { icon: 'star', t: 'Even with adjectives', d: '*It was **a** really beautiful sunny day.* The *a* stays in front of the adjectives.' },
          { icon: 'map', t: 'Exceptions: transport', d: 'by + transport, no *a*: *by car, by bus, by train, by plane, by ferry*.' },
          { icon: 'book', t: 'Exceptions: places', d: '*at home, at school, at university*; *go to school / university / work*; *go **home*** (no *to*); *go to hospital* (as a patient).' }] },

      { type: 'table', anchor: 'xl-plural', kicker: 'Step 2 · Plural nouns', title: 'Use the plural to talk about things in general', wide: true,
        head: ['Example', 'Why'],
        rows: [
          ['I like ==apples==. / I enjoy watching ==films==.', 'things in general: no *the*'],
          ['==Computers== play an important role in our lives.', 'computers in general'],
          ['We need more ==trees== and ==parks== in our city.', 'after *more*, *enough*, *any*, *no*'],
          ['==Most doctors== agree. / ==Most of the doctors== in this hospital agree.', '*most* + noun (in general) / *most of the* + noun (a group we know)'],
          ['When I watch ==movies== … / When I watch ==the movies== you gave me …', 'in general / particular movies']],
        foot: 'In IELTS essays, general ideas use plural nouns with no *the*: *~~The children~~ **Children** need time to play.*' },
      { type: 'table', title: 'Irregular plurals to learn',
        head: ['Singular', 'Plural'],
        rows: [
          ['a child · a person', '==children== · ==people== (*persons* only in law and on signs)'],
          ['a foot · a tooth · a mouse (animal)', '==feet== · ==teeth== · ==mice=='],
          ['a criterion · a phenomenon', '==criteria== · ==phenomena=='],
          ['a medium · a fungus', '==media== · ==fungi=='],
          ['a fish · a sheep · a deer', '==fish== · ==sheep== · ==deer== (no change)'],
          ['a means · a series · a species', '==means== · ==series== · ==species== (no change: *two species of bird*)']] },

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
      { type: 'table', title: 'How to count them',
        head: ['Uncountable', 'Countable'],
        rows: [
          ['~~an information~~, ~~advices~~', '==a piece of== information, ==two pieces of== advice'],
          ['~~a furniture~~, ~~equipments~~', '==a piece of== furniture, ==an item of== equipment'],
          ['~~a transportation~~', '==a means / form / mode of== transport'],
          ['~~an entertainment~~', '==a form of== entertainment'],
          ['~~a news~~', '==a piece of== news'],
          ['~~two breads~~', '==a loaf of== bread, ==a slice of== pizza, ==a bottle / carton of== milk, ==a jar of== jam, ==a bar of== chocolate, ==a can of== tuna']] },
      { type: 'tabs', anchor: 'xl-both', kicker: 'Step 4 · Two meanings', title: 'Nouns that can be both', intro: 'Some nouns are uncountable with one meaning and countable with another.',
        items: [
          { label: 'time', icon: 'clock', blocks: [{ type: 'table', head: ['Uncountable', 'Countable'], rows: [['I need some ==time== to finish this.', 'I have been to Perth three ==times==.']] }] },
          { label: 'paper', icon: 'book', blocks: [{ type: 'table', head: ['Uncountable', 'Countable'], rows: [['I need ==a sheet of paper==.', 'I bought ==a paper== (a newspaper). / She has written two ==papers== (research articles).']] }] },
          { label: 'work', icon: 'pen', blocks: [{ type: 'table', head: ['Uncountable', 'Countable'], rows: [['I have a lot of ==work== today.', 'Shakespeare’s ==works== (pieces of art or writing).']] }] },
          { label: 'exercise', icon: 'repeat', blocks: [{ type: 'table', head: ['Uncountable', 'Countable'], rows: [['He doesn’t do much ==exercise== (sport).', 'There are many ==exercises== in this book.']] }] },
          { label: 'hair', icon: 'eye', blocks: [{ type: 'table', head: ['Uncountable', 'Countable'], rows: [['My ==hair== is black.', 'There are two ==hairs== in my soup! (single strands)']] }] },
          { label: 'food', icon: 'star', blocks: [{ type: 'table', head: ['Uncountable', 'Countable'], rows: [['There is a lot of ==food== on the table.', 'Thai and Korean ==foods== (kinds of food). Also *fruit / fruits*.']] }] }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Exercise 2', title: 'Uncountable nouns', intro: 'Steps 3 and 4.',
        items: [
          { id: 'ieb2w7d3-e2', title: 'Correct the noun', kind: 'Gap fill', tip: 'Each sentence has one wrong noun. Write the **correct form** of the word in brackets (sometimes it does not change).',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d3-e2-q1', from: 1, layout: 'sentences', instruction: 'Write the correct form of the noun in brackets.', max: 1,
              text: 'My teacher gave me some useful [[advice]] (advices).\nWe need more [[information]] (informations) before we decide.\nThe gym has a lot of new [[equipment]] (equipments).\nThere is too much [[traffic]] (traffics) on Parramatta Road.\nHave you finished your [[homework]] (homeworks)?\nRecent [[research]] (researches) shows that sleep helps memory.\nI have visited Brisbane four [[times]] (time).\nThere are thirty [[exercises]] (exercise) at the end of the book.' }] }] },

      { type: 'table', anchor: 'xl-quant', kicker: 'Step 5 · How much, how many', title: 'Quantifiers', wide: true,
        head: ['Countable (books, people)', 'Uncountable (money, time)', 'Both'],
        rows: [
          ['==many==, ==a large number of==, ==numerous== (formal)', '==much==, ==a large amount of==, ==a great deal of==', '==a lot of==, ==lots of== (informal), ==plenty of=='],
          ['==a few== (some) / ==few== (almost none)', '==a little== (some) / ==little== (almost none)', '==some=='],
          ['==fewer==, ==the fewest==', '==less==, ==the least==', '==more==, ==most=='],
          ['==several==, ==a couple of==, ==a variety of==', '—', '==enough==, ==any==, ==no==']],
        foot: '*Too many* / *so many* + plural noun; *too much* / *so much* + uncountable noun: *There **are** too **many cars**.* / *There **is** too **much traffic**.*' },
      { type: 'table', title: 'a few or few? a little or little?',
        head: ['Example', 'Meaning'],
        rows: [
          ['I have ==a few== friends in Sydney.', 'some: positive'],
          ['I have ==few== friends in Sydney.', 'almost none: negative'],
          ['There is ==a little== milk left.', 'some: positive'],
          ['There is ==little== evidence for this.', 'almost none: negative (common in essays)']] },
      { type: 'note', tone: 'tip', title: 'enough: before a noun, after an adjective', text: '*enough money*, *enough books* (enough + noun). *old enough*, *well enough* (adjective / adverb + enough): *He is old **enough** to vote.*' },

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
