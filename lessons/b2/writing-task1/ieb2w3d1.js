/* IELTS · Writing Task 1 (Academic) · Learn · Lesson 1 — Introduction to Task 1.
   A Learn lesson on one page (js/sheet.js, learnPage): the teacher's video "Lesson 1 - Course Aims" first, then what
   Task 1 is: the time and the word count, the seven kinds of picture, how it is marked, the four-paragraph plan and the
   mistakes that cost marks. Video: the teacher's Google Drive folder for Writing Task 1 (1G34gAQJ3Qc0ghn6vpNfyfXQYTdnmeY37);
   every video id is also in public.ielts_audio so the 'ielts-audio' relay will stream it.
   Ids (lesson, activities) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w3d1', week: 3, day: 1, sheet: true, illus: 'survey',
  title: 'Introduction to Task 1',
  duration: 'About 40 minutes',
  journey: 'What Writing Task 1 asks you to do: the time, the word count, the kinds of chart and diagram you may see, how your answer is marked, and a simple four-paragraph plan that works for every task. Watch the video first, then read on.',
  finish: { title: 'Next', text: 'Line graphs' },
  learn: {
    tags: ['150+ words', '20 minutes'],
    jump: [['xl-videos', 'Video', 'play'], ['xl-glance', 'At a glance', 'info'], ['xl-types', 'What you see', 'list'], ['xl-marks', 'Marking', 'star'], ['xl-plan', 'The plan', 'target'], ['xl-mistakes', 'Mistakes', 'warn'], ['xl-course', 'The lessons', 'book'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'videos', anchor: 'xl-videos', kicker: 'Watch first', title: 'A video from your teacher', intro: 'Watch it before you read on. You can pause, go back and watch again as often as you like.',
        items: [{ title: 'Course aims', note: 'What this Writing Task 1 course covers and what you will be able to do at the end of it.', src: 'https://drive.google.com/file/d/17hwdRfwy8eQRr2jv6w6ZaTJcmDFzLpDj/view' }] },
      { type: 'facts', anchor: 'xl-glance', kicker: 'At a glance', title: 'Task 1 in five numbers',
        items: [['150', 'words at least: fewer than 150 **loses marks**'], ['20', 'minutes is a good plan: Task 2 needs the other 40'], ['60', 'minutes for the whole Writing test, Task 1 **and** Task 2'], ['⅓', 'of your Writing band: Task 2 counts **twice** as much'], ['4', 'criteria, each worth a quarter of your Task 1 band']] },
      { type: 'key', title: 'The big idea', text: 'Task 1 is a **report**, not an essay. You **describe** what the picture shows: the main trends, the biggest differences and the most important numbers.', sub: 'You never give your opinion, and you never explain **why** something happened. Write only what you can see.' },
      { type: 'note', tone: 'info', title: 'The task always looks like this', text: '*The chart below shows … Summarise the information by selecting and reporting the main features, and make comparisons where relevant.*\n\n*Write at least 150 words.*' },
      { type: 'cards', anchor: 'xl-types', kicker: 'What you see', title: 'Seven kinds of picture', intro: 'Every Task 1 shows one of these, or two of them together. Each has its own lesson in this course.', cols: 2,
        items: [
          { icon: 'signpost', t: 'Line graph', d: 'Changes **over time**: rises, falls, peaks and steady periods. Lesson 2.' },
          { icon: 'hash', t: 'Bar chart', d: 'Compares **amounts** between groups, sometimes over time as well. Lesson 3.' },
          { icon: 'clock', t: 'Pie chart', d: 'Shows **proportions** of a whole, in percentages. Lesson 4.' },
          { icon: 'list', t: 'Table', d: 'Numbers in rows and columns: you **choose** the important ones. Lesson 5.' },
          { icon: 'book', t: 'Two different charts', d: 'For example a line graph and a pie chart: you **link** the two. Lesson 6.' },
          { icon: 'repeat', t: 'Process diagram', d: 'The **stages** of how something is made or how something works. Lesson 7.' },
          { icon: 'map', t: 'Maps', d: 'How a place has **changed**, or a plan for its future. Lesson 8.' }] },
      { type: 'table', anchor: 'xl-marks', kicker: 'Marking', title: 'How your answer is marked', intro: 'The examiner gives a band from 0 to 9 for each of four criteria. Your Task 1 band is the average of the four.', wide: true,
        head: ['Criterion', 'What the examiner looks for'],
        rows: [
          ['Task Achievement', 'You report the **main features**, give a clear **overview** and support it with the right numbers. Nothing important is missing, and nothing is made up.'],
          ['Coherence and Cohesion', 'Your answer is **well organised**: clear paragraphs, a logical order, and linking words used naturally (*while*, *whereas*, *by contrast*).'],
          ['Lexical Resource', 'A **range** of words for trends and comparisons (*rose sharply*, *a slight decline*, *roughly a third*), spelt correctly and not repeated again and again.'],
          ['Grammatical Range and Accuracy', 'A **mix** of simple and complex sentences, correct tenses (the past for past dates, *will* or *is expected to* for the future), and few mistakes.']] },
      { type: 'note', tone: 'tip', title: 'Your target for band 7', text: 'For band 7 in Task Achievement you need a **clear overview** of the main trends or differences. Without an overview, Task Achievement is usually **band 5** at most, however good your English is.' },
      { type: 'steps', anchor: 'xl-plan', kicker: 'The plan', title: 'Four paragraphs for every Task 1',
        items: [
          { t: 'Introduction: one sentence', d: 'Say what the picture shows **in your own words**: paraphrase the task. Do not copy it.' },
          { t: 'Overview: two sentences', d: 'The **main trends** or the **biggest differences**, with **no** numbers. This is the most important paragraph. Lesson 9 is all about it.' },
          { t: 'Body paragraph 1', d: 'The first group of details, with numbers to support them. Compare where you can.' },
          { t: 'Body paragraph 2', d: 'The second group of details, again with numbers and comparisons.' }] },
      { type: 'examples', kicker: 'Paraphrase', title: 'Introduction: say it in your own words', intro: 'Change the words **and** the grammar of the task. Tap to see one way to do it.', hide: true, qLabel: 'The task', aLabel: 'Your introduction',
        items: [
          { q: 'The graph below shows the number of tourists visiting a particular Caribbean island between 2010 and 2017.', a: 'The line graph illustrates how many people visited an island in the Caribbean over a seven-year period, from 2010 to 2017.', why: '*shows* → *illustrates*; *the number of tourists* → *how many people visited*; *between … and* → *over a seven-year period*.' },
          { q: 'The chart below gives information about the percentage of household income spent on five categories in 1990 and 2020.', a: 'The bar chart compares the proportion of their income that households spent on five types of expense in 1990 and 2020.', why: '*gives information about* → *compares*; *percentage* → *proportion*; *categories* → *types of expense*.' }] },
      { type: 'folds', anchor: 'xl-mistakes', kicker: 'Mistakes', title: 'Five mistakes that cost marks',
        items: [
          { icon: 'warn', title: 'No overview', sub: 'The most common reason for a low band', blocks: [{ type: 'text', text: 'Always write an overview: two sentences on the **main** trends or differences, without numbers. Put it straight after the introduction, where the examiner will see it.' }] },
          { icon: 'warn', title: 'Every number, no meaning', sub: 'A list is not a report', blocks: [{ type: 'text', text: 'Do not report every figure. **Select** the important ones (the highest, the lowest, the biggest changes) and **compare** them.' }] },
          { icon: 'warn', title: 'Your opinion or a reason', sub: 'Describe only what you can see', blocks: [{ type: 'text', text: 'Do not write *I think…* or *This is because…*. If the picture does not show it, do not write it.' }] },
          { icon: 'warn', title: 'Copying the task', sub: 'Copied words are not counted', blocks: [{ type: 'text', text: 'Words copied from the task do not count towards your 150, and they show the examiner nothing about your English. Paraphrase.' }] },
          { icon: 'warn', title: 'Too short, or far too long', sub: 'Aim for 160–190 words', blocks: [{ type: 'text', text: 'Under 150 words loses marks. Over about 200 words takes time you need for Task 2, and the extra words rarely add anything.' }] }] },
      { type: 'table', anchor: 'xl-course', kicker: 'The lessons', title: 'What comes next', intro: 'Each lesson has a video, training with exercises (words, grammar and structure), and model answers with the useful expressions highlighted.',
        head: ['Lesson', 'Topic'],
        rows: [['2', 'Line graphs'], ['3', 'Bar charts'], ['4', 'Pie charts'], ['5', 'Tables'], ['6', 'Two different charts'], ['7', 'Process diagrams'], ['8', 'Maps'], ['9', 'Overview']] },
      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: 'You should spend about 20 minutes on Task 1.', answer: true, why: 'Task 2 is worth twice as much, so it needs the other 40 minutes.' },
          { s: 'Task 1 must be at least 250 words.', answer: false, why: '250 is for Task 2. Task 1 needs at least **150** words.' },
          { s: 'You should explain why the numbers changed.', answer: false, why: 'Only describe what the picture shows. Do not give reasons or opinions.' },
          { s: 'The overview should give the main trends without numbers.', answer: true, why: 'Numbers belong in the body paragraphs. The overview is the big picture.' },
          { s: 'Copying the first sentence of the task is a good introduction.', answer: false, why: 'Copied words do not count. Paraphrase the task in your own words.' }] },
      { type: 'recap', anchor: 'xl-sum', title: 'Remember',
        items: ['At least **150 words** in about **20 minutes**.', 'Describe what you **see**: no opinions, no reasons.', 'Four paragraphs: **introduction, overview, two body paragraphs**.', 'The **overview** is the key to band 7.', '**Select** and **compare** the important numbers; do not list them all.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '01', minutes: 40, tone: 'clay', art: 'chart',
    title: 'Introduction to Task 1', subtitle: 'The task, the marking and the plan',
    outcome: 'Know what Task 1 asks for, how it is marked and how to organise an answer.',
    activities: [
      { id: 'watch', short: 'Video', minutes: 15, grouping: 'Alone', title: 'Watch the video', goal: 'Watch the course aims video.', blocks: [{ type: 'text', title: 'Video', text: 'The course aims.' }] },
      { id: 'learn', short: 'Task 1', minutes: 25, grouping: 'Alone', title: 'Learn how Task 1 works', goal: 'Read about the task, the marking and the plan, then check yourself.', blocks: [{ type: 'text', title: 'Task 1', text: 'The task, the marking and the four-paragraph plan.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
