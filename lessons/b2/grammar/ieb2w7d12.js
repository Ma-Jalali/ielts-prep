/* IELTS · Grammar · Learn · Lesson 12 — Strong adjectives.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("Strong Adjectives", very /
   absolutely, fully / deeply / highly / bitterly / utterly + adjective). The list is longer than in the notes, with
   better example sentences, as the teacher asked. Layout: a cold-to-hot scale, tabs of word cards by topic, a very /
   absolutely table, fix-the-mistake, folds for the adverb pairs and a try-it. The two speaking prompts in the notes are left out. "fairly" is not
   taught with strong adjectives (it does not go with them); "really" is.
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d12', week: 7, day: 12, sheet: true, illus: 'mountain',
  title: 'Strong adjectives',
  duration: 'About 40 minutes',
  journey: 'Words like exhausted, delicious and essential, the words that go with them (absolutely, not very), and useful pairs such as highly recommended and bitterly cold.',
  finish: { title: 'Next', text: 'Present perfect and past simple' },
  learn: {
    tags: ['Grammar', 'Vocabulary'],
    jump: [['xl-scale', 'Strong words', 'star'], ['xl-list', 'The list', 'list'], ['xl-very', 'very or absolutely?', 'warn'], ['xl-ex1', 'Exercise 1', 'pen'], ['xl-pairs', 'Useful pairs', 'repeat'], ['xl-ex2', 'Exercise 2', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'A **strong** (extreme) adjective already means *very*: *exhausted* = very tired, *delicious* = very tasty.', sub: 'Strong adjectives make your Speaking and Writing more precise and more interesting, which helps your Lexical Resource score.' },
      { type: 'scale', anchor: 'xl-scale', kicker: 'Step 1 · Strong words', title: 'From freezing to boiling', intro: 'The words at the top and the bottom are **strong**: they already mean *very cold* and *very hot*.',
        items: [
          { v: 'boiling', p: 100, words: ['**boiling** (strong)'], note: 'It’s **boiling** today. Let’s go to the beach.' },
          { v: 'hot', p: 80, words: ['hot'], note: 'It’s very hot in summer.' },
          { v: 'warm', p: 60, words: ['warm'], note: 'The water is warm.' },
          { v: 'cool', p: 40, words: ['cool'], note: 'It’s cool in the evening.' },
          { v: 'cold', p: 20, words: ['cold'], note: 'It’s very cold in winter.' },
          { v: 'freezing', p: 4, words: ['**freezing** (strong)'], note: 'Take a coat. It’s **freezing** outside!' }] },

      { type: 'tabs', anchor: 'xl-list', kicker: 'Step 2 · The list', title: 'Regular and strong adjectives', intro: 'Tap a tab. Each card shows the regular word, the strong word and an easy example.',
        items: [
          { label: 'Feelings', icon: 'people', blocks: [
            { type: 'cards', cols: 2, items: [
              { icon: 'clock', t: 'tired → **exhausted**', d: 'After work I was **exhausted**.' },
              { icon: 'warn', t: 'angry → **furious**', d: 'Dad was **furious** about the broken window.' },
              { icon: 'eye', t: 'scared → **terrified**', d: 'I’m **terrified** of spiders.' },
              { icon: 'star', t: 'surprised → **amazed**', d: 'I was **amazed** by the view.' },
              { icon: 'ok', t: 'happy → **delighted, thrilled**', d: 'She was **thrilled** with her score.' },
              { icon: 'no', t: 'sad → **devastated**', d: 'He was **devastated** when his dog died.' }] }] },
          { label: 'Size and looks', icon: 'eye', blocks: [
            { type: 'cards', cols: 2, items: [
              { icon: 'zoom', t: 'big → **huge, enormous**', d: 'Their new house is **huge**.' },
              { icon: 'zoom', t: 'small → **tiny**', d: 'My first flat was **tiny**.' },
              { icon: 'star', t: 'beautiful → **stunning, gorgeous**', d: 'The beach is **stunning**.' },
              { icon: 'people', t: 'crowded → **packed**', d: 'The train was **packed** this morning.' }] }] },
          { label: 'Food and body', icon: 'target', blocks: [
            { type: 'cards', cols: 2, items: [
              { icon: 'ok', t: 'tasty → **delicious**', d: 'This soup is **delicious**.' },
              { icon: 'clock', t: 'hungry → **starving**', d: 'I didn’t have lunch. I’m **starving**.' },
              { icon: 'warn', t: 'hot / cold → **boiling / freezing**', d: 'My hands are **freezing**.' }] }] },
          { label: 'Opinions', icon: 'chat', blocks: [
            { type: 'cards', cols: 2, items: [
              { icon: 'ok', t: 'good → **excellent, fantastic, brilliant**', d: 'The film was **fantastic**.' },
              { icon: 'no', t: 'bad → **terrible, awful**', d: 'The traffic was **terrible** today.' },
              { icon: 'speak', t: 'funny → **hilarious**', d: 'His jokes are **hilarious**.' },
              { icon: 'book', t: 'interesting → **fascinating**', d: 'The museum was **fascinating**.' },
              { icon: 'target', t: 'important → **essential, vital**', d: 'Sleep is **essential** for health.' },
              { icon: 'warn', t: 'difficult → **impossible**', d: 'Parking in the city is **impossible**.' }] }] }] },

      { type: 'table', anchor: 'xl-very', kicker: 'Step 3 · very or absolutely?', title: 'Which words go in front?', wide: true,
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

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Exercise 1', title: 'Strong adjectives', intro: 'Steps 1 to 3.',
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

      { type: 'folds', anchor: 'xl-pairs', kicker: 'Step 4 · Useful pairs', title: 'Adverbs that go with certain adjectives', intro: 'These pairs sound natural in Speaking and Writing. Open one at a time.',
        items: [
          { icon: 'ok', title: '**fully** …', sub: 'aware, booked, charged', blocks: [
            { type: 'chips', groups: [{ items: ['fully aware', 'fully booked', 'fully charged', 'fully furnished'] }] },
            { type: 'list', items: ['The hotel is **fully booked**.', 'My phone is **fully charged**.'] }] },
          { icon: 'people', title: '**deeply** …', sub: 'feelings', blocks: [
            { type: 'chips', groups: [{ items: ['deeply moved', 'deeply shocked', 'deeply disappointed', 'deeply grateful'] }] },
            { type: 'list', items: ['I was **deeply moved** by the film.', 'We are **deeply grateful** for your help.'] }] },
          { icon: 'star', title: '**highly** …', sub: 'recommended, successful, effective', blocks: [
            { type: 'chips', groups: [{ items: ['highly recommended', 'highly successful', 'highly effective', 'highly unlikely'] }] },
            { type: 'list', items: ['This restaurant is **highly recommended**.', 'It is **highly unlikely** to rain today.'] }] },
          { icon: 'warn', title: '**bitterly** …', sub: 'cold, disappointed (negative)', blocks: [
            { type: 'chips', groups: [{ items: ['bitterly cold', 'bitterly disappointed', 'bitterly opposed'] }] },
            { type: 'list', items: ['It was **bitterly cold** on the mountain.', 'She was **bitterly disappointed** with her result.'] }] },
          { icon: 'no', title: '**utterly** …', sub: 'ridiculous, useless (often negative)', blocks: [
            { type: 'chips', groups: [{ items: ['utterly ridiculous', 'utterly useless', 'utterly exhausted'] }] },
            { type: 'list', items: ['This old phone is **utterly useless**.'] }] },
          { icon: 'eye', title: '**truly** …', sub: 'amazing, beautiful', blocks: [
            { type: 'chips', groups: [{ items: ['truly amazing', 'truly beautiful', 'truly remarkable'] }] },
            { type: 'list', items: ['The view was **truly amazing**.'] }] }] },
      { type: 'reveal', title: 'Try it', intro: 'Which adverb goes with the adjective? Tap to check.',
        items: [
          { q: '___ booked (a hotel with no free rooms)', a: '**fully** booked' },
          { q: '___ cold (very, very cold weather)', a: '**bitterly** cold' },
          { q: '___ recommended (everyone says it is good)', a: '**highly** recommended' }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Exercise 2', title: 'Useful pairs', intro: 'Step 4.',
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
