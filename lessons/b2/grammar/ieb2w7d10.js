/* IELTS · Grammar · Learn · Lesson 10 — Noun clauses.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("Noun Clauses": as the
   subject, as the object, after a preposition; "HOW + ADJECTIVE / ADVERB"; "It doesn't matter how / what / who").
   Order: what a noun clause is → as the object (word order, if / whether, question word + to) → as the subject (what …,
   that …, singular verb) → after a preposition (the notes name it but give no examples, so examples are added) → how +
   adjective, with an exercise after each pair of steps.
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d10', week: 7, day: 10, sheet: true, illus: 'survey',
  title: 'Noun clauses',
  duration: 'About 60 minutes',
  journey: 'Clauses that work like a noun: I don’t know where he lives, What you eat matters, It depends on how much you study. The big point is the word order.',
  finish: { title: 'Next', text: 'Inversion' },
  learn: {
    tags: ['Grammar', 'Clauses'],
    jump: [['xl-what', 'What is it?', 'info'], ['xl-obj', 'As the object', 'abc'], ['xl-ex1', 'Exercise 1', 'pen'], ['xl-subj', 'As the subject', 'star'], ['xl-prep', 'After a preposition', 'signpost'], ['xl-ex2', 'Exercise 2', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'table', anchor: 'xl-what', kicker: 'Step 1 · What is it?', title: 'A clause in the place of a noun',
        intro: 'A **noun clause** does the job of a noun. It can be the **object**, the **subject**, or come **after a preposition**.',
        head: ['Noun', 'Noun clause'],
        rows: [
          ['I don’t know ==his address==.', 'I don’t know ==where he lives==. (object)'],
          ['==Your diet== has a direct effect on your health.', '==What you eat== has a direct effect on your health. (subject)'],
          ['It depends on ==the price==.', 'It depends on ==how much it costs==. (after a preposition)']] },
      { type: 'key', title: 'The most important rule', text: 'A noun clause is **not a question**. Use normal sentence order: **question word + subject + verb**. No *do / does / did*, and no question mark.', sub: '*Where **does he live**?* → *I don’t know where **he lives**.*' },

      { type: 'tabs', anchor: 'xl-obj', kicker: 'Step 2 · As the object', title: 'After know, think, ask, wonder, be sure …', intro: 'Tap a tab.',
        items: [
          { label: 'Question words', icon: 'abc', lead: 'Change the question to sentence order.', blocks: [
            { type: 'table', head: ['Question', 'Noun clause'], rows: [
              ['Where is he going?', 'I don’t know ==where he is going==.'],
              ['What does he do in his free time?', 'I’m not sure ==what he does== in his free time.'],
              ['How much does she sleep?', 'I can guess ==how much she sleeps==.'],
              ['Where did he go yesterday?', 'I can’t say ==where he went== yesterday.'],
              ['What should I do?', 'I don’t know ==what I should do==.']] }] },
          { label: 'Yes / no questions', icon: 'repeat', lead: 'A question with no question word: use **if** or **whether**.', blocks: [
            { type: 'table', head: ['Question', 'Noun clause'], rows: [
              ['Do you have a job?', 'I don’t know ==if / whether you have== a job.'],
              ['Did she tell the truth?', 'I’m not sure ==if / whether she told== the truth.'],
              ['Can you speak Japanese?', 'Could you tell me ==if / whether you can speak== Japanese?']] },
            { type: 'note', tone: 'tip', title: 'whether … or not', text: '*whether* is a little more formal, and it goes well with *or not*: *I wonder **whether** it will rain **or not**.*' }] },
          { label: 'Question word + to', icon: 'signpost', lead: 'When the subject is the same, you can use **to + verb**.', blocks: [
            { type: 'table', head: ['Full clause', 'Short form'], rows: [
              ['I don’t know what I should do.', 'I don’t know ==what to do==.'],
              ['He doesn’t know where he should go.', 'He doesn’t know ==where to go==.'],
              ['She wants to know if she should go on a diet.', 'She wants to know ==whether to go== on a diet. (not ~~if to go~~)']] }] }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Exercise 1', title: 'Word order', intro: 'Step 2.',
        items: [
          { id: 'ieb2w7d10-e1', title: 'Choose the correct sentence', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d10-e1-q1', from: 1, instruction: 'Choose the correct sentence.',
              items: [
                { q: 'Which is correct?', options: ['I don’t know where does she live.', 'I don’t know where she lives.'], answer: 'B', why: 'sentence order; no *does*' },
                { q: 'Which is correct?', options: ['Can you tell me what time the class starts?', 'Can you tell me what time does the class start?'], answer: 'A', why: 'sentence order; no *does*' },
                { q: 'Which is correct?', options: ['I wonder if he passed the test.', 'I wonder did he pass the test.'], answer: 'A', why: 'a yes / no question → *if / whether*' },
                { q: 'Which is correct?', options: ['I’m not sure how much it costs.', 'I’m not sure how much does it cost.'], answer: 'A', why: 'sentence order' },
                { q: 'Which is correct?', options: ['She asked me where was the station.', 'She asked me where the station was.'], answer: 'B', why: 'subject (*the station*) + verb (*was*)' },
                { q: 'Which is correct?', options: ['I can’t decide what to wear.', 'I can’t decide what I wear to.'], answer: 'A', why: 'question word + *to* + verb' }] }] }] },

      { type: 'tabs', anchor: 'xl-subj', kicker: 'Step 3 · As the subject', title: 'A clause at the start of the sentence', intro: 'Very useful in Writing Task 2. The verb after the clause is **singular**.',
        items: [
          { label: 'What / How / Where …', icon: 'star', blocks: [
            { type: 'table', head: ['Example'], rows: [
              ['==What you eat== **has** a direct effect on your health.'],
              ['==What you are talking about== **is** not my concern.'],
              ['==How much you study== **is** not enough.'],
              ['==How long the course takes== **depends** on you.'],
              ['==Where you go and what you do== **can** lead to problems.']] }] },
          { label: 'What … is …', icon: 'target', lead: 'A strong way to give an opinion or a suggestion.', blocks: [
            { type: 'table', head: ['Example', 'Pattern'], rows: [
              ['==What the government should do is== invest more in public transport.', 'What … is + (to) verb'],
              ['==What I suggest is== going on a trip as soon as possible.', 'What … is + -ing'],
              ['==What I think is that== we should relax more at weekends.', 'What … is that + sentence'],
              ['==What we can do to reduce traffic is== use public transport more.', '']] }] },
          { label: 'That …', icon: 'abc', lead: 'A *that* clause can be the subject. It is formal, and the verb is singular.', blocks: [
            { type: 'table', head: ['Example', 'More common'], rows: [
              ['==That many children have to work== **is** a serious problem.', '==It is== a serious problem ==that== many children have to work.'],
              ['==That the climate is changing== **is** clear.', '==It is== clear ==that== the climate is changing.']] }] }] },
      { type: 'tabs', anchor: 'xl-prep', kicker: 'Step 4 · After a preposition', title: 'After about, on, of, in …', intro: 'Tap a tab.',
        items: [
          { label: 'After a preposition', icon: 'signpost', blocks: [
            { type: 'table', head: ['Example'], rows: [
              ['I’m worried ==about what he said==.'],
              ['Your score depends ==on how much you practise==.'],
              ['We talked ==about where we should go== on holiday.'],
              ['I’m interested ==in how people learn languages==.'],
              ['There is no agreement ==on whether this is a good idea==.']] },
            { type: 'note', tone: 'warn', title: 'whether, not if', text: 'After a preposition, use *whether*: *We talked about **whether** to move.* (not ~~about if~~)' }] },
          { label: 'How + adjective', icon: 'eye', lead: '*how* + adjective or adverb, then sentence order.', blocks: [
            { type: 'table', head: ['Question', 'Noun clause'], rows: [
              ['How easy is it?', 'I don’t know ==how easy it is==.'],
              ['How hard was the exam?', 'He wanted to know ==how hard the exam was==.'],
              ['How fast does he drive?', 'You can’t believe ==how fast he drives==.']] }] },
          { label: 'It doesn’t matter …', icon: 'repeat', blocks: [
            { type: 'table', head: ['Example'], rows: [
              ['==It doesn’t matter how hard it is==; keep trying.'],
              ['==It doesn’t matter what books you study==; practice is the key.'],
              ['==It doesn’t matter who you are==; you have to follow the rules.']] }] }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Exercise 2', title: 'Subject and preposition', intro: 'Steps 3 and 4.',
        items: [
          { id: 'ieb2w7d10-e2', title: 'Choose the correct form', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d10-e2-q1', from: 1, instruction: 'Choose the correct answer.',
              items: [
                { q: 'What you do in your free time ___ your mood.', options: ['affect', 'affects'], answer: 'B', why: 'A noun clause subject takes a singular verb.' },
                { q: '___ the government should do is build more houses.', options: ['What', 'That', 'Which'], answer: 'A', why: '*What … is …*' },
                { q: 'It depends on ___ you want to spend.', options: ['how much', 'how much do', 'how much that'], answer: 'A', why: 'question word + subject + verb' },
                { q: 'We discussed ___ to buy a car or not.', options: ['if', 'whether', 'that'], answer: 'B', why: 'after a preposition / before *to*: *whether*' },
                { q: 'I can’t believe how ___.', options: ['expensive is it', 'expensive it is', 'is it expensive'], answer: 'B', why: '*how* + adjective + subject + verb' }] }] },
          { id: 'ieb2w7d10-e3', title: 'Write the noun clause', kind: 'Gap fill', tip: 'Turn the question into a noun clause. Use **sentence order**.',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d10-e3-q1', from: 1, layout: 'sentences', instruction: 'Complete each sentence. Write **NO MORE THAN THREE WORDS**.', max: 3,
              text: '(Where does she work?) I don’t know where [[she works]].\n(When did the film start?) Do you know when [[the film started]]?\n(Is the museum open today?) I’m not sure [[if it is|whether it is|if it’s|whether it’s]] open today.\n(Why are you late?) Tell me why [[you are late|you’re late]].\n(How old is the building?) Nobody knows how [[old it is]].' }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*I don’t know what time is it* is correct.', answer: false, why: 'Sentence order: *what time **it is***.' },
          { s: '*What students need most is support* uses a noun clause as the subject.', answer: true, why: '*What students need most* = the subject.' },
          { s: '*We talked about if we should move* is the best form.', answer: false, why: 'After a preposition: *about **whether** we should move*.' },
          { s: '*I don’t know where to go* means *I don’t know where I should go*.', answer: true, why: 'question word + *to* + verb' }] },
      { type: 'recap', title: 'Remember',
        items: ['A noun clause uses **sentence order**: *where **he lives***, not ~~where does he live~~.', 'Yes / no questions → **if / whether**.', 'Same subject → **question word + to**: *what to do*.', 'A noun clause **subject** takes a **singular** verb: *What you eat **has** …*', 'After a preposition: **whether**, not *if*.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '10', minutes: 60, tone: 'amber', art: 'critical',
    title: 'Noun clauses', subtitle: 'what, where, if, whether, how …',
    outcome: 'Use noun clauses as the object, the subject and after a preposition, with the right word order.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 60, grouping: 'Alone', title: 'Noun clauses', goal: 'Read each step and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'Noun clauses.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
