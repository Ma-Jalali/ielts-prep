/* Cambridge IELTS 21 · Listening · Test 2.
   Source: Cambridge IELTS 21 Academic (Cambridge University Press & Assessment), Test 2, Listening; answers checked against
   the book's answer key. Recordings stream from Supabase Storage (bucket ielts-audio, folder cambridge-21): Google Drive blocked the copies there. Ids are the keys of students' saved work: never rename them.
   Key notes: 11&12, 13&14, 21&22, 23&24, 25&26 are IN EITHER ORDER (ieMulti). Dates 1 and 6: the key's longer forms
   ("the 13th of January") are over the two-word limit, so only the forms of up to two words are listed. */
window.DEC15_LESSON = {
  id: 'ieb2w1d2002', week: 1, day: 2002, sheet: true, illus: 'headset',
  title: 'Cambridge IELTS 21 · Test 2',
  duration: 'About 30 minutes',
  journey: 'A full Listening test from Cambridge IELTS 21: four parts and 40 questions. One-day college classes, walks and a coal mine, feedback on a food science course, and the cruise ship industry.',
  finish: { title: 'Next', text: 'Test 3' },
  sections: [{
    id: 'test', number: '01', minutes: 30, tone: 'teal', art: 'listening',
    title: 'Questions 1–40', subtitle: 'Four parts · 40 questions',
    outcome: 'Take the whole test under exam conditions, then check your answers and read the scripts.',
    activities: [{
      id: 'test', short: 'The test', minutes: 30, grouping: 'Alone',
      title: 'Listening Test 2', goal: 'Open each part in turn, read the questions, then play the recording and answer as you listen.',
      blocks: [{
        type: 'ieExam', id: 'ieb2w1d2002-exam', book: 'Cambridge IELTS 21', test: 2, skill: 'listening', minutes: 30,
        tabs: [
          { label: 'Part 1', topic: 'One-day classes at Steynford College', note: 'A woman phones a college to ask about one-day classes.',
            audios: [
              { title: 'Questions 1–10', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T2P1.mp3' }
            ],
            blocks: [
              { type: 'ieTable', id: 'ieb2w1d2002-q1', from: 1,
                instruction: 'Complete the table below. Write **ONE WORD AND/OR A NUMBER** for each answer.',
                rule: 'ONE WORD AND/OR A NUMBER', max: 2,
                title: 'One-day classes at Steynford College',
                columns: ['Course', 'Date', 'Cost', 'Notes'],
                rows: [
                  ['Vietnamese food', '[[13 January|the 13th of January|13th of January|the 13th January|the 13 January|13th January|January 13|January 13th|13.01|13.1]]', '£59', 'It provides information on the use of herbs. There are no places at present.'],
                  ['Bread making', '20 March', '£[[48|forty-eight]]', 'There is also an extra charge for ingredients. Participants make white bread, sourdough and [[pizza]].'],
                  ['Face massage', '23 February', '£35', 'The teacher trained in [[India]]. Bring a [[mirror]].'],
                  ['Candle making', '[[6 April|the 6th of April|6th of April|the 6th April|the 6 April|6th April|April 6|April 6th|06.04|6.4]]', '£52', 'Only [[natural]] ingredients are used. The candles can be used as presents.'],
                  ['Silk painting', '18 May', '£[[67.50|sixty-seven fifty]]', 'Bring an apron or old [[shirt]].'],
                  ['DIY for beginners', '24 February', '£125', 'Learn how to: • use a drill, saw and [[hammer]] • put up a shelf.']
                ] }
            ] },
          { label: 'Part 2', topic: 'Walks near Melby', note: 'A speaker describes two walks in the region and the buildings at Melby Coal Mine.',
            audios: [
              { title: 'Questions 11–14', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T2P2.1.mp3' },
              { title: 'Questions 15–20', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T2P2.2.mp3' }
            ],
            blocks: [
              { type: 'ieMulti', id: 'ieb2w1d2002-q11', from: 11, pick: 2,
                instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which **TWO** pieces of advice are given about the Marsden Coastal Walk?',
                options: ['Stop for lunch in an ancient town.', 'Don’t miss the ruins of a certain building.', 'Catch a boat to the start of this walk.', 'Be careful of the steep and rocky paths.', 'Don’t worry about getting lost.'],
                answers: ['B', 'E'] },
              { type: 'ieMulti', id: 'ieb2w1d2002-q13', from: 13, pick: 2,
                instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which **TWO** things are said about the Melby Heritage Walk?',
                options: ['This walk is mostly downhill.', 'The paths can get busy during the day.', 'This is a circular walk.', 'A tower stands on the site of an older structure.', 'There are far-reaching views the whole way.'],
                answers: ['C', 'D'] },
              { type: 'ieMatch', id: 'ieb2w1d2002-q15', from: 15,
                instruction: 'Label the map below. Write the correct letter, **A–I**, next to Questions 15–20.',
                letters: 9, src: 'assets/lessons/c21/t2-l-map.jpg',
                alt: 'Map of Melby Coal Mine, with a compass (north at the top) and a key showing that dashed double lines are covered walkways. The site is a large rectangle. Top left (north-west corner): small square building B. Below B: a long building whose west end is the Engine house and whose east part is C. Below that, on the west side and running down to the south-west corner: tall narrow building A. Top middle, on the northern boundary: small L-shaped building D. Top right: large building H. In the middle: L-shaped building E. Right, below H: square building I. Bottom middle: the Main visitor centre, made up of (from west to east) F, G and the Ticket office. Bottom right: the Car park, with the entrance road leaving the site to the south. Covered walkways: from the Car park west to the Ticket office; from the Car park north to I; from the visitor centre north to E; and a Y-shaped walkway from F that splits to reach C and A.',
                items: [
                  { q: 'Exhibition', answer: 'F' },
                  { q: 'Baths', answer: 'B' },
                  { q: 'Tools', answer: 'D' },
                  { q: 'Vehicles', answer: 'A' },
                  { q: 'Ponies', answer: 'H' },
                  { q: 'Education centre', answer: 'E' }
                ] }
            ] },
          { label: 'Part 3', topic: 'Feedback on a food science course', note: 'Two students, Nadia and Fergus, give their tutor feedback on their course and talk about their project.',
            audios: [
              { title: 'Questions 21–26', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T2P3.1.mp3' },
              { title: 'Questions 27–30', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T2P3.2.mp3' }
            ],
            blocks: [
              { type: 'ieMulti', id: 'ieb2w1d2002-q21', from: 21, pick: 2,
                instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which **TWO** facts in the sessions on food safety were new information for Nadia and Fergus?',
                options: ['the amount of plastic in the ocean', 'the number of diseases caused by contaminated food', 'the amount of food that is wasted', 'the number of people who are obese', 'the result of treating animals with antibiotics'],
                answers: ['B', 'E'] },
              { type: 'ieMulti', id: 'ieb2w1d2002-q23', from: 23, pick: 2,
                instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which **TWO** features of a project aiming to prevent food fraud impressed Fergus?',
                options: ['the new technology it used', 'the publicity it received', 'the use of multiple tests on food items', 'the variety of dietary requirements included', 'the way information was made widely accessible'],
                answers: ['C', 'D'] },
              { type: 'ieMulti', id: 'ieb2w1d2002-q25', from: 25, pick: 2,
                instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which **TWO** topics do both students recommend should be included in the course?',
                options: ['sustainable fishing', 'targeted nutrition', 'global differences in consumption', 'sustainable agriculture', 'digital technology and food'],
                answers: ['A', 'C'] },
              { type: 'ieGap', id: 'ieb2w1d2002-q27', from: 27, layout: 'flow',
                instruction: 'Complete the flow-chart below. Choose **FOUR** answers from the box and write the correct letter, **A–F**, next to Questions 27–30.',
                title: 'Student project: developing a new food product',
                bank: ['This was challenging but enjoyable.', 'This led to some disagreement.', 'This was easy to decide on.', 'This was helped by the guidelines provided.', 'This seemed like an unnecessary stage.', 'This involved selecting a new ingredient.'],
                bankFirst: true,
                text: 'Initial aim [[C]]\nLiterature review [[D]]\nProduct development [[F]]\nProduct production [[A]]' }
            ] },
          { label: 'Part 4', topic: 'Challenges facing the cruise ship industry', note: 'A student gives a presentation on problems facing the cruise ship industry and how cruise lines are responding.',
            audios: [
              { title: 'Questions 31–40', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T2P4.mp3' }
            ],
            blocks: [
              { type: 'ieGap', id: 'ieb2w1d2002-q31', from: 31, layout: 'notes',
                instruction: 'Complete the notes below. Write **ONE WORD ONLY** for each answer.',
                rule: 'ONE WORD ONLY', max: 1,
                title: 'Challenges facing the cruise ship industry',
                text: [
                  '# Problems with overtourism',
                  '- [[Pollution]] is one of the worst problems.',
                  '- A tourist [[tax]] is being introduced in some cities to reduce numbers, e.g. Barcelona.',
                  '- Bruges: action was taken to limit day trips from the nearby port because the city was becoming a ‘theme park’ (e.g. many shops were only stocking [[chocolate]] and souvenirs).',
                  '- Dubrovnik: limits the number of tourists by managing the [[timing]] of cruise ship arrivals.',
                  '# Problems of perception',
                  '- Cruises are generally associated with the elderly.',
                  '- There is an assumption about the [[cost]] of cruises.',
                  '- People think there may be too many [[rules]].',
                  '# Solutions',
                  'Cruise lines are attracting younger customers by:',
                  '- becoming more sustainable e.g. using hybrid engines.',
                  '- having a wide range of activities e.g. boxing, [[diving]] and well-being programmes.',
                  '- offering a diverse selection of food including [[vegan]] options.',
                  '- providing reliable [[wifi|wi-fi]].',
                  '- improving marketing on social media with high quality [[videos]].'
                ].join('\n') }
            ] },
          { key: true, label: 'Answers & scripts', scripts: [
            { title: 'Part 1', text: `MAN: Hello, Steynford College external course registration, can I help you?

WOMAN: Yeah, I’m ringing to find out about one-day classes next year. I got a leaflet about them in the post but I lost it, and I understand some of the classes are filling up fast, so I might need to book quite soon if I want to go ahead.

MAN: Sure. Can you remember which one you were considering?

WOMAN: There were a few actually. I remember there was one on how to make Vietnamese food that sounded good. {{1}}I think that was on the ==13th of January==. It cost about 60 pounds.

MAN: Yes, you’re right about the date, but it’s 59 pounds actually. It’s a very popular class, and among other things the teacher explains how Vietnamese food includes lots of different herbs. I’m afraid that all the places are taken at present, but I can put you on the waiting list if you want?

WOMAN: No, that’s OK. I’m quite interested in the bread making class. That’s in March sometime, isn’t it?

MAN: Yeah, the 20th of March. Would you like to register for that?

WOMAN: I’m not sure. How much is it?

MAN: {{2}}The actual cost is ==£48== but then there’s an extra charge as well as that for the ingredients – I’m not sure how much that is, no more than twenty pounds I think.

WOMAN: So what sorts of things do they make in the class?

MAN: Oh, various types of bread; I think they make white bread and then they make sourdough, that seems to be very fashionable at present, and {{3}}they learn how to make ==pizza==, which is apparently really good.

WOMAN: Well I’d definitely be interested in that, but there were also a few other classes that sounded interesting. I think there was one on face massage? I’d love to learn how to do that.

MAN: Yeah, that’s on the 23rd of February and it costs just £35 for the day. The teacher’s great, the type of massage done is a traditional technique used in {{4}}==India== and she actually did her training there. The massage is meant to relax you and get rid of lines and wrinkles. You practise it on yourself so {{5}}you have to take a ==mirror== to the class, so you can see what you’re doing.

WOMAN: OK.

WOMAN: And I think there was a class in candle making?

MAN: {{6}}Yes that’s sometime in ==April==, I think. Let me check … yes, it’s on the ==6th==. It was on the 23rd of January but they had to change the date. It’s just £52. That’s a popular course too. I think one reason why people like it is because {{7}}the candles are all made out of ==natural== products. It’s filling up fast but there’s still a few places left.

WOMAN: Yes one of my friends did that class. She said the candles make really good presents. In fact she gave me one.

MAN: By the way, have you heard about the class on silk painting? That’s being held on the 18th of May. You learn how to create designs on silk fabric and colour them using special dyes. Apparently people can produce beautiful artworks that way, either to put on the wall as a picture or to use for something like a scarf. {{8}}It’s ==£67.50==, which is really good value I think – there’s a similar class I’ve seen that was £110.

WOMAN: That sounds interesting. Would I need to bring the silk?

MAN: No, the only thing is everyone has to bring something to protect their clothing, like an apron if you’ve got one, {{9}}or a ==shirt== that you don’t use any more, because the dye can really stain your clothes.

WOMAN: Right. Then the last class I was considering was a bit different, that was on DIY for beginners. I’d like to learn how to do household repairs. Are there any places left on that?

MAN: That’s on the 24th of February – yes, there are a few places. It’s a bit more expensive – it’s £125 – but it’s a very popular class. You learn how to use an electric drill and a saw.

WOMAN: Yeah, that would be really useful, and {{10}}I even need to learn how to use a ==hammer== because I always end up hitting my fingers.

MAN: Yes, you’ll do that too. And when you’ve learned how to use the basic tools, you do a practical job which is fixing a shelf to a wall.

WOMAN: Great. Just what I need to know. Right, well I’d like to enrol for that and also for …` },
            { title: 'Part 2', text: `Here is some information about history and nature walks in the region. They can be completed in less than a day and also be combined with a visit to Melby, a former coal mine now open to the public.

The Marsden Coastal Walk is suitable for all the family as there are no strenuous climbs. The route begins at Marsden harbour, where there are hourly ferries to and from the beautiful Hooker Island, a great place for fishing. The walk covers part of the coastal path trail. {{11}}==As there are clear signposts all along the way, you don’t even need to take a map with you==. At one point, the route goes inland slightly and passes a castle built in the 1400s near to a now-vanished market town. {{12}}==The castle’s now just a pile of stones but it’s a great place to take photos==, and fascinating information boards show what it once looked like. If you set off early, you can be back in time for midday.

The Melby Heritage Walk is a great place to take photos, especially of the night sky. At certain times of the year, people come here from far and wide. They climb to the top of the valley and take pictures of the stars. In the daytime, it’s completely different. As you hike through the dense woods in the valley bottom, the only things you’ll hear are the sound of your own footsteps. At the highest point, you can stop to take in the views, and those with lots of energy can climb {{13}}==the tower that’s situated where there was once a seventeenth century hunting lodge==. The route continues along the tops of the hills and {{14}}==brings you back down to the starting point== – the car park at Melby Coal Mine.

Melby Coal Mine has been open to the public for twenty years and has won awards for its visitor experience. Many of the buildings around the mine are still standing and have been converted into display areas.

Firstly, there’s an exhibition showing the history of the mine, with many original black and white photos. To see that, you go from the car park, via a covered walkway to the Main Visitor Centre. {{15}}==Go through the ticket office to an area where there are lockers to leave heavy bags in, and where you can borrow raincoats. Beyond that room is the exhibition==.

There’s a small bathhouse where miners used to wash after their shift underground. {{16}}==You can see that in the building directly to the north of the engine house==. The boiler has gone from there now, but there are lines of tin baths on the stone floor.

There’s a display of early mining tools from the days before mechanisation. {{17}}==You can find that in a small L-shaped building in the middle of the northern boundary of the site==. It’s incredible to think how miners were able to use hand implements to cut through rock.

The vehicle shed, where you can find wagons of different sizes, along with some of the hi-tech cutting machines that were in use until the mine closed, is {{18}}==in the southwest corner of the site, and can be accessed via a covered walkway==.

{{19}}==There is a field with ponies, which are always popular with children, on the north-eastern boundary of the site==, not approached via a covered walkway.

The other building to mention is the education centre. This is where school groups go when they visit the mine, but it’s also accessible to the public as it contains a library and small gift shop. {{20}}==The centre is connected to the ticket office via a short section of covered walkway==.` },
            { title: 'Part 3', text: `TUTOR: Thanks for coming along, Nadia and Fergus. So this is a chance for you to give us some feedback about different aspects of your course. What would you like to begin with?

NADIA: I’ve enjoyed the sessions on food safety. There was some information there that I found really surprising, although some was stuff I knew already, like the rise in rates of obesity.

FERGUS: Yeah, that’s been in the news a lot. {{21}}==But I hadn’t realised that unsafe food causes more than 200 different diseases==.

NADIA: ==No, I’d no idea== it was that many. And speaking of diseases, I knew resistance to antibiotics is on the increase, but I didn’t know why…

FERGUS: …that {{22}}==it’s partly because when animals are treated with antibiotics then consumed by humans, the antibiotics get into the food chain. I had no idea about that either==.

NADIA: Then the sessions provided a lot of information about plastic pollution from food packaging in the ocean, but I think that most of us were already aware of that.

FERGUS: Yeah. But I thought we could have done more on how much food is thrown away unnecessarily through fear of it being out of date, that was only mentioned in passing.

TUTOR: OK, I’ll bear that in mind. What did you think about the sessions from visiting lecturers, Fergus?

FERGUS: For me the most interesting one was about that project to prevent companies giving incorrect information to consumers about food.

TUTOR: Ah, food fraud, yes.

FERGUS: {{23}}==I thought it was really good to address a problem that’s faced by so many different groups – people with special religious rules, as well as vegetarians and vegans==.

NADIA: And those with allergies.

FERGUS: Yeah. And another thing, we’ve had effective ways of analysing DNA for some time now and these can easily be applied to analysing food. But {{24}}==what the researchers succeeded in doing was to ensure that these tests were carried out at different stages in the food’s journey== from the producer to the consumer.

NADIA: So they knew that the food actually came from the place it was supposed to, and had the ingredients it was meant to.

FERGUS: Exactly. So customers can be confident about what they buy.

NADIA: And the researchers had a good system for publicising their findings too.

FERGUS: Well, I thought there were some problems with that, actually.

TUTOR: OK. And do you have any recommendations for new topics that we could include in the course?

NADIA: Well, I’m interested in how crop yields can be increased without damaging the environment.

FERGUS: But we’ve already done quite a bit on that – but not so much on the {{25}}==seafood industry, where stocks are in danger of being overexploited as a food source unless we can find ways of keeping stocks up==.

NADIA: ==Yes, that’d be a good topic==. And I’m interested in the idea of a personalised approach to diet, now we have the technology to analyse exactly what individuals need.

FERGUS: That sounds more like a medical topic than food science.

NADIA: OK. {{26}}==What about sessions on the variety of food and eating habits around the world? That’s very relevant nowadays==.

FERGUS: ==Yes, I think the whole class would be interested in that==.

NADIA: Then there’s technological stuff, things like 3D printing of food and smart packaging.

FERGUS: Mmm – maybe too specialist.

TUTOR: Now, I’m particularly interested in your project – the one where you developed a new food product. So talk me through the stages… first you had to decide on your initial aim.

FERGUS: We decided we wanted to create something people could eat on the go rather than in a restaurant.

NADIA: Yeah so we chose falafel, which was originally a Middle Eastern snack.

FERGUS: {{27}}==We made up our minds about that pretty quickly==. I know some students found it a lot harder to choose, and wasted a lot of time.

NADIA: Then we had to do the literature review. We hadn’t done one of these before so, {{28}}==the handout with advice for the project was very useful here==.

FERGUS: ==Yes, especially the advice on how to present the information==. Then product development, actually deciding what we’d use to make the falafel, and for me the interesting thing about that was that {{29}}==we wanted it to be something a bit different from an ordinary falafel==.

NADIA: ==We really made the right choice when we finally decided to use jackfruit==, even though it wasn’t something that either of us had ever tasted before.

FERGUS: Yeah, like the name tells you, it’s a fruit but actually it’s really good in savoury dishes. The product production, working out how to make the falafel, was harder than I expected because I’d never made them before.

NADIA: It was mostly trial and error. We started off with the basic recipe and then experimented and when it went wrong…

FERGUS: …which it did a lot of the time…

NADIA: …{{30}}==we just moved on and kept adapting it and in the end it turned out fine and we had a lot of fun==.

FERGUS: We did!

TUTOR: Thank you. Well, your project was a very good ….` },
            { title: 'Part 4', text: `For my presentation today I’m going to talk about some of the issues facing the cruise ship industry and then some ways these can be addressed. The cruise ship industry has partly been responsible for the effects of overtourism in recent decades. Overtourism occurs in places where excessive numbers of tourists cause significant problems. {{31}}==Pollution==, for example, is among the greatest threats to many popular tourist destinations.

Of course, for many places it’s a difficult balance to achieve. They want to promote their city or island as a desirable tourist destination, but at the same time, are unable to cope with thousands of cruise ship passengers on a daily basis. The trouble is, excessive tourism is destroying the beauty spots and places of interest that people come to visit. Several cities, such as Barcelona, have responded by {{32}}imposing a ==tax== which all visitors to the city from cruise ships have to pay. But as it’s only a couple of euros, many green campaigners think it won’t deter enough people to make any difference.

Bruges is another city which became impossible to navigate at times because of the huge numbers of cruise passengers arriving on day trips from the port of Zeebrugge. The city was becoming like a ‘theme park’, with shops only catering for tourists, {{33}}selling ==chocolate==, which Belgium is famous for, and other souvenirs. The local council took action to limit cruise passengers to a more manageable level.

Dubrovnik had to limit the numbers of cruise ships after it became extremely popular as a cruise ship destination when it featured in a hugely successful TV series. What it does now is {{34}}control the ==timing== of all cruise ship entries to the city’s port. However, many people feel this measure does not go far enough.

Cruise ships may be unpopular in some of their destinations but they also have an image problem. They’ve always been perceived as a safe holiday for the elderly, with not much on offer for families or young couples. {{35}}A recent survey showed that ==cost== is also a major factor in putting younger groups off going on a cruise. But what they don’t realise is that compared to other types of package holidays, cruises can actually be good value, as all activities and drinks are often included. And another perception is that {{36}}cruises have lots of ==rules== about what to wear and how to behave. But these days, most cruises are no longer very formal and behind the times.

So what solutions are there for cruise lines to overcome some of these problems? How can they appeal to younger customers? Well one selling point is that cruise ships are becoming more sustainable. New ships are built with hybrid engines with large batteries which means ships do not have to keep their engines running while docked.

Cruise lines are also designing ships specially for those in the age range of 21 to 45. The décor in these feels contemporary and there are a range of activities on board that you wouldn’t find on a more traditional cruise. There’s even a boxing ring on one ship, and {{37}}most offer ==diving== expeditions. But there’s also a huge focus on well-being with a variety of sessions of different kinds.

Food is always a very important part of any cruise and cruise ships have had to radically update their menus to suit the tastes of their younger customers. {{38}}==Vegan== dishes are standard, for example. The restaurants on board have also gone paperless with menus available on screen.

Unlike older generations who went on cruises largely to get away from everything, younger people expect to be able to keep in touch with friends and family. Many people going on longer cruises also spend time working, so {{39}}companies have to guarantee ==wifi== that can be relied upon at all times.

My grandparents used to love looking through cruise brochures, even when they weren’t planning on going on a cruise. Until very recently TV ads for cruises always felt dated and aimed at retirees. Cruise lines have been slow to adopt the power of social media but that’s all changing. {{40}}Leading cruise lines now employ top agencies to produce first rate ==videos== for social media channels.

It will be interesting to see whether …` }
          ] }
        ]
      }]
    }]
  }],
  extras: [],
  glossary: []
};
