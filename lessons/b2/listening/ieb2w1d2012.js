/* Cambridge IELTS 19 · Listening · Test 4.
   Source: Cambridge IELTS 19 Academic (Cambridge University Press & Assessment), Test 4, Listening; answers checked against
   the book's answer key. Recordings stay in Google Drive and stream through the ielts-audio relay (each file id is listed in public.ielts_audio), as in the exercises. Ids are the keys of students' saved work: never rename them.
   Notes: Questions 11–12 and 13–14 are IN EITHER ORDER in the key (ieMulti pairs). In the scripts each pair is marked in
   the order heard: {{11}} = health issues (C), {{12}} = no individual support (E); {{13}} = music (D), {{14}} = twice a
   week (A). Q2 accepts locker / lockers and Q5 third / 3rd (as the key does); Q6 also accepts the number without spaces.
   Questions 1–6 are printed as notes in two columns (a label on the left, the line to complete on the right), so they
   use the form layout. The table for 7–10 has an empty top-left cell, kept as printed. The box for 15–18 has three
   letters for four people but no "NB" line in the book, so none is shown. The words the scripts print in italics
   ("that", "really", "your") are given in plain type. */
window.DEC15_LESSON = {
  id: 'ieb2w1d2012', week: 1, day: 2012, sheet: true, illus: 'headset',
  title: 'Cambridge IELTS 19 · Test 4',
  duration: 'About 30 minutes',
  journey: 'A full Listening test from Cambridge IELTS 19: four parts and 40 questions. A first day at work in a supermarket, a running coach’s advice for new runners, a conversation about books and a bookshop, and tree planting.',
  finish: { title: 'Next', text: 'Practice tests' },
  sections: [{
    id: 'test', number: '01', minutes: 30, tone: 'teal', art: 'listening',
    title: 'Questions 1–40', subtitle: 'Four parts · 40 questions',
    outcome: 'Take the whole test under exam conditions, then check your answers and read the scripts.',
    activities: [{
      id: 'test', short: 'The test', minutes: 30, grouping: 'Alone',
      title: 'Listening Test 4', goal: 'Open each part in turn, read the questions, then play the recording and answer as you listen.',
      blocks: [{
        type: 'ieExam', id: 'ieb2w1d2012-exam', book: 'Cambridge IELTS 19', test: 4, skill: 'listening', minutes: 30,
        tabs: [
          { label: 'Part 1', topic: 'First day at work', note: 'A supervisor tells a new member of staff what she needs to do on her first day at a supermarket.',
            audios: [
              { title: 'Questions 1–10', src: 'https://drive.google.com/file/d/1rW7h9nq3OEhUa-eMbCoFr2cbYYxDwTSe/view' }
            ],
            blocks: [
              { type: 'ieGap', id: 'ieb2w1d2012-q1', from: 1, layout: 'form', title: 'First day at work',
                instruction: 'Complete the notes below. Write **ONE WORD AND/OR A NUMBER** for each answer.', rule: 'ONE WORD AND/OR A NUMBER', max: 2,
                text: `Name of supervisor: [[Kaeden]]
Where to leave coat and bag: use [[locker|lockers]] in staffroom
See Tiffany in HR: to give [[passport]] number
to collect [[uniform]]
Location of HR office: on [[third|3rd]] floor
Supervisor’s mobile number: [[0412 665 903|0412665903|0412 665903]]` },
              { type: 'ieTable', id: 'ieb2w1d2012-q7', from: 7,
                instruction: 'Complete the table below. Write **ONE WORD ONLY** for each answer.',
                rule: 'ONE WORD ONLY', max: 1,
                title: 'Responsibilities',
                columns: ['', 'Task 1', 'Task 2', 'Notes'],
                rows: [
                  ['Bakery section', 'Check sell-by dates', 'Change price labels', 'Use [[yellow]] labels'],
                  ['Sushi takeaway counter', 'Re-stock with [[plastic]] boxes if needed', 'Wipe preparation area and clean the sink', 'Do not clean any knives'],
                  ['Meat and fish counters', 'Clean the serving area, including the weighing scales', 'Collect [[ice]] for the fish from the cold-room', 'Must wear special [[gloves]]']
                ] }
            ] },
          { label: 'Part 2', topic: 'Advice for new runners', note: 'A running coach with Compton Park Runners Club gives advice to people who are thinking about taking up running.',
            audios: [
              { title: 'Questions 11–20', src: 'https://drive.google.com/file/d/1qbX6v7jDll2I0089uP2oehNAbJwn3y9s/view' }
            ],
            blocks: [
              { type: 'ieMulti', id: 'ieb2w1d2012-q11', from: 11, pick: 2, instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which TWO problems with some training programmes for new runners does Liz mention?',
                options: ['There is a risk of serious injury.', 'They are unsuitable for certain age groups.', 'They are unsuitable for people with health issues.', 'It is difficult to stay motivated.', 'There is a lack of individual support.'],
                answers: ['C', 'E'] },
              { type: 'ieMulti', id: 'ieb2w1d2012-q13', from: 13, pick: 2, instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which TWO tips does Liz recommend for new runners?',
                options: ['doing two runs a week', 'running in the evening', 'going on runs with a friend', 'listening to music during runs', 'running very slowly'],
                answers: ['A', 'D'] },
              { type: 'ieMatch', id: 'ieb2w1d2012-q15', from: 15, title: 'Club members',
                instruction: 'What reason prevented each of the following members of the Compton Park Runners Club from joining until recently? Write the correct letter, **A**, **B**, or **C** next to Questions 15–18.',
                boxTitle: 'Reasons',
                options: ['a lack of confidence', 'a dislike of running', 'a lack of time'],
                items: [
                  { q: 'Ceri', answer: 'A' },
                  { q: 'James', answer: 'B' },
                  { q: 'Leo', answer: 'C' },
                  { q: 'Mark', answer: 'A' }
                ] },
              { type: 'ieChoice', id: 'ieb2w1d2012-q19', from: 19,
                instruction: 'Choose the correct letter, **A**, **B** or **C**.',
                items: [
                  { q: 'What does Liz say about running her first marathon?', options: ['It had always been her ambition.', 'Her husband persuaded her to do it.', 'She nearly gave up before the end.'], answer: 'C' },
                  { q: 'Liz says new runners should sign up for a race', options: ['every six months.', 'within a few weeks of taking up running.', 'after completing several practice runs.'], answer: 'B' }
                ] }
            ] },
          { label: 'Part 3', topic: 'Books and a bookshop', note: 'Two students, Jane and Kieran, talk about looking after books and about the bookshop where Jane’s grandfather works.',
            audios: [
              { title: 'Questions 21–30', src: 'https://drive.google.com/file/d/1qwq07__9MITAJRM0kM3b3OVYwn-IVzbe/view' }
            ],
            blocks: [
              { type: 'ieChoice', id: 'ieb2w1d2012-q21', from: 21,
                instruction: 'Choose the correct letter, **A**, **B** or **C**.',
                items: [
                  { q: 'Kieran thinks the packing advice given by Jane’s grandfather is', options: ['common sense.', 'hard to follow.', 'over-protective.'], answer: 'A' },
                  { q: 'How does Jane feel about the books her grandfather has given her?', options: ['They are not worth keeping.', 'They should go to a collector.', 'They have sentimental value for her.'], answer: 'C' },
                  { q: 'Jane and Kieran agree that hardback books should be', options: ['put out on display.', 'given as gifts to visitors.', 'more attractively designed.'], answer: 'A' },
                  { q: 'While talking about taking a book from a shelf, Jane', options: ['describes the mistakes other people make doing it.', 'reflects on a significant childhood experience.', 'explains why some books are easier to remove than others.'], answer: 'B' },
                  { q: 'What do Jane and Kieran suggest about new books?', options: ['Their parents liked buying them as presents.', 'They would like to buy more of them.', 'Not everyone can afford them.'], answer: 'C' }
                ] },
              { type: 'ieMatch', id: 'ieb2w1d2012-q26', from: 26, title: 'Types of books',
                instruction: 'Where does Jane’s grandfather keep each of the following types of books in his shop? Choose **FIVE** answers from the box and write the correct letter, **A–G**, next to Questions 26–30.',
                boxTitle: 'Location of books',
                options: ['near the entrance', 'in the attic', 'at the back of the shop', 'on a high shelf', 'near the stairs', 'in a specially designed space', 'within the café'],
                items: [
                  { q: 'rare books', answer: 'D' },
                  { q: 'children’s books', answer: 'F' },
                  { q: 'unwanted books', answer: 'A' },
                  { q: 'requested books', answer: 'C' },
                  { q: 'coursebooks', answer: 'G' }
                ] }
            ] },
          { label: 'Part 4', topic: 'Tree planting', note: 'A lecture on how reforestation projects should be planned, with examples from Brazil, Thailand and Madagascar.',
            audios: [
              { title: 'Questions 31–40', src: 'https://drive.google.com/file/d/1rIofohHxdehl1r6T06HS6jrr8aQ_EySY/view' }
            ],
            blocks: [
              { type: 'ieGap', id: 'ieb2w1d2012-q31', from: 31, layout: 'notes', title: 'Tree planting',
                instruction: 'Complete the notes below. Write **ONE WORD ONLY** for each answer.', rule: 'ONE WORD ONLY', max: 1,
                text: `# Reforestation projects should:
- include a range of tree species
- not include invasive species because of possible [[competition]] with native species
- aim to capture carbon, protect the environment and provide sustainable sources of [[food]] for local people
- use tree seeds with a high genetic diversity to increase resistance to [[disease]] and climate change
- plant trees on previously forested land which is in a bad condition, not select land which is being used for [[agriculture]]
# Large-scale reforestation projects
- Base planning decisions on information from accurate [[maps]].
- Drones are useful for identifying areas in Brazil which are endangered by keeping [[cattle]] and illegal logging.
# Lampang Province, Northern Thailand
- A forest was restored in an area damaged by mining.
- A variety of native fig trees were planted, which are important for
– supporting many wildlife species
– increasing the [[speed]] of recovery by attracting animals and birds, e.g., [[monkeys]] were soon attracted to the area.
# Involving local communities
- Destruction of mangrove forests in Madagascar made it difficult for people to make a living from [[fishing]].
- The mangrove reforestation project:
– provided employment for local people
– restored a healthy ecosystem
– protects against the higher risk of [[flooding]].` }
            ] },
          { key: true, label: 'Answers & scripts', scripts: [
            { title: 'Part 1', text: `KAEDEN: Hello Charlotte. I’m Kaeden, one of the supervisors. Welcome to the team.

CHARLOTTE: Hi Aiden.

KAEDEN: It’s {{1}}==Kaeden==.

CHARLOTTE: I’m so sorry.

KAEDEN: Don’t worry. People often get my name wrong; they never know how to spell it. It’s K-A-E-D-E-N, in case you ever need to write it.

CHARLOTTE: I’ll try and remember.

KAEDEN: So, there are a few practical things you need to sort out this morning. Then I’ll show you what you’re going to do today.

CHARLOTTE: The email I received said to go to the front desk, to show my letter of appointment and pick up my badge.

KAEDEN: You’ll need that for the staffroom and other areas of the supermarket where shoppers aren’t allowed.

So, after you’ve finished at the front desk, I’ll take you to the staffroom. Put your coat and rucksack in one of the {{2}}==lockers== there. Take whichever one is free.

CHARLOTTE: Will I have a key?

KAEDEN: Yes. Try not to lose it. At the end of the day, leave it in the door for the next person to use.

CHARLOTTE: Will do.

KAEDEN: You also need to go to the HR department to see Tiffany. She’s really helpful.

CHARLOTTE: I was told to bring my {{3}}==passport== with me. HR need to take a note of the number in it.

KAEDEN: That’s right. Or you can show your ID card.

CHARLOTTE: I don’t have one of those.

KAEDEN: OK. Tiffany will give you a {{4}}==uniform==. They have lots in different sizes, so you just tell her what you need. I won’t come with you to HR – I’ve got to go and sort something else out. Problem with a bread slicer.

CHARLOTTE: Is the HR office near the staffroom?

KAEDEN: The staffroom’s on the first floor, and HR are a couple of floors above that, on the {{5}}==third== floor. There’s a staircase outside the staffroom.

CHARLOTTE: OK.

KAEDEN: When you’ve finished with HR, come and find me in the bakery section of the shop.

CHARLOTTE: I’m looking forward to getting started.

KAEDEN: I’ll just give you my phone number, in case you can’t find me. Have you got your phone there?

CHARLOTTE: Yes … OK, ready.

KAEDEN: It’s {{6}}==oh-four-one-two double-six-five nine-oh-three==.

CHARLOTTE: OK, done.

KAEDEN: So, Charlotte, your tasks today are in the bakery section, on the sushi counter, and on the meat and fish counters. The first job is to check sell-by dates on the bread and cakes. If any of the dates are today’s, put a new price label on the packaging.

CHARLOTTE: What if any of the labels are yesterday’s dates, or older? Do I throw those items away?

KAEDEN: Yes, but that shouldn’t happen – we check the stock every day. When something needs a new price label, put a {{7}}==yellow== one on the package, next to the original price.

CHARLOTTE: OK.

KAEDEN: After that, you’ll go to the sushi takeaway counter.

CHARLOTTE: Will I be preparing boxes of food?

KAEDEN: For today, you’ll just be helping the staff.

CHARLOTTE: Yes, of course.

KAEDEN: You’ll see lots of flat cardboard boxes at one end of the counter. Beneath those is where we keep the {{8}}==plastic== boxes – we run out of those really quickly, so you should bring more from the storeroom.

CHARLOTTE: Is that my only task on the sushi counter?

KAEDEN: No. You also need to clean the area where they prepare the dishes. There are cloths and bottles of spray by the sink. Oh, and please make sure you clean that too.

CHARLOTTE: Sure. That’s important, isn’t it?

KAEDEN: Absolutely. But you mustn’t wash up knives. You have to do some training before you’re allowed to touch sharp objects.

CHARLOTTE: What should I do if there are any?

KAEDEN: Ask someone to put them in the dishwasher.

CHARLOTTE: OK, thanks. I don’t want to get anything wrong.

KAEDEN: Don’t worry. You’ll be fine. And I’ll be around to help.

CHARLOTTE: Right.

KAEDEN: Finally, the meat and fish counters. You need to clean the area where staff serve customers, including wiping the weighing scales.

CHARLOTTE: OK. Anything else?

KAEDEN: The fish is laid on {{9}}==ice==, but when that starts to melt, you’ll need to get more from the cold-room.

CHARLOTTE: I know the staff on the food counters wear a hat. Will that be the same for me?

KAEDEN: You won’t be serving customers directly, so no. But make sure you put on thermal {{10}}==gloves== when you take anything out of the cold-room. The temperature’s low enough in there to get frostbite from touching things.

CHARLOTTE: Understood.` },
            { title: 'Part 2', text: `My name’s Liz Fuller and I’m a running coach with Compton Park Runners Club.

Welcome to my podcast. If you’re thinking about taking up running – I’m here to help.

There are many training programmes available online which aim to help people build up to running 5 kilometres. Some of them are great and thousands of people of all ages are taking part in 5-kilometre races across the country as a result. People like them because they’re easy to follow and don’t push them too hard. However, {{11}}==they don’t work for everyone – especially if you suffer from something like a heart condition or asthma==, because they’re aimed at people with average fitness and running ability. Another thing is that everyone is different – and {{12}}==if you have any specific questions related to your needs, there’s no one to provide any answers==.

I have a couple of simple tips I always give to new runners. I expect you’ve been told to run very slowly until your fitness increases – well, I find that can prevent progress. You should run at a speed that feels comfortable, but time yourself and try to run a bit faster each time. {{13}}==Listening to music can be very helpful – it takes your mind off things and helps your body get into a rhythm==. I’d say that is better than running with a friend – especially as most people are competitive and that’s not what you want when you’re just starting. I don’t think the time of day is especially important – some people are better in the evening, while others are morning people – but you need to be consistent, so {{14}}==aim to train regularly – twice a week is enough to begin with==.

New members often say to me that they’ve been put off running either because they lack confidence, or they don’t have time, or they think they dislike running. Ceri, for example, joined the club two years ago at the age of 40. She’d always enjoyed running at school but {{15}}==wasn’t sure if she’d be able to do it. She was worried about being left behind and being the slowest runner==. But she says she was made to feel so welcome she soon forgot all about that.

{{16}}==James had always hated the idea of running== but a friend encouraged him to come along for a taster session and he hasn’t looked back. He never misses a training session despite having a really demanding job.

Leo was worried about having to commit himself to training sessions every week and {{17}}==wasn’t sure he’d be able to fit training into his busy schedule==. But after experiencing a lot of stress at work he came along to us and gave it a go. Now he says he feels much more relaxed and he looks forward to his weekly run.

Mark is quite typical of our new members. He’s never considered himself to be a sporty person and it was only when he retired that he decided to take up the challenge of trying to run 5 kilometres. {{18}}==It took him months to find the courage to contact us== but felt reassured immediately as there were other people his age who were only just taking up running for the first time.

My own journey hasn’t been easy. I did my first marathon when I was 37, after having had two kids. My husband had been running marathons for years, but I never dreamed I’d be doing one with him. I managed to complete it in four hours, but {{19}}==I felt like giving up halfway through – it was only the support of the spectators that kept me going==.

I do think signing up for a race of whatever length is motivating – whether it’s 5K or 25K – because it’s good to have something to work towards and it gives you a sense of achievement. I did my first 10K after only six months, which was certainly very challenging and not something I’d necessarily recommend. But {{20}}==after you’ve been training for a few weeks, it’s worth putting your name down for a 5K== – some people find they only need a few practice runs before taking part in a race, but I’d give yourself a couple of months at least.

Well, I hope that’s given …` },
            { title: 'Part 3', text: `KIERAN: So Jane – you’ll be off to Denmark soon to do your work placement.

JANE: Yes, I’m really looking forward to it and I’ve just started packing up all my books to put in storage.

KIERAN: Well, I hope they don’t get spoilt.

JANE: It’s OK – my grandfather works in a bookshop and he told me how to pack them.

KIERAN: Oh, that’s helpful.

JANE: He says {{21}}==you have to support the spine otherwise the paper can come away from the cover==.

KIERAN: ==Yeah – that’s obvious==.

JANE: ==He also told me to pack them flat in the box not on their side – again because they can bend and if you leave them like that for, say, a year, it’s quite hard to get them back to their normal shape==.

KIERAN: ==Well, it’s pretty clear that ruins them==, but a lot of people just can’t be bothered to protect their books.

JANE: He always says it’s such a shame that publishers don’t use better-quality paper.

KIERAN: It’s the acid in the paper that causes the problem, isn’t it?

JANE: Yeah – that’s why old books go yellow. You know some of the books my grandfather’s given me are like that already.

KIERAN: Oh …

JANE: {{22}}==I should dump them really if they’re going to deteriorate further, but I’d feel bad. They’ll always remind me of him==. He’s quite a collector, you know.

KIERAN: Well, if they’re important to you …

JANE: Yeah – I’d regret just throwing them away.

KIERAN: You know, maybe it’s because I was taught to treasure books … but I hate seeing students force open the pages – of paperbacks. They press so hard they end up breaking the spine.

JANE: I know, but unfortunately, paperbacks aren’t designed to last a long time and people know that. Hardbacks aren’t quite as weak.

KIERAN: Yeah, they’re different, I suppose. But I still don’t think people value hardbacks like they used to.

JANE: Well, they aren’t decorative, are they, like other objects. Plus, nowadays, people don’t keep them out on shelves as much as they used to.

KIERAN: {{23}}==That’s such a pity. When I visit someone – if they have, say, a colourful book on a table, it’s the first thing I’m drawn to==.

JANE: ==I agree – and book covers can be a work of art in themselves. Some are really eye-catching==.

KIERAN: I’ve always been taught to handle books carefully. If you watch someone take a book off a shelf, well, they usually do it wrong.

JANE: Ah, my grandfather says, you should put your hand right over the top of the book … or if you can’t do that, pull the other books on the shelf aside so that you can hold the whole cover.

KIERAN: When did you learn all this?

JANE: {{24}}==He watched me pull a heavy book off the shelf when I was small, and it fell on the floor and broke apart==.

KIERAN: Oh dear!

JANE: I can still remember it!

KIERAN: You know what I really like?

JANE: What?

KIERAN: The smell of new books.

JANE: Me too.

KIERAN: My parents used to laugh at me when I was a kid because I loved putting books up to my nose. Almost as much as reading them!

JANE: {{25}}==New books aren’t cheap, though, are they==?

KIERAN: ==I guess we’re lucky we can buy them==.

JANE: My grandfather stocks second-hand books as well as new ones and they don’t smell quite as good.

KIERAN: I’d love to have a bookshop like your grandfather. What’s it like?

JANE: Well, it’s quite big – it’s got two floors and an attic, and he stocks all kinds of books really.

KIERAN: I guess he treasures things like first editions and other rare books.

JANE: Yeah – you might think he’d keep those in the attic or somewhere.

KIERAN: … so they’d be hidden?

JANE: Yeah. But he likes people to know that he has them. So, {{26}}==he puts them out in the shop but makes sure you need a ladder to get them==.

KIERAN: Right. That would prevent any thefts!

JANE: Uhuh.

KIERAN: Does he stock books for children?

JANE: He does. He particularly likes to encourage kids to read; he always says that he used to sit under the stairs as a child with a pile of books and read them all.

KIERAN: Is that where he keeps them, then?

JANE: Not exactly – {{27}}==he’s got a dedicated area on the ground floor with cushions so that parents can enter with their toddlers, go there and spend some time reading to them==.

KIERAN: Oh cool.

JANE: And then there’s a place for pushchairs by the front door. And a café if anyone needs refreshments.

KIERAN: That’s good to know.

JANE: As I said, it’s a big shop and there’s a storage area out the back as well.

KIERAN: Oh, what does he keep there? Books he wants to throw away?

JANE: He hardly ever throws anything away – {{28}}==he just leaves unwanted books by the front door for customers to take==.

KIERAN: Well, that’s very nice.

JANE: Yeah – and {{29}}==books people or institutions have requested, they all go at the far end==.

KIERAN: Oh.

JANE: He thinks it’s best to keep these out of the main shopping area as they’re boxed and new.

KIERAN: Did you get your coursebooks from him?

JANE: Naturally. He stocks books for a lot of the colleges. He used to keep these books on the first floor, but now there’s a new university in my hometown, {{30}}==he’s moved them downstairs to attract the students. They’re actually part of the coffee shop, on low shelves all around it==.

KIERAN: Pretty central then. You’ll have to take me there some time!` },
            { title: 'Part 4', text: `Tree planting now dominates political and popular agendas and is often presented as an easy answer to the climate crisis, as well as a way for business corporations to offset their carbon emissions. But unfortunately, tree planting isn’t as straightforward as some people think. When the wrong trees are planted in the wrong place, it can do considerably more damage than good, failing to help either people or the environment.

Reforestation projects are currently being undertaken on a huge scale in many countries and it’s crucial that the right trees are selected. A mix of species should always be planted, typical of the local natural forest ecosystem and including rare and endangered species in order to create a rich ecosystem. It’s important to avoid non-native species that could become invasive. {{31}}Invasive species are a significant contributor to the current global biodiversity crisis and are often in ==competition== with native species and may threaten their long-term survival.

Restoring biodiversity that will maximise carbon capture is key when reforesting an area, but ideally any reforestation project should have several goals. These could include selecting trees that can contribute to wildlife conservation, {{32}}improve the availability of ==food== for the local community and maintain the stability of soil systems. Meeting as many of these goals as possible, whilst doing no harm to local communities, native ecosystems and vulnerable species, is the sign of a highly successful tree-planting scheme. To ensure the survival and resilience of a planted forest, it’s vital to use tree seeds with appropriate levels of genetic diversity: the amount of genetic variation found within a species essential for their survival. {{33}}Using seeds with low genetic diversity generally lowers the resilience of restored forests, which can make them vulnerable to ==disease== and unable to adapt to climate change.

Choosing the right location for reforestation projects is as important as choosing the right trees. Ultimately, the best area for planting trees would be in formerly forested areas that are in poor condition. It’s better to avoid non-forested landscapes such as natural grasslands, savannas or wetlands as these ecosystems already contribute greatly to capturing carbon. It would also be advantageous to choose an area where trees could provide other benefits, such as recreational spaces. {{34}}Reforesting areas which are currently exploited for ==agriculture== should be avoided as this often leads to other areas being deforested.

Large-scale reforestation projects require careful planning. Making the right decisions about where to plant trees depends on having the right information. {{35}}Having detailed and up-to-date ==maps== identifying high-priority areas for intervention is essential. Drone technology is a useful tool in helping to prioritise and monitor areas of degraded forest for restoration. In Brazil, it’s being used to identify and quantify how {{36}}parts of the Amazon are being devastated by human activities such as rearing ==cattle== and illegal logging.

A good example of where the right trees were picked to achieve a restored forest is in Lampang Province in Northern Thailand. A previously forested site which had been degraded through mining was reforested by a cement company together with Chiang Mai University. After spreading 60 cm of topsoil, they planted 14 different native tree species which included several species of fig. Figs are a keystone species because of the critical role they play in maintaining wildlife populations. {{37}}They are central to tropical reforestation projects as they accelerate the ==speed== of the recovery process by attracting animals and birds which act as natural seed dispersers. This helps to promote diversity through the healthy regrowth of a wide range of plant species. Unlike the majority of fruit trees, figs bear fruit all year round, providing a reliable food source for many species. {{38}}At this site, for example, after only three rainy seasons, ==monkeys== started visiting to eat the fig fruits, naturally dispersing seeds through defecation.

Reforestation projects should always aim to make sure that local communities are consulted and involved in the decision-making process.

The restoration of mangrove forests in Madagascar is an example of a project which has succeeded in creating real benefits for the community. {{39}}Destruction of the mangrove forests had a terrible impact on plant and animal life, and also badly affected the ==fishing== industry, which was a major source of employment for local people living in coastal areas. The reforestation project involved hiring local people to plant and care for the new mangrove trees. Millions of mangrove trees have now been planted which has resulted in the return of a healthy aquatic ecosystem. {{40}}The mangroves also act as a defence against the increased threat of ==flooding== caused by climate change. What’s more, the local economy is more stable and thousands more Madagascans are now able to send their children to school.

One other important point to consider …` }
          ] }
        ]
      }]
    }]
  }],
  extras: [],
  glossary: []
};
