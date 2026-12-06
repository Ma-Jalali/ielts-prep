/* IELTS · Writing Task 1 (Academic) · Learn · Lesson 4 — Pie charts.
   A Learn lesson on one page (js/sheet.js, learnPage). The teacher's video comes first ("Lesson 4" in the
   Google Drive folder 1G34gAQJ3Qc0ghn6vpNfyfXQYTdnmeY37; the id is also in public.ielts_audio for the 'ielts-audio' relay).
   Then the training (fractions, approximators, ranking language, linking words from the teacher's booklet), three
   exercises, and the model answer in a fold with the useful expressions highlighted (==…==).
   Chart: assets/lessons/wt1/l4-pies.svg (redrawn from the booklet; the numbers here match it).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w3d4', week: 3, day: 4, sheet: true, illus: 'survey',
  title: 'Pie charts',
  duration: 'About 75 minutes',
  journey: 'How to describe parts of a whole: fractions, words like *just over* and *nearly*, ranking the slices, and comparing two pies. Watch the video first.',
  finish: { title: 'Next', text: 'Tables' },
  learn: {
    tags: ['Task 1', 'Pie charts'],
    jump: [['xl-videos', 'Video', 'play'], ['xl-chart', 'The task', 'eye'], ['xl-fractions', 'Fractions', 'clock'], ['xl-rank', 'Ranking', 'list'], ['xl-ex', 'Exercises', 'pen'], ['xl-model', 'Model answer', 'eye'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'videos', anchor: 'xl-videos', kicker: 'Watch first', title: 'A video from your teacher', intro: 'Watch it before you read on. You can pause, go back and watch again as often as you like.',
        items: [{ title: 'Pie charts', note: 'How to write about pie charts in Task 1.', src: 'https://drive.google.com/file/d/1RCExttUGxz-bta9ykjpJRp1WvXgUUSZt/view' }] },
      { type: 'key', title: 'The big idea', text: 'A pie chart shows **parts of a whole**: every slice is a share of 100%. Describe the **biggest** and **smallest** slices, and when there are two pies, **compare** them.', sub: 'The comparison language of Lesson 3 (*while*, *compared with*, *account for*) is just as useful here.' },
      { type: 'image', anchor: 'xl-chart', src: 'assets/lessons/wt1/l4-pies.svg', alt: 'Two pie charts: household spending in Britain and in Hong Kong in 2000, on food, housing, transport, clothing and other goods and services.', caption: '*The pie charts below show average household expenditure in Britain and Hong Kong in the year 2000.*' },
      { type: 'note', tone: 'info', title: 'Which tense?', text: 'The charts are about **2000**, so use the **past simple**: *Housing **accounted for** 32%.* If a chart has no date, use the present simple.' },

      { type: 'tabs', anchor: 'xl-fractions', kicker: 'Training · Words', title: 'Say a percentage another way', intro: 'Repeating *%* again and again sounds like a list. Turn some figures into fractions, and use a word that shows how close the fraction is.',
        items: [
          { label: 'Fractions', icon: 'clock', lead: 'The common fractions and what they mean.', blocks: [
            { type: 'table', head: ['Percentage', 'Fraction'], rows: [
              ['75%', 'three quarters'], ['66%', 'two thirds'], ['50%', 'half'], ['33%', 'a third, one in three'], ['25%', 'a quarter, one in four'], ['20%', 'a fifth, one in five'], ['10%', 'a tenth, one in ten']] }] },
          { label: 'Just over, nearly', icon: 'target', lead: 'Most figures are not an exact fraction. Say how close they are.', blocks: [
            { type: 'table', head: ['Example', 'Words', 'Meaning'], rows: [
              ['27% is ==just over a quarter==.', 'just over, slightly more than', 'A little more'],
              ['32% is ==almost a third==.', 'just under, nearly, almost, slightly less than', 'A little less'],
              ['36% is ==roughly a third==.', 'about, around, roughly, approximately', 'Close, either way']] },
            { type: 'note', tone: 'warn', title: 'Not twice', text: 'Do not write *about* with an exact figure: ~~about 32%~~. Either *32%* or *almost a third*.' }] },
          { label: 'Other ways', icon: 'repeat', lead: 'More words for a share.', blocks: [
            { type: 'table', head: ['Example', 'Expression'], rows: [
              ['Housing took ==the largest share of== the budget.', 'the largest / biggest share of'],
              ['Transport made up ==a significant proportion of== British spending.', 'a significant / small proportion of'],
              ['==The vast majority of== the money went on housing.', 'the vast majority of (over 80%)'],
              ['Clothing was ==a tiny fraction of== the total.', 'a tiny fraction of']] }] }] },

      { type: 'table', anchor: 'xl-rank', kicker: 'Training · Structures', title: 'Put the slices in order', intro: 'Ranking language lets you mention several slices in one smooth sentence.', wide: true,
        head: ['Example', 'Structure'],
        rows: [
          ['==The largest== expense in Hong Kong ==was== housing (32%).', 'the largest / biggest … was'],
          ['Housing was the largest expense, ==followed by== other goods and services (28%) and food (27%).', 'followed by'],
          ['Food was ==the second largest== expense in Britain.', 'the second / third largest'],
          ['Food ==came second== in Britain, at 22%.', 'came second / came third'],
          ['==The smallest== category in both places ==was== clothing.', 'the smallest … was']] },
      { type: 'table', title: 'Linking words for two pies', intro: 'From Lesson 3, with the household spending data.', wide: true,
        head: ['Example', 'Link'],
        rows: [
          ['Housing took 32% of spending in Hong Kong, ==while== in Britain it took just 18%.', 'while / whereas'],
          ['==In contrast==, the largest expense in Britain was other goods and services.', 'In contrast, / By comparison,'],
          ['Transport accounted for 17% in Britain, ==as opposed to== 9% in Hong Kong.', 'compared with / as opposed to'],
          ['==In both countries==, the smallest share went on clothing.', 'In both … / Both … and …']] },

      { type: 'exercises', anchor: 'xl-ex', kicker: 'Practice', title: 'Three exercises', intro: 'All three use the household spending charts above.',
        items: [
          { id: 'ieb2w3d4-e1', title: 'Percentages into words', kind: 'Matching', tip: 'Look at the percentages on the charts. Which phrase describes each one best?',
            blocks: [{ type: 'ieMatch', id: 'ieb2w3d4-e1-q1', from: 1, instruction: 'Match each figure to a phrase, **A–G**. There is one phrase you do not need.', boxTitle: 'Phrases', reuse: false,
              options: ['just over a third', 'just over a fifth', 'just under a fifth', 'just over a quarter', 'almost a third', 'just under a tenth', 'about half'],
              items: [
                { q: 'Britain, other goods and services: 36%', answer: 'A' },
                { q: 'Britain, food: 22%', answer: 'B' },
                { q: 'Britain, housing: 18%', answer: 'C' },
                { q: 'Hong Kong, food: 27%', answer: 'D' },
                { q: 'Hong Kong, housing: 32%', answer: 'E' },
                { q: 'Hong Kong, transport: 9%', answer: 'F' }] }] },
          { id: 'ieb2w3d4-e2', title: 'Rank the slices', kind: 'Rewriting', tip: 'Use the ranking language from the table above, and check each figure on the charts.',
            blocks: [{ type: 'ieGap', id: 'ieb2w3d4-e2-q1', from: 1, layout: 'sentences', instruction: 'Complete the sentences. Write **ONE OR TWO WORDS** for each answer.', rule: 'ONE OR TWO WORDS', max: 2,
              text: 'In Hong Kong, housing was the [[largest|biggest]] expense (32%), [[followed by]] other goods and services (28%) and food (27%).\nIn Britain, food [[came second]], at 22%.\nClothing was the [[smallest]] expense in both countries.\nIn Britain, transport accounted for 17%, almost [[twice]] the figure for Hong Kong (9%).' }] },
          { id: 'ieb2w3d4-e3', title: 'Complete the report', kind: 'Choose from a box', tip: 'This report has its overview at the **end**. Each word in the box is used once, except *higher*, which is used twice.',
            blocks: [{ type: 'ieGap', id: 'ieb2w3d4-e3-q1', from: 1, layout: 'summary', title: 'Household spending in Britain and Hong Kong', instruction: 'Choose the right word or phrase from the box for each gap.', bankTitle: 'Words', bankFirst: true,
              bank: ['but', 'compared with', 'higher', 'main', 'than', 'indicates', 'smallest', 'as opposed to', 'Overall', 'while', 'In contrast'],
              text: 'The pie charts show the proportion of money spent on various household expenses in Hong Kong and Britain in 2000.\n\nIn Hong Kong, the greatest proportion of expenditure (32%) was on housing, [[J]] in Britain housing accounted for just 18% of the total. [[K]], in Britain the greatest single expense was other goods and services, at 36%, [[B]] 28% in Hong Kong. Food came second in Britain, at 22%, whereas in Hong Kong the proportion was [[C]] (27%). Another major expense in Britain was transport (17%), [[H]] 9% in Hong Kong. In both countries, the [[G]] percentage of expenditure was on clothing.\n\n[[I]], the data [[F]] that in both cases food, housing and other goods and services were the [[D]] expenses, [[A]] that in Britain transport and other goods and services took up a [[C]] proportion of total expenditure [[E]] in Hong Kong.' }] }] },

      { type: 'steps', anchor: 'xl-model', kicker: 'Model answer', title: 'How the model answer is organised', intro: 'Exercise 3 put the overview at the end. The model below puts it **second**, where the examiner looks for it.',
        items: [
          { t: 'Introduction', d: 'What the two charts compare.' },
          { t: 'Overview', d: 'What is the same in both, and the main difference.' },
          { t: 'Body 1: the big three', d: 'Housing, food, other goods and services.' },
          { t: 'Body 2: the smaller slices', d: 'Transport and clothing.' }] },
      { type: 'model', chart: 'assets/lessons/wt1/l4-pies.svg', chartAlt: 'The two pie charts: household spending in Britain and Hong Kong in 2000.', fold: true, label: 'Model answer · Household spending', words: '170 words',
        text: 'The two pie charts ==compare how households in== Britain and Hong Kong ==divided their spending among== five categories in 2000.\n\n==Overall==, housing, food and other goods and services were ==the three largest expenses== in both places, ==while== clothing was ==the smallest==. ==The main difference is that== housing ==took up a far larger share of the budget== in Hong Kong, ==whereas== British households spent ==proportionally more== on transport and other goods and services.\n\nIn Hong Kong, housing was ==the biggest expense==, ==accounting for almost a third of== spending (32%), ==followed by== other goods and services (28%) and food (27%). In Britain, ==by contrast==, housing ==made up just 18%==, ==less than a fifth of the total==. ==The largest share of== British spending, 36%, went on other goods and services, with food ==in second place== at 22%.\n\nTransport accounted for 17% of household expenditure in Britain, ==almost twice the figure for== Hong Kong (9%). ==Finally==, clothing ==represented the smallest category== in both countries, ==at 7% in Britain and only 4% in Hong Kong==.',
        notes: ['**Past simple**: the charts are about 2000.', 'Fractions (*almost a third*, *less than a fifth*) mixed with exact figures.', 'Ranking: *the biggest*, *followed by*, *in second place*, *the smallest*.', 'Every paragraph **compares** the two places; nothing is described alone.'] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '27% is *just under a quarter*.', answer: false, why: '27% is more than 25%: *just over a quarter*.' },
          { s: '*about 32%* is a good way to give an exact figure.', answer: false, why: 'Give the exact figure (*32%*) or an approximate fraction (*almost a third*), not both.' },
          { s: 'A pie chart about 2000 needs the past simple.', answer: true, why: 'The data is about a past year.' },
          { s: '*followed by* helps you list several slices in one sentence.', answer: true, why: '*Housing was the largest, followed by food and transport.*' },
          { s: 'With two pie charts, you should describe the first one completely, then the second.', answer: false, why: 'Group the information so that you can **compare** the two charts in each paragraph.' }] },
      { type: 'recap', anchor: 'xl-sum', title: 'Remember',
        items: ['A pie chart is **parts of a whole**: describe the biggest and smallest slices.', 'Turn some figures into **fractions**: *almost a third*, *just over a quarter*.', 'Rank the slices: *the largest*, *followed by*, *came second*.', 'With two pies, **compare** in every paragraph.', 'Choose the tense from the date: past for a past year, present for no date.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '04', minutes: 75, tone: 'clay', art: 'chart',
    title: 'Pie charts', subtitle: 'Proportions, percentages and fractions',
    outcome: 'How to describe parts of a whole: fractions, approximations, ranking and comparing two pies.',
    activities: [
      { id: 'watch', short: 'Video', minutes: 15, grouping: 'Alone', title: 'Watch the video', goal: 'Watch the video on pie charts.', blocks: [{ type: 'text', title: 'Video', text: 'Pie charts.' }] },
      { id: 'train', short: 'Training', minutes: 35, grouping: 'Alone', title: 'Learn the language of proportions', goal: 'Study fractions, approximations and ranking, then do the three exercises.', blocks: [{ type: 'text', title: 'Training', text: 'The language of proportions and three exercises.' }] },
      { id: 'models', short: 'Model', minutes: 25, grouping: 'Alone', title: 'Study the model answer', goal: 'Read the model answer and notice the highlighted expressions.', blocks: [{ type: 'text', title: 'Model answer', text: 'A model answer for the household spending charts.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
