/* IELTS · Grammar · Learn · Lesson 14 — too, enough, so and as … as (+ exclamations).
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("Too", "Enough", "So",
   "As … as", "Exclamations"). Persian notes left out; the notes' Tehran examples are rewritten with other cities.
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d14', week: 7, day: 14, sheet: true, illus: 'sport',
  title: 'too, enough and as … as',
  duration: 'About 50 minutes',
  journey: 'Too hot, warm enough, as big as and What a day! Short patterns that make your speaking and writing more natural.',
  finish: { title: 'Next', text: 'Tense agreement' },
  learn: {
    tags: ['Grammar', 'Comparison'],
    jump: [['xl-too', 'too', 'warn'], ['xl-eno', 'enough', 'ok'], ['xl-ex1', 'Exercise 1', 'pen'], ['xl-as', 'as … as', 'repeat'], ['xl-ex2', 'Exercise 2', 'pen'], ['xl-exc', 'Exclamations', 'star'], ['xl-ex3', 'Exercise 3', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: '**too** = more than you want (a problem). **enough** = the right amount. **as … as** = the same.', sub: '*The coffee is **too** hot to drink. / The coffee is warm **enough** to drink. / Tea is **as** popular **as** coffee here.*' },
      { type: 'table', anchor: 'xl-too', kicker: 'Step 1 · too', title: 'too: more than you want', wide: true,
        head: ['Pattern', 'Example'],
        rows: [
          ['==too== + adjective / adverb', 'This bag is ==too heavy==. / He speaks ==too fast==.'],
          ['==too== + adjective + ==to== + verb', 'The box is ==too heavy to carry==. / She was ==too tired to study==.'],
          ['==too== + adjective + ==for== + someone + ==to== + verb', 'The test was ==too difficult for me to finish== in time.'],
          ['==too many== + plural noun', 'There are ==too many cars== in the city centre.'],
          ['==too much== + uncountable noun', 'I spend ==too much time== on my phone.']],
        foot: '**too** and **very** are different: *It is **very** hot, but we can go out.* / *It is **too** hot to go out.* (we can’t)' },
      { type: 'note', tone: 'tip', title: 'so … that', text: 'A similar pattern: **so** + adjective + **that** + sentence. *The box was **so heavy that** I couldn’t carry it.* / *There were **so many** people **that** we left.* More in [Lesson 8](#/ieb2w7d8).' },
      { type: 'table', anchor: 'xl-eno', kicker: 'Step 2 · enough', title: 'enough: the right amount', wide: true,
        head: ['Pattern', 'Example'],
        rows: [
          ['adjective / adverb + ==enough==', 'Is the room ==big enough==? / He didn’t run ==fast enough==.'],
          ['adjective + ==enough== + ==to== + verb', 'She is ==old enough to drive==.'],
          ['==enough== + noun', 'We don’t have ==enough money== / ==enough chairs==.'],
          ['==not== + adjective + ==enough== (= too …)', 'The room is ==not big enough==. = The room is ==too small==.']],
        foot: 'Word order: **enough comes after** an adjective (~~enough big~~ → *big enough*) and **before** a noun (*enough time*).' },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Exercise 1', title: 'too or enough?', intro: 'Steps 1 and 2.',
        items: [
          { id: 'ieb2w7d14-e1', title: 'Choose the answer', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d14-e1-q1', from: 1, instruction: 'Choose the correct option.',
              items: [
                { q: 'I can’t drink this tea. It’s ___ hot.', options: ['too', 'enough', 'very much'], answer: 'A', why: 'more than you want: *too*' },
                { q: 'He isn’t ___ to join the team.', options: ['enough tall', 'tall enough', 'too tall'], answer: 'B', why: 'adjective + *enough*' },
                { q: 'There is ___ traffic in the city in the morning.', options: ['too many', 'too much', 'enough many'], answer: 'B', why: '*traffic* is uncountable' },
                { q: 'Do we have ___ for everyone?', options: ['enough food', 'food enough', 'too food'], answer: 'A', why: '*enough* + noun' },
                { q: 'The film was ___ boring that I fell asleep.', options: ['too', 'so', 'enough'], answer: 'B', why: '*so* + adjective + *that*' },
                { q: 'There are ___ students in this class. We need a bigger room.', options: ['too much', 'too many', 'enough'], answer: 'B', why: '*students* is plural' }] }] }] },

      { type: 'table', anchor: 'xl-as', kicker: 'Step 3 · as … as', title: 'Saying two things are the same', wide: true,
        head: ['Pattern', 'Example'],
        rows: [
          ['==as== + adjective + ==as==', 'Melbourne is ==as expensive as== Sydney.'],
          ['==as== + adverb + ==as==', 'She speaks English ==as fluently as== her teacher.'],
          ['==not as== … ==as== (= less)', 'Trains are ==not as fast as== planes. (= planes are faster)'],
          ['==as much / many== + noun + ==as==', 'I don’t earn ==as much money as== my brother.'],
          ['number + ==times as== … ==as==', 'Sydney is about ==eight times as big as== Canberra.'],
          ['==the same== + noun + ==as==', 'My phone is ==the same price as== yours.']],
        foot: 'Not *as … than*: ~~as big than~~ → *as big **as***.' },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Exercise 2', title: 'as … as', intro: 'Step 3.',
        items: [
          { id: 'ieb2w7d14-e2', title: 'Write the word', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d14-e2-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE** word in each gap.', max: 1,
              text: 'My sister is as tall [[as]] my father.\nThe bus is not as fast [[as]] the train.\nThis laptop is three [[times]] as expensive as that one.\nI don’t have as [[much]] free time as I did last year.\nThere aren’t as [[many]] tourists in winter as in summer.\nHer bag is the [[same]] colour as mine.' }] }] },

      { type: 'tabs', anchor: 'xl-exc', kicker: 'Step 4 · Exclamations', title: 'How … ! and What … !', intro: 'Use these to show strong feelings. Note the word order: subject + verb at the **end**, not a question.',
        items: [
          { label: 'How', icon: 'star', lead: '**How** + adjective / adverb (+ subject + verb)!', blocks: [
            { type: 'table', head: ['Example', 'Note'], rows: [
              ['==How pleasant== it is today!', 'adjective'],
              ['==How beautiful== this beach is!', 'adjective'],
              ['==How carefully== he drives!', 'adverb'],
              ['==How kind== of you!', 'a short form']] }] },
          { label: 'What', icon: 'star', lead: '**What** + (a / an) + (adjective) + noun (+ subject + verb)!', blocks: [
            { type: 'table', head: ['Example', 'Note'], rows: [
              ['==What a day== it is!', 'singular: *a*'],
              ['==What an amazing view==!', 'singular: *an*'],
              ['==What nice weather==!', 'uncountable: no *a*'],
              ['==What useful books== they have!', 'plural: no *a*']] }] }] },

      { type: 'exercises', anchor: 'xl-ex3', kicker: 'Exercise 3', title: 'How or What?', intro: 'Step 4.',
        items: [
          { id: 'ieb2w7d14-e3', title: 'Write the word', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d14-e3-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE OR TWO** words: *How*, *What*, *What a* or *What an*.', max: 2,
              text: '[[How]] fast she runs!\n[[What a]] lovely house you have!\n[[What]] terrible weather!\n[[How]] delicious this soup is!\n[[What an]] interesting idea!\n[[What]] beautiful flowers!' }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*She is enough old to vote* is correct.', answer: false, why: '*She is **old enough** to vote.*' },
          { s: '*It’s too cold to swim* means we can’t swim.', answer: true, why: '*too* shows a problem.' },
          { s: '*Paris is as beautiful than Rome* is correct.', answer: false, why: '*as beautiful **as***' },
          { s: '*What a nice weather!* is correct.', answer: false, why: '*weather* is uncountable: *What nice weather!*' }] },
      { type: 'recap', title: 'Remember',
        items: ['**too** + adjective (+ to verb): a problem.', '**too many** + plural; **too much** + uncountable.', 'adjective + **enough**; **enough** + noun.', '**as** … **as** = the same; **not as** … **as** = less.', '**How** + adjective! / **What (a)** + noun!'] }
    ]
  },
  sections: [{
    id: 'learn', number: '14', minutes: 50, tone: 'amber', art: 'critical',
    title: 'too, enough and as … as', subtitle: 'Too hot, warm enough, as big as',
    outcome: 'Use too, enough, as … as and exclamations correctly.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 50, grouping: 'Alone', title: 'too, enough and as … as', goal: 'Read each step and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'too, enough and as … as.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
