/* IELTS · Speaking · Learn · Lesson 5 — Part 1: giving your opinion.
   From the teacher's notes "Giving your opinion" and "Common mistakes", reorganised: opinion phrases by strength, talking
   about people in general, what to do when you have no opinion, words often confused, and a short list of mistakes.
   Very rare items in the notes (polygamy, carry a burden, shoulder a responsibility) are left out for this level.
   Ids are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w5d5', week: 5, day: 5, sheet: true, illus: 'people',
  title: 'Part 1: giving your opinion',
  duration: 'About 60 minutes',
  journey: 'Near the end of Part 1 the questions become more general: Do you think…? Is it important to…? Why do people…? Learn to give an opinion with the right strength, to talk about people in general, and to answer even when you have never thought about the question.',
  finish: { title: 'Next', text: 'Part 2: the cue card' },
  learn: {
    tags: ['Part 1', 'Opinions'],
    jump: [['sp5-say', 'Saying what you think', 'speak'], ['sp5-gen', 'People in general', 'people'], ['sp5-mist', 'Common mistakes', 'warn'], ['sp5-model', 'Model answers', 'eye'], ['sp5-ex', 'Practice', 'mic'], ['sp5-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'An opinion answer has **three steps**: say what you think, say **why**, then give an **example** or a **contrast**. Use *I think* if you like, but vary it with other phrases.', sub: 'You will use the same skill, at greater length, in Part 3.' },

      { type: 'tabs', anchor: 'sp5-say', kicker: 'Saying what you think', title: 'Opinions, from sure to unsure', intro: 'Choose the strength that matches what you think. Tap a tab.',
        items: [
          { label: 'Sure', icon: 'ok', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['==I’m absolutely sure that== children should learn to swim.', 'I’m absolutely sure that…'],
              ['==I strongly believe that== it’s important.', 'I strongly believe that…'],
              ['==Without a doubt==, it’s the best way to learn.', 'Without a doubt,…'],
              ['==Definitely.== / ==Absolutely.==', 'a strong short start']] }] },
          { label: 'Normal', icon: 'speak', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['==In my opinion==, it’s a waste of money.', 'In my opinion, (not ~~According to me~~)'],
              ['==From my point of view== / ==From my perspective==, …', 'From my point of view,…'],
              ['==I’d say that== most people prefer online shopping.', 'I’d say (that)…'],
              ['==Personally==, I think…', 'Personally, I think…'],
              ['==What I think is that== it depends on the person.', 'What I think is that…'],
              ['==Based on my own experience==, …', 'Based on my (own) experience,…']] }] },
          { label: 'Not sure', icon: 'info', lead: 'Showing that you are not 100% sure is **natural**, and examiners hear it as good, flexible English.', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['==I suppose== it’s useful for older people.', 'I suppose / I guess'],
              ['==I’m not entirely sure, but== I think so.', 'I’m not entirely sure, but…'],
              ['==It’s hard to say==, really.', 'It’s hard to say.'],
              ['==I’d imagine that== it’s quite expensive.', 'I’d imagine (that)…'],
              ['==Probably==, yes. / ==Not necessarily.==', 'short, careful starts']] }] },
          { label: 'No opinion yet', icon: 'warn', lead: 'Never say *I don’t know* and stop. Use a phrase to start, then **give an opinion anyway**.', blocks: [
            { type: 'table', head: ['Example', 'What it does'], rows: [
              ['==I’ve never really thought about it, but== I suppose it is.', 'admits it, then answers'],
              ['==That’s an interesting question.== I guess…', 'gives you two seconds'],
              ['==I don’t know much about it, but my guess would be that==…', 'a guess is fine'],
              ['==I haven’t thought about it== before, ==to be honest==.', '*I haven’t thought* (not ~~I didn’t think~~)']] }] }] },

      { type: 'table', anchor: 'sp5-gen', kicker: 'People in general', title: 'Answering *Why do people…?*', intro: 'Some questions are not about you but about people in general. Do not use *I* all the time: talk about **groups** of people, and use **tend to** to sound careful.', wide: true,
        head: ['Example', 'Pattern'],
        rows: [
          ['==Most people== in Sydney ==tend to== eat out at the weekend.', 'Most people + tend to + verb'],
          ['==A lot of young people== prefer messaging ==to== phoning.', 'A lot of / Many + group'],
          ['==Older people, on the other hand,== usually prefer face-to-face contact.', 'contrast two groups'],
          ['==In my country==, people… ==whereas here in Australia==…', 'compare your country and Australia'],
          ['==It’s becoming more and more common to== work from home.', 'a trend'],
          ['==I think the main reason is that== it’s cheaper.', 'the reason']] },
      { type: 'note', tone: 'tip', title: 'Your experience is a strong example', text: 'You have lived in two countries. That is a gift for opinion questions: *In Korea, people tend to…, whereas in Australia I’ve noticed that…* It is a natural comparison and shows a range of grammar.' },

      { type: 'folds', anchor: 'sp5-mist', kicker: 'Common mistakes', title: 'Mistakes the examiner hears every day', intro: 'From the notes of this class. Open each one.',
        items: [
          { icon: 'warn', title: 'Words that are often confused', sub: 'important to / for, rise / raise, reduce / decrease', blocks: [
            { type: 'table', head: ['Right', 'Rule'], rows: [
              ['My family is very ==important to me==.', 'important **to** + a person (feelings)'],
              ['Exercise is ==important for== your health.', 'important **for** + what it helps'],
              ['Prices ==rise==. / The government ==raises== taxes.', '*rise* has no object; *raise* has one'],
              ['The number ==decreased==. / We need to ==reduce== waste.', '*decrease* often has no object; *reduce* usually has one'],
              ['This dish is ==unique to== Brazil.', 'unique **to** (not ~~for~~)']] }] },
          { icon: 'warn', title: 'Articles: the, a, or nothing?', sub: '~~the~~ people, ~~internet~~', blocks: [
            { type: 'table', head: ['Right', 'Rule'], rows: [
              ['I read the news on ==the internet==.', 'always **the** internet'],
              ['I go to ==the cinema== / ==the movies== / ==the gym== / ==the beach==.', 'these places take **the**'],
              ['==People== are friendlier here. (not ~~The people are~~)', 'people in general: no *the*'],
              ['It was ==such a== hard decision. / It was ==so== hard.', '*such a* + adjective + noun; *so* + adjective']] }] },
          { icon: 'warn', title: 'Small grammar slips', sub: 'more easier, every students', blocks: [
            { type: 'table', head: ['Right', 'Wrong', 'Rule'], rows: [
              ['It’s ==easier==.', 'more easier', 'no *more* with *-er*'],
              ['==Every student== has a phone. / ==Each person== is different.', 'every students', '*each / every* + singular'],
              ['They decided ==not to== have children.', 'decided to not', '*not* goes before *to*'],
              ['==In this way==, …', 'By this way', 'in this way'],
              ['Children ==are supposed to== be in bed by nine.', '', '*be supposed to* = it is expected / it is the rule']] }] }] },

      { type: 'model', anchor: 'sp5-model', fold: true, label: 'Model answers · Part 1 · Social media', show: 'Show the model answers',
        text: '**Examiner:** Do you use social media a lot?\n**Student:** ==Probably more than I should==, to be honest. I mainly use it to keep in touch with my family in São Paulo, so ==it’s really important to me==. But I try not to scroll before bed.\n\n**Examiner:** Do you think people spend too much time on social media?\n**Student:** ==Without a doubt==, yes. You only have to look around on the train: ==almost everyone== is looking at a screen. ==I think the main reason is that== the apps are designed to keep you hooked.\n\n**Examiner:** Should children use social media?\n**Student:** ==I’ve never really thought about it==, as I don’t have kids myself, ==but I’d say== not until they’re teenagers. Younger children ==aren’t mature enough to== deal with things like online bullying.',
        notes: ['Three strengths: *Without a doubt*, *I’d say*, *Probably*.', 'People in general: *almost everyone*, *younger children*.', 'An answer to a question the student had not thought about, with no *I don’t know*.'] },

      { type: 'folds', anchor: 'sp5-ex', kicker: 'Practice', title: 'Practise aloud', intro: 'Topics reported in recent tests. **Record** your answers. In each one, give a reason **and** an example.',
        items: [
          { icon: 'chat', title: 'Social media', sub: '5 questions', blocks: [
            { type: 'speak', id: 'ieb2w5d5-sp1', part: 1, topic: 'Social media', questions: ['Which social media apps do you use most?', 'What do you use them for?', 'Do you think people spend too much time on social media?', 'Do you believe everything you see on social media?', 'Should children be allowed to use social media?'] }] },
          { icon: 'clock', title: 'Being on time', sub: '5 questions', blocks: [
            { type: 'speak', id: 'ieb2w5d5-sp2', part: 1, topic: 'Punctuality', questions: ['Are you usually on time?', 'How do you feel when other people are late?', 'Is being on time important in your culture?', 'What do you do to make sure you are not late?', 'Do you think it is ever acceptable to be late?'] }] },
          { icon: 'pen', title: 'Handwriting and paper', sub: '5 questions', blocks: [
            { type: 'speak', id: 'ieb2w5d5-sp3', part: 1, topic: 'Handwriting and paper', questions: ['Do you write by hand much these days?', 'When was the last time you wrote a letter by hand?', 'Do you think handwriting is still important?', 'Do you prefer reading on paper or on a screen?', 'Should schools still teach children to write by hand?'] }] },
          { icon: 'repeat', title: 'Rubbish and recycling', sub: '5 questions', blocks: [
            { type: 'speak', id: 'ieb2w5d5-sp4', part: 1, topic: 'Rubbish and recycling', questions: ['Do you recycle at home?', 'Is recycling common in your country?', 'Who should be responsible for reducing waste: people or the government?', 'What do you do with things you no longer need?', 'Do you think people throw away too much food?'] }] }] },

      { type: 'check', anchor: 'sp5-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*According to me, it is a good idea* is natural English.', answer: false, why: 'Say *In my opinion* or *I think*. *According to* is used for other people: *according to the news*.' },
          { s: 'It is fine to say *I’ve never thought about it* and then give an opinion.', answer: true, why: 'It is honest and natural, as long as you then answer.' },
          { s: '*My family is very important for me* is the best choice.', answer: false, why: 'Feelings: important **to** me.' },
          { s: '*It is more easier to shop online* is correct.', answer: false, why: '*easier* already means *more easy*.' },
          { s: '*Most people tend to…* is a good way to talk about people in general.', answer: true, why: '*tend to* sounds careful and natural.' },
          { s: '*The government should rise taxes* is correct.', answer: false, why: '*raise* + object: *raise taxes*. Prices *rise*.' }] },
      { type: 'recap', title: 'Remember',
        items: ['Opinion → **reason** → **example** or contrast.', 'Choose the strength: *Without a doubt* / *I’d say* / *I suppose*.', 'No opinion? *I’ve never really thought about it, but…* and answer anyway.', 'People in general: *Most people tend to…*, *whereas…*; use your two countries.', 'important **to** me / **for** health · *easier* · *every* + singular · *the* internet.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '05', minutes: 60, tone: 'plum', art: 'people',
    title: 'Part 1: giving your opinion', subtitle: 'Opinions, reasons and people in general',
    outcome: 'Give opinions with the right strength, talk about people in general and answer questions you have never thought about.',
    activities: [
      { id: 'learn', short: 'Learn', minutes: 35, grouping: 'Alone', title: 'The language of opinions', goal: 'Opinion phrases, people in general, and common mistakes.', blocks: [{ type: 'text', title: 'Learn', text: 'The language of opinions.' }] },
      { id: 'practise', short: 'Practice', minutes: 25, grouping: 'Alone', title: 'Practise aloud', goal: 'Record answers about social media, punctuality, handwriting and recycling.', blocks: [{ type: 'text', title: 'Practice', text: 'Four sets of Part 1 questions.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
