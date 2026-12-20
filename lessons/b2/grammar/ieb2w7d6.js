/* IELTS · Grammar · Learn · Lesson 6 — The passive.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("PASSIVE VOICE",
   "Get / have + sth + done"). The notes' tense table and their translation exercise were in Persian: the table is given
   in English, and the translation is replaced by an English text about a car factory (the same content) to rewrite in
   the passive. Kept short, as the teacher asked: form, verbs that cannot be passive, two objects, passive -ing / to,
   and have / get something done.
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d6', week: 7, day: 6, sheet: true, illus: 'science',
  title: 'The passive',
  duration: 'About 50 minutes',
  journey: 'How to make the passive in every tense, when not to use it, and have something done.',
  finish: { title: 'Next', text: 'Conditionals' },
  learn: {
    tags: ['Grammar', 'be + past participle'],
    jump: [['xl-form', 'The form', 'abc'], ['xl-not', 'Not passive', 'warn'], ['xl-ex1', 'Exercise 1', 'pen'], ['xl-more', 'More patterns', 'list'], ['xl-ex2', 'Exercise 2', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'Passive = **object + be + past participle**. *They build houses.* → *Houses **are built**.*', sub: 'Use it when the action is more important than the person who does it, or when we don’t know who does it. It is very common in Writing Task 1 (processes) and in academic writing.' },
      { type: 'table', anchor: 'xl-form', kicker: 'Step 1 · The form', title: 'Only “be” changes', wide: true,
        head: ['Tense', 'Active', 'Passive'],
        rows: [
          ['Present simple', 'They **clean** the room every day.', 'The room ==is cleaned== every day.'],
          ['Present continuous', 'They **are cleaning** the room.', 'The room ==is being cleaned==.'],
          ['Present perfect', 'They **have cleaned** the room.', 'The room ==has been cleaned==.'],
          ['Past simple', 'They **cleaned** the room yesterday.', 'The room ==was cleaned== yesterday.'],
          ['Past continuous', 'They **were cleaning** the room.', 'The room ==was being cleaned==.'],
          ['Past perfect', 'They **had cleaned** the room.', 'The room ==had been cleaned==.'],
          ['Future', 'They **will clean** the room.', 'The room ==will be cleaned==.'],
          ['Modal verbs', 'They **can / should / must clean** it.', 'It ==can / should / must be cleaned==.']],
        foot: 'Add *by* + the person only if it is important: *Harry Potter **was written by** J.K. Rowling.*' },
      { type: 'table', anchor: 'xl-not', kicker: 'Step 2 · Watch out', title: 'These verbs are never passive', wide: true,
        intro: 'They have **no object**, so they cannot be passive.',
        head: ['✗ Wrong', '✓ Right'],
        rows: [
          ['The accident ~~was happened~~ at night.', 'The accident ==happened== at night. (also *occur, take place*)'],
          ['He ~~was died~~ in 1990.', 'He ==died== in 1990.'],
          ['We ~~were arrived~~ late.', 'We ==arrived== late. (also *go, come, reach* a place)'],
          ['Prices ~~were risen~~ in 2020.', 'Prices ==rose== in 2020. (also *fall, increase, decrease*)'],
          ['The process ~~is consisted of~~ five stages.', 'The process ==consists of== five stages.']],
        foot: '*increase* and *decrease* can be passive when someone does the action: *The government **increased** taxes.* → *Taxes **were increased**.* But for numbers in a chart, use the active: *Sales **increased**.*' },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Exercise 1', title: 'Make it passive', intro: 'Steps 1 and 2.',
        items: [
          { id: 'ieb2w7d6-e1', title: 'A car factory', kind: 'Gap fill', tip: 'Write the verb in brackets in the **passive**, in the tense shown.',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d6-e1-q1', from: 1, layout: 'sentences', instruction: 'Complete the text with the passive form of the verb in brackets.', max: 4,
              text: 'The cars that [[are made]] (make: present simple) in this factory are of very high quality.\nAbout 2,000 cars [[are produced]] (produce: present simple) here every year.\nAll of these cars [[are exported]] (export: present simple) to different countries.\nLast year, the company [[was chosen]] (choose: past simple) as the best car maker of the year.\nA new factory [[is being built]] (build: present continuous) near Melbourne at the moment.\nIt [[will be opened]] (open: future) next year.\nSince 2010, more than 20,000 workers [[have been employed]] (employ: present perfect) by the company.\nIn the future, more cars [[can be sold|could be sold]] (can sell) online.' }] },
          { id: 'ieb2w7d6-e2', title: 'Active or passive?', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d6-e2-q1', from: 1, instruction: 'Choose the correct form.',
              items: [
                { q: 'The festival ___ every year in January.', options: ['takes place', 'is taken place'], answer: 'A', why: '*take place* is never passive.' },
                { q: 'English ___ in many countries.', options: ['speaks', 'is spoken'], answer: 'B', why: 'People speak English: passive.' },
                { q: 'The number of tourists ___ sharply in 2019.', options: ['rose', 'was risen'], answer: 'A', why: '*rise* has no object.' },
                { q: 'The bridge ___ in 1932.', options: ['opened', 'was opened'], answer: 'B', why: 'Someone opened it: passive. (*The bridge opened in 1932* is also possible.)' },
                { q: 'My phone ___ while I was at the gym.', options: ['stole', 'was stolen'], answer: 'B', why: 'Someone stole it: passive.' }] }] }] },

      { type: 'tabs', anchor: 'xl-more', kicker: 'Step 3 · More patterns', title: 'Three more passive patterns', intro: 'Tap a tab.',
        items: [
          { label: 'Two objects', icon: 'people', lead: 'With *give, send, tell, show, offer*, either object can be the subject. The **person** is more common.', blocks: [
            { type: 'table', head: ['Active', 'Passive (person first)', 'Passive (thing first)'], rows: [
              ['I give him some money.', '==He is given== some money.', 'Some money ==is given to== him.'],
              ['I will send you an email.', '==You will be sent== an email.', 'An email ==will be sent to== you.'],
              ['I told you a secret.', '==You were told== a secret.', 'A secret ==was told to== you.']] }] },
          { label: 'Passive -ing / to', icon: 'repeat', lead: 'Verb patterns (Lesson 5) also have a passive: **being + p.p.** and **to be + p.p.**', blocks: [
            { type: 'table', head: ['Active', 'Passive'], rows: [
              ['I like ==to invite== my friends.', 'I like ==to be invited== to parties.'],
              ['I enjoy ==inviting== people.', 'I enjoy ==being invited== to parties.'],
              ['Children love ==helping== at home.', 'Children love ==being praised==.'],
              ['', 'Criminals cannot be changed just by ==being sent== to prison.']] }] },
          { label: 'have / get it done', icon: 'tip', lead: 'Someone else does the job for you.', blocks: [
            { type: 'table', head: ['Example', 'Pattern'], rows: [
              ['I ==had my hair cut== yesterday.', 'have + thing + past participle'],
              ['I ==got my car washed==.', 'get + thing + past participle (less formal)'],
              ['He ==had John wash== his car.', 'have + person + base form'],
              ['He ==got John to wash== his car.', 'get + person + to + verb (= persuaded him)']] }] }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Exercise 2', title: 'More patterns', intro: 'Step 3.',
        items: [
          { id: 'ieb2w7d6-e3', title: 'Choose the form', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d6-e3-q1', from: 1, instruction: 'Choose the correct form.',
              items: [
                { q: 'All new students ___ a welcome pack.', options: ['are given', 'are giving', 'give'], answer: 'A', why: 'Someone gives them a pack: *are given*.' },
                { q: 'Nobody likes ___ in front of the class.', options: ['criticising', 'being criticised', 'to criticise'], answer: 'B', why: 'Passive *-ing*: someone criticises them.' },
                { q: 'I need ___ my eyes ___.', options: ['to have / tested', 'to have / test', 'having / tested'], answer: 'A', why: '*need to have* + thing + past participle' },
                { q: 'She got her brother ___ her move house.', options: ['help', 'to help', 'helped'], answer: 'B', why: '*get* + person + *to* + verb' },
                { q: 'This product took three months ___.', options: ['to produce', 'to be produced', 'being produced'], answer: 'B', why: 'The product is produced: *to be produced*.' }] }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: 'Only the verb *be* changes when the tense of a passive sentence changes.', answer: true, why: 'The past participle stays the same: *is built, was built, has been built …*' },
          { s: '*The meeting was taken place in Room 3* is correct.', answer: false, why: '*take place* is never passive: *The meeting **took place** …*' },
          { s: '*I had my car repaired* means I repaired it myself.', answer: false, why: 'Someone else (a mechanic) repaired it.' },
          { s: '*You will be sent an email* is correct.', answer: true, why: 'With two objects, the person can be the subject.' }] },
      { type: 'recap', title: 'Remember',
        items: ['Passive = **be + past participle**; only *be* changes with the tense.', 'Add *by* … only if the person is important.', '*happen, occur, take place, die, arrive, rise, fall, consist of*: **never passive**.', '*being + p.p.* and *to be + p.p.*: the passive of *-ing* and *to*.', '**have / get + thing + past participle**: someone does it for you.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '06', minutes: 50, tone: 'amber', art: 'critical',
    title: 'The passive', subtitle: 'be + past participle',
    outcome: 'Form the passive in every tense, know which verbs cannot be passive, and use have something done.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 50, grouping: 'Alone', title: 'The passive', goal: 'Read each step and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'The passive.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
