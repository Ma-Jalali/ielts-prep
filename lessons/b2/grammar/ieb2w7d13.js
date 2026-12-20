/* IELTS · Grammar · Learn · Lesson 13 — Present perfect and past simple.
   A Learn lesson on one page (js/sheet.js, learnPage), built from the teacher's grammar notes ("Present Perfect VS Simple
   Past", "PERIOD", "How long", "It has been … since", "Present Perfect Continuous", the verbs with no continuous form and
   the verbs that happen in one moment). Persian notes left out; the notes' Tehran / Karaj examples are set in Sydney.
   Corrected from the notes: "since 13 years ago / since 6 years ago" is not standard English, so it is taught as
   "for 13 years" or "since 2012".
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w7d13', week: 7, day: 13, sheet: true, illus: 'watch',
  title: 'Present perfect and past simple',
  duration: 'About 60 minutes',
  journey: 'I have been to Japan or I went to Japan? When to use each one, for and since, and the present perfect continuous.',
  finish: { title: 'Next', text: 'too, enough and as … as' },
  learn: {
    tags: ['Grammar', 'Tenses'],
    jump: [['xl-act', 'Actions', 'star'], ['xl-adv', 'Time words', 'clock'], ['xl-ex1', 'Exercise 1', 'pen'], ['xl-per', 'For and since', 'repeat'], ['xl-ex2', 'Exercise 2', 'pen'], ['xl-cont', 'Continuous', 'signpost'], ['xl-ex3', 'Exercise 3', 'pen'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: '**Past simple**: a finished action at a **known time** in the past (*yesterday, in 2019, two years ago*). **Present perfect** (*have / has + past participle*): the past **connected to now**, with **no finished time**.', sub: 'If you say *when*, use the past simple: ~~I have seen him yesterday.~~ → *I **saw** him yesterday.*' },
      { type: 'table', anchor: 'xl-act', kicker: 'Step 1 · Actions', title: 'No time, or a time?', wide: true,
        head: ['Present perfect: no time / it matters now', 'Past simple: a finished time'],
        rows: [
          ['I ==have heard== some good news.', 'I ==had== breakfast at 7.'],
          ['I ==have been== to Japan twice. (in my life)', 'I ==went== to Japan twice last year.'],
          ['I ==have forgotten== his name. (I can’t remember it now)', 'He ==wrote== a book two years ago.'],
          ['I ==have lost== my key. (I don’t have it now)', 'I ==found== a job on Tuesday.'],
          ['Life ==has become== very expensive in Sydney. (a change)', 'She ==helped== me a lot when I was sick.']] },
      { type: 'table', anchor: 'xl-adv', kicker: 'Step 2 · Time words', title: 'Words that go with the present perfect', wide: true,
        head: ['Word', 'Example', 'Where'],
        rows: [
          ['==recently, lately==', 'I ==have recently bought== a new laptop.', 'before the past participle, or at the end'],
          ['==just==', 'My brother ==has just gone== to work.', 'before the past participle'],
          ['==already==', 'I ==have already checked== my email.', 'before the past participle'],
          ['==yet==', 'Have you finished ==yet==? / I haven’t done it ==yet==.', 'questions and negatives, at the end'],
          ['==ever, never==', 'Have you ==ever== been to Perth? / I ==have never== tried surfing.', 'before the past participle'],
          ['==so far, up to now==', 'I have visited three states ==so far==.', 'at the end'],
          ['==this week / month / year==', 'I ==have made== some new friends ==this year==.', 'a period that is not finished']],
        foot: 'With finished times (*yesterday, last week, in 2020, ago, when I was a child*), always use the **past simple**.' },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Exercise 1', title: 'Present perfect or past simple?', intro: 'Steps 1 and 2.',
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
                { q: 'House prices ___ a lot in the last ten years.', options: ['rose', 'have risen'], answer: 'B', why: '*in the last ten years* = up to now' }] }] }] },

      { type: 'table', anchor: 'xl-per', kicker: 'Step 3 · For and since', title: 'A period of time', wide: true,
        intro: '**for** + a length of time (*for 3 years*); **since** + a starting point (*since 2020, since I was a child*).',
        head: ['Present perfect: it is still true', 'Past simple: it is finished'],
        rows: [
          ['I ==have lived== in Sydney ==for== five years. (I still live here)', 'I ==lived== in Perth ==for== ten years. (not now)'],
          ['I ==have worked== at this company ==since== 2019.', 'I ==worked== in a restaurant ==for== eight years.'],
          ['I ==have had== my phone ==for== three years.', 'I ==had== an old phone ==for== six years.'],
          ['We ==have been== friends ==since== we were children.', 'We ==were== friends ==for== eleven years.']],
        foot: 'Ask with **How long**: *How long **have** you **lived** here?* (still true) / *How long **did** you **live** there?* (finished)' },
      { type: 'tabs', title: 'Two common problems', intro: 'Tap a tab.',
        items: [
          { label: 'One-moment verbs', icon: 'warn', lead: 'Some verbs happen in **one moment** (*start, begin, finish, marry, buy, arrive, leave, die*). They cannot go with *for* + a period.', blocks: [
            { type: 'table', head: ['✗ Wrong', '✓ Right'], rows: [
              ['I ~~have started~~ learning English for two months.', 'I ==have learned== English for two months. / I ==started== learning English two months ago.'],
              ['I ~~have got married~~ for 20 years.', 'I ==have been married== for 20 years. / I ==got married== 20 years ago.'],
              ['I ~~have bought~~ my phone for three years.', 'I ==have had== my phone for three years. / I ==bought== it three years ago.'],
              ['The course ~~has started~~ for two weeks.', 'The course ==started== two weeks ago.']] }] },
          { label: 'It has been … since', icon: 'clock', lead: 'Another way to say how long: *It has been* + time + *since* + past simple.', blocks: [
            { type: 'table', head: ['Sentence', 'Same meaning'], rows: [
              ['I have had my phone for five years.', '==It has been five years since== I ==bought== my phone.'],
              ['I have studied English for ten years.', '==It has been ten years since== I ==started== learning English.'],
              ['I haven’t seen my uncle for a long time.', '==It has been a long time since== I ==saw== my uncle.']] }] }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Exercise 2', title: 'For, since and how long', intro: 'Step 3.',
        items: [
          { id: 'ieb2w7d13-e2', title: 'Write the word', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w7d13-e2-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE** word in each gap.', max: 1,
              text: 'I have lived in this flat [[since]] March.\nShe has been a nurse [[for]] twelve years.\nHow [[long]] have you known your best friend?\nIt has been three years [[since]] I left Colombia.\nI got married five years [[ago]].\nWe have been married [[for]] five years.' }] }] },

      { type: 'tabs', anchor: 'xl-cont', kicker: 'Step 4 · Continuous', title: 'The present perfect continuous', intro: '*have / has been + -ing*: an activity that started in the past and is **still going on**, or has just stopped. It shows how long.',
        items: [
          { label: 'The form', icon: 'signpost', blocks: [
            { type: 'table', head: ['Example', 'Meaning'], rows: [
              ['I ==have been waiting== for you for two hours!', 'still waiting'],
              ['I ==have been studying== English for two months.', 'still studying'],
              ['She ==has been cooking== all afternoon. That’s why the kitchen is hot.', 'just stopped; we see the result'],
              ['I ==have been living== / ==have lived== in Sydney since I was born.', 'both are correct with *live, work, study*']] }] },
          { label: 'Verbs with no continuous', icon: 'warn', lead: 'These verbs are about **states**, not actions. Use the present perfect simple.', blocks: [
            { type: 'chips', groups: [{ items: ['like', 'love', 'hate', 'prefer', 'want', 'own', 'have (= own)', 'know', 'understand', 'believe', 'need', 'be'] }] },
            { type: 'table', head: ['✗ Wrong', '✓ Right'], rows: [
              ['I ~~have been knowing~~ her for years.', 'I ==have known== her for years.'],
              ['I ~~have been owning~~ this car since 2018.', 'I ==have owned== this car since 2018.'],
              ['I ~~have been sending~~ this email for three hours.', 'I ==have been trying to send== this email for three hours. (*send* happens in one moment)']] }] }] },

      { type: 'exercises', anchor: 'xl-ex3', kicker: 'Exercise 3', title: 'Simple or continuous?', intro: 'Step 4.',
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
