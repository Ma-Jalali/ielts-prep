/* IELTS · Speaking · Learn · Lesson 9 — Part 2: describing an event or experience.
   For the teacher's Part 2 groups "Describing a past event" and "Describing a problem": how to tell a story (narrative
   tenses, sequencing, feelings), and how to describe a problem and how you dealt with it. The cards are the teacher's,
   plus some reported in recent tests. Ids are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w5d9', week: 5, day: 9, sheet: true, illus: 'suitcase',
  title: 'Part 2: describing an event or experience',
  duration: 'About 75 minutes',
  journey: '“Describe a time when…” cards ask you to tell a story: a party, an exam, a time you lost something, a problem you solved. Learn the three past tenses that make a story clear, the words that move it forward, and how to talk about feelings and problems.',
  finish: { title: 'Next', text: 'Part 2: describing a thing' },
  learn: {
    tags: ['Part 2', 'Stories', 'Problems'],
    jump: [['sp9-shape', 'A story’s shape', 'list'], ['sp9-tense', 'Past tenses', 'clock'], ['sp9-seq', 'Moving on', 'signpost'], ['sp9-feel', 'Feelings', 'speak'], ['sp9-prob', 'Problems', 'warn'], ['sp9-model', 'Model', 'star'], ['sp9-ex', 'Practice', 'mic'], ['sp9-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'A good story has **four steps**: set the scene, say what happened, say how it ended, and say what it **meant** to you. The fourth step is usually the card’s *explain* line, and it is where the best marks are.', sub: 'Keep it simple: one event, told clearly, with details and feelings.' },

      { type: 'steps', anchor: 'sp9-shape', kicker: 'A story’s shape', title: 'Four steps for any “time when…” card',
        items: [
          { t: 'Set the scene', d: 'When, where, who. Past continuous for the background: *It was a Friday night and we were celebrating…*' },
          { t: 'What happened', d: 'The main events in order, past simple, with sequencing words.' },
          { t: 'How it ended', d: '*In the end…*, *Eventually…*, *Luckily…*' },
          { t: 'What it meant', d: 'Feelings then and now, and what you learnt: *Looking back, …*' }] },

      { type: 'tabs', anchor: 'sp9-tense', kicker: 'Past tenses', title: 'Three tenses, three jobs', intro: 'Using all three correctly is a clear Band 7 sign for grammar. Tap a tab.',
        items: [
          { label: 'Past simple', icon: 'list', lead: 'The **main events**, one after another.', blocks: [
            { type: 'table', head: ['Example', 'Job'], rows: [
              ['We ==arrived== at nine, ==found== a table and ==ordered== some food.', 'the events, in order'],
              ['I ==didn’t know== anyone there.', 'states in the past']] },
            { type: 'note', tone: 'warn', title: 'Irregular verbs', text: 'Check the ones you use most: *went, came, saw, took, found, lost, felt, thought, bought, brought, caught, chose, forgot, spent, told*. A wrong past form (~~buyed~~, ~~losed~~) is very noticeable.' }] },
          { label: 'Past continuous', icon: 'repeat', lead: 'The **background**, or an action that was **interrupted**.', blocks: [
            { type: 'table', head: ['Example', 'Job'], rows: [
              ['The sun ==was shining== and people ==were dancing== on the beach.', 'the scene'],
              ['I ==was waiting== for the train ==when== I ==realised== my wallet was gone.', 'interrupted: *was -ing … when* + past simple'],
              ['==While== I ==was studying== for the exam, my phone rang.', '*while* + past continuous']] }] },
          { label: 'Past perfect', icon: 'clock', lead: 'Something that happened **earlier**, before the main story.', blocks: [
            { type: 'table', head: ['Example', 'Job'], rows: [
              ['When I got to the station, the train ==had already left==.', 'earlier than *got*'],
              ['I ==had never been== to a Korean wedding ==before==.', 'experience before that day'],
              ['I realised I ==had left== my passport at home.', 'the cause of a problem']] }] }] },

      { type: 'table', anchor: 'sp9-seq', kicker: 'Moving on', title: 'Words that move a story forward', intro: 'Use a range: not *and then… and then… and then*.', wide: true,
        head: ['Example', 'Phrase'],
        rows: [
          ['==At first==, I was quite nervous.', 'At first (= at the beginning)'],
          ['==As soon as== I walked in, everyone shouted “Surprise!”', 'As soon as'],
          ['==Just as== we were leaving, it started to pour.', 'Just as (= at exactly that moment)'],
          ['==All of a sudden==, the lights went out.', 'Suddenly / All of a sudden'],
          ['==Meanwhile==, my friends were looking for me.', 'Meanwhile (= at the same time)'],
          ['==Eventually== / ==In the end==, we found it.', 'In the end (= finally, after a long time)'],
          ['==At the end of== the night, we all went home.', 'At the end **of** + noun (≠ *in the end*)'],
          ['==Afterwards==, we went for dinner.', 'Afterwards (= after that)']] },

      { type: 'tabs', anchor: 'sp9-feel', kicker: 'Feelings', title: 'How did you feel?', intro: 'Feelings are the heart of the *explain* line. Tap a tab.',
        items: [
          { label: 'Stronger adjectives', icon: 'star', lead: 'Instead of *very* + a simple adjective, use one strong word.', blocks: [
            { type: 'table', head: ['Instead of…', 'Say…'], rows: [
              ['very happy', '==thrilled== · ==over the moon== · ==delighted=='],
              ['very tired', '==exhausted== · ==worn out=='],
              ['very scared', '==terrified=='],
              ['very surprised', '==amazed== · ==astonished== · ==speechless=='],
              ['very sad / disappointed', '==heartbroken== · ==gutted== (informal)'],
              ['happy that a worry has ended', '==relieved== · ==What a relief!==']] },
            { type: 'note', tone: 'warn', title: 'Not *very* with strong adjectives', text: 'Say *absolutely exhausted* or *really thrilled*, not ~~very exhausted~~.' }] },
          { label: '-ed or -ing?', icon: 'repeat', lead: '**-ed** = how you feel. **-ing** = the thing that causes the feeling.', blocks: [
            { type: 'table', head: ['How I felt (-ed)', 'What it was like (-ing)'], rows: [
              ['I was ==bored==.', 'The film was ==boring==.'],
              ['I was ==excited==.', 'It was an ==exciting== day.'],
              ['I felt ==embarrassed==.', 'It was so ==embarrassing==.'],
              ['I was ==exhausted==.', 'The journey was ==exhausting==.'],
              ['I was ==confused==.', 'The instructions were ==confusing==.']] }] },
          { label: 'Then and now', icon: 'clock', lead: 'Finish with a look back.', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['==Looking back==, it was a great experience.', 'Looking back,…'],
              ['==I’ll never forget== the look on her face.', 'I’ll never forget…'],
              ['==It taught me that== you should always…', 'It taught me that…'],
              ['==If I could do it again, I would==…', 'If I could do it again…'],
              ['==It was a real eye-opener.==', 'it taught me something new']] }] }] },

      { type: 'table', anchor: 'sp9-prob', kicker: 'Problems', title: 'When things go wrong', intro: 'For cards like *a time you lost something*, *a problem you solved*, *something that annoys you* or *a serious problem in your city*.', wide: true,
        head: ['Example', 'Use it to say…'],
        rows: [
          ['==Things started to go wrong when== I missed the last bus.', 'the start of a problem'],
          ['We ==ran into a problem== with the booking.', 'met a problem'],
          ['==I had no idea what to do.== / ==I started to panic.==', 'a difficult moment'],
          ['I ==managed to== sort it out. (not ~~could sort~~ for one success)', 'succeeded in a difficult situation'],
          ['A stranger ==helped me out==. / ==Luckily==, …', 'help'],
          ['==It turned out that== I had left it in the café.', 'the answer you discovered'],
          ['==It was a blessing in disguise==: I met my best friend that way.', 'a bad thing that became good'],
          ['==What annoys me most is== people talking loudly on the train. / It ==drives me crazy==.', 'something annoying'],
          ['==It’s caused by== too many cars. / ==The main cause is==…', 'causes (see Lesson 13)'],
          ['==To cope with it==, I wear headphones.', 'how you deal with it']] },

      { type: 'model', anchor: 'sp9-model', fold: true, label: 'Model answer · Part 2 · A time you lost something', show: 'Show the model answer', words: 'about 2 minutes',
        text: '**Card:** Describe a time when you lost something. You should say: what it was, where and when you lost it, how important it was, and explain what you did to find it when you realised it was missing.\n\n==I’d like to tell you about== the time I lost my wallet, about two months after I arrived in Sydney.\n\n==It was a Friday evening== and I ==was coming home== from my English class on a crowded train. I ==was chatting== with a classmate, so I wasn’t paying much attention. When I got off at my station and reached into my pocket for my card, ==I realised== my wallet was gone.\n\n==As for how important it was==, it was a disaster. It had my bank card, my student card, about a hundred dollars and, worst of all, a photo of my family that ==I had brought from== Seoul. Money can be replaced, but that photo couldn’t.\n\n==At first, I started to panic==. I ==had no idea what to do==, because I didn’t know how things worked here. ==Then== I took a deep breath and went to the station office. The staff member was incredibly kind: she explained that I could report it online and call the lost property office. ==Meanwhile==, I cancelled my bank card on my phone, ==just in case==.\n\nThe next two days were ==nerve-racking==. ==Eventually==, on the Monday, I got an email: someone ==had found== it on the train and ==handed it in==. ==What a relief!== Everything was still there, even the cash.\n\n==Looking back==, ==it was a real eye-opener==. ==It taught me== to be more careful, of course, but it also changed how I saw Australia. A stranger had gone out of their way to return it, and ==I’ll never forget== how grateful I felt. ==In a way==, it was ==a blessing in disguise==, because it made me feel that this city could be home.',
        notes: ['Scene (past continuous) → events (past simple) → earlier events (past perfect: *had brought*, *had found*).', 'Sequencing: *At first, Then, Meanwhile, Eventually*.', 'Feelings: *panic*, *nerve-racking*, *What a relief!*, *grateful*.', 'The *explain* line becomes a lesson learnt.'] },

      { type: 'folds', anchor: 'sp9-ex', kicker: 'Practice', title: 'Practise aloud', intro: 'Cards from your notes and from recent tests. Use the **four steps** and all **three past tenses**.',
        items: [
          { icon: 'chat', title: 'Part 1 warm-up: birthdays', sub: '4 questions', blocks: [
            { type: 'speak', id: 'ieb2w5d9-sp0', part: 1, topic: 'Birthdays', questions: ['How do you usually celebrate your birthday?', 'What did you do on your last birthday?', 'Are birthdays celebrated differently in your country and in Australia?', 'Do you think birthdays are more important for children than for adults?'] }] },
          { icon: 'people', title: 'An enjoyable evening with friends', sub: 'Reported in recent tests', blocks: [
            { type: 'speak', id: 'ieb2w5d9-sp1', part: 2, topic: 'Describe an evening you enjoyed with your friends.', say: ['when it was', 'where you went', 'what you did together'], explain: 'why you enjoyed it so much.' }] },
          { icon: 'book', title: 'An exam you took', sub: 'From your notes', blocks: [
            { type: 'speak', id: 'ieb2w5d9-sp2', part: 2, topic: 'Describe an exam you have taken.', say: ['what the exam was', 'how you prepared for it', 'how you felt on the day of the exam'], explain: 'whether you passed the exam or not, and how you felt about the result.' }] },
          { icon: 'star', title: 'A meal on a special occasion', sub: 'From your notes', blocks: [
            { type: 'speak', id: 'ieb2w5d9-sp3', part: 2, topic: 'Describe a special occasion when you had a really enjoyable meal.', say: ['what the occasion was', 'who was at the meal', 'what you ate'], explain: 'why the meal was so enjoyable.' }] },
          { icon: 'ok', title: 'Good service in a shop', sub: 'Reported in recent tests', blocks: [
            { type: 'speak', id: 'ieb2w5d9-sp4', part: 2, topic: 'Describe a time when you received good service in a shop or restaurant.', say: ['where it was', 'when it happened', 'what the staff did'], explain: 'why you think it was good service.' }] },
          { icon: 'warn', title: 'Something that annoys you', sub: 'From your notes · a problem card', blocks: [
            { type: 'speak', id: 'ieb2w5d9-sp5', part: 2, topic: 'Talk about something that annoys you.', say: ['what it is', 'how often it happens', 'what you usually do to cope with it'], explain: 'why it is so annoying.' },
            { type: 'note', tone: 'tip', title: 'Present tenses here', text: 'This card is about something that happens **regularly**, so the main tense is the present simple. Add one past example: *Just last week, …*' }] }] },

      { type: 'check', anchor: 'sp9-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*I was walking home when it started to rain* uses the right tenses.', answer: true, why: 'Past continuous for the background, past simple for the interruption.' },
          { s: '*In the end* and *at the end* mean the same.', answer: false, why: '*In the end* = finally. *At the end **of** the night* = at the last part.' },
          { s: '*I was very exhausted* is natural.', answer: false, why: 'Strong adjectives take *absolutely* or *really*, not *very*.' },
          { s: '*The film was bored* is correct.', answer: false, why: 'The film was **boring**; I was **bored**.' },
          { s: 'Past perfect shows something that happened before the main story.', answer: true, why: '*The train **had** already **left**.*' },
          { s: '*I managed to find it* means it was difficult, but I succeeded.', answer: true, why: '*manage to* = succeed in something hard.' }] },
      { type: 'recap', title: 'Remember',
        items: ['Four steps: scene → events → ending → what it meant.', 'Past continuous (background) · past simple (events) · past perfect (earlier).', 'Sequence: *At first, As soon as, All of a sudden, Eventually, Afterwards*.', 'Strong feelings: *thrilled, exhausted, relieved, speechless*; -ed (me) / -ing (it).', 'Problems: *ran into a problem, had no idea what to do, managed to sort it out, it turned out that…*'] }
    ]
  },
  sections: [{
    id: 'learn', number: '09', minutes: 75, tone: 'plum', art: 'suitcase',
    title: 'Part 2: describing an event or experience', subtitle: 'Tell a story clearly',
    outcome: 'Tell a clear story with past tenses, sequencing words and feelings, and describe a problem.',
    activities: [
      { id: 'learn', short: 'Learn', minutes: 40, grouping: 'Alone', title: 'How to tell a story', goal: 'Past tenses, sequencing, feelings and problems.', blocks: [{ type: 'text', title: 'Learn', text: 'Stories and problems.' }] },
      { id: 'practise', short: 'Practice', minutes: 35, grouping: 'Alone', title: 'Practise aloud', goal: 'A Part 1 warm-up and five event cards.', blocks: [{ type: 'text', title: 'Practice', text: 'Event cards.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
