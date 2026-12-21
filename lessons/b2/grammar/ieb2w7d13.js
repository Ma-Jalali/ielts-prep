/* IELTS · Grammar · Learn · Lesson 13 — Present perfect and past simple.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("Present Perfect VS Simple
   Past", "PERIOD", "How long", "It has been … since", "Present Perfect Continuous", the verbs with no continuous form and
   the verbs that happen in one moment). Persian notes left out; the notes' Tehran / Karaj examples are set in Sydney.
   Layout: a comparison table, use cards, time-word chips and folds, a try-it, a for / since
   method in steps, one-moment-verb mistakes to fix, and tabs for the continuous. Corrected from the notes: "since 13 years ago / since 6 years ago" is not standard English, so it is taught as
   "for 13 years" or "since 2012".
   Layout (v4.09, like Lesson 4): 3 parts, each starting with a part banner (Part n of 3) and ending with its exercise;
   patterns and word lists are in tables (on a phone, a 3-column table shows one card per row).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d13', week: 7, day: 13, sheet: true, illus: 'watch',
  title: 'Present perfect and past simple',
  duration: 'About 60 minutes',
  journey: 'I have been to Japan or I went to Japan? When to use each one, for and since, and the present perfect continuous.',
  finish: { title: 'Next', text: 'too, enough and as … as' },
  learn: {
    tags: ['Grammar', 'Tenses'],
    jump: [['xl-p1', 'Part 1 · Perfect or past?', 'star'], ['xl-ex1', 'Part 1 · Exercise', 'pen'], ['xl-p2', 'Part 2 · for and since', 'repeat'], ['xl-ex2', 'Part 2 · Exercise', 'pen'], ['xl-p3', 'Part 3 · Continuous', 'signpost'], ['xl-ex3', 'Part 3 · Exercise', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: '**Past simple**: a finished action at a **known time** (*yesterday, in 2019, two years ago*). **Present perfect** (*have / has + past participle*): the past **connected to now**, with **no finished time**.', sub: 'If you say *when*, use the past simple: ~~I have seen him yesterday.~~ → *I **saw** him yesterday.*' },
      { type: 'part', anchor: 'xl-p1', n: 1, of: 3, title: 'Present perfect or past simple?', text: 'A **finished time** → past simple. **No time**, or connected to **now** → present perfect.', words: ['I went … last year', 'I have been …', 'just', 'yet', 'ago'] },
      { type: 'table', anchor: 'xl-act', kicker: 'Part 1 · Actions', title: 'No time, or a finished time?', wide: true,
        head: ['Present perfect: no time', 'Past simple: a finished time'],
        rows: [
          ['I **have been** to Japan.', 'I **went** to Japan last year.'],
          ['I **have lost** my key.', 'I **lost** my key on Monday.'],
          ['She **has finished** her homework.', 'She **finished** it an hour ago.'],
          ['We **have met** before.', 'We **met** at Tom’s party.']] },
      { type: 'table', title: 'When do we use the present perfect?', wide: true,
        head: ['Use', 'Example'],
        rows: [
          ['Life experience', 'I **have tried** sushi. (some time in my life)'],
          ['A result you can see now', 'I **have lost** my phone. (I don’t have it now)'],
          ['A change', 'Prices **have gone** up a lot.'],
          ['A time that is not finished', 'I **have drunk** three coffees today.']] },

      { type: 'chips', anchor: 'xl-adv', kicker: 'Part 1 · Time words', title: 'Which time words go with which tense?',
        groups: [
          { label: 'Present perfect', items: ['just', 'already', 'yet', 'ever', 'never', 'recently', 'so far', 'this week', 'today'] },
          { label: 'Past simple', items: ['yesterday', 'last week', 'in 2020', 'two days ago', 'when I was a child'] }] },
      { type: 'table', title: 'Where do the words go?', wide: true,
        head: ['Word', 'Where', 'Example'],
        rows: [
          ['**just, already**', 'before the past participle', 'My brother **has just gone** out.'],
          ['**ever, never**', 'before the past participle', 'Have you **ever been** to Bali?'],
          ['**yet**', 'at the end (questions and negatives)', 'Have you finished **yet**? · I haven’t done it **yet**.'],
          ['**recently, so far, this week**', 'usually at the end', 'I have read two books **so far**.']] },
      { type: 'reveal', kicker: 'Part 1 · Try it', title: 'Try it', intro: 'Present perfect or past simple? Tap to check.',
        items: [
          { q: 'I ___ (see) that film last night.', a: 'I **saw** it. (*last night* = finished time)' },
          { q: 'I ___ (never / eat) Thai food.', a: 'I **have never eaten** it. (in my life)' },
          { q: 'She ___ (just / call) me.', a: 'She **has just called** me.' }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Part 1 · Exercise', title: 'Present perfect or past simple?', intro: 'Use Part 1.',
        items: [
          { id: 'ieb2w7d13-e1', title: 'Choose the verb', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w7d13-e1-q1', from: 1, instruction: 'Choose the correct form.',
              items: [
                { q: 'I ___ to Melbourne last month.', options: ['have been', 'went'], answer: 'B', why: '*last month*: a finished time' },
                { q: '___ you ever ___ kangaroo meat?', options: ['Did / try', 'Have / tried'], answer: 'B', why: '*ever* (in your life): present perfect' },
                { q: 'Oh no! I ___ my phone. I can’t find it anywhere.', options: ['lost', 'have lost'], answer: 'B', why: 'The result matters now.' },
                { q: 'She ___ her degree in 2021.', options: ['finished', 'has finished'], answer: 'A', why: '*in 2021*: a finished time' },
                { q: 'I haven’t finished my essay ___.', options: ['already', 'yet'], answer: 'B', why: '*yet* in negatives, at the end' },
                { q: 'Two years ago, I ___ to Australia.', options: ['have moved', 'moved'], answer: 'B', why: '*ago*: past simple' },
                { q: 'Food prices ___ a lot this year.', options: ['rose', 'have risen'], answer: 'B', why: '*this year* is not finished.' }] }] }] },

      { type: 'part', anchor: 'xl-p2', n: 2, of: 3, title: 'for, since and how long', text: '**for** + a length of time, **since** + the start. Still true → present perfect.', words: ['for ten years', 'since 2020', 'How long …?', 'ago'] },
      { type: 'steps', anchor: 'xl-per', kicker: 'Part 2 · for and since', title: 'How long? Three questions',
        items: [
          { t: 'Is it still true now?', d: ['Yes → present perfect: *I **have lived** here for five years.*', 'No, it is finished → past simple: *I **lived** in Perth for two years.*'] },
          { t: 'Do you give a length of time?', d: 'Use **for**: *for three years, for a week, for a long time*.' },
          { t: 'Do you give the start?', d: 'Use **since**: *since 2020, since Monday, since I was a child*.' }] },
      { type: 'table', kicker: 'Part 2 · Examples', title: 'Still true or finished?', wide: true,
        head: ['Still true: present perfect', 'Finished: past simple'],
        rows: [
          ['I **have worked** here **since** 2019.', 'I **worked** in a café **for** two years.'],
          ['We **have been** friends **for** ten years.', 'We **were** neighbours **for** a year.'],
          ['How long **have** you **lived** here?', 'How long **did** you **live** there?']] },
      { type: 'examples', title: 'Watch out: one-moment verbs', intro: '*start, buy, marry, arrive* happen in **one moment**, so they cannot take *for* + a period. Tap to see the right way.', hide: true, qLabel: 'Wrong', aLabel: 'Right',
        items: [
          { q: 'I ~~have bought~~ my phone for three years.', a: 'I **have had** my phone for three years. / I **bought** it three years ago.', why: '*buy* happens in one moment; *have* can last.' },
          { q: 'I ~~have started~~ English for two months.', a: 'I **have studied** English for two months. / I **started** two months ago.', why: '*start* happens in one moment.' },
          { q: 'They ~~have got married~~ for ten years.', a: 'They **have been married** for ten years.', why: '*be married* lasts.' }] },
      { type: 'note', tone: 'tip', title: 'Another way: It has been … since', text: 'I haven’t seen my uncle for a year. = **It has been a year since** I **saw** my uncle.' },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Part 2 · Exercise', title: 'For, since and how long', intro: 'Use Part 2.',
        items: [
          { id: 'ieb2w7d13-e2', title: 'Write the word', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d13-e2-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE** word in each gap.', max: 1,
              text: 'I have lived in this flat [[since]] March.\nShe has been a nurse [[for]] twelve years.\nHow [[long]] have you known your best friend?\nIt has been three years [[since]] I left Colombia.\nI got married five years [[ago]].\nWe have been married [[for]] five years.' }] }] },

      { type: 'part', anchor: 'xl-p3', n: 3, of: 3, title: 'The present perfect continuous', text: '*have / has been + -ing*: an activity that is **still going on**, or has just stopped.', words: ['have been waiting', 'has been raining'] },
      { type: 'tabs', anchor: 'xl-cont', kicker: 'Part 3 · Continuous', title: 'The present perfect continuous', intro: '*have / has been + -ing*: an activity that started in the past and is **still going on**, or has just stopped.',
        items: [
          { label: 'The form', icon: 'signpost', lead: '*have / has + been + verb-ing*', blocks: [
            { type: 'list', items: ['I **have been waiting** for an hour. (still waiting)', 'She **has been cooking** all day. (the kitchen is hot)', 'It **has been raining** since lunch.'] }] },
          { label: 'Simple or continuous?', icon: 'repeat', lead: 'Continuous = the activity. Simple = the result.', blocks: [
            { type: 'table', head: ['Continuous: the activity', 'Simple: the result'], rows: [
              ['I **have been reading** a book.', 'I **have read** three books.'],
              ['She **has been painting** the house.', 'She **has painted** two rooms.']] }] },
          { label: 'Verbs with no continuous', icon: 'warn', lead: 'These verbs are **states**, not actions. Use the present perfect simple.', blocks: [
            { type: 'chips', groups: [{ items: ['like', 'love', 'hate', 'want', 'own', 'have (= own)', 'know', 'understand', 'believe', 'need', 'be'] }] },
            { type: 'table', head: ['Wrong', 'Right'], rows: [
              ['~~I have been knowing her~~', 'I **have known** her for years.'],
              ['~~I have been owning this car~~', 'I **have owned** this car since 2018.']] }] }] },

      { type: 'exercises', anchor: 'xl-ex3', kicker: 'Part 3 · Exercise', title: 'Simple or continuous?', intro: 'Use Part 3.',
        items: [
          { id: 'ieb2w7d13-e3', title: 'Write the verb', kind: 'Gap fill', tip: 'Use the **present perfect continuous** for activities and the **present perfect simple** for states.',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d13-e3-q1', from: 1, layout: 'sentences', instruction: 'Write the verb in the present perfect simple or continuous.', max: 3,
              text: 'I [[have been waiting|’ve been waiting]] (wait) for the bus for 40 minutes.\nWe [[have known|’ve known]] (know) each other since primary school.\nShe looks tired. She [[has been working|’s been working]] (work) all day.\nHe [[has owned|’s owned]] (own) this café for ten years.\nIt [[has been raining|’s been raining]] (rain) since this morning.' }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*I have visited Bali in 2022* is correct.', answer: false, why: '*in 2022* is a finished time: *I **visited** Bali in 2022.*' },
          { s: '*I have lived here for six years* means I still live here.', answer: true, why: 'present perfect + *for*: still true' },
          { s: '*I have started this course for three weeks* is correct.', answer: false, why: '*I **started** this course three weeks ago.*' },
          { s: '*I have been believing it for years* is correct.', answer: false, why: '*believe* is a state verb: *I **have believed** it for years.*' }] },
      { type: 'recap', title: 'Remember',
        items: ['A finished time (*yesterday, ago, in 2020*): **past simple**.', 'No time, or connected to now: **present perfect**.', '**for** + length; **since** + starting point.', 'One-moment verbs (*start, buy, marry*) + *ago*, not *for*.', '**have been + -ing**: an activity still going on; not with *know, like, own …*'] }
    ]
  },
  sections: [{
    id: 'learn', number: '13', minutes: 60, tone: 'amber', art: 'critical',
    title: 'Present perfect and past simple', subtitle: 'I have been or I went?',
    outcome: 'Choose the present perfect or the past simple, use for and since, and use the present perfect continuous.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 60, grouping: 'Alone', title: 'Present perfect and past simple', goal: 'Read each step and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'Present perfect and past simple.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
