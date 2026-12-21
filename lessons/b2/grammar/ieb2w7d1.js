/* IELTS · Grammar · Learn · Lesson 1 — Subject–verb agreement.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("SUBJECT-VERB AGREEMENT").
   Test–teach–test, as the teacher teaches it: students try the sentences FIRST and read the reason after each one
   (the `why` of every question), then the rules (steps, tabs with cards, word lists in folds, fix-the-mistake cards),
   then new sentences.
   Changed from the notes: a few sentences rewritten for Sydney students; Persian notes left out.
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d1', week: 7, day: 1, sheet: true, illus: 'books',
  title: 'Subject–verb agreement',
  duration: 'About 45 minutes',
  journey: 'Find the real subject of a sentence and choose a singular or a plural verb. Try the sentences first, then open the answers: each one tells you why.',
  finish: { title: 'Next', text: 'Prepositions' },
  learn: {
    tags: ['Grammar', 'Test first'],
    jump: [['xl-try', 'Try first', 'pen'], ['xl-rules', 'The subject', 'target'], ['xl-groups', 'Word groups', 'list'], ['xl-more', 'Practise', 'target'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'A **singular** subject takes a **singular** verb (*is, was, has, works*). A **plural** subject takes a **plural** verb (*are, were, have, work*).', sub: 'The hard part is finding the real subject. That is what this lesson practises.' },

      { type: 'exercises', anchor: 'xl-try', kicker: 'Step 1 · Try first', title: 'What do you already know?', intro: 'Do this before you read the rules. Then open **Answers** at the end of the exercise: each answer tells you **why**.',
        items: [
          { id: 'ieb2w7d1-e1', title: 'Singular or plural?', kind: 'Choose the verb', tip: 'Look for the **real subject** of each sentence. Do not guess from the word just before the verb.',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d1-e1-q1', from: 1, instruction: 'Choose the correct verb.',
              items: [
                { q: 'The results of the test ___ on the website.', options: ['was', 'were'], answer: 'B', why: 'The subject is *the results* (plural). *of the experiment* only describes it.' },
                { q: 'The weather in the north ___ very hot in summer.', options: ['gets', 'get'], answer: 'A', why: 'The subject is *the weather* (singular). *in the northern states* only describes it.' },
                { q: 'One of the countries I would like to visit ___ Italy.', options: ['is', 'are'], answer: 'A', why: '*One of* + plural noun takes a singular verb: the subject is *one*.' },
                { q: 'None of the students ___ late today.', options: ['was', 'were'], answer: 'B', why: 'With a plural noun after *none of*, a plural verb is normal. (A singular verb is also possible in very formal writing.)' },
                { q: 'Washing the dishes ___ the children’s job.', options: ['is', 'are'], answer: 'A', why: 'An *-ing* subject is one action: singular verb.' },
                { q: 'A woman and her child ___ waiting to see the doctor.', options: ['is', 'are'], answer: 'B', why: '*A and B* = two people: plural verb.' },
                { q: 'Anna, as well as her two sisters, ___ at university.', options: ['is', 'are'], answer: 'A', why: 'The subject is *Anna*. *as well as …* (and *along with*, *together with*) does not change the verb.' },
                { q: 'My cousin, along with my aunt and uncle, ___ in a café in Bondi.', options: ['works', 'work'], answer: 'A', why: 'The subject is *my cousin*. *along with …* is extra information.' },
                { q: 'A lot of the students ___ already here.', options: ['is', 'are'], answer: 'B', why: '*A lot of*, *some of*, *most of*: look at the noun after *of*. *students* is plural.' },
                { q: 'Some of the furniture in our flat ___ second-hand.', options: ['is', 'are'], answer: 'A', why: '*furniture* is uncountable, so *some of the furniture* is singular.' },
                { q: 'Half of the book ___ about his childhood.', options: ['is', 'are'], answer: 'A', why: '*Half of*, percentages and fractions: look at the noun after *of*. *the book* is singular.' },
                { q: 'Each student in the class ___ to have a dictionary.', options: ['has', 'have'], answer: 'A', why: '*Each* and *every* are singular.' },
                { q: 'Each of the students ___ a laptop.', options: ['has', 'have'], answer: 'A', why: '*Each of* + plural noun: the subject is *each*, so singular.' },
                { q: 'There ___ some interesting photos in today’s paper.', options: ['is', 'are'], answer: 'B', why: 'After *there is / there are*, look at the noun that follows: *photos* is plural.' },
                { q: 'The United States ___ in North America.', options: ['is', 'are'], answer: 'A', why: 'It is one country, so singular (also *the Netherlands*, *the Philippines*).' },
                { q: 'Economics ___ Dan’s favourite subject.', options: ['is', 'are'], answer: 'A', why: 'Subjects ending in *-s* are singular: *economics, physics, mathematics, politics*.' },
                { q: 'Ten minutes ___ enough time to finish this exercise.', options: ['is', 'are'], answer: 'A', why: 'An amount of time, money or distance is one amount: singular.' },
                { q: 'The police ___ coming. I have already called them.', options: ['is', 'are'], answer: 'B', why: '*The police* is always plural.' },
                { q: 'The elderly often ___ help with technology.', options: ['needs', 'need'], answer: 'B', why: '*The + adjective* means a group of people (*the elderly* = elderly people): plural.' },
                { q: 'Japanese ___ difficult for English speakers to learn.', options: ['is', 'are'], answer: 'A', why: '*Japanese* here is the language: singular. Compare: *The Japanese* (= Japanese people) *have* a long history.' }] }] }] },

      { type: 'steps', anchor: 'xl-rules', kicker: 'Step 2 · The rules', title: 'How to find the real subject', intro: 'Do these three things with every sentence.',
        items: [
          { t: 'Find the verb', d: '*The box of apples **is** heavy.*' },
          { t: 'Cover the words in the middle', d: 'Phrases with *of, in, with, as well as* only describe: *The box ~~of apples~~ is heavy.*' },
          { t: 'Ask: one thing or more than one?', d: '*The box* = one thing → singular verb **is**.' }] },
      { type: 'reveal', title: 'Try it', intro: 'Find the real subject. Then tap.',
        items: [
          { q: 'The keys to the car ___ on the table. (is / are)', a: '**are**: the subject is *the keys*.' },
          { q: 'My friend, as well as her parents, ___ coming. (is / are)', a: '**is**: the subject is *my friend*.' },
          { q: 'The colour of the walls ___ blue. (is / are)', a: '**is**: the subject is *the colour*.' }] },
      { type: 'tabs', anchor: 'xl-groups', kicker: 'Step 3 · Word groups', title: 'Singular, plural or “look after of”', intro: 'Tap a tab.',
        items: [
          { label: 'Always singular', icon: 'hash', lead: 'These subjects take a **singular** verb.', blocks: [
            { type: 'cards', cols: 2, items: [
              { icon: 'hash', t: 'each, every, everyone', d: '**Each** student **has** a book.' },
              { icon: 'hash', t: 'one of + plural', d: '**One of** my friends **lives** in Perth.' },
              { icon: 'repeat', t: 'an -ing subject', d: '**Swimming** **is** good for you.' },
              { icon: 'book', t: 'one thing ending in -s', d: '**The news** **is** good. **Maths** **is** hard.' },
              { icon: 'clock', t: 'time, money, distance', d: '**Ten dollars** **is** enough.' },
              { icon: 'list', t: 'the number of', d: '**The number of** cars **has** grown.' }] }] },
          { label: 'Always plural', icon: 'people', lead: 'These subjects take a **plural** verb.', blocks: [
            { type: 'cards', cols: 2, items: [
              { icon: 'people', t: 'A and B', d: '**My brother and sister** **live** in Melbourne.' },
              { icon: 'people', t: 'people, police', d: '**The police** **are** outside.' },
              { icon: 'people', t: 'the + adjective', d: '**The young** **are** online a lot.' },
              { icon: 'map', t: 'the + nationality', d: '**The French** **love** good food.' },
              { icon: 'list', t: 'a number of (= many)', d: '**A number of** students **were** late.' }] }] },
          { label: 'Look after “of”', icon: 'eye', lead: 'With *half, most, some, a lot, 10%*: the noun **after of** decides.', blocks: [
            { type: 'table', head: ['Singular or uncountable', 'Plural'], rows: [
              ['Half **of the cake** **is** gone.', 'Half **of the cakes** **are** gone.'],
              ['Most **of the money** **was** spent.', 'Most **of the shops** **were** closed.'],
              ['Some **of the milk** **is** old.', 'Some **of the eggs** **are** broken.'],
              ['A lot **of the food** **comes** from Asia.', 'A lot **of the students** **come** from Asia.']] }] }] },
      { type: 'folds', title: 'More words to know', intro: 'Open a list when you need it.',
        items: [
          { title: 'Singular words that end in -s', icon: 'book', blocks: [{ type: 'chips', groups: [{ items: ['news', 'maths', 'physics', 'economics', 'politics', 'the United States', 'the Philippines', 'the Netherlands'] }] }] },
          { title: 'Singular pronouns', icon: 'hash', blocks: [{ type: 'chips', groups: [{ items: ['everyone', 'everybody', 'someone', 'nobody', 'nothing', 'something', 'each', 'every'] }] }] },
          { title: 'Groups of people (plural)', icon: 'people', blocks: [{ type: 'chips', groups: [{ items: ['the rich', 'the poor', 'the young', 'the elderly', 'the unemployed', 'the French', 'the Japanese'] }] }] },
          { title: 'Words that do not change the subject', icon: 'no', sub: 'Skip them when you look for the subject', blocks: [{ type: 'chips', groups: [{ items: ['as well as', 'along with', 'together with', 'with', 'of …', 'in …', 'who …'] }] }] }] },
      { type: 'examples', title: 'Fix the mistake', intro: 'Each sentence has one mistake. Think, then tap.', hide: true, qLabel: 'Wrong', aLabel: 'Right',
        items: [
          { q: 'The price of phones ~~are~~ high.', a: 'The price of phones **is** high.', why: 'The subject is *the price*.' },
          { q: 'Everyone ~~love~~ holidays.', a: 'Everyone **loves** holidays.', why: '*Everyone* is singular.' },
          { q: 'The police ~~is~~ here.', a: 'The police **are** here.', why: '*The police* is always plural.' },
          { q: 'There ~~is~~ two cats in the garden.', a: 'There **are** two cats in the garden.', why: 'After *there*, look at the noun: *two cats*.' }] },
      { type: 'note', tone: 'tip', title: 'There is / there are', text: 'Look at the noun **after** the verb. *There **is** a problem.* / *There **are** two problems.*' },

      { type: 'exercises', anchor: 'xl-more', kicker: 'Step 4 · Practise', title: 'Now try some new sentences', intro: 'Use the rules from Steps 2 and 3.',
        items: [
          { id: 'ieb2w7d1-e2', title: 'Choose the verb', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d1-e2-q1', from: 1, instruction: 'Choose the correct verb.',
              items: [
                { q: 'The number of international students in Australia ___ increased.', options: ['has', 'have'], answer: 'A', why: '*The number of* is singular.' },
                { q: 'A number of my classmates ___ from Colombia.', options: ['comes', 'come'], answer: 'B', why: '*A number of* means *many*: plural.' },
                { q: 'Using mobile phones in class ___ not allowed.', options: ['is', 'are'], answer: 'A', why: 'An *-ing* subject is singular.' },
                { q: 'The information in these reports ___ out of date.', options: ['is', 'are'], answer: 'A', why: '*information* is uncountable, and it is the subject.' },
                { q: 'Most of the people I work with ___ from Korea.', options: ['is', 'are'], answer: 'B', why: 'The noun after *of* is *people*: plural.' },
                { q: 'Politics ___ a popular topic at dinner in my family.', options: ['is', 'are'], answer: 'A', why: '*Politics* (the subject) is singular.' },
                { q: 'The unemployed ___ more support from the government.', options: ['needs', 'need'], answer: 'B', why: '*The unemployed* = unemployed people: plural.' },
                { q: 'Everyone in my family ___ watching the football.', options: ['enjoys', 'enjoy'], answer: 'A', why: '*Everyone* is singular.' }] }] },
          { id: 'ieb2w7d1-e3', title: 'Write the verb', kind: 'Gap fill', tip: 'Write the verb in brackets in the **present simple**.',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d1-e3-q1', from: 1, layout: 'sentences', instruction: 'Write the correct form of the verb in brackets.',
              text: 'The price of houses in Sydney [[is]] (be) very high.\nNeither of my parents [[speaks|speak]] (speak) English at home.\nFifty dollars [[is]] (be) too much for a T-shirt.\nThe children in this school [[wear]] (wear) a uniform.\nOne of the biggest problems in cities [[is]] (be) traffic.\nThere [[are]] (be) many reasons for this change.' }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*The quality of the roads are poor* is correct.', answer: false, why: 'The subject is *the quality*: *The quality of the roads **is** poor.*' },
          { s: '*Reading books improves your vocabulary* is correct.', answer: true, why: 'An *-ing* subject takes a singular verb.' },
          { s: '*The police is investigating the case* is correct.', answer: false, why: '*The police* is plural: *The police **are** investigating …*' },
          { s: 'After *half of* and *most of*, the noun after *of* decides the verb.', answer: true, why: '*Most of the money **is** …* / *Most of the shops **are** …*' }] },
      { type: 'recap', title: 'Remember',
        items: ['Find the **real subject**: cover the words between it and the verb.', '*each, every, one of*, an *-ing* subject, *the number of*: **singular**.', '*A and B*, *people, the police*, *the + adjective*, *a number of*: **plural**.', '*half / most / some / a lot of*: look at the noun **after of**.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '01', minutes: 45, tone: 'amber', art: 'critical',
    title: 'Subject–verb agreement', subtitle: 'Singular or plural verb?',
    outcome: 'Find the real subject of a sentence and choose a singular or a plural verb.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 45, grouping: 'Alone', title: 'Subject–verb agreement', goal: 'Try the sentences, read the rules, then practise.', blocks: [{ type: 'text', title: 'Lesson', text: 'Subject–verb agreement.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
