/* IELTS · Grammar · Learn · Lesson 5 — Verb patterns.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("VERB PATTERNS", the gerund
   after prepositions, "to" as a preposition, and "see / hear / watch + do or doing"). Order: to + verb → base form → -ing
   → verbs that take both, with a short exercise after each pair of steps. Tools: tabs with word chips and column cards,
   a reveal, a fold for "to" as a preposition, two comparison tables, fix-the-mistake cards. Persian notes left out; some examples rewritten
   (e.g. "For reaching my goals, nothing can stop me" is not good English and is not used).
   Layout (v4.09, like Lesson 4): 2 parts, each starting with a part banner (Part n of 2) and ending with its exercise;
   patterns and word lists are in tables (on a phone, a 3-column table shows one card per row).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d5', week: 7, day: 5, sheet: true, illus: 'people',
  title: 'Verb patterns',
  duration: 'About 60 minutes',
  journey: 'When a verb is followed by to + verb (to study), the base form (study) or -ing (studying), and the few verbs whose meaning changes.',
  finish: { title: 'Next', text: 'The passive' },
  learn: {
    tags: ['Grammar', 'to do or doing?'],
    jump: [['xl-p1', 'Part 1 · to + verb, base form', 'signpost'], ['xl-ex1', 'Part 1 · Exercise', 'pen'], ['xl-p2', 'Part 2 · -ing, both', 'repeat'], ['xl-ex2', 'Part 2 · Exercise', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'cards', kicker: 'This lesson', title: 'After a verb, the next verb takes one of three forms', intro: '**Part 1**: *to* + verb and the base form. **Part 2**: *-ing*, and verbs that take both. Each part ends with its own exercise.', cols: 3,
        items: [
          { icon: 'signpost', t: 'to + verb', d: 'I want **to study**.' },
          { icon: 'abc', t: 'base form', d: 'He didn’t let me **go**.' },
          { icon: 'repeat', t: '-ing', d: 'I enjoy **going** to the beach.' }] },

      { type: 'part', anchor: 'xl-p1', n: 1, of: 2, title: 'to + verb and the base form', text: 'Most verbs take **to + verb**. A few words take the **base form** (no *to*).', words: ['want to go', 'decide to stay', 'let me go', 'had better go'] },
      { type: 'tabs', anchor: 'xl-to', kicker: 'Part 1 · to + verb', title: 'to + verb: the most common pattern', intro: 'Most verbs that take another verb use *to*. Tap a tab.',
        items: [
          { label: 'Verb + to', icon: 'signpost', lead: '*I **want to study** medicine.* / *I **decided to stay**.*', blocks: [
            { type: 'chips', groups: [{ label: 'Common verbs', items: ['want', 'need', 'hope', 'plan', 'decide', 'agree', 'refuse', 'promise', 'learn', 'manage', 'afford', 'seem'] }] }] },
          { label: 'Verb + person + to', icon: 'people', lead: '*I **want you to help** me.* / *Mum **told me to wait**.*', blocks: [
            { type: 'chips', groups: [{ label: 'Common verbs', items: ['want', 'ask', 'tell', 'allow', 'encourage', 'advise', 'expect', 'persuade'] }] }] },
          { label: 'Purpose', icon: 'target', lead: '*to* + verb also says **why**.', blocks: [
            { type: 'table', head: ['Question', 'Answer'], rows: [
              ['Why are you studying English?', 'I’m studying English **to go** to university.'],
              ['Why did you buy a sandwich?', 'I bought it **to eat** on the train.']] }] },
          { label: 'It is + adjective', icon: 'star', lead: 'It is + adjective + (for someone) + to + verb. Very useful in Writing Task 2.', blocks: [
            { type: 'table', head: ['It is + adjective', 'Example'], rows: [
              ['It is **hard** …', 'It is **hard** (for me) **to wake up** early.'],
              ['It is **important** …', 'It is **important** **to exercise** every day.']] }] }] },
      { type: 'table', anchor: 'xl-base', kicker: 'Part 1 · Base form', title: 'The base form (no to) after these words',
        head: ['Word', 'Meaning', 'Example'],
        rows: [
          ['**let** + person + verb', 'allow', 'Dad **lets me drive** his car.'],
          ['**make** + person + verb', 'force', 'My boss **made me stay** late.'],
          ['**used to** + verb', 'in the past, not now', 'I **used to play** football.'],
          ['**would rather** + verb', 'prefer', 'I’**d rather stay** home.'],
          ['**had better** + verb', 'advice', 'You’**d better hurry**.'],
          ['**can, should, must …** + verb', 'modal verbs', 'You **should rest**.']] },
      { type: 'note', tone: 'tip', title: 'had better or it is better to?', text: '*had better* is for a person: *You**’d better** study.* For a general idea: *It is better **to** study a little every day.*' },
      { type: 'reveal', title: 'Try it', intro: 'to + verb or the base form? Tap.',
        items: [
          { q: 'My teacher made me ___ (write) it again.', a: '**write**: *make* + person + base form' },
          { q: 'I hope ___ (see) you soon.', a: '**to see**: *hope* + to + verb' },
          { q: 'Can you help me ___ (carry) this?', a: '**carry** or **to carry**: both are correct after *help*.' }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Part 1 · Exercise', title: 'to + verb or the base form?', intro: 'Use Part 1.',
        items: [
          { id: 'ieb2w7d5-e1', title: 'Choose the form', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d5-e1-q1', from: 1, instruction: 'Choose the correct form.',
              items: [
                { q: 'I have decided ___ a new job.', options: ['to find', 'find', 'finding'], answer: 'A', why: '*decide* + to + verb' },
                { q: 'My parents didn’t let me ___ out late.', options: ['to stay', 'stay', 'staying'], answer: 'B', why: '*let* + person + base form' },
                { q: 'The teacher asked us ___ in pairs.', options: ['to work', 'work', 'working'], answer: 'A', why: '*ask* + person + to + verb' },
                { q: 'It is difficult ___ a cheap flat in Sydney.', options: ['to find', 'find', 'finding'], answer: 'A', why: 'It is + adjective + to + verb' },
                { q: 'You had better ___ an umbrella.', options: ['to take', 'take', 'taking'], answer: 'B', why: '*had better* + base form' },
                { q: 'I went to the library ___ some books.', options: ['for borrow', 'to borrow', 'for borrowing'], answer: 'B', why: 'purpose: to + verb' },
                { q: 'I would rather ___ at home tonight.', options: ['to stay', 'stay', 'staying'], answer: 'B', why: '*would rather* + base form' }] }] }] },

      { type: 'part', anchor: 'xl-p2', n: 2, of: 2, title: '-ing, and verbs that take both', text: 'Where we use **-ing**, and the few verbs that take *to* **or** *-ing*, sometimes with a different meaning.', words: ['enjoy swimming', 'by cooking', 'stop smoking', 'stop to buy'] },
      { type: 'tabs', anchor: 'xl-ing', kicker: 'Part 2 · -ing', title: 'Three places for -ing', intro: 'An *-ing* verb used like a noun is called a **gerund**. Tap a tab.',
        items: [
          { label: 'As the subject', icon: 'star', lead: 'An action as the subject. It takes a **singular** verb (Lesson 1).', blocks: [
            { type: 'list', items: ['**Swimming** **is** good exercise.', '**Eating** vegetables **is** healthy.', '**Living** abroad **is** exciting.'] }] },
          { label: 'After a preposition', icon: 'abc', lead: 'After *in, on, of, for, by, with, without, before, after …*, use a noun or *-ing*.', blocks: [
            { type: 'table', head: ['Preposition', 'Example'], rows: [
              ['**by**', 'You save money **by cooking** at home.'],
              ['**without**', 'She left **without saying** goodbye.'],
              ['**in**', 'I’m interested **in learning** Japanese.'],
              ['**before**', 'Wash your hands **before eating**.']] },
            { type: 'folds', items: [
              { title: 'Watch out: sometimes to is a preposition', icon: 'warn', sub: 'then it takes -ing', blocks: [
                { type: 'text', text: '*I look forward **to seeing** you.* / *I’m used **to getting up** early.*' },
                { type: 'chips', groups: [{ items: ['look forward to', 'be used to', 'get used to', 'the key to', 'a solution to', 'contribute to', 'be committed to', 'in addition to'] }] }] }] }] },
          { label: 'After some verbs', icon: 'repeat', lead: 'These verbs are always followed by *-ing*: *I **enjoy walking**.* / *She **suggested taking** the train.*', blocks: [
            { type: 'chips', groups: [{ items: ['enjoy', 'avoid', 'finish', 'suggest', 'recommend', 'consider', 'mind', 'dislike', 'can’t stand', 'feel like', 'keep', 'practise', 'spend (time) …', 'be worth'] }] }] }] },

      { type: 'tabs', anchor: 'xl-both', kicker: 'Part 2 · Both', title: 'Verbs that take both', intro: 'Some verbs take *to* or *-ing*. Sometimes the meaning stays the same; sometimes it changes.',
        items: [
          { label: 'Same meaning', icon: 'ok', blocks: [
            { type: 'table', head: ['Verbs', 'with -ing', '= with to + verb'], rows: [
              ['**like, love, hate, prefer**', 'I like **swimming**.', 'I like **to swim**.'],
              ['**begin, start, continue**', 'It started **raining**.', 'It started **to rain**.']] }] },
          { label: 'Different meaning', icon: 'warn', blocks: [
            { type: 'table', head: ['with -ing', 'with to + verb'], rows: [
              ['I **stopped** **smoking**. (I don’t smoke now.)', 'I **stopped** **to buy** a coffee. (I stopped walking so I could buy one.)'],
              ['I **remember** **meeting** her. (a memory)', '**Remember** **to lock** the door. (Don’t forget.)'],
              ['I’ll never **forget** **seeing** the sea. (a memory)', 'I **forgot** **to call** you. (I didn’t do it.)'],
              ['**Try** **drinking** warm milk. (an experiment)', 'I **tried** **to open** the jar. (it was hard)']] }] },
          { label: 'see, hear, watch', icon: 'eye', lead: 'Two patterns after *see, hear, watch* + person.', blocks: [
            { type: 'table', head: ['+ -ing: part of the action', '+ base form: the whole action'], rows: [
              ['I saw my friend **crossing** the road.', 'I saw my friend **cross** the road.'],
              ['I heard them **shouting**.', 'I heard them **shout** my name.']] }] },
          { label: 'need', icon: 'tip', blocks: [
            { type: 'table', head: ['Pattern', 'Meaning', 'Example'], rows: [
              ['**need to** + verb', 'I will do it', 'I **need to paint** my room.'],
              ['**need** + -ing', 'someone must do it', 'My room **needs painting**.']] }] }] },
      { type: 'examples', title: 'Fix the mistake', intro: 'Think, then tap.', hide: true, qLabel: 'Wrong', aLabel: 'Right',
        items: [
          { q: 'I suggest ~~to take~~ the bus.', a: 'I suggest **taking** the bus.', why: '*suggest* + *-ing*' },
          { q: 'I’m looking forward to ~~hear~~ from you.', a: 'I’m looking forward to **hearing** from you.', why: '*to* is a preposition here.' },
          { q: 'My parents let me ~~to go~~.', a: 'My parents let me **go**.', why: '*let* + person + base form' },
          { q: 'I went there ~~for buy~~ food.', a: 'I went there **to buy** food.', why: 'purpose: *to* + verb' }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Part 2 · Exercise', title: '-ing or to + verb?', intro: 'Use Part 2.',
        items: [
          { id: 'ieb2w7d5-e2', title: 'Write the verb', kind: 'Gap fill', tip: 'Write the verb in brackets as **-ing** or **to + verb**.',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d5-e2-q1', from: 1, layout: 'sentences', instruction: 'Write the correct form of the verb in brackets.', max: 2,
              text: 'I enjoy [[cooking]] (cook) for my friends.\n[[Learning]] (learn) a language takes time.\nI’m looking forward to [[seeing]] (see) you.\nWe avoided [[driving]] (drive) in the city centre.\nShe is used to [[living]] (live) alone.\nI hope [[to visit]] (visit) Tasmania next year.\nYou can save money by [[cooking]] (cook) at home.\nI forgot [[to send]] (send) the email, so I sent it this morning.\nHe stopped [[smoking]] (smoke) two years ago and feels much better.\nThe key to [[improving]] (improve) your writing is practice.' }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*I suggest to take the bus* is correct.', answer: false, why: '*suggest* + *-ing*: *I suggest **taking** the bus.*' },
          { s: '*My manager made me work on Saturday* is correct.', answer: true, why: '*make* + person + base form.' },
          { s: '*I look forward to hear from you* is correct.', answer: false, why: '*to* is a preposition here: *to **hearing***.' },
          { s: '*I stopped to drink coffee* means I don’t drink coffee any more.', answer: false, why: 'That is *I stopped **drinking** coffee*. *stopped to drink* = I stopped what I was doing so that I could drink coffee.' }] },
      { type: 'recap', title: 'Remember',
        items: ['Most verbs: **to + verb** (*want, decide, hope, plan*), also for **purpose**.', '**let, make, had better, would rather, used to** + base form.', '**-ing**: as the subject, after a preposition, after *enjoy, avoid, suggest …*', '*look forward to, be used to, the key to* + **-ing**.', '*stop, remember, forget, regret, try*: **-ing** and **to** have different meanings.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '05', minutes: 60, tone: 'amber', art: 'critical',
    title: 'Verb patterns', subtitle: 'to do, do or doing?',
    outcome: 'Choose to + verb, the base form or -ing after common verbs, adjectives and prepositions.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 60, grouping: 'Alone', title: 'Verb patterns', goal: 'Read each step and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'Verb patterns.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
