/* Cambridge IELTS 21 · Listening · Test 1.
   Source: Cambridge IELTS 21 Academic (Cambridge University Press & Assessment), Test 1, Listening; answers checked against
   the book's answer key. Recordings stream from Supabase Storage (bucket ielts-audio, folder cambridge-21): Google Drive blocked the copies there. Ids are the keys of students' saved work: never rename them.
   Notes: Questions 21&22 and 23&24 are "IN EITHER ORDER" in the key (ieMulti). The script marks Q21/22 twice and Q23/24
   three times; here {{21}} = long-term issues (D), {{22}} = global examples (B), {{23}} = many experts / different
   backgrounds (E), {{24}} = tracking systems and robotics (C). */
window.DEC15_LESSON = {
  id: 'ieb2w1d2001', week: 1, day: 2001, sheet: true, illus: 'headset',
  title: 'Cambridge IELTS 21 · Test 1',
  duration: 'About 30 minutes',
  journey: 'A full Listening test from Cambridge IELTS 21: four parts and 40 questions. A sailing club’s courses, training as a film makeup artist, ocean biodiversity and sources of rubber.',
  finish: { title: 'Next', text: 'Test 2' },
  sections: [{
    id: 'test', number: '01', minutes: 30, tone: 'teal', art: 'listening',
    title: 'Questions 1–40', subtitle: 'Four parts · 40 questions',
    outcome: 'Take the whole test under exam conditions, then check your answers and read the scripts.',
    activities: [{
      id: 'test', short: 'The test', minutes: 30, grouping: 'Alone',
      title: 'Listening Test 1', goal: 'Open each part in turn, read the questions, then play the recording and answer as you listen.',
      blocks: [{
        type: 'ieExam', id: 'ieb2w1d2001-exam', book: 'Cambridge IELTS 21', test: 1, skill: 'listening', minutes: 30,
        tabs: [
          { label: 'Part 1', topic: 'Oyster Bay Sailing Club', note: 'A man phones a sailing club to ask about sailing courses for beginners.',
            audios: [
              { title: 'Questions 1–6', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T1P1.1.mp3' },
              { title: 'Questions 7–10', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T1P1.2.mp3' }
            ],
            blocks: [
              { type: 'ieTable', id: 'ieb2w1d2001-q1', from: 1,
                instruction: 'Complete the table below. Write **ONE WORD AND/OR A NUMBER** for each answer.',
                rule: 'ONE WORD AND/OR A NUMBER', max: 2,
                title: 'Oyster Bay Sailing Club Courses',
                columns: ['Name of course', 'What you learn', 'Cost', 'Other information'],
                rows: [
                  ['Taster day', 'introduction to sailing', '£120 if booking one place', 'small groups (max [[10|ten]] people)'],
                  ['Level 1', 'basic theory e.g. understanding the [[weather]] and tides\nbasic sailing skills including [[safety]] information',
                    '£200\n[[discount]] available for club members\nall inclusive (plus a useful [[dictionary]])',
                    'a [[certificate]] at the end of the course for all participants']
                ] },
              { type: 'ieGap', id: 'ieb2w1d2001-q7', from: 7, layout: 'notes',
                instruction: 'Complete the notes below. Write **ONE WORD ONLY** for each answer.',
                rule: 'ONE WORD ONLY', max: 1,
                title: 'General information',
                text: `- Participants must be able to swim.
- Bring suitable clothing, a [[towel]] and toiletries (e.g. shampoo).
- There is a [[café|cafe]] at the club.
- Online training [[videos]] are recommended.
- [[Lockers]] are available for course participants.` }
            ] },
          { label: 'Part 2', topic: 'Working as a makeup trainee', note: 'A makeup artist talks on a film-making podcast about starting out as a makeup trainee.',
            audios: [
              { title: 'Questions 11–16', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T1P2.1.mp3' },
              { title: 'Questions 17–20', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T1P2.2.mp3' }
            ],
            blocks: [
              { type: 'ieChoice', id: 'ieb2w1d2001-q11', from: 11, title: 'Working as a makeup trainee',
                instruction: 'Choose the correct letter, **A**, **B** or **C**.',
                items: [
                  { q: 'What should trainees always expect to get when working on low budget short films?',
                    options: ['travel expenses', 'a minimum wage', 'meals'], answer: 'A' },
                  { q: 'According to the speaker, on big budget films trainees may get experience of',
                    options: ['makeup for special effects.', 'working with different ethnicities.', 'creating a variety of hair styles.'], answer: 'B' },
                  { q: 'The speaker says a problem for makeup artists is',
                    options: ['dealing with difficult directors.', 'being shouted at by their supervisor.', 'waiting around for hours doing nothing.'], answer: 'A' },
                  { q: 'How did the speaker feel when she met famous actors for the first time?',
                    options: ['very shy', 'very proud', 'very disappointed'], answer: 'A' },
                  { q: 'What advice does the speaker give about makeup kits?',
                    options: ['Always carry a basic kit with you.', 'Only buy the best products for a makeup kit.', 'Ask other makeup artists to check your kit.'], answer: 'A' },
                  { q: 'What advice does the speaker give about creating a portfolio?',
                    options: ['Keep print and digital photos.', 'Only include a small selection of photos.', 'Get permission to use photos.'], answer: 'C' }
                ] },
              { type: 'ieMatch', id: 'ieb2w1d2001-q17', from: 17, title: 'Duties',
                instruction: 'What ability is required for each of the following duties? Write the correct letter, **A**, **B**, or **C**, next to Questions 17–20.',
                options: ['being well-organised', 'being flexible', 'working quickly'],
                items: [
                  { q: 'Prepping an actor', answer: 'C' },
                  { q: 'Continuity', answer: 'A' },
                  { q: 'General', answer: 'B' },
                  { q: 'Applying makeup', answer: 'C' }
                ] }
            ] },
          { label: 'Part 3', topic: 'Ocean biodiversity', note: 'Two students, Phil and Lucy, talk about a lecture on ocean biodiversity and some resources for a seminar.',
            audios: [
              { title: 'Questions 21–24', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T1P3.1.mp3' },
              { title: 'Questions 25–30', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T1P3.2.mp3' }
            ],
            blocks: [
              { type: 'ieMulti', id: 'ieb2w1d2001-q21', from: 21, pick: 2,
                instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which TWO features of the lecture on ocean biodiversity had the greatest impact on the students?',
                options: ['the references to local problems', 'the broad focus of the examples', 'the practical suggestions for solutions', 'the type of issues discussed', 'the implications for government policy'],
                answers: ['B', 'D'] },
              { type: 'ieMulti', id: 'ieb2w1d2001-q23', from: 23, pick: 2,
                instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which TWO details about the research project particularly impressed the students?',
                options: ['the team’s previous successes', 'its wide geographical scale', 'the use of new technology', 'the extensive statistical evidence', 'the large range of specialists involved'],
                answers: ['C', 'E'] },
              { type: 'ieMatch', id: 'ieb2w1d2001-q25', from: 25, title: 'Resources',
                instruction: 'What is the students’ opinion of each of the following resources related to ocean biodiversity? Choose **SIX** answers from the box and write the correct letter, **A–H**, next to Questions 25–30.',
                boxTitle: 'Opinions',
                options: [
                  'This is aimed at a very specialist audience.',
                  'This is now rather outdated.',
                  'This was an effective description of a new danger.',
                  'This suggests possible ways to improve the situation.',
                  'This does not give a balanced account.',
                  'This is too predictable to be useful.',
                  'This gives insufficient evidence for its claims.',
                  'This gives a clear explanation of the problems.'
                ],
                items: [
                  { q: 'Article on invasive lionfish', answer: 'G' },
                  { q: 'Documentary on microplastics', answer: 'B' },
                  { q: 'Podcast on ocean pollution', answer: 'F' },
                  { q: 'Book on coastal ecosystems', answer: 'H' },
                  { q: 'Article on metal toxicity', answer: 'A' },
                  { q: 'Podcast on floating marine cities', answer: 'E' }
                ] }
            ] },
          { label: 'Part 4', topic: 'Sources of rubber', note: 'A lecture about natural and synthetic rubber and the search for new sources of rubber.',
            audios: [
              { title: 'Questions 31–40', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T1P4.mp3' }
            ],
            blocks: [
              { type: 'ieGap', id: 'ieb2w1d2001-q31', from: 31, layout: 'notes',
                instruction: 'Complete the notes below. Write **ONE WORD ONLY** for each answer.',
                rule: 'ONE WORD ONLY', max: 1,
                title: 'Sources of rubber',
                text: `Three resources which are essential for industrial civilisation
- [[metal|metals]]
- fossil fuels
- rubber
# Natural rubber
This mainly comes from the Pará rubber tree, now cultivated in South-East Asia.
The supply is limited because
- the growth of the tree is [[slow]].
- production cannot easily be adjusted because of increasing or decreasing [[demand]].
- the tree only grows near the [[equator]].
- extracting the latex (rubber) is labour-intensive
- it is very difficult to [[recycle]] rubber after production.
# New threats include
- lack of genetic diversity, leading to danger of disease caused by a [[fungus]].
- a shift to the cultivation of palm oil
- extreme [[weather]] events.
# Synthetic rubber
- may be used for engine parts and cooking utensils
- is less [[strong]] than natural rubber
- is unsuitable for many purposes e.g. the tyres of aircraft.
# An alternative source of natural rubber
- A wild flower (a type of dandelion) has rubber in its [[roots]].
- It can be grown in many locations and does not require good [[soil]].` }
            ] },
          { key: true, label: 'Answers & scripts', scripts: [
            { title: 'Part 1', text: `WOMAN: Hello, Oyster Bay Sailing Club. How can I help you?

MAN: Oh hi. I’d like to find out about sailing courses for beginners.

WOMAN: No problem. Is it for yourself?

MAN: Yes. I had a look online but I’m not sure which course would be best.

WOMAN: OK. Well you might be interested in our Taster Days?

MAN: Possibly.

WOMAN: So these are for people who’ve never sailed before – it’s basically an introduction to sailing to find out whether you enjoy it and want to carry on with it.

MAN: And how much is that?

WOMAN: It’s £120 for the day – but it’s reduced to £110 each if there are two of you.

MAN: No, it would just be me.

WOMAN: Oh that’s fine. You’d be in a small group, usually about eight people but {{1}}no more than ==ten== – and everyone’s always very friendly.

MAN: Uh huh. And are there any other suitable courses?

WOMAN: The other option is the Level 1 course. These are two-day weekend courses and we run those all year round.

MAN: OK. And what do you learn on that course?

WOMAN: This is a mix of theory and practical skills. So you learn about things like the {{2}}==weather==, which is obviously really important and also the tides, as well as learning basic sailing skills. You go out into the harbour in special training dinghies for beginners, two people in each dinghy and an instructor. He or she will make sure you understand everything you need to know about {{3}}==safety==.

MAN: It sounds like hard work!

WOMAN: Yes, but you’ll have a lot of fun too.

MAN: And the cost of that one is…?

WOMAN: £200. But it’s a bit cheaper if you decide to join the club. There’s a {{4}}==discount== for members.

MAN: Well, I’m not sure about that yet.

WOMAN: You’ve got plenty of time to decide.

MAN: And does the cost include everything?

WOMAN: Yes, everything’s included and you also get a really good {{5}}==dictionary== explaining all the sailing terminology. A lot of people struggle with this at first. It’s got lots of pictures, so I’m sure you’d find it really helpful. And on completion of the course you get a {{6}}==certificate==. Then you’re ready to move on to the Level 2 course.

MAN: Sounds good.

WOMAN: I think that’s all the info you need for now. Just a couple of general things. For example, it’s really important that you know how to swim.

MAN: Yes, I’m pretty confident in the water.

WOMAN: Great. The other thing I should tell you is that we provide wetsuits and life jackets but you need to bring swimming trunks and some old trainers.

MAN: {{7}}And a ==towel==?

WOMAN: Yes definitely. And you might want to bring your own toiletries, things like shampoo.

MAN: OK. What about food and drink? Do I need to bring that or is there a {{8}}==café== at the club?

WOMAN: Yes, you can get sandwiches, cakes and snacks there. The food’s pretty reasonable.

MAN: OK good. Well I think I’m interested in the Level 1 course. But I know absolutely nothing about sailing so is there anything I can do to prepare myself a bit?

WOMAN: I recommend you watch some {{9}}==videos== we use for training. They’re available online. I can send you the link. They’ll give you an idea of what to expect.

MAN: Perfect, thanks. That would be very helpful. Oh and just one other thing – I’ll be cycling to the club and will need somewhere to put valuables. I’m just wondering if there are {{10}}==lockers== for people to use?

WOMAN: Yes, there are plenty in the changing rooms.

MAN: Great. OK well could you book me onto…` },
            { title: 'Part 2', text: `MAN: Hello and welcome to the film making podcast. In this week’s episode, Claire Lemarre talks to us about how to become a makeup artist. Claire’s been working as a makeup artist in the film industry for over 20 years and has lots of useful advice about how to get started.

WOMAN: Thanks Ian. Well, before you can become a makeup artist on films you have to spend about 2 years working as a makeup trainee.

A good place to get your first job would be on a low budget short film. Of course, this means that you’ll be working for free. But it’s often worth it for the experience. {{11}}==Make sure your transport costs are covered== – and remember, there’s very unlikely to be any catering provided, so bring plenty of food.

If you’re lucky, you might start out on a big budget film where you’ll get the most useful experience. On productions like this, makeup and hair styling are separate departments – so you won’t need to bring your curling tongs! {{12}}==But you’re likely to get the opportunity to work with a range of age groups, as well as different ethnicities==. Doing makeup for special effects is highly specialised, so don’t expect to be offered any practical experience in that.

One problem with working in the makeup department is that it’s a high-pressure environment. There are very few times when you’ll be bored or have nothing to do. It can be stressful but you’ll see that the top makeup artists are very professional – {{13}}==even when they’re having to work with directors who are impatient, or unhappy== with the makeup artist’s work. Follow your supervisor’s lead and try to remain calm at all times.

I’ve worked with many very famous actors over the years. {{14}}==At first, I found it overwhelming and could hardly speak, I was so in awe==. That’s preferable, by the way, to becoming too excited and asking for selfies. Now meeting the talent is just a normal part of the job and to be honest most actors don’t look that special without all the makeup!

{{15}}==Every makeup trainee will need a makeup kit, which they’ll be expected to have with them at all times. Just the essentials== will do for the kinds of tasks you’ll be given – it won’t be anything complicated. It’s worth looking at what the other makeup artists have in their kits – but whatever you do, don’t borrow anything without asking first.

It’s very important to build your portfolio. You should take photos of all the work you do and ideally show the different stages of makeup application if you can. {{16}}==But remember you’ll need to get approval== from the makeup designer in charge of the department. As you’ll be sending your portfolio digitally, you won’t need to get photos printed.

WOMAN: So what does a makeup trainee actually do? You need to think about whether you’re the right kind of person to do the job and whether you’d enjoy it. So, to give you some idea, here are some of the things you might be required to do.

You may be asked to help prep an actor ready for makeup. Some actors will arrive having already cleansed and moisturized their skin. But sometimes you’ll need to step in and get this done {{17}}==without wasting any time==, otherwise the makeup artist will get behind schedule.

Trainees play a useful role in continuity. It will be your responsibility to take photos, log them digitally and print out a hard copy to put in each actor’s file. {{18}}==This information needs to be kept in good order== as a reshoot can mean replicating makeup months later.

General duties mean doing anything from getting the teas and coffees to putting on a wash. {{19}}==Having a positive attitude and being willing to do whatever is asked== of you will help you get your next film job.

You won’t be asked to apply makeup to any of the principal cast, only the extras. If there are dozens of extras involved {{20}}==you’ll need to keep up a swift pace and not spend too long on each person==. It takes quite a lot of confidence to be able to do this well.

OK now about terms and conditions….` },
            { title: 'Part 3', text: `PHIL: That lecture from the visiting speaker yesterday was good, wasn’t it?

LUCY: Yeah. I learned a lot from her about ocean biodiversity. I’ve already done some reading on it, and I did an assignment on some of the problems associated with it last year, but {{21}}==I especially liked the way her lecture focused on more long-term issues==.

PHIL: Yes, things that aren’t currently receiving widespread attention but are likely to be important in the future. That impressed me too. It wasn’t exactly a feel-good conclusion because it’s hard to see any real solution for a lot of the problems.

LUCY: No, though she did point to where policy changes could be made to protect our marine and coastal environments.

PHIL: Mm. But that’s just at a national level. {{22}}==The examples she gave were at a more global level==, and they really made it clear to me just how wide-ranging the threats to ocean biodiversity are.

LUCY: Yes, me too.

PHIL: The research project she described was impressive, wasn’t it? I’d have thought it was quite unusual to have {{23}}==so many experts working together==.

LUCY: ==Yeah, and from such different backgrounds. Must have been a really exciting team to work with==. I’d heard of a couple of them before – they were involved in research way back in 2009 warning about the dangers of ocean pollution.

PHIL: But now people are much more aware of that, aren’t they?

LUCY: I suppose so.

PHIL: Another thing about the research is that the team members came from all round the world. Though I suppose that’s not unusual nowadays, now everyone can work remotely.

LUCY: Right. I liked the way she didn’t bombard us with figures – I mean, they were available, but she focused more on the general points they indicated.

PHIL: Mm. {{24}}==And the description of improvements in systems used for tracking marine animals and things like robots were really interesting==.

LUCY: ==Yes, and her description of how robotics== can be used to investigate threats to biodiversity.

PHIL: Absolutely.

PHIL: While you’re here, can we talk about the list of resources we have to evaluate for the seminar tomorrow. I’ve had a look at them all, but it’s been a bit of a rush.

LUCY: Yeah. What did you think of that article on invasive lionfish? The one claiming they were expanding their habitat throughout the Mediterranean Sea.

PHIL: Well, the writer went on about how dangerous they were in environmental terms, which is probably true, but {{25}}==he didn’t really provide much information== to explain why.

LUCY: I know what you mean.

PHIL: I watched the documentary on microplastics, at least I started to, but then I found it was made ten years ago so I gave up.

LUCY: I watched to the end but you’re right, {{26}}==it was showing its age==. People had hardly heard of microplastics then, whereas now everyone knows about them and how dangerous they are.

PHIL: Yeah. Did you listen to the podcast on ocean pollution?

LUCY: Mm. I didn’t get anything out of it though. Most of it was stating the obvious.

PHIL: Yes, it mentioned pesticides and plastic and things, and it clearly made the point that they were a bad thing, but {{27}}==everybody knows that anyway==. Did you read that book on coastal ecosystems?

LUCY: The one by John Harper? Yes, I found it hard going at first, it went into a lot of detail about things like the effects of offshore windfarms and fish farms, but actually I ended up with a much better understanding of the issues.

PHIL: Yes, I agree and {{28}}==I thought it was a well-written summary of those==. And the diagrams helped a lot too.

LUCY: {{29}}==The article on metal toxicity was way above my head. I didn’t know anything about how metals from industrial emissions react in the ocean==… and I still don’t understand it.

PHIL: I gave up reading after the first chapter – I just couldn’t follow it.

LUCY: That podcast on floating marine cities was interesting, {{30}}==though it presented a rather one-sided picture==, I thought.

PHIL: Yes, it focused on how this would benefit people and ignored the effects on the environment.

LUCY: But anyway, shall we …` },
            { title: 'Part 4', text: `Much of the world now lives in an industrial civilisation. But this has only become possible because we have the necessary natural resources. There are three types of natural resource without which industry could not exist. {{31}}One of these is ==metal== – without that we’d have no machines and no transportation. Another is fossil fuels, which we need to power those machines. But there’s a third resource that’s essential to connect the different parts of a machine together with belts and pipes and shock absorbers, and that is rubber. It’s now used in over 40,000 products, from waterproof footwear to surgical gloves.

At present, we have two types of rubber in common use. One is natural rubber, which nearly all comes from the Pará rubber tree. This was originally native to Brazil, but is now cultivated on plantations in South-East Asia. Recently, however, concern’s been growing that supplies may soon be insufficient for the world’s needs. So what exactly is limiting the supply of natural rubber?

Well, for one thing, rubber trees don’t just spring up overnight. It can take eight to ten years for a tree to start producing rubber, so {{32}}cultivating them’s a ==slow== process. And this leads to another problem. With most crops, farmers don’t have to think very far ahead, so they can easily change what crop they produce, or how much of a crop they produce, if they find the {{33}}==demand== for that crop is rising or falling. But if you have to plant eight or ten years ahead, that’s much harder. And also the rubber tree’s very choosy about where it grows. It needs the right temperature, the right amount of rainfall, and the right altitude – not too high and not too low. The result is that it can’t be grown in the northern or southern parts of the globe, only around the {{34}}==equator==. Another problem is that the rubber is basically extracted in the same way as it’s been done for hundreds of years, and that’s by hand, by making small cuts in the trunk of the tree, and putting a little cup there to catch the latex, as the rubber is called. It’s very labour-intensive. And it’s not just the initial production that’s limiting supplies. With other resources such as water and glass, when we’ve finished using them we can {{35}}==recycle== them, but although this is also possible with rubber, it’s very difficult, so that also reduces the amount we have available.

And in the last few years, there have been new threats to the supply of natural rubber. One problem is linked to the fact that nearly all the rubber trees in South-East Asia are descended from just a small number of seeds brought from Brazil in the nineteenth century. This means that there’s very little genetic diversity among the trees, which in turn makes them very vulnerable to disease. The most dangerous threat is a {{36}}==fungus==, which destroyed large numbers of rubber trees in Brazil, and which could cause devastation to plantations worldwide. Another problem is that farmers in South-East Asia are increasingly turning to the cultivation of palm oil, which is easier and more profitable for them. And finally, in recent years South-East Asia, like other parts of the world, has been repeatedly hit by extreme types of {{37}}==weather==, and this looks likely to continue in the future.

However, as well as using natural rubber, it’s also possible to make rubber synthetically. This works very well for some purposes, for example, making engine parts, or silicone pots and pans used for cooking. But compared with natural rubber, it’s not anything like as {{38}}==strong==, and this means it can’t replace natural rubber in other products. For example, while a mixture of natural rubber and synthetic rubber works well in car tyres, only natural rubber can stand up to the extreme speeds of aircraft tyres during take-off and landing.

So for some time, scientists have been looking for alternative sources of natural rubber. One that’s been known about for some time seems initially to be a rather unlikely source. It’s a wild plant with yellow flowers that we normally regard as a weed when we see it in our gardens. But when it’s pulled up and its {{39}}==roots== cut open, they’re found to contain rubber.

Now, compared to the rubber tree, dandelions produce relatively small amounts of rubber, but unlike rubber trees, they’re very adaptable. They’ll grow in all sorts of places, and they don’t need rich {{40}}==soil==. So at present there are several projects underway investigating the possibility of using dandelions as a source of rubber.

Another possibility is a desert shrub grown in Mexico and Texas …` }
          ] }
        ]
      }]
    }]
  }],
  extras: [],
  glossary: []
};
