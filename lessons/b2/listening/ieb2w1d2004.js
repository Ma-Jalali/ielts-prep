/* Cambridge IELTS 21 · Listening · Test 4.
   Source: Cambridge IELTS 21 Academic (Cambridge University Press & Assessment), Test 4, Listening; answers checked against
   the book's answer key. Recordings stream from Supabase Storage (bucket ielts-audio, folder cambridge-21): Google Drive blocked the copies there. Ids are the keys of students' saved work: never rename them.
   The key accepts Questions 11–12 and 13–14 IN EITHER ORDER (ieMulti pairs). */
window.DEC15_LESSON = {
  id: 'ieb2w1d2004', week: 1, day: 2004, sheet: true, illus: 'headset',
  title: 'Cambridge IELTS 21 · Test 4',
  duration: 'About 30 minutes',
  journey: 'A full Listening test from Cambridge IELTS 21: four parts and 40 questions. A shopping survey, a business exhibition, houses of the future and music therapy for surgical patients.',
  finish: { title: 'Next', text: 'Practice tests' },
  sections: [{
    id: 'test', number: '01', minutes: 30, tone: 'teal', art: 'listening',
    title: 'Questions 1–40', subtitle: 'Four parts · 40 questions',
    outcome: 'Take the whole test under exam conditions, then check your answers and read the scripts.',
    activities: [{
      id: 'test', short: 'The test', minutes: 30, grouping: 'Alone',
      title: 'Listening Test 4', goal: 'Open each part in turn, read the questions, then play the recording and answer as you listen.',
      blocks: [{
        type: 'ieExam', id: 'ieb2w1d2004-exam', book: 'Cambridge IELTS 21', test: 4, skill: 'listening', minutes: 30,
        tabs: [
          { label: 'Part 1', topic: 'Survey about shopping in Broadbeach', note: 'A researcher asks a shopper questions for a survey about shopping in the town.',
            audios: [
              { title: 'Questions 1–10', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T4P1.mp3' }
            ],
            blocks: [
              { type: 'ieGap', id: 'ieb2w1d2004-q1', from: 1, layout: 'form', title: 'Survey about shopping in Broadbeach',
                instruction: 'Complete the form below. Write **ONE WORD ONLY** for each answer.', rule: 'ONE WORD ONLY', max: 1,
                text: `Name: Martyn [[Leigh]]
Today’s journey to Broadbeach town centre: used his [[motorbike]]
Purpose of today’s trip: has visited the [[hairdresser]]
looking for a new [[suit]]
collecting [[laptop]] (after repair)
Preferred day for shopping: [[Monday]]
# Opinions about shopping in the town centre
Finds the service in shops is excellent
Thinks there are too many places selling [[coffee]]
Would like more places to buy [[books]]
# Opinions about new out-of-town Shopping Centre
Likes the [[plants]] best
Believes the [[cinema]] is unnecessary` }
            ] },
          { label: 'Part 2', topic: 'Annual business exhibition', note: 'A podcast presenter talks about a business exhibition and its keynote speakers.',
            audios: [
              { title: 'Questions 11–14', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T4P2.1.mp3' },
              { title: 'Questions 15–20', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T4P2.2.mp3' }
            ],
            blocks: [
              { type: 'ieMulti', id: 'ieb2w1d2004-q11', from: 11, pick: 2, instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'In which TWO areas of the business exhibition did James Craig promote his company last year?',
                options: ['the Digital Marketing Centre', 'the TalkCon Zone', 'the Breakout area', 'the Business Village', 'the Business Connections Zone'],
                answers: ['C', 'E'] },
              { type: 'ieMulti', id: 'ieb2w1d2004-q13', from: 13, pick: 2, instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which TWO facts are given about discounts on popular brands available to exhibitors?',
                options: ['They are available to all members of exhibiting companies.', 'They can be used for both food and clothing.', 'They only apply if people spend at least £400.', 'They can be used by family members.', 'The percentage saved is always the same.'],
                answers: ['A', 'B'] },
              { type: 'ieMatch', id: 'ieb2w1d2004-q15', from: 15, title: 'Speakers',
                instruction: 'Which topic will each of the following speakers focus on? Choose **SIX** answers from the box and write the correct letter, **A–G**, next to Questions 15–20.',
                boxTitle: 'Topics',
                options: ['Supporting job seekers', 'Dealing with personal problems', 'Effects of an unexpectedly rapid expansion', 'A global range of business experiences', 'Coping with financial set-backs', 'Developing a company in response to changing markets', 'Combining business success with contributions to charities'],
                items: [
                  { q: 'Jim Clowrie', answer: 'C' },
                  { q: 'David France', answer: 'G' },
                  { q: 'Oliver Stanton', answer: 'D' },
                  { q: 'Francesca Heptonstall', answer: 'A' },
                  { q: 'Salman Khan', answer: 'F' },
                  { q: 'Annie Craven', answer: 'B' }
                ] }
            ] },
          { label: 'Part 3', topic: 'Houses of the future', note: 'Two students, Mia and Leo, plan a joint presentation on houses of the future.',
            audios: [
              { title: 'Questions 21–23', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T4P3.1.mp3' },
              { title: 'Questions 24–30', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T4P3.2.mp3' }
            ],
            blocks: [
              { type: 'ieChoice', id: 'ieb2w1d2004-q21', from: 21,
                instruction: 'Choose the correct letter, **A**, **B** or **C**.',
                title: 'Presentation on houses of the future',
                items: [
                  { q: 'Which aspect of their presentation are Mia and Leo both concerned about?', options: ['meeting the deadline', 'finding suitable examples', 'including original ideas'], answer: 'B' },
                  { q: 'The students decide to focus their assignment on housing for', options: ['family groups.', 'old people.', 'single people.'], answer: 'A' },
                  { q: 'The students agree that demand for accommodation in urban areas should be met by', options: ['repurposing offices and factories.', 'constructing tall buildings.', 'developing creative ideas for smaller homes.'], answer: 'B' }
                ] },
              { type: 'ieMatch', id: 'ieb2w1d2004-q24', from: 24, title: 'Developments',
                instruction: 'What opinion is given about each of the following developments? Choose **SEVEN** answers from the box and write the correct letter, **A–I**, next to Questions 24–30.',
                boxTitle: 'Opinions',
                options: ['This could cause unnecessary anxiety.', 'This would be especially beneficial for city residents.', 'This would be challenging for young people.', 'This would have environmental benefits.', 'This could encourage creativity.', 'This could lead to social problems.', 'This could enable retired people to share a project.', 'This would help some people but cause problems for others.', 'This would suit both existing and new members of a household.'],
                items: [
                  { q: 'use of roof space for gardens', answer: 'B' },
                  { q: 'shared working spaces', answer: 'E' },
                  { q: 'moveable internal walls', answer: 'I' },
                  { q: 'smart mirrors in bathrooms', answer: 'A' },
                  { q: 'bike sheds with charging points', answer: 'D' },
                  { q: 'restriction of cars to certain areas', answer: 'H' },
                  { q: 'communal vegetable plots', answer: 'G' }
                ] }
            ] },
          { label: 'Part 4', topic: 'Music therapy for surgical patients', note: 'A lecturer talks about research into music therapy for patients recovering from surgery.',
            audios: [
              { title: 'Questions 31–40', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T4P4.mp3' }
            ],
            blocks: [
              { type: 'ieGap', id: 'ieb2w1d2004-q31', from: 31, layout: 'notes', title: 'Music therapy for surgical patients',
                instruction: 'Complete the notes below. Write **ONE WORD ONLY** for each answer.', rule: 'ONE WORD ONLY', max: 1,
                text: `# Background
- Surgery impacts patients because they may experience discomfort or unwelcome changes to their [[routine]].
- Current post-surgical strategies focus mainly on pain relief.
# Recent research
- A study reviewed data from about 100 [[trials]] and found that listening to music
– improved hospital patients’ sense of wellbeing.
– reduced the length of their stay.
- The patients in the study all listened to music with a [[calming]] effect.
- The music was mostly played through music [[pillows]].
- Patients reported an absence or low levels of [[anxiety]].
- Medical records confirmed that patients who were played music in hospital needed less [[medication]] than those who weren’t played music.
- The best results were achieved when patients were played music while they were [[awake]].
- The study concluded that playing music was effective because it served as a [[distraction]].
- The researchers recommend playing either music or sounds from [[nature]] to all surgical patients.
- A future study will investigate the best [[volume]] for the music.` }
            ] },
          { key: true, label: 'Answers & scripts', scripts: [
            { title: 'Part 1', text: `WOMAN: Good morning. I’m doing a survey of shoppers in Broadbeach. Would you have a few minutes to spare to answer some questions?

MAN: Oh…erm…yes, I guess that would be ok.

WOMAN: Thank you very much. Everybody seems so busy today.

MAN: Well actually I don’t have loads of time, so…

WOMAN: Oh yes, of course. It really won’t take long. Could I start by taking your name please?

MAN: Martyn {{1}}==Leigh==. Martyn’s with a Y.

WOMAN: And is your family name spelt L-double-E?

MAN: It’s L-E-I-G-H.

WOMAN: Thank you. We don’t actually publish your name or details. It just makes it easier for me to identify people when I look at all the results at the end.

MAN: I see.

WOMAN: And can I ask, how did you get into town today?

MAN: Well, normally I catch the bus, but I’m on my {{2}}==motorbike== today because I’m going to work later.

WOMAN: And could you tell me what you’re doing this morning, I mean, the reason for your trip into town?

MAN: I’ve just been to the {{3}}==hairdresser==. You see, I have a job interview at the council in a few days.

WOMAN: Oh really! Well, good luck with that.

MAN: Thanks a lot. And now I’m on my way to buy a {{4}}==suit== that I can wear to the interview. I don’t actually own one at the moment!

WOMAN: OK. Is that everything you’re planning to do in town?

MAN: Yeah. Well, I’ve got to go and pick up my {{5}}==laptop==. It broke a couple of days ago so I took it to the shop to get it fixed. They had to order a spare part, but apparently it’s ready for collection now. I can’t wait to get it back.

WOMAN: I’m sure. I hate it when my technology breaks down. …One more thing, it’s Saturday today – is that when you like to do your shopping?

MAN: Well it’s more a question of when I’m free. If I’m free on a {{6}}==Monday==, that’s when I choose to come into town. The shops are less busy then, which I always prefer.

WOMAN: So, I’d like to ask you a few more questions to get your views about shopping in Broadbeach, if that’s ok.

MAN: Sure. What would you like to know specifically?

WOMAN: What would you say you like best about the shops here?

MAN: I’d probably say it’s the service you get wherever you go.

WOMAN: OK. And what do you think about the range of shops in Broadbeach?

MAN: Oh you can get almost anything you want here.

WOMAN: And what about recent changes? What do you like and dislike about them? For example, there are a lot of new {{7}}==coffee== shops now, are you enjoying them?

MAN: No, there are too many of them. It’s a shame as those places could be occupied by other kinds of shops.

WOMAN: What would you like to see instead?

MAN: Well, I think we have enough clothing shops. But there’s only one place that sells {{8}}==books== at the moment. It’d be nice to have a choice, you know.

WOMAN: Right. And have you been to the new shopping centre outside Broadbeach yet, Martyn?

MAN: Yes, once or twice. It’s not that far from where I live.

WOMAN: It’s a very modern-looking building, isn’t it?

MAN: Yes, and it’s lovely. The glass roof is certainly impressive. But my favourite thing is the {{9}}==plants== they’ve put around the building. They’re amazing, and so big already.

WOMAN: And what about the entertainment facilities? Have you used any of them yet? Like the new {{10}}==cinema==?

MAN: Nah, not yet. I can’t see any advantage in having it there because the one in town is actually bigger.

WOMAN: OK, well thank you so much for…` },
            { title: 'Part 2', text: `Hello and welcome to this podcast telling you about our annual business exhibition. This year, as always, it will be full of the very best speakers, features and innovations.

Let me start by reading some feedback from James Craig, who’s exhibited with us for the past two years. James says, ‘I’m director of a company called TalkCon, which is an office phone system. The first year we exhibited, we had a stand in the Business Village, where we made a lot of useful contacts. {{11}}==We also used the Breakout area where people could sit down and relax, and try out our products, and due to popular request we used that again last year==. {{12}}==Last year we also sponsored the innovative Business Connections Zone== where people could leave their contact details on a board to contact other companies, and that also effectively raised our corporate profile. We’re hoping that in the coming exhibition we’ll also have a presence in the Digital Marketing centre, which is clearly a key area for our company. And also maybe have our own Talkcon Zone, at some stage.’

The exhibition’s open from 8am to 11pm and there’s a range of special events for you to enjoy in the evening.

As well as a unique chance to publicise your company, businesses who exhibit with us can claim discounts on a number of popular brands, {{13}}==including major high street fashion and jewellery outlets, as well as grocery chains==. Discounts available range from 3.5% up to an amazing 15%, so you can save a lot of money. In fact, the average saving made by each exhibitor came to over £400! {{14}}==The scheme is available to every member of your organisation== so this is a benefit that really does have something for you all.

Now let me tell you about some of our keynote speakers for this year’s exhibition.

Jim Clowrie started off selling vegetables from a small plot, then opened a small café. Rather to his surprise this became a bit of a sensation, and {{15}}==in a remarkably short time he had opened an amazing 76 restaurants worldwide. He’ll be telling you how it all happened==, and how it changed his life.

David France will be giving an inspirational talk about how as a business-minded teenager he managed to set up his own company, and even to be the first person under 18 to get a business bank account. David’s company has gone from strength to strength but he isn’t just interested in making money – {{16}}==he also makes regular donations to organisations helping those in need== both in the UK and elsewhere in the world.

Oliver Stanton was born and educated in the UK, and then went to Malaysia where he set up a rubber-wood furniture business. He then built log houses in the mountains in Japan before moving to Hong Kong to set up a digital marketing business. After that he moved back to the UK with his wife Saiphin, and together they opened a Thai café. {{17}}==He’ll be telling you about what he discovered during his travels around the world about business practices== in different cultures.

Francesca Heptonstall is a broadcaster and businesswoman who’s known for her down-to-earth attitude. After winning a top job in a TV contest, she launched a number of online deal sites. Her main business interest is in technology, but {{18}}==she’s also passionate about helping people gain employment== and organises an annual jobs fair, so she’ll be concentrating on this in her talk.

Salman Khan is the Chief Executive of QBF Enterprises, and has turned around this business from a major publishing business to one of the UK’s largest digital marketing service providers. {{19}}==He’ll be talking about the need for flexibility to cope with new directions== in today’s business world.

Finally, Annie Craven is a consultant and coach who works with people to create lasting changes in their business and life. Her session will offer {{20}}==an interactive look at different obstacles in people’s own lives==, not just in business. She also looks at how you can overcome them, whether you’re starting out in business or at the top of your game.

Now let me…` },
            { title: 'Part 3', text: `MIA: You know that joint presentation we’ve got to do this semester, Leo?

LEO: On houses of the future?

MIA: That’s right. I’m a bit concerned – are we meant to come up with creative new suggestions for these houses?

LEO: I don’t think so. {{21}}==It’s more a matter of reporting and evaluating possible developments. But we mustn’t be too general, we’ve got to support our points by referring to specific cases. So that’ll need a lot of work.==

MIA: ==I’m afraid so==. When’s it got to be done by?

LEO: In about 6 weeks, so that’s not too much of a rush.

MIA: Good. We’d better decide now what type of housing we’re going to focus on.

LEO: How about housing for different generations living together?

MIA: We could do. Or accommodation for one person?

LEO: I think someone else is doing that. I was wondering about housing for the elderly? That’s likely to become more important.

MIA: Yeah that’s true. {{22}}==But I think your suggestion about intergenerational living might be more interesting – let’s go with that==.

LEO: OK. Now I think the future demand is mainly going to be for accommodation in urban areas. So one way of meeting that demand might be to use existing commercial buildings and adapt them to form accommodation…

MIA: … or come up with original ways of organising space so that people can live in smaller homes. But I think {{23}}==the solution is to design multi-storey apartment blocks==.

LEO: ==Building up rather than out, yes==.

MIA: Let’s think of some specific developments for houses of the future.

LEO: OK. How about increased use of roof space on high-rise buildings for gardens.

MIA: Yes. In fact {{24}}==it doesn’t have to be high-rise, you can do it on a one-storey building in a suburb, but it would greatly improve how you feel if you live in an urban high-rise==.

LEO: Especially if you don’t have a balcony.

MIA: Yes. I think homes of the future will all need access to a shared working space, somewhere in the same building or group of houses, where people can go and work instead of just having a laptop on the kitchen table.

LEO: Yes, so they aren’t having to travel to an office but can {{25}}==still interact with others. That’s often how new ideas get generated== – by chatting to someone from a different profession.

MIA: Yeah. I read about a type of design where the internal walls of an apartment are moveable, so the space can be adapted over time as people’s needs change.

LEO: Like when children leave school and start working but still continue to live with their parents for many years? Or when an elderly relative moves in with the family… {{26}}==it would mean they could still have their own space, specially designed for their needs==.

MIA: Yes. Have you heard about those smart bathroom mirrors which can monitor people’s health? They recognise signs of illness and contact a doctor automatically?

LEO: Hmm, not so sure they’re a good idea.

MIA: Nor am I. {{27}}==People might worry about conditions which aren’t serious at all==.

LEO: What about transport? Wouldn’t it be good if there were bike sheds with charging points, so people could store their electric bikes securely and charge them up at the same time.

MIA: Yes. {{28}}==That would encourage more people to cycle, instead of using their car==. Much better for the planet.

LEO: I read about one housing development where cars had to be left just outside it, so the centre was all a pedestrianised area. {{29}}==Great for families with children==.

MIA: ==Maybe. But what if you’re disabled or elderly, and can’t walk far? It wouldn’t be so good for people like that==.

LEO: No.

MIA: I saw a scheme for communal vegetable plots, where neighbours could decide what to grow together. {{30}}==That’d be a great way for older people to get to know one another==, especially if they’re no longer going out to work.

LEO: Yes, doing something together’s always more enjoyable, isn’t it? Do you think…` },
            { title: 'Part 4', text: `Today’s lecture is about studies that look at how music therapy can be used to help patients who undergo surgery. Now, most people undergo a surgical procedure at some point in their lives. And more than fifty-one million operations are performed annually in the USA. But there’s no escaping the fact that most patients feel uncomfortable following surgery. They may have difficulty mobilising, and even sitting up in bed can feel too much. They may also be negatively affected by having their {{31}}==routine== disturbed, you know, like if they can’t do the things they normally do, or have to devote a lot of time to appointments such as physiotherapy, to aid their recovery.

Currently, the main strategy for improving recovery is medication to control pain, and this can be administered to patients in the short, medium or longer term, depending on the extent of their surgery. But music is still not an everyday part of the post-surgical phase, despite a wealth of relevant studies supporting its potential in recovery.

Earlier this year, a research team set out to assess all the available evidence so that they could highlight the potential for music in surgical recovery. They identified nearly a hundred {{32}}==trials== involving a total of seven thousand patients who were played recorded music as part of their post-operative care. The researchers then looked at what impact the music had on the patients. They discovered that patients who had been played music reported feeling happier and more satisfied in the post-operative phase, and the length of their stay was shorter than for patients who had not listened to any music.

The researchers also explored the patients’ choice of music, and their findings showed that a wide variety of music styles was evident. However, a common factor was that the chosen music had a {{33}}==calming== quality. Some of the patients listened to music with headphones, but it was quiet enough not to prevent them from being able to communicate with nurses and other staff. More often though, the mode of delivery was by what are known as music {{34}}==pillows==. These broadcast sound that is only audible to the person lying on them. The research involved testing music before, during or after operations or a combination. Some patients listened to the music just once a day, while others had several episodes a day.

When asked to report their experience of listening to music, surgical patients said that either they had no feelings of {{35}}==anxiety== at any point, or those feelings were only slight. Patients who hadn’t listened to music, on the other hand, reported higher levels of dissatisfaction. This feedback from all of the patients was then cross-checked against their medical notes. And in every case, those who were given music to listen to didn’t need as much {{36}}==medication== to ease their pain as those patients who weren’t played music. The type of music, patient choice and timing, before, during or after the surgery didn’t make much difference. And it even worked when patients were played music under general anaesthetic, although the positive effects were greater when patients were {{37}}==awake==.

All the evidence suggests that music has a positive effect on post-operative patients, but it’s not entirely clear how or why this is the case. A lot of people listen to music in daily life as a way to relax and forget their problems, but the researchers came to the conclusion that it worked on patients by {{38}}==distraction==. I suppose it was something familiar and gave them something they could control.

The researchers say there is now sufficient research to demonstrate that music should be available to all patients undergoing operations. They say patients should be able to choose what they’d like to listen to, and if they prefer, recordings taken from {{39}}==nature== can be just as good as music. Surgical teams may prefer patients to listen to music before the procedure or as soon as they arrive back onto the ward. Clearly, there’s more to learn about this area, and the team now plan to focus their next research on the most appropriate {{40}}==volume== to play the music at. And I look forward to reading the results of their study.

It will be interesting to see …` }
          ] }
        ]
      }]
    }]
  }],
  extras: [],
  glossary: []
};
