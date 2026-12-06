/* IELTS · Writing Task 1 (Academic) · Learn · Lesson 3 — Bar charts.
   A Learn lesson on one page (js/sheet.js, learnPage). The teacher's video comes first ("Lesson 3" in the
   Google Drive folder 1G34gAQJ3Qc0ghn6vpNfyfXQYTdnmeY37; the id is also in public.ielts_audio for the 'ielts-audio' relay).
   Then the training from the teacher's Task 1 booklet (comparing, percentage verbs, adding figures, number / amount /
   proportion / rate), five exercises, and the model answer in a fold with the useful expressions highlighted (==…==).
   Chart: assets/lessons/wt1/l3-workforce.svg (redrawn from the booklet; the numbers here match it).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w3d3', week: 3, day: 3, sheet: true, illus: 'survey',
  title: 'Bar charts',
  duration: 'About 90 minutes',
  journey: 'How to compare amounts: comparatives and superlatives, linking words for contrast, the verbs for percentages, and how to add a figure to a sentence. Watch the video first.',
  finish: { title: 'Next', text: 'Pie charts' },
  learn: {
    tags: ['Task 1', 'Bar charts'],
    jump: [['xl-videos', 'Video', 'play'], ['xl-read', 'Read the chart', 'eye'], ['xl-compare', 'Comparing', 'repeat'], ['xl-verbs', 'Percentage verbs', 'hash'], ['xl-figures', 'Adding figures', 'list'], ['xl-words', 'Number or amount?', 'abc'], ['xl-ex', 'Exercises', 'pen'], ['xl-model', 'Model answer', 'eye'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'videos', anchor: 'xl-videos', kicker: 'Watch first', title: 'A video from your teacher', intro: 'Watch it before you read on. You can pause, go back and watch again as often as you like.',
        items: [{ title: 'Bar charts', note: 'How to write about bar charts in Task 1.', src: 'https://drive.google.com/file/d/1_4yGelTfZJ1QDFg4gzUO-FaGkhScz5yN/view' }] },
      { type: 'key', title: 'The big idea', text: 'Some bar charts show **change over time**: use the language of Lesson 2. Many show **differences** at one moment: then you **compare**, and words like *increase* and *fall* are wrong.', sub: 'First question, every time: is there time on an axis? If not, compare.' },

      { type: 'image', anchor: 'xl-read', src: 'assets/lessons/wt1/l3-workforce.svg', alt: 'Bar chart: percentage of the workforce in agriculture, industry and services in Japan, Brazil and India.', caption: '*The bar chart gives information about the percentage of workers in different sectors of employment in three countries at different stages of economic development.*' },
      { type: 'reveal', kicker: 'Read the chart', title: 'Six questions before you write', intro: 'Answer each one in your head, then tap to check.',
        items: [
          { q: 'What does the horizontal axis show? What does each bar represent?', a: 'Three sectors: agriculture, industry and services. Each bar is one country: Japan, Brazil or India.' },
          { q: 'What does the vertical axis show?', a: 'The percentage of each country\'s workforce.' },
          { q: 'Does the chart show change or differences?', a: '**Differences.** There are no dates, so nothing changes over time.' },
          { q: 'Can you use *increase* and *decrease*?', a: '**No.** Nothing goes up or down. Use comparison: *more*, *fewer*, *the highest*, *while*, *compared with*.' },
          { q: 'What are the main similarities and differences?', a: 'In Japan and Brazil, **services** employ the most people. In India, most people work in **agriculture**. Japan has very few farm workers.' },
          { q: 'Which tense and structures do you need?', a: 'The **present simple** (there is no date), comparatives and superlatives, and linking words for contrast.' }] },

      { type: 'tabs', anchor: 'xl-compare', kicker: 'Training · Structures', title: 'The language of comparison', intro: 'All the examples use the chart above. Tap a tab.',
        items: [
          { label: 'More and most', icon: 'star', lead: 'Comparatives and superlatives. Use *fewer* with things you can count, *less* with things you cannot.', blocks: [
            { type: 'table', head: ['Example', 'Structure'], rows: [
              ['India has a far ==higher proportion== of workers in agriculture ==than== Japan.', 'a higher / lower proportion … than'],
              ['Japan has ==the highest proportion of== workers in services.', 'the highest / lowest proportion of'],
              ['Brazil has ==as many== workers in agriculture ==as== in industry.', 'as many … as'],
              ['The proportion of farm workers in India is almost ==nine times as high as== in Japan (61% and 7%).', 'twice / three times as high as'],
              ['Services are ==far more important== in Japan than in India.', 'far / much + comparative']] }] },
          { label: 'Linking contrast', icon: 'signpost', lead: 'Two facts in one sentence, or one fact in each sentence.', blocks: [
            { type: 'table', head: ['Example', 'Structure'], rows: [
              ['Services employ 61% of workers in Japan, ==whereas== the figure for India is only 27%.', 'clause, while / whereas + clause'],
              ['Industry employs 32% of the Japanese workforce. ==By comparison==, the figure for India is just 12%.', 'Sentence. By comparison, / In contrast, + sentence'],
              ['==Compared with== Japan (7%), India has a far larger share of its workers in agriculture (61%).', 'Compared with + noun, …'],
              ['==In comparison with== Brazil, Japan has a much smaller proportion of farm workers.', 'In comparison with + noun, …'],
              ['Agriculture employs 61% of Indian workers, ==as opposed to== just 7% in Japan.', '…, as opposed to + figure / noun']] },
            { type: 'note', tone: 'warn', title: 'A noun, not a sentence', text: '*Compared with*, *in comparison with* and *as opposed to* are followed by a **noun or a figure**, never by a full sentence. *While* and *whereas* are followed by a full sentence.' }] }] },

      { type: 'table', anchor: 'xl-verbs', kicker: 'Training · Words', title: 'Four verbs for a part of a whole', intro: 'Use these instead of repeating *is*. They mean *is this part of the total*.', wide: true,
        head: ['Example', 'Verb'],
        rows: [
          ['Agriculture ==accounts for== 61% of the Indian workforce.', 'account for'],
          ['Services ==make up== half of the Brazilian workforce.', 'make up'],
          ['Industrial workers ==constitute== almost a third of the workforce in Japan.', 'constitute'],
          ['Farm workers ==represent== only 7% of the Japanese workforce.', 'represent']],
        foot: 'Follow them with a **percentage**, a **fraction** (*a quarter*, *half*) or *a large / small proportion*, never with a plain number like 200.' },

      { type: 'table', anchor: 'xl-figures', kicker: 'Training · Grammar', title: 'Four ways to add a figure', intro: 'Your numbers should **support** your sentence, not interrupt it. These four ways keep the sentence smooth.', wide: true,
        head: ['Example', 'Way'],
        rows: [
          ['Agriculture employs the largest share of Indian workers, ==with 61%==.', ', with + figure'],
          ['Agriculture employs the largest share of Indian workers ==(61%)==.', '(figure)'],
          ['Most Indians work in agriculture, ==which represents 61%== of the workforce.', ', which represents + figure'],
          ['Services employ the most people in Japan and Brazil, ==with 61% and 50% respectively==.', '… respectively']],
        foot: '*Respectively* means *in the same order*: the first figure goes with the first country, the second with the second.' },

      { type: 'table', anchor: 'xl-words', kicker: 'Training · Words', title: 'Number, amount, percentage, rate', intro: 'Students mix these up more than any other words in Task 1.', wide: true,
        head: ['Example', 'Word', 'Use it with'],
        rows: [
          ['the ==number of== students, the ==number of== cars', 'number', 'things you can count'],
          ['the ==amount of== money, the ==amount of== water', 'amount', 'things you cannot count'],
          ['the ==percentage of== workers in industry', 'percentage, proportion', 'a part of a total (*the … of*)'],
          ['25 ==percent== (= 25%), never *the percent of*', 'percent', 'only after a number'],
          ['the unemployment ==rate==, the birth ==rate==', 'rate', 'birth, death, unemployment, interest, crime, participation']] },
      { type: 'note', tone: 'tip', title: 'Avoid repeating yourself', text: 'Learn pairs that mean the same: *the highest proportion* = *the largest percentage*; *an equal number* = *the same number*; *the lowest proportion* = *the smallest percentage*. Use *the majority of* **only** when the figure is over 50%.' },

      { type: 'exercises', anchor: 'xl-ex', kicker: 'Practice', title: 'Five exercises', intro: 'All five use the workforce chart above. The answers are folded at the bottom of each exercise.',
        items: [
          { id: 'ieb2w3d3-e1', title: 'Comparison words', kind: 'Choose from a box', tip: 'Use each word once. Look back at the chart: every sentence must be true.',
            blocks: [{ type: 'ieGap', id: 'ieb2w3d3-e1-q1', from: 1, layout: 'sentences', instruction: 'Choose the right word from the box for each gap.', bankTitle: 'Words', bankFirst: true,
              bank: ['as', 'as many', 'fewer', 'highest', 'lowest proportion', 'majority', 'respectively', 'most', 'more'],
              text: 'In Japan, the [[D]] proportion of the workforce is in the service sector.\nIndia has far [[I]] people employed in agriculture than either Japan or Brazil, but it has [[C]] workers in industry.\nBrazil has [[B]] workers in agriculture [[A]] in industry.\nIn India, [[H]] people work in agriculture.\nThe [[F]] of workers in Japan are in the service sector.\nThe [[E]] of Japanese workers is employed in agriculture.\nThe service sector has the highest figures in both Japan and Brazil, with 61% and 50% [[G]].' }] },
          { id: 'ieb2w3d3-e2', title: 'Same meaning, different words', kind: 'Matching', tip: 'One expression in the box does not fit any of them. Think about why.',
            blocks: [{ type: 'ieMatch', id: 'ieb2w3d3-e2-q1', from: 1, instruction: 'Match each expression to one with the same meaning, **A–E**.', boxTitle: 'Expressions', reuse: false,
              options: ['the majority of', 'the same number of', 'the largest percentage of', 'the smallest percentage of', 'the greatest number of'],
              items: [
                { q: 'the highest proportion of', answer: 'C' },
                { q: 'an equal number of', answer: 'B' },
                { q: 'the lowest proportion of', answer: 'D' },
                { q: 'the largest number of', answer: 'E' }] }] },
          { id: 'ieb2w3d3-e3', title: 'Paraphrase the introduction', kind: 'Multiple choice', tip: 'The task says: *The bar chart gives information about the percentage of workers in different sectors of employment in three countries at different stages of economic development.* Choose the words that change the task the most, and stay accurate.',
            blocks: [{ type: 'ieChoice', id: 'ieb2w3d3-e3-q1', from: 1, instruction: 'Choose the best words for each part of the introduction: *The chart (1) … (2) … employed in (3) … in (4) …*',
              items: [
                { q: 'The chart …', options: ['gives information about', 'compares', 'is about'], answer: 'B' },
                { q: '… employed in …', options: ['the percentage of workers', 'the majority of workers', 'the proportion of the workforce'], answer: 'C' },
                { q: 'Which sectors?', options: ['different sectors of employment', 'the agriculture, industry and service sectors', 'different industrial sectors'], answer: 'B' },
                { q: 'Which countries?', options: ['three countries', 'Japan, Brazil and India', 'three economically different countries'], answer: 'B' }] }] },
          { id: 'ieb2w3d3-e4', title: 'Complete the body paragraphs', kind: 'Two words each', tip: 'Write **two words** in each gap. More than one answer is possible.',
            blocks: [{ type: 'ieGap', id: 'ieb2w3d3-e4-q1', from: 1, layout: 'summary', title: 'The workforce in three countries', instruction: 'Complete the text. Write **TWO WORDS** for each answer.', rule: 'TWO WORDS', max: 2,
              text: 'Both Japan and Brazil have the [[largest proportion|highest proportion|largest percentage|highest percentage|largest share|biggest proportion]] of their workforce in the service sector (61% and 50% respectively). But while Japan has [[very few|far fewer|relatively few]] people employed in agriculture, with only 7% of the working population, an [[equal proportion|equal number|equal percentage|equal share]] of Brazilians work in agriculture and in industry (25% in each).\n\nIn contrast, [[the majority]] of the Indian workforce, 61%, is employed in agriculture, the [[lowest proportion|smallest proportion|lowest percentage|smallest percentage]] of Indian employees work in industry (12%), and the remaining 27% are in the service sector.' }] },
          { id: 'ieb2w3d3-e5', title: 'Which sentence is accurate?', kind: 'Checking your facts', tip: 'Accuracy is part of Task Achievement. A sentence can have perfect grammar and still be wrong about the chart.',
            blocks: [{ type: 'ieChoice', id: 'ieb2w3d3-e5-q1', from: 1, instruction: 'Choose the sentence that matches the chart, **A** or **B**.',
              items: [
                { q: 'Brazil:', options: ['Brazil has the same proportion of workers in agriculture and industry, with 25% in each.', 'Brazil has more workers in industry than in agriculture.'], answer: 'A' },
                { q: 'Services:', options: ['In Brazil and Japan, the majority of workers (50% and 61%) work in services.', 'Services employ half of the Brazilian workforce and the majority of the Japanese workforce.'], answer: 'B' },
                { q: 'Japan:', options: ['Japan has the highest proportion of workers in industry and the lowest in agriculture (32% and 7% respectively).', 'Japan has the most workers in agriculture.'], answer: 'A' },
                { q: 'India:', options: ['The lowest proportion of Indian workers (11%) is in industry.', 'The lowest proportion of Indian workers (12%) is in industry.'], answer: 'B' },
                { q: 'Careful with *number*:', options: ['India has the fewest workers in the service sector.', 'India has the lowest proportion of workers in the service sector.'], answer: 'B' }] }] }] },
      { type: 'note', tone: 'info', title: 'Why the answers to 2 and 5 matter', text: '**Half is not a majority.** *The majority* means more than 50%, so it fits Japan (61%) but not Brazil (50%).\n\n**A percentage is not a number.** The chart shows percentages, not numbers of people. India has a very large population, so 27% of Indian workers may be **more people** than 61% of Japanese workers. Writers often say *more people* or *fewer workers*, but *a higher proportion* or *the lowest proportion* is more accurate, and the examiner notices accuracy.' },

      { type: 'cards', title: 'Which ending is better?', intro: 'Two students ended their answer in different ways. Read both, decide, then tap below.', cols: 2,
        items: [
          { icon: 'pen', t: 'Ending A', d: '*Overall, the data indicates that countries with more developed economies have a higher proportion of workers in industry and services than in agriculture.*' },
          { icon: 'pen', t: 'Ending B', d: '*In conclusion, we can see that Japan and Brazil have more workers in industry and services. This is because they have more industrialised economies, so workers have more money and need more services. Also, agriculture in these countries is more mechanised, so fewer workers are needed.*' }] },
      { type: 'reveal', items: [{ n: '?', q: 'Which ending is better, and why?', a: '**Ending A.** It sums up the main pattern in one sentence: a good overview.\n\nEnding B **explains why**, and the chart says nothing about money or machines. Task 1 reports only what the picture shows.' }] },

      { type: 'steps', anchor: 'xl-model', kicker: 'Model answer', title: 'How the model answer is organised',
        items: [
          { t: 'Introduction', d: 'What the chart compares, in your own words.' },
          { t: 'Overview', d: 'The main pattern: services lead in Japan and Brazil, agriculture in India.' },
          { t: 'Body 1: Japan and Brazil', d: 'The two countries that are alike.' },
          { t: 'Body 2: India', d: 'The country that is different.' }] },
      { type: 'model', chart: 'assets/lessons/wt1/l3-workforce.svg', chartAlt: 'The bar chart: the workforce in agriculture, industry and services in Japan, Brazil and India.', fold: true, label: 'Model answer · Workers in three countries', words: '167 words',
        text: 'The bar chart ==compares the proportion of the workforce employed in== agriculture, industry and services in Japan, Brazil and India, ==three countries at different stages of economic development==.\n\n==Overall==, the service sector ==employs the largest share of workers== in Japan and Brazil, ==whereas== agriculture is ==the main employer== in India. ==The more developed the economy==, ==the smaller the proportion of people== who work in farming.\n\nIn Japan, services ==account for== 61% of the workforce, ==the highest figure on the chart==, and industry ==makes up== a further 32%. ==By contrast==, ==only 7%== of Japanese workers are employed in agriculture. Brazil ==follows a similar pattern==: half of its workers are in services, ==while== agriculture and industry employ ==an equal proportion==, ==with 25% each==.\n\nIndia is ==the exception==. ==The majority of== its workforce, 61%, works in agriculture, ==far more than in either== Japan or Brazil. ==In comparison==, only 27% of Indian workers are in services and ==just 12%== in industry, ==the lowest proportion== in any sector across the three countries.',
        notes: ['**Present simple** throughout: the chart has no date.', 'Grouped by **pattern**: the two similar countries together, then the different one.', 'No *increase* or *decrease*: nothing changes over time.', 'A range of ways to compare: *whereas*, *by contrast*, *while*, *far more than*, *the exception*.'] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: 'If a bar chart has no dates, you should use *increase* and *decrease*.', answer: false, why: 'With no time, nothing changes. Compare instead.' },
          { s: '*The majority of* can describe 50%.', answer: false, why: 'A majority is **more** than half. 50% is *half*.' },
          { s: '*Agriculture accounts for 61% of the workforce* is correct.', answer: true, why: '*Account for* + a percentage: a part of the whole.' },
          { s: '*Compared with Japan has a small proportion of farm workers* is correct.', answer: false, why: '*Compared with* needs a noun and then a full sentence: *Compared with India, Japan has a small proportion of farm workers.*' },
          { s: '*Respectively* means that the figures are in the same order as the things you listed.', answer: true, why: '*Japan and Brazil, with 61% and 50% respectively*: 61% is Japan, 50% is Brazil.' }] },
      { type: 'recap', anchor: 'xl-sum', title: 'Remember',
        items: ['No time on the chart? **Compare**; do not use *increase*.', '*while / whereas* + sentence; *compared with / as opposed to* + noun.', '*account for, make up, constitute, represent* + a percentage.', 'Add figures smoothly: *, with 61%*, *(61%)*, *61% and 50% respectively*.', '*The majority* = over 50%. A percentage is not a number of people.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '03', minutes: 90, tone: 'clay', art: 'chart',
    title: 'Bar charts', subtitle: 'Comparing amounts between groups',
    outcome: 'How to compare amounts: comparatives and superlatives, linking words for contrast, the verbs for percentages, and how to add a figure.',
    activities: [
      { id: 'watch', short: 'Video', minutes: 15, grouping: 'Alone', title: 'Watch the video', goal: 'Watch the video on bar charts.', blocks: [{ type: 'text', title: 'Video', text: 'Bar charts.' }] },
      { id: 'train', short: 'Training', minutes: 45, grouping: 'Alone', title: 'Learn the language of comparison', goal: 'Study the structures and words, then do the five exercises.', blocks: [{ type: 'text', title: 'Training', text: 'The language of comparison and five exercises.' }] },
      { id: 'models', short: 'Model', minutes: 30, grouping: 'Alone', title: 'Study the model answer', goal: 'Read the model answer and notice the highlighted expressions.', blocks: [{ type: 'text', title: 'Model answer', text: 'A model answer for the workforce chart.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
