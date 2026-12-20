/* IELTS · Grammar · Learn · Lesson 11 — Inversion.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("INVERSION", the negative
   adverbs, "Not only + sentence (question form)", the conditional "REDUCTION" (Were I you, Had I known, Should you see),
   and "Agreeing" (So do I / Neither can I)). A lesson of its own, as the teacher asked; Lesson 4 (Connectors) and
   Lesson 7 (Conditionals) link here. The notes' short story is kept, slightly edited, as a reading with the inversions
   highlighted. Layout: steps, a before/after table, cards for the negative words, a fix-the-mistake block, tabs for
   were / had / should, short dialogues for So do I, the story and a try-it. "Barely could she pass the exam" and "Little can I speak Arabic" are not used (they are not natural).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d11', week: 7, day: 11, sheet: true, illus: 'arts',
  title: 'Inversion',
  duration: 'About 45 minutes',
  journey: 'Never have I seen …, Not only is it …, Had I known …: when the sentence starts with certain words, the verb comes before the subject, like in a question.',
  finish: { title: 'Next', text: 'Strong adjectives' },
  learn: {
    tags: ['Grammar', 'Formal English'],
    jump: [['xl-how', 'How it works', 'repeat'], ['xl-neg', 'Negative words', 'warn'], ['xl-ex1', 'Exercise 1', 'pen'], ['xl-if', 'Without if', 'signpost'], ['xl-so', 'So do I', 'speak'], ['xl-ex2', 'Exercise 2', 'pen'], ['xl-story', 'A short story', 'book'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'When a sentence **starts** with a negative word (*Never, Rarely, Not only …*), use the **question form**: the auxiliary verb comes before the subject. End with a **full stop**, not a question mark.', sub: 'It is formal and strong. Use one or two in an essay or in Speaking Part 3, not in every sentence.' },
      { type: 'steps', anchor: 'xl-how', kicker: 'How it works', title: 'Make an inversion in three steps',
        items: [
          { t: 'Put the negative word first.', d: 'I have ==never== seen snow. → ==Never== …' },
          { t: 'Find the auxiliary and put it next.', d: ['*be, can, will, should, have* → move it: *Never ==have== …*', 'No auxiliary? Add ==do / does / did==: *He never calls.* → *Never ==does== he call.*'] },
          { t: 'Then the subject and the rest. Full stop.', d: '*Never ==have I== seen snow.*' }] },
      { type: 'table', title: 'Before and after', wide: true,
        head: ['Normal sentence', 'With inversion'],
        rows: [
          ['He ==never calls== me.', 'Never ==does he call== me.'],
          ['I ==have never seen== snow.', 'Never ==have I seen== snow.'],
          ['I can ==rarely== sleep late.', 'Rarely ==can I== sleep late.'],
          ['The flat ==is== small, and it is dark.', 'Not only ==is it== small, but it is also dark.']] },

      { type: 'cards', anchor: 'xl-neg', kicker: 'Step 1 · Negative words', title: 'Words that start an inversion', cols: 2,
        items: [
          { icon: 'no', t: '==Never== (before)', d: 'Never ==have I eaten== sushi.' },
          { icon: 'clock', t: '==Rarely / Seldom / Hardly ever==', d: 'Rarely ==do I eat== fast food.' },
          { icon: 'eye', t: '==Little== (= not at all)', d: 'Little ==did he know== the truth.' },
          { icon: 'star', t: '==Not only … but also==', d: 'Not only ==is it== cheap, but it is also fast.' },
          { icon: 'warn', t: '==On no account / Under no circumstances==', d: 'Under no circumstances ==will I give== up.' },
          { icon: 'signpost', t: '==Not until / Only when==', d: 'Only when I got home ==did I see== the message.' }] },
      { type: 'note', tone: 'tip', title: 'Not until and Only when', text: 'The inversion comes in the **second** part, after the clause: *Not until I moved to Sydney **did I start** surfing.*' },
      { type: 'examples', title: 'Fix the mistake', intro: 'Each sentence has one mistake. Think, then tap to check.', hide: true, qLabel: 'Wrong', aLabel: 'Right',
        items: [
          { q: '~~Never I have~~ been to Paris.', a: 'Never ==have I== been to Paris.', why: 'Question form after *Never*.' },
          { q: 'Rarely ~~she goes~~ out at night.', a: 'Rarely ==does she go== out at night.', why: 'No auxiliary, so add *does*.' },
          { q: 'Never have I seen such a big dog~~?~~', a: 'Never have I seen such a big dog==.==', why: 'It is a statement: full stop.' }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Exercise 1', title: 'Make the inversion', intro: 'Step 1.',
        items: [
          { id: 'ieb2w7d11-e1', title: 'Write the auxiliary and the subject', kind: 'Gap fill', tip: 'Write **two words**: the auxiliary verb (*do, does, did, can, have …*) and the subject.',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d11-e1-q1', from: 1, layout: 'sentences', instruction: 'Complete each sentence. Write **TWO WORDS**.', max: 2,
              text: '(He has never told a lie.) Never [[has he]] told a lie.\n(I rarely eat fast food.) Rarely [[do I]] eat fast food.\n(She seldom goes out at night.) Seldom [[does she]] go out at night.\n(You should not open this door.) On no account [[should you]] open this door.\n(I will not give up.) Under no circumstances [[will I]] give up.\n(We didn’t know the truth.) Little [[did we]] know the truth.\n(The city is crowded, and it is expensive.) Not only [[is it]] crowded, but it is also expensive.' }] }] },

      { type: 'tabs', anchor: 'xl-if', kicker: 'Step 2 · Without if', title: 'Conditionals without if (formal)', intro: 'Take out *if* and put *were*, *had* or *should* first. (Conditionals are in [Lesson 7](#/ieb2w7d7).)',
        items: [
          { label: 'Were', icon: 'signpost', lead: '*If I were …* → ==Were I== …', blocks: [
            { type: 'list', items: ['If I were you, I would call her. → ==Were I== you, I would call her.', 'If I were rich, I would travel. → ==Were I== rich, I would travel.'] }] },
          { label: 'Had', icon: 'clock', lead: '*If I had + past participle* → ==Had I== …', blocks: [
            { type: 'list', items: ['If I had known, I would have helped. → ==Had I== known, I would have helped.', 'If we had left early, we would have caught the bus. → ==Had we== left early, …'] }] },
          { label: 'Should', icon: 'info', lead: '*If you should …* → ==Should you== …', blocks: [
            { type: 'list', items: ['If you should see Tom, say hello. → ==Should you== see Tom, say hello.', 'If you should need help, call me. → ==Should you== need help, call me.'] }] }] },
      { type: 'note', tone: 'warn', title: 'Only were, had and should', text: '~~Did I know~~ the answer, I would tell you. → *If I knew* the answer, I would tell you.' },

      { type: 'spot', anchor: 'xl-so', kicker: 'Step 3 · Agreeing', title: 'So do I, Neither can I', intro: 'In conversation, *So* (after a positive sentence) and *Neither* (after a negative one) also take the question form. Choose B’s answer.',
        items: [
          { lines: [['A', 'I love pizza.'], ['B', '…']], q: 'What does B say to agree?', options: ['So do I.', 'So I do.', 'Neither do I.'], answer: 0, why: 'positive sentence → *So* + *do* + *I*' },
          { lines: [['A', 'I’m really tired today.'], ['B', '…']], q: 'What does B say to agree?', options: ['So do I.', 'So am I.', 'Neither am I.'], answer: 1, why: 'A used *am*, so B uses *am*.' },
          { lines: [['A', 'I can’t swim.'], ['B', '…']], q: 'What does B say to agree?', options: ['So can I.', 'Neither can I.', 'Neither I can.'], answer: 1, why: 'negative sentence → *Neither* + *can* + *I*' }] },
      { type: 'table', title: 'The two ways to agree', wide: true,
        head: ['A says', 'B agrees', 'Or'],
        rows: [
          ['I like tea.', '==So do I==.', 'I do too.'],
          ['I’m hungry.', '==So am I==.', 'I am too.'],
          ['I can’t drive.', '==Neither can I==.', 'I can’t either.'],
          ['I didn’t like it.', '==Neither did I==.', 'I didn’t either.']],
        foot: 'In writing: *Children love these games, and **so do** their parents.*' },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Exercise 2', title: 'Without if, and agreeing', intro: 'Steps 2 and 3.',
        items: [
          { id: 'ieb2w7d11-e2', title: 'Choose the correct form', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d11-e2-q1', from: 1, instruction: 'Choose the correct answer.',
              items: [
                { q: '___ you, I would apply for the job.', options: ['Was I', 'Were I', 'If I was'], answer: 'B', why: '*If I were you* → *Were I you*' },
                { q: '___ I studied harder, I would have passed.', options: ['Had', 'Did', 'Should'], answer: 'A', why: '*If I had studied* → *Had I studied*' },
                { q: '___ you need any help, please call me.', options: ['Had', 'Should', 'Were'], answer: 'B', why: '*If you should need* → *Should you need*' },
                { q: 'A: I love the beach. B: ___', options: ['So I do.', 'So do I.', 'Neither do I.'], answer: 'B', why: 'agreeing with a positive sentence: *So do I*' },
                { q: 'A: I haven’t finished my essay. B: ___', options: ['Neither have I.', 'So have I.', 'Neither I have.'], answer: 'A', why: 'agreeing with a negative sentence: *Neither have I*' },
                { q: 'Never ___ such a busy airport.', options: ['I have seen', 'have I seen', 'I saw'], answer: 'B', why: 'question form after *Never*' }] }] }] },

      { type: 'model', anchor: 'xl-story', kicker: 'Read', title: 'A short story with inversion', label: 'Inversion in a story', intro: 'Find the six inversions (highlighted).',
        text: '==Rarely had he felt== so nervous. ==Never before had he felt== such a connection, until their eyes met across the room. ==Little did he know== that she would become his wife. ==On no account could he forget== their first conversation. ==Not only was she== kind, but she was also very funny. ==Had he not gone== to that party, he would never have met her.',
        notes: ['*Rarely had he*, *Never before had he*: question form after a negative word.', '*Had he not gone* = *If he had not gone* (Step 2).'] },
      { type: 'reveal', title: 'Try it', intro: 'Make each sentence start with the word in brackets. Then tap to check.',
        items: [
          { q: 'I have never felt so happy. (*Never*)', a: 'Never ==have I felt== so happy.' },
          { q: 'We rarely see our cousins. (*Rarely*)', a: 'Rarely ==do we see== our cousins.' },
          { q: 'If I had known, I would have come. (*Had*)', a: '==Had I known==, I would have come.' }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*Never I have eaten kangaroo* is correct.', answer: false, why: '*Never **have I** eaten kangaroo.*' },
          { s: 'A sentence with inversion ends with a question mark.', answer: false, why: 'It is a statement: a full stop.' },
          { s: '*Had I known* means *If I had known*.', answer: true, why: 'a conditional without *if*' },
          { s: '*Not only does he work, but he also studies* is correct.', answer: true, why: '*does he*: question form after *Not only*' }] },
      { type: 'recap', title: 'Remember',
        items: ['Starts with *Never, Rarely, Seldom, Little, Not only, On no account, Under no circumstances* → **question form**.', 'No auxiliary? Add **do / does / did**.', 'Full stop, not a question mark.', 'Without *if*: **Were I** …, **Had I** …, **Should you** …', 'Agreeing: **So do I**, **Neither can I**.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '11', minutes: 45, tone: 'amber', art: 'critical',
    title: 'Inversion', subtitle: 'Never have I …, Not only is it …, Had I known …',
    outcome: 'Use inversion after negative words, in conditionals without if, and when agreeing.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 45, grouping: 'Alone', title: 'Inversion', goal: 'Read each step and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'Inversion.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
