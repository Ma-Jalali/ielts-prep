/* IELTS · Vocabulary · Functions · Lesson 1 — Problems.
   A Learn lesson on one page (js/sheet.js, learnPage), in the layout of the Grammar lessons: 2 parts, each with a part
   banner and its own exercise, then a writing task, a true/false check and a recap.
   Part 1: the exact noun (issue, concern, threat to, barrier to, crisis …), how serious (a scale), and the words that
   go with "problem" (pressing, widespread, pose, tackle …). Part 2: whole sentences for a problem, formal for Writing
   Task 2 and natural for Speaking Part 3, and problem nouns by topic. Solutions (tackle, address, ease …) are only
   started here: Lesson 2 teaches them. Speaking Lesson 13 teaches the problem → cause → effect → solution chain.
   Ids (lesson, exercises, the writing box) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w6d1', week: 6, day: 1, sheet: true, illus: 'globe',
  title: 'Problems',
  duration: 'About 50 minutes',
  journey: 'The exact word for a problem (issue, concern, threat, barrier, crisis), how to say how serious it is, the words that go with it, and ready sentences for Writing Task 2 and Speaking Part 3.',
  finish: { title: 'Next', text: 'Solutions' },
  learn: {
    tags: ['Vocabulary', 'Writing Task 2', 'Speaking Part 3'],
    jump: [['xl-p1', 'Part 1 · The words', 'abc'], ['xl-ex1', 'Part 1 · Exercise', 'pen'], ['xl-p2', 'Part 2 · In sentences', 'chat'], ['xl-ex2', 'Part 2 · Exercise', 'pen'], ['xl-use', 'Use it', 'star'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: '*Problem* is a fine word, but if it is your **only** word, your Writing and Speaking sound repetitive. Choose the **exact** noun and the **words that go with it**.', sub: 'Lexical Resource (a quarter of your score) rewards precise words and natural collocations such as *a pressing problem* or *pose a threat to*.' },

      { type: 'part', anchor: 'xl-p1', n: 1, of: 2, title: 'The words for a problem', text: 'Seven nouns, how serious a problem is, and the adjectives and verbs that go with it.', words: ['an issue', 'a growing concern', 'a pressing problem', 'pose a threat to'] },
      { type: 'table', anchor: 'xl-nouns', kicker: 'Part 1 · Seven nouns', title: 'Not every problem is a “problem”', intro: 'Each noun has its own job. Look at the **preposition** too.',
        head: ['Word', 'Use it for', 'Example'],
        rows: [
          ['**a problem**', 'any difficulty: the general word', 'Traffic is a big **problem** in my city.'],
          ['**an issue**', 'a subject that people discuss or disagree about', 'Housing is a major **issue** in the election.'],
          ['**a challenge**', 'something difficult that you can overcome (sounds positive)', 'Moving abroad is a real **challenge**.'],
          ['**a concern**', 'something that worries people', 'Air quality is a growing **concern**.'],
          ['**a threat to**', 'something that may cause harm in the future', 'Plastic is a serious **threat to** sea life.'],
          ['**a barrier to**', 'something that stops people doing or getting something', 'Cost is the main **barrier to** university.'],
          ['**a crisis**', 'a very serious situation that needs action now', 'The country is facing a housing **crisis**.']] },
      { type: 'note', tone: 'tip', title: 'Don’t swap every problem for issue', text: 'Students often write *issue* everywhere. Use it for a **topic people debate** (*a political issue*, *the issue of immigration*). For a difficulty, *problem* is still the right word.' },

      { type: 'scale', anchor: 'xl-scale', kicker: 'Part 1 · How serious?', title: 'From minor to crisis', intro: 'Choose an adjective that matches how serious the problem really is.',
        items: [
          { v: 'a crisis', p: 100, words: ['**in crisis**', 'a **critical** situation'], note: 'The hospital system is **in crisis**: there are no beds left.' },
          { v: 'severe', p: 82, words: ['**severe**', '**acute**'], note: 'The shortage of teachers is especially **acute** in rural areas.' },
          { v: 'serious', p: 62, words: ['**serious**', '**major**', '**pressing**'], note: '**Pressing** = it needs action soon.' },
          { v: 'significant', p: 42, words: ['**significant**', '**considerable**'], note: 'Noise is a **significant** problem near the airport.' },
          { v: 'minor', p: 18, words: ['**minor**', '**slight**'], note: 'There were a few **minor** problems with the app.' }] },

      { type: 'tabs', anchor: 'xl-coll', kicker: 'Part 1 · Words that go together', title: 'The partners of “problem”', intro: 'Learn the word **with** its partners. Tap a tab.',
        items: [
          { label: 'Adjectives', icon: 'star', lead: '*a **widespread** problem* / *a **growing** concern*', blocks: [
            { type: 'table', head: ['Adjective', 'Meaning', 'Example'], rows: [
              ['**growing**', 'getting bigger', 'Obesity is a **growing** problem among children.'],
              ['**widespread**', 'found in many places or among many people', 'Loneliness is **widespread** among older people.'],
              ['**pressing**', 'needs action soon', 'Climate change is the most **pressing** issue of our time.'],
              ['**long-term**', 'will last a long time', 'Debt can cause **long-term** problems.'],
              ['**underlying**', 'the real, hidden cause', 'Stress is often the **underlying** problem.'],
              ['**persistent**', 'does not go away', 'There is a **persistent** problem with crime in the area.']] }] },
          { label: 'Verbs', icon: 'repeat', lead: 'What a problem **does**, what **people** do with it.', blocks: [
            { type: 'table', head: ['Meaning', 'Verbs', 'Example'], rows: [
              ['start it', '**cause**, **create**, **pose** (formal)', 'Rising sea levels **pose** a threat to coastal towns.'],
              ['have it', '**face**, **experience**, **run into** (informal)', 'Many graduates **face** problems finding work.'],
              ['make it worse', '**worsen**, **add to**, **aggravate** (formal)', 'Building more roads may **worsen** the problem.'],
              ['start to fix it', '**tackle**, **address**, **deal with**', 'The city must **tackle** the problem of homelessness.']] },
            { type: 'note', tone: 'info', title: 'More in Lesson 2', text: 'Lesson 2 (Solutions) teaches the verbs that fix or reduce a problem: *solve, resolve, ease, alleviate, overcome*.' }] },
          { label: 'Prepositions', icon: 'abc', lead: 'The small words that students most often get wrong.', blocks: [
            { type: 'table', head: ['Pattern', 'Example'], rows: [
              ['a problem **with** + thing', 'There’s a **problem with** the heating.'],
              ['the problem **of** + noun / -ing', 'the **problem of** finding a cheap flat'],
              ['a threat / barrier / solution **to**', 'a **threat to** health, a **barrier to** learning'],
              ['have difficulty / trouble (**in**) + -ing', 'I **have trouble sleeping**.'],
              ['the problem **is that** + sentence', 'The **problem is that** buses are slow.']] }] }] },

      { type: 'examples', title: 'Fix the mistake', intro: 'Think first, then tap to check.', hide: true, qLabel: 'Wrong', aLabel: 'Right',
        items: [
          { q: 'Too many cars ~~make a big problem~~ for the city.', a: 'Too many cars **cause / create** a big problem for the city.', why: 'We don’t *make* a problem.' },
          { q: 'Many students ~~have problem to find~~ a flat.', a: 'Many students **have difficulty finding** a flat.', why: '*have difficulty / trouble* + *-ing*. And *problem* is countable: *a problem*, *problems*.' },
          { q: 'Smoking is a threat ~~for~~ health.', a: 'Smoking is a threat **to** health.', why: '*a threat to*, *a barrier to*, *a solution to*.' },
          { q: 'The government should ~~solve~~ climate change.', a: 'The government should **tackle / address** climate change.', why: '*Solve* means it disappears completely. Big, long-term problems are *tackled* or *addressed*.' }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Part 1 · Exercise', title: 'The words for a problem', intro: 'Use Part 1.',
        items: [
          { id: 'ieb2w6d1-e1', title: 'Choose the exact noun', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w6d1-e1-q1', from: 1, instruction: 'Choose the best word.',
              items: [
                { q: 'Learning to drive in a big city is a real ___, but most people manage it in the end.', options: ['crisis', 'challenge', 'threat'], answer: 'B', why: 'difficult, but you can overcome it: *a challenge*' },
                { q: 'Rising sea levels pose a serious ___ to coastal towns.', options: ['threat', 'issue', 'crisis'], answer: 'A', why: '*pose a threat to*: possible harm in the future' },
                { q: 'For many young people, cost is the main ___ to studying abroad.', options: ['concern', 'crisis', 'barrier'], answer: 'C', why: 'it stops people doing something: *a barrier to*' },
                { q: 'There are no beds and not enough nurses. The health system is in ___.', options: ['concern', 'crisis', 'threat'], answer: 'B', why: '*in crisis*: very serious, action is needed now' },
                { q: 'Whether to raise taxes is a controversial ___ that politicians often avoid.', options: ['threat', 'barrier', 'issue'], answer: 'C', why: 'a subject people disagree about: *an issue*' },
                { q: 'Children’s screen time is a growing ___ among parents.', options: ['concern', 'crisis', 'barrier'], answer: 'A', why: 'something that worries people: *a concern*' }] }] },
          { id: 'ieb2w6d1-e2', title: 'Complete the collocation', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w6d1-e2-q1', from: 1, layout: 'sentences', instruction: 'Write **ONE** word. The first letter and the meaning are in brackets.', max: 1,
              text: 'Air pollution is a [[pressing]] (p…: needs action soon) problem in many cities.\nLoneliness is a [[widespread]] (w…: found among many people) problem among older people.\nA new factory could [[pose]] (p…: formal for *cause*) a threat to the river.\nMany young people [[face]] (f…: have to deal with) problems when they look for their first job.\nGovernments need to [[tackle]] (t…: start dealing with) the causes of poverty.\nLong working hours are often the [[underlying]] (u…: the real, hidden) cause of stress.\nBuilding more roads may only [[worsen]] (w…: make worse) the problem.' }] }] },

      { type: 'part', anchor: 'xl-p2', n: 2, of: 2, title: 'Problems in sentences', text: 'Ready sentences: **formal** for a Task 2 essay, **natural** for Speaking Part 3. Then the problem words for common IELTS topics.', words: ['One of the most pressing problems facing …', 'At the root of the problem is …', 'The thing is, …'] },
      { type: 'tabs', anchor: 'xl-frames', kicker: 'Part 2 · Sentence frames', title: 'Say it in a whole sentence', intro: 'The same idea, said two ways. Tap a tab.',
        items: [
          { label: 'Writing (formal)', icon: 'pen', lead: 'For Task 2 essays: complete, careful and impersonal.', blocks: [
            { type: 'table', head: ['Frame', 'Example'], rows: [
              ['One of the most pressing problems facing ___ today is ___.', 'One of the most pressing problems facing **big cities today** is **the shortage of affordable housing**.'],
              ['___ has become a growing concern in ___.', '**Childhood obesity** has become a growing concern in **many countries**.'],
              ['This poses a serious threat to ___.', 'This poses a serious threat to **public health**.'],
              ['The problem is particularly acute in / among ___.', 'The problem is particularly acute **in rural areas, where there are few doctors**.'],
              ['At the root of the problem is ___.', 'At the root of the problem is **a lack of investment in public transport**.'],
              ['What makes matters worse is that ___.', 'What makes matters worse is that **rents are rising faster than wages**.']] }] },
          { label: 'Speaking (natural)', icon: 'chat', lead: 'For Speaking Part 3: clear and relaxed, like a conversation.', blocks: [
            { type: 'table', head: ['Phrase', 'Example'], rows: [
              ['The main issue is (that) ___.', 'The main issue is that **there just aren’t enough buses**.'],
              ['The thing is, ___.', 'The thing is, **most people can’t afford to live near their work**.'],
              ['It’s a real headache (for ___).', 'Finding parking is **a real headache** in my area.'],
              ['It’s getting out of hand.', 'The traffic is **getting out of hand**: it’s worse every year.'],
              ['It’s not just ___, it’s also ___.', 'It’s not just **the noise**, it’s also **the pollution**.'],
              ['I think a big part of the problem is ___.', 'I think a big part of the problem is **that people work longer hours now**.']] },
            { type: 'note', tone: 'warn', title: 'Keep these out of your essay', text: '*a real headache*, *out of hand* and *the thing is* are too informal for Writing Task 2. They are perfect in Speaking.' }] }] },

      { type: 'folds', anchor: 'xl-topics', kicker: 'Part 2 · By topic', title: 'Problem words for common IELTS topics', intro: 'Open a topic. Each one has the noun phrases that examiners expect, and an example.',
        items: [
          { title: 'Cities', icon: 'signpost', sub: 'traffic, housing, crowds', blocks: [
            { type: 'chips', groups: [{ items: ['traffic congestion', 'a shortage of affordable housing', 'overcrowding', 'noise pollution', 'urban sprawl', 'a lack of green space'] }] },
            { type: 'text', text: '*Because of **urban sprawl**, many people now spend two hours a day commuting.*' }] },
          { title: 'The environment', icon: 'target', sub: 'climate, waste, nature', blocks: [
            { type: 'chips', groups: [{ items: ['climate change', 'deforestation', 'plastic pollution', 'the loss of natural habitats', 'extreme weather', 'overfishing'] }] },
            { type: 'text', text: '***The loss of natural habitats** poses a serious threat to many species.*' }] },
          { title: 'Society', icon: 'people', sub: 'work, age, money', blocks: [
            { type: 'chips', groups: [{ items: ['unemployment', 'an ageing population', 'social isolation', 'the gap between rich and poor', 'homelessness', 'the rising cost of living'] }] },
            { type: 'text', text: '***An ageing population** puts pressure on hospitals and pension systems.*' }] },
          { title: 'Technology', icon: 'eye', sub: 'phones, the internet, jobs', blocks: [
            { type: 'chips', groups: [{ items: ['smartphone addiction', 'misinformation', 'cyberbullying', 'privacy concerns', 'job losses due to automation'] }] },
            { type: 'text', text: '***Misinformation** spreads quickly on social media, and it can be hard to correct.*' }] },
          { title: 'Health and lifestyle', icon: 'star', sub: 'diet, exercise, stress', blocks: [
            { type: 'chips', groups: [{ items: ['obesity', 'a sedentary lifestyle', 'stress and burnout', 'an unhealthy diet', 'a lack of sleep'] }] },
            { type: 'text', text: '*Office work has led to **a sedentary lifestyle** for millions of people.* (*sedentary* = sitting a lot)' }] },
          { title: 'Education', icon: 'abc', sub: 'schools and universities', blocks: [
            { type: 'chips', groups: [{ items: ['overcrowded classrooms', 'a shortage of teachers', 'exam pressure', 'rising tuition fees', 'unequal access to education'] }] },
            { type: 'text', text: '***Rising tuition fees** are a barrier to university for students from poorer families.*' }] }] },

      { type: 'examples', title: 'Upgrade it', intro: 'Each plain sentence becomes a Band 7 sentence. Try it yourself first, then tap.', hide: true, qLabel: 'Plain', aLabel: 'Band 7',
        items: [
          { q: 'There are too many cars in the city. This is very bad.', a: '**Traffic congestion** has become a **serious problem** in the city, and it **shows no sign of improving**.' },
          { q: 'Lots of old people are lonely.', a: '**Social isolation** is a **growing concern** among older people.' },
          { q: 'The big problem is that houses cost too much.', a: '**At the root of the problem is** the **shortage of affordable housing**.' },
          { q: 'Plastic is bad for the sea.', a: 'Plastic waste **poses a serious threat to** marine life.' }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Part 2 · Exercise', title: 'Problems in sentences', intro: 'Use Part 2.',
        items: [
          { id: 'ieb2w6d1-e3', title: 'Which sentence belongs in an essay?', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w6d1-e3-q1', from: 1, instruction: 'Choose the best sentence for a **Writing Task 2** essay.',
              items: [
                { q: 'Traffic', options: ['Traffic congestion shows no sign of improving.', 'It’s getting totally out of hand.', 'Traffic is a nightmare, to be honest.'], answer: 'A', why: '*out of hand* and *a nightmare* are natural in Speaking, but too informal for an essay.' },
                { q: 'Jobs for graduates', options: ['Finding a job is a real headache for graduates.', 'Graduates have big problem to find jobs.', 'Many graduates face considerable difficulty finding work.'], answer: 'C', why: '*have big problem to find* is wrong (*have difficulty + -ing*), and *a real headache* is informal.' },
                { q: 'Money for schools', options: ['The main thing is the money, basically.', 'At the root of the problem is a lack of funding.', 'Money is the big issue for schools, you know.'], answer: 'B', why: '*At the root of the problem is …* is formal and precise.' },
                { q: 'Cities', options: ['Too many people live in cities now and it’s bad.', 'Cities have got a crowding problem.', 'Overcrowding has become a pressing problem in many major cities.'], answer: 'C', why: 'a precise noun (*overcrowding*) and a collocation (*a pressing problem*)' }] }] },
          { id: 'ieb2w6d1-e4', title: 'Complete the paragraph', kind: 'Summary completion with a box',
            blocks: [{ type: 'ieGap', id: 'ieb2w6d1-e4-q1', from: 1, layout: 'summary', title: 'Essay introduction', instruction: 'Complete the paragraph with words from the box. Write **ONE** letter, **A–H**. There are three extra words.',
              bank: ['acute', 'root', 'pressing', 'threat', 'matters', 'issue', 'barrier', 'headache'],
              text: 'One of the most [[C]] problems facing many cities today is the shortage of affordable housing. The problem is particularly [[A]] among young people, many of whom spend more than half their income on rent. At the [[B]] of the problem is a lack of new homes near the city centre. What makes [[E]] worse is that wages have not risen for several years. If nothing is done, this situation could pose a serious [[D]] to the economy, as key workers such as nurses move away.' }] }] },

      { type: 'write', anchor: 'xl-use', key: 'use1', label: 'Use it · Writing or Speaking', minWords: 60, rows: 8,
        prompt: 'Describe **one serious problem** in your city or country in 4–5 sentences. Use **at least five** words or frames from this lesson:\n\n1. name the problem (a precise noun phrase from Part 2)\n2. say how serious it is, and who it affects most\n3. say what is at the root of it\n4. say what makes it worse, or what could happen if nothing is done.',
        placeholder: 'One of the most pressing problems facing … today is …' },
      { type: 'model', fold: true, label: 'Model answer · A problem in a city', show: 'Show a model answer',
        text: 'One of the most **pressing problems facing** Sydney today is **the shortage of affordable housing**. Rents have risen far faster than wages, so **the problem is particularly acute among** young people and students, many of whom share small flats or commute for hours. **At the root of the problem is** a lack of new homes near the city centre. **What makes matters worse is that** many apartments are used as short-term holiday rentals. Unless the government **tackles** this **issue** soon, it could **pose a serious threat to** the city’s economy, because key workers such as nurses and teachers can no longer afford to live there.',
        words: '108 words',
        notes: ['a precise noun phrase: *the shortage of affordable housing*', 'how serious and who: *particularly acute among young people*', 'cause and what makes it worse: *At the root … / What makes matters worse …*', 'a future effect: *could pose a serious threat to*'] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: 'We can say *make a problem*.', answer: false, why: 'We *cause*, *create* or *pose* a problem.' },
          { s: '*a barrier to education* is correct.', answer: true, why: '*a barrier to*, *a threat to*, *a solution to*.' },
          { s: 'A *pressing* problem needs attention soon.', answer: true, why: '*the most pressing issue of our time*' },
          { s: '*It’s a real headache* is a good phrase for a Task 2 essay.', answer: false, why: 'It is informal: use it in Speaking.' },
          { s: '*Challenge* sounds more positive than *problem*.', answer: true, why: 'A challenge is difficult, but you can overcome it.' }] },
      { type: 'recap', title: 'Remember',
        items: ['Choose the exact noun: *issue* (debated), *concern* (worry), *threat to* (future harm), *barrier to* (stops progress), *crisis* (very serious, now).', 'Say how serious: *minor → significant → serious / pressing → acute → a crisis*.', 'Learn the partners: *cause / pose*, *face*, *worsen*, *tackle / address*; *a growing, widespread, underlying* problem.', 'Formal frames for Writing; natural phrases (*The thing is …*, *a real headache*) for Speaking.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '1', minutes: 50, tone: 'green', art: 'research',
    title: 'Problems', subtitle: 'issue, concern, threat, crisis …',
    outcome: 'Name a problem precisely, say how serious it is, and describe it in a formal or natural sentence.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 50, grouping: 'Alone', title: 'Problems', goal: 'Read each part and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'Problems.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
