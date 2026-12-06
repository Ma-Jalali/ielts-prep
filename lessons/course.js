/* IELTS PREP · course map — the skills and their lessons. The app itself is in js/, css/, assets/.
   THE COURSE IS ORGANISED BY SKILL, NOT BY WEEK. Each skill has its own lessons, studied in order:
     Skills    1 Listening · 2 Reading · 3 Writing Task 1 (Academic) · 4 Writing Task 2 · 5 Speaking
               (Writing is two parts because each task has its own lessons)
     Language  6 Vocabulary · 7 Grammar   (language systems, not skills)
   The data keeps the app's weeks/days shape: each entry in `weeks` is a SKILL and each of its `days` is a LESSON
   (`day` = the lesson's number in that skill). `units` below makes the app say "Reading · Lesson 3", not "Week 2, Day 3".
   LEVEL: this course is B2 → Band 6.5–7. Lesson ids carry the level: <idPrefix>w<skill>d<lesson>, e.g. ieb2w2d3 =
   B2 · Reading · Lesson 3. A later level gets its own prefix (ieb1…, iec1…) so ids never clash.
   ADD A LESSON — two ways
   A. In the browser (no code): open  #/studio  (side panel → Studio), choose "New page", pick the skill and the lesson
      number, build it with the blocks, then "Download lesson file" and put it in the skill's folder (below), or ask
      Claude to publish your drafts.
   B. By hand: copy lessons/_template.js to <folder>/<id>.js and write the content.
   Then add the lesson to its skill below (status: 'ready', scripts: ['<folder>/<id>.js']).
   Raise the version (index.html ?v= and js/config.js) and run  node tools/build-sw.js .
   LESSON IDS START WITH "ie". The Supabase project is shared with DEC15/DEC10 and the id is the key of every
   student's saved work and class wall, so an IELTS id must never be the same as another course's id.
   Never change an id after students start — to reorder lessons once students have started, add new ids rather than
   renumbering old ones. */
window.DEC15_COURSE = {
  id: 'ielts',          // keeps this class (class list, chat, announcements, boards) apart from the other courses — never change
  idPrefix: 'ieb2',     // every lesson id starts with this: 'ie' + the level (b2)
  units: { unit: 'Part', lesson: 'Lesson' },   // the course is by part: "Reading · Lesson 3"
  /* The parts come in two groups (each part's `group`): the four macro skills, and the language systems behind them
     (vocabulary and grammar are not skills). Each group has its own heading in the side panel and on the home page. */
  groups: [
    { id: 'skills', title: 'Skills', blurb: 'Listening, Reading, Writing and Speaking: the four parts of the test.' },
    { id: 'language', title: 'Language', blurb: 'The vocabulary and grammar behind every skill.' }
  ],
  level: { id: 'b2', title: 'B2 → Band 6.5–7' },
  root: '',             // lessons and pictures live at the top of the site
  code: 'IELTS',
  title: 'IELTS Preparation',
  topic: 'Academic IELTS · B2 → Band 6.5–7',
  intro: 'The four skills of the test, and the language behind them. Start anywhere: each part has its own lessons, in order.',
  heroImage: 'assets/ui/library/hero.svg',
  heroAlt: '',
  sideCard: { name: 'IELTS Preparation', note: 'Academic · Band 6.5–7' },
  // Settings (gear at the foot of the side panel) → Side panel colour. The first one is the default.
  sideColours: [['light', 'Light', '#ffffff'], ['midnight', 'Midnight', '#18213f'], ['ielts', 'IELTS red', '#a3182c'], ['indigo', 'Indigo', '#252b6b'], ['navy', 'Navy', '#1a355e'], ['teal', 'Teal', '#0f5c63'], ['eucalypt', 'Eucalypt', '#4f7d74'], ['forest', 'Forest', '#23553c'], ['plum', 'Plum', '#4b2a68'], ['cocoa', 'Cocoa', '#5a3e32'], ['slate', 'Slate', '#364152'], ['charcoal', 'Charcoal', '#424242'], ['black', 'Black', '#000000']],
  defaultLesson: 'ieblocks',           // opens when no lesson is chosen yet; the first ready lesson is used instead once there is one
  galleryLesson: 'ieblocks',           // Studio links to it
  scripts: ['lessons/guide.js'],       // loaded before every lesson: the Course calendar and Assessments pages
  downloads: [],                       // side panel → Downloads (see the DEC10 course for the format)
  printables: [],                      // side panel → Photocopiables (teachers only)
  /* Menus hidden from students by default. The teacher hides or shows them for the whole class in the side panel →
     Settings (gear) → "Side panel for students"; that live switch then replaces this list.
     Keys: 'calendar', 'assessments', 'band' (Band calculator), 'board', 'chats', 'shared', 'picker' (Name wheel). */
  menusHidden: [],
  /* Pages outside the skills: not on the course map, opened by a link (the Block gallery is linked from Studio). */
  pages: [
    { id: 'ieblocks', status: 'ready', title: 'Block gallery', where: 'Studio', art: 'research',
      parts: ['IELTS Reading', 'IELTS Listening', 'IELTS Writing', 'IELTS Speaking', 'Media', 'Grammar & vocabulary', 'Teach', 'Practise', 'Write', 'Listen & read', 'Layout', 'Class games'],
      stages: ['reading', 'listening', 'writing', 'speaking', 'media2', 'language', 'teach', 'practise', 'write', 'media', 'layout', 'games'], tones: ['blue', 'teal', 'clay', 'plum', 'amber', 'green', 'amber', 'teal', 'clay', 'blue', 'plum', 'green'],
      scripts: ['lessons/studio/ieblocks.js'] }
  ],
  /* THE SKILLS. Each part: n (its number; never change), theme (name), color, group, art (its icon), short, tag (one line under the name),
     tone, folder (where its lesson files go), summary, and days = its lessons, in the order students study them.
     A lesson: { id: 'ieb2w<n>d<lesson>', day: <lesson number>, status: 'soon' | 'ready', title, sub, art, parts, scripts }
     ('soon' shows it as planned; 'ready' publishes it). The lessons are still to be planned. */
  map: [
    { n: 1, label: 'Listening', sub: 'To plan' },
    { n: 2, label: 'Reading', sub: 'To plan' },
    { n: 3, label: 'Writing Task 1', sub: 'To plan' },
    { n: 4, label: 'Writing Task 2', sub: 'To plan' },
    { n: 5, label: 'Speaking', sub: 'To plan' },
    { n: 6, label: 'Vocabulary', sub: 'To plan' },
    { n: 7, label: 'Grammar', sub: 'To plan' }
  ],
  weeks: [
    { n: 1, theme: 'Listening', color: '#0e8a8f', group: 'skills', art: 'listening', short: 'Listening', tag: '4 parts · 40 questions', tone: 'teal', folder: 'lessons/b2/listening', summary: '',
      /* Learn · Practise · Test. Each group owns a block of lesson numbers (base + 1 … base + size), so every exercise has a
         fixed place and a fixed id: Part 2 · Exercise 7 = lesson 207 = id ieb2w1d207; Practice test 3 = 2003. A place with no
         lesson yet shows as "coming soon". Rename anything here; never change a base once students have started. */
      sections: [
        { id: 'learn', title: 'Learn', icon: 'book', blurb: 'Strategy lessons: how the test works and how to approach each part. Start here, in order.', groups: [
          { id: 'learn', title: 'Strategy lessons', base: 0, size: 5, map: true, slots: ['Listening overview', 'Part 1: everyday conversation', 'Part 2: everyday monologue', 'Part 3: academic discussion', 'Part 4: academic lecture'] }] },
        { id: 'practise', title: 'Practise', icon: 'target', blurb: 'Short exercises, one part of the test at a time. Choose a part, then an exercise.', groups: [
          { id: 'part1', qs: 'Questions 1–10', title: 'Part 1', by: 'By part', sub: 'A conversation in an everyday context', base: 100, size: 25 },
          { id: 'part2', qs: 'Questions 11–20', title: 'Part 2', by: 'By part', sub: 'A monologue in an everyday context', base: 200, size: 25 },
          { id: 'part3', qs: 'Questions 21–30', title: 'Part 3', by: 'By part', sub: 'A discussion in an educational context', base: 300, size: 25 },
          { id: 'part4', qs: 'Questions 31–40', title: 'Part 4', by: 'By part', sub: 'A lecture on an academic subject', base: 400, size: 25 }] },
        { id: 'test', title: 'Test', icon: 'clock', blurb: 'Full practice tests: all four parts, 40 questions, about 30 minutes, under test conditions.', groups: [
          { id: 'tests', title: 'Practice tests', base: 2000, size: 10, test: true, meta: '4 parts · 40 questions · about 30 minutes', chips: ['Part 1', 'Part 2', 'Part 3', 'Part 4', 'Key & scripts'] }] }
      ],
      days: [
        { id: 'ieb2w1d1', day: 1, status: 'ready', title: 'Listening overview', sub: 'Two videos, the four parts, the day of the test and the marking', art: 'listening', parts: ['Lesson 1'], stages: ['learn'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d1.js'] },
        { id: 'ieb2w1d2', day: 2, status: 'ready', title: 'Part 1: everyday conversation', sub: 'Tips, answer types and in-class exercises', art: 'listening', parts: ['Lesson 2'], stages: ['learn'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d2.js'] },
        { id: 'ieb2w1d3', day: 3, status: 'ready', title: 'Part 2: everyday monologue', sub: 'Tips, maps and in-class exercises', art: 'listening', parts: ['Lesson 3'], stages: ['learn'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d3.js'] },
        { id: 'ieb2w1d4', day: 4, status: 'ready', title: 'Part 3: academic discussion', sub: 'Tips, speakers and opinions, and in-class exercises', art: 'listening', parts: ['Lesson 4'], stages: ['learn'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d4.js'] },
        { id: 'ieb2w1d5', day: 5, status: 'ready', title: 'Part 4: academic lecture', sub: 'Tips, signpost words and in-class exercises', art: 'listening', parts: ['Lesson 5'], stages: ['learn'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d5.js'] },
        { id: 'ieb2w1d101', day: 101, status: 'ready', title: 'A university course enquiry', sub: 'Note and form completion', art: 'listening', parts: ['Exercise 1'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d101.js'] },
        { id: 'ieb2w1d102', day: 102, status: 'ready', title: 'A job at a call centre', sub: 'Multiple choice and map labelling', art: 'listening', parts: ['Exercise 2'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d102.js'] },
        { id: 'ieb2w1d103', day: 103, status: 'ready', title: 'Volunteering abroad', sub: 'Note completion and short-answer questions', art: 'listening', parts: ['Exercise 3'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d103.js'] },
        { id: 'ieb2w1d104', day: 104, status: 'ready', title: 'A job at a sports centre', sub: 'Note completion', art: 'listening', parts: ['Exercise 4'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d104.js'] },
        { id: 'ieb2w1d105', day: 105, status: 'ready', title: 'Sharing a flat', sub: 'Table and note completion', art: 'listening', parts: ['Exercise 5'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d105.js'] },
        { id: 'ieb2w1d106', day: 106, status: 'ready', title: 'A television repair', sub: 'Note completion, short-answer questions and multiple choice', art: 'listening', parts: ['Exercise 6'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d106.js'] },
        { id: 'ieb2w1d107', day: 107, status: 'ready', title: 'A survey on eating habits', sub: 'Multiple choice (with pictures) and form completion', art: 'listening', parts: ['Exercise 7'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d107.js'] },
        { id: 'ieb2w1d108', day: 108, status: 'ready', title: 'Student interviews', sub: 'Form completion', art: 'listening', parts: ['Exercise 8'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d108.js'] },
        { id: 'ieb2w1d109', day: 109, status: 'ready', title: 'A music festival', sub: 'Multiple choice, table completion and short answers', art: 'listening', parts: ['Exercise 9'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d109.js'] },
        { id: 'ieb2w1d110', day: 110, status: 'ready', title: 'A media survey', sub: 'Form completion, listing and multiple choice', art: 'listening', parts: ['Exercise 10'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d110.js'] },
        { id: 'ieb2w1d111', day: 111, status: 'ready', title: 'Photography courses', sub: 'Table completion and multiple choice', art: 'listening', parts: ['Exercise 11'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d111.js'] },
        { id: 'ieb2w1d112', day: 112, status: 'ready', title: 'Registering for a conference', sub: 'Note completion', art: 'listening', parts: ['Exercise 12'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d112.js'] },
        { id: 'ieb2w1d113', day: 113, status: 'ready', title: 'Harbour cruises', sub: 'Table and sentence completion', art: 'listening', parts: ['Exercise 13'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d113.js'] },
        { id: 'ieb2w1d114', day: 114, status: 'ready', title: 'A city bus tour', sub: 'Form completion, multiple choice and matching', art: 'listening', parts: ['Exercise 14'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d114.js'] },
        { id: 'ieb2w1d115', day: 115, status: 'ready', title: 'Joining the university library', sub: 'Form completion, plan labelling and note completion', art: 'listening', parts: ['Exercise 15'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d115.js'] },
        { id: 'ieb2w1d116', day: 116, status: 'ready', title: 'Friends of the Arts Centre', sub: 'Multiple choice and sentence completion', art: 'listening', parts: ['Exercise 16'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d116.js'] },
        { id: 'ieb2w1d117', day: 117, status: 'ready', title: 'Finding a flat in Newbridge', sub: 'Map labelling, matching and sentence completion', art: 'listening', parts: ['Exercise 17'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d117.js'] },
        { id: 'ieb2w1d118', day: 118, status: 'ready', title: 'College trips', sub: 'Note and sentence completion', art: 'listening', parts: ['Exercise 18'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d118.js'] },
        { id: 'ieb2w1d119', day: 119, status: 'ready', title: 'A school trip to Peru', sub: 'Note completion', art: 'listening', parts: ['Exercise 19'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d119.js'] },
        { id: 'ieb2w1d120', day: 120, status: 'ready', title: 'Tickets for a robot exhibition', sub: 'Note completion', art: 'listening', parts: ['Exercise 20'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d120.js'] },
        { id: 'ieb2w1d121', day: 121, status: 'ready', title: 'Buying a radio and a store card', sub: 'Table completion', art: 'listening', parts: ['Exercise 21'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d121.js'] },
        { id: 'ieb2w1d122', day: 122, status: 'ready', title: 'A police report and Emma Darwin', sub: 'Form and note completion', art: 'listening', parts: ['Exercise 22'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d122.js'] },
        { id: 'ieb2w1d123', day: 123, status: 'ready', title: 'Volunteering for the environment', sub: 'Note and table completion', art: 'listening', parts: ['Exercise 23'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d123.js'] },
        { id: 'ieb2w1d124', day: 124, status: 'ready', title: 'Booking an eco-tourism holiday', sub: 'Note and table completion', art: 'listening', parts: ['Exercise 24'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d124.js'] },
        { id: 'ieb2w1d125', day: 125, status: 'ready', title: 'Joining an international social club', sub: 'Form completion and multiple choice', art: 'listening', parts: ['Exercise 25'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d125.js'] },
        { id: 'ieb2w1d201', day: 201, status: 'ready', title: 'The London congestion charge', sub: 'Note completion and sentence completion', art: 'listening', parts: ['Exercise 1'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d201.js'] },
        { id: 'ieb2w1d202', day: 202, status: 'ready', title: 'Clubs and societies at the Students’ Union', sub: 'Short-answer questions and sentence completion', art: 'listening', parts: ['Exercise 2'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d202.js'] },
        { id: 'ieb2w1d203', day: 203, status: 'ready', title: 'Travel facts: the Scottish Highlands', sub: 'Note completion and multiple choice (two answers)', art: 'listening', parts: ['Exercise 3'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d203.js'] },
        { id: 'ieb2w1d204', day: 204, status: 'ready', title: 'The Ashmolean Museum in Oxford', sub: 'Note completion and table completion', art: 'listening', parts: ['Exercise 4'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d204.js'] },
        { id: 'ieb2w1d205', day: 205, status: 'ready', title: 'Cranley Hill Primary School', sub: 'Multiple choice and map labelling', art: 'listening', parts: ['Exercise 5'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d205.js'] },
        { id: 'ieb2w1d206', day: 206, status: 'ready', title: 'A tour guide’s welcome to Rotorua', sub: 'Map labelling and table completion', art: 'listening', parts: ['Exercise 6'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d206.js'] },
        { id: 'ieb2w1d207', day: 207, status: 'ready', title: 'This evening on Radio 6', sub: 'Table and summary completion', art: 'listening', parts: ['Exercise 7'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d207.js'] },
        { id: 'ieb2w1d208', day: 208, status: 'ready', title: 'A talk on healthy eating', sub: 'Note completion', art: 'listening', parts: ['Exercise 8'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d208.js'] },
        { id: 'ieb2w1d209', day: 209, status: 'ready', title: 'Ten ways to slow down your life', sub: 'Note completion', art: 'listening', parts: ['Exercise 9'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d209.js'] },
        { id: 'ieb2w1d210', day: 210, status: 'ready', title: 'The Museum of Anthropology, Vancouver', sub: 'Short answers, plan labelling, sentence completion and a timetable', art: 'listening', parts: ['Exercise 10'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d210.js'] },
        { id: 'ieb2w1d211', day: 211, status: 'ready', title: 'The golden rules of listening', sub: 'Multiple-answer question and note completion', art: 'listening', parts: ['Exercise 11'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d211.js'] },
        { id: 'ieb2w1d212', day: 212, status: 'ready', title: 'Worldwide Student Projects', sub: 'Short answer, table completion and flow-chart completion', art: 'listening', parts: ['Exercise 12'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d212.js'] },
        { id: 'ieb2w1d213', day: 213, status: 'ready', title: 'Getting involved in Sport Aid', sub: 'Short-answer questions and multiple choice', art: 'listening', parts: ['Exercise 13'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d213.js'] },
        { id: 'ieb2w1d214', day: 214, status: 'ready', title: 'The Park Hill teen programme', sub: 'Table completion, plan labelling and flow-chart completion', art: 'listening', parts: ['Exercise 14'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d214.js'] },
        { id: 'ieb2w1d215', day: 215, status: 'ready', title: 'Benchmark Consulting: past and future', sub: 'Table completion, matching and summary completion', art: 'listening', parts: ['Exercise 15'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d215.js'] },
        { id: 'ieb2w1d216', day: 216, status: 'ready', title: 'Banks and debit cards for new students', sub: 'Matching and diagram labelling', art: 'listening', parts: ['Exercise 16'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d216.js'] },
        { id: 'ieb2w1d217', day: 217, status: 'ready', title: 'Machines for a new building', sub: 'Matching and diagram labelling', art: 'listening', parts: ['Exercise 17'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d217.js'] },
        { id: 'ieb2w1d218', day: 218, status: 'ready', title: 'Growing your own vegetables', sub: 'Plan labelling, flow-chart completion and diagram labelling', art: 'listening', parts: ['Exercise 18'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d218.js'] },
        { id: 'ieb2w1d219', day: 219, status: 'ready', title: 'A tour of the college library', sub: 'Short-answer questions', art: 'listening', parts: ['Exercise 19'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d219.js'] },
        { id: 'ieb2w1d220', day: 220, status: 'ready', title: 'Staff briefing at a pop festival', sub: 'Map labelling, sentence completion and table completion', art: 'listening', parts: ['Exercise 20'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d220.js'] },
        { id: 'ieb2w1d221', day: 221, status: 'ready', title: 'Visiting a science festival', sub: 'Multiple choice and matching', art: 'listening', parts: ['Exercise 21'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d221.js'] },
        { id: 'ieb2w1d222', day: 222, status: 'ready', title: 'A first day at Coppersmith Engineering', sub: 'Sentence completion and matching', art: 'listening', parts: ['Exercise 22'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d222.js'] },
        { id: 'ieb2w1d223', day: 223, status: 'ready', title: 'The history of luxury rail travel', sub: 'Note completion and table completion', art: 'listening', parts: ['Exercise 23'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d223.js'] },
        { id: 'ieb2w1d224', day: 224, status: 'ready', title: 'The Red Cross and first aid', sub: 'Note completion and chart labelling', art: 'listening', parts: ['Exercise 24'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d224.js'] },
        { id: 'ieb2w1d225', day: 225, status: 'ready', title: 'A short history of the car', sub: 'Note completion and table completion', art: 'listening', parts: ['Exercise 25'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d225.js'] },
        { id: 'ieb2w1d301', day: 301, status: 'ready', title: 'Planning a new sports centre', sub: 'Matching lists and classification', art: 'listening', parts: ['Exercise 1'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d301.js'] },
        { id: 'ieb2w1d302', day: 302, status: 'ready', title: 'Ethics in science', sub: 'Multiple choice and multiple-answer questions', art: 'listening', parts: ['Exercise 2'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d302.js'] },
        { id: 'ieb2w1d303', day: 303, status: 'ready', title: 'An online music course', sub: 'Multiple-answer questions, list completion and short answers', art: 'listening', parts: ['Exercise 3'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d303.js'] },
        { id: 'ieb2w1d304', day: 304, status: 'ready', title: 'A survey of computer access', sub: 'Multiple choice and matching', art: 'listening', parts: ['Exercise 4'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d304.js'] },
        { id: 'ieb2w1d305', day: 305, status: 'ready', title: 'An essay on captive breeding', sub: 'Multiple-answer question, note completion and classification', art: 'listening', parts: ['Exercise 5'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d305.js'] },
        { id: 'ieb2w1d306', day: 306, status: 'ready', title: 'A presentation on waste in cities', sub: 'Graph labelling, table completion and listing', art: 'listening', parts: ['Exercise 6'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d306.js'] },
        { id: 'ieb2w1d307', day: 307, status: 'ready', title: 'Warning signs of a volcanic eruption', sub: 'Diagram labelling', art: 'listening', parts: ['Exercise 7'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d307.js'] },
        { id: 'ieb2w1d308', day: 308, status: 'ready', title: 'Couch potatoes: a seminar on TV', sub: 'Chart labelling and multiple choice', art: 'listening', parts: ['Exercise 8'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d308.js'] },
        { id: 'ieb2w1d309', day: 309, status: 'ready', title: 'A science-fiction writer’s predictions', sub: 'Note completion', art: 'listening', parts: ['Exercise 9'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d309.js'] },
        { id: 'ieb2w1d310', day: 310, status: 'ready', title: 'The end of oil: a tutorial', sub: 'Sentence completion, pie chart labelling and table', art: 'listening', parts: ['Exercise 10'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d310.js'] },
        { id: 'ieb2w1d311', day: 311, status: 'ready', title: 'H. G. Wells and the future', sub: 'Matching and short-answer questions', art: 'listening', parts: ['Exercise 11'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d311.js'] },
        { id: 'ieb2w1d312', day: 312, status: 'ready', title: 'A group project on extreme weather', sub: 'Note completion, matching and diagram labelling', art: 'listening', parts: ['Exercise 12'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d312.js'] },
        { id: 'ieb2w1d313', day: 313, status: 'ready', title: 'A project on renewable energy', sub: 'Short answers, flow-chart completion and summary completion', art: 'listening', parts: ['Exercise 13'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d313.js'] },
        { id: 'ieb2w1d314', day: 314, status: 'ready', title: 'Planning a field trip on native languages', sub: 'Multiple choice and map labelling', art: 'listening', parts: ['Exercise 14'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d314.js'] },
        { id: 'ieb2w1d315', day: 315, status: 'ready', title: 'A pronunciation project', sub: 'Multiple choice (two answers), matching and short-answer questions', art: 'listening', parts: ['Exercise 15'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d315.js'] },
        { id: 'ieb2w1d316', day: 316, status: 'ready', title: 'Working on a dissertation', sub: 'Multiple-answer questions, matching and short answers', art: 'listening', parts: ['Exercise 16'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d316.js'] },
        { id: 'ieb2w1d317', day: 317, status: 'ready', title: 'Planning a project on relationships', sub: 'Multiple choice and flow-chart completion', art: 'listening', parts: ['Exercise 17'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d317.js'] },
        { id: 'ieb2w1d318', day: 318, status: 'ready', title: 'A presentation on lifelong friendships', sub: 'Multiple choice and flow-chart completion', art: 'listening', parts: ['Exercise 18'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d318.js'] },
        { id: 'ieb2w1d319', day: 319, status: 'ready', title: 'Returning a faulty breadmaker', sub: 'Flow-chart and form completion', art: 'listening', parts: ['Exercise 19'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d319.js'] },
        { id: 'ieb2w1d320', day: 320, status: 'ready', title: 'An assignment on zoos', sub: 'Multiple-answer questions and summary completion', art: 'listening', parts: ['Exercise 20'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d320.js'] },
        { id: 'ieb2w1d321', day: 321, status: 'ready', title: 'An assignment on museums', sub: 'Sentence completion and matching', art: 'listening', parts: ['Exercise 21'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d321.js'] },
        { id: 'ieb2w1d322', day: 322, status: 'ready', title: 'The history of postage stamps', sub: 'Multiple choice and note completion', art: 'listening', parts: ['Exercise 22'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d322.js'] },
        { id: 'ieb2w1d323', day: 323, status: 'ready', title: 'John Gould and his bird prints', sub: 'Listing, table completion and short answers', art: 'listening', parts: ['Exercise 23'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d323.js'] },
        { id: 'ieb2w1d324', day: 324, status: 'ready', title: 'Planning two science experiments', sub: 'Sentence completion, summary completion and short answers', art: 'listening', parts: ['Exercise 24'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d324.js'] },
        { id: 'ieb2w1d325', day: 325, status: 'ready', title: 'Planning a computer programming lesson', sub: 'Matching and flow-chart completion', art: 'listening', parts: ['Exercise 25'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d325.js'] },
        { id: 'ieb2w1d401', day: 401, status: 'ready', title: 'The trumpet', sub: 'Diagram labelling and note completion', art: 'listening', parts: ['Exercise 1'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d401.js'] },
        { id: 'ieb2w1d402', day: 402, status: 'ready', title: 'Wikipedia: how it works', sub: 'Short answers, flow chart and summary completion', art: 'listening', parts: ['Exercise 2'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d402.js'] },
        { id: 'ieb2w1d403', day: 403, status: 'ready', title: 'Psychometric testing', sub: 'Sentence completion, multiple choice and short answers', art: 'listening', parts: ['Exercise 3'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d403.js'] },
        { id: 'ieb2w1d404', day: 404, status: 'ready', title: 'The Emergency Watch', sub: 'Short answers and diagram labelling', art: 'listening', parts: ['Exercise 4'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d404.js'] },
        { id: 'ieb2w1d405', day: 405, status: 'ready', title: 'Children and learning: baby talk', sub: 'Sentence completion and multiple choice', art: 'listening', parts: ['Exercise 5'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d405.js'] },
        { id: 'ieb2w1d406', day: 406, status: 'ready', title: 'A lecture on art in Bali', sub: 'Table and note completion', art: 'listening', parts: ['Exercise 6'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d406.js'] },
        { id: 'ieb2w1d407', day: 407, status: 'ready', title: 'How local people feel about tourists', sub: 'Flow chart and summary completion', art: 'listening', parts: ['Exercise 7'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d407.js'] },
        { id: 'ieb2w1d408', day: 408, status: 'ready', title: 'The Fayum mummy portraits', sub: 'Sentence completion and multiple choice', art: 'listening', parts: ['Exercise 8'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d408.js'] },
        { id: 'ieb2w1d409', day: 409, status: 'ready', title: 'São Paulo: why people move to the city', sub: 'Correcting a fact sheet and table completion', art: 'listening', parts: ['Exercise 9'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d409.js'] },
        { id: 'ieb2w1d410', day: 410, status: 'ready', title: 'Waves and tsunamis', sub: 'Diagram labelling and note completion', art: 'listening', parts: ['Exercise 10'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d410.js'] },
        { id: 'ieb2w1d411', day: 411, status: 'ready', title: 'Making the most of your memory', sub: 'Note completion, sentence completion and multiple choice', art: 'listening', parts: ['Exercise 11'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d411.js'] },
        { id: 'ieb2w1d412', day: 412, status: 'ready', title: 'The house of the future', sub: 'Multiple choice, diagram labelling and table completion', art: 'listening', parts: ['Exercise 12'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d412.js'] },
        { id: 'ieb2w1d413', day: 413, status: 'ready', title: 'A short history of cinema', sub: 'Table completion, flow chart and note completion', art: 'listening', parts: ['Exercise 13'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d413.js'] },
        { id: 'ieb2w1d414', day: 414, status: 'ready', title: 'CFCs and the ozone layer', sub: 'Table completion and matching', art: 'listening', parts: ['Exercise 14'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d414.js'] },
        { id: 'ieb2w1d415', day: 415, status: 'ready', title: 'Recent changes in family structure', sub: 'Sentence completion, short answers and multiple choice', art: 'listening', parts: ['Exercise 15'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d415.js'] },
        { id: 'ieb2w1d416', day: 416, status: 'ready', title: 'Amateur journalism', sub: 'Sentence completion and flow chart', art: 'listening', parts: ['Exercise 16'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d416.js'] },
        { id: 'ieb2w1d417', day: 417, status: 'ready', title: 'Blogs and blogging', sub: 'Summary completion and flow chart', art: 'listening', parts: ['Exercise 17'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d417.js'] },
        { id: 'ieb2w1d418', day: 418, status: 'ready', title: 'The history of jeans', sub: 'Sentence completion', art: 'listening', parts: ['Exercise 18'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d418.js'] },
        { id: 'ieb2w1d419', day: 419, status: 'ready', title: 'The life cycle of a product', sub: 'Sentence completion and flow chart', art: 'listening', parts: ['Exercise 19'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d419.js'] },
        { id: 'ieb2w1d420', day: 420, status: 'ready', title: 'Changing the school calendar', sub: 'Multiple choice and summary completion', art: 'listening', parts: ['Exercise 20'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d420.js'] },
        { id: 'ieb2w1d421', day: 421, status: 'ready', title: 'The European starling', sub: 'Note completion and multiple choice', art: 'listening', parts: ['Exercise 21'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d421.js'] },
        { id: 'ieb2w1d422', day: 422, status: 'ready', title: 'Computer viruses', sub: 'Multiple choice and listing', art: 'listening', parts: ['Exercise 22'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d422.js'] },
        { id: 'ieb2w1d423', day: 423, status: 'ready', title: 'The first railways', sub: 'Table completion and multiple choice', art: 'listening', parts: ['Exercise 23'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d423.js'] },
        { id: 'ieb2w1d424', day: 424, status: 'ready', title: 'Early human migrations', sub: 'Note completion', art: 'listening', parts: ['Exercise 24'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d424.js'] },
        { id: 'ieb2w1d425', day: 425, status: 'ready', title: 'A company training scheme', sub: 'Multiple choice and sentence completion', art: 'listening', parts: ['Exercise 25'], stages: ['ex'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d425.js'] },
        { id: 'ieb2w1d2001', day: 2001, status: 'ready', title: 'Cambridge IELTS 21 · Test 1', book: 'Cambridge IELTS 21', sub: '4 parts · 40 questions · about 30 minutes', art: 'listening', parts: ['Test 1'], stages: ['test'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d2001.js'] },
        { id: 'ieb2w1d2002', day: 2002, status: 'ready', title: 'Cambridge IELTS 21 · Test 2', book: 'Cambridge IELTS 21', sub: '4 parts · 40 questions · about 30 minutes', art: 'listening', parts: ['Test 2'], stages: ['test'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d2002.js'] },
        { id: 'ieb2w1d2003', day: 2003, status: 'ready', title: 'Cambridge IELTS 21 · Test 3', book: 'Cambridge IELTS 21', sub: '4 parts · 40 questions · about 30 minutes', art: 'listening', parts: ['Test 3'], stages: ['test'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d2003.js'] },
        { id: 'ieb2w1d2004', day: 2004, status: 'ready', title: 'Cambridge IELTS 21 · Test 4', book: 'Cambridge IELTS 21', sub: '4 parts · 40 questions · about 30 minutes', art: 'listening', parts: ['Test 4'], stages: ['test'], tones: ['teal'], scripts: ['lessons/b2/listening/ieb2w1d2004.js'] },
      ] },
    { n: 2, theme: 'Reading', color: '#2b67d1', group: 'skills', art: 'reading', short: 'Reading', tag: '3 passages · 60 minutes', tone: 'blue', folder: 'lessons/b2/reading', summary: '',
      /* Learn · Practise · Test, as in Listening. Learn: the teacher's training notes ("Reading", RAD TIME), one lesson per
         question family, each with its exercises. Never change a base once students have started. */
      sections: [
        { id: 'learn', title: 'Learn', icon: 'book', blurb: 'Training lessons: how the Reading test works, then one lesson for each of the 12 types of question, in the same order as Practise.', groups: [
          { id: 'learn', title: 'Training lessons', base: 0, size: 14, map: true, slots: ['Reading overview', 'Completion tasks: the method', 'Short-answer questions', 'Note, table, flow chart and diagram completion', 'True / False / Not Given and Yes / No / Not Given', 'Sentence completion without a box', 'Sentence completion with a box', 'Summary completion without a box', 'Summary completion with a box', 'Matching', 'Classification', 'Finding information in paragraphs', 'Paragraph headings', 'Multiple choice and pick from a list'],
            kinds: [null, null, 'short', 'notes', 'tfng', 'sent', 'ends', 'sum', 'sumbox', 'match', 'class', 'para', 'head', 'mcq'] }] },
        { id: 'practise', title: 'Practise', icon: 'target', blurb: 'Exercises for each of the 12 types of question, in the same order as Learn: choose a type, then an exercise.', groups: [
          { id: 'short', title: 'Short-answer questions', sub: 'Answer each question in a few words', base: 100, size: 99, open: true, noun: 'Exercise', learn: 'ieb2w2d3' },
          { id: 'notes', title: 'Note, table, flow chart and diagram completion', sub: 'Complete notes, tables, flow charts and diagrams', base: 200, size: 99, open: true, noun: 'Exercise', learn: 'ieb2w2d4' },
          { id: 'tfng', title: 'True / False / Not Given and Yes / No / Not Given', sub: 'Check each statement against the passage', base: 300, size: 99, open: true, noun: 'Exercise', learn: 'ieb2w2d5' },
          { id: 'sent', title: 'Sentence completion without a box', sub: 'Complete sentences with words from the passage', base: 400, size: 99, open: true, noun: 'Exercise', learn: 'ieb2w2d6' },
          { id: 'ends', title: 'Sentence completion with a box', sub: 'Choose the right ending from a box', base: 500, size: 99, open: true, noun: 'Exercise', learn: 'ieb2w2d7' },
          { id: 'sum', title: 'Summary completion without a box', sub: 'Complete a summary with words from the passage', base: 600, size: 99, open: true, noun: 'Exercise', learn: 'ieb2w2d8' },
          { id: 'sumbox', title: 'Summary completion with a box', sub: 'Complete a summary with words from a box', base: 700, size: 99, open: true, noun: 'Exercise', learn: 'ieb2w2d9' },
          { id: 'match', title: 'Matching', sub: 'Match statements to people, places or things', base: 800, size: 99, open: true, noun: 'Exercise', learn: 'ieb2w2d10' },
          { id: 'class', title: 'Classification', sub: 'Sort statements into groups', base: 900, size: 99, open: true, noun: 'Exercise', learn: 'ieb2w2d11' },
          { id: 'para', title: 'Finding information in paragraphs', sub: 'Find the paragraph that contains the information', base: 1000, size: 99, open: true, noun: 'Exercise', learn: 'ieb2w2d12' },
          { id: 'head', title: 'Paragraph headings', sub: 'Choose a heading for each paragraph', base: 1100, size: 99, open: true, noun: 'Exercise', learn: 'ieb2w2d13' },
          { id: 'mcq', title: 'Multiple choice and pick from a list', sub: 'One answer, or several from a longer list', base: 1200, size: 99, open: true, noun: 'Exercise', learn: 'ieb2w2d14' }] },
        { id: 'test', title: 'Test', icon: 'clock', blurb: 'Full Academic practice tests: three passages, 40 questions, 60 minutes, under test conditions.', groups: [
          { id: 'tests', title: 'Practice tests', base: 2000, size: 10, test: true, meta: 'Academic · 3 passages · 40 questions · 60 minutes', chips: ['Passage 1', 'Passage 2', 'Passage 3', 'Answer key'] }] }
      ],
      days: [
        { id: 'ieb2w2d1', day: 1, status: 'ready', title: 'Reading overview', sub: 'The test, the scores and how to improve', art: 'reading', parts: ['Lesson 1'], stages: ['learn'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1.js'] },
        { id: 'ieb2w2d2', day: 2, status: 'ready', title: 'Completion tasks: the method', sub: 'The golden rules and four steps for every gap', art: 'reading', parts: ['Lesson 2'], stages: ['learn'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d2.js'] },
        { id: 'ieb2w2d3', day: 3, status: 'ready', title: 'Short-answer questions', sub: 'Answer each question in a few words', art: 'reading', parts: ['Lesson 3'], stages: ['learn'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d3.js'] },
        { id: 'ieb2w2d4', day: 4, status: 'ready', title: 'Note, table, flow chart and diagram completion', sub: 'Complete notes, tables, flow charts and diagrams', art: 'reading', parts: ['Lesson 4'], stages: ['learn'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d4.js'] },
        { id: 'ieb2w2d5', day: 5, status: 'ready', title: 'True / False / Not Given and Yes / No / Not Given', sub: 'Check each statement against the passage', art: 'reading', parts: ['Lesson 5'], stages: ['learn'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d5.js'] },
        { id: 'ieb2w2d6', day: 6, status: 'ready', title: 'Sentence completion without a box', sub: 'Complete sentences with words from the passage', art: 'reading', parts: ['Lesson 6'], stages: ['learn'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d6.js'] },
        { id: 'ieb2w2d7', day: 7, status: 'ready', title: 'Sentence completion with a box', sub: 'Choose the right ending from a box', art: 'reading', parts: ['Lesson 7'], stages: ['learn'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d7.js'] },
        { id: 'ieb2w2d8', day: 8, status: 'ready', title: 'Summary completion without a box', sub: 'Complete a summary with words from the passage', art: 'reading', parts: ['Lesson 8'], stages: ['learn'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d8.js'] },
        { id: 'ieb2w2d9', day: 9, status: 'ready', title: 'Summary completion with a box', sub: 'Complete a summary with words from a box', art: 'reading', parts: ['Lesson 9'], stages: ['learn'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d9.js'] },
        { id: 'ieb2w2d10', day: 10, status: 'ready', title: 'Matching', sub: 'Match statements to people, places or things', art: 'reading', parts: ['Lesson 10'], stages: ['learn'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d10.js'] },
        { id: 'ieb2w2d11', day: 11, status: 'ready', title: 'Classification', sub: 'Sort statements into groups', art: 'reading', parts: ['Lesson 11'], stages: ['learn'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d11.js'] },
        { id: 'ieb2w2d12', day: 12, status: 'ready', title: 'Finding information in paragraphs', sub: 'Find the paragraph that contains the information', art: 'reading', parts: ['Lesson 12'], stages: ['learn'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d12.js'] },
        { id: 'ieb2w2d13', day: 13, status: 'ready', title: 'Paragraph headings', sub: 'Choose a heading for each paragraph', art: 'reading', parts: ['Lesson 13'], stages: ['learn'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d13.js'] },
        { id: 'ieb2w2d14', day: 14, status: 'ready', title: 'Multiple choice and pick from a list', sub: 'One answer, or several from a longer list', art: 'reading', parts: ['Lesson 14'], stages: ['learn'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d14.js'] },
        { id: 'ieb2w2d101', day: 101, status: 'ready', title: 'Coral reefs', sub: 'Short-answer questions', art: 'reading', parts: ['Exercise 1'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d101.js'] },
        { id: 'ieb2w2d102', day: 102, status: 'ready', title: 'Smashing stereotypes', sub: 'Short-answer questions', art: 'reading', parts: ['Exercise 2'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d102.js'] },
        { id: 'ieb2w2d103', day: 103, status: 'ready', title: 'Food trivia', sub: 'Short-answer questions', art: 'reading', parts: ['Exercise 3'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d103.js'] },
        { id: 'ieb2w2d104', day: 104, status: 'ready', title: 'Fruitful drinking', sub: 'Short-answer questions', art: 'reading', parts: ['Exercise 4'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d104.js'] },
        { id: 'ieb2w2d105', day: 105, status: 'ready', title: 'Tower of strength', sub: 'Short-answer questions', art: 'reading', parts: ['Exercise 5'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d105.js'] },
        { id: 'ieb2w2d106', day: 106, status: 'ready', title: 'Face', sub: 'Short-answer questions', art: 'reading', parts: ['Exercise 6'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d106.js'] },
        { id: 'ieb2w2d201', day: 201, status: 'ready', title: 'The first cyber criminals', sub: 'Note completion', art: 'reading', parts: ['Exercise 1'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d201.js'] },
        { id: 'ieb2w2d202', day: 202, status: 'ready', title: 'How rational are we when we assess risk?', sub: 'Note completion', art: 'reading', parts: ['Exercise 2'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d202.js'] },
        { id: 'ieb2w2d203', day: 203, status: 'ready', title: 'Insights into the alphabet', sub: 'Table completion', art: 'reading', parts: ['Exercise 3'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d203.js'] },
        { id: 'ieb2w2d204', day: 204, status: 'ready', title: 'This week at the Prospect Arts Centre', sub: 'Table completion', art: 'reading', parts: ['Exercise 4'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d204.js'] },
        { id: 'ieb2w2d205', day: 205, status: 'ready', title: 'Third culture kids', sub: 'Table completion', art: 'reading', parts: ['Exercise 5'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d205.js'] },
        { id: 'ieb2w2d206', day: 206, status: 'ready', title: 'Immigration: an introduction', sub: 'Flow-chart completion', art: 'reading', parts: ['Exercise 6'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d206.js'] },
        { id: 'ieb2w2d207', day: 207, status: 'ready', title: 'Movers and shakers', sub: 'Flow-chart completion', art: 'reading', parts: ['Exercise 7'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d207.js'] },
        { id: 'ieb2w2d208', day: 208, status: 'ready', title: 'New tunnels under the city centre', sub: 'Diagram labelling', art: 'reading', parts: ['Exercise 8'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d208.js'] },
        { id: 'ieb2w2d209', day: 209, status: 'ready', title: 'Mobile communication: back to basics', sub: 'Diagram labelling', art: 'reading', parts: ['Exercise 9'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d209.js'] },
        { id: 'ieb2w2d210', day: 210, status: 'ready', title: 'Stars in their eyes', sub: 'Diagram labelling', art: 'reading', parts: ['Exercise 10'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d210.js'] },
        { id: 'ieb2w2d301', day: 301, status: 'ready', title: 'Fast food: behind the image', sub: 'True / False / Not Given', art: 'reading', parts: ['Exercise 1'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d301.js'] },
        { id: 'ieb2w2d302', day: 302, status: 'ready', title: 'Welcome to Australia', sub: 'True / False / Not Given', art: 'reading', parts: ['Exercise 2'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d302.js'] },
        { id: 'ieb2w2d303', day: 303, status: 'ready', title: 'Southmoor College', sub: 'True / False / Not Given', art: 'reading', parts: ['Exercise 3'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d303.js'] },
        { id: 'ieb2w2d304', day: 304, status: 'ready', title: 'Drilling ice cores in Antarctica', sub: 'True / False / Not Given', art: 'reading', parts: ['Exercise 4'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d304.js'] },
        { id: 'ieb2w2d305', day: 305, status: 'ready', title: 'A critical view of sports psychology consultants', sub: 'Yes / No / Not Given', art: 'reading', parts: ['Exercise 5'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d305.js'] },
        { id: 'ieb2w2d306', day: 306, status: 'ready', title: 'Whistling in La Gomera', sub: 'True / False / Not Given', art: 'reading', parts: ['Exercise 6'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d306.js'] },
        { id: 'ieb2w2d307', day: 307, status: 'ready', title: 'The functions of language', sub: 'Yes / No / Not Given', art: 'reading', parts: ['Exercise 7'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d307.js'] },
        { id: 'ieb2w2d308', day: 308, status: 'ready', title: 'The Moai of Easter Island', sub: 'True / False / Not Given', art: 'reading', parts: ['Exercise 8'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d308.js'] },
        { id: 'ieb2w2d309', day: 309, status: 'ready', title: 'A short history of Mexico City', sub: 'True / False / Not Given', art: 'reading', parts: ['Exercise 9'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d309.js'] },
        { id: 'ieb2w2d310', day: 310, status: 'ready', title: 'Going digital', sub: 'True / False / Not Given', art: 'reading', parts: ['Exercise 10'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d310.js'] },
        { id: 'ieb2w2d311', day: 311, status: 'ready', title: 'Australian culture and culture shock', sub: 'True / False / Not Given', art: 'reading', parts: ['Exercise 11'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d311.js'] },
        { id: 'ieb2w2d312', day: 312, status: 'ready', title: 'Is constant use of electronic media changing our minds?', sub: 'True / False / Not Given', art: 'reading', parts: ['Exercise 12'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d312.js'] },
        { id: 'ieb2w2d401', day: 401, status: 'ready', title: 'Fighting the dust', sub: 'Sentence completion without a box', art: 'reading', parts: ['Exercise 1'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d401.js'] },
        { id: 'ieb2w2d402', day: 402, status: 'ready', title: 'Instructions for international students', sub: 'Sentence completion without a box', art: 'reading', parts: ['Exercise 2'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d402.js'] },
        { id: 'ieb2w2d403', day: 403, status: 'ready', title: 'Lighthouse', sub: 'Sentence completion without a box', art: 'reading', parts: ['Exercise 3'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d403.js'] },
        { id: 'ieb2w2d404', day: 404, status: 'ready', title: '5 very different things to do this weekend', sub: 'Sentence completion without a box', art: 'reading', parts: ['Exercise 4'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d404.js'] },
        { id: 'ieb2w2d405', day: 405, status: 'ready', title: 'Emergency procedures on the school campus', sub: 'Sentence completion without a box', art: 'reading', parts: ['Exercise 5'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d405.js'] },
        { id: 'ieb2w2d406', day: 406, status: 'ready', title: 'Cure-all pills: myth or reality?', sub: 'Sentence completion without a box', art: 'reading', parts: ['Exercise 6'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d406.js'] },
        { id: 'ieb2w2d407', day: 407, status: 'ready', title: 'Power-packed flyers', sub: 'Sentence completion without a box', art: 'reading', parts: ['Exercise 7'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d407.js'] },
        { id: 'ieb2w2d408', day: 408, status: 'ready', title: 'Gateway Academy', sub: 'Sentence completion without a box', art: 'reading', parts: ['Exercise 8'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d408.js'] },
        { id: 'ieb2w2d501', day: 501, status: 'ready', title: 'Work experience and internships', sub: 'Sentence completion with a box', art: 'reading', parts: ['Exercise 1'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d501.js'] },
        { id: 'ieb2w2d502', day: 502, status: 'ready', title: 'Who needs sleep?', sub: 'Sentence completion with a box', art: 'reading', parts: ['Exercise 2'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d502.js'] },
        { id: 'ieb2w2d503', day: 503, status: 'ready', title: 'How to choose a university course', sub: 'Sentence completion with a box', art: 'reading', parts: ['Exercise 3'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d503.js'] },
        { id: 'ieb2w2d504', day: 504, status: 'ready', title: 'The great work myth', sub: 'Sentence completion with a box', art: 'reading', parts: ['Exercise 4'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d504.js'] },
        { id: 'ieb2w2d601', day: 601, status: 'ready', title: 'Up the Mekong', sub: 'Summary completion without a box', art: 'reading', parts: ['Exercise 1'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d601.js'] },
        { id: 'ieb2w2d602', day: 602, status: 'ready', title: 'The Little Ice Age', sub: 'Summary completion without a box', art: 'reading', parts: ['Exercise 2'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d602.js'] },
        { id: 'ieb2w2d603', day: 603, status: 'ready', title: 'A trip to the end of the world', sub: 'Summary completion without a box', art: 'reading', parts: ['Exercise 3'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d603.js'] },
        { id: 'ieb2w2d604', day: 604, status: 'ready', title: 'A disaster in the making', sub: 'Summary completion without a box', art: 'reading', parts: ['Exercise 4'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d604.js'] },
        { id: 'ieb2w2d605', day: 605, status: 'ready', title: 'How helicopters work', sub: 'Summary completion without a box', art: 'reading', parts: ['Exercise 5'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d605.js'] },
        { id: 'ieb2w2d606', day: 606, status: 'ready', title: 'The pursuit of happiness', sub: 'Summary completion without a box', art: 'reading', parts: ['Exercise 6'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d606.js'] },
        { id: 'ieb2w2d701', day: 701, status: 'ready', title: 'Dinner time, then and now', sub: 'Summary completion with a box', art: 'reading', parts: ['Exercise 1'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d701.js'] },
        { id: 'ieb2w2d702', day: 702, status: 'ready', title: 'On the move', sub: 'Summary completion with a box', art: 'reading', parts: ['Exercise 2'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d702.js'] },
        { id: 'ieb2w2d703', day: 703, status: 'ready', title: 'Different forms of hospitality', sub: 'Summary completion with a box', art: 'reading', parts: ['Exercise 3'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d703.js'] },
        { id: 'ieb2w2d704', day: 704, status: 'ready', title: 'Why ironing shirts is better than working out', sub: 'Summary completion with a box', art: 'reading', parts: ['Exercise 4'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d704.js'] },
        { id: 'ieb2w2d705', day: 705, status: 'ready', title: 'Colour blindness', sub: 'Summary completion with a box', art: 'reading', parts: ['Exercise 5'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d705.js'] },
        { id: 'ieb2w2d706', day: 706, status: 'ready', title: 'Strictly English', sub: 'Summary completion with a box', art: 'reading', parts: ['Exercise 6'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d706.js'] },
        { id: 'ieb2w2d707', day: 707, status: 'ready', title: 'The curse of the referee', sub: 'Summary completion with a box', art: 'reading', parts: ['Exercise 7'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d707.js'] },
        { id: 'ieb2w2d801', day: 801, status: 'ready', title: 'Light years ahead', sub: 'Matching', art: 'reading', parts: ['Exercise 1'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d801.js'] },
        { id: 'ieb2w2d802', day: 802, status: 'ready', title: 'Wind power', sub: 'Matching', art: 'reading', parts: ['Exercise 2'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d802.js'] },
        { id: 'ieb2w2d803', day: 803, status: 'ready', title: 'Education gender gap', sub: 'Matching', art: 'reading', parts: ['Exercise 3'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d803.js'] },
        { id: 'ieb2w2d804', day: 804, status: 'ready', title: 'The birth of blue', sub: 'Matching', art: 'reading', parts: ['Exercise 4'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d804.js'] },
        { id: 'ieb2w2d805', day: 805, status: 'ready', title: 'Russia\'s boreal forests and wild grasses could combat climate change', sub: 'Matching', art: 'reading', parts: ['Exercise 5'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d805.js'] },
        { id: 'ieb2w2d901', day: 901, status: 'ready', title: 'How English family life has evolved since the eighteenth century', sub: 'Classification', art: 'reading', parts: ['Exercise 1'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d901.js'] },
        { id: 'ieb2w2d902', day: 902, status: 'ready', title: 'A variety of writing systems', sub: 'Classification', art: 'reading', parts: ['Exercise 2'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d902.js'] },
        { id: 'ieb2w2d903', day: 903, status: 'ready', title: 'The Museum of Immigration', sub: 'Classification', art: 'reading', parts: ['Exercise 3'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d903.js'] },
        { id: 'ieb2w2d904', day: 904, status: 'ready', title: 'Plant migration', sub: 'Classification', art: 'reading', parts: ['Exercise 4'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d904.js'] },
        { id: 'ieb2w2d905', day: 905, status: 'ready', title: 'The legacy of the baby boom in Australia', sub: 'Classification', art: 'reading', parts: ['Exercise 5'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d905.js'] },
        { id: 'ieb2w2d906', day: 906, status: 'ready', title: 'The historical context of attitudes to work', sub: 'Classification', art: 'reading', parts: ['Exercise 6'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d906.js'] },
        { id: 'ieb2w2d1001', day: 1001, status: 'ready', title: 'City attractions', sub: 'Finding information in paragraphs', art: 'reading', parts: ['Exercise 1'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1001.js'] },
        { id: 'ieb2w2d1002', day: 1002, status: 'ready', title: 'London walking tours', sub: 'Finding information in paragraphs', art: 'reading', parts: ['Exercise 2'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1002.js'] },
        { id: 'ieb2w2d1003', day: 1003, status: 'ready', title: 'Selling dreams', sub: 'Finding information in paragraphs', art: 'reading', parts: ['Exercise 3'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1003.js'] },
        { id: 'ieb2w2d1004', day: 1004, status: 'ready', title: 'Social relationships', sub: 'Finding information in paragraphs', art: 'reading', parts: ['Exercise 4'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1004.js'] },
        { id: 'ieb2w2d1005', day: 1005, status: 'ready', title: 'Australian Institute of Sport', sub: 'Finding information in paragraphs', art: 'reading', parts: ['Exercise 5'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1005.js'] },
        { id: 'ieb2w2d1006', day: 1006, status: 'ready', title: 'Robots with emotions?', sub: 'Finding information in paragraphs', art: 'reading', parts: ['Exercise 6'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1006.js'] },
        { id: 'ieb2w2d1007', day: 1007, status: 'ready', title: 'How skyscrapers work', sub: 'Finding information in paragraphs', art: 'reading', parts: ['Exercise 7'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1007.js'] },
        { id: 'ieb2w2d1008', day: 1008, status: 'ready', title: 'Choices', sub: 'Finding information in paragraphs', art: 'reading', parts: ['Exercise 8'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1008.js'] },
        { id: 'ieb2w2d1009', day: 1009, status: 'ready', title: 'Social behaviour in mammals', sub: 'Finding information in paragraphs', art: 'reading', parts: ['Exercise 9'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1009.js'] },
        { id: 'ieb2w2d1010', day: 1010, status: 'ready', title: 'Colour in art', sub: 'Finding information in paragraphs', art: 'reading', parts: ['Exercise 10'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1010.js'] },
        { id: 'ieb2w2d1011', day: 1011, status: 'ready', title: 'Out of Africa: solar energy from the Sahara', sub: 'Finding information in paragraphs', art: 'reading', parts: ['Exercise 11'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1011.js'] },
        { id: 'ieb2w2d1012', day: 1012, status: 'ready', title: 'A tale of two towns', sub: 'Finding information in paragraphs', art: 'reading', parts: ['Exercise 12'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1012.js'] },
        { id: 'ieb2w2d1013', day: 1013, status: 'ready', title: 'The complexity of animal communication', sub: 'Finding information in paragraphs', art: 'reading', parts: ['Exercise 13'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1013.js'] },
        { id: 'ieb2w2d1014', day: 1014, status: 'ready', title: 'The invisible thread', sub: 'Finding information in paragraphs', art: 'reading', parts: ['Exercise 14'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1014.js'] },
        { id: 'ieb2w2d1101', day: 1101, status: 'ready', title: 'Studying in the USA', sub: 'Paragraph headings', art: 'reading', parts: ['Exercise 1'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1101.js'] },
        { id: 'ieb2w2d1102', day: 1102, status: 'ready', title: 'Everybody loves fish', sub: 'Paragraph headings', art: 'reading', parts: ['Exercise 2'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1102.js'] },
        { id: 'ieb2w2d1103', day: 1103, status: 'ready', title: 'For 80 cents more', sub: 'Paragraph headings', art: 'reading', parts: ['Exercise 3'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1103.js'] },
        { id: 'ieb2w2d1104', day: 1104, status: 'ready', title: 'Are you listening effectively?', sub: 'Paragraph headings', art: 'reading', parts: ['Exercise 4'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1104.js'] },
        { id: 'ieb2w2d1105', day: 1105, status: 'ready', title: 'Only a game', sub: 'Paragraph headings', art: 'reading', parts: ['Exercise 5'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1105.js'] },
        { id: 'ieb2w2d1106', day: 1106, status: 'ready', title: 'Revising for exams', sub: 'Paragraph headings', art: 'reading', parts: ['Exercise 6'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1106.js'] },
        { id: 'ieb2w2d1107', day: 1107, status: 'ready', title: 'The other population crisis', sub: 'Paragraph headings', art: 'reading', parts: ['Exercise 7'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1107.js'] },
        { id: 'ieb2w2d1108', day: 1108, status: 'ready', title: 'Organic food: why?', sub: 'Paragraph headings', art: 'reading', parts: ['Exercise 8'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1108.js'] },
        { id: 'ieb2w2d1109', day: 1109, status: 'ready', title: 'The truth about lying', sub: 'Paragraph headings', art: 'reading', parts: ['Exercise 9'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1109.js'] },
        { id: 'ieb2w2d1110', day: 1110, status: 'ready', title: 'Demystifying your dream world', sub: 'Paragraph headings', art: 'reading', parts: ['Exercise 10'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1110.js'] },
        { id: 'ieb2w2d1111', day: 1111, status: 'ready', title: 'What is personality?', sub: 'Paragraph headings', art: 'reading', parts: ['Exercise 11'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1111.js'] },
        { id: 'ieb2w2d1112', day: 1112, status: 'ready', title: 'Armed and dangerous', sub: 'Paragraph headings', art: 'reading', parts: ['Exercise 12'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1112.js'] },
        { id: 'ieb2w2d1201', day: 1201, status: 'ready', title: 'How animals live together', sub: 'Multiple choice', art: 'reading', parts: ['Exercise 1'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1201.js'] },
        { id: 'ieb2w2d1202', day: 1202, status: 'ready', title: 'Australian agricultural innovations', sub: 'Multiple choice', art: 'reading', parts: ['Exercise 2'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1202.js'] },
        { id: 'ieb2w2d1203', day: 1203, status: 'ready', title: 'Greenhouse gases', sub: 'Multiple choice', art: 'reading', parts: ['Exercise 3'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1203.js'] },
        { id: 'ieb2w2d1204', day: 1204, status: 'ready', title: 'Making a loss is the height of fashion', sub: 'Multiple choice', art: 'reading', parts: ['Exercise 4'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1204.js'] },
        { id: 'ieb2w2d1205', day: 1205, status: 'ready', title: 'Music is the voice of the soul', sub: 'Multiple choice', art: 'reading', parts: ['Exercise 5'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1205.js'] },
        { id: 'ieb2w2d1206', day: 1206, status: 'ready', title: 'Restoring a legendary theatrical dress', sub: 'Multiple choice', art: 'reading', parts: ['Exercise 6'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1206.js'] },
        { id: 'ieb2w2d1207', day: 1207, status: 'ready', title: 'Why animals co-operate', sub: 'Pick from a list', art: 'reading', parts: ['Exercise 7'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1207.js'] },
        { id: 'ieb2w2d1208', day: 1208, status: 'ready', title: 'What do you know about the food you eat?', sub: 'Pick from a list', art: 'reading', parts: ['Exercise 8'], stages: ['ex'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d1208.js'] },
        { id: 'ieb2w2d2001', day: 2001, status: 'ready', title: 'Cambridge IELTS 21 · Test 1', book: 'Cambridge IELTS 21', sub: 'Academic · 3 passages · 40 questions · 60 min', art: 'reading', parts: ['Test 1'], stages: ['test'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d2001.js'] },
        { id: 'ieb2w2d2002', day: 2002, status: 'ready', title: 'Cambridge IELTS 21 · Test 2', book: 'Cambridge IELTS 21', sub: 'Academic · 3 passages · 40 questions · 60 min', art: 'reading', parts: ['Test 2'], stages: ['test'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d2002.js'] },
        { id: 'ieb2w2d2003', day: 2003, status: 'ready', title: 'Cambridge IELTS 21 · Test 3', book: 'Cambridge IELTS 21', sub: 'Academic · 3 passages · 40 questions · 60 min', art: 'reading', parts: ['Test 3'], stages: ['test'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d2003.js'] },
        { id: 'ieb2w2d2004', day: 2004, status: 'ready', title: 'Cambridge IELTS 21 · Test 4', book: 'Cambridge IELTS 21', sub: 'Academic · 3 passages · 40 questions · 60 min', art: 'reading', parts: ['Test 4'], stages: ['test'], tones: ['blue'], scripts: ['lessons/b2/reading/ieb2w2d2004.js'] },
      ] },
    { n: 3, theme: 'Writing Task 1 (Academic)', color: '#e2552f', group: 'skills', art: 'chart', short: 'Writing Task 1', tag: '150+ words · about 20 minutes', tone: 'clay', folder: 'lessons/b2/writing-task1', summary: '', 
      /* Learn: nine lessons, each with the teacher's video (Google Drive folder 1G34gAQJ3Qc0ghn6vpNfyfXQYTdnmeY37), then
         training and model answers. Never change a base once students have started. */
      sections: [
        { id: 'learn', title: 'Learn', icon: 'book', blurb: 'Lessons: how Task 1 works, then one lesson for each kind of chart or diagram, each with a video, training and model answers.', groups: [
          { id: 'learn', title: 'Lessons', base: 0, size: 9, map: true, slots: ['Introduction to Task 1', 'Line graphs', 'Bar charts', 'Pie charts', 'Tables', 'Two different charts', 'Process diagrams', 'Maps', 'Overview'] }] },
        /* Model answers: the teacher's samples ("Classified & Standard Samples - Task 1 (AC)"), one kind of chart each.
           The pages are built by tools/wt1-models.js from tools/data/wt1-models.json. */
        { id: 'practise', title: 'Model answers', icon: 'model', blurb: 'Model answers for each kind of chart, with the useful language highlighted: choose a kind of chart, then a model answer.', groups: [
          { id: 'line', title: 'Line graphs', sub: 'Changes over time', base: 100, size: 99, open: true, noun: 'Model answer', learn: 'ieb2w3d2' },
          { id: 'bar', title: 'Bar charts', sub: 'Comparing amounts', base: 200, size: 99, open: true, noun: 'Model answer', learn: 'ieb2w3d3' },
          { id: 'pie', title: 'Pie charts', sub: 'Proportions and percentages', base: 300, size: 99, open: true, noun: 'Model answer', learn: 'ieb2w3d4' },
          { id: 'table', title: 'Tables', sub: 'Choosing the key numbers', base: 400, size: 99, open: true, noun: 'Model answer', learn: 'ieb2w3d5' },
          { id: 'mixed', title: 'Two different charts', sub: 'Linking two charts', base: 500, size: 99, open: true, noun: 'Model answer', learn: 'ieb2w3d6' },
          { id: 'process', title: 'Process diagrams', sub: 'Stages in order', base: 600, size: 99, open: true, noun: 'Model answer', learn: 'ieb2w3d7' },
          { id: 'maps', title: 'Maps', sub: 'How a place has changed', base: 700, size: 99, open: true, noun: 'Model answer', learn: 'ieb2w3d8' }] }
      ],
      days: [
        { id: 'ieb2w3d1', day: 1, status: 'ready', title: 'Introduction to Task 1', sub: 'The task, the marking and the four-paragraph plan', art: 'chart', parts: ['Lesson 1'], stages: ['learn'], tones: ['clay'], scripts: ['lessons/b2/writing-task1/ieb2w3d1.js'] },
        { id: 'ieb2w3d2', day: 2, status: 'ready', title: 'Line graphs', sub: 'Changes over time: trends, verbs and adverbs', art: 'chart', parts: ['Lesson 2'], stages: ['learn'], tones: ['clay'], scripts: ['lessons/b2/writing-task1/ieb2w3d2.js'] },
        { id: 'ieb2w3d3', day: 3, status: 'ready', title: 'Bar charts', sub: 'Comparing amounts between groups', art: 'chart', parts: ['Lesson 3'], stages: ['learn'], tones: ['clay'], scripts: ['lessons/b2/writing-task1/ieb2w3d3.js'] },
        { id: 'ieb2w3d4', day: 4, status: 'ready', title: 'Pie charts', sub: 'Proportions, percentages and fractions', art: 'chart', parts: ['Lesson 4'], stages: ['learn'], tones: ['clay'], scripts: ['lessons/b2/writing-task1/ieb2w3d4.js'] },
        { id: 'ieb2w3d5', day: 5, status: 'ready', title: 'Tables', sub: 'Choosing and grouping the key numbers', art: 'chart', parts: ['Lesson 5'], stages: ['learn'], tones: ['clay'], scripts: ['lessons/b2/writing-task1/ieb2w3d5.js'] },
        { id: 'ieb2w3d6', day: 6, status: 'ready', title: 'Two different charts', sub: 'Linking two charts in one report', art: 'chart', parts: ['Lesson 6'], stages: ['learn'], tones: ['clay'], scripts: ['lessons/b2/writing-task1/ieb2w3d6.js'] },
        { id: 'ieb2w3d7', day: 7, status: 'ready', title: 'Process diagrams', sub: 'Stages, sequencing words and the passive', art: 'chart', parts: ['Lesson 7'], stages: ['learn'], tones: ['clay'], scripts: ['lessons/b2/writing-task1/ieb2w3d7.js'] },
        { id: 'ieb2w3d8', day: 8, status: 'ready', title: 'Maps', sub: 'How a place has changed', art: 'chart', parts: ['Lesson 8'], stages: ['learn'], tones: ['clay'], scripts: ['lessons/b2/writing-task1/ieb2w3d8.js'] },
        { id: 'ieb2w3d9', day: 9, status: 'ready', title: 'Overview', sub: 'Writing the overview paragraph: the key to band 7', art: 'chart', parts: ['Lesson 9'], stages: ['learn'], tones: ['clay'], scripts: ['lessons/b2/writing-task1/ieb2w3d9.js'] },
        /* wt1-models:start (built by tools/wt1-models.js: do not edit by hand) */
        /* wt1-models:end */
      ] },
    { n: 4, theme: 'Writing Task 2', color: '#c2185b', group: 'skills', art: 'essay', short: 'Writing Task 2', tag: '250+ words · about 40 minutes', tone: 'clay', folder: 'lessons/b2/writing-task2', summary: '', 
      /* pages are built in Studio and published online (table ielts_pages): an open group lists only the pages that exist */
      sections: [
        { id: 'learn', title: 'Learn', icon: 'book', blurb: 'Lessons: how Task 2 works and how to write it well.', groups: [
          { id: 'learn', title: 'Lessons', base: 0, size: 99, open: true, noun: 'Lesson' }] },
        /* Model answers: the teacher's samples ("Classified & Standard Samples - Task 1 (AC)"), one kind of chart each.
           The pages are built by tools/wt1-models.js from tools/data/wt1-models.json. */
        { id: 'practise', title: 'Model answers', icon: 'model', blurb: 'Model answers for each kind of chart, with the useful language highlighted: choose a kind of chart, then a model answer.', groups: [
          { id: 'line', title: 'Line graphs', sub: 'Changes over time', base: 100, size: 99, open: true, noun: 'Model answer', learn: 'ieb2w3d2' },
          { id: 'bar', title: 'Bar charts', sub: 'Comparing amounts', base: 200, size: 99, open: true, noun: 'Model answer', learn: 'ieb2w3d3' },
          { id: 'pie', title: 'Pie charts', sub: 'Proportions and percentages', base: 300, size: 99, open: true, noun: 'Model answer', learn: 'ieb2w3d4' },
          { id: 'table', title: 'Tables', sub: 'Choosing the key numbers', base: 400, size: 99, open: true, noun: 'Model answer', learn: 'ieb2w3d5' },
          { id: 'mixed', title: 'Two different charts', sub: 'Linking two charts', base: 500, size: 99, open: true, noun: 'Model answer', learn: 'ieb2w3d6' },
          { id: 'process', title: 'Process diagrams', sub: 'Stages in order', base: 600, size: 99, open: true, noun: 'Model answer', learn: 'ieb2w3d7' },
          { id: 'maps', title: 'Maps', sub: 'How a place has changed', base: 700, size: 99, open: true, noun: 'Model answer', learn: 'ieb2w3d8' }] }
      ],
      days: [] },
    { n: 5, theme: 'Speaking', color: '#7a4fd0', group: 'skills', art: 'discussion', short: 'Speaking', tag: 'Parts 1, 2 and 3', tone: 'plum', folder: 'lessons/b2/speaking', summary: '', days: [] },
    { n: 6, theme: 'Vocabulary', color: '#1f9254', group: 'language', art: 'research', short: 'Vocabulary', tag: '', tone: 'green', folder: 'lessons/b2/vocabulary', summary: '', days: [] },
    { n: 7, theme: 'Grammar', color: '#c97a0a', group: 'language', art: 'critical', short: 'Grammar', tag: '', tone: 'amber', folder: 'lessons/b2/grammar', summary: '', days: [] }
  ]
};
