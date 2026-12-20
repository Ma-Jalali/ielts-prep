/* Cambridge IELTS 19 · Listening · Test 2.
   Source: Cambridge IELTS 19 Academic (Cambridge University Press & Assessment), Test 2, Listening; answers checked against
   the book's answer key. Recordings stay in Google Drive and stream through the ielts-audio relay (each file id is listed in public.ielts_audio), as in the exercises. Ids are the keys of students' saved work: never rename them.
   Notes: Part 1 is printed as a form (Questions 1–6, an ieGap 'form' block) and a table (Questions 7–10, an ieTable).
   Q5 accepts 11 / eleven, with or without "am", as the key does. Questions 17&18 and 19&20 are IN EITHER ORDER in the
   key (ieMulti pairs). In the scripts each pair is marked in the order heard: {{17}} = confidence in extreme situations
   (C), {{18}} = wave tank (E); {{19}} = a great group (A), {{20}} = the colder months (B). Q15 option B is kept as printed
   (“what equipment it will be necessary to take.”). The scripts are copied from the book; its italics (recycling
   footwear, are, long, but, good, Tardigrada) are shown as plain text, and its “. . .” as “…”. */
window.DEC15_LESSON = {
  id: 'ieb2w1d2010', week: 1, day: 2010, sheet: true, illus: 'headset',
  title: 'Cambridge IELTS 19 · Test 2',
  duration: 'About 30 minutes',
  journey: 'A full Listening test from Cambridge IELTS 19: four parts and 40 questions. A guitar group, working as a lifeboat volunteer, recycling footwear and tardigrades.',
  finish: { title: 'Next', text: 'Test 11' },
  sections: [{
    id: 'test', number: '01', minutes: 30, tone: 'teal', art: 'listening',
    title: 'Questions 1–40', subtitle: 'Four parts · 40 questions',
    outcome: 'Take the whole test under exam conditions, then check your answers and read the scripts.',
    activities: [{
      id: 'test', short: 'The test', minutes: 30, grouping: 'Alone',
      title: 'Listening Test 2', goal: 'Open each part in turn, read the questions, then play the recording and answer as you listen.',
      blocks: [{
        type: 'ieExam', id: 'ieb2w1d2010-exam', book: 'Cambridge IELTS 19', test: 2, skill: 'listening', minutes: 30,
        tabs: [
          { label: 'Part 1', topic: 'Guitar Group', note: 'A woman asks her friend Coleman about the guitar group he has joined.',
            audios: [
              { title: 'Questions 1–10', src: 'https://drive.google.com/file/d/1r0fYIHdqYaIhV_wOHtb12XNMggykHWOJ/view' }
            ],
            blocks: [
              { type: 'ieGap', id: 'ieb2w1d2010-q1', from: 1, layout: 'form', title: 'Guitar Group',
                instruction: 'Complete the form below. Write **ONE WORD AND/OR A NUMBER** for each answer.',
                rule: 'ONE WORD AND/OR A NUMBER', max: 2,
                text: `Coordinator: Gary [[Mathieson]]
Level: [[beginners]]
Place: the [[college]]
[[New]] Street
First floor, Room T347
Time: Thursday morning at [[11|eleven|11 am|11am|11 a.m.|eleven am]]
Recommended website: ‘The perfect [[instrument]]’` },
              { type: 'ieTable', id: 'ieb2w1d2010-q7', from: 7,
                instruction: 'Complete the table below. Write **ONE WORD ONLY** for each answer.',
                rule: 'ONE WORD ONLY', max: 1,
                title: 'A typical 45-minute guitar lesson',
                columns: ['Time', 'Activity', 'Notes'],
                rows: [
                  ['5 minutes', 'tuning guitars', 'using an app or by [[ear]]'],
                  ['10 minutes', 'strumming chords using our thumbs', 'keeping time while the teacher is [[clapping]]'],
                  ['15 minutes', 'playing songs', 'often listening to a [[recording]] of a song'],
                  ['10 minutes', 'playing single notes and simple tunes', 'playing together, then [[alone]]'],
                  ['5 minutes', 'noting things to practise at home', '']
                ] }
            ] },
          { label: 'Part 2', topic: 'Working as a lifeboat volunteer', note: 'David, a lifeboat volunteer in Northsea, talks about his work.',
            audios: [
              { title: 'Questions 11–20', src: 'https://drive.google.com/file/d/1qPCY5jIYkkKAgLXw0Kg5eNI_YCGRfEm_/view' }
            ],
            blocks: [
              { type: 'ieChoice', id: 'ieb2w1d2010-q11', from: 11, title: 'Working as a lifeboat volunteer',
                instruction: 'Choose the correct letter, **A**, **B** or **C**.',
                items: [
                  { q: 'What made David leave London and move to Northsea?',
                    options: ['He was eager to develop a hobby.', 'He wanted to work shorter hours.', 'He found his job in website design unsatisfying.'], answer: 'A' },
                  { q: 'The Lifeboat Institution in Northsea was built with money provided by',
                    options: ['a local organisation.', 'a local resident.', 'the local council.'], answer: 'B' },
                  { q: 'In his health assessment, the doctor was concerned about the fact that David',
                    options: ['might be colour blind.', 'was rather short-sighted.', 'had undergone eye surgery.'], answer: 'A' },
                  { q: 'After arriving at the lifeboat station, they aim to launch the boat within',
                    options: ['five minutes.', 'six to eight minutes.', 'eight and a half minutes.'], answer: 'B' },
                  { q: 'As a ‘helmsman’, David has the responsibility of deciding',
                    options: ['who will be the members of his crew.', 'what equipment it will be necessary to take.', 'if the lifeboat should be launched.'], answer: 'C' },
                  { q: 'As well as going out on the lifeboat, David',
                    options: ['gives talks on safety at sea.', 'helps with fundraising.', 'recruits new volunteers.'], answer: 'A' }
                ] },
              { type: 'ieMulti', id: 'ieb2w1d2010-q17', from: 17, pick: 2,
                instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which **TWO** things does David say about the lifeboat volunteer training?',
                options: ['The residential course developed his leadership skills.', 'The training in use of ropes and knots was quite brief.', 'The training exercises have built up his mental strength.', 'The casualty care activities were particularly challenging for him.', 'The wave tank activities provided practice in survival techniques.'],
                answers: ['C', 'E'] },
              { type: 'ieMulti', id: 'ieb2w1d2010-q19', from: 19, pick: 2,
                instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which **TWO** things does David find most motivating about the work he does?',
                options: ['working as part of a team', 'experiences when working in winter', 'being thanked by those he has helped', 'the fact that it keeps him fit', 'the chance to develop new equipment'],
                answers: ['A', 'B'] }
            ] },
          { label: 'Part 3', topic: 'Recycling footwear', note: 'Two students, Bella and Don, discuss an article on recycling footwear for their presentation.',
            audios: [
              { title: 'Questions 21–30', src: 'https://drive.google.com/file/d/1pvTwcZGZsVomhFk7zsNUYHYv0TphPY_j/view' }
            ],
            blocks: [
              { type: 'ieChoice', id: 'ieb2w1d2010-q21', from: 21,
                instruction: 'Choose the correct letter, **A**, **B** or **C**.',
                items: [
                  { q: 'At first, Don thought the topic of recycling footwear might be too',
                    options: ['limited in scope.', 'hard to research.', 'boring for listeners.'], answer: 'A' },
                  { q: 'When discussing trainers, Bella and Don disagree about',
                    options: ['how popular they are among young people.', 'how suitable they are for school.', 'how quickly they wear out.'], answer: 'B' },
                  { q: 'Bella says that she sometimes recycles shoes because',
                    options: ['they no longer fit.', 'she no longer likes them.', 'they are no longer in fashion.'], answer: 'B' },
                  { q: 'What did the article say that confused Don?',
                    options: ['Public consumption of footwear has risen.', 'Less footwear is recycled now than in the past.', 'People dispose of more footwear than they used to.'], answer: 'B' }
                ] },
              { type: 'ieMatch', id: 'ieb2w1d2010-q25', from: 25, title: 'Footwear',
                instruction: 'What reasons did the recycling manager give for rejecting footwear, according to the students? Choose **FOUR** answers from the box and write the correct letter, **A–F**, next to Questions 25–28.',
                boxTitle: 'Reasons',
                options: [
                  'one shoe was missing',
                  'the colour of one shoe had faded',
                  'one shoe had a hole in it',
                  'the shoes were brand new',
                  'the shoes were too dirty',
                  'the stitching on the shoes was broken'
                ],
                items: [
                  { q: 'the high-heeled shoes', answer: 'E' },
                  { q: 'the ankle boots', answer: 'B' },
                  { q: 'the baby shoes', answer: 'A' },
                  { q: 'the trainers', answer: 'C' }
                ] },
              { type: 'ieChoice', id: 'ieb2w1d2010-q29', from: 29,
                instruction: 'Choose the correct letter, **A**, **B** or **C**.',
                items: [
                  { q: 'Why did the project to make ‘new’ shoes out of old shoes fail?',
                    options: ['People believed the ‘new’ pairs of shoes were unhygienic.', 'There were not enough good parts to use in the old shoes.', 'The shoes in the ‘new’ pairs were not completely alike.'], answer: 'C' },
                  { q: 'Bella and Don agree that they can present their topic',
                    options: ['from a new angle.', 'with relevant images.', 'in a straightforward way.'], answer: 'A' }
                ] }
            ] },
          { label: 'Part 4', topic: 'Tardigrades', note: 'A student presents a project on tardigrades, tiny animals that can survive extreme conditions.',
            audios: [
              { title: 'Questions 31–40', src: 'https://drive.google.com/file/d/1rCKpGB7X0_mFntXYHHm_Wx8nyxd_0jnk/view' }
            ],
            blocks: [
              { type: 'ieGap', id: 'ieb2w1d2010-q31', from: 31, layout: 'notes',
                instruction: 'Complete the notes below. Write **ONE WORD ONLY** for each answer.',
                rule: 'ONE WORD ONLY', max: 1,
                title: 'Tardigrades',
                text: `- more than 1,000 species, 0.05–1.2 millimetres long
- also known as water ‘bears’ (due to how they [[move]]) and ‘moss piglets’
# Physical appearance
- a [[short]] round body and four pairs of legs
- claws or [[discs]] for gripping
- absence of respiratory organs
- body filled with a liquid that carries both [[oxygen]] and blood
- mouth shaped like a [[tube]] with teeth called stylets
# Habitat
- often found at the bottom of a lake or on plants
- very resilient and can exist in very low or high [[temperatures]]
# Cryptobiosis
- In dry conditions, they roll into a ball called a ‘tun’.
- They stay alive with a much lower metabolism than usual.
- A type of [[protein]] ensures their DNA is not damaged.
- Research is underway to find out how many days they can stay alive in [[space]].
# Feeding
- consume liquids, e.g., those found in moss or [[seaweed]]
- may eat other tardigrades
# Conservation status
- They are not considered to be [[endangered]].` }
            ] },
          { key: true, label: 'Answers & scripts', scripts: [
            { title: 'Part 1', text: `WOMAN: Hi Coleman, how are you?

COLEMAN: Good, thanks.

WOMAN: I wanted to have a chat with you because our friend Josh told me that you’ve joined a guitar group and it sounds interesting. I’d really like to learn myself.

COLEMAN: Why don’t you come along? I’m sure there’s room for another person.

WOMAN: Really? So – who runs the classes?

COLEMAN: He’s called a ‘coordinator’ – {{1}}his name’s Gary ==Mathieson==.

WOMAN: Let me note that down. Gary. … How do you spell his surname?

COLEMAN: It’s M-A-T-H-I-E-S-O-N.

WOMAN: Right, thanks.

COLEMAN: He’s retired, actually, but he’s a really nice guy and he used to play in a lot of bands.

WOMAN: Thanks. So how long have you been going?

COLEMAN: About a month now.

WOMAN: And could you play anything before you started?

COLEMAN: I knew a few chords, but that’s all.

WOMAN: I’m sure everyone will be better than me.

COLEMAN: That’s what I thought, too. When I first spoke to Gary on the phone, {{2}}he said it was a class for ==beginners==, but I was still worried that everyone would be better than me, but we were all equally hopeless!

WOMAN: Oh, that’s reassuring. So where do you meet?

COLEMAN: Well, when I joined the group, they were meeting in Gary’s home, but as the group got bigger, {{3}}he decided to book a room at the ==college== in town. I prefer going there.

WOMAN: I know that place. I used to go to tap dancing classes there when I was at secondary school. I haven’t been since, though and I can’t remember what road it’s in … is it Lock Street?

COLEMAN: It’s just beyond there {{4}}at the bottom of ==New== Street near the city roundabout.

WOMAN: Yes, of course.

COLEMAN: The guitar club is on the first floor in Room T347.

WOMAN: Right. And when do you meet? Is it at the weekend?

COLEMAN: We meet on Thursdays. It used to be 10.30 and that suited me well, {{5}}but now we meet at ==11==. The class that’s in there before us asked if they could have the room for another 30 minutes.

WOMAN: Oh, I see. Well, I’d love to come, but I don’t have a guitar.

COLEMAN: Well, you can always buy a second-hand one. {{6}}There’s a website called ‘The perfect ==instrument==’ that sells all kinds of guitars, violins and so on. I’m sure you’ll find something there.

WOMAN: So what’s a typical lesson like with Gary?

COLEMAN: Well, he always starts by getting us to tune our guitars. That takes about five minutes.

WOMAN: Uhuh.

COLEMAN: Some people have an app they use, {{7}}but others do it by ==ear==. Gary goes round and helps them. And while he’s doing that, he tells us what he’s going to do during the lesson.

WOMAN: Right.

COLEMAN: First, we usually spend about ten minutes doing some strumming.

WOMAN: So is that using … what are they called … plectrums?

COLEMAN: No – we just use our thumbs.

WOMAN: Much easier.

COLEMAN: Gary reminds us where to put our fingers for each chord and then we play them together. Sometimes we all just start laughing because we’re so bad at keeping time, {{8}}so Gary starts ==clapping== to help us.

WOMAN: Do you learn to play any songs?

COLEMAN: Yes – we do at least one song with words and chords. I mean that’s harder than you think.

WOMAN: Oh, I’m sure it is!

COLEMAN: That part of the lesson takes about 15 minutes. {{9}}He often brings a ==recording== of the song and plays it to us first. Then he hands out the song and if there’s a new chord in it, we practise that before we play it together – but really slowly.

WOMAN: Do you do any finger picking?

COLEMAN: That’s the last ten minutes of the lesson, when we pick out the individual notes from a tune he’s made up. It’s always quite simple.

WOMAN: That must be hard, though.

COLEMAN: It is, but people like it because they can really concentrate and if we’re all playing well, it sounds quite impressive. The only trouble is that {{10}}he sometimes gets us to play one at a time – you know, ==alone==.

WOMAN: That’s scary.

COLEMAN: It is, but I’ve got used to it now. At the end he spends about five minutes telling us what to practise for the following week.

WOMAN: Well, thanks Coleman. I’ll go and have a look at that website, I think.` },
            { title: 'Part 2', text: `I never really planned to be a lifeboat volunteer when I came to live in Northsea. I’d been working in London as a website designer, but although that was interesting, I didn’t like city life. {{11}}==I’d been really keen on boats as a teenager, and I thought if I went to live by the sea, I might be able to pursue that interest a bit more in my free time==. Then I found that the Lifeboat Institution was looking for volunteers, so I decided to apply.

The Lifeboat Institution building here in Northsea’s hard to miss, it’s one of the largest in the country. {{12}}It was built 15 years ago with ==funds provided by a generous member of the public who’d lived here all her life==. As the Lifeboat Institution is a charity that relies on that kind of donation, rather than funding provided by the government, that was a huge help to us.

When I applied, I had to have a health assessment. The doctors were particularly interested in my vision. I used to be short-sighted, so I’d had to wear glasses, but I’d had laser eye surgery two years earlier so that was OK. {{13}}==They gave me tests for colour blindness and they thought I might have a problem there==, but it turned out I was OK.

When the coastguard gets an alert, all the volunteers are contacted and rush to the lifeboat station. Our target’s to get there in five minutes, {{14}}then ==we try to get the boat off the dock and out to sea in another six to eight minutes==. Our team’s proud that we usually achieve that – the average time across the country’s eight and a half minutes.

I’ve recently qualified as what’s called a ‘helmsman’, which means I have the ultimate responsibility for the lifeboat. I have to check that the equipment we use is in working order – the crew have special life jackets that can support up to four people in the water. {{15}}And ==it’s ultimately my decision whether it’s safe to launch the boat==. But it’s very rare not to launch it, even in the worst weather.

As well as going out on the lifeboat, my work involves other things too. A lot of people underestimate how quickly conditions can change at sea, {{16}}so ==I speak to youth groups and sailing clubs in the area about the sorts of problems that sailors and swimmers can have== if the weather suddenly gets bad. We also have a lot of volunteers who organise activities to raise money for us, and we couldn’t manage without them.

The training we get is a continuous process, focusing on technical competence and safe handling techniques, {{17}}and ==it’s given me the confidence to deal with extreme situations without panicking==. I was glad I’d done a first aid course before I started, as that’s a big help with the casualty care activities we do. We’ve done a lot on how to deal with ropes and tie knots – that’s an essential skill. After a year, I did a one-week residential course, led by specialists. {{18}}They had a wave-tank where they could create extreme weather conditions – so ==we could get experience at what to do if the boat turned over in a storm at night, for example==.

Since I started, I’ve had to deal with a range of emergency situations.

But the work’s hugely motivating. It’s not just about saving lives – I’ve learned a lot about the technology involved. My background in IT’s been useful here, and I can use my expertise to help other volunteers. {{19}}==They’re a great group – we’re like a family really==, which helps when you’re dragging yourself out of bed on a cold stormy night. {{20}}But actually, ==it’s the colder months that can be the most rewarding time==. That’s when the incidents tend to be more serious, and you realise that you can make a huge difference to the outcome.

So if any of you listeners are interested …` },
            { title: 'Part 3', text: `BELLA: Hi Don – did you get the copy of the article on recycling footwear that I emailed you?

DON: Yeah – it’s here … I’ve had a look at it.

BELLA: So do you think it’s a good topic for our presentation?

DON: Well, before I started reading it, I thought recycling footwear, well, although it’s quite interesting, {{21}}==perhaps there isn’t enough to say about it==, cos we put shoes in recycling bins, they go to charity shops and that’s about it.

BELLA: … but there’s much more to it than that.

DON: I realise that now and I’m keen to research the topic more.

BELLA: That’s great.

DON: One of the things I didn’t realise until I read the article was just how many pairs of trainers get recycled!

BELLA: Well, a lot of young people wear them all the time now. They’ve become more popular than ordinary shoes.

DON: I know. I guess they are very hard-wearing, {{22}}but ==don’t they look a bit casual for school uniform? I don’t think they’re right for that==.

BELLA: ==Actually, I think some of them look quite smart on pupils== … better than a scruffy old pair of shoes. So do you keep shoes a long time?

DON: Yes. Though I do tend to wear my old pairs for doing dirty jobs like cleaning my bike.

BELLA: {{23}}I must admit, I’ve ==recycled some perfectly good shoes, that haven’t gone out of fashion and still fit, just because they don’t look great on me any more==. That’s awful isn’t it?

DON: I think it’s common because there’s so much choice. The article did say that recent sales of footwear have increased enormously.

BELLA: That didn’t surprise me.

DON: No. {{24}}But then it said that ==the amount of recycled footwear has fallen: it’s 6 percent now compared to a previous level of 11 percent. That doesn’t seem to make sense==.

BELLA: That’s because not everything goes through the recycling process. Some footwear just isn’t good enough to re-sell, for one reason or another, and gets rejected.

BELLA: So let’s find some examples in the article of footwear that was rejected for recycling.

DON: OK. I think there are some in the interview with the recycling manager. Yeah – here it is.

BELLA: Mmm. Let’s start with the ladies’ high-heeled shoes. What did he say about those?

DON: He said they were probably expensive – the material was suede and they were beige in colour – it looked like someone had only worn them once, but in a very wet field {{25}}so ==the heels were too stained with mud and grass to re-sell them==.

BELLA: OK … and the leather ankle boots. What was wrong with them?

DON: Apparently, the heels were worn – but that wasn’t the problem. {{26}}==One of the shoes was a much lighter shade than the other one== – it had obviously been left in the sun. I suppose even second-hand shoes should look the same!

BELLA: Sure. Then there were the red baby shoes.

DON: Oh yes – we’re told to tie shoes together when we put them in a recycling bin, but people often don’t bother.

BELLA: {{27}}==You’d think it would have been easy to find the other, but it wasn’t==. That was a shame because they were obviously new.

DON: The trainers were interesting. He said they looked like they’d been worn by a marathon runner.

BELLA: Yeah – weren’t they split?

DON: Not exactly. {{28}}==One of the soles was so worn under the foot that you could put your finger through it==. Well, we could certainly use some of those examples in our presentation to explain why 90 percent of shoes that people take to recycling centres or bins get thrown into landfill.

BELLA: Mmm. What did you think about the project his team set up to avoid this by making new shoes out of the good parts of old shoes?

DON: It sounded like a good idea. They get so many shoes, they should be able to match parts. I wasn’t surprised that it failed, though. I mean who wants to buy second-hand shoes really? Think of all the germs you could catch!

BELLA: Well, people didn’t refuse them for that reason, did they? {{29}}==It was because the pairs of shoes weren’t identical==.

DON: They still managed to ship them overseas, though.

BELLA: That’s another area we need to discuss.

DON: You know I used to consider this topic just from my own perspective, by thinking about my own recycling behaviour without looking at the bigger picture. So much happens once shoes leave the recycling area.

BELLA: It’s not as simple as you first think, {{30}}and ==we can show that by taking a very different approach to it==.

DON: Absolutely. So let’s discuss …` },
            { title: 'Part 4', text: `For my project on invertebrates, I chose to study tardigrades. These are microscopic – or to be more precise – near-microscopic animals. There are well over a thousand known species of these tiny animals, which belong to the phylum Tardigrada. Most tardigrades range in length from 0.05 to 1 millimetre, though the largest species can grow to be 1.2 millimetres in length. They are also sometimes called ‘water bears’: ‘water’ because that’s where they thrive best, and ‘bear’ {{31}}because of the way they ==move==. ‘Moss piglet’ is another name for tardigrades because of the way they look when viewed from the front. They were first discovered in Germany in 1773 by Johann Goeze, who coined the name Tardigrada.

As I say, there are many different species of tardigrade – too many to describe here – but, generally speaking, the different species share similar physical traits. {{32}}They have a body which is ==short==, and also rounded – a bit like a barrel – and the body comprises four segments. Each segment has a pair of legs, at the end of which are between four and eight sharp claws. I should also say that some species don’t have any claws; {{33}}what they have are ==discs==, and these work by means of suction. They enable the tardigrade to cling on to surfaces or to grip its prey. Within the body, there are no lungs, or any organs for breathing at all. Instead, {{34}}==oxygen== and also blood are transported in a fluid that fills the cavity of the body.

As far as the tardigrade’s head is concerned, the best way I can describe this is that it looks rather strange – a bit squashed even – though many of the websites I looked at described its appearance as cute, which isn’t exactly very scientific. {{35}}The tardigrade’s mouth is a kind of ==tube== that can open outwards to reveal teeth-like structures known as ‘stylets’. These are sharp enough to pierce plant or animal cells.

So, where are tardigrades found? Well, they live in every part of the world, in a variety of habitats: most commonly, on the bed of a lake, or on many kinds of plants or in very wet environments. There’s been some interesting research which has found that tardigrades are capable of surviving radiation and very high pressure, and {{36}}they’re also able to withstand ==temperatures== as cold as –200 degrees centigrade, or highs of more than 148 degrees centigrade, which is incredibly hot.

It has been said that tardigrades could survive long after human beings have been wiped out, even in the event of an asteroid hitting the earth. If conditions become too extreme and tardigrades are at risk of drying out, they enter a state called cryptobiosis. They curl into a ball, called a tun – that’s T-U-N – by retracting their head and legs, and their metabolism drops to less than one percent of normal levels. They can remain like this until they are re-introduced to water, when they will come back to life in a matter of a few hours. While in a state of cryptobiosis, {{37}}tardigrades produce a ==protein== that protects their DNA. In 2016, scientists revived two tardigrades that had been tuns for more than 30 years. There was a report that, in 1948, a 120-year-old tun was revived, but this experiment has never been repeated. There are currently several {{38}}tests taking place in ==space==, to determine how long tardigrades might be able to survive there. I believe the record so far is 10 days.

So, erm, moving on. In terms of their diet, tardigrades consume liquids in order to survive. Although they have teeth, they don’t use these for chewing. {{39}}They suck the juices from moss, or extract fluid from ==seaweed==, but some species prey on other tardigrades, from other species or within their own. I suppose this isn’t surprising, given that tardigrades are mainly comprised of liquid and are coated with a type of gel.

Finally, I’d like to mention the conservation status of tardigrades. It is estimated that they have been in existence for approximately half a billion years and, in that time, they have survived five mass extinctions. So, it will probably come as no surprise to you, that {{40}}tardigrades have not been evaluated by the International Union for Conservation of Nature and are not on any ==endangered== list. Some researchers have described them as thriving.

Does anyone have any questions they’d like to ask?` }
          ] }
        ]
      }]
    }]
  }],
  extras: [],
  glossary: []
};
