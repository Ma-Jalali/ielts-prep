/* IELTS · Grammar · Learn · Lesson 6 — The passive.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("PASSIVE VOICE",
   "Get / have + sth + done"). The notes' tense table and their translation exercise were in Persian: the table is given
   in English, and the translation is replaced by an English text about a car factory (the same content) to rewrite in
   the passive. Kept short, as the teacher asked: form, verbs that cannot be passive, two objects, passive -ing / to,
   and have / get something done. Laid out with steps, a table, folds, tap-to-check questions, chips, "fix the mistake"
   cards, tabs and columns.
   Layout (v4.09, like Lesson 4): 2 parts, each starting with a part banner (Part n of 2) and ending with its exercise;
   patterns and word lists are in tables (on a phone, a 3-column table shows one card per row).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d6', week: 7, day: 6, sheet: true, illus: 'science',
  title: 'The passive',
  duration: 'About 50 minutes',
  journey: 'How to make the passive in every tense, when not to use it, and have something done.',
  finish: { title: 'Next', text: 'Conditionals' },
  learn: {
    tags: ['Grammar', 'be + past participle'],
    jump: [['xl-p1', 'Part 1 · The form', 'abc'], ['xl-ex1', 'Part 1 · Exercise', 'pen'], ['xl-p2', 'Part 2 · More patterns', 'list'], ['xl-ex2', 'Part 2 · Exercise', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'Passive = **object + be + past participle**. *They build houses.* → *Houses **are built**.*', sub: 'Use it when the action is more important than the person, or when we don’t know who did it. It is very common in Writing Task 1 (processes).' },
      { type: 'part', anchor: 'xl-p1', n: 1, of: 2, title: 'The form', text: 'How to make a passive sentence in every tense, and the verbs that are **never** passive.', words: ['is cleaned', 'was built', 'has been sent', 'happen ✗'] },
      { type: 'steps', anchor: 'xl-form', kicker: 'Part 1 · The form', title: 'Four steps to a passive sentence', intro: 'Active: *Someone **cleans** the room every day.*',
        items: [
          { t: 'Put the object first.', d: '*the room* → *The room …*' },
          { t: 'Add *be* in the same tense as the active verb.', d: '*cleans* is present simple → *is*' },
          { t: 'Add the past participle of the main verb.', d: '*The room **is cleaned** every day.*' },
          { t: 'Add *by* + the person only if it is important.', d: '*This song **was written by** my uncle.*' }] },
      { type: 'table', kicker: 'Part 1 · All tenses', title: 'Only “be” changes', wide: true,
        head: ['Tense', 'Active', 'Passive'],
        rows: [
          ['Present simple', 'They **clean** the room.', 'The room **is cleaned**.'],
          ['Present continuous', 'They **are cleaning** the room.', 'The room **is being cleaned**.'],
          ['Present perfect', 'They **have cleaned** the room.', 'The room **has been cleaned**.'],
          ['Past simple', 'They **cleaned** the room.', 'The room **was cleaned**.'],
          ['Future', 'They **will clean** the room.', 'The room **will be cleaned**.']] },
      { type: 'folds', title: 'More tenses', intro: 'Tap to open.',
        items: [
          { title: 'Past continuous and past perfect', icon: 'clock', blocks: [
            { type: 'table', head: ['Tense', 'Passive'], rows: [
              ['Past continuous', 'The room **was being cleaned** when I arrived.'],
              ['Past perfect', 'The room **had been cleaned** before the guests came.']] }] },
          { title: 'Modal verbs: can, should, must …', icon: 'signpost', sub: 'modal + be + past participle', blocks: [
            { type: 'table', head: ['Modal', 'Passive'], rows: [
              ['**can**', 'Phones **can be used** in the library.'],
              ['**must**', 'Homework **must be done** on time.'],
              ['**should**', 'This milk **should be kept** in the fridge.']] }] }] },
      { type: 'reveal', anchor: 'xl-try', kicker: 'Part 1 · Try it', title: 'Make it passive', intro: 'Say the passive sentence, then tap to check.',
        items: [
          { q: 'They grow rice in Thailand.', a: 'Rice **is grown** in Thailand.' },
          { q: 'Someone stole my bike last night.', a: 'My bike **was stolen** last night.' },
          { q: 'They are painting our school.', a: 'Our school **is being painted**.' },
          { q: 'They will open the new shop next week.', a: 'The new shop **will be opened** next week.' }] },
      { type: 'chips', anchor: 'xl-not', kicker: 'Part 1 · Watch out', title: 'These verbs are never passive', intro: 'They have **no object**, so they cannot be passive.',
        groups: [{ label: 'Events', items: ['happen', 'occur', 'take place'] }, { label: 'Movement', items: ['go', 'come', 'arrive', 'die'] }, { label: 'Numbers', items: ['rise', 'fall', 'increase', 'decrease'] }, { label: 'Other', items: ['consist of', 'seem', 'look'] }] },
      { type: 'examples', title: 'Fix the mistake', intro: 'Find the mistake, then tap to check.', hide: true, qLabel: 'Wrong', aLabel: 'Right',
        items: [
          { q: 'The accident ~~was happened~~ at night.', a: 'The accident **happened** at night.', why: '*happen* has no object.' },
          { q: 'We ~~were arrived~~ late.', a: 'We **arrived** late.', why: '*arrive* has no object.' },
          { q: 'Prices ~~were risen~~ last year.', a: 'Prices **rose** last year.', why: '*rise* has no object.' },
          { q: 'The test ~~is consisted of~~ four parts.', a: 'The test **consists of** four parts.', why: '*consist of* is never passive.' }] },
      { type: 'note', tone: 'tip', title: 'increase and decrease', text: 'They can be passive when **someone** does the action: *The shop **increased** its prices.* → *Prices **were increased**.* For numbers in a chart, use the active: *Sales **increased**.*' },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Part 1 · Exercise', title: 'Make it passive', intro: 'Use Part 1.',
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

      { type: 'part', anchor: 'xl-p2', n: 2, of: 2, title: 'More passive patterns', text: 'Verbs with **two objects**, the passive of *-ing* and *to*, and **have / get something done**.', words: ['He was given …', 'being helped', 'to be invited', 'had my hair cut'] },
      { type: 'tabs', anchor: 'xl-more', kicker: 'Part 2 · More patterns', title: 'Three more passive patterns', intro: 'Tap a tab.',
        items: [
          { label: 'Two objects', icon: 'people', lead: 'With *give, send, tell, show, offer*, either object can be the subject. The **person** first is more common.', blocks: [
            { type: 'table', head: ['Person first (more common)', 'Thing first'], rows: [
              ['**He was given** a present.', 'A present **was given to** him.'],
              ['**You will be sent** an email.', 'An email **will be sent to** you.']] }] },
          { label: 'Passive -ing / to', icon: 'repeat', lead: 'Verb patterns ([Lesson 5](#/ieb2w7d5)) also have a passive: **being + p.p.** and **to be + p.p.**', blocks: [
            { type: 'table', head: ['Active', 'Passive'], rows: [
              ['I like **to invite** my friends.', 'I like **to be invited** to parties.'],
              ['I enjoy **helping** people.', 'I enjoy **being helped**.'],
              ['She hates **telling** lies.', 'She hates **being told** lies.']] }] },
          { label: 'have / get it done', icon: 'tip', lead: 'Someone else does the job for you.', blocks: [
            { type: 'table', wide: true, head: ['Pattern', 'Example'], rows: [
              ['**have** + thing + past participle', 'I **had my hair cut** yesterday.'],
              ['**get** + thing + past participle', 'I **got my car washed**. (less formal)'],
              ['**have** + person + verb', 'He **had his son wash** the car.'],
              ['**get** + person + **to** + verb', 'He **got his son to wash** the car. (= persuaded him)']] }] }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Part 2 · Exercise', title: 'More patterns', intro: 'Use Part 2.',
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
