/* IELTS · Speaking · Learn · Lesson 4 — Part 1: likes, dislikes and preferences.
   From the teacher's notes "Likes and dislikes" (the +2 … −3 scale, -ing or to, do / go / play), "VERY GOOD", shopping,
   and "make time for", reorganised, with preferences (prefer, would rather) added. Less common or formal items
   (delight in, take pleasure in) are left out: they sound unnatural in conversation.
   Ids are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w5d4', week: 5, day: 4, sheet: true, illus: 'music',
  title: 'Part 1: likes, dislikes and preferences',
  duration: 'About 60 minutes',
  journey: 'Do you like…? Which do you prefer…? What kind of… do you enjoy? These are the most common Part 1 questions. Learn to say exactly how much you like something, to compare two choices, and to avoid the word “like” in every sentence.',
  finish: { title: 'Next', text: 'Part 1: giving your opinion' },
  learn: {
    tags: ['Part 1', 'Likes', 'Preferences'],
    jump: [['sp4-scale', 'How much?', 'star'], ['sp4-pref', 'Preferences', 'signpost'], ['sp4-words', 'Useful words', 'abc'], ['sp4-model', 'Model answers', 'eye'], ['sp4-ex', 'Practice', 'mic'], ['sp4-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'Do not say *I like…* in every answer. Show **how much** you like it, with a range of verbs and phrases, and then say **why**.', sub: 'Most of these are followed by a **noun** or a verb + **-ing**: *I’m keen on **hiking**.*' },

      { type: 'scale', anchor: 'sp4-scale', kicker: 'How much?', title: 'From love to can’t stand', intro: 'Choose the phrase that matches how you really feel.',
        items: [
          { v: '+ + +', p: 100, words: ['I’m passionate about…', 'I have a passion for…', 'I’m crazy about… (informal)'] },
          { v: '+ +', p: 85, words: ['I love…', 'I’m a big fan of…', 'I’m really into…'] },
          { v: '+', p: 70, words: ['I like…', 'I enjoy…', 'I’m keen on…', 'I’m fond of…', 'I’m interested in…'] },
          { v: '0', p: 50, words: ['I don’t mind…', 'It’s OK, I suppose.', 'I can take it or leave it.'] },
          { v: '−', p: 30, words: ['I’m not very keen on…', 'I’m not a big fan of…', 'It’s not really my thing.'] },
          { v: '− −', p: 15, words: ['I dislike…', 'I don’t like… at all.'] },
          { v: '− − −', p: 4, words: ['I hate…', 'I can’t stand…'] }] },
      { type: 'folds', title: 'Grammar to watch', intro: 'Four rules behind most of the mistakes.',
        items: [
          { icon: 'warn', title: 'The right preposition', sub: 'interested ~~about~~ → interested **in**', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['I’m ==interested in== photography.', 'interested **in**'],
              ['I’m ==keen on== cooking.', 'keen **on**'],
              ['I’m ==fond of== old films.', 'fond **of**'],
              ['I’m ==passionate about== football. / I have ==a passion for== football.', 'passionate **about** / a passion **for**'],
              ['I’m ==good at== drawing but ==bad at== singing.', 'good **at** / bad **at** + -ing']] }] },
          { icon: 'warn', title: '-ing or to?', sub: 'I can’t stand ~~to wait~~ → waiting', blocks: [
            { type: 'text', text: '*love, like, hate, prefer* can take **-ing** or **to**: *I love **cooking** / I love **to cook*** (the meaning is almost the same).\n\n*enjoy, don’t mind, can’t stand, be keen on, be into* take **-ing** only: *I enjoy **swimming**. I can’t stand **waiting**.*\n\n*would like / would love / would prefer* take **to**: *I’d love **to try** surfing.*' }] },
          { icon: 'warn', title: 'Do, go or play?', sub: 'Which verb for which sport', blocks: [
            { type: 'table', head: ['Verb', 'Use it with', 'Examples'], rows: [
              ['**play**', 'ball games and games with a winner', 'play football, basketball, tennis, chess, cards, video games'],
              ['**go**', 'activities ending in **-ing**', 'go swimming, running, hiking, skiing, surfing, cycling'],
              ['**do**', 'martial arts, individual exercise', 'do yoga, karate, Pilates, judo, aerobics, exercise']] }] },
          { icon: 'warn', title: 'Go shopping or do the shopping?', sub: 'Fun, or a job to do', blocks: [
            { type: 'text', text: '**go shopping** = for fun, often for clothes: *I go shopping with friends on Saturdays.*\n\n**do the shopping** = buying food and things for the home: *I do the shopping once a week at the supermarket.*' }] }] },

      { type: 'tabs', anchor: 'sp4-pref', kicker: 'Preferences', title: 'Which do you prefer?', intro: 'Questions like *Do you prefer X or Y?* need a **comparison**. Choose one, then say why, and if you can, when you would choose the other. Tap a tab.',
        items: [
          { label: 'Three patterns', icon: 'repeat', blocks: [
            { type: 'table', head: ['Example', 'Pattern'], rows: [
              ['I ==prefer== tea ==to== coffee.', 'prefer + noun / -ing + **to** + noun / -ing'],
              ['I ==prefer to== stay in ==rather than== go out.', 'prefer **to** + verb + **rather than** + verb'],
              ['I==’d rather== watch a film at home. (not ~~I’d rather to watch~~)', 'would rather + verb (no *to*)'],
              ['I==’d rather== stay home ==than== go to a party.', 'would rather + verb + **than** + verb']] }] },
          { label: 'It depends', icon: 'signpost', lead: 'Often the most natural, intelligent answer: say **when** you would choose each one.', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['==It depends on== my mood.', 'It depends on + noun'],
              ['==If I’m tired==, I’d rather stay in, ==but if== it’s sunny, I love going to the beach.', 'If…, …, but if…'],
              ['==I’m more of a== beach ==person== than a mountain ==person==.', 'I’m more of a … person'],
              ['==On the whole==, I prefer… / ==Generally speaking==,…', 'in general']] }] },
          { label: 'Instead of “very good”', icon: 'star', lead: 'Give your adjectives some colour. These are all natural in conversation.', blocks: [
            { type: 'chips', groups: [
              { label: 'very good', items: ['great', 'wonderful', 'amazing', 'fantastic', 'brilliant', 'awesome (informal)'] },
              { label: 'quite good', items: ['pretty good', 'not bad', 'decent'] },
              { label: 'very bad', items: ['terrible', 'awful', 'dreadful'] },
              { label: 'not interesting', items: ['boring', 'dull', 'repetitive'] },
              { label: 'relaxing', items: ['relaxing', 'calming', 'peaceful', 'a great way to unwind'] }] }] }] },

      { type: 'table', anchor: 'sp4-words', kicker: 'Useful words', title: 'Phrases for time and money', intro: 'From the notes: say how much time or money you give to your hobbies.', wide: true,
        head: ['Example', 'Meaning'],
        rows: [
          ['I should ==make time for== my family.', 'find time for something important'],
          ['I try to ==set aside== an hour a day for reading.', 'keep time or money for one purpose'],
          ['I don’t spend ==as much time as I used to== on sport.', 'less than before'],
          ['I’m ==saving up for== a new bike.', 'keeping money to buy something'],
          ['It’s quite ==an expensive hobby==, so I can’t do it very often.', 'it costs a lot'],
          ['I ==took up== yoga last year. / I ==gave up== the guitar.', 'started / stopped a hobby']] },

      { type: 'model', anchor: 'sp4-model', fold: true, label: 'Model answers · Part 1 · Music and shopping', show: 'Show the model answers',
        text: '**Examiner:** What kind of music do you like?\n**Student:** ==I’m really into== Latin pop, which is no surprise, I suppose, because I grew up in Bogotá. ==It always puts me in a good mood==, so I listen to it on my way to work.\n\n**Examiner:** Do you prefer listening to music alone or with other people?\n**Student:** ==It depends==. ==If I’m studying==, I’d rather listen alone with headphones, ==but at the weekend== I love going to live gigs with friends. There’s nothing like the atmosphere of a concert.\n\n**Examiner:** Do you enjoy shopping?\n**Student:** ==Not really, to be honest==. I ==don’t mind== doing the food shopping, but ==I can’t stand== shopping centres on a Saturday: they’re far too crowded. ==I’d much rather== buy clothes online.\n\n**Examiner:** Has the way you shop changed?\n**Student:** Yes, a lot. ==I used to== go to the shops every weekend back home, but these days ==I do almost all of my shopping== on my phone.',
        notes: ['Six different ways to say how much: *really into*, *don’t mind*, *can’t stand*, *I’d much rather*, *not really*, *There’s nothing like…*', '*It depends* + two situations (*If I’m studying… but at the weekend…*).', '*do the shopping* (food) vs *shopping centres* (fun or clothes).'] },

      { type: 'folds', anchor: 'sp4-ex', kicker: 'Practice', title: 'Practise aloud', intro: 'Topics reported in recent tests. **Record** your answers. Count: how many different “like” phrases did you use?',
        items: [
          { icon: 'speak', title: 'Music', sub: '5 questions', blocks: [
            { type: 'speak', id: 'ieb2w5d4-sp1', part: 1, topic: 'Music', questions: ['What kind of music do you like?', 'When do you usually listen to music?', 'Do you prefer live music or recorded music?', 'Did you learn to play an instrument as a child?', 'Has your taste in music changed over the years?'] }] },
          { icon: 'target', title: 'Sport and exercise', sub: '5 questions', blocks: [
            { type: 'speak', id: 'ieb2w5d4-sp2', part: 1, topic: 'Sport', questions: ['Do you like doing sport?', 'What sports are popular in your country?', 'Do you prefer watching sport or playing it?', 'Is there a sport you would like to try?', 'Did you do much sport at school?'] }] },
          { icon: 'list', title: 'Shopping', sub: '4 questions', blocks: [
            { type: 'speak', id: 'ieb2w5d4-sp3', part: 1, topic: 'Shopping', questions: ['Do you enjoy shopping? Why or why not?', 'Do you prefer shopping online or in shops?', 'What is your favourite shop, and why do you like it?', 'Is there anything you don’t like about shopping where you live?'] }] },
          { icon: 'star', title: 'Fruit and vegetables', sub: '5 questions', blocks: [
            { type: 'speak', id: 'ieb2w5d4-sp4', part: 1, topic: 'Fruit and vegetables', questions: ['What is your favourite fruit?', 'Did you like vegetables when you were a child?', 'Do you prefer fresh fruit or fruit juice?', 'Where do you usually buy fruit and vegetables?', 'Is there a fruit from your country that you miss?'] }] }] },

      { type: 'check', anchor: 'sp4-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*I enjoy to swim* is correct.', answer: false, why: '*enjoy* + **-ing**: *I enjoy swimming.*' },
          { s: '*I’d rather to stay at home* is correct.', answer: false, why: '*would rather* + verb with no *to*: *I’d rather stay at home.*' },
          { s: 'We say *go swimming* but *play tennis*.', answer: true, why: '*go* + -ing activities; *play* + ball games.' },
          { s: '*I don’t mind* means I hate it.', answer: false, why: 'It is **neutral**: it’s OK for me.' },
          { s: '*I prefer tea than coffee* is correct.', answer: false, why: '*prefer X **to** Y*. (*than* goes with *would rather*.)' },
          { s: '*Do the shopping* usually means buying food for the home.', answer: true, why: '*go shopping* is usually for fun.' }] },
      { type: 'recap', title: 'Remember',
        items: ['Show **how much**: *passionate about → really into → keen on → don’t mind → not a big fan of → can’t stand*.', 'Prepositions: interested **in**, keen **on**, fond **of**, good **at**.', '*prefer X **to** Y*; *would rather* + verb + **than**.', '*It depends* + two situations is a strong answer to *Which do you prefer?*', '*play* football, *go* swimming, *do* yoga.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '04', minutes: 60, tone: 'plum', art: 'music',
    title: 'Part 1: likes, dislikes and preferences', subtitle: 'How much, which one, and why',
    outcome: 'Say how much you like something with a range of phrases, and compare two choices.',
    activities: [
      { id: 'learn', short: 'Learn', minutes: 35, grouping: 'Alone', title: 'The language of likes and preferences', goal: 'The like scale, prepositions, -ing or to, do / go / play, prefer and would rather.', blocks: [{ type: 'text', title: 'Learn', text: 'Likes and preferences.' }] },
      { id: 'practise', short: 'Practice', minutes: 25, grouping: 'Alone', title: 'Practise aloud', goal: 'Record answers about music, sport, shopping and food.', blocks: [{ type: 'text', title: 'Practice', text: 'Four sets of Part 1 questions.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
