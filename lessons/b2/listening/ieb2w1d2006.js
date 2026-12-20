/* Cambridge IELTS 20 · Listening · Test 2.
   Source: Cambridge IELTS 20 Academic (Cambridge University Press & Assessment), Test 2, Listening; answers checked against
   the book's answer key. Recordings stay in Google Drive and stream through the ielts-audio relay (each file id is listed in public.ielts_audio), as in the exercises. Ids are the keys of students' saved work: never rename them.
   Notes: Part 1 is printed as notes, so it is an ieGap 'notes' block; the source's rubric says "Complete the table below"
   (a misprint), and its "va (1)" is read as "a (1)" (answer: break). The source's Part 3 script leaves out the talk about
   health and economies (Questions 22 and 23); the key tab says so at that point, with the markers {{22}} and {{23}}.
   It also seems to leave out a line about crime before "Things like theft and robbery" (marked […]), and it gives
   "I’m not sure how far they’ve got with it. Um, I’ll check." to Rosie; it is given to Colin here, since Question 30 says
   Colin is uncertain (so "Right. So, it looks as if …" becomes Rosie’s).
   Scripts: the source is a rough transcript; obvious slips were corrected (e.g. "Abbottz", "Oatley", "fourthcoming",
   "It was also general" → "It was all so general", a sentence split in two in Part 4). */
window.DEC15_LESSON = {
  id: 'ieb2w1d2006', week: 1, day: 2006, sheet: true, illus: 'headset',
  title: 'Cambridge IELTS 20 · Test 2',
  duration: 'About 30 minutes',
  journey: 'A full Listening test from Cambridge IELTS 20: four parts and 40 questions. Council support for carers, a town’s volunteer scheme, choosing a human geography topic, and how food trends develop.',
  finish: { title: 'Next', text: 'Test 7' },
  sections: [{
    id: 'test', number: '01', minutes: 30, tone: 'teal', art: 'listening',
    title: 'Questions 1–40', subtitle: 'Four parts · 40 questions',
    outcome: 'Take the whole test under exam conditions, then check your answers and read the scripts.',
    activities: [{
      id: 'test', short: 'The test', minutes: 30, grouping: 'Alone',
      title: 'Listening Test 2', goal: 'Open each part in turn, read the questions, then play the recording and answer as you listen.',
      blocks: [{
        type: 'ieExam', id: 'ieb2w1d2006-exam', book: 'Cambridge IELTS 20', test: 2, skill: 'listening', minutes: 30,
        tabs: [
          { label: 'Part 1', topic: 'Support for carers', note: 'A woman who looks after her elderly mother talks to a friend about the support the local council can offer.',
            audios: [
              { title: 'Questions 1–10', src: 'https://drive.google.com/file/d/1a3zJD9vmsHvzvRx9YTuRUZjCGOqGUUIx/view' }
            ],
            blocks: [
              { type: 'ieGap', id: 'ieb2w1d2006-q1', from: 1, layout: 'notes',
                instruction: 'Complete the notes below. Write **ONE WORD AND/OR A NUMBER** for each answer.',
                rule: 'ONE WORD AND/OR A NUMBER', max: 2,
                text: `Local councils can arrange practical support to help those caring for elderly people at home.
This can give the carer:
- time for other responsibilities
- a [[break]]
# Assessment of mother’s needs
This may include discussion of:
- how much [[time]] the caring involves
- what types of tasks are involved, e.g.
– help with dressing
– helping her have a [[shower]]
– shopping
– helping with meals
– dealing with [[money]]
- any aspects of caring that are especially difficult, e.g.
– loss of [[memory]]
– [[lifting]] her
– preventing a [[fall]]
# Types of support that may be offered to carers
- transport costs, e.g. cost of a [[taxi]]
- car-related costs, e.g. fuel and [[insurance]]
- help with housework
- help to reduce [[stress]]` }
            ] },
          { label: 'Part 2', topic: 'Volunteering in Elmley', note: 'The organiser of a town council’s volunteer scheme talks to new volunteers about their activities and the festivals.',
            audios: [
              { title: 'Questions 11–20', src: 'https://drive.google.com/file/d/1f1NgxQNsk6oUeLrh_WJAbRoiKvDkjg04/view' }
            ],
            blocks: [
              { type: 'ieMatch', id: 'ieb2w1d2006-q11', from: 11, title: 'Activities',
                instruction: 'What is the role of the volunteers in each of the following activities? Choose **SIX** answers from the box and write the correct letter, **A–I**, next to Questions 11–16.',
                boxTitle: 'Roles of the volunteers',
                options: ['providing entertainment', 'providing publicity about a council service', 'contacting local businesses', 'giving advice to visitors', 'collecting feedback on events', 'selling tickets', 'introducing guest speakers at an event', 'encouraging cooperation between local organisations', 'helping people find their seats'],
                items: [
                  { q: 'walking around the town centre', answer: 'D' },
                  { q: 'helping at concerts', answer: 'I' },
                  { q: 'getting involved with community groups', answer: 'H' },
                  { q: 'helping with a magazine', answer: 'E' },
                  { q: 'participating at lunches for retired people', answer: 'A' },
                  { q: 'helping with the website', answer: 'B' }
                ] },
              { type: 'ieChoice', id: 'ieb2w1d2006-q17', from: 17,
                instruction: 'Choose the correct letter, **A**, **B** or **C**.',
                items: [
                  { q: 'Which event requires the largest number of volunteers?',
                    options: ['the music festival', 'the science festival', 'the book festival'], answer: 'B' },
                  { q: 'What is the most important requirement for volunteers at the festivals?',
                    options: ['interpersonal skills', 'personal interest in the event', 'flexibility'], answer: 'A' },
                  { q: 'New volunteers will start working in the week beginning',
                    options: ['2 September.', '9 September.', '23 September.'], answer: 'B' },
                  { q: 'What is the next annual event for volunteers?',
                    options: ['a boat trip', 'a barbecue', 'a party'], answer: 'A' }
                ] }
            ] },
          { label: 'Part 3', topic: 'Choosing a human geography topic', note: 'Two students, Rosie and Colin, discuss aspects of human geography to choose a topic for their assignment.',
            audios: [
              { title: 'Questions 21–30', src: 'https://drive.google.com/file/d/1A3NaffLKDEioI-xu1m92RBq8VbGVZT97/view' }
            ],
            blocks: [
              { type: 'ieMatch', id: 'ieb2w1d2006-q21', from: 21, title: 'Aspects of human geography',
                instruction: 'What is Rosie and Colin’s opinion about each of the following aspects of human geography? Choose **FIVE** answers from the box and write the correct letter, **A–G**, next to Questions 21–25.',
                boxTitle: 'Opinions',
                options: ['The information given about this was too vague.', 'This may not be relevant to their course.', 'This will involve only a small number of statistics.', 'It will be easy to find facts about this.', 'The facts about this may not be reliable.', 'No useful research has been done on this.', 'The information provided about this was interesting.'],
                items: [
                  { q: 'Population', answer: 'B' },
                  { q: 'Health', answer: 'G' },
                  { q: 'Economies', answer: 'B' },
                  { q: 'Culture', answer: 'A' },
                  { q: 'Poverty', answer: 'E' }
                ] },
              { type: 'ieChoice', id: 'ieb2w1d2006-q26', from: 26,
                instruction: 'Choose the correct letter, **A**, **B** or **C**.',
                items: [
                  { q: 'Rosie says that in her own city the main problem is',
                    options: ['crime.', 'housing.', 'unemployment.'], answer: 'C' },
                  { q: 'What recent additions to the outskirts of their cities are both students happy about?',
                    options: ['conference centres', 'sports centres', 'retail centres'], answer: 'A' },
                  { q: 'The students agree that developing disused industrial sites may',
                    options: ['have unexpected costs.', 'damage the urban environment.', 'destroy valuable historical buildings.'], answer: 'A' },
                  { q: 'The students will mention Masdar City as an example of an attempt to achieve',
                    options: ['daily collections for waste recycling.', 'sustainable energy use.', 'free transport for everyone.'], answer: 'B' },
                  { q: 'When discussing the Eco town of Greenhill Abbots, Colin is uncertain about',
                    options: ['what its objectives were.', 'why there was opposition to it.', 'how much of it has actually been built.'], answer: 'C' }
                ] }
            ] },
          { label: 'Part 4', topic: 'Developing food trends', note: 'A lecturer talks about how food trends develop, some successful marketing campaigns and the ethical concerns they raise.',
            audios: [
              { title: 'Questions 31–40', src: 'https://drive.google.com/file/d/1K0mp8FC-8ByZzsYUXkdx3kCZEwY9LJfm/view' }
            ],
            blocks: [
              { type: 'ieGap', id: 'ieb2w1d2006-q31', from: 31, layout: 'notes',
                instruction: 'Complete the notes below. Write **ONE WORD ONLY** for each answer.',
                rule: 'ONE WORD ONLY', max: 1,
                title: 'Developing food trends',
                text: `- The growth in interest in food fashions started with [[photos|photographs|pictures]] of food being shared on social media.
- The UK food industry is constantly developing products which are new or different.
- Influencers on social media become ‘ambassadors’ for a brand.
- Sales of [[vegan]] food brands have grown this way.
- Supermarkets track demand for ingredients on social media.
- Famous [[chefs|cooks]] are influential.
# Marketing campaigns
- The avocado:
– [[journalists|reporters]] were invited to visit growers in South Africa.
– Advertising focused on its [[health]] benefits.
- Oat milk:
– A Swedish brand’s media campaign received publicity by upsetting competitors.
– Promotion in the USA through [[coffee]] shops reduced the need for advertising.
– It appealed to consumers who are concerned about the [[environment]].
- Norwegian skrei:
– has helped strengthen the [[reputation]] of Norwegian seafood.
# Ethical concerns
- Quinoa:
– Its success led to an increase in its [[price|cost]].
– Overuse of resources resulted in poor quality [[soil]].` }
            ] },
          { key: true, label: 'Answers & scripts', scripts: [
            { title: 'Part 1', text: `CARER: I’m losing touch with my friends and colleagues.

FRIEND: We really miss you in the office. We were all so sorry you had to leave, but you must be relieved to have more time to look after your mother. How is she?

CARER: Well, she’s very cheerful, but she needs a lot of help.

FRIEND: Have you tried to get any support from the local council?

CARER: No, I didn’t know I could.

FRIEND: Yes, they offer different kinds of practical support. They realise that carers sometimes need time for all the other responsibilities they have, apart from the person they’re caring for, and {{1}}also that they sometimes need a ==break==.

CARER: Absolutely. OK. So, tell me more. How do I go about getting this support?

FRIEND: Well, you’d have to have an assessment of your mother’s needs. That means someone would come round and talk to you about the situation and what you need. So, for a start, {{2}}they’d want to know the amount of ==time== you spend looking after your mother every day.

CARER: OK.

FRIEND: Then, they’ll probably ask you what sorts of tasks you do for your mother during the day. Things like if she needs help with getting dressed, for example.

CARER: Right. I do help her with that. {{3}}And also, I help her get into the ==shower== in the morning.

FRIEND: Yes, that sort of thing. They’ll probably ask you if you do the shopping for her and help her at meal times, and {{4}}whether she can cope using ==money==.

CARER: Yes, that’s becoming a bit of a problem. She used to be very good at it, but not any more. {{5}}So recently I’ve noticed she’s started to have quite bad problems with her ==memory==. If I wasn’t there, I think she’d forget to eat, for example. And often she doesn’t seem quite sure what day it is.

FRIEND: Yes, tell them about that. And are there any physical difficulties you have caring for her? {{6}}==Lifting== her, for example.

CARER: Yes, she’s quite heavy and I’m afraid of hurting my back. I’d be in real trouble if that happened.

FRIEND: They can give you advice about that, {{7}}and also about how to avoid the possibility of your mum having a ==fall==.

CARER: Great. So, once they’ve done this assessment, if I’m eligible, what happens next?

FRIEND: Well, they might support you financially. So, they might help you with transport costs, {{8}}like if you have to get a ==taxi== to take your mother for an appointment, for example.

CARER: I usually drive her myself, actually. So, could I claim for the petrol?

FRIEND: You could. {{9}}And you can claim for the ==insurance==, too.

CARER: Oh, right.

FRIEND: And if you need help with the housework, they can arrange for someone to come along once or twice a week. And one other thing, I hope you don’t mind me saying this, but it’s important you look after yourself. {{10}}And it seems to me you’re under quite a bit of ==stress==.

CARER: I am. Yes.

FRIEND: Well, tell the council because they may be able to give you some advice on how to minimise it.

CARER: Really, though, actually, I feel so much better having talked to you. I’ll get in touch with the council straight away. Now, shall we go for coffee or …` },
            { title: 'Part 2', text: `I’m Steve Wayne Wright from Elmley Town Council and I organise the town’s volunteer scheme. I’m delighted you’re all interested in joining the scheme. Our volunteers help to create a sense of community among the many people who live in our historic town of Elmley, and make residents and visitors feel welcome at local events.

First I’ll mention just a few of the activities that volunteers carry out. One is to walk around on the town centre streets wearing our volunteer T-shirt. {{11}}==Tourists often ask how to get to a particular shop and they might also be grateful for recommendations about what to visit==.

The town holds a large number of concerts each year, and {{12}}==part of the volunteers’ role is to get everyone in the audience to the right place as smoothly as possible==. You’d be surprised how many people buy tickets then don’t check them and head for the wrong section of the hall.

Volunteers may get involved with community groups such as sports clubs or gardeners’ associations. {{13}}==Here the volunteers talk about how groups can help each other==. For instance, a writing group might want to travel to another town to hear a talk by a well-known author, but may not know that another club has a coach they could travel in.

The town produces a monthly magazine and anyone who lives in the town can send in articles. It’s free to residents and is paid for by local businesses. That’s the responsibility of the council’s advertising department. {{14}}==We depend on volunteers though to find out what people think of events they’ve attended== and any suggestions they have for the future. The volunteers then send a summary to the editors.

There are a number of clubs for retired people and every year the council arranges lunch for all the members. The volunteers welcome the guests, and when everyone’s sitting down and relaxing after the meal, {{15}}==some volunteers put on a show, usually around half an hour of songs and short plays==. The club members really welcome the chance to chat to the volunteers at these events.

The town council has a website, of course, and {{16}}==volunteers are asked to help by making sure residents know about it==. It’s updated every day with information about future activities and we want as many people as possible to use it.

On to some practical matters. As you probably know, the town arranges three major festivals every year and they all depend on a large number of volunteers. The book festival lasts three days and uses several venues which all need volunteers. More are needed for the music festival because that lasts a whole week, and {{17}}==even more help is required for the science festival==, even though it’s only two days long. It involves quite a lot of venues though.

It’s a good idea to help at the festival you’re most interested in because you can attend most of the events for free. We try to use volunteers who are flexible though, because some festival events are held outdoors and the weather may affect the size of the audience and even whether the event can take place. So there can be changes at short notice. {{18}}==What’s essential though is being able to get on well with other people== and also to deal with someone who’s behaving badly, as occasionally happens.

Our plan is to get you working in September after a week’s training starting on the 2nd. {{19}}So, we’ll be timetabling you for duties the following week, from the ==9th== onwards. Later, in the week beginning September 23rd, we’ll have a chat with each of you to find out how you feel about being a volunteer and what extra support you need.

As a thank you to the volunteers, we arrange an annual event. In recent years, we’ve had a party in the town hall, and last year a barbecue in Chamber Park. {{20}}Our forthcoming event is ==a trip along the canal== from here to Duehurst and back. It’s on Saturday, September the 28th, and if you’d like to attend, you can sign up once you start work.

Now, this is the volunteers’ T-shirt …` },
            { title: 'Part 3', text: `ROSIE: Colin, I’m really struggling to think of a topic for our human geography assignment.

COLIN: Me too, Rosie. I’ll tell you what, let’s think about the different aspects of human geography and see if we can narrow the topic down a bit to help us decide.

ROSIE: OK. So, one aspect is population. That would be all about population density and migration and so on. Lots of facts and statistics. Maybe a bit boring.

COLIN: {{21}}==I thought that had been taken off the syllabus for this year==.

ROSIE: Has it?

COLIN: I’m not sure, but it might be best to avoid it.

{{22}}{{23}}[The script in the source leaves out the part of the conversation about health (Question 22: G) and economies (Question 23: B). It comes here in the recording.]

ROSIE: OK. Maybe we could do something on culture. We had that lecture about culture and geography last week. I didn’t get much out of that. {{24}}==It was all so general and the lecturer didn’t give any useful examples==.

COLIN: Yeah, I hardly took any notes. It didn’t seem worth it.

ROSIE: Me neither.

COLIN: We could focus on poverty. That’s something that’s a global problem.

ROSIE: The trouble is Dr Lee was saying that {{25}}==you have to be careful with some of the figures relating to poverty. They’re sometimes deliberately manipulated==.

[…]

COLIN: Things like theft and robbery.

ROSIE: Yes, but where I come from, that’s linked to another more serious issue, {{26}}which is that ==a lot of people don’t have jobs==. That’s getting worse and worse. And we also still have quite a lot of people who are homeless, though that’s not quite so bad as it was.

COLIN: It would be nice to talk about some positive developments, like some of the new developments on the outskirts of cities.

ROSIE: Yeah, they’ve opened some massive new shopping centres outside my city.

COLIN: Yeah, the same with mine. But it’s meant a lot of the shops in the city centre are closing down. {{27}}But the outskirts are ideal for buildings that need a lot of space, ==like for conferences==. They’ve opened a couple of big ones.

ROSIE: Yes, we’ve got some, too. It’d be nicer to have more facilities for things like football, too, but that’s not happening where I live.

COLIN: Same in my area. We could include something about developing disused industrial sites. It seems like a good idea because you’re not doing any harm to the natural environment.

ROSIE: Yeah, but aren’t the buildings architecturally significant?

COLIN: Not really. And what people forget is that they often used quite dangerous materials, chemicals and things which haven’t been properly cleared away. So, the whole site has to be made safe.

ROSIE: {{28}}==That can’t be cheap. And I bet it’s often not budgeted for==.

COLIN: You’re right.

ROSIE: Have you read about Masdar City in Abu Dhabi?

COLIN: Yes. It was designed to be a green city, wasn’t it? {{29}}That might be a good example of a city which set out to ==depend entirely on renewable energy==.

ROSIE: Yes, we should say something about that. It was designed to be totally pedestrianised too, wasn’t it? With the transport underground.

COLIN: Yes. And they had big plans for recycling to reduce waste to the lowest possible level. But let’s stick to talking about power sources.

ROSIE: Then there’s that eco town in England, Greenhill Abbots. It set out to conform to the usual principles, sustainability and so on. A lot of people were against it at first. They said the plans were unrealistic.

COLIN: {{30}}==I’m not sure how far they’ve got with it==. Um, I’ll check.

ROSIE: Right. So, it looks as if we have a sort of plan and we can work …` },
            { title: 'Part 4', text: `{{31}}Interest in food fashions has risen rapidly since the birth of the smartphone, when people first began ==taking photos of their food== and instantly sharing them with their friends. The food industry in the UK in particular is obsessed with finding and exploiting the next big food trend. Marketeers aim to create a huge demand for a food item which was previously unknown or not needed.

One of the most effective ways of promoting a new food product is by using social media influencers as brand ambassadors in return for free samples. Many influencers will post content about a product, although there are influencers with hundreds of thousands of followers who can command large fees for their services. {{32}}Companies which sell ==vegan== produce were pioneers in being able to increase sales really quickly in this way.

For a food item to become really popular, it has to be readily available. So supermarkets have a role to play in creating a new food trend. They have dedicated teams closely following which new products or ingredients are trending on social media, {{33}}and are particularly interested in what ==well-known chefs== are putting on their menus.

I’d like to look at a few examples of marketing campaigns which were really successful in launching a new fashion trend. Starting in the 1990s with the avocado, a British PR company was hired to raise its profile and stimulate demand. {{34}}They paid for a group of ==journalists== to travel out to South Africa to meet avocado farmers. Articles written following this visit helped to educate the British public about the avocado, which at this time was certainly not the daily staple it’s since become. {{35}}Advertisements were designed to promote the avocado as a superfood rich in nutrients and therefore ==beneficial for health==. Avocados became hugely fashionable, and within a few years, UK avocado sales had grown from 13 million pounds annually to around 150 million, making it one of the most successful fresh produce campaigns in UK history.

Oat milk is a recent example of a new product which became fashionable very quickly. Now there are many brands available, but one company which had early success was the Swedish brand Oatly. They attracted a lot of attention with a media campaign which used provocation as a way of getting their message across effectively. The fact that this campaign aggravated competitors producing milk from dairy cows was seen as a plus, as it helped to make oat milk seem cool. {{36}}In the USA, the brand decided against a big retail launch in favour of ==getting the product into coffee chains==, which removed the need for a big advertising budget. This proved far more effective than offering samples in supermarkets.

Oat milk had an advantage over other alternative milk products such as almond milk. {{37}}Many consumers prefer it because it has ==less of an impact on the environment==. It requires significantly less water to produce than other alternative milk products and it also has a relatively low carbon footprint.

Norwegian skrei, a rarely available seasonal fish delicacy, otherwise known as Arctic cod, is now found on the menus of Michelin-starred restaurants throughout Europe. {{38}}The demand for skrei has been used by a food marketing agency to ==build the reputation== of Norway’s fisheries in general. Marketing surveys have shown that a significant number of shoppers now associate Norway with excellent seafood.

Food trends can be considered a good thing in some ways as they can benefit farmers and food producers enormously. The public can also be encouraged to buy things which are more sustainably produced. But ethical concerns have been raised about the effects a surge in demand can cause. Quinoa is a classic example. This plant is native to Peru, {{39}}and when demand peaked some years ago, ==the price soared==, making it unaffordable for local people. While the popularity of quinoa has benefited farmers financially, there have been other negative consequences. As demand grew, farmers began working the land all year round in order to produce more quinoa. {{40}}One issue has been that ==the fertility of the soil decreased dramatically==, which could potentially lead to desertification in some areas.

Another example would be the case of …` }
          ] }
        ]
      }]
    }]
  }],
  extras: [],
  glossary: []
};
