/* IELTS · Grammar · Learn · Lesson 5 — Verb patterns.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("VERB PATTERNS", the gerund
   after prepositions, "to" as a preposition, and "see / hear / watch + do or doing"). Order: to + verb → base form → -ing
   → verbs that take both, with a short exercise after each pair of steps. Tools: tabs with word chips and column cards,
   a reveal, a fold for "to" as a preposition, two comparison tables, fix-the-mistake cards. Persian notes left out; some examples rewritten
   (e.g. "For reaching my goals, nothing can stop me" is not good English and is not used).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d5', week: 7, day: 5, sheet: true, illus: 'people',
  title: 'Verb patterns',
  duration: 'About 60 minutes',
  journey: 'When a verb is followed by to + verb (to study), the base form (study) or -ing (studying), and the few verbs whose meaning changes.',
  finish: { title: 'Next', text: 'The passive' },
  learn: {
    tags: ['Grammar', 'to do or doing?'],
    jump: [['xl-to', 'to + verb', 'signpost'], ['xl-base', 'Base form', 'abc'], ['xl-ex1', 'Exercise 1', 'pen'], ['xl-ing', '-ing', 'repeat'], ['xl-both', 'Both', 'eye'], ['xl-ex2', 'Exercise 2', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'cards', kicker: 'Three patterns', title: 'After a verb, the next verb takes one of three forms', cols: 3,
        items: [
          { icon: 'signpost', t: 'to + verb', d: 'I want ==to study==.' },
          { icon: 'abc', t: 'base form', d: 'He didn’t let me ==go==.' },
          { icon: 'repeat', t: '-ing', d: 'I enjoy ==going== to the beach.' }] },

      { type: 'tabs', anchor: 'xl-to', kicker: 'Step 1 · to + verb', title: 'to + verb: the most common pattern', intro: 'Most verbs that take another verb use *to*. Tap a tab.',
        items: [
          { label: 'Verb + to', icon: 'signpost', lead: '*I ==want to study== medicine.* / *I ==decided to stay==.*', blocks: [
            { type: 'chips', groups: [{ label: 'Common verbs', items: ['want', 'need', 'hope', 'plan', 'decide', 'agree', 'refuse', 'promise', 'learn', 'manage', 'afford', 'seem'] }] }] },
          { label: 'Verb + person + to', icon: 'people', lead: '*I ==want you to help== me.* / *Mum ==told me to wait==.*', blocks: [
            { type: 'chips', groups: [{ label: 'Common verbs', items: ['want', 'ask', 'tell', 'allow', 'encourage', 'advise', 'expect', 'persuade'] }] }] },
          { label: 'Purpose', icon: 'target', lead: '*to* + verb also says **why**.', blocks: [
            { type: 'cards', cols: 2, items: [
              { icon: 'target', t: 'Why are you studying English?', d: 'I’m studying English ==to go== to university.' },
              { icon: 'target', t: 'Why did you buy a sandwich?', d: 'I bought it ==to eat== on the train.' }] }] },
          { label: 'It is + adjective', icon: 'star', lead: 'It is + adjective + (for someone) + to + verb. Very useful in Writing Task 2.', blocks: [
            { type: 'cards', cols: 2, items: [
              { icon: 'star', t: 'It is hard …', d: 'It is ==hard== (for me) ==to wake up== early.' },
              { icon: 'star', t: 'It is important …', d: 'It is ==important== ==to exercise== every day.' }] }] }] },
      { type: 'cards', anchor: 'xl-base', kicker: 'Step 2 · Base form', title: 'The base form (no to) after these words', cols: 3,
        items: [
          { icon: 'ok', t: 'let sb + verb (allow)', d: 'Dad ==lets me drive== his car.' },
          { icon: 'warn', t: 'make sb + verb (force)', d: 'My boss ==made me stay== late.' },
          { icon: 'clock', t: 'used to + verb (past)', d: 'I ==used to play== football.' },
          { icon: 'star', t: 'would rather (prefer)', d: 'I’==d rather stay== home.' },
          { icon: 'tip', t: 'had better (advice)', d: 'You’==d better hurry==.' },
          { icon: 'abc', t: 'can, should, must …', d: 'You ==should rest==.' }] },
      { type: 'note', tone: 'tip', title: 'had better or it is better to?', text: '*had better* is for a person: *You**’d better** study.* For a general idea: *It is better **to** study a little every day.*' },
      { type: 'reveal', title: 'Try it', intro: 'to + verb or the base form? Tap.',
        items: [
          { q: 'My teacher made me ___ (write) it again.', a: '**write**: *make* + person + base form' },
          { q: 'I hope ___ (see) you soon.', a: '**to see**: *hope* + to + verb' },
          { q: 'Can you help me ___ (carry) this?', a: '**carry** or **to carry**: both are correct after *help*.' }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Exercise 1', title: 'to + verb or the base form?', intro: 'Steps 1 and 2.',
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

      { type: 'tabs', anchor: 'xl-ing', kicker: 'Step 3 · -ing', title: 'Three places for -ing', intro: 'An *-ing* verb used like a noun is called a **gerund**. Tap a tab.',
        items: [
          { label: 'As the subject', icon: 'star', lead: 'An action as the subject. It takes a **singular** verb (Lesson 1).', blocks: [
            { type: 'cards', cols: 3, items: [
              { icon: 'star', t: 'Swimming', d: '==Swimming== ==is== good exercise.' },
              { icon: 'star', t: 'Eating', d: '==Eating== vegetables ==is== healthy.' },
              { icon: 'star', t: 'Living', d: '==Living== abroad ==is== exciting.' }] }] },
          { label: 'After a preposition', icon: 'abc', lead: 'After *in, on, of, for, by, with, without, before, after …*, use a noun or *-ing*.', blocks: [
            { type: 'cards', cols: 2, items: [
              { icon: 'abc', t: 'by', d: 'You save money ==by cooking== at home.' },
              { icon: 'abc', t: 'without', d: 'She left ==without saying== goodbye.' },
              { icon: 'abc', t: 'in', d: 'I’m interested ==in learning== Japanese.' },
              { icon: 'abc', t: 'before', d: 'Wash your hands ==before eating==.' }] },
            { type: 'folds', items: [
              { title: 'Watch out: sometimes to is a preposition', icon: 'warn', sub: 'then it takes -ing', blocks: [
                { type: 'text', text: '*I look forward **to ==seeing==** you.* / *I’m used **to ==getting up==** early.*' },
                { type: 'chips', groups: [{ items: ['look forward to', 'be used to', 'get used to', 'the key to', 'a solution to', 'contribute to', 'be committed to', 'in addition to'] }] }] }] }] },
          { label: 'After some verbs', icon: 'repeat', lead: 'These verbs are always followed by *-ing*: *I ==enjoy walking==.* / *She ==suggested taking== the train.*', blocks: [
            { type: 'chips', groups: [{ items: ['enjoy', 'avoid', 'finish', 'suggest', 'recommend', 'consider', 'mind', 'dislike', 'can’t stand', 'feel like', 'keep', 'practise', 'spend (time) …', 'be worth'] }] }] }] },

      { type: 'tabs', anchor: 'xl-both', kicker: 'Step 4 · Both', title: 'Verbs that take both', intro: 'Some verbs take *to* or *-ing*. Sometimes the meaning stays the same; sometimes it changes.',
        items: [
          { label: 'Same meaning', icon: 'ok', blocks: [
            { type: 'cards', cols: 2, items: [
              { icon: 'ok', t: 'like, love, hate, prefer', d: 'I like ==swimming==. = I like ==to swim==.' },
              { icon: 'ok', t: 'begin, start, continue', d: 'It started ==raining==. = It started ==to rain==.' }] }] },
          { label: 'Different meaning', icon: 'warn', blocks: [
            { type: 'table', head: ['with -ing', 'with to + verb'], rows: [
              ['I **stopped** ==smoking==. (I don’t smoke now.)', 'I **stopped** ==to buy== a coffee. (I stopped walking so I could buy one.)'],
              ['I **remember** ==meeting== her. (a memory)', '**Remember** ==to lock== the door. (Don’t forget.)'],
              ['I’ll never **forget** ==seeing== the sea. (a memory)', 'I **forgot** ==to call== you. (I didn’t do it.)'],
              ['**Try** ==drinking== warm milk. (an experiment)', 'I **tried** ==to open== the jar. (it was hard)']] }] },
          { label: 'see, hear, watch', icon: 'eye', lead: 'Two patterns after *see, hear, watch* + person.', blocks: [
            { type: 'table', head: ['+ -ing: part of the action', '+ base form: the whole action'], rows: [
              ['I saw my friend ==crossing== the road.', 'I saw my friend ==cross== the road.'],
              ['I heard them ==shouting==.', 'I heard them ==shout== my name.']] }] },
          { label: 'need', icon: 'tip', blocks: [
            { type: 'cards', cols: 2, items: [
              { icon: 'people', t: 'I will do it', d: 'I ==need to paint== my room.' },
              { icon: 'book', t: 'Someone must do it', d: 'My room ==needs painting==.' }] }] }] },
      { type: 'examples', title: 'Fix the mistake', intro: 'Think, then tap.', hide: true, qLabel: 'Wrong', aLabel: 'Right',
        items: [
          { q: 'I suggest ~~to take~~ the bus.', a: 'I suggest **taking** the bus.', why: '*suggest* + *-ing*' },
          { q: 'I’m looking forward to ~~hear~~ from you.', a: 'I’m looking forward to **hearing** from you.', why: '*to* is a preposition here.' },
          { q: 'My parents let me ~~to go~~.', a: 'My parents let me **go**.', why: '*let* + person + base form' },
          { q: 'I went there ~~for buy~~ food.', a: 'I went there **to buy** food.', why: 'purpose: *to* + verb' }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Exercise 2', title: '-ing or to + verb?', intro: 'Steps 3 and 4.',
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
