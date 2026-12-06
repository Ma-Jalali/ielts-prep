/* IELTS · Speaking · Learn · Lesson 3 — Part 1: habits and routines.
   From the teacher's notes "Regular activity", "Present habits", "Past habits & past states", reorganised:
   how often (a scale), present habits, temporary routines, used to / be used to / get used to (the notes called
   "be used to" a present habit: it means "accustomed to", corrected here), time expressions.
   Ids are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w5d3', week: 5, day: 3, sheet: true, illus: 'watch',
  title: 'Part 1: habits and routines',
  duration: 'About 60 minutes',
  journey: 'Many Part 1 questions ask what you usually do: How often…? What do you do at the weekend? Did you…when you were a child? This lesson gives you the language to answer all of them.',
  finish: { title: 'Next', text: 'Part 1: likes, dislikes and preferences' },
  learn: {
    tags: ['Part 1', 'Habits', 'used to'],
    jump: [['sp3-often', 'How often', 'clock'], ['sp3-now', 'Habits now', 'repeat'], ['sp3-used', 'used to', 'hash'], ['sp3-time', 'Time words', 'list'], ['sp3-model', 'Model answers', 'eye'], ['sp3-ex', 'Practice', 'mic'], ['sp3-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'Habit questions are a chance to show **three tenses** in one short answer: what you do **now** (present simple), what is **different at the moment** (present continuous), and what you **used to** do.', sub: 'Example: *I usually cook at home, but this month I’m eating out a lot because my kitchen is being renovated. When I lived in Seoul, I used to eat out almost every night.*' },

      { type: 'scale', anchor: 'sp3-often', kicker: 'How often', title: 'From always to never', intro: 'Adverbs like *usually* go **before** the main verb (*I **usually** walk*) but **after** *be* (*I’m **usually** tired*). Longer phrases go at the **end** (*I go there **once in a while***).',
        items: [
          { v: '100%', words: ['always'] },
          { v: '90%', words: ['almost always', 'nearly always'] },
          { v: '75%', words: ['usually', 'normally', 'most of the time', 'regularly'] },
          { v: '60%', words: ['often', 'frequently'] },
          { v: '40%', words: ['sometimes', 'from time to time', 'now and then', 'every so often'] },
          { v: '20%', words: ['occasionally', 'once in a while', 'not very often'] },
          { v: '5%', words: ['rarely', 'hardly ever', 'almost never'] },
          { v: '0%', words: ['never'] }] },
      { type: 'table', title: 'More exact', intro: 'An exact answer sounds natural and confident.', head: ['Example', 'Pattern'],
        rows: [
          ['I go to the gym ==three times a week==.', 'number + times + a + week / month / year'],
          ['I call my parents ==every other day==.', 'every other day = once every two days'],
          ['I see my cousins ==once every few months==.', 'once every few + period'],
          ['I play football ==on a regular basis== / ==on a weekly basis==.', 'on a … basis (a little formal)'],
          ['I ==hardly ever== go to concerts. They’re too expensive here.', 'hardly ever = almost never']] },
      { type: 'note', tone: 'info', title: 'You may read “Rarely do I…”', text: '*Rarely do I go to concerts* is correct, but it is formal and written. In speaking, *I **rarely** go to concerts* or *I **hardly ever** go* sounds much more natural.' },

      { type: 'tabs', anchor: 'sp3-now', kicker: 'Habits now', title: 'Talking about your routine', intro: 'Tap a tab.',
        items: [
          { label: 'Usual habits', icon: 'repeat', lead: 'Present simple, plus a few phrases that make it sound natural.', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['==On a typical day==, I get up at around seven.', 'On a typical day / On weekdays'],
              ['I ==tend to== study better in the morning.', 'tend to + verb (= usually)'],
              ['==Whenever I get the chance==, I go to the beach.', 'whenever I get the chance / whenever I can'],
              ['I ==make a point of== calling my mum every Sunday.', 'make a point of + -ing (= always do it on purpose)'],
              ['I’m ==not much of a== morning person.', 'not much of a + noun (= not really)'],
              ['I ==get home at six-ish== / ==at six sharp==.', 'six-ish = about six; six sharp = exactly six']] }] },
          { label: 'Just for now', icon: 'clock', lead: 'For a routine that is **temporary**, use the present continuous.', blocks: [
            { type: 'table', head: ['Example', 'Why'], rows: [
              ['==At the moment== I’m getting up at five because ==I’m working early shifts==.', 'only for now'],
              ['==These days== I’m walking to work to save money.', 'a new, recent habit'],
              ['==Since I moved here==, I’ve been cooking more.', 'from a past time until now']] }] },
          { label: 'Free time', icon: 'star', lead: 'Three nouns, the same meaning.', blocks: [
            { type: 'chips', groups: [{ label: 'free time = spare time = leisure time', items: ['In my ==free time==, I…', 'I don’t have much ==spare time== these days.', '==a day off== (not ~~an off-day~~)', 'I ==take a day off== work.', '==unwind== / ==switch off== after work', 'I ==get the chance to== travel with my family.'] }] },
            { type: 'note', tone: 'warn', title: 'Holiday or day off?', text: 'A **day off** is one day when you do not work. A **holiday** (Australian English: also **a break**) is a longer time away, often travelling. Public holidays: *Christmas is a **public holiday** in Australia.*' }] }] },

      { type: 'tabs', anchor: 'sp3-used', kicker: 'Grammar', title: '*used to*, *be used to* and *get used to*', intro: 'Three different meanings. Students mix them up all the time. Tap a tab.',
        items: [
          { label: 'used to + verb', icon: 'clock', lead: 'A past habit or a past state that is **not true now**.', blocks: [
            { type: 'table', head: ['Example', 'Meaning'], rows: [
              ['I ==used to play== the piano, but I stopped when I was fifteen.', 'past habit'],
              ['I ==used to be== very shy.', 'past state'],
              ['There ==used to be== a park near my home. Now it’s a car park.', 'past situation: *there used to be*'],
              ['I ==didn’t use to like== coffee. (not ~~didn’t used to~~)', 'negative'],
              ['==Did you use to== play sport at school?', 'question']] },
            { type: 'note', tone: 'tip', title: 'Use it in Part 1', text: 'Questions about childhood or change (*Did you…when you were a child? Has it changed?*) are perfect for *used to*. One or two in the whole test is enough: do not use it in every answer.' }] },
          { label: 'be used to + -ing', icon: 'ok', lead: 'It is **normal** for you now; it is not strange or difficult any more (= accustomed to).', blocks: [
            { type: 'table', head: ['Example', 'Meaning'], rows: [
              ['I==’m used to getting up== early. I’ve done it for years.', 'it’s normal for me'],
              ['I==’m used to== the cold now.', '+ noun'],
              ['I==’m not used to driving== on the left yet.', 'it still feels strange']] },
            { type: 'note', tone: 'warn', title: 'Not ~~I am used to drink coffee~~', text: 'After *be used to*, use **-ing** or a noun: *I’m used to drink**ing** a lot of coffee.*' }] },
          { label: 'get used to + -ing', icon: 'signpost', lead: 'The **change**: something strange slowly becomes normal.', blocks: [
            { type: 'table', head: ['Example', 'Meaning'], rows: [
              ['It took me months to ==get used to== the accent in Australia.', 'became normal'],
              ['I’m slowly ==getting used to living== on my own.', 'becoming normal now'],
              ['You’ll ==get used to it==.', 'it will become normal']] }] }] },

      { type: 'table', anchor: 'sp3-time', kicker: 'Time words', title: 'Prepositions of time', intro: 'Small words, frequent mistakes.', wide: true,
        head: ['Example', 'Rule'],
        rows: [
          ['==on== Monday · ==on== weekends · ==on== my birthday · ==on== a typical day', '**on** + days'],
          ['==in== the morning · ==in== July · ==in== summer · ==in== 2019', '**in** + parts of the day, months, seasons, years'],
          ['==at== 7 o’clock · ==at== night · ==at== the weekend (UK) · ==at== the moment', '**at** + clock times and a few fixed phrases'],
          ['==at present== = ==at the moment== = ==these days== = ==nowadays==', 'now (in general)'],
          ['I go there ==every== Saturday. (not ~~on every Saturday~~)', 'no preposition before *every, next, last, this*']] },

      { type: 'model', anchor: 'sp3-model', fold: true, label: 'Model answers · Part 1 · Daily routine', show: 'Show the model answers',
        text: '**Examiner:** What is your daily routine like?\n**Student:** ==It depends on the day==, really. ==On weekdays== I’m up at six because I start work at eight, and I ==tend to== spend the hour on the train reading or catching up on messages. ==At the weekend== I ==sleep in== and take things easy.\n\n**Examiner:** Is your routine different from when you were a child?\n**Student:** Completely. When I lived in Osaka, I ==used to== go to a cram school every evening, so I ==hardly ever== had free time. ==These days== my evenings are mine, which I really appreciate.\n\n**Examiner:** Do you prefer to get up early or late?\n**Student:** ==I’m not much of a morning person==, to be honest. But because of my job ==I’ve got used to== getting up early, and I have to admit I get more done that way.',
        notes: ['Three tenses: present simple (*I tend to*), past (*used to go*), present perfect (*I’ve got used to*).', 'Frequency words: *hardly ever*, *on weekdays*.', 'Natural phrases: *sleep in*, *take things easy*, *catch up on*, *not much of a morning person*.'] },

      { type: 'folds', anchor: 'sp3-ex', kicker: 'Practice', title: 'Practise aloud', intro: 'These topics were reported in recent tests. **Record** your answers and listen for **three tenses**.',
        items: [
          { icon: 'clock', title: 'Daily routine', sub: '5 questions', blocks: [
            { type: 'speak', id: 'ieb2w5d3-sp1', part: 1, topic: 'Daily routine', questions: ['What is your daily routine like?', 'Which part of the day do you like best? Why?', 'Is your routine different at the weekend?', 'Has your routine changed since you came to Australia?', 'Would you like to change anything about your routine?'] }] },
          { icon: 'star', title: 'Evenings', sub: '4 questions', blocks: [
            { type: 'speak', id: 'ieb2w5d3-sp2', part: 1, topic: 'Evening time', questions: ['What do you usually do in the evening?', 'Do you prefer to spend your evenings at home or out?', 'Did you do the same things in the evening when you were a child?', 'Do you think evenings are a good time to study?'] }] },
          { icon: 'repeat', title: 'Sleep and tiredness', sub: '5 questions', blocks: [
            { type: 'speak', id: 'ieb2w5d3-sp3', part: 1, topic: 'Sleep and feeling tired', questions: ['How many hours do you usually sleep?', 'Do you ever take a nap during the day?', 'When do you usually feel tired?', 'What do you do when you feel tired?', 'Did you sleep more when you were younger?'] }] }] },

      { type: 'check', anchor: 'sp3-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*I am used to drink coffee every morning* is correct.', answer: false, why: '*be used to* + **-ing**: *I’m used to drinking coffee.* Or the past habit: *I used to drink…*' },
          { s: '*I used to play football* means I still play football.', answer: false, why: 'It is a past habit that is **not true now**.' },
          { s: '*I usually am tired* is the normal word order.', answer: false, why: 'After *be*: *I’m **usually** tired.*' },
          { s: '*Every other week* means once every two weeks.', answer: true, why: 'Like *every other day* = once every two days.' },
          { s: '*I go to the gym on every Monday* is correct.', answer: false, why: 'No preposition before *every*: *I go to the gym every Monday.*' },
          { s: 'The present continuous can describe a temporary routine.', answer: true, why: '*At the moment I’m working night shifts.*' }] },
      { type: 'recap', title: 'Remember',
        items: ['Mix tenses: **now** (present simple), **for now** (present continuous), **then** (*used to*).', '*used to* + verb = past habit; *be used to* + **-ing** = normal for me; *get used to* + **-ing** = becoming normal.', 'Frequency: *usually* before the verb, after *be*; *once in a while* at the end.', '*on* weekdays, *in* the morning, *at* night, no preposition before *every*.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '03', minutes: 60, tone: 'plum', art: 'watch',
    title: 'Part 1: habits and routines', subtitle: 'How often, used to, time words',
    outcome: 'Talk about your routines now and in the past, accurately and with a range of tenses.',
    activities: [
      { id: 'learn', short: 'Learn', minutes: 35, grouping: 'Alone', title: 'The language of habits', goal: 'Frequency words, present habits, used to / be used to / get used to, time prepositions.', blocks: [{ type: 'text', title: 'Learn', text: 'The language of habits.' }] },
      { id: 'practise', short: 'Practice', minutes: 25, grouping: 'Alone', title: 'Practise aloud', goal: 'Record answers about your routine, evenings and sleep.', blocks: [{ type: 'text', title: 'Practice', text: 'Three sets of Part 1 questions.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
