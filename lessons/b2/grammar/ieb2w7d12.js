/* IELTS · Grammar · Learn · Lesson 12 — Strong adjectives.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("Strong Adjectives", very /
   absolutely, fully / deeply / highly / bitterly / utterly + adjective). The list is longer than in the notes, with
   better example sentences, as the teacher asked. Layout: a cold-to-hot scale, tabs of word cards by topic, a very /
   absolutely table, fix-the-mistake, folds for the adverb pairs and a try-it. The two speaking prompts in the notes are left out. "fairly" is not
   taught with strong adjectives (it does not go with them); "really" is.
   Layout (v4.09, like Lesson 4): 2 parts, each starting with a part banner (Part n of 2) and ending with its exercise;
   patterns and word lists are in tables (on a phone, a 3-column table shows one card per row).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d12', week: 7, day: 12, sheet: true, illus: 'mountain',
  title: 'Strong adjectives',
  duration: 'About 40 minutes',
  journey: 'Words like exhausted, delicious and essential, the words that go with them (absolutely, not very), and useful pairs such as highly recommended and bitterly cold.',
  finish: { title: 'Next', text: 'Present perfect and past simple' },
  learn: {
    tags: ['Grammar', 'Vocabulary'],
    jump: [['xl-p1', 'Part 1 · Strong adjectives', 'star'], ['xl-ex1', 'Part 1 · Exercise', 'pen'], ['xl-p2', 'Part 2 · Useful pairs', 'repeat'], ['xl-ex2', 'Part 2 · Exercise', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'A **strong** (extreme) adjective already means *very*: *exhausted* = very tired, *delicious* = very tasty.', sub: 'Strong adjectives make your Speaking and Writing more precise and more interesting, which helps your Lexical Resource score.' },
      { type: 'part', anchor: 'xl-p1', n: 1, of: 2, title: 'Regular and strong adjectives', text: 'Strong words already mean *very*, so they take different words in front: **absolutely**, not *very*.', words: ['exhausted', 'starving', 'delicious', 'absolutely'] },
      { type: 'scale', anchor: 'xl-scale', kicker: 'Part 1 · Strong words', title: 'From freezing to boiling', intro: 'The words at the top and the bottom are **strong**: they already mean *very cold* and *very hot*.',
        items: [
          { v: 'boiling', p: 100, words: ['**boiling** (strong)'], note: 'It’s **boiling** today. Let’s go to the beach.' },
          { v: 'hot', p: 80, words: ['hot'], note: 'It’s very hot in summer.' },
          { v: 'warm', p: 60, words: ['warm'], note: 'The water is warm.' },
          { v: 'cool', p: 40, words: ['cool'], note: 'It’s cool in the evening.' },
          { v: 'cold', p: 20, words: ['cold'], note: 'It’s very cold in winter.' },
          { v: 'freezing', p: 4, words: ['**freezing** (strong)'], note: 'Take a coat. It’s **freezing** outside!' }] },

      { type: 'tabs', anchor: 'xl-list', kicker: 'Part 1 · The list', title: 'Regular and strong adjectives', intro: 'Tap a tab. Each row shows the regular word, the strong word and an easy example.',
        items: [
          { label: 'Feelings', icon: 'people', blocks: [
            { type: 'table', head: ['Regular', 'Strong', 'Example'], rows: [
              ['tired', '**exhausted**', 'After work I was **exhausted**.'],
              ['angry', '**furious**', 'Dad was **furious** about the broken window.'],
              ['scared', '**terrified**', 'I’m **terrified** of spiders.'],
              ['surprised', '**amazed**', 'I was **amazed** by the view.'],
              ['happy', '**delighted, thrilled**', 'She was **thrilled** with her score.'],
              ['sad', '**devastated**', 'He was **devastated** when his dog died.']] }] },
          { label: 'Size and looks', icon: 'eye', blocks: [
            { type: 'table', head: ['Regular', 'Strong', 'Example'], rows: [
              ['big', '**huge, enormous**', 'Their new house is **huge**.'],
              ['small', '**tiny**', 'My first flat was **tiny**.'],
              ['beautiful', '**stunning, gorgeous**', 'The beach is **stunning**.'],
              ['crowded', '**packed**', 'The train was **packed** this morning.']] }] },
          { label: 'Food and body', icon: 'target', blocks: [
            { type: 'table', head: ['Regular', 'Strong', 'Example'], rows: [
              ['tasty', '**delicious**', 'This soup is **delicious**.'],
              ['hungry', '**starving**', 'I didn’t have lunch. I’m **starving**.'],
              ['hot / cold', '**boiling / freezing**', 'My hands are **freezing**.']] }] },
          { label: 'Opinions', icon: 'chat', blocks: [
            { type: 'table', head: ['Regular', 'Strong', 'Example'], rows: [
              ['good', '**excellent, fantastic, brilliant**', 'The film was **fantastic**.'],
              ['bad', '**terrible, awful**', 'The traffic was **terrible** today.'],
              ['funny', '**hilarious**', 'His jokes are **hilarious**.'],
              ['interesting', '**fascinating**', 'The museum was **fascinating**.'],
              ['important', '**essential, vital**', 'Sleep is **essential** for health.'],
              ['difficult', '**impossible**', 'Parking in the city is **impossible**.']] }] }] },

      { type: 'table', anchor: 'xl-very', kicker: 'Part 1 · very or absolutely?', title: 'Which words go in front?', wide: true,
        head: ['Regular adjectives', 'Strong adjectives'],
        rows: [
          ['**very** tired, **extremely** hot', '**absolutely** exhausted, **totally** amazing'],
          ['**a bit / quite** cold', '**completely** different, **virtually** impossible'],
          ['**really** tired', '**really** exhausted'],
          ['~~absolutely tired~~', '~~very exhausted~~, ~~very delicious~~']] },
      { type: 'note', tone: 'tip', title: 'really is safe', text: '**really** goes with both: *really tired*, *really exhausted*. If you are not sure, use *really*.' },
      { type: 'examples', title: 'Fix the mistake', intro: 'Think, then tap to check.', hide: true, qLabel: 'Wrong', aLabel: 'Right',
        items: [
          { q: 'The cake was ~~very delicious~~.', a: 'The cake was **absolutely delicious**.', why: '*delicious* is strong: not *very*.' },
          { q: 'I’m ~~absolutely tired~~.', a: 'I’m **very tired**. / I’m **absolutely exhausted**.', why: '*tired* is regular.' },
          { q: 'The room was ~~extremely tiny~~.', a: 'The room was **really tiny**.', why: '*tiny* is strong: use *really* or *absolutely*.' }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Part 1 · Exercise', title: 'Strong adjectives', intro: 'Use Part 1.',
        items: [
          { id: 'ieb2w7d12-e1', title: 'very or absolutely?', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d12-e1-q1', from: 1, instruction: 'Choose the correct word.',
              items: [
                { q: 'The film was ___ hilarious.', options: ['very', 'absolutely'], answer: 'B', why: '*hilarious* is strong.' },
                { q: 'I’m ___ hungry. Let’s eat.', options: ['very', 'absolutely'], answer: 'A', why: '*hungry* is regular.' },
                { q: 'After the race, I was ___ exhausted.', options: ['completely', 'extremely'], answer: 'A', why: '*exhausted* is strong.' },
                { q: 'The house is ___ big.', options: ['really', 'absolutely'], answer: 'A', why: '*big* is regular; *really* works with both.' },
                { q: 'It is ___ impossible to learn a language in a week.', options: ['virtually', 'very'], answer: 'A', why: '*virtually impossible* = almost impossible' },
                { q: 'The soup was ___ delicious.', options: ['very', 'really'], answer: 'B', why: 'not *very* + strong adjective' }] }] },
          { id: 'ieb2w7d12-e2', title: 'Write the strong adjective', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d12-e2-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE** strong adjective for the word in brackets.', max: 1,
              text: 'I haven’t eaten since breakfast. I’m [[starving]] (very hungry).\nShe was [[furious]] (very angry) when someone damaged her car.\nThe beach was absolutely [[packed|crowded]] (very crowded) on Sunday.\nThe jokes were [[hilarious]] (very funny).\nA good night’s sleep is [[essential|vital|crucial]] (very important) before the test.\nIt’s [[freezing]] (very cold) outside. Take a jacket.' }] }] },

      { type: 'part', anchor: 'xl-p2', n: 2, of: 2, title: 'Useful pairs', text: 'Some adverbs go with **certain** adjectives. Learn them as pairs.', words: ['fully booked', 'deeply moved', 'highly recommended', 'bitterly cold'] },
      { type: 'table', anchor: 'xl-pairs', kicker: 'Part 2 · Useful pairs', title: 'Adverbs that go with certain adjectives', intro: 'These pairs sound natural in Speaking and Writing.', wide: true,
        head: ['Adverb', 'Goes with', 'Example'],
        rows: [
          ['**fully**', 'aware, booked, charged, furnished', 'The hotel is **fully booked**.'],
          ['**deeply**', 'moved, shocked, disappointed, grateful (feelings)', 'I was **deeply moved** by the film.'],
          ['**highly**', 'recommended, successful, effective, unlikely', 'This restaurant is **highly recommended**.'],
          ['**bitterly**', 'cold, disappointed, opposed (negative)', 'It was **bitterly cold** on the mountain.'],
          ['**utterly**', 'ridiculous, useless, exhausted (often negative)', 'This old phone is **utterly useless**.'],
          ['**truly**', 'amazing, beautiful, remarkable', 'The view was **truly amazing**.']] },
      { type: 'reveal', kicker: 'Part 2 · Try it', title: 'Try it', intro: 'Which adverb goes with the adjective? Tap to check.',
        items: [
          { q: '___ booked (a hotel with no free rooms)', a: '**fully** booked' },
          { q: '___ cold (very, very cold weather)', a: '**bitterly** cold' },
          { q: '___ recommended (everyone says it is good)', a: '**highly** recommended' }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Part 2 · Exercise', title: 'Useful pairs', intro: 'Use Part 2.',
        items: [
          { id: 'ieb2w7d12-e3', title: 'Choose the adverb', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d12-e3-q1', from: 1, instruction: 'Choose the best adverb.',
              items: [
                { q: 'The hotel was ___ booked, so we stayed somewhere else.', options: ['fully', 'deeply', 'bitterly'], answer: 'A', why: '*fully booked*' },
                { q: 'I was ___ disappointed with my results.', options: ['highly', 'deeply', 'fully'], answer: 'B', why: '*deeply disappointed* (or *bitterly disappointed*)' },
                { q: 'This app is ___ effective for learning new words.', options: ['highly', 'utterly', 'bitterly'], answer: 'A', why: '*highly effective*' },
                { q: 'Many people are ___ opposed to the new airport.', options: ['bitterly', 'fully', 'truly'], answer: 'A', why: '*bitterly opposed*' },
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
