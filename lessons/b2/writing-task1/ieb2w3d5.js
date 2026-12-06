/* IELTS · Writing Task 1 (Academic) · Learn · Lesson 5 — Tables.
   A Learn lesson on one page (js/sheet.js, learnPage). The teacher's video comes first ("Lesson 5" in the
   Google Drive folder 1G34gAQJ3Qc0ghn6vpNfyfXQYTdnmeY37; the id is also in public.ielts_audio for the 'ielts-audio' relay).
   Then the training from the teacher's booklet (selecting and grouping data, approximations, the language of the future)
   with four exercises, and two model answers in folds with the useful expressions highlighted (==…==).
   The two tables are table blocks (the numbers are the booklet's; the Shanghai prediction year is 2020 throughout).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w3d5', week: 3, day: 5, sheet: true, illus: 'laptop',
  title: 'Tables',
  duration: 'About 90 minutes',
  journey: 'How to write about a table full of numbers: choose the important figures, group them, round them, and describe predictions about the future. Watch the video first.',
  finish: { title: 'Next', text: 'Two different charts' },
  learn: {
    tags: ['Task 1', 'Tables'],
    jump: [['xl-videos', 'Video', 'play'], ['xl-select', 'Select and group', 'target'], ['xl-task1', 'Task A', 'list'], ['xl-ex', 'Exercises', 'pen'], ['xl-model', 'Model answer A', 'eye'], ['xl-future', 'Task B: the future', 'clock'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'videos', anchor: 'xl-videos', kicker: 'Watch first', title: 'A video from your teacher', intro: 'Watch it before you read on. You can pause, go back and watch again as often as you like.',
        items: [{ title: 'Tables', note: 'How to write about tables in Task 1.', src: 'https://drive.google.com/file/d/1zObQkbJpT0tpjiWTdNkFuy92AS792DwF/view' }] },
      { type: 'key', title: 'The big idea', text: 'A table gives you **too many numbers**. Your job is to **select**: the highest, the lowest, the biggest changes, and the totals. Then **group** them, so each paragraph has one idea.', sub: 'Describing every number, row by row, is the most common mistake with tables, and it keeps you at band 5.' },
      { type: 'steps', anchor: 'xl-select', kicker: 'Training · Strategy', title: 'Four steps before you write',
        items: [
          { t: 'Read the headings', d: 'What are the rows? What are the columns? Is there **time** (years) or not?' },
          { t: 'Find the extremes', d: 'Circle the highest and lowest figures, and the biggest change.' },
          { t: 'Find the groups', d: 'Which rows or columns behave in the same way? Each group can be one body paragraph.' },
          { t: 'Round the numbers', d: 'You do not need every digit: *just under 3,000*, *about a quarter*, *over 20%*.' }] },
      { type: 'table', title: 'Words for rounding', wide: true,
        head: ['Figure', 'Say', 'Words you can use'],
        rows: [
          ['9.8', '==just under== 10', 'just under, nearly, almost, slightly less than'],
          ['10.2', '==just over== 10', 'just over, slightly more than, a little over'],
          ['10.1 or 9.9', '==about== 10', 'about, around, approximately, roughly']] },

      { type: 'table', anchor: 'xl-task1', kicker: 'Task A', title: 'Student statistics for university courses in tourism, transport and travel, 2000–2002', intro: '*The table below gives figures for student applications and acceptances for UK university courses in the field of tourism, transport and travel.*', wide: true,
        head: ['Year', 'Applications: men', 'Applications: women', 'Acceptances: men', 'Acceptances: women', '% of applications accepted'],
        rows: [['2000', '3,400', '900', '550', '150', '16.2%'], ['2001', '3,200', '800', '600', '200', '20%'], ['2002', '2,750', '750', '580', '170', '21.4%']] },
      { type: 'reveal', title: 'Understand the table first', intro: 'Answer each question, then tap to check.',
        items: [
          { q: 'Which two main areas does the table give figures for?', a: '**Applications** (people who applied) and **acceptances** (people who were offered a place).' },
          { q: 'How is each area divided?', a: 'Into **men** and **women**.' },
          { q: 'What is the main difference within each area?', a: 'There are **far more men** than women, in both applications and acceptances.' },
          { q: 'How many years does the table cover?', a: '**Three**: 2000, 2001 and 2002.' },
          { q: 'What are the main trends over time?', a: 'Applications **fell**, but the **percentage accepted rose**, from about 16% to over 21%.' },
          { q: 'What language will you need?', a: 'The language of **change** (Lesson 2) for the trends, **comparison** (Lesson 3) for men and women, and the **past simple**.' }] },

      { type: 'exercises', anchor: 'xl-ex', kicker: 'Practice', title: 'Three exercises', intro: 'All three use Task A above.',
        items: [
          { id: 'ieb2w3d5-e1', title: 'Paraphrase the introduction', kind: 'Multiple choice', tip: 'Choose the words that paraphrase the task and are accurate.',
            blocks: [{ type: 'ieChoice', id: 'ieb2w3d5-e1-q1', from: 1, instruction: 'Choose the best words for the introduction: *The table concerns university courses (1) … tourism, transport and travel in the UK. It shows (2) … in the (3) … of (4) … applying for and being accepted on such courses (5) … 2000 and 2002.*',
              items: [
                { q: 'University courses …', options: ['in the field of', 'related to'], answer: 'B' },
                { q: 'It shows …', options: ['decreases', 'changes', 'increases'], answer: 'B' },
                { q: '… in the …', options: ['numbers', 'proportion', 'percentage'], answer: 'A' },
                { q: '… of …', options: ['applicants', 'male and female students'], answer: 'B' },
                { q: '… 2000 and 2002.', options: ['between', 'from'], answer: 'A' }] }] },
          { id: 'ieb2w3d5-e2', title: 'Complete the report', kind: 'A sample answer', tip: 'Use the table. For the verbs, you can use *fell, dropped, decreased, declined* or *rose, increased, grew*. For the figures, write a number.',
            blocks: [{ type: 'ieGap', id: 'ieb2w3d5-e2-q1', from: 1, layout: 'summary', title: 'Applications and acceptances, 2000–2002', instruction: 'Complete the text with **ONE WORD OR A NUMBER** for each answer.', rule: 'ONE WORD AND/OR A NUMBER', max: 1,
              text: 'With regard to applications, more [[men]] than [[women]] applied for these courses in all three years, although the number of male applicants [[fell|dropped|decreased|declined]] considerably, from 3,400 in 2000 to [[2,750|2750]] in 2002. Female applications were only about a quarter of the figures for [[men]], and they [[fell|dropped|decreased|declined]] to 750 in 2002. As a result, total applications [[fell|dropped|decreased|declined]] over the period.\n\nIn terms of acceptances, many more [[men]] and [[women]] applied for these courses than were accepted. However, the [[percentage|proportion]] of applications that were accepted [[rose|increased|grew]] from about 16% in 2000 to over [[21%|21|21 percent]] in 2002, even though the total number of acceptances changed only [[slightly]].\n\nOverall, many more men than [[women]] were accepted in all three years. While total applications [[fell|dropped|decreased|declined]], the [[percentage|proportion]] of those accepted [[rose|increased|grew]] considerably.' }] },
          { id: 'ieb2w3d5-e3', title: 'Plan the paragraphs', kind: 'Organisation', tip: 'The report in Exercise 2 has three paragraphs and no introduction. A full answer has four. Where should each part go?',
            blocks: [{ type: 'ieMatch', id: 'ieb2w3d5-e3-q1', from: 1, instruction: 'Match each paragraph to its content, **A–D**.', boxTitle: 'Content', reuse: false,
              options: ['The figures and trends for applications', 'What the table shows, in your own words', 'The figures and trends for acceptances', 'The main features: more men than women; fewer applications but a higher acceptance rate'],
              items: [
                { q: 'Paragraph 1: Introduction', answer: 'B' },
                { q: 'Paragraph 2: Overview', answer: 'D' },
                { q: 'Paragraph 3: Body 1', answer: 'A' },
                { q: 'Paragraph 4: Body 2', answer: 'C' }] }] }] },
      { type: 'note', tone: 'tip', title: 'Move the overview up', text: 'The report in Exercise 2 ends with *Overall, …*. That works, but in your own answers put the overview **second**, straight after the introduction. The examiner looks for it there.' },
      { type: 'model', chart: 'assets/lessons/wt1/l5-applications.svg', chartAlt: 'The table: applications and acceptances for tourism, transport and travel courses, 2000 to 2002.', anchor: 'xl-model', fold: true, show: 'Show the model answer for Task A', label: 'Model answer · Applications and acceptances', words: '169 words',
        text: 'The table ==shows changes in the numbers of== male and female students ==applying for and being accepted on== UK university courses ==related to== tourism, transport and travel ==between== 2000 and 2002.\n\n==Overall==, ==far more men than women== applied and were accepted in all three years. ==While== the total number of applications ==fell==, the ==proportion== of applicants who were accepted ==rose considerably==.\n\n==With regard to applications==, the number of men ==fell steadily from== 3,400 in 2000 ==to== 2,750 in 2002. Female applications were ==only about a quarter of the figure for men== throughout, and they ==also declined==, ==from== 900 ==to== 750. ==As a result==, total applications ==dropped by almost a fifth== over the period.\n\n==In terms of acceptances==, the figures ==changed only slightly==. The number of men accepted ==rose from== 550 ==to== 600 in 2001, ==before falling back to== 580, and the figures for women ==followed a similar pattern==, ==peaking at== 200. ==Because fewer people applied==, ==however==, the percentage of applications accepted ==rose from just over 16% to over 21%==.',
        notes: ['The overview gives the **two** main features, with no numbers.', 'The numbers are **selected**: start, end and peak, not every cell.', '*Because fewer people applied* is not an opinion: it is the arithmetic of the table (a smaller total with similar acceptances).'] },

      { type: 'divider', title: 'Task B: a prediction' },
      { type: 'table', title: 'Percentage of passenger kilometres travelled by different modes of transport in Shanghai', intro: '*The table below gives information about the use of different modes of transport in Shanghai in 1996, and one possible prediction (a high-motorisation scenario) for their use in 2020.*',
        head: ['Mode of transport', '1996', '2020 (prediction)'],
        rows: [['Walking', '7%', '3%'], ['Bicycle', '27%', '3%'], ['Scooter', '12%', '7%'], ['Bus', '39%', '22%'], ['Train', '–', '13%'], ['Car', '15%', '52%']] },
      { type: 'table', anchor: 'xl-future', kicker: 'Training · Grammar', title: 'The language of predictions', intro: 'When the figures are a **prediction**, do not write as if they are facts. Use one of these, and vary them.', wide: true,
        head: ['Example', 'Structure'],
        rows: [
          ['Car use ==is expected to rise== to 52%.', 'is expected / predicted / projected to + verb'],
          ['Bus travel ==will fall== to 22%.', 'will + verb'],
          ['Trains ==will probably account for== 13%.', 'will probably / is likely to + verb'],
          ['==It is predicted that== cycling will drop to just 3%.', 'It is predicted / estimated that …'],
          ['==According to the prediction==, the car will dominate.', 'According to the prediction, …']],
        foot: 'Use the **past** for the past year (*In 1996, the bus **was** the most popular*) and these forms for the prediction.' },
      { type: 'reveal', title: 'Make a prediction', intro: 'Write a sentence for each change, then tap to see one way.',
        items: [
          { q: 'Car: 15% → 52%', a: 'Car use ==is expected to more than triple==, rising to over half of all passenger kilometres.' },
          { q: 'Train: none → 13%', a: 'Trains, which were not used in 1996, ==are predicted to account for== 13% of travel.' },
          { q: 'Bicycle: 27% → 3%', a: 'Cycling ==will probably fall dramatically==, from over a quarter of travel to just 3%.' }] },
      { type: 'model', chart: 'assets/lessons/wt1/l5-shanghai.svg', chartAlt: 'The table: passenger kilometres by mode of transport in Shanghai, 1996 and 2020.', fold: true, show: 'Show the model answer for Task B', label: 'Model answer · Transport in Shanghai', words: '181 words',
        text: 'The table ==compares the share of passenger kilometres travelled by== six modes of transport in Shanghai in 1996 ==with a prediction for== 2020, ==based on a high level of car ownership==.\n\n==Overall==, the car ==is expected to replace the bus as the dominant form of transport==, ==at the expense of== every other mode ==except the train==, which ==is predicted to appear for the first time==.\n\nIn 1996, the bus was ==the most popular form of transport==, ==accounting for== 39% of passenger kilometres. ==This was followed by== the bicycle, ==with== 27%, ==whereas== cars and scooters were used less, ==representing only 15% and 12% of passenger travel respectively==. Walking ==made up the smallest percentage==, at 7%.\n\nBy 2020, the use of cars ==is expected to increase dramatically==, ==accounting for over half of all distance travelled== (52%). Trains ==will probably constitute== 13% of passenger kilometres, ==while== the share of every other mode ==will fall==. Bus journeys, ==for example==, ==are predicted to represent only== 22% of the total, ==while== bicycle trips ==will drop to as little as== 3%, ==the same as the figure for walking==.',
        notes: ['The overview is **second** and gives the single biggest change.', 'The **past** for 1996, **prediction language** for 2020.', 'Some modes are grouped (*cars and scooters*), so the answer does not list every row.'] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: 'You should describe every number in a table.', answer: false, why: '**Select** the important figures and group them.' },
          { s: '10.2 is *just over 10*.', answer: true, why: 'A little more than 10.' },
          { s: 'Write predictions as facts: *In 2020, cars account for 52%*.', answer: false, why: 'It is a prediction: *cars **are expected to** account for 52%*.' },
          { s: '*Between 2000 and 2002* is correct; *from 2000 and 2002* is wrong.', answer: true, why: '*between … and*; *from … to*.' },
          { s: 'A table can need the language of change **and** of comparison.', answer: true, why: 'Task A compares men and women **and** describes changes over three years.' }] },
      { type: 'recap', anchor: 'xl-sum', title: 'Remember',
        items: ['**Select** the important figures; do not describe every cell.', '**Group** rows or columns that behave in the same way.', 'Round numbers: *just under*, *just over*, *about*.', 'Predictions: *is expected to*, *will probably*, *is predicted to*.', 'Overview **second**, with no numbers.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '05', minutes: 90, tone: 'clay', art: 'chart',
    title: 'Tables', subtitle: 'Choosing and grouping the key numbers',
    outcome: 'How to select, group and round the important figures in a table, and how to describe predictions.',
    activities: [
      { id: 'watch', short: 'Video', minutes: 15, grouping: 'Alone', title: 'Watch the video', goal: 'Watch the video on tables.', blocks: [{ type: 'text', title: 'Video', text: 'Tables.' }] },
      { id: 'train', short: 'Training', minutes: 40, grouping: 'Alone', title: 'Learn to select and group', goal: 'Study the strategy and the language of predictions, then do the three exercises.', blocks: [{ type: 'text', title: 'Training', text: 'Selecting, grouping, rounding and predictions.' }] },
      { id: 'models', short: 'Models', minutes: 35, grouping: 'Alone', title: 'Study the model answers', goal: 'Read the two model answers and notice the highlighted expressions.', blocks: [{ type: 'text', title: 'Model answers', text: 'Model answers for the two tables.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
