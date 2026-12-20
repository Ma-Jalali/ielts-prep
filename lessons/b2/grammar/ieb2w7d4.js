/* IELTS · Grammar · Learn · Lesson 4 — Connectors.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes (Group 1 "Coordinating
   Conjunctions", Group 2 "Correlative Conjunctions", "Conjunctive Adverbs"). Three parts in one lesson, as the teacher
   asked, each with its exercise:
   A. and / but / or / yet with PARALLEL STRUCTURE (the teacher does not teach "nor" here), so / for between two sentences.
   B. either … or, neither … nor, both … and, not only … but also: parallel structure, and the teacher's point that the
      word after the first part decides what comes after the second (Jack has both a bicycle and … / Jack both has …).
      "Not only + sentence" only says "question form" and links to Lesson 11 (Inversion), which teaches it fully.
   C. Conjunctive adverbs and their punctuation: ONLY the two forms the teacher uses (at the start of the sentence + comma;
      in the middle of the second sentence between two commas). The semicolon form is left out on purpose.
   Tools: column cards, folds (more parallel parts; connectors by meaning), fix-the-mistake cards, two comparison
   tables, steps, tabs, a reveal. The discussion quotes (speaking) are left out. The answers to the notes' correction exercises are corrected.
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d4', week: 7, day: 4, sheet: true, illus: 'chat',
  title: 'Connectors',
  duration: 'About 75 minutes',
  journey: 'Three kinds of connector: and, but, or, yet, so, for; pairs like both … and and not only … but also; and words like however and therefore, with the right punctuation.',
  finish: { title: 'Next', text: 'Verb patterns' },
  learn: {
    tags: ['Grammar', 'Linking ideas'],
    jump: [['xl-a', 'and, but, or, yet', 'signpost'], ['xl-so', 'so and for', 'signpost'], ['xl-exa', 'Exercise A', 'pen'], ['xl-b', 'both … and', 'repeat'], ['xl-exb', 'Exercise B', 'pen'], ['xl-c', 'however, therefore', 'list'], ['xl-exc', 'Exercise C', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'cards', kicker: 'Three kinds', title: 'Three kinds of connector', cols: 3,
        items: [
          { icon: 'signpost', t: 'A · Coordinating', d: '*and, but, or, yet, so, for*: join two words, two phrases or two sentences.' },
          { icon: 'repeat', t: 'B · Correlative (pairs)', d: '*either … or, neither … nor, both … and, not only … but also*' },
          { icon: 'list', t: 'C · Conjunctive adverbs', d: '*however, therefore, in addition, for example …*: link two sentences.' }] },

      { type: 'key', anchor: 'xl-a', title: 'Part A · Parallel structure', text: 'With **and, but, or, yet**, the two parts must be the **same kind**: noun + noun, adjective + adjective, *-ing* + *-ing* …', sub: 'If the words before them are the same, do not repeat them: *Sara studies at university and ~~she~~ works in a library.*' },
      { type: 'cards', kicker: 'Part A · and, but, or, yet', title: 'The same form on both sides', cols: 3,
        items: [
          { icon: 'book', t: 'noun + noun', d: 'Jack has ==a bag== and ==an umbrella==.' },
          { icon: 'star', t: 'adjective + adjective', d: 'The flat is ==small== yet ==nice==.' },
          { icon: 'clock', t: 'adverb + adverb', d: 'He drives ==fast== but ==carefully==.' },
          { icon: 'pen', t: 'verb + verb', d: 'Sara ==studies== and ==works==.' },
          { icon: 'repeat', t: '-ing + -ing', d: 'Maria is ==watching== TV and ==eating== chips.' },
          { icon: 'signpost', t: 'to + verb, to + verb', d: 'I want ==to travel== and ==to study==.' }] },
      { type: 'folds', title: 'More kinds of parallel parts', items: [
          { title: 'Past participle + past participle', icon: 'pen', blocks: [{ type: 'text', text: 'I have ==finished== my degree and ==found== a job.' }] },
          { title: 'Phrase + phrase', icon: 'map', blocks: [{ type: 'text', text: 'This medicine is good ==for children== and ==for adults==.' }] },
          { title: 'Sentence + sentence', icon: 'list', sub: 'a comma before *but*', blocks: [{ type: 'text', text: '==The air conditioner is on==, but ==it is still hot==.' }] }] },
      { type: 'cards', anchor: 'xl-so', title: 'so and for: only between two sentences', intro: '*so* and *for* always join **two full sentences**, with a **comma** before them.', cols: 2,
        items: [
          { icon: 'signpost', t: '==so== = the result', d: 'She studied hard==, so== she passed.' },
          { icon: 'info', t: '==for== = because (formal)', d: 'I am hungry==, for== I missed breakfast.' }] },
      { type: 'examples', title: 'Fix the mistake', intro: 'Think, then tap.', hide: true, qLabel: 'Wrong', aLabel: 'Right',
        items: [
          { q: 'I like swimming and ~~to run~~.', a: 'I like swimming and **running**.', why: '*-ing* + *-ing*' },
          { q: 'I was tired ~~so.~~', a: 'I was tired**, so** I went to bed.', why: 'a full sentence on both sides of *so*' },
          { q: 'The room is clean and ~~it is~~ quiet.', a: 'The room is clean and **quiet**.', why: 'two adjectives; do not repeat *it is*' }] },

      { type: 'exercises', anchor: 'xl-exa', kicker: 'Exercise A', title: 'Make it parallel', intro: 'Part A.',
        items: [
          { id: 'ieb2w7d4-e1', title: 'Fix the second part', kind: 'Gap fill', tip: 'Each sentence had one mistake. Write the word that makes the two parts **parallel**.',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d4-e1-q1', from: 1, layout: 'sentences', instruction: 'Write the correct form of the verb in brackets.', max: 1,
              text: 'I really enjoy listening to music and [[hanging]] (hang) out with my friends.\nI have decided to take a trip to Melbourne and [[see]] (see) the city.\nYou can reach your goals by setting a clear plan and [[working]] (work) hard.\nI am thinking about changing my lifestyle and [[making]] (make) it healthier.\nMy brother likes swimming, but he doesn’t like [[running]] (run).\nShe has finished her degree and [[started]] (start) a new job.' }] },
          { id: 'ieb2w7d4-e2', title: 'Which is parallel?', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d4-e2-q1', from: 1, instruction: 'Choose the correct sentence.',
              items: [
                { q: 'Which is correct?', options: ['He is a really kind man and intelligent man.', 'He is a really kind and intelligent man.'], answer: 'B', why: 'Two adjectives (*kind* and *intelligent*) before one noun.' },
                { q: 'Which is correct?', options: ['The course is short, cheap and it is useful.', 'The course is short, cheap and useful.'], answer: 'B', why: 'Three adjectives in a list.' },
                { q: 'Which is correct?', options: ['It was raining, so we stayed at home.', 'It was raining so, we stayed at home.'], answer: 'A', why: 'The comma goes **before** *so*.' }] }] }] },

      { type: 'key', anchor: 'xl-b', title: 'Part B · Pairs', text: 'Correlative conjunctions come in **pairs**, and they need **parallel structure** too.', sub: '*either … or* · *neither … nor* · *both … and* · *not only … but also*' },
      { type: 'cards', kicker: 'Part B · Pairs', title: 'The same form after each part', cols: 2,
        items: [
          { icon: 'book', t: 'two nouns', d: 'Jack has ==both== a bike ==and== a car.' },
          { icon: 'star', t: 'two adjectives', d: 'The house is ==neither== big ==nor== nice.' },
          { icon: 'pen', t: 'two verbs', d: 'She ==not only== sings ==but also== dances.' },
          { icon: 'repeat', t: 'two -ing forms', d: 'Mary is ==either== studying ==or== working.' }] },
      { type: 'table', title: 'Look at the word after the first part', intro: 'The word **right after** *both / either / not only* decides what must come after *and / or / but also*.',
        head: ['Sentence', 'Why'],
        rows: [
          ['✓ Jack has **both** ==a bicycle== **and** ==a motorcycle==.', '*both* + noun → *and* + noun. The best way.'],
          ['✓ Jack **both** ==has a bicycle== **and** ==has a motorcycle==.', '*both* + verb → *and* + verb. Correct, but heavy.'],
          ['✗ Jack **both** has a bicycle **and** a motorcycle.', '*both* + verb, but *and* + noun: not parallel.']] },
      { type: 'steps', title: 'How to build a pair sentence',
        items: [
          { t: 'Find the two things you join', d: '*a bicycle* and *a motorcycle*' },
          { t: 'Put the first word just before the first thing', d: 'Jack has ==both== a bicycle …' },
          { t: 'Give the second thing the same form', d: '… ==and== a motorcycle. (noun + noun)' }] },
      { type: 'tabs', title: 'Pairs with two full sentences', intro: 'Some pairs can join two sentences. Tap a tab.',
        items: [
          { label: 'either … or', icon: 'signpost', lead: '*Either* + sentence, *or* + sentence.', blocks: [
            { type: 'cards', cols: 2, items: [
              { icon: 'signpost', t: 'Example', d: '==Either== you come with us, ==or== you stay at home.' },
              { icon: 'signpost', t: 'Example', d: '==Either== we take a taxi, ==or== we walk.' }] }] },
          { label: 'not only … but also', icon: 'star', lead: 'After *Not only* at the start, use the **question form** (with a full stop). This is called inversion: see [Lesson 11 · Inversion](#/ieb2w7d11).', blocks: [
            { type: 'table', head: ['Normal sentence', 'With Not only'], rows: [
              ['I can swim, and I can dive.', 'Not only ==can I== swim, but I can also dive.'],
              ['He studies, and he works.', 'Not only ==does he== study, but he also works.'],
              ['She is clever, and she is kind.', 'Not only ==is she== clever, but she is also kind.']] }] },
          { label: 'neither … nor', icon: 'warn', blocks: [
            { type: 'note', tone: 'warn', title: 'Not with two sentences', text: 'Use *neither … nor* with words and phrases: *She **neither** smokes **nor** drinks.* With two full sentences it sounds old-fashioned, so avoid it.' }] }] },

      { type: 'exercises', anchor: 'xl-exb', kicker: 'Exercise B', title: 'Pairs', intro: 'Part B.',
        items: [
          { id: 'ieb2w7d4-e3', title: 'Correct or not?', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d4-e3-q1', from: 1, instruction: 'Choose the correct sentence.',
              items: [
                { q: 'Which is correct?', options: ['He is either watching TV or is eating something.', 'He is either watching TV or eating something.'], answer: 'B', why: '*either* + *-ing* → *or* + *-ing*.' },
                { q: 'Which is correct?', options: ['Life is full of both happy moments and sad moments.', 'Life is both full of happy moments and sad moments.'], answer: 'A', why: 'Put *both* just before the two nouns.' },
                { q: 'Which is correct?', options: ['Listening to music not only relaxes your mind but also increases your concentration.', 'Listening to music not only relaxes your mind but also your concentration increases.'], answer: 'A', why: '*not only* + verb → *but also* + verb.' },
                { q: 'Which is correct?', options: ['He has decided both to continue his studies and planned to work.', 'He has both decided to continue his studies and planned to work.'], answer: 'B', why: 'Two past participles: *both decided … and planned …*' },
                { q: 'Which is correct?', options: ['Not only I can cook, but I can also draw.', 'Not only can I cook, but I can also draw.'], answer: 'B', why: 'After *Not only* at the start: question form (*can I*).' },
                { q: 'Which is correct?', options: ['The hotel was neither clean nor comfortable.', 'The hotel was neither clean nor it was comfortable.'], answer: 'A', why: 'two adjectives: *neither clean nor comfortable*.' }] }] }] },

      { type: 'folds', anchor: 'xl-c', kicker: 'Part C · Conjunctive adverbs', title: 'Words that link two sentences', intro: 'Grouped by meaning. Open a group.', open: 0,
        items: [
          { title: 'Adding', icon: 'list', sub: 'In addition, Moreover …', blocks: [{ type: 'chips', groups: [{ items: ['In addition,', 'Moreover,', 'Furthermore,', 'What is more,', 'Besides,', 'In fact,', 'In other words,'] }] }] },
          { title: 'Contrast', icon: 'repeat', sub: 'However, On the other hand …', blocks: [{ type: 'chips', groups: [{ items: ['However,', 'Nevertheless,', 'On the other hand,', 'In contrast,', 'On the contrary,'] }] }] },
          { title: 'Result', icon: 'signpost', sub: 'Therefore, As a result …', blocks: [{ type: 'chips', groups: [{ items: ['As a result,', 'Therefore,', 'Consequently,', 'Thus,', 'Hence,'] }] }] },
          { title: 'Order', icon: 'hash', sub: 'Firstly, Finally …', blocks: [{ type: 'chips', groups: [{ items: ['First of all,', 'Firstly,', 'Secondly,', 'Finally,', 'Last but not least,'] }] }] },
          { title: 'Example and condition', icon: 'tip', sub: 'For example, Otherwise …', blocks: [{ type: 'chips', groups: [{ items: ['For example,', 'For instance,', 'Otherwise, (= if not)'] }] }] }] },
      { type: 'cards', title: 'Two places, two ways to use commas', intro: 'A conjunctive adverb links two **separate sentences**. Put it in one of two places.', cols: 2,
        items: [
          { icon: 'signpost', t: '1 · At the start (comma after)', d: 'He studied hard. ==Therefore,== he passed.' },
          { icon: 'signpost', t: '2 · In the middle (commas on both sides)', d: 'He studied hard. He==, therefore,== passed.' }] },
      { type: 'note', tone: 'tip', title: 'so or therefore?', text: '*so* joins two sentences into one: *I was late**, so** I ran.* *Therefore* starts a new sentence: ~~I was late, therefore I ran.~~ → *I was late. **Therefore,** I ran.*' },
      { type: 'reveal', title: 'Try it', intro: 'Add the commas. Then tap.',
        items: [
          { q: 'The bus is cheap. It is however slow.', a: 'It is**, however,** slow.' },
          { q: 'It rained. As a result we stayed home.', a: '**As a result,** we stayed home.' }] },

      { type: 'exercises', anchor: 'xl-exc', kicker: 'Exercise C', title: 'Conjunctive adverbs', intro: 'Part C.',
        items: [
          { id: 'ieb2w7d4-e4', title: 'Choose the connector', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d4-e4-q1', from: 1, instruction: 'Choose the best connector.',
              items: [
                { q: 'Cars are convenient. ___, they cause a lot of pollution.', options: ['However', 'Therefore', 'For example'], answer: 'A', why: 'a contrast' },
                { q: 'The city’s population grew quickly. ___, house prices rose.', options: ['In addition', 'As a result', 'On the other hand'], answer: 'B', why: 'a result' },
                { q: 'Exercise improves your health. ___, it reduces stress.', options: ['Moreover', 'Nevertheless', 'Otherwise'], answer: 'A', why: 'adding a second point' },
                { q: 'You need to book early. ___, there may be no seats left.', options: ['Otherwise', 'Consequently', 'Indeed'], answer: 'A', why: '*Otherwise* = if you do not' },
                { q: 'Some jobs can be done from home. ___, many software engineers work online.', options: ['In contrast', 'For instance', 'Hence'], answer: 'B', why: 'an example' }] }] },
          { id: 'ieb2w7d4-e5', title: 'Punctuation', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d4-e5-q1', from: 1, instruction: 'Choose the correctly punctuated sentence.',
              items: [
                { q: 'Which is correct?', options: ['It was late, however we kept working.', 'It was late. However, we kept working.'], answer: 'B', why: '*However* starts a new sentence, with a comma after it.' },
                { q: 'Which is correct?', options: ['Rent is high. Many students, therefore, share a flat.', 'Rent is high. Many students therefore, share a flat.'], answer: 'A', why: 'In the middle: a comma on **both** sides.' },
                { q: 'Which is correct?', options: ['Online classes are flexible. In addition, they are cheaper.', 'Online classes are flexible, in addition they are cheaper.'], answer: 'A', why: 'Two sentences; comma after the connector.' },
                { q: 'Which is correct?', options: ['I missed the bus, so I was late.', 'I missed the bus, therefore I was late.'], answer: 'A', why: '*so* can join two sentences with a comma; *therefore* cannot.' }] }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*She likes cooking and to paint* is parallel.', answer: false, why: '*She likes cooking and painting* (or *to cook and to paint*).' },
          { s: '*so* and *for* join two full sentences.', answer: true, why: '*It was cold, **so** I took a jacket.*' },
          { s: '*Not only she is clever, but she is also kind* is correct.', answer: false, why: 'Question form after *Not only*: *Not only **is she** clever, …*' },
          { s: '*Prices rose. However, sales did not fall.* is punctuated correctly.', answer: true, why: 'New sentence, comma after *However*.' }] },
      { type: 'recap', title: 'Remember',
        items: ['**and, but, or, yet**: the same form on both sides (parallel structure).', '**so, for**: two full sentences, with a comma before.', '**Pairs**: the word after *both / either / not only* decides what follows *and / or / but also*.', '*Not only* + sentence at the start: **question form**.', '**however, therefore …**: at the start of a new sentence (comma after) or in the middle (commas on both sides).'] }
    ]
  },
  sections: [{
    id: 'learn', number: '04', minutes: 75, tone: 'amber', art: 'critical',
    title: 'Connectors', subtitle: 'Coordinating conjunctions, pairs and conjunctive adverbs',
    outcome: 'Join words and sentences with the right connector, in parallel structure and with the right punctuation.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 75, grouping: 'Alone', title: 'Connectors', goal: 'Read each part and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'Connectors.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
