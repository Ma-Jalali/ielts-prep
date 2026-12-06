/* IELTS · Speaking · Learn · Lesson 2 — Part 1: how to answer.
   The answer formula (Answer, Reason, Extend), four ways to extend, and the first Part 1 topic: work, studies or home.
   Built from the teacher's notes (Part 1 topics, "Extending your answers", My job) and reorganised.
   Ids (lesson, activities, speak blocks) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w5d2', week: 5, day: 2, sheet: true, illus: 'chat',
  title: 'Part 1: how to answer',
  duration: 'About 60 minutes',
  journey: 'A simple formula for every Part 1 answer, four ways to make it longer, and the language for the first topic you will always get: your work, your studies or your home.',
  finish: { title: 'Next', text: 'Part 1: habits and routines' },
  learn: {
    tags: ['Part 1', 'Interview', 'Work · Study · Home'],
    jump: [['sp2-how', 'The formula', 'repeat'], ['sp2-ext', 'Four ways to extend', 'signpost'], ['sp2-first', 'The first topic', 'chat'], ['sp2-gram', 'Small words', 'hash'], ['sp2-model', 'Model answers', 'eye'], ['sp2-ex', 'Practice', 'mic'], ['sp2-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: 'A Part 1 answer is **2–4 sentences**, about 15–25 seconds. Answer the question **directly**, then give **one** extra thing: a reason, an example, a comparison or a feeling.', sub: 'Too short sounds like you cannot say more. Too long and the examiner has to stop you, and you lose time for other questions.' },

      { type: 'steps', anchor: 'sp2-how', kicker: 'The formula', title: 'A · R · E: Answer, Reason, Extend',
        items: [
          { n: 'A', t: 'Answer the question directly', d: 'Use the words of the question, but not all of them: *Do you like cooking?* → *Yes, I really enjoy it.* (Not just *Yes.*)' },
          { n: 'R', t: 'Give a reason', d: '*…mainly because it helps me relax after work.*' },
          { n: 'E', t: 'Extend with one more detail', d: '*At the weekend I usually try a recipe from home, like Korean kimchi stew, and invite a couple of friends over.*' }] },
      { type: 'examples', title: 'Band 5 or Band 7?', intro: 'The same question, two answers. Tap to see the stronger one.', hide: true, qLabel: 'Band 5', aLabel: 'Band 7',
        items: [
          { label: 'Do you like your neighbourhood?', q: 'Yes, I like it. It is good.', a: 'Yes, I really do. It’s a quiet, leafy area, but it’s only ten minutes from the city by train, so it’s **the best of both worlds**. The only downside is that the rent keeps going up.', why: 'Answer + reason + a downside. *Leafy*, *the best of both worlds* and *the only downside is* are natural, less common phrases.' },
          { label: 'What do you do in your free time?', q: 'I watch movies and I play games and I go out with friends.', a: 'It depends on how busy I am. On weekdays I usually just watch a series to switch off, but at the weekend I try to get out of the house: I go hiking in the Blue Mountains or meet friends for brunch in Newtown.', why: 'A list of three things is not an answer. Band 7 **contrasts** two situations (weekdays / weekend) and gives real details.' }] },

      { type: 'tabs', anchor: 'sp2-ext', kicker: 'Extending', title: 'Four ways to extend an answer', intro: 'Choose **one** for each answer. Using all four makes the answer too long. Tap a tab.',
        items: [
          { label: 'Say why', icon: 'info', lead: 'The easiest and most useful.', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['I go to the gym every morning, ==mainly because== it gives me energy for the day.', 'mainly because'],
              ['I prefer the train. ==The main reason is that== I can read on the way.', 'The main reason is that…'],
              ['I love living near the beach, ==since== I can go for a swim after work.', 'since (= because)'],
              ['==That’s why== I always take my laptop with me.', 'That’s why…']] }] },
          { label: 'Give an example', icon: 'star', lead: 'Real details make an answer believable and give you vocabulary.', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['I enjoy Asian food, ==for example== Thai curries and Japanese ramen.', 'for example / for instance'],
              ['I read a lot of non-fiction, ==like== biographies and travel books.', 'like / such as'],
              ['==Just last weekend==, I went to a street food market in Chinatown.', 'Just last weekend / The other day…']] }] },
          { label: 'Then and now', icon: 'clock', lead: 'Comparing the past and the present shows a range of tenses: good for your grammar score.', blocks: [
            { type: 'table', head: ['Example', 'Pattern'], rows: [
              ['I ==used to== play football every day, ==but these days== I hardly have time.', 'used to + verb … but these days'],
              ['==When I was a kid==, I hated vegetables. ==Now== I eat them every day.', 'When I was a kid… Now…'],
              ['==Since I moved to Sydney==, I’ve started cooking more.', 'Since + past, present perfect']] }] },
          { label: 'Add a feeling', icon: 'speak', lead: 'Say how you feel, or what you think of it.', blocks: [
            { type: 'table', head: ['Example', 'Phrase'], rows: [
              ['==What I like most about it is== the people.', 'What I like most about it is…'],
              ['==To be honest==, I find it a bit boring.', 'To be honest / Honestly'],
              ['It’s ==a great way to== meet new people.', 'a great way to…'],
              ['==It makes me feel== calm.', 'It makes me feel + adjective (not ~~to feel~~)']] }] }] },
      { type: 'note', tone: 'warn', title: 'Do not repeat the question word for word', text: '*Do you enjoy cooking?* → ~~*Yes, I enjoy cooking.*~~ → *Yes, I **love** it* / *I’m **quite into** it* / *I **don’t mind** it*. Repeating the question wastes your chance to show vocabulary.' },

      { type: 'tabs', anchor: 'sp2-first', kicker: 'The first topic', title: 'Work, studies or home', intro: 'The examiner’s first question is always one of these: *Do you work or are you a student?* or *Where do you live?* / *Tell me about your hometown.* Prepare all three. Tap a tab.',
        items: [
          { label: 'Your work', icon: 'pen', blocks: [
            { type: 'table', head: ['Example', 'Use it to say…'], rows: [
              ['I ==work as== a barista ==in a café in== Surry Hills.', 'your job (not ~~I work a barista~~)'],
              ['==I’ve been working there for== two years. / ==since== 2024.', 'how long (present perfect continuous)'],
              ['I’m ==responsible for== training new staff. / I’m ==in charge of== the morning shift.', 'your responsibilities (+ noun / -ing)'],
              ['I ==work shifts==. / I have ==a 9-to-5 job==. / Sometimes I ==work overtime==.', 'your hours (not ~~work in shift~~)'],
              ['I usually ==call it a day== at around six.', 'finish work (informal, natural)'],
              ['It’s ==a rewarding job== because… / ==On the downside==, it’s quite tiring.', 'what you think of it']] },
            { type: 'note', tone: 'tip', title: 'Do you like your job?', text: 'Give a balanced answer: one good thing and one bad thing. *On the positive side, I deal with people all day, which I enjoy. On the downside, the pay isn’t great, considering **the cost of living** in Sydney.*' }] },
          { label: 'Your studies', icon: 'book', blocks: [
            { type: 'table', head: ['Example', 'Use it to say…'], rows: [
              ['I’m ==doing a degree in== nursing ==at== UTS. / I’m ==studying== business.', 'what you study (not ~~I’m studying in nursing~~)'],
              ['I’m ==in my second year==. / I’m ==in the final year of== a master’s.', 'where you are in the course'],
              ['I’m ==doing an English course== to prepare for IELTS.', 'a language course'],
              ['The course ==covers== marketing, accounting and management.', 'what you learn'],
              ['We have a lot of ==assignments== and ==tight deadlines==.', 'the hard part'],
              ['==I chose it because== I’ve always been ==interested in== health.', 'why you chose it']] }] },
          { label: 'Your home and hometown', icon: 'map', blocks: [
            { type: 'table', head: ['Example', 'Use it to say…'], rows: [
              ['I ==live in a two-bedroom apartment in== Parramatta, ==in the west of== Sydney.', 'where (*in **the** west of*)'],
              ['I ==share a flat with== two friends.', 'who you live with'],
              ['It’s ==conveniently located==: it’s ==a five-minute walk from== the station.', 'what is good about it'],
              ['==I’m originally from== Medellín, ==in the north-west of== Colombia.', 'your hometown'],
              ['It’s ==famous for== its flowers and ==its spring-like weather all year round==.', 'what it is known for'],
              ['It ==has changed a lot==: there ==used to be== lots of small shops, but now…', 'change over time']] },
            { type: 'note', tone: 'info', title: 'Hometown or the city where you live?', text: '*Hometown* means **where you grew up**, even if you live in Sydney now. If the examiner asks *Where do you live?*, talk about Sydney. If it is not clear, ask: *Do you mean where I live now, or where I grew up?*' }] }] },

      { type: 'table', anchor: 'sp2-gram', kicker: 'Small words', title: 'Small words that cost marks', intro: 'From mistakes students make in this course. Each one is small, but together they lower your grammar score.', wide: true,
        head: ['Right', 'Wrong', 'Rule'],
        rows: [
          ['==On== weekends / ==on== a typical day / ==on== my birthday', '~~in~~ weekends', '*on* + days and special days'],
          ['I spend an hour ==on== housework. / I spend an hour ==reading==.', 'spend an hour ~~on~~ reading', 'spend + time + **on** + noun, or + **-ing**'],
          ['I’m busy ==with== my studies. / I’m busy ==preparing== for the test.', 'busy ~~with~~ preparing', 'busy **with** + noun, busy + **-ing**'],
          ['I go to work ==by car==. / I ==drive my car== to work.', 'by ~~my~~ car', '*by* + transport, with no *my*'],
          ['I ==go to the cinema== / ==go to the movies==.', 'go to cinema', '*the* is needed'],
          ['I ==go shopping / swimming / hiking==.', 'go ~~to~~ shopping', 'go + **-ing** (no *to*)'],
          ['I ==go abroad== / ==go home==.', 'go ~~to~~ home', 'no *to* before *home*, *abroad*, *downtown*'],
          ['I go ==on a trip to== Melbourne. / I ==take a trip to== …', 'go ~~to travel~~', 'go **on** a trip / holiday'],
          ['==Every other== week (= once every two weeks)', '', 'a useful frequency phrase'],
          ['I like being ==on my own== / ==by myself==.', '', '= alone (*lonely* = sad because alone)']] },

      { type: 'model', anchor: 'sp2-model', fold: true, label: 'Model answers · Part 1 · Work and hometown', show: 'Show the model answers',
        text: '**Examiner:** Do you work or are you a student?\n**Student:** ==At the moment I’m doing both==, actually. I’m studying for a diploma in hospitality, and I ==work part-time as== a waiter in a Brazilian restaurant ==in the inner west==. It’s ==a bit of a juggling act==, but I like being busy.\n\n**Examiner:** Why did you choose that job?\n**Student:** ==Mainly because== it’s connected to my course, so I get real experience. ==Also==, the restaurant serves food from my home country, so it ==makes me feel== a bit less homesick.\n\n**Examiner:** Where is your hometown?\n**Student:** ==I’m originally from== Curitiba, a city ==in the south of== Brazil. It’s ==well known for== its parks and its public transport system, which is ==one of the best in== the country.\n\n**Examiner:** Has it changed much since you were a child?\n**Student:** Yes, quite a lot. ==It used to be== a fairly quiet place, but ==over the last ten years== it has grown enormously. ==These days== there are far more high-rise buildings, and ==the traffic has got much worse==.',
        notes: ['Every answer is **2–4 sentences**: answer, then one extra detail.', '**Tenses** change with the question: present continuous (*I’m doing*), past (*It used to be*), present perfect (*has grown*).', 'Natural phrases: *a bit of a juggling act*, *homesick*, *one of the best in*.'] },

      { type: 'folds', anchor: 'sp2-ex', kicker: 'Practice', title: 'Practise the first topic', intro: 'Open a set and **record** your answers. Use **A · R · E** in each one. Then listen back: did you extend every answer?',
        items: [
          { icon: 'pen', title: 'Work', sub: 'If you have a job', blocks: [
            { type: 'speak', id: 'ieb2w5d2-sp1', part: 1, topic: 'Work', questions: ['What do you do?', 'Why did you choose that job?', 'What do you like most about your job?', 'Is there anything you would like to change about it?', 'Would you like to do a different job in the future?'] }] },
          { icon: 'book', title: 'Studies', sub: 'If you are a student', blocks: [
            { type: 'speak', id: 'ieb2w5d2-sp2', part: 1, topic: 'Studies', questions: ['What are you studying?', 'Why did you choose that subject?', 'What is the most difficult part of your course?', 'Do you prefer studying alone or with other people?', 'What do you plan to do after you finish your studies?'] }] },
          { icon: 'map', title: 'Hometown', sub: 'Where you grew up', blocks: [
            { type: 'speak', id: 'ieb2w5d2-sp3', part: 1, topic: 'Your hometown', questions: ['Where is your hometown?', 'What is it famous for?', 'Has it changed much since you were a child?', 'Would you recommend it to visitors? Why?', 'Would you like to live there in the future?'] }] },
          { icon: 'chat', title: 'Your home', sub: 'Where you live now', blocks: [
            { type: 'speak', id: 'ieb2w5d2-sp4', part: 1, topic: 'Your home', questions: ['Who do you live with?', 'What do you like about the area you live in?', 'How do you usually get to work or school from your home?', 'What kind of home would you like to live in in the future?'] }] }] },

      { type: 'check', anchor: 'sp2-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: 'A good Part 1 answer is usually 2–4 sentences.', answer: true, why: 'About 15–25 seconds: an answer and one extra detail.' },
          { s: '*I spend two hours on studying every day* is correct.', answer: false, why: 'spend + time + **-ing**, with no *on*: *I spend two hours **studying**.*' },
          { s: '*I go to work by my car* is correct.', answer: false, why: '*by car* (no *my*), or *I **drive** to work*.' },
          { s: 'Your hometown is the place where you grew up.', answer: true, why: 'Not necessarily where you live now.' },
          { s: 'Repeating the examiner’s exact words in your answer helps your vocabulary score.', answer: false, why: 'Use **different** words: *Do you enjoy…?* → *I’m really into it*.' },
          { s: '*I have been working here since two years* is correct.', answer: false, why: '*for* + a period (*for two years*), *since* + a point in time (*since 2024*).' }] },
      { type: 'recap', title: 'Remember',
        items: ['Every Part 1 answer: **A**nswer · **R**eason · **E**xtend. 2–4 sentences.', 'Extend with **one** of: why, an example, then and now, a feeling.', 'Prepare the first topic: **work, studies, home, hometown**.', '*on* weekends · spend time **-ing** · busy **with** + noun · by car · go **on** a trip.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '02', minutes: 60, tone: 'plum', art: 'chat',
    title: 'Part 1: how to answer', subtitle: 'Answer, reason, extend',
    outcome: 'Answer Part 1 questions in 2–4 sentences, and talk about your work, studies and home.',
    activities: [
      { id: 'learn', short: 'Learn', minutes: 35, grouping: 'Alone', title: 'The formula and the first topic', goal: 'Learn A · R · E, the four ways to extend, and the language for work, studies and home.', blocks: [{ type: 'text', title: 'Learn', text: 'The formula and the first topic.' }] },
      { id: 'practise', short: 'Practice', minutes: 25, grouping: 'Alone', title: 'Practise aloud', goal: 'Record answers about your work or studies, your home and your hometown.', blocks: [{ type: 'text', title: 'Practice', text: 'Four sets of Part 1 questions.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
