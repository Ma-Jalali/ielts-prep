/* IELTS · Speaking · Learn · Lesson 13 — Part 3: problems, causes, effects and solutions.
   For the teacher's Part 3 functions "Describing problems", "Describing causes", "Describing effects" and "Describing
   solutions" (the notes' "Discussing problems" and "Discussing reasons"). Practice: the teacher's card "a serious problem
   in your hometown" and two more sets, with each Part 3 question labelled. Ids are the keys of students' saved work:
   never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w5d13', week: 5, day: 13, sheet: true, illus: 'eco',
  title: 'Part 3: problems, causes, effects and solutions',
  duration: 'About 75 minutes',
  journey: 'Why does it happen? What does it lead to? What can be done about it? These questions come up in almost every Part 3. Learn to link a problem to its causes, its effects and its solutions in a chain of clear, connected ideas.',
  finish: { title: 'Next', text: 'Part 3: advantages, comparisons and evaluating ideas' },
  learn: {
    tags: ['Part 3', 'Problems', 'Cause and effect', 'Solutions'],
    jump: [['sp13-chain', 'The chain', 'signpost'], ['sp13-lang', 'The four functions', 'abc'], ['sp13-gram', 'Grammar', 'hash'], ['sp13-model', 'Model', 'eye'], ['sp13-ex', 'Practice', 'mic'], ['sp13-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'Think in a **chain**: a problem has **causes**, the causes lead to **effects**, and the effects need **solutions**. Linking two or three links of the chain in one answer is what makes it *coherent*.', sub: 'Example: *Rents in Sydney have soared (problem), largely because of a shortage of housing (cause). As a result, many young people have to share or live far from work (effect). One solution would be to build more affordable homes near train lines (solution).*' },

      { type: 'steps', anchor: 'sp13-chain', kicker: 'The chain', title: 'Problem → cause → effect → solution',
        items: [
          { n: '1', t: 'Name the problem', d: '*One of the biggest problems in big cities is traffic congestion.*' },
          { n: '2', t: 'Explain the cause', d: '*This is mainly due to the fact that public transport doesn’t reach the outer suburbs.*' },
          { n: '3', t: 'Describe the effect', d: '*As a result, people spend hours commuting, which leads to stress and pollution.*' },
          { n: '4', t: 'Suggest a solution', d: '*The most effective solution would be to invest in better train lines.*' }] },

      { type: 'tabs', anchor: 'sp13-lang', kicker: 'The four functions', title: 'Language for each link', intro: 'Learn two or three phrases from each tab: enough for any question. Tap a tab.',
        items: [
          { label: 'Problems', icon: 'warn', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['==One of the biggest problems== young people face is the cost of housing.', 'One of the biggest problems… is…'],
              ['Loneliness ==has become a serious issue== in big cities.', 'has become a serious issue / a major concern'],
              ['Plastic waste is ==a growing problem==.', 'a growing problem (= getting worse)'],
              ['Many families ==are struggling to== pay their bills.', 'struggle to + verb'],
              ['==The problem is made worse by== the lack of public transport.', 'made worse by'],
              ['==It’s a real headache for== local councils.', 'a big difficulty (informal)']] }] },
          { label: 'Causes', icon: 'info', blocks: [
            { type: 'table', head: ['Example', 'Pattern'], rows: [
              ['==The main reason (for this) is that== people work longer hours.', 'The main reason is that + clause'],
              ['It’s ==largely due to== / ==mainly because of== the rising cost of living.', 'due to / because of + **noun**'],
              ['==This is partly caused by== social media.', 'is caused by'],
              ['The problem ==stems from== a lack of education.', 'stem from (= come from)'],
              ['==The root cause of== the problem is poverty.', 'the most basic cause'],
              ['==Another factor is== the weather.', 'Another factor is…']] }] },
          { label: 'Effects', icon: 'signpost', blocks: [
            { type: 'table', head: ['Example', 'Pattern'], rows: [
              ['Long working hours ==lead to== stress.', 'lead to + noun'],
              ['It ==results in== more accidents.', 'result in + noun'],
              ['==As a result== / ==Consequently==, many people move to the suburbs.', 'linkers at the start of a sentence'],
              ['It ==has a huge impact on== people’s mental health.', 'have an impact / effect on'],
              ['Pollution ==affects== everyone’s health.', '*affect* (verb)'],
              ['==This means that== children spend less time outdoors.', 'This means that…'],
              ['==In the long run==, it could damage the economy.', 'in the long run / in the short term']] }] },
          { label: 'Solutions', icon: 'ok', blocks: [
            { type: 'table', head: ['Example', 'Pattern'], rows: [
              ['==One solution would be to== build more affordable housing.', 'One solution would be to + verb'],
              ['==The government should== invest more in public transport.', 'should / ought to'],
              ['==It would help if== companies allowed flexible hours.', 'It would help if + past simple'],
              ['People ==could== reduce waste ==by== recycling more.', 'by + -ing (= the method)'],
              ['We need to ==raise awareness of== the problem.', 'raise awareness of'],
              ['==The most effective way to== tackle it is through education.', 'tackle a problem (= deal with it)'],
              ['==There’s no easy solution==, but…', 'a complex problem']] },
            { type: 'note', tone: 'tip', title: 'Who should act?', text: 'Solutions sound more developed when you say **who** should act: *the government*, *local councils*, *schools*, *employers*, *parents*, *individuals*. Compare two: *Individuals can help, but **ultimately** it’s up to the government to…*' }] }] },

      { type: 'folds', anchor: 'sp13-gram', kicker: 'Grammar', title: 'Five common mistakes', intro: 'Open each one.',
        items: [
          { icon: 'warn', title: '*affect* or *effect*?', sub: 'verb or noun', blocks: [
            { type: 'text', text: '**affect** is a verb: *Stress **affects** our health.*\n\n**effect** is a noun: *Stress has a bad **effect on** our health.* (not ~~an effect to~~)' }] },
          { icon: 'warn', title: '*because* or *because of*?', sub: 'clause or noun', blocks: [
            { type: 'text', text: '*because* + a clause (subject + verb): *because **the rent is** too high*.\n\n*because of* / *due to* + a noun: *because of **the high rent***.' }] },
          { icon: 'warn', title: '*lead to*, *result in*, *result from*', sub: 'which direction?', blocks: [
            { type: 'text', text: 'cause → effect: Pollution **leads to** / **results in** illness.\n\neffect ← cause: Illness **results from** / **is caused by** pollution.\n\nAfter *lead to*, use a noun or **-ing**: *It leads to people **spending** more* (not ~~leads to spend~~).' }] },
          { icon: 'warn', title: '*a solution to*', sub: 'not ~~a solution for~~', blocks: [
            { type: 'text', text: '*a solution **to** the problem* · *an answer **to** the question* · *the key **to** success*.' }] },
          { icon: 'warn', title: '*It would help if* + past', sub: 'not ~~if they will~~', blocks: [
            { type: 'text', text: '*It would help if the government **built** more houses.* This is the second conditional (Lesson 11).' }] }] },

      { type: 'model', anchor: 'sp13-model', fold: true, label: 'Model answers · Part 3 · Problems in cities', show: 'Show the model answers',
        text: '**Examiner:** What are the biggest problems facing people who live in big cities?\n**Student:** ==I’d say the biggest problem is the cost of living==, especially housing. In Sydney, ==for example==, a lot of my friends spend more than half of their income on rent. ==Another serious issue is== traffic. ==Because of== the distances, many people spend two hours a day commuting, ==which leads to== stress and less time with their families.\n\n**Examiner:** Why has housing become so expensive?\n**Student:** ==There are several reasons==. ==The main one is that== the population is growing much faster than new homes are being built. ==On top of that==, many people see property as an investment, so they buy second or third homes, ==which pushes prices up even further==. ==The root cause==, I think, is that there simply isn’t enough supply.\n\n**Examiner:** What could governments do about it?\n**Student:** ==There’s no easy solution==, but ==one option would be to== build more apartments near train stations, so people could live further out without long commutes. ==It would also help if== the government ==offered== incentives for building affordable housing. ==In the long run==, though, I think ==the most effective way to tackle the problem== is to encourage businesses to move to smaller cities, so that not everyone has to live in Sydney or Melbourne.',
        notes: ['Each answer links at least **two** parts of the chain.', 'Causes: *The main one is that…*, *the root cause*. Effects: *which leads to*, *which pushes prices up*.', 'Solutions: *one option would be to*, *It would help if… offered*, *in the long run*.', 'A real example from Sydney makes the ideas concrete.'] },

      { type: 'folds', anchor: 'sp13-ex', kicker: 'Practice', title: 'Practise Parts 2 and 3 together', intro: 'Each Part 3 question is labelled with what it asks you to do. Use the **chain**: link the cause, the effect or the solution.',
        items: [
          { icon: 'map', title: 'A problem in your city', sub: 'From your notes', blocks: [
            { type: 'speak', id: 'ieb2w5d13-sp1', part: 2, topic: 'Describe a serious problem in your hometown or the city where you live.', say: ['what the problem is', 'what has caused this problem', 'what can be done about it'], explain: 'why you think it is serious.' },
            { type: 'speak', id: 'ieb2w5d13-sp2', part: 3, topic: 'City life', questions: [
              { q: 'What are the biggest problems facing people in big cities today?', tag: 'Problems', hint: 'One of the biggest problems is… Another serious issue is…' },
              { q: 'Why do so many people still move to big cities?', tag: 'Causes', hint: 'The main reason is that…' },
              { q: 'How does living in a crowded city affect people’s health?', tag: 'Effects', hint: 'It can lead to… As a result,…' },
              { q: 'What can local governments do to make cities better places to live?', tag: 'Solutions', hint: 'One solution would be to… It would also help if…' },
              { q: 'Who should be responsible for keeping cities clean: the government or individuals?', tag: 'Evaluating', hint: 'Individuals can help, but ultimately…' }] }] },
          { icon: 'star', title: 'An environmental problem', sub: 'From the Part 2 book', blocks: [
            { type: 'speak', id: 'ieb2w5d13-sp3', part: 2, topic: 'Describe an environmental problem in your country.', say: ['what the problem is', 'what causes it', 'how it affects people'], explain: 'what you think should be done about it.' },
            { type: 'speak', id: 'ieb2w5d13-sp4', part: 3, topic: 'The environment', questions: [
              { q: 'What are the main environmental problems in the world today?', tag: 'Problems', hint: 'Climate change is probably the most serious… but there is also…' },
              { q: 'Why do some people not care about the environment?', tag: 'Causes', hint: 'Perhaps it’s because they don’t see the effects directly…' },
              { q: 'What effect does plastic waste have on the oceans?', tag: 'Effects', hint: 'It has a devastating impact on…' },
              { q: 'What can individuals do to protect the environment?', tag: 'Solutions', hint: 'People could reduce… by + -ing' },
              { q: 'Should companies be punished for polluting?', tag: 'Opinion', hint: 'I strongly believe that… because…' }] }] },
          { icon: 'clock', title: 'Feeling stressed or tired', sub: 'Reported in recent tests', blocks: [
            { type: 'speak', id: 'ieb2w5d13-sp5', part: 2, topic: 'Describe a time when you felt very stressed or tired.', say: ['when it was', 'what caused it', 'how you dealt with it'], explain: 'how you felt after it was over.' },
            { type: 'speak', id: 'ieb2w5d13-sp6', part: 3, topic: 'Stress and work', questions: [
              { q: 'Why do people seem more stressed today than in the past?', tag: 'Causes', hint: 'It’s largely due to… On top of that,…' },
              { q: 'How does stress affect people’s work and relationships?', tag: 'Effects', hint: 'It often results in… This means that…' },
              { q: 'What can employers do to reduce stress at work?', tag: 'Solutions', hint: 'It would help if employers…' },
              { q: 'Do you think young people today face more pressure than their parents did?', tag: 'Comparing', hint: 'In some ways yes… whereas in the past…' }] }] }] },

      { type: 'check', anchor: 'sp13-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*Stress has a bad affect on health* is correct.', answer: false, why: '*effect* (noun): *a bad **effect** on health*. *affect* is the verb.' },
          { s: '*because of the traffic* and *because the traffic is heavy* are both correct.', answer: true, why: '*because of* + noun; *because* + clause.' },
          { s: '*Pollution results from illness* means pollution causes illness.', answer: false, why: '*Illness results from pollution* / *Pollution results in illness*.' },
          { s: '*One solution would be to build more homes* is a good way to suggest a solution.', answer: true, why: 'It sounds careful and natural.' },
          { s: '*It leads to spend more money* is correct.', answer: false, why: '*lead to* + noun or **-ing**: *It leads to people spending more money.*' },
          { s: 'Linking a cause and an effect in one answer improves coherence.', answer: true, why: 'That is the chain: ideas that connect.' }] },
      { type: 'recap', title: 'Remember',
        items: ['Think in a **chain**: problem → cause → effect → solution.', 'Causes: *due to / because of* + noun, *stems from*, *the root cause*.', 'Effects: *leads to*, *results in*, *as a result*, *has an impact on*; *affect* (v) / *effect* (n).', 'Solutions: *One solution would be to…*, *It would help if…*, say **who** should act.', '*a solution **to***; *lead to* + **-ing**.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '13', minutes: 75, tone: 'plum', art: 'eco',
    title: 'Part 3: problems, causes, effects and solutions', subtitle: 'Link your ideas in a chain',
    outcome: 'Explain problems, their causes and effects, and suggest solutions in connected answers.',
    activities: [
      { id: 'learn', short: 'Learn', minutes: 35, grouping: 'Alone', title: 'The language of the chain', goal: 'Problems, causes, effects and solutions.', blocks: [{ type: 'text', title: 'Learn', text: 'Problems, causes, effects, solutions.' }] },
      { id: 'practise', short: 'Practice', minutes: 40, grouping: 'Alone', title: 'Practise Parts 2 and 3', goal: 'Three full sets with labelled Part 3 questions.', blocks: [{ type: 'text', title: 'Practice', text: 'Three sets.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
