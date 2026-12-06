/* IELTS · Speaking · Learn · Lesson 14 — Part 3: advantages, comparisons and evaluating ideas.
   For the teacher's Part 3 functions "Advantages and disadvantages" and "Evaluating ideas", plus the two question
   types that appear in almost every Part 3: comparing past and present, and predicting the future. Practice: three
   Part 2 + 3 sets with each Part 3 question labelled. Ids are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w5d14', week: 5, day: 14, sheet: true, illus: 'laptop',
  title: 'Part 3: advantages, comparisons and evaluating ideas',
  duration: 'About 75 minutes',
  journey: 'Is it a good thing? How has it changed? Will it change in the future? Is it better to do this or that? Learn to weigh up both sides, compare past and present, make careful predictions and reach a clear conclusion.',
  finish: { title: 'Next', text: 'The Practise section: 20 Part 1 topics and 30 Part 2 and 3 sets' },
  learn: {
    tags: ['Part 3', 'Advantages', 'Comparing', 'Predicting', 'Evaluating'],
    jump: [['sp14-adv', 'Both sides', 'repeat'], ['sp14-comp', 'Comparing', 'clock'], ['sp14-pred', 'Predicting', 'star'], ['sp14-eval', 'Evaluating', 'target'], ['sp14-model', 'Model', 'eye'], ['sp14-ex', 'Practice', 'mic'], ['sp14-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'Part 3 rewards **balance**: show that you can see more than one side, then **decide**. *On the one hand… On the other hand… Overall, I think…*', sub: 'You do not need to be "right". The examiner scores how well you explain and connect ideas, not your opinion.' },

      { type: 'steps', anchor: 'sp14-adv', kicker: 'Both sides', title: 'A balanced answer in four moves',
        items: [
          { n: '1', t: 'Advantage', d: '*The main advantage of working from home is that you save time on commuting.*' },
          { n: '2', t: 'Disadvantage', d: '*On the other hand, it can be quite lonely, and it’s harder to switch off.*' },
          { n: '3', t: 'Example', d: '*My flatmate works from home, and some days she doesn’t talk to anyone.*' },
          { n: '4', t: 'Conclusion', d: '*Overall, I think a mix of both is the best option.*' }] },

      { type: 'tabs', title: 'Language for advantages and disadvantages', intro: 'Tap a tab.',
        items: [
          { label: 'Advantages', icon: 'ok', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['==The main advantage of== online shopping ==is that== it’s convenient.', 'The main advantage of + noun/-ing is that…'],
              ['==One benefit of== living alone is the freedom.', 'One benefit of…'],
              ['==What’s great about== public transport is that you can read.', 'What’s great about… is that…'],
              ['It ==allows people to== work from anywhere.', 'allow / enable sb to + verb'],
              ['It’s ==good for== the environment.', 'good for / beneficial for']] }] },
          { label: 'Disadvantages', icon: 'no', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['==The main drawback is that== it’s expensive.', 'drawback / downside'],
              ['==The downside of== social media ==is that== it’s addictive.', 'The downside of… is that…'],
              ['==One problem with== online learning is the lack of contact.', 'One problem with…'],
              ['It ==can be quite== stressful.', '*can* = sometimes, not always'],
              ['==It’s not ideal for== older people.', 'polite criticism']] }] },
          { label: 'Balancing', icon: 'repeat', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['==On the one hand==,… ==On the other hand==,…', 'two sides'],
              ['It’s cheap. ==However==, the quality isn’t great.', 'However (start of a sentence)'],
              ['==Although== it’s cheap, the quality isn’t great.', 'Although + clause'],
              ['==Despite== the cost, many people still buy it.', 'Despite + noun / -ing'],
              ['==While== some people love it, others find it stressful.', 'While = although'],
              ['==Having said that==,…', 'adding the other side (spoken)'],
              ['==Overall== / ==All in all==, ==I’d say the advantages outweigh the disadvantages==.', 'conclusion']] },
            { type: 'note', tone: 'warn', title: 'Not ~~On the other side~~', text: 'Say *on the other hand*. And not ~~Despite of~~: *despite* or *in spite of*.' }] }] },

      { type: 'tabs', anchor: 'sp14-comp', kicker: 'Comparing', title: 'Past and present, this and that', intro: '*How has… changed?* and *Is… different from…?* are two of the most common Part 3 questions.',
        items: [
          { label: 'Then and now', icon: 'clock', blocks: [
            { type: 'table', head: ['Example', 'Pattern'], rows: [
              ['==In the past==, people ==used to== write letters, ==whereas nowadays== they send messages.', 'used to… whereas nowadays…'],
              ['==Compared to== twenty years ago, people travel much more.', 'Compared to / with…'],
              ['Shopping ==has changed a lot== over the last decade.', 'present perfect for change up to now'],
              ['More and more people ==are working== from home.', 'present continuous for a trend'],
              ['Life is ==much / a lot / far== busier than it used to be.', 'much / far + comparative'],
              ['==These days==, hardly anyone pays in cash.', 'These days / Nowadays']] }] },
          { label: 'This and that', icon: 'repeat', blocks: [
            { type: 'table', head: ['Example', 'Pattern'], rows: [
              ['Living in a city is ==more convenient than== living in the countryside.', 'more + adjective + than'],
              ['Trains are ==not as fast as== planes, but they’re ==much more comfortable==.', 'not as… as'],
              ['==Unlike== my parents, I rarely watch TV.', 'Unlike + noun'],
              ['==The biggest difference is that==…', 'The biggest difference is that…'],
              ['They’re ==quite similar== in that both…', 'similarity'],
              ['==The older generation== tends to… ==while young people==…', 'comparing generations']] }] },
          { label: 'Your countries', icon: 'map', lead: 'Comparing your country with Australia is an easy way to add real examples.', blocks: [
            { type: 'table', head: ['Example', 'Pattern'], rows: [
              ['==In Korea, people tend to== work longer hours ==than in Australia==.', 'In X, people tend to… than in Y'],
              ['==Back home==, family meals are much more important.', 'Back home (= in my country)'],
              ['==Here in Sydney==, people spend much more time outdoors.', 'Here in…'],
              ['==One thing I’ve noticed since moving here is that==…', 'personal observation']] }] }] },

      { type: 'table', anchor: 'sp14-pred', kicker: 'Predicting', title: 'Talking about the future', intro: '*Do you think… will change in the future?* Show how sure you are.', wide: true,
        head: ['Example', 'How sure?'],
        rows: [
          ['==I’m pretty sure that== most cars ==will be== electric in twenty years.', 'very sure'],
          ['People ==are likely to== work from home more.', 'probable'],
          ['==I expect== / ==I imagine== cash ==will== disappear.', 'probable'],
          ['==It’s possible that== / ==There’s a chance that== robots will teach.', 'possible'],
          ['==I doubt that== books will disappear completely.', 'unlikely'],
          ['==It’s hard to say==, ==but I suppose==…', 'unsure'],
          ['==In the near future== / ==in the long term== / ==in a few decades==…', 'time phrases']] },

      { type: 'tabs', anchor: 'sp14-eval', kicker: 'Evaluating', title: 'Is it a good idea?', intro: 'Questions like *Should…?*, *Is it a good idea to…?* or *Which is more important…?* ask you to judge.',
        items: [
          { label: 'Judging', icon: 'target', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['==I think it’s a great idea, as long as== it’s done properly.', 'as long as = on condition that'],
              ['==It makes sense to== teach children about money.', 'It makes sense to…'],
              ['==It’s worth== learning another language.', 'It’s worth + -ing'],
              ['==I’m not convinced that== it would work.', 'polite doubt'],
              ['==In theory== it sounds good, ==but in practice==…', 'theory vs practice'],
              ['==It depends on== the situation.', 'then give two cases']] }] },
          { label: 'Which is better?', icon: 'repeat', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['==I’d say== experience is ==more important than== qualifications.', 'X is more important than Y'],
              ['==Both are important, but if I had to choose==, I’d say…', 'balanced choice'],
              ['==It’s not either/or==: we need both.', 'refusing to choose (with reasons)'],
              ['==The key factor is==…', 'the most important thing']] }] },
          { label: 'Concluding', icon: 'ok', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['==Overall==, ==I think== the benefits are greater.', 'Overall,…'],
              ['==So, on balance==, I’m in favour of it.', 'on balance = after thinking about both sides'],
              ['==That’s why I think==…', 'linking back to your opinion'],
              ['==So, in short==, …', 'short summary']] },
            { type: 'note', tone: 'tip', title: 'Finish, don’t fade', text: 'End a long answer with a short conclusion. It tells the examiner you have finished, and it shows **coherence**.' }] }] },

      { type: 'model', anchor: 'sp14-model', fold: true, label: 'Model answers · Part 3 · Technology and work', show: 'Show the model answers',
        text: '**Examiner:** What are the advantages and disadvantages of working from home?\n**Student:** ==The main advantage is that== you save a lot of time. In Sydney, ==for example==, a lot of people spend two hours a day on trains, so working from home gives them that time back. ==On the other hand==, ==it can be quite== isolating. My flatmate works from home full-time, and ==she says that== some days she doesn’t speak to anyone. ==Overall, I’d say== a mix of both is ideal: two or three days in the office and the rest at home.\n\n**Examiner:** How has the way people work changed compared to the past?\n**Student:** It’s ==changed enormously==. ==In the past==, most people ==used to== work for the same company for most of their lives, ==whereas nowadays== people change jobs every few years. ==On top of that==, technology ==has made it possible to== work from anywhere. ==Back home== in Japan, my father worked at the same company for thirty years, but I’ve already had three jobs, and I’m only twenty-six.\n\n**Examiner:** Do you think robots will replace many workers in the future?\n**Student:** ==I think it’s likely that== robots ==will== take over some jobs, especially repetitive ones like working in a factory or a warehouse. ==Having said that==, ==I doubt that== they’ll replace jobs which need empathy, such as nursing or teaching. ==So on balance==, ==I imagine== jobs will change rather than disappear.',
        notes: ['Answer 1: advantage → disadvantage → example → conclusion.', 'Answer 2: *used to… whereas nowadays*, *has made it possible*, a real comparison with Japan.', 'Answer 3: different levels of certainty: *likely*, *I doubt*, *I imagine*.', 'Each answer ends with a short conclusion.'] },

      { type: 'folds', anchor: 'sp14-ex', kicker: 'Practice', title: 'Practise Parts 2 and 3 together', intro: 'Each Part 3 question is labelled with what it asks you to do. Use both sides, then **decide**.',
        items: [
          { icon: 'zoom', title: 'A useful app or website', sub: 'From the Part 2 book', blocks: [
            { type: 'speak', id: 'ieb2w5d14-sp1', part: 2, topic: 'Describe a website or an app that you use often.', say: ['what it is', 'how you found out about it', 'what you use it for'], explain: 'why you find it useful.' },
            { type: 'speak', id: 'ieb2w5d14-sp2', part: 3, topic: 'Technology in everyday life', questions: [
              { q: 'What are the advantages and disadvantages of doing everything on our phones?', tag: 'Advantages', hint: 'The main advantage is that… On the other hand,…' },
              { q: 'How has technology changed the way people shop?', tag: 'Comparing', hint: 'In the past, people used to… whereas nowadays…' },
              { q: 'Do older people find technology harder to use than young people? Why?', tag: 'Comparing', hint: 'The older generation tends to… while…' },
              { q: 'Will people still go to shops in the future?', tag: 'Predicting', hint: 'I doubt that… / It’s likely that…' },
              { q: 'Should children be allowed to have smartphones?', tag: 'Evaluating', hint: 'It depends on their age… as long as…' }] }] },
          { icon: 'people', title: 'Working in a team', sub: 'Reported in recent tests', blocks: [
            { type: 'speak', id: 'ieb2w5d14-sp3', part: 2, topic: 'Describe a time when you worked in a team or a group.', say: ['what the task was', 'who you worked with', 'what you did'], explain: 'how you felt about working in this team.' },
            { type: 'speak', id: 'ieb2w5d14-sp4', part: 3, topic: 'Teamwork', questions: [
              { q: 'Is it better to work alone or in a team?', tag: 'Evaluating', hint: 'It depends on the task… Both are important, but…' },
              { q: 'What are the disadvantages of working in a team?', tag: 'Disadvantages', hint: 'One problem with teams is that…' },
              { q: 'What makes a good team leader?', tag: 'Opinion', hint: 'The key factor is…' },
              { q: 'Is teamwork more important in the workplace now than in the past?', tag: 'Comparing', hint: 'Compared to the past,…' },
              { q: 'Do you think schools should teach teamwork skills?', tag: 'Evaluating', hint: 'It makes sense to… because…' }] }] },
          { icon: 'map', title: 'A place you lived', sub: 'City or countryside', blocks: [
            { type: 'speak', id: 'ieb2w5d14-sp5', part: 2, topic: 'Describe a house or an apartment you have lived in.', say: ['where it was', 'what it looked like', 'who you lived there with'], explain: 'how you felt about living there.' },
            { type: 'speak', id: 'ieb2w5d14-sp6', part: 3, topic: 'Homes and housing', questions: [
              { q: 'What are the advantages of living in an apartment rather than a house?', tag: 'Advantages', hint: 'The main advantage of… is that…' },
              { q: 'How are homes in your country different from homes in Australia?', tag: 'Comparing', hint: 'Back home,… whereas here in Sydney…' },
              { q: 'Why do many young people live with their parents for longer than in the past?', tag: 'Causes', hint: 'The main reason is that… (Lesson 13)' },
              { q: 'What will homes be like in the future?', tag: 'Predicting', hint: 'I imagine… It’s likely that…' },
              { q: 'Is it better to rent or to buy a home?', tag: 'Evaluating', hint: 'On the one hand… On the other hand… Overall…' }] }] }] },

      { type: 'check', anchor: 'sp14-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*On the other side, it can be expensive* is the usual phrase.', answer: false, why: 'Say *on the other hand*.' },
          { s: '*Despite of the cost* is correct.', answer: false, why: '*Despite the cost* or *In spite of the cost*.' },
          { s: '*In the past people used to write letters, whereas nowadays they send messages* is a good comparison.', answer: true, why: '*used to* + *whereas nowadays*.' },
          { s: '*I doubt that* shows you think something is likely.', answer: false, why: 'It shows you think it is **unlikely**.' },
          { s: 'Ending a long answer with *Overall, I think…* helps coherence.', answer: true, why: 'A short conclusion shows the answer is complete.' },
          { s: 'In Part 3 you lose marks if the examiner disagrees with your opinion.', answer: false, why: 'Only your language and how you develop ideas are scored.' }] },
      { type: 'recap', title: 'Remember',
        items: ['Balance: advantage → disadvantage → example → **conclusion**.', '*On the one hand / on the other hand*; *Although* + clause; *Despite* + noun.', 'Compare: *used to… whereas nowadays*; *much / far* + comparative; *Back home… here in Sydney*.', 'Predict with certainty levels: *sure* → *likely* → *possible* → *I doubt*.', 'Evaluate: *It makes sense to*, *as long as*, *It depends on…*, *on balance*.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '14', minutes: 75, tone: 'plum', art: 'laptop',
    title: 'Part 3: advantages, comparisons and evaluating ideas', subtitle: 'Weigh up both sides, then decide',
    outcome: 'Discuss advantages and disadvantages, compare past and present, make predictions and evaluate ideas.',
    activities: [
      { id: 'learn', short: 'Learn', minutes: 35, grouping: 'Alone', title: 'The language of balance', goal: 'Advantages, comparisons, predictions and evaluation.', blocks: [{ type: 'text', title: 'Learn', text: 'Both sides, comparing, predicting, evaluating.' }] },
      { id: 'practise', short: 'Practice', minutes: 40, grouping: 'Alone', title: 'Practise Parts 2 and 3', goal: 'Three full sets with labelled Part 3 questions.', blocks: [{ type: 'text', title: 'Practice', text: 'Three sets.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
