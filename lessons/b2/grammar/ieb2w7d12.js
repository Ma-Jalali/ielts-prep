/* IELTS · Grammar · Learn · Lesson 12 — Strong adjectives.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("Strong Adjectives", very /
   absolutely, fully / deeply / highly / bitterly / utterly + adjective). The table is longer than in the notes, with
   better example sentences, as the teacher asked. The two speaking prompts in the notes are left out. "fairly" is not
   taught with strong adjectives (it does not go with them); "really" is.
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d12', week: 7, day: 12, sheet: true, illus: 'mountain',
  title: 'Strong adjectives',
  duration: 'About 40 minutes',
  journey: 'Words like exhausted, delicious and essential, the words that go with them (absolutely, not very), and useful pairs such as highly recommended and bitterly cold.',
  finish: { title: 'Well done', text: 'You have finished all twelve grammar lessons.' },
  learn: {
    tags: ['Grammar', 'Vocabulary'],
    jump: [['xl-list', 'The list', 'list'], ['xl-very', 'very or absolutely?', 'warn'], ['xl-ex1', 'Exercise 1', 'pen'], ['xl-pairs', 'Useful pairs', 'star'], ['xl-ex2', 'Exercise 2', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'A **strong** (extreme) adjective already means *very*: *exhausted* = very tired, *delicious* = very tasty.', sub: 'Strong adjectives make your Speaking and Writing more precise and more interesting, which helps your Lexical Resource score.' },
      { type: 'table', anchor: 'xl-list', kicker: 'Step 1 · The list', title: 'Regular and strong adjectives', wide: true,
        head: ['Regular', 'Strong', 'Example'],
        rows: [
          ['good', '==excellent, fantastic, superb, wonderful, brilliant==', 'The food at the festival was ==absolutely fantastic==.'],
          ['bad', '==terrible, awful, dreadful==', 'The traffic on the M5 was ==terrible== this morning.'],
          ['big', '==huge, enormous, massive==', 'Sydney Harbour is ==enormous==.'],
          ['small', '==tiny==', 'My first flat was ==tiny==: one room and a kitchen.'],
          ['tired', '==exhausted==', 'After the night shift I was ==completely exhausted==.'],
          ['hungry', '==starving==', 'I didn’t have lunch, so I’m ==starving==.'],
          ['angry', '==furious==', 'My boss was ==furious== when I missed the meeting.'],
          ['funny', '==hilarious==', 'The comedy show was ==hilarious==.'],
          ['tasty', '==delicious==', 'This Korean barbecue is ==delicious==.'],
          ['cold / hot', '==freezing / boiling==', 'It’s ==freezing== in the Blue Mountains in July.'],
          ['scared', '==terrified==', 'I’m ==terrified== of spiders.'],
          ['surprised', '==amazed, astonished==', 'I was ==amazed== by how friendly people were.'],
          ['interesting', '==fascinating==', 'The museum was ==fascinating==.'],
          ['beautiful', '==stunning, gorgeous==', 'The view from the bridge is ==stunning==.'],
          ['crowded', '==packed==', 'The train was ==packed== this morning.'],
          ['happy / sad', '==delighted, thrilled / devastated==', 'She was ==thrilled== with her band score.'],
          ['important', '==essential, vital, crucial==', 'Sleep is ==essential== for good health.'],
          ['difficult', '==impossible==', 'It is ==virtually impossible== to find parking in the city.']] },

      { type: 'table', anchor: 'xl-very', kicker: 'Step 2 · very or absolutely?', title: 'Which words go in front?', wide: true,
        head: ['Regular adjectives', 'Strong adjectives'],
        rows: [
          ['==very== tired, ==extremely== hot', '==absolutely== exhausted, ==totally== impossible, ==completely== different'],
          ['==a bit / quite / rather / fairly== cold', '==virtually / practically== impossible (= almost)'],
          ['==really== tired', '==really== exhausted'],
          ['~~absolutely tired~~', '~~very exhausted~~, ~~very delicious~~']],
        foot: '**really** works with both. *very* and *extremely* never go with a strong adjective: ~~very delicious~~ → *absolutely / really delicious*.' },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Exercise 1', title: 'Strong adjectives', intro: 'Steps 1 and 2.',
        items: [
          { id: 'ieb2w7d12-e1', title: 'very or absolutely?', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d12-e1-q1', from: 1, instruction: 'Choose the correct word.',
              items: [
                { q: 'The film was ___ hilarious.', options: ['very', 'absolutely'], answer: 'B', why: '*hilarious* is strong.' },
                { q: 'I’m ___ hungry. Let’s eat.', options: ['very', 'absolutely'], answer: 'A', why: '*hungry* is regular.' },
                { q: 'After the marathon, I was ___ exhausted.', options: ['completely', 'extremely'], answer: 'A', why: '*exhausted* is strong.' },
                { q: 'The house is ___ big.', options: ['really', 'absolutely'], answer: 'A', why: '*big* is regular; *really* works with both.' },
                { q: 'It is ___ impossible to learn a language in a week.', options: ['virtually', 'very'], answer: 'A', why: '*virtually impossible* = almost impossible' },
                { q: 'The soup was ___ delicious.', options: ['very', 'really'], answer: 'B', why: 'not *very* + strong adjective' }] }] },
          { id: 'ieb2w7d12-e2', title: 'Write the strong adjective', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d12-e2-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE** strong adjective for the word in brackets.', max: 1,
              text: 'I haven’t eaten since breakfast. I’m [[starving]] (very hungry).\nShe was [[furious]] (very angry) when someone damaged her car.\nThe beach was absolutely [[packed|crowded]] (very crowded) on Sunday.\nThe jokes were [[hilarious]] (very funny).\nA good night’s sleep is [[essential|vital|crucial]] (very important) before the test.\nIt’s [[freezing]] (very cold) outside. Take a jacket.' }] }] },

      { type: 'table', anchor: 'xl-pairs', kicker: 'Step 3 · Useful pairs', title: 'Adverbs that go with certain adjectives', wide: true,
        intro: 'These pairs (collocations) sound natural and are excellent for Speaking and Writing.',
        head: ['Adverb', 'Goes with', 'Example'],
        rows: [
          ['==fully==', 'aware, booked, charged, furnished, understand, explain', 'I am ==fully aware== of the risks.'],
          ['==deeply==', 'feelings: moved, shocked, disappointed, grateful, happy', 'I was ==deeply moved== by the story.'],
          ['==highly==', 'recommended, successful, effective, educational, unlikely', 'This course is ==highly recommended==.'],
          ['==bitterly==', 'cold, disappointed, opposed (negative)', 'It was ==bitterly cold== on the mountain.'],
          ['==utterly==', 'ridiculous, useless, exhausted, convinced (often negative)', 'The idea is ==utterly ridiculous==.'],
          ['==truly==', 'amazing, beautiful, remarkable', 'The Great Barrier Reef is ==truly amazing==.']] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Exercise 2', title: 'Useful pairs', intro: 'Step 3.',
        items: [
          { id: 'ieb2w7d12-e3', title: 'Choose the adverb', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d12-e3-q1', from: 1, instruction: 'Choose the best adverb.',
              items: [
                { q: 'The hotel was ___ booked, so we stayed somewhere else.', options: ['fully', 'deeply', 'bitterly'], answer: 'A', why: '*fully booked*' },
                { q: 'I was ___ disappointed with my results.', options: ['highly', 'deeply', 'fully'], answer: 'B', why: '*deeply disappointed* (or *bitterly disappointed*)' },
                { q: 'This app is ___ effective for learning new words.', options: ['highly', 'utterly', 'bitterly'], answer: 'A', why: '*highly effective*' },
                { q: 'Many residents are ___ opposed to the new airport.', options: ['bitterly', 'fully', 'truly'], answer: 'A', why: '*bitterly opposed*' },
                { q: 'Make sure your phone is ___ charged before the trip.', options: ['deeply', 'fully', 'highly'], answer: 'B', why: '*fully charged*' }] }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*The food was very delicious* is correct.', answer: false, why: '*absolutely / really delicious*' },
          { s: '*really* can go with both regular and strong adjectives.', answer: true, why: '*really tired*, *really exhausted*' },
          { s: '*highly recommended* is a natural pair.', answer: true, why: 'Also *highly successful*, *highly effective*.' },
          { s: '*absolutely tired* is correct.', answer: false, why: '*tired* is regular: *very tired*, or *absolutely exhausted*.' }] },
      { type: 'recap', title: 'Remember',
        items: ['Strong adjectives already mean *very*: *exhausted, starving, delicious, essential*.', '**very / extremely** + regular; **absolutely / totally / completely** + strong.', '**really** goes with both.', 'Learn pairs: *fully aware*, *deeply moved*, *highly recommended*, *bitterly cold*.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '12', minutes: 40, tone: 'amber', art: 'critical',
    title: 'Strong adjectives', subtitle: 'exhausted, delicious, absolutely …',
    outcome: 'Use strong adjectives with the right adverbs, and natural adverb + adjective pairs.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 40, grouping: 'Alone', title: 'Strong adjectives', goal: 'Read each step and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'Strong adjectives.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
