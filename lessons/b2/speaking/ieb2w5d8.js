/* IELTS · Speaking · Learn · Lesson 8 — Part 2: describing a place.
   From the teacher's notes "Describing a building", "Describing a city", "Describing a village" and the Part 2 place
   cards, brought together in one lesson. Corrected: "in walking distance" → "within walking distance".
   Ids are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w5d8', week: 5, day: 8, sheet: true, illus: 'map',
  title: 'Part 2: describing a place',
  duration: 'About 75 minutes',
  journey: 'Your hometown, a city you visited, a building, a restaurant, a place in nature, a crowded place: learn to say where a place is, what it is like, what you do there and how it makes you feel.',
  finish: { title: 'Next', text: 'Part 2: describing an event or experience' },
  learn: {
    tags: ['Part 2', 'Places', 'Location'],
    jump: [['sp8-plan', 'The plan', 'list'], ['sp8-words', 'The words', 'abc'], ['sp8-gram', 'Grammar', 'hash'], ['sp8-model', 'Model', 'star'], ['sp8-ex', 'Practice', 'mic'], ['sp8-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'Take the examiner **there**. Say where it is, then describe what you can **see, hear and feel**, what people **do** there, and why it matters to **you**.', sub: 'A list of facts (*It has a population of five million. It has many buildings.*) sounds like a guidebook. A personal description sounds like Band 7.' },

      { type: 'steps', anchor: 'sp8-plan', kicker: 'The plan', title: 'A plan for any place card',
        items: [
          { t: 'Name it and say where it is', d: '*The place I’d like to describe is Bondi Beach, in the eastern suburbs of Sydney.*' },
          { t: 'What it looks and feels like', d: 'Two or three details with strong adjectives and your senses: *the sound of the waves*, *the smell of sunscreen*.' },
          { t: 'What people do there / what you did there', d: 'Present simple for a place you know; past tenses for a visit.' },
          { t: 'Why it is special to you', d: 'A feeling, a memory, a comparison with your country.' }] },

      { type: 'tabs', anchor: 'sp8-words', kicker: 'The words', title: 'The language of places', intro: 'Five groups of words. Choose the ones that fit your place. Tap a tab.',
        items: [
          { label: 'Where it is', icon: 'map', blocks: [
            { type: 'table', head: ['Example', 'Use it to say…'], rows: [
              ['It’s ==located in the west of== Sydney. / It’s ==situated on== George Street.', 'location (*in **the** west of*; *on* + street)'],
              ['It’s ==conveniently located==. / It’s ==easily accessible== by train.', 'easy to reach'],
              ['It has ==easy access to== public transport and shops.', 'what is near'],
              ['There’s a supermarket ==within walking distance==.', 'near enough to walk'],
              ['It’s ==in the heart of== the city. / It’s ==on the outskirts of== town.', 'in the centre / at the edge'],
              ['It’s ==a twenty-minute drive from== the city centre.', 'how far'],
              ['It’s ==in the vicinity of== the university. (formal) = ==near==', 'near']] }] },
          { label: 'Buildings and homes', icon: 'list', blocks: [
            { type: 'table', head: ['Example', 'Use it to say…'], rows: [
              ['I live in ==a five-storey building==. My flat is ==on the second floor==.', '*storey* = the number of levels; *on the … floor*'],
              ['The rooms are ==spacious== / ==cramped==.', 'big ≠ too small'],
              ['The apartment is ==fully furnished== and the kitchen is ==fully equipped==.', 'has furniture / has everything'],
              ['It’s ==a high-rise building== / ==a skyscraper== / ==a heritage-listed building==.', 'kinds of building (*heritage-listed* = protected because it is old and important)'],
              ['It has ==a modern== / ==a traditional== design. ==It dates back to== the 1890s.', 'style and age'],
              ['==There used to be== small houses here, but now there are ==high-rise apartment blocks==.', 'change']] }] },
          { label: 'Cities', icon: 'people', blocks: [
            { type: 'table', head: ['Example', 'Use it to say…'], rows: [
              ['It has ==a population of== about five million. It’s ==densely populated==. ≠ ==sparsely populated==', 'people'],
              ['It’s ==a multicultural city==: you see people ==from all walks of life== and ==from different backgrounds==.', 'diversity'],
              ['The locals are very ==friendly to tourists== and ==hospitable==.', 'the people'],
              ['There are ==plenty of tourist attractions==, ==historic monuments== and ==a vibrant nightlife==.', 'things to do (*nightlife* is uncountable)'],
              ['You can ==go sightseeing== or ==explore the old town on foot==.', 'activities'],
              ['The ==public transport system== is ==efficient== / ==unreliable==. You often ==get stuck in traffic==.', 'transport'],
              ['It’s a ==lively== / ==vibrant== / ==bustling== city. The streets are always ==crowded==.', 'atmosphere']] },
            { type: 'note', tone: 'info', title: '*Bustling* and *lively*', text: '**bustling** = busy and full of people moving around: *a bustling market*. **lively** = full of energy and fun: *a lively café*, *a lively atmosphere*.' }] },
          { label: 'Nature and countryside', icon: 'star', blocks: [
            { type: 'table', head: ['Example', 'Use it to say…'], rows: [
              ['The view from the top was ==breathtaking== / ==stunning== / ==spectacular==.', 'very beautiful'],
              ['It’s a ==picturesque== village surrounded by ==rolling hills==.', 'pretty, like a picture'],
              ['The ==scenery== is amazing. (not ~~sceneries~~)', '*scenery* is uncountable'],
              ['It’s ==off the beaten track==, so it’s never crowded.', 'far from tourist areas'],
              ['I wanted to ==get away from the hustle and bustle of== the city.', 'escape the busy city'],
              ['The water was ==crystal clear==. There was ==a gentle breeze==.', 'details'],
              ['==I couldn’t believe my eyes.== It was ==a sight to behold==.', 'amazement']] }] },
          { label: 'Feelings', icon: 'speak', lead: 'How the place makes **you** feel: the most important part of the talk.', blocks: [
            { type: 'table', head: ['Example', 'Feeling'], rows: [
              ['It has ==a really relaxed atmosphere==. ==It makes me feel== calm.', 'peaceful'],
              ['==It reminds me of== my hometown.', 'memories'],
              ['It’s ==the perfect place to== unwind after a long week.', 'what it is good for'],
              ['It was ==one of the most memorable experiences of my life==. / ==an unforgettable experience==', 'strong memory'],
              ['I ==feel at home== there. / It ==feels like a second home==.', 'belonging'],
              ['==What struck me most was== how clean it was.', 'a surprise']] }] }] },

      { type: 'table', anchor: 'sp8-gram', kicker: 'Grammar', title: 'Five things to get right', wide: true,
        head: ['Right', 'Wrong', 'Rule'],
        rows: [
          ['It’s in ==the== north of Japan.', 'in north of Japan', '*the* before north / south / east / west'],
          ['It’s ==on== Oxford Street, ==in== Paddington, ==at== number 25.', '', '*on* a street, *in* an area or city, *at* an address'],
          ['==There are== a lot of cafés. ==It has== a lot of cafés.', 'It has a lot of cafés there.', '*There are* or *It has*, not both'],
          ['It ==takes== about ten minutes to get there.', 'It needs ten minutes', '*It takes* + time + *to* + verb'],
          ['The ==scenery== was beautiful. There was ==a lot of== traffic.', 'sceneries · traffics', 'uncountable: scenery, traffic, nightlife, accommodation']] },

      { type: 'model', anchor: 'sp8-model', fold: true, label: 'Model answer · Part 2 · A place in nature you enjoy', show: 'Show the model answer', words: 'about 2 minutes',
        text: '**Card:** Describe an outdoor place where you enjoy spending time in nature. You should say: where it is, how often you go there, what you do there, and explain why you enjoy spending time there.\n\n==The place I’d like to describe is== the coastal walk from Bondi to Coogee, ==in the eastern suburbs of== Sydney. It’s a path of about six kilometres that ==runs along the cliffs== above the ocean, and it’s ==easily accessible==: there’s a bus from the city that takes about thirty minutes.\n\nI go there ==every other weekend==, usually on Sunday mornings, when it’s ==a bit less crowded==. In summer it gets ==packed with tourists==, so I ==tend to== go early.\n\n==As for what I do there==, I just walk, really. It takes about two hours if you stop to enjoy the views. ==Along the way== there are several small beaches and rock pools, and if I’m feeling brave I ==go for a swim== at Bronte. ==Once in a while== I go with friends and we have a picnic at the end.\n\n==The main reason I enjoy it is that== it’s ==the perfect place to switch off==. During the week I ==get stuck in traffic==, I sit in front of a screen, and the city can be ==quite overwhelming==. On the walk, all I can hear is ==the sound of the waves crashing against the rocks==, and the air smells of salt. ==It makes me feel== completely calm.\n\n==On top of that==, it ==reminds me of== home. I grew up in Fortaleza, in the north-east of Brazil, which is also on the coast, so being near the ocean makes me ==feel at home==. ==The scenery is absolutely breathtaking==, especially in winter when you can sometimes see whales. The first time I saw one, ==I couldn’t believe my eyes==.',
        notes: ['Location and access first; then frequency (*every other weekend*); then activities; then feelings (the longest part).', 'Senses: *the sound of the waves*, *the air smells of salt*.', 'A comparison with home makes it personal.', 'Uncountable: *scenery*, *traffic*.'] },

      { type: 'folds', anchor: 'sp8-ex', kicker: 'Practice', title: 'Practise aloud', intro: 'Cards from your notes and from recent tests. Remember to **take the examiner there**: senses and feelings.',
        items: [
          { icon: 'chat', title: 'Part 1 warm-up: your neighbourhood', sub: '4 questions', blocks: [
            { type: 'speak', id: 'ieb2w5d8-sp0', part: 1, topic: 'Your neighbourhood', questions: ['What is your neighbourhood like?', 'What facilities are there near your home?', 'Do you know your neighbours well?', 'How could your neighbourhood be improved?'] }] },
          { icon: 'people', title: 'A crowded place', sub: 'Reported in recent tests', blocks: [
            { type: 'speak', id: 'ieb2w5d8-sp1', part: 2, topic: 'Describe a crowded place you have been to.', say: ['where it is', 'when you went there', 'what you did there'], explain: 'how you felt about being in that crowded place.' }] },
          { icon: 'star', title: 'A place that impressed you', sub: 'From your notes', blocks: [
            { type: 'speak', id: 'ieb2w5d8-sp2', part: 2, topic: 'Describe a place you have visited that really impressed you.', say: ['where it was', 'what it is used for', 'what it looks like'], explain: 'why you find this place particularly impressive.' }] },
          { icon: 'list', title: 'A restaurant you enjoy', sub: 'From your notes', blocks: [
            { type: 'speak', id: 'ieb2w5d8-sp3', part: 2, topic: 'Describe a restaurant you enjoy eating in.', say: ['what the name of the restaurant is, and how often you go there', 'what kind of food is served', 'what you usually order'], explain: 'why you choose to eat there.' }] },
          { icon: 'map', title: 'A street market', sub: 'From your notes and recent tests', blocks: [
            { type: 'speak', id: 'ieb2w5d8-sp4', part: 2, topic: 'Describe a market or shopping area that you like.', say: ['where it is and what it is like', 'how often you go there', 'what is sold there'], explain: 'what you like most about it.' }] }] },

      { type: 'check', anchor: 'sp8-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*It is located in north of Brazil* is correct.', answer: false, why: '*in **the** north of Brazil*.' },
          { s: '*The sceneries were amazing* is correct.', answer: false, why: '*scenery* is uncountable: *The scenery was amazing.*' },
          { s: '*within walking distance* means near enough to walk.', answer: true, why: '*There’s a park within walking distance.*' },
          { s: 'A five-storey building has five levels.', answer: true, why: 'And you live *on the second floor*.' },
          { s: '*Off the beaten track* means very popular with tourists.', answer: false, why: 'It means far from the usual tourist places.' },
          { s: 'Feelings should be the longest part of a place talk.', answer: true, why: 'They answer the *explain* line and make it personal.' }] },
      { type: 'recap', title: 'Remember',
        items: ['Plan: where → what it is like (senses) → what you do → why it matters.', 'Location: *in **the** west of*, *on* a street, *within walking distance*, *easily accessible*.', 'Strong adjectives: *breathtaking*, *picturesque*, *bustling*, *lively*, *cramped*, *spacious*.', 'Uncountable: *scenery, traffic, nightlife, accommodation*.', 'Make it personal: *It makes me feel…*, *It reminds me of…*'] }
    ]
  },
  sections: [{
    id: 'learn', number: '08', minutes: 75, tone: 'plum', art: 'map',
    title: 'Part 2: describing a place', subtitle: 'Where, what it is like, how it feels',
    outcome: 'Describe a place: its location, its appearance and atmosphere, and what it means to you.',
    activities: [
      { id: 'learn', short: 'Learn', minutes: 40, grouping: 'Alone', title: 'The language of places', goal: 'Location, buildings, cities, nature and feelings.', blocks: [{ type: 'text', title: 'Learn', text: 'Describing places.' }] },
      { id: 'practise', short: 'Practice', minutes: 35, grouping: 'Alone', title: 'Practise aloud', goal: 'A Part 1 warm-up and four place cards.', blocks: [{ type: 'text', title: 'Practice', text: 'Place cards.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
