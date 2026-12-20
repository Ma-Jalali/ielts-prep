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
   The discussion quotes (speaking) are left out. The answers to the notes' correction exercises are corrected.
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
      { type: 'table', kicker: 'Part A · and, but, or, yet', title: 'The same form on both sides', wide: true,
        head: ['Example', 'Both parts are …'],
        rows: [
          ['Jack has ==a bag== and ==an umbrella==.', 'two nouns'],
          ['This flat is ==small== yet ==beautiful==.', 'two adjectives'],
          ['He drives ==fast== but ==carefully==.', 'two adverbs'],
          ['Sara ==studies== at university and ==works== in a library.', 'two verbs'],
          ['Maria is ==watching== TV and ==eating== chips.', 'two *-ing* forms'],
          ['I have ==graduated== in dentistry and ==written== some papers.', 'two past participles'],
          ['This medicine is good ==for children== and ==for adults==.', 'two prepositional phrases'],
          ['I want ==to travel== to the US and ==to do== a PhD.', 'two *to* + verb'],
          ['==The air conditioning is working==, but ==it is still hot in here==.', 'two sentences (comma before *but*)']] },
      { type: 'table', anchor: 'xl-so', title: 'so and for: only between two sentences',
        intro: '*so* and *for* always join **two full sentences**, with a **comma** before them.',
        head: ['Example', 'Meaning'],
        rows: [
          ['She studied hard, ==so== she passed the test.', '*so* = the result'],
          ['I am hungry, ==for== I have not had breakfast.', '*for* = because (formal and a little old-fashioned; *because* is more common)']],
        foot: '~~I was tired so.~~ ~~So I went to bed.~~ In writing, put the comma and a full sentence on both sides: *I was tired, **so** I went to bed.*' },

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
      { type: 'table', kicker: 'Part B · Pairs', title: 'The same form after each part', wide: true,
        head: ['Example', 'After each part'],
        rows: [
          ['Jack has ==both== a bicycle ==and== a motorcycle.', 'two nouns'],
          ['This house is ==neither== big ==nor== beautiful.', 'two adjectives'],
          ['My father drives ==not only== slowly ==but also== carelessly.', 'two adverbs'],
          ['She ==both== works in an office ==and== studies at college.', 'two verbs'],
          ['Mary is ==neither== studying ==nor== working.', 'two *-ing* forms'],
          ['She has ==not only== graduated in psychology ==but also== found a job.', 'two past participles'],
          ['This medicine is good ==both== for children ==and== for adults.', 'two prepositional phrases'],
          ['I want ==either== to study in Sydney ==or== to work in Perth.', 'two *to* + verb']] },
      { type: 'table', title: 'Look at the word after the first part', wide: true,
        intro: 'The word **right after** *both / either / not only* decides what must come after *and / or / but also*.',
        head: ['Sentence', 'Why'],
        rows: [
          ['✓ Jack has **both** ==a bicycle== **and** ==a motorcycle==.', '*both* + noun → *and* + noun. This is the best way.'],
          ['✓ Jack **both** ==has a bicycle== **and** ==has a motorcycle==.', '*both* + verb → *and* + verb. Correct, but you must repeat *has*, so it sounds heavy.'],
          ['✗ Jack **both** has a bicycle **and** a motorcycle.', '*both* + verb, but *and* + noun: not parallel.'],
          ['✓ Life is full of **both** ==happy moments== **and** ==sad moments==.', 'noun + noun'],
          ['✗ Life is **both** full of happy moments **and** sad moments.', 'adjective (*full*) + noun: not parallel.']],
        foot: 'So: put the first part as **late** as possible, just before the two things you are joining.' },
      { type: 'tabs', title: 'Pairs with two full sentences', intro: 'Some pairs can join two sentences.',
        items: [
          { label: 'either … or', icon: 'signpost', blocks: [
            { type: 'table', head: ['Example', 'Pattern'], rows: [
              ['==Either== you let your circumstances define you, ==or== you define your circumstances.', '*Either* + sentence, *or* + sentence.']] }] },
          { label: 'not only … but also', icon: 'star', lead: 'After *Not only* at the start of a sentence, use the **question form** (but with a full stop, not a question mark).', blocks: [
            { type: 'table', head: ['Normal sentence', 'With Not only'], rows: [
              ['I can speak English, and I can speak French.', 'Not only ==can I== speak English, but I can also speak French.'],
              ['He studies English, and he works in the mornings.', 'Not only ==does he== study English, but he also works in the mornings.'],
              ['Families can help, and the government can help.', 'Not only ==can families== help, but the government can also help.']] },
            { type: 'note', tone: 'info', title: 'Want to know more?', text: 'This word order is called **inversion**. It has its own lesson: [Lesson 11 · Inversion](#/ieb2w7d11).' }] },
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

      { type: 'table', anchor: 'xl-c', kicker: 'Part C · Conjunctive adverbs', title: 'Words that link two sentences', wide: true,
        head: ['Meaning', 'Connectors'],
        rows: [
          ['Adding', 'In addition, · Moreover, · Furthermore, · What is more, · Besides, · In fact, · Indeed, · In other words,'],
          ['Contrast', 'However, · Nevertheless, · Nonetheless, · On the other hand, · On the contrary, · In contrast, · By contrast,'],
          ['Result', 'As a result, · As a consequence, · Consequently, · Therefore, · Hence, · Thus, (formal)'],
          ['Order', 'First of all, · Firstly, · Secondly, · Finally, · Lastly, · Last but not least,'],
          ['Example', 'For example, · For instance,'],
          ['Condition', 'Otherwise, (= if not)']] },
      { type: 'table', title: 'Two places, two ways to use commas', wide: true,
        intro: 'A conjunctive adverb links two **separate sentences**. Put it in one of two places.',
        head: ['Where', 'Example'],
        rows: [
          ['**1 · At the start** of the second sentence, with a comma after it', 'He studied hard for the exam. ==Therefore,== he passed the test.'],
          ['**2 · In the middle** of the second sentence, with a comma on both sides', 'He studied hard for the exam. He==, therefore,== passed the test.']],
        foot: 'Compare with *so* (Part A), which joins two sentences into one: *He studied hard, **so** he passed.* ~~He studied hard, therefore he passed.~~ is wrong: *therefore* cannot join two sentences with only a comma.' },
      { type: 'note', tone: 'tip', title: 'Commas in the middle: put them around the connector', text: '*Public transport is cheap. It is**, however,** slow.* / *Many people**, for example,** cycle to work.*' },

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
