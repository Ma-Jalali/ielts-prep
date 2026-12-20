/* IELTS · Grammar · Learn · Lesson 11 — Inversion.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("INVERSION", the negative
   adverbs, "Not only + sentence (question form)", the conditional "REDUCTION" (Were I you, Had I known, Should you see),
   and "Agreeing" (So do I / Neither can I)). A lesson of its own, as the teacher asked; Lesson 4 (Connectors) and
   Lesson 7 (Conditionals) link here. The notes' short story is kept, slightly edited, as a reading with the inversions
   highlighted. "Barely could she pass the exam" and "Little can I speak Arabic" are not used (they are not natural).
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
      { type: 'key', anchor: 'xl-how', title: 'The big idea', text: 'When a sentence **starts** with a negative or limiting word (*Never, Rarely, Not only …*), use the **question form**: the auxiliary verb comes before the subject. But end with a **full stop**, not a question mark.', sub: 'It is formal and emphatic. Use one or two in an essay or in Speaking Part 3 to show a range of structures, not in every sentence.' },
      { type: 'table', kicker: 'How it works', title: 'Make the question form', wide: true,
        head: ['Normal sentence', 'With inversion', 'How'],
        rows: [
          ['He ==never listens== to me.', 'Never ==does he listen== to me.', 'no auxiliary → add *do / does / did*'],
          ['She can ==hardly ever== wake up early.', 'Hardly ever ==can she== wake up early.', '*can, will, should* → move it before the subject'],
          ['I ==have never seen== such a beautiful beach.', 'Never ==have I seen== such a beautiful beach.', '*have / had* → move it'],
          ['It ==is== useful for adults, and it helps children.', 'Not only ==is it== useful for adults, but it also helps children.', '*be* → move it']] },

      { type: 'table', anchor: 'xl-neg', kicker: 'Step 1 · Negative words', title: 'Words that start an inversion', wide: true,
        head: ['Word', 'Example'],
        rows: [
          ['==Never== (before)', 'Never ==does he plan== for the future. / Never before ==had he felt== so happy.'],
          ['==Rarely==, ==Seldom==, ==Hardly ever==', 'I rarely have free time. → Rarely ==do I have== free time.'],
          ['==Little== (= not at all)', 'Little ==did he know== that she would become his wife.'],
          ['==Not only … but also==', 'Not only ==can families== help, but the government can also make plans.'],
          ['==On no account==', 'On no account ==should children== under ten be left alone at home.'],
          ['==Under no circumstances==', 'Under no circumstances ==will I give== up.'],
          ['==Not until==', 'Not until I moved to Sydney ==did I start== to enjoy the beach.'],
          ['==Only then==, ==Only when==', 'Only when I failed ==did I realise== how hard IELTS is.']],
        foot: 'With *Not until* and *Only when*, the inversion comes in the **second** part, after the clause.' },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Exercise 1', title: 'Make the inversion', intro: 'Step 1.',
        items: [
          { id: 'ieb2w7d11-e1', title: 'Write the auxiliary and the subject', kind: 'Gap fill', tip: 'Write **two words**: the auxiliary verb (*do, does, did, can, have …*) and the subject.',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d11-e1-q1', from: 1, layout: 'sentences', instruction: 'Complete each sentence. Write **TWO WORDS**.', max: 2,
              text: '(He has never told a lie.) Never [[has he]] told a lie.\n(I rarely eat fast food.) Rarely [[do I]] eat fast food.\n(She seldom goes out at night.) Seldom [[does she]] go out at night.\n(You should not open this door.) On no account [[should you]] open this door.\n(I will not give up.) Under no circumstances [[will I]] give up.\n(We didn’t know the truth.) Little [[did we]] know the truth.\n(The city is crowded, and it is expensive.) Not only [[is it]] crowded, but it is also expensive.' }] }] },

      { type: 'table', anchor: 'xl-if', kicker: 'Step 2 · Without if', title: 'Conditionals without if (formal)', wide: true,
        intro: 'Take out *if* and put *were*, *had* or *should* first. (Conditionals are in [Lesson 7](#/ieb2w7d7).)',
        head: ['With if', 'Without if'],
        rows: [
          ['If I were you, I would call the police.', '==Were I== you, I would call the police.'],
          ['If people were to eat fast food every day, obesity would rise.', '==Were people to== eat fast food every day, obesity would rise.'],
          ['If you should see John, give him my best wishes.', '==Should you== see John, give him my best wishes.'],
          ['If I had had breakfast, I wouldn’t be hungry now.', '==Had I== had breakfast, I wouldn’t be hungry now.'],
          ['If I had known, I would have helped.', '==Had I== known, I would have helped.']],
        foot: 'Only *were, had* and *should* can do this. ~~Did I know~~ is not possible.' },
      { type: 'table', anchor: 'xl-so', kicker: 'Step 3 · Agreeing', title: 'So do I, Neither can I',
        intro: 'In conversation, *So* and *Neither* also take the question form.',
        head: ['A says', 'B agrees', 'Or'],
        rows: [
          ['I like pizza.', '==So do I==.', 'I do too.'],
          ['I’m tired.', '==So am I==.', 'I am too.'],
          ['I can’t speak French.', '==Neither can I==.', 'I can’t either.'],
          ['I didn’t enjoy the film.', '==Neither did I==.', 'I didn’t either.']],
        foot: 'In writing: *Children are affected by these films, and **so are** their parents.*' },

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
        text: '==Rarely had he felt== such strong emotions. ==Never before had he felt== such a connection, until the moment their eyes met across the crowded room. ==Little did he know== then that she would become his whole world. ==On no account could he forget== their first conversation, ==for== he knew at once that she was his missing half. ==Not only was she== kind, but she was also brilliant. ==Had he not gone== to that party, he would never have met her.',
        notes: ['*Rarely had he*, *Never before had he*: question form after a negative word.', '*for* = because (Lesson 4).', '*Had he not gone* = *If he had not gone* (Step 2).'] },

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
