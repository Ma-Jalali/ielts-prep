/* IELTS · Writing Task 1 (Academic) · Learn · Lesson 2 — Line graphs.
   A Learn lesson on one page (js/sheet.js, learnPage). The teacher's video comes first ("Lesson 2" in the
   Google Drive folder 1G34gAQJ3Qc0ghn6vpNfyfXQYTdnmeY37; the id is also in public.ielts_audio for the 'ielts-audio' relay).
   Then the training from the teacher's Task 1 booklet (the language of change, prepositions, two sentence patterns,
   adjectives and adverbs), six exercises, and the model answer in a fold with the useful expressions highlighted (==…==).
   Charts: assets/lessons/wt1/l2-graphs.svg and l2-club.svg (redrawn from the booklet; the numbers here match them).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w3d2', week: 3, day: 2, sheet: true, illus: 'survey',
  title: 'Line graphs',
  duration: 'About 90 minutes',
  journey: 'How to describe changes over time: the words for rises, falls and peaks, the prepositions that go with them, two sentence patterns, and a model answer. Watch the video first.',
  finish: { title: 'Next', text: 'Bar charts' },
  learn: {
    tags: ['Task 1', 'Line graphs'],
    jump: [['xl-videos', 'Video', 'play'], ['xl-words', 'Words of change', 'signpost'], ['xl-preps', 'Prepositions', 'hash'], ['xl-patterns', 'Two patterns', 'repeat'], ['xl-howmuch', 'How big? How fast?', 'star'], ['xl-ex', 'Exercises', 'pen'], ['xl-model', 'Model answer', 'eye'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'videos', anchor: 'xl-videos', kicker: 'Watch first', title: 'A video from your teacher', intro: 'Watch it before you read on. You can pause, go back and watch again as often as you like.',
        items: [{ title: 'Line graphs', note: 'How to write about line graphs in Task 1.', src: 'https://drive.google.com/file/d/1fqeqKr4cxjUBRCxIqLm06HFEEEhtLpRW/view' }] },
      { type: 'key', title: 'The big idea', text: 'A line graph shows **change over time**. Your job is to describe the **direction** of each change (up, down, steady), its **size** (slight or dramatic) and its **speed** (gradual or sharp).', sub: 'Use these words only when the picture shows time. For a chart that compares things at one moment, you need the language of comparison (Lesson 3).' },

      { type: 'tabs', anchor: 'xl-words', kicker: 'Training · Words', title: 'The words of change', intro: 'Learn the verb **and** the noun: you need both for the two sentence patterns below. Tap a tab.',
        items: [
          { label: 'Up', icon: 'signpost', lead: 'For any increase. The last row is for big, fast rises only.', blocks: [
            { type: 'table', head: ['Meaning', 'Verbs', 'Nouns'], rows: [
              ['Go up', 'increase, rise, grow, climb', 'an increase, a rise, growth, a climb'],
              ['Go up again after a fall', 'recover, improve', 'a recovery, an improvement'],
              ['Go up fast and far', 'soar, surge, rocket, shoot up, jump', 'a surge, a jump']] },
            { type: 'note', tone: 'tip', title: 'Keep the strong words for strong changes', text: 'Use *soar* or *rocket* only when the line really shoots up. For a normal rise, *increase* or *rise* is better, and it is never wrong.' }] },
          { label: 'Down', icon: 'signpost', lead: 'For any decrease. The last row is for big, fast falls only.', blocks: [
            { type: 'table', head: ['Meaning', 'Verbs', 'Nouns'], rows: [
              ['Go down', 'decrease, fall, decline, drop', 'a decrease, a fall, a decline, a drop'],
              ['Go down a little, for a short time', 'dip', 'a dip'],
              ['Go down fast and far', 'plummet, plunge, slump', 'a plunge, a slump']] },
            { type: 'note', tone: 'warn', title: 'Not *dive* or *nosedive*', text: 'They are informal. *Plummet* and *plunge* say the same thing in an academic way.' }] },
          { label: 'No change', icon: 'list', lead: 'When the line is flat, or becomes flat after a rise or fall.', blocks: [
            { type: 'table', head: ['Example', 'Expressions', 'Meaning'], rows: [
              ['Sales ==remained stable at== 15% until 2003.', 'remain stable, remain steady, remain constant (at)', 'Stay the same'],
              ['The figure rose, then ==levelled off at== 25%.', 'level off (at), flatten out, stabilise (at)', 'Become flat after a change'],
              ['Prices ==reached a plateau== in 2010.', 'reach a plateau (at)', 'A long flat period at the top']] },
            { type: 'note', tone: 'info', title: 'British spelling', text: 'IELTS accepts British or American spelling, but use one. This course uses British: *levelled off*, *stabilise*, *modernise*.' }] },
          { label: 'Peaks and ups and downs', icon: 'star', lead: 'The highest and lowest points, irregular lines, and one line passing another.', blocks: [
            { type: 'table', head: ['Example', 'Expressions', 'Meaning'], rows: [
              ['Visitors ==reached a peak of== 3 million in 2001.', 'reach a peak of, peak at', 'The highest point'],
              ['Sales ==hit a low of== $15 million in 2003.', 'hit a low of, fall to a low of', 'The lowest point'],
              ['Prices ==fluctuated between== $20 and $30.', 'fluctuate (between X and Y); fluctuations', 'Up and down again and again'],
              ['Sales ==overtook== costs in 2003.', 'overtake, outstrip', 'One line passes another']] }] },
          { label: 'Start and finish', icon: 'clock', lead: 'For the first and last figures on the graph.', blocks: [
            { type: 'table', head: ['Example', 'Expressions', 'Meaning'], rows: [
              ['In 1990, sales ==stood at== $25 million.', 'start at, stand at', 'The first figure'],
              ['The figure ==finished at== 32%.', 'finish at, end at, end the period at', 'The last figure']] }] }] },
      { type: 'folds', title: 'Three grammar rules', intro: 'These cause most of the mistakes examiners see in line-graph answers.',
        items: [
          { icon: 'warn', title: 'No passive with these verbs', sub: 'Not: Sales were increased', blocks: [
            { type: 'text', text: 'Verbs of change have no object, so they are never passive. Write Sales ~~were increased~~ **increased** and The figure ~~was remained~~ **remained** stable.\n\nOnly *overtake* and *outstrip* take an object: *Sales **overtook** costs.*' }] },
          { icon: 'warn', title: 'A or an before the noun', sub: 'There was ~~sharp rise~~ **a** sharp rise', blocks: [
            { type: 'text', text: 'The nouns of change are countable: *a rise*, *an increase*, *a peak*, *a dip*. Do not forget *a* or *an*.\n\n*Growth* is the exception: *There was **steady growth** in…* (usually no *a*).' }] },
          { icon: 'warn', title: 'Reach has no preposition', sub: 'reached ~~to~~ 50%', blocks: [
            { type: 'text', text: '*The figure **reached** 50%*, *Sales **reached a peak of** $3 million*. Never *reached to*.' }] }] },

      { type: 'table', anchor: 'xl-preps', kicker: 'Training · Prepositions', title: 'Small words, big difference', intro: 'Each preposition tells the reader something different about the number.', wide: true,
        head: ['Example', 'Preposition', 'It tells you'],
        rows: [
          ['Profit rose ==from== $2 billion ==to== $5 billion.', 'from … to', 'the first and last figures'],
          ['Prices increased ==by== 25% (from 80 to 100).', 'by', 'the **size** of the change'],
          ['There was an increase ==of== 25% in prices.', 'of', 'the size, after a **noun**'],
          ['There was a sharp rise ==in== house prices.', 'in', 'the **thing** that changed, after a noun'],
          ['The figure levelled off ==at== 25%.', 'at', 'a **level** (with stand, level off, peak, remain)'],
          ['Temperatures fluctuated ==between== 20 ==and== 30 degrees.', 'between … and', 'the two limits of a fluctuation'],
          ['Accidents reached ==a peak of== 50,000.', '(nothing)', 'after *reach*']] },

      { type: 'table', anchor: 'xl-patterns', kicker: 'Training · Structures', title: 'One change, four sentences', intro: 'Use more than one pattern in your answer: the examiner gives marks for a **range** of grammar.', wide: true,
        head: ['Example', 'Pattern'],
        rows: [
          ['Sales ==rose sharply== in 2001.', 'noun + verb + adverb'],
          ['There ==was a sharp rise in== sales in 2001.', 'There + be + **a** + adjective + noun + **in** + noun'],
          ['Sales ==experienced a sharp rise== in 2001.', 'noun + experienced + a + adjective + noun'],
          ['2001 ==saw a sharp rise in== sales.', 'time + saw / witnessed + a + adjective + noun + in']],
        foot: 'The verb becomes a noun (*rose* → *a rise*), and the adverb becomes an adjective (*sharply* → *sharp*).' },
      { type: 'examples', title: 'See it work', intro: 'Tap to see the same change in the other pattern.', hide: true, qLabel: 'Pattern 1', aLabel: 'Pattern 2',
        items: [
          { q: 'The consumption of fruit has risen steadily.', a: 'There has been a steady rise in the consumption of fruit.', why: '*has risen* → *has been a rise*; *steadily* → *steady*.' },
          { q: 'Unemployment fell slightly in 2015.', a: '2015 saw a slight fall in unemployment.', why: 'A year can be the subject of *saw* or *witnessed*.' }] },

      { type: 'table', anchor: 'xl-howmuch', kicker: 'Training · Describing words', title: 'How big? How fast?', intro: 'An adjective goes with a noun (*a **sharp** rise*); an adverb goes with a verb (*rose **sharply***).', wide: true,
        head: ['The change is…', 'Adjectives', 'Adverbs'],
        rows: [
          ['Big', 'considerable, significant, substantial, dramatic, marked, remarkable', 'considerably, significantly, substantially, dramatically, markedly, remarkably'],
          ['Fast', 'sharp, rapid, steep, sudden', 'sharply, rapidly, steeply, suddenly'],
          ['Neither big nor small', 'moderate', 'moderately'],
          ['Small', 'slight, marginal, modest', 'slightly, marginally, modestly'],
          ['Slow and even', 'gradual, steady, slow', 'gradually, steadily, slowly'],
          ['Short', 'brief', 'briefly'],
          ['Irregular', 'wild (*wild fluctuations*)', 'wildly (*fluctuated wildly*)']] },
      { type: 'note', tone: 'tip', title: 'Choose one and mean it', text: 'Look at the line before you choose. A line from 10 to 11 is a **slight** rise, not a *dramatic* one. The wrong word gives the reader the wrong picture, and that costs marks in Task Achievement.' },

      { type: 'exercises', anchor: 'xl-ex', kicker: 'Practice', title: 'Six exercises', intro: 'Open an exercise and answer the questions. The answers are folded at the bottom of each one, so you can mark yourself.',
        items: [
          { id: 'ieb2w3d2-e1', title: 'Which graph is it?', kind: 'Matching', tip: 'Look at the six small graphs. All of them show sales in **$ million**. You can use a graph more than once.',
            blocks: [
              { type: 'figure', src: 'assets/lessons/wt1/l2-graphs.svg', alt: 'Six small line graphs, A to F, each showing sales in millions of dollars over a few years.' },
              { type: 'ieMatch', id: 'ieb2w3d2-e1-q1', from: 1, instruction: 'Match each sentence to a graph, **A–F**. You may use any letter more than once.', boxTitle: 'Graphs', reuse: true,
                options: ['Graph A', 'Graph B', 'Graph C', 'Graph D', 'Graph E', 'Graph F'],
                items: [
                  { q: 'Sales started at $3 million in 1990.', answer: 'A' },
                  { q: 'From 1997 to 2000, sales fluctuated.', answer: 'C' },
                  { q: 'Sales reached a peak of $3 million in 2001.', answer: 'B' },
                  { q: 'Sales rose for two years, then levelled off.', answer: 'A' },
                  { q: 'Sales declined between 1999 and 2003.', answer: 'F' },
                  { q: 'Sales dipped briefly in 2002, then recovered.', answer: 'D' },
                  { q: 'In 1990, sales stood at $25 million.', answer: 'C' },
                  { q: 'Sales overtook costs in 2003.', answer: 'E' }] }] },
          { id: 'ieb2w3d2-e2', title: 'The right preposition', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w3d2-e2-q1', from: 1, layout: 'sentences', instruction: 'Write one preposition in each gap: **at** (×2), **between**, **by**, **of**, **to**.',
              text: 'Profit rose from $2 billion [[to]] $5 billion last quarter.\nSince 1985, the price of houses has increased [[by]] 200%.\nRoad accidents reached a peak [[of]] 50,000 in November.\nCar sales remained constant [[at]] around 75 per month for the rest of the period.\nDuring the summer, temperatures fluctuate [[between]] 20 and 30 degrees.\nAt the close of business, the company\'s shares stood [[at]] $25.' }] },
          { id: 'ieb2w3d2-e3', title: 'Change the pattern', kind: 'Rewriting', tip: 'Pattern 1: *noun + verb + adverb*. Pattern 2: *There + be + a + adjective + noun + in + noun*. Keep the same tense.',
            blocks: [{ type: 'ieGap', id: 'ieb2w3d2-e3-q1', from: 1, layout: 'short', instruction: 'Complete each new sentence. It must mean the same as the first one.',
              text: 'Meat consumption has fallen sharply. → There has been a [[sharp fall|sharp drop|sharp decline|sharp decrease]] in meat consumption.\nThere was a brief dip in share prices at the start of the year. → Share prices [[dipped briefly]] at the start of the year.\nThe number of visitors increased dramatically. → There was a [[dramatic increase|dramatic rise]] in the number of visitors.\nThere will be a rapid recovery in share prices next year. → Share prices will [[recover rapidly]] next year.\nThe use of GM foods has grown steadily. → There has been [[steady growth]] in the use of GM foods.' }] },
          { id: 'ieb2w3d2-e4', title: 'Read the graph first', kind: 'Understanding the task', tip: 'Before you write a word, make sure you understand the picture. Read the task, look at the graph and choose the right answer.',
            blocks: [
              { type: 'figure', src: 'assets/lessons/wt1/l2-club.svg', alt: 'Line graph: participation by club members in swimming, team sports and gym activities, 1983 to 2003.', caption: 'The graph shows the rates of participation in three different activities in a UK sports club between 1983 and 2003.' },
              { type: 'ieChoice', id: 'ieb2w3d2-e4-q1', from: 1, instruction: 'Choose the correct letter, **A**, **B** or **C**.',
                items: [
                  { q: 'What does the horizontal axis show?', options: ['The percentage of club members', 'The years from 1983 to 2003', 'The three activities'], answer: 'B' },
                  { q: 'What does the vertical axis show?', options: ['The number of club members', 'The percentage of club members who did each activity', 'The money the club spent'], answer: 'B' },
                  { q: 'Which tense should you mainly use?', options: ['The past simple', 'The present simple', 'The future'], answer: 'A' },
                  { q: 'Which activity was the most popular in 1983?', options: ['Team sports', 'Gym activities', 'Swimming'], answer: 'C' },
                  { q: 'What is the main trend in swimming?', options: ['It rose and then levelled off.', 'It fell a lot, then levelled off.', 'It fluctuated.'], answer: 'B' },
                  { q: 'Which activity was the most popular at the end?', options: ['Team sports', 'Gym activities', 'Swimming'], answer: 'A' }] }] },
          { id: 'ieb2w3d2-e5', title: 'Choose the right expression', kind: 'A sample answer', tip: 'Look at the sports club graph in Exercise 4. Each sentence comes from one sample answer, in order. Only one choice matches the graph.',
            blocks: [{ type: 'ieChoice', id: 'ieb2w3d2-e5-q1', from: 1, instruction: 'Choose the correct letter, **A** or **B**.',
              items: [
                { q: 'In 1983, around 50% of club members took part in swimming. However, this figure ___ to 15% in 1998…', options: ['decreased steadily', 'dipped'], answer: 'A' },
                { q: '…and ___ this level until 2003.', options: ['remained constant at', 'fluctuated at'], answer: 'A' },
                { q: 'In contrast, 32% of members did team sports in 1983, and this figure ___ 40% in 1998…', options: ['stood at', 'reached a peak of'], answer: 'B' },
                { q: '…before ___ to its original level.', options: ['growing', 'dropping back'], answer: 'B' },
                { q: 'Participation in team sports ___ that in swimming in the early 1990s.', options: ['overtook', 'increased'], answer: 'A' },
                { q: 'Participation in gym activities ___ only 5% in 1983…', options: ['stood at', 'finished at'], answer: 'A' },
                { q: '…but this figure ___ rapidly from 1988 to 1998…', options: ['fell', 'grew'], answer: 'B' },
                { q: '…eventually ___ around 25%.', options: ['levelling off at', 'reaching a peak of'], answer: 'A' },
                { q: 'Overall, participation in swimming ___ considerably over the period.', options: ['dropped', 'fluctuated'], answer: 'A' },
                { q: 'Team sports remained popular, while participation in gym activities ___ significantly.', options: ['declined', 'rose'], answer: 'B' }] }] },
          { id: 'ieb2w3d2-e6', title: 'Find the mistakes', kind: 'Error correction', tip: 'A student wrote this:\n\n*The graph show changes in participation of different activities at a sports club. Firstly, participation in swimming was decreased for 1983 to 2003. In 1983, 50% of club members do swimming but only 15% participate in this in 2003. Secondly, the percentage who do team sports have been remained constant during that period. Participation reached peak in 1998. Finally, gym activities grew up from 1983 to 2003.*\n\nThere are **eleven** mistakes. Each one is in **bold** below. What kind of mistake is it?',
            blocks: [{ type: 'ieMatch', id: 'ieb2w3d2-e6-q1', from: 1, instruction: 'Match each mistake to its type, **A–E**. You may use any letter more than once.', boxTitle: 'Kinds of mistake', reuse: true,
              options: ['Wrong tense', 'Active and passive confused', 'Agreement: a singular subject with a plural verb', 'Wrong or extra preposition', 'Missing article (a, the)'],
              items: [
                { q: 'The graph **show** changes…', answer: 'C' },
                { q: '…changes in participation **of** different activities', answer: 'D' },
                { q: 'participation in swimming **was decreased**', answer: 'B' },
                { q: '**for** 1983 to 2003', answer: 'D' },
                { q: 'In 1983, 50% of club members **do** swimming', answer: 'A' },
                { q: '…but only 15% **participate** in this in 2003', answer: 'A' },
                { q: 'the percentage who **do** team sports', answer: 'A' },
                { q: 'the percentage who do team sports **have**…', answer: 'C' },
                { q: '…**have been remained** constant', answer: 'B' },
                { q: 'Participation **reached peak** in 1998.', answer: 'E' },
                { q: 'gym activities **grew up**', answer: 'D' }] }] }] },
      { type: 'model', chart: 'assets/lessons/wt1/l2-club.svg', chartAlt: 'The line graph: participation in three activities at a sports club, 1983 to 2003.', fold: true, show: 'Show the corrected extract', label: 'The extract, corrected',
        text: 'The graph ==shows== changes in participation ==in== different activities at a sports club.\n\nParticipation in swimming ==decreased from== 1983 to 2003. In 1983, 50% of club members ==did== swimming, but only 15% ==participated== in it in 2003. The percentage who ==did== team sports ==remained== fairly constant during the period and ==reached a peak== in 1998. Finally, participation in gym activities ==grew== from 1983 to 2003.',
        notes: ['*Firstly*, *Secondly*, *Finally* list points in an argument; they do not fit a description like this. Linking the ideas with the data is better.', 'Even corrected, this extract has **no overview** and almost no numbers for team sports and the gym: it would not reach band 6.'] },

      { type: 'steps', anchor: 'xl-model', kicker: 'Model answer', title: 'How the model answer is organised', intro: 'The sample in Exercise 5 put its overview at the **end**. That is allowed, but the examiner finds it faster when it comes **second**, so this course always puts it there.',
        items: [
          { t: 'Introduction', d: 'What the graph shows, in your own words.' },
          { t: 'Overview', d: 'The two or three main trends, with **no** numbers.' },
          { t: 'Body 1: swimming and team sports', d: 'The activity that fell, and the one that passed it.' },
          { t: 'Body 2: gym activities', d: 'The activity that grew.' }] },
      { type: 'model', chart: 'assets/lessons/wt1/l2-club.svg', chartAlt: 'The line graph: participation in three activities at a sports club, 1983 to 2003.', fold: true, label: 'Model answer · Sports club', words: '184 words',
        text: 'The line graph ==illustrates the proportion of== members of a UK sports club who ==took part in== three activities, namely swimming, team sports and gym activities, ==over a 20-year period from== 1983 to 2003.\n\n==Overall==, swimming ==lost much of its popularity== over the period, while gym activities ==became steadily more popular==. Team sports ==remained fairly stable== and ==ended the period as the most popular activity==.\n\nIn 1983, swimming was ==by far the most popular== activity, ==with around half of all members== taking part. ==However==, this figure ==decreased steadily to== 15% in 1998 and ==remained constant at== this level until 2003. Participation in team sports, ==by contrast==, ==stood at== 32% in 1983 and ==rose gradually to a peak of== 40% in 1998, ==before dropping back to its original level== in 2003. Team sports ==overtook== swimming in the early 1990s.\n\nGym activities ==were the least popular== in 1983, at only 5%. This figure ==rose slightly to== 8% in 1988 and then ==grew rapidly==, ==levelling off at== 25% from 1998. ==As a result==, the gym ==overtook== swimming in the mid-1990s and ==finished the period in second place==.',
        notes: ['The **overview** is paragraph 2 and has no numbers.', 'Every number in the body is there to **support** a trend: the start, the peak, the end.', 'A **range** of verbs: *decreased, remained, stood at, rose, dropped back, overtook, grew, levelled off*.', 'Both patterns: *rose gradually* (verb + adverb) and *lost much of its popularity* (a noun phrase).'] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*Sales were increased in 2001* is correct.', answer: false, why: 'Verbs of change are never passive: *Sales **increased** in 2001.*' },
          { s: '*There was a sharp rise in prices* and *Prices rose sharply* mean the same.', answer: true, why: 'They are the two patterns: adjective + noun, and verb + adverb.' },
          { s: '*increased by 20%* and *increased to 20%* mean the same.', answer: false, why: '*by* is the size of the change; *to* is the new figure.' },
          { s: 'A rise from 10% to 11% is a *dramatic* increase.', answer: false, why: 'It is a **slight** or **marginal** increase. Choose the word that matches the line.' },
          { s: '*Sales reached to a peak in 2001* is correct.', answer: false, why: '*Reach* has no preposition: *Sales **reached a peak** in 2001.*' }] },
      { type: 'recap', anchor: 'xl-sum', title: 'Remember',
        items: ['Describe the **direction**, **size** and **speed** of each change.', 'Verbs of change are **never passive**; only *overtake* and *outstrip* take an object.', '*by* = the size of the change; *to* = the new figure; *at* = a level.', 'Mix the patterns: *rose sharply* / *a sharp rise in*.', 'Put the **overview** second, with no numbers.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '02', minutes: 90, tone: 'clay', art: 'chart',
    title: 'Line graphs', subtitle: 'Changes over time: trends, verbs and adverbs',
    outcome: 'How to describe changes over time: the language of rises, falls and peaks, and how to group the lines.',
    activities: [
      { id: 'watch', short: 'Video', minutes: 15, grouping: 'Alone', title: 'Watch the video', goal: 'Watch the video on line graphs.', blocks: [{ type: 'text', title: 'Video', text: 'Line graphs.' }] },
      { id: 'train', short: 'Training', minutes: 45, grouping: 'Alone', title: 'Learn the language of change', goal: 'Study the words, prepositions and patterns, then do the six exercises.', blocks: [{ type: 'text', title: 'Training', text: 'The language of change and six exercises.' }] },
      { id: 'models', short: 'Model', minutes: 30, grouping: 'Alone', title: 'Study the model answer', goal: 'Read the model answer and notice the highlighted expressions.', blocks: [{ type: 'text', title: 'Model answer', text: 'A model answer for the sports club graph.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
