/* IELTS · Speaking · Learn · Lesson 1 — Speaking overview.
   A Learn lesson on one page (js/sheet.js, learnPage): the three parts, how the test is marked (in plain words, from the
   public band descriptors), what changes between Band 6 and Band 7, useful phrases for test day, and a short practice test.
   No video for now: a 'videos' block can go first later.
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w5d1', week: 5, day: 1, sheet: true, illus: 'chat',
  title: 'Speaking overview',
  duration: 'About 45 minutes',
  journey: 'What happens in the 11–14 minutes of the Speaking test, how the examiner gives your score, and what a Band 7 speaker does that a Band 6 speaker does not.',
  finish: { title: 'Next', text: 'Part 1: how to answer' },
  learn: {
    tags: ['Speaking', 'The test', 'Marking'],
    jump: [['sp1-parts', 'The three parts', 'mic'], ['sp1-marks', 'How you are marked', 'star'], ['sp1-67', 'Band 6 → 7', 'target'], ['sp1-day', 'On test day', 'chat'], ['sp1-ex', 'Practice', 'pen'], ['sp1-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'The Speaking test is a **conversation**, not a knowledge test. The examiner does not mark your ideas or whether they are true. They mark **how well you speak English**: how easily, how clearly, and with how much range.', sub: 'So a simple idea, explained well, scores more than a clever idea you cannot express.' },

      { type: 'parts', anchor: 'sp1-parts', kicker: 'The test', title: 'Three parts, one examiner',
        intro: 'You talk with one examiner, face to face (or by video call at some centres). The test is recorded. It gets **harder** from Part 1 to Part 3: from you, to a story, to ideas.',
        items: [
          { label: 'Part 1 · Interview', icon: 'chat', qs: '4–5 minutes', who: 'Questions about you', what: 'Short questions on two or three familiar topics. The first topic is always **your work, your studies or your home**.', eg: 'Do you work or are you a student? · Do you like cooking? Why?' },
          { label: 'Part 2 · Long turn', icon: 'mic', qs: '3–4 minutes', who: 'You talk alone', what: 'You get a **cue card** and **1 minute** to make notes, then you talk for **1–2 minutes**. The examiner does not interrupt.', eg: 'Describe a person who helped you. You should say…' },
          { label: 'Part 3 · Discussion', icon: 'people', qs: '4–5 minutes', who: 'A deeper discussion', what: 'Questions about **people and society**, linked to the Part 2 topic. You give opinions, reasons and examples.', eg: 'Why do some people find it hard to ask for help?' }],
        foot: 'In all, the test takes **11–14 minutes**. You do it on the same day as the other three papers, or up to a week before or after.' },

      { type: 'table', anchor: 'sp1-marks', kicker: 'The marking', title: 'Four things the examiner listens for', intro: 'Each criterion is **25%** of your Speaking score. Your score is your average across the whole test, not a score for each part.', wide: true,
        head: ['Criterion', 'In plain words', 'The examiner asks…'],
        rows: [
          ['**Fluency and coherence**', 'Can you keep talking without long stops, and is it easy to follow?', 'Does the speaker link ideas with *because, so, but, for example*? Do answers have a clear order?'],
          ['**Lexical resource** (vocabulary)', 'Do you have the words you need, and do you use them naturally?', 'Are there topic words and collocations (*a tight budget*, *a close friend*)? Can the speaker say it another way when a word is missing?'],
          ['**Grammatical range and accuracy**', 'Do you use different sentence types, mostly without mistakes?', 'Is there a mix of tenses, *if* sentences, *which / who* clauses? How many sentences are error-free?'],
          ['**Pronunciation**', 'Is it easy to understand you?', 'Are words stressed correctly? Does the voice go up and down, or is it flat? An accent is fine.']] },

      { type: 'tabs', anchor: 'sp1-67', kicker: 'Your target', title: 'From Band 6 to Band 7', intro: 'Most students in this course aim for **6.5–7**. Here is what changes, criterion by criterion. Tap a tab.',
        items: [
          { label: 'Fluency', icon: 'speak', blocks: [
            { type: 'table', head: ['Band 6', 'Band 7'], rows: [
              ['Is **willing** to speak at length, but sometimes loses the thread because of repetition, self-correction or hesitation.', 'Speaks at length **without noticeable effort**. Some hesitation is fine if it is about ideas, not about finding English words.'],
              ['Uses a small set of linkers (*and, but, because*) again and again.', 'Uses a **range** of linkers and discourse markers (*actually, as a result, on the other hand, the thing is…*).']] },
            { type: 'note', tone: 'tip', title: 'Try this', text: 'Do not stop dead when you lose a word. Say it another way: *It’s a kind of… a place where you can…*. That is called **paraphrase**, and it is a Band 7 skill.' }] },
          { label: 'Vocabulary', icon: 'abc', blocks: [
            { type: 'table', head: ['Band 6', 'Band 7'], rows: [
              ['Has **enough** words for familiar and unfamiliar topics, but with limited flexibility.', 'Uses vocabulary **flexibly** on a range of topics.'],
              ['Mostly general words: *good, bad, nice, a lot of*.', 'Some **less common** words and **collocations**, and some idioms used correctly: *a tight-knit community, I’m not much of a cook*.']] },
            { type: 'note', tone: 'warn', title: 'Rare words are not the goal', text: 'The examiner rewards words used **naturally and correctly**. One natural collocation (*heavy traffic*) is worth more than three long words used wrongly.' }] },
          { label: 'Grammar', icon: 'repeat', blocks: [
            { type: 'table', head: ['Band 6', 'Band 7'], rows: [
              ['A mix of simple and complex sentences, but complex ones often have mistakes.', 'A **range of complex structures** used with some flexibility.'],
              ['Mistakes are frequent but rarely stop understanding.', '**Frequent error-free sentences**, although some mistakes remain.']] },
            { type: 'list', items: ['Use more than one **tense** in an answer: *I **used to** play football, but these days I **go** to the gym.*', 'Add a **relative clause**: *a café **which** is just around the corner*.', 'Use **conditionals**: *If I **had** more time, I**’d** learn to surf.*'] }] },
          { label: 'Pronunciation', icon: 'ear', blocks: [
            { type: 'table', head: ['Band 6', 'Band 7'], rows: [
              ['Generally clear, but some words are mispronounced and the listener sometimes has to work hard.', '**Easy to understand** throughout. Your first language may still be heard: that is fine.'],
              ['Little control of stress and intonation.', 'Uses **stress and intonation** to make meaning clear: important words are stronger.']] },
            { type: 'note', tone: 'info', title: 'Accent is not marked', text: 'The examiner marks how **clear** you are, not whether you sound British or Australian. Work on word stress (*phoTOgraphy*, *deVELopment*) and on not swallowing word endings (*work**ed***, *student**s***).' }] }] },
      { type: 'cards', title: 'Five habits that cost marks', cols: 2,
        items: [
          { icon: 'warn', t: 'One-word answers', d: '*Yes, I do.* Then silence. Always give a reason or an example.' },
          { icon: 'warn', t: 'Memorised answers', d: 'Examiners notice learnt speeches, and they change the topic. Learn **phrases and patterns**, not whole answers.' },
          { icon: 'warn', t: 'Talking off the topic', d: 'Answer the question that was asked. Extend it, but do not change it.' },
          { icon: 'warn', t: 'Long silences', d: 'Use a phrase to think: *That’s an interesting question…* (see below).' },
          { icon: 'warn', t: 'Showing off', d: 'Big words in the wrong place sound unnatural. Natural and correct wins.' },
          { icon: 'tip', t: 'What works', d: 'Speak in **chunks** (*to be honest*, *these days*), smile, and treat the examiner as a curious person who wants to know about you.' }] },
      { type: 'note', tone: 'info', title: 'Quiet by nature? Good news.', text: 'You do not need to be talkative or outgoing to do well. The examiner marks **clear, organised and honest** answers, not personality. Calm speakers often do very well: take a breath, give your answer, a reason and an example, and use a thinking phrase from the table below whenever you need a moment.' },

      { type: 'table', anchor: 'sp1-day', kicker: 'On test day', title: 'Phrases that keep the conversation going', intro: 'These are **not** marked down. They are what fluent speakers say. Learn three or four you like.', wide: true,
        head: ['Say', 'When you need it'],
        rows: [
          ['Sorry, ==could you say that again==, please?', 'You did not hear the question. (In Part 1 the examiner repeats it but cannot explain it.)'],
          ['Sorry, ==what do you mean by== “public facilities”?', 'You do not understand a word. In Part 3 the examiner can explain.'],
          ['==That’s an interesting question.== Let me think…', 'You need a few seconds to find an idea.'],
          ['==I’ve never really thought about it==, but I suppose…', 'You have no opinion yet. Then give one anyway.'],
          ['==I’m not sure of the exact word==, but it’s a kind of…', 'You have lost a word: describe it.'],
          ['==What I mean is==… / ==Let me put it another way.==', 'You want to correct or explain yourself.']] },
      { type: 'faq', title: 'Questions students ask',
        items: [
          { q: 'Do my answers have to be true?', a: 'No. The examiner marks your English, not your life. If the true answer is boring or you have no idea, it is fine to invent a little, as long as it sounds natural and answers the question.' },
          { q: 'Can I correct a mistake?', a: 'Yes. A quick correction (*I go… I **went** there last year*) shows control. Correcting every sentence, though, hurts your fluency.' },
          { q: 'How long should my answers be?', a: 'Part 1: about **2–4 sentences** (15–25 seconds). Part 2: the full **2 minutes** if you can. Part 3: about **4–6 sentences** (30–45 seconds). Lessons 2, 6 and 12 show you how.' },
          { q: 'What if the examiner stops me?', a: 'That is normal and is **not** a bad sign. The examiner follows a timetable and has to move on.' },
          { q: 'Should I use formal or informal English?', a: 'Neither: use **natural, friendly** English, the way you would talk to a teacher you like. Avoid slang and avoid sounding like an essay (*Furthermore, it is evident that…*).' }] },

      { type: 'folds', anchor: 'sp1-ex', kicker: 'Practice', title: 'Try a short test now', intro: 'Open each part, **record yourself**, then listen back. Keep these recordings: at the end of the course, compare them with new ones.',
        items: [
          { icon: 'chat', title: 'Part 1: you and your home', sub: '4 questions · answer each in 2–3 sentences', blocks: [
            { type: 'speak', id: 'ieb2w5d1-sp1', part: 1, topic: 'Your home', questions: ['Do you live in a house or an apartment?', 'Which room do you spend the most time in? Why?', 'What would you like to change about your home?', 'Is it easy to find a place to live in Sydney?'] },
            { type: 'note', tone: 'tip', title: 'Do not prepare', text: 'Just answer, as in the test. The examiner wants natural, spontaneous answers.' }] },
          { icon: 'mic', title: 'Part 2: a person who helped you', sub: 'Cue card · 1 minute to prepare, 2 minutes to talk', blocks: [
            { type: 'speak', id: 'ieb2w5d1-sp2', part: 2, topic: 'Describe a person who has helped you since you moved to Sydney.', say: ['who this person is', 'how you met them', 'what they did to help you'], explain: 'how you felt about their help.' },
            { type: 'note', tone: 'tip', title: 'How to use the timers', text: 'Start **Prepare** and write a few notes. When it ends, start **Talk** and the recorder together, and keep talking until the timer stops.' }] },
          { icon: 'people', title: 'Part 3: helping others', sub: '3 questions · opinion, reason, example', blocks: [
            { type: 'speak', id: 'ieb2w5d1-sp3', part: 3, topic: 'Helping people', questions: ['Why do some people find it hard to ask for help?', 'Do people help their neighbours less than they did in the past?', 'Should schools teach children to volunteer?'] }] },
          { icon: 'ear', title: 'Listen back and score yourself', sub: 'Seven questions to ask about your recording', blocks: [
            { type: 'list', items: ['Did I answer **every** question with more than one sentence?', 'Did I give **reasons** (*because…*) and **examples** (*for instance…*)?', 'Were there any silences longer than **3 seconds**?', 'Did I use at least **two different tenses**?', 'Did I use any **collocations** or less common words?', 'In Part 2, did I talk for the **full 2 minutes**?', 'Would a stranger understand **every** word?'] },
            { type: 'note', tone: 'info', title: 'Each “no” is a target', text: 'The next lessons work on each of these, one at a time.' }] }] },

      { type: 'check', anchor: 'sp1-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: 'The examiner gives you a better score if your ideas are clever.', answer: false, why: 'Ideas are not marked. The **language** you use to express them is.' },
          { s: 'Each of the four criteria counts for 25% of the score.', answer: true, why: 'Fluency and coherence, vocabulary, grammar and pronunciation count equally.' },
          { s: 'You lose marks for having an accent.', answer: false, why: 'Only **clarity** is marked. An accent that is easy to understand is fine.' },
          { s: 'In Part 2 you get one minute to prepare and should talk for up to two minutes.', answer: true, why: 'Use all of the minute to plan, and aim to talk until the examiner stops you.' },
          { s: 'If the examiner interrupts you, you are doing badly.', answer: false, why: 'The examiner keeps to a timetable. Being stopped is normal.' },
          { s: 'Learning whole answers by heart is a good way to reach Band 7.', answer: false, why: 'Memorised answers sound unnatural and are marked down. Learn **phrases and patterns** instead.' }] },
      { type: 'recap', title: 'Remember',
        items: ['The test has **three parts** and takes **11–14 minutes**.', 'You are marked on **fluency, vocabulary, grammar and pronunciation**, 25% each.', 'Band 7 = talking **at length without effort**, **flexible** vocabulary with collocations, **frequent error-free** complex sentences, and **clear** pronunciation.', 'Never give one-word answers; never learn answers by heart.', 'It is fine to ask for repetition and to use phrases that give you time to think.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '01', minutes: 45, tone: 'plum', art: 'chat',
    title: 'Speaking overview', subtitle: 'The test, the marking and your target',
    outcome: 'Know what happens in each part, how the test is marked, and what a Band 7 answer sounds like.',
    activities: [
      { id: 'learn', short: 'Learn', minutes: 25, grouping: 'Alone', title: 'The test and the marking', goal: 'Read about the three parts, the four criteria and the difference between Band 6 and Band 7.', blocks: [{ type: 'text', title: 'Learn', text: 'The test and the marking.' }] },
      { id: 'practise', short: 'Practice', minutes: 20, grouping: 'Alone', title: 'A short practice test', goal: 'Record a short test and score yourself.', blocks: [{ type: 'text', title: 'Practice', text: 'Parts 1, 2 and 3.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
