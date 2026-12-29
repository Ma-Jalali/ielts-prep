/* IELTS · Vocabulary · Topics · Lesson 2 — People: personality.
   A Learn lesson on one page (js/sheet.js, learnPage), in the layout of the Grammar lessons: 2 parts, each with a part
   banner and its own exercise, then a Part 2 cue card to practise aloud, a true/false check and a recap.
   Part 1: positive qualities in tabs (with people, at work and study, mind and character), the same quality said in a
   positive or a negative way (determined / stubborn), soft ways to say something negative, and easy-to-confuse words.
   Part 2: from adjective to noun (patient → patience) so students can say "What I admire most is her patience", natural
   expressions (a good listener, goes out of her way to help) and quality + example + what it means to you.
   Speaking Lesson 7 teaches the Part 2 frame for a person; this lesson goes deeper into the words.
   The model answer is about a grandmother on purpose: keep the examples about family, friends and public figures.
   Ids (lesson, exercises, the speaking recorders) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w6d102', week: 6, day: 102, sheet: true, illus: 'people',
  title: 'People: personality',
  duration: 'About 50 minutes',
  journey: 'Precise words for what someone is like, a kind way to say something negative, the nouns you need (patience, generosity) and how to prove a quality with an example.',
  finish: { title: 'Next', text: 'Feelings and reactions' },
  learn: {
    tags: ['Vocabulary', 'Speaking Parts 1–3'],
    jump: [['xl-p1', 'Part 1 · The words', 'people'], ['xl-ex1', 'Part 1 · Exercise', 'pen'], ['xl-p2', 'Part 2 · Show it', 'star'], ['xl-ex2', 'Part 2 · Exercise', 'pen'], ['xl-speak', 'Speak', 'mic'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'key', title: 'The big idea', text: '*She’s nice* tells the examiner almost nothing. Use a **precise** word, then **prove it** with a short example.', sub: '*Nice*, *good* and *kind* are fine words, but a Band 7 speaker also uses words like *considerate*, *down-to-earth* and *reliable*.' },

      { type: 'part', anchor: 'xl-p1', n: 1, of: 2, title: 'The words', text: 'Positive qualities, the negative side of the same quality, and a kind way to say it.', words: ['considerate', 'down-to-earth', 'determined / stubborn', 'She can be a bit …'] },
      { type: 'tabs', anchor: 'xl-good', kicker: 'Part 1 · Positive qualities', title: 'Positive qualities in three groups', intro: 'Tap a tab. Learn the words you would really use about people you know.',
        items: [
          { label: 'With people', icon: 'people', lead: 'How someone treats other people.', blocks: [
            { type: 'table', head: ['Word', 'Means', 'Example'], rows: [
              ['**warm**', 'friendly and kind', 'My aunt is so **warm**: everyone feels welcome in her house.'],
              ['**outgoing**', 'enjoys meeting people and talking', 'She’s very **outgoing** and makes friends easily.'],
              ['**easy-going**', 'relaxed, not easily upset', 'My dad is **easy-going**: nothing really bothers him.'],
              ['**considerate**', 'thinks about other people’s feelings', 'He always texts if he’s late. He’s very **considerate**.'],
              ['**generous**', 'happy to give time or money', 'She’s **generous** with her time.'],
              ['**supportive**', 'helps and encourages you', 'My parents were **supportive** when I changed jobs.'],
              ['**down-to-earth**', 'natural and practical, not proud', 'He’s famous, but very **down-to-earth**.'],
              ['**approachable**', 'easy to talk to', 'My manager is **approachable**, so I can ask her anything.']] }] },
          { label: 'At work and study', icon: 'target', lead: 'How someone works.', blocks: [
            { type: 'table', head: ['Word', 'Means', 'Example'], rows: [
              ['**reliable**', 'does what they say they will do', 'If she says she’ll help, she will. She’s totally **reliable**.'],
              ['**hard-working**', 'works with a lot of effort', 'My brother is the most **hard-working** person I know.'],
              ['**determined**', 'does not give up', 'He was **determined** to pass, so he studied every night.'],
              ['**organised**', 'plans things well', 'She’s very **organised** and never misses a deadline.'],
              ['**conscientious**', 'careful to do things well and properly', 'A **conscientious** student checks every answer.'],
              ['**self-motivated**', 'works hard without being told', 'Working from home suits him: he’s **self-motivated**.'],
              ['**ambitious**', 'wants to be very successful', 'She’s **ambitious**: she wants her own company one day.'],
              ['**patient**', 'stays calm when things are slow or hard', 'You have to be **patient** to work with children.']] }] },
          { label: 'Mind and character', icon: 'star', lead: 'How someone thinks.', blocks: [
            { type: 'table', head: ['Word', 'Means', 'Example'], rows: [
              ['**open-minded**', 'happy to accept new ideas', 'She’s **open-minded** and loves trying new food.'],
              ['**curious**', 'wants to learn and know things', 'As a child I was so **curious**: I asked questions all day.'],
              ['**creative**', 'has new and original ideas', 'He’s really **creative**: he designs his own clothes.'],
              ['**quick-witted**', 'thinks fast, often in a funny way', 'She’s **quick-witted** and always has a funny reply.'],
              ['**modest**', 'does not talk about their own success', 'He won the prize, but he’s very **modest** about it.'],
              ['**wise**', 'gives good advice from experience', 'My grandfather was a **wise** man.'],
              ['**honest**', 'tells the truth', 'I trust her because she’s always **honest** with me.'],
              ['**confident**', 'believes in their own ability', 'She’s **confident** speaking in front of a crowd.']] }] }] },

      { type: 'table', anchor: 'xl-pairs', kicker: 'Part 1 · Two sides', title: 'The same quality, positive or negative', intro: 'Many qualities have a **positive** word and a **negative** word. Choose the one that shows how you feel.',
        head: ['Positive', 'Negative', 'The difference'],
        rows: [
          ['**determined**', '**stubborn**', 'Both don’t give up. A *stubborn* person won’t change even when they are wrong.'],
          ['**confident**', '**arrogant**', 'An *arrogant* person thinks they are better than other people.'],
          ['**careful with money**', '**stingy**', 'A *stingy* person doesn’t like spending money, even on friends.'],
          ['**direct**, **frank**', '**blunt**', '*Blunt* is so direct that it can hurt people’s feelings.'],
          ['**curious**', '**nosy**', 'A *nosy* person wants to know about other people’s private lives.'],
          ['**ambitious**', '**pushy**', 'A *pushy* person pushes others too hard to get what they want.']] },

      { type: 'tabs', anchor: 'xl-soft', kicker: 'Part 1 · Be kind', title: 'Saying something negative, kindly', intro: 'In Speaking you will often describe someone you like who isn’t perfect. **Soften** the negative word.',
        items: [
          { label: 'Soft frames', icon: 'chat', lead: 'Native speakers rarely say *She is stubborn* about someone they love.', blocks: [
            { type: 'table', head: ['Frame', 'Example'], rows: [
              ['___ can be a bit ___ (at times).', 'My sister **can be a bit** stubborn **at times**.'],
              ['___ tends to be (quite) ___.', 'He **tends to be** quite impatient in traffic.'],
              ['___ isn’t the most ___ person.', 'She **isn’t the most** organised **person**. (= she’s disorganised)'],
              ['___, but in a nice way.', 'He’s a bit bossy, **but in a nice way**.']] }] },
          { label: 'Negative words', icon: 'warn', lead: 'Use these with a soft frame.', blocks: [
            { type: 'chips', groups: [{ items: ['impatient', 'bossy', 'moody', 'selfish', 'lazy', 'unreliable', 'short-tempered', 'disorganised', 'big-headed (informal)'] }] },
            { type: 'note', tone: 'tip', title: 'isn’t the most + positive word', text: 'A very polite trick: use the **positive** word with *not the most*: *He isn’t the most **patient** person.* = he is impatient.' }] }] },

      { type: 'folds', anchor: 'xl-confuse', kicker: 'Part 1 · Easy to confuse', title: 'Words students often mix up', intro: 'Open each pair.',
        items: [
          { title: 'sensible or sensitive?', icon: 'warn', sub: 'one is about good sense, one is about feelings', blocks: [
            { type: 'table', head: ['Word', 'Means', 'Example'], rows: [
              ['**sensible**', 'practical, makes good decisions', 'It was **sensible** to save money for the trip.'],
              ['**sensitive**', 'understands other people’s feelings, or is easily upset', 'She’s **sensitive**: she notices when I’m sad.']] }] },
          { title: 'fun or funny?', icon: 'warn', sub: 'enjoyable, or makes you laugh', blocks: [
            { type: 'table', head: ['Word', 'Means', 'Example'], rows: [
              ['**fun**', 'enjoyable to be with', 'My cousin is great **fun**: we always have a good time.'],
              ['**funny**', 'makes you laugh', 'He’s so **funny**: he tells the best jokes.']] }] },
          { title: 'quiet, shy or reserved?', icon: 'warn', sub: 'three kinds of “not talkative”', blocks: [
            { type: 'table', head: ['Word', 'Means', 'Example'], rows: [
              ['**quiet**', 'doesn’t talk much (neutral)', 'He’s **quiet**, but he’s a great listener.'],
              ['**shy**', 'nervous with new people', 'I was **shy** as a child and hated parties.'],
              ['**reserved**', 'doesn’t show their feelings easily', 'My father is quite **reserved**, but very kind.']] }] }] },

      { type: 'exercises', anchor: 'xl-ex1', kicker: 'Part 1 · Exercise', title: 'The words', intro: 'Use Part 1.',
        items: [
          { id: 'ieb2w6d102-e1', title: 'Choose the word', kind: 'Multiple choice',
            blocks: [{ type: 'ieChoice', id: 'ieb2w6d102-e1-q1', from: 1, instruction: 'Choose the best word.',
              items: [
                { q: 'My sister never forgets a birthday and always asks how I’m feeling. She’s very ___.', options: ['outgoing', 'ambitious', 'considerate'], answer: 'C', why: 'thinks about other people’s feelings' },
                { q: 'He never changes his mind, even when he’s clearly wrong. He’s so ___.', options: ['determined', 'stubborn', 'reliable'], answer: 'B', why: 'negative: won’t change even when wrong' },
                { q: 'My boss is easy to talk to. She’s very ___.', options: ['approachable', 'arrogant', 'conscientious'], answer: 'A', why: 'easy to talk to' },
                { q: 'Even after he became rich, he stayed ___ and still takes the bus.', options: ['sensitive', 'pushy', 'down-to-earth'], answer: 'C', why: 'natural, not proud' },
                { q: 'Saving some money every month is a ___ idea.', options: ['sensitive', 'sensible', 'generous'], answer: 'B', why: '*sensible* = practical. *Sensitive* is about feelings.' },
                { q: 'My friend is really ___: she tells the best jokes.', options: ['funny', 'fun', 'nosy'], answer: 'A', why: '*funny* = makes you laugh' },
                { q: 'My neighbour always asks who visits me and why. She’s a bit ___.', options: ['curious', 'nosy', 'open-minded'], answer: 'B', why: 'wants to know about other people’s private lives' }] }] },
          { id: 'ieb2w6d102-e2', title: 'Say it kindly', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w6d102-e2-q1', from: 1, layout: 'sentences', instruction: 'Complete each soft frame. Write **ONE** word.', max: 1,
              text: 'My brother can be a [[bit|little]] impatient.\nShe [[tends]] to be quite bossy with her younger sister.\nHe isn’t the [[most]] organised person in the world.\nMy best friend can be a bit moody at [[times]].\nMy dad is a bit stubborn, but in a [[nice|good]] way.' }] }] },

      { type: 'part', anchor: 'xl-p2', n: 2, of: 2, title: 'Show it, don’t just say it', text: 'The **noun** for a quality, natural expressions, and how to prove a quality with an example.', words: ['patience', 'generosity', 'a good listener', 'goes out of her way to …'] },
      { type: 'table', anchor: 'xl-nouns', kicker: 'Part 2 · Nouns', title: 'From adjective to noun', intro: 'You need the noun for sentences like *What I admire most about her is her **patience**.*',
        head: ['Adjective', 'Noun', 'Example'],
        rows: [
          ['patient', '**patience**', 'I admire her **patience** with young children.'],
          ['generous', '**generosity**', 'Everyone talks about his **generosity**.'],
          ['honest', '**honesty**', 'I value **honesty** more than anything.'],
          ['kind', '**kindness**', 'I’ll never forget her **kindness**.'],
          ['confident', '**confidence**', 'Living abroad gave me **confidence**.'],
          ['determined', '**determination**', 'Her **determination** is inspiring.'],
          ['reliable', '**reliability**', 'Employers look for **reliability**.'],
          ['curious', '**curiosity**', 'His **curiosity** made him a great scientist.'],
          ['wise', '**wisdom**', 'My grandmother is full of **wisdom**.'],
          ['warm', '**warmth**', 'I love the **warmth** of my family.']] },

      { type: 'tabs', anchor: 'xl-expr', kicker: 'Part 2 · Expressions', title: 'Natural expressions about people', intro: 'Whole phrases sound more natural than single words. Tap a tab.',
        items: [
          { label: 'Everyday', icon: 'chat', lead: 'Safe in any part of the Speaking test.', blocks: [
            { type: 'table', head: ['Expression', 'Example'], rows: [
              ['has a great sense of humour', 'My uncle **has a great sense of humour**.'],
              ['is a good listener', 'She’s **a good listener**, so people tell her their problems.'],
              ['gets on well with (everyone)', 'He **gets on well with** everyone at work.'],
              ['goes out of (her) way to help', 'She always **goes out of her way to help** new students.'],
              ['stays calm under pressure', 'He **stays calm under pressure**, even in exams.'],
              ['puts other people first', 'My mum always **puts other people first**.']] }] },
          { label: 'Idioms', icon: 'star', lead: 'Use one, not five. Idioms are for **Speaking**, not for an essay.', blocks: [
            { type: 'table', head: ['Idiom', 'Means', 'Example'], rows: [
              ['has a heart of gold', 'is very kind', 'He looks serious, but he **has a heart of gold**.'],
              ['the life and soul of the party', 'makes social events lively and fun', 'My cousin is always **the life and soul of the party**.'],
              ['would do anything for (you)', 'is very loyal', 'She **would do anything for** her friends.'],
              ['never has a bad word to say about anyone', 'is always kind about other people', 'My grandfather **never has a bad word to say about anyone**.']] }] }] },

      { type: 'steps', anchor: 'xl-show', kicker: 'Part 2 · Prove it', title: 'Quality → example → why it matters',
        items: [
          { t: 'Name the quality', d: 'Use a precise word: *She’s incredibly **generous** with her time.*' },
          { t: 'Prove it with an example', d: '*For instance, when I was preparing for my exams, she phoned me every evening to see how I was.*' },
          { t: 'Say what it means to you', d: '*What I admire most about her is her **generosity**: she taught me to make time for people.*' }] },
      { type: 'examples', title: 'Upgrade it', intro: 'Each plain sentence becomes a Band 7 sentence. Try it yourself first, then tap.', hide: true, qLabel: 'Plain', aLabel: 'Band 7',
        items: [
          { q: 'My friend is very nice.', a: 'My friend is incredibly **supportive**: she **goes out of her way to help** whenever I’m stressed.' },
          { q: 'My father is good. He doesn’t get angry.', a: 'My father is very **easy-going**, and he **stays calm under pressure**.' },
          { q: 'My boss is sometimes not patient.', a: 'My boss **can be a bit impatient at times**, but she’s very fair.' },
          { q: 'I like that she is honest.', a: 'What I admire most about her is her **honesty**.' }] },

      { type: 'exercises', anchor: 'xl-ex2', kicker: 'Part 2 · Exercise', title: 'Show it', intro: 'Use Part 2.',
        items: [
          { id: 'ieb2w6d102-e3', title: 'Write the noun', kind: 'Gap fill',
            blocks: [{ type: 'ieGap', id: 'ieb2w6d102-e3-q1', from: 1, layout: 'sentences', instruction: 'Write the **noun** of the word in brackets.', max: 1,
              text: 'What I admire most about my aunt is her [[patience]] (patient).\nThank you for your [[generosity]] (generous).\nIn a friendship, [[honesty]] (honest) is the most important thing.\nHis [[determination]] (determined) helped him finish the marathon.\nTravelling alone gave me a lot of [[confidence]] (confident).\nChildren are full of [[curiosity]] (curious) about the world.' }] },
          { id: 'ieb2w6d102-e4', title: 'Match the expression', kind: 'Matching',
            blocks: [{ type: 'ieMatch', id: 'ieb2w6d102-e4-q1', from: 1, instruction: 'Match each expression with its meaning. Write the correct letter, **A–F**. There is one extra meaning.',
              boxTitle: 'Meanings',
              options: ['is very kind', 'pays attention when you talk about your problems', 'makes a special effort to help', 'talks a lot about their own success', 'doesn’t panic when things are difficult', 'makes social events lively and fun'],
              items: [
                { q: 'goes out of her way', answer: 'C' },
                { q: 'has a heart of gold', answer: 'A' },
                { q: 'the life and soul of the party', answer: 'F' },
                { q: 'stays calm under pressure', answer: 'E' },
                { q: 'a good listener', answer: 'B' }] }] }] },

      { type: 'model', anchor: 'xl-model', fold: true, label: 'Model answer · Part 2 · A person who has influenced you', show: 'Show the model answer',
        text: 'I’d like to talk about my grandmother, who has probably had the biggest influence on me. She’s in her eighties now and lives in a small town by the sea, and I used to spend every summer with her.\n\nThe first thing anyone notices about her is how **warm** and **approachable** she is: within five minutes, strangers are telling her their life story. She’s also incredibly **generous with her time**. For instance, when I was preparing for my university entrance exams, she phoned me every evening just to see how I was, even though she didn’t really understand what I was studying.\n\nWhat I admire most about her, though, is her **determination**. She started her own small business at a time when very few women did, and she kept it going for thirty years. She **can be a bit stubborn at times** (she still refuses to own a mobile phone), but even that is part of her charm.\n\nI think she’s influenced me because she taught me to be **patient** and to **put other people first**. Whenever I’m stressed, I ask myself what she would do, and the answer is usually to slow down and listen.',
        words: 'About 2 minutes',
        notes: ['precise words: *warm, approachable, generous, patient*', 'a quality proved with an example: *For instance, … she phoned me every evening*', 'a noun: *What I admire most … is her determination*', 'a negative, said kindly: *can be a bit stubborn at times*'] },
      { type: 'folds', anchor: 'xl-speak', kicker: 'Speak', title: 'Practise aloud', intro: 'Record yourself. Use at least **three** words and **one** soft frame from this lesson, and prove each quality with an example.',
        items: [
          { icon: 'mic', title: 'A person who helps others', sub: 'Part 2 and Part 3', blocks: [
            { type: 'speak', id: 'ieb2w6d102-sp1', part: 2, topic: 'Describe a person you know who is very good at helping others.', say: ['who this person is', 'how you know them', 'what they do to help other people'], explain: 'why you think they are so good at helping others.' },
            { type: 'speak', id: 'ieb2w6d102-sp2', part: 3, topic: 'Personality', questions: [
              { q: 'What qualities make someone a good friend?', hint: 'I’d say the most important quality is … because …' },
              { q: 'Do you think our personality comes more from our parents or from our experiences?', hint: 'Partly …, but I think experience matters more, because …' },
              { q: 'Which personal qualities do employers look for today?', hint: 'reliability, … the ability to stay calm under pressure' },
              { q: 'Is it better to be outgoing or reserved at work?', hint: 'It depends on the job. For example, …' }] }] },
          { icon: 'people', title: 'Part 1: friends and family', sub: 'Short answers with a reason', blocks: [
            { type: 'speak', id: 'ieb2w6d102-sp3', part: 1, topic: 'Friends and family', questions: [
              { q: 'Who are you most similar to in your family?', hint: 'Probably my …: we’re both quite …' },
              { q: 'What kind of people do you like to spend time with?', hint: 'People who are … and have a great sense of humour.' },
              { q: 'Has your personality changed since you were a child?', hint: 'I used to be quite shy, but now …' }] }] }] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: '*stubborn* is the positive word, and *determined* is the negative one.', answer: false, why: 'The other way round: *determined* (+), *stubborn* (−).' },
          { s: '*She isn’t the most patient person* is a polite way to say she is impatient.', answer: true, why: '*not the most* + a positive word' },
          { s: 'A *sensible* person understands other people’s feelings.', answer: false, why: 'That is *sensitive*. *Sensible* = practical.' },
          { s: 'The noun of *generous* is *generosity*.', answer: true, why: 'Also *curious → curiosity*.' },
          { s: 'Idioms like *a heart of gold* are good in a Task 2 essay.', answer: false, why: 'Use them in Speaking, and only one or two.' }] },
      { type: 'recap', title: 'Remember',
        items: ['Replace *nice* with a precise word: *considerate, supportive, down-to-earth, reliable*.', 'Choose the side: *determined* (+) or *stubborn* (−), *confident* or *arrogant*.', 'Say a negative kindly: *She can be a bit … at times*, *He isn’t the most … person*.', 'Name the quality, prove it with an example, then say *What I admire most is her* + noun.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '2', minutes: 50, tone: 'green', art: 'research',
    title: 'People: personality', subtitle: 'considerate, reliable, determined …',
    outcome: 'Describe someone’s personality precisely and kindly, and prove each quality with an example.',
    activities: [
      { id: 'study', short: 'Lesson', minutes: 50, grouping: 'Alone', title: 'People: personality', goal: 'Read each part and do the exercise after it.', blocks: [{ type: 'text', title: 'Lesson', text: 'People: personality.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
