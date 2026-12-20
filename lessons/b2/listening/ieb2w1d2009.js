/* Cambridge IELTS 19 · Listening · Test 1.
   Source: Cambridge IELTS 19 Academic (Cambridge University Press & Assessment), Test 1, Listening; answers checked against
   the book's answer key. Recordings stay in Google Drive and stream through the ielts-audio relay (each file id is listed in public.ielts_audio), as in the exercises. Ids are the keys of students' saved work: never rename them.
   Notes: Q1 accepts 69 / sixty-nine (as the key does); Q9 accepts 4.95 (the £ is printed before the gap; £4.95 is also
   accepted). Questions 21&22 and 23&24 are IN EITHER ORDER in the key (ieMulti pairs). In the scripts each pair is marked
   in the order heard: {{21}} = designs and colours (D), {{22}} = preventing waste (B); {{23}} = medical products (A),
   {{24}} = weight (E). The map for 16–20 (Farley House) is cropped from the book. The scripts are the book's audioscripts;
   the dotted lines the book prints between sections of a recording (where the recording pauses) are left out, and the
   book's italic "your" (Part 3) is plain here. */
window.DEC15_LESSON = {
  id: 'ieb2w1d2009', week: 1, day: 2009, sheet: true, illus: 'headset',
  title: 'Cambridge IELTS 19 · Test 1',
  duration: 'About 30 minutes',
  journey: 'A full Listening test from Cambridge IELTS 19: four parts and 40 questions. School visits to a country park, news from a twinning association, students’ food projects and food trends, and the Neolithic site at Céide Fields.',
  finish: { title: 'Next', text: 'Test 10' },
  sections: [{
    id: 'test', number: '01', minutes: 30, tone: 'teal', art: 'listening',
    title: 'Questions 1–40', subtitle: 'Four parts · 40 questions',
    outcome: 'Take the whole test under exam conditions, then check your answers and read the scripts.',
    activities: [{
      id: 'test', short: 'The test', minutes: 30, grouping: 'Alone',
      title: 'Listening Test 9', goal: 'Open each part in turn, read the questions, then play the recording and answer as you listen.',
      blocks: [{
        type: 'ieExam', id: 'ieb2w1d2009-exam', book: 'Cambridge IELTS 19', test: 1, skill: 'listening', minutes: 30,
        tabs: [
          { label: 'Part 1', topic: 'Hinchingbrooke Country Park', note: 'A teaching assistant phones a park ranger to ask about educational visits to the park for two classes.',
            audios: [
              { title: 'Questions 1–10', src: 'https://drive.google.com/file/d/1qKvuedXcmUYua6qoAUzgdFFyKInEnSRB/view' }
            ],
            blocks: [
              { type: 'ieGap', id: 'ieb2w1d2009-q1', from: 1, layout: 'notes', title: 'Hinchingbrooke Country Park',
                instruction: 'Complete the notes below. Write **ONE WORD AND/OR A NUMBER** for each answer.',
                rule: 'ONE WORD AND/OR A NUMBER', max: 2,
                text: `# The park
Area: [[69|sixty-nine]] hectares
Habitats: wetland, grassland and woodland
Wetland: lakes, ponds and a [[stream]]
Wildlife includes birds, insects and animals
# Subjects studied in educational visits include
Science: Children look at [[data]] about plants, etc.
Geography: includes learning to use a [[map]] and compass
History: changes in land use
Leisure and tourism: mostly concentrates on the park’s [[visitors]]
Music: Children make [[sounds]] with natural materials, and experiment with rhythm and speed.
# Benefits of outdoor educational visits
They give children a feeling of [[freedom]] that they may not have elsewhere.
Children learn new [[skills]] and gain self-confidence.
# Practical issues
Cost per child: £[[4.95|£4.95]]
Adults, such as [[leaders]], free` }
            ] },
          { label: 'Part 2', topic: 'Stanthorpe Twinning Association', note: 'A member of a town twinning association talks to members about recent events and the visit of their French guests.',
            audios: [
              { title: 'Questions 11–20', src: 'https://drive.google.com/file/d/1qMxYdVUTQovcaRBD0MVJRYcYPfVcORAG/view' }
            ],
            blocks: [
              { type: 'ieChoice', id: 'ieb2w1d2009-q11', from: 11, title: 'Stanthorpe Twinning Association',
                instruction: 'Choose the correct letter, **A**, **B** or **C**.',
                items: [
                  { q: 'During the visit to Malatte, in France, members especially enjoyed',
                    options: ['going to a theme park.', 'experiencing a river trip.', 'visiting a cheese factory.'], answer: 'B' },
                  { q: 'What will happen in Stanthorpe to mark the 25th anniversary of the Twinning Association?',
                    options: ['A tree will be planted.', 'A garden seat will be bought.', 'A footbridge will be built.'], answer: 'A' },
                  { q: 'Which event raised most funds this year?',
                    options: ['the film show', 'the pancake evening', 'the cookery demonstration'], answer: 'B' },
                  { q: 'For the first evening with the French visitors host families are advised to',
                    options: ['take them for a walk round the town.', 'go to a local restaurant.', 'have a meal at home.'], answer: 'C' },
                  { q: 'On Saturday evening there will be the chance to',
                    options: ['listen to a concert.', 'watch a match.', 'take part in a competition.'], answer: 'A' }
                ] },
              { type: 'ieMatch', id: 'ieb2w1d2009-q16', from: 16,
                instruction: 'Label the map below. Write the correct letter, **A–H**, next to Questions 16–20.',
                letters: 8, src: 'assets/lessons/c19/t1-l-map.jpg',
                alt: 'Map of Farley House, with a compass (north at the top). The Car park is at the bottom (south). A path goes north from the car park and divides to run up both sides of the Old stables and the House, which stand one above the other in the middle. The Old stables are a building round a courtyard open to the south; G is at its north-west corner, by the words "Old stables", and H is in its south-east corner. Above the stables is the House, with a semicircular part on its west side. On the west, a short path leads from the house across the western path to E, beside a large lake that curves along the left (west) side of the map. At the north end of the western path, B is in a loop of the path at the northern end of the larger lake. From there a path runs north-east between trees to A at the top of the map. C is at the north-east corner of the house, at the end of a short path from the eastern path. A path runs north-east from the eastern path to D, a rectangular area near a smaller lake in the north-east. Further south, a path runs east from the eastern path to F, near a group of trees in the east.',
                items: [
                  { q: 'Farm shop', answer: 'G' },
                  { q: 'Disabled entry', answer: 'C' },
                  { q: 'Adventure playground', answer: 'B' },
                  { q: 'Kitchen gardens', answer: 'D' },
                  { q: 'The Temple of the Four Winds', answer: 'A' }
                ] }
            ] },
          { label: 'Part 3', topic: 'Food projects and food trends', note: 'Two students, Colin and Marie, talk about their food projects and an article about food trends.',
            audios: [
              { title: 'Questions 21–30', src: 'https://drive.google.com/file/d/1qTB6aCdPJu5ZBx4GaRjiPXuF3pxHLy78/view' }
            ],
            blocks: [
              { type: 'ieMulti', id: 'ieb2w1d2009-q21', from: 21, pick: 2,
                instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which **TWO** things did Colin find most satisfying about his bread reuse project?',
                options: ['receiving support from local restaurants', 'finding a good way to prevent waste', 'overcoming problems in a basic process', 'experimenting with designs and colours', 'learning how to apply 3-D printing'],
                answers: ['B', 'D'] },
              { type: 'ieMulti', id: 'ieb2w1d2009-q23', from: 23, pick: 2,
                instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which **TWO** ways do the students agree that touch-sensitive sensors for food labels could be developed in future?',
                options: ['for use on medical products', 'to show that food is no longer fit to eat', 'for use with drinks as well as foods', 'to provide applications for blind people', 'to indicate the weight of certain foods'],
                answers: ['A', 'E'] },
              { type: 'ieMatch', id: 'ieb2w1d2009-q25', from: 25, title: 'Food trends',
                instruction: 'What is the students’ opinion about each of the following food trends? Choose **SIX** answers from the box and write the correct letter, **A–H**, next to Questions 25–30.',
                boxTitle: 'Opinions',
                options: [
                  'This is only relevant to young people.',
                  'This may have disappointing results.',
                  'This already seems to be widespread.',
                  'Retailers should do more to encourage this.',
                  'More financial support is needed for this.',
                  'Most people know little about this.',
                  'There should be stricter regulations about this.',
                  'This could be dangerous.'
                ],
                items: [
                  { q: 'Use of local products', answer: 'D' },
                  { q: 'Reduction in unnecessary packaging', answer: 'G' },
                  { q: 'Gluten-free and lactose-free food', answer: 'C' },
                  { q: 'Use of branded products related to celebrity chefs', answer: 'B' },
                  { q: 'Development of ‘ghost kitchens’ for takeaway food', answer: 'F' },
                  { q: 'Use of mushrooms for common health concerns', answer: 'H' }
                ] }
            ] },
          { label: 'Part 4', topic: 'Céide Fields', note: 'A student gives a presentation about the Céide Fields, a Neolithic site in the northwest of Ireland.',
            audios: [
              { title: 'Questions 31–40', src: 'https://drive.google.com/file/d/1rN0K4DC5ExUlsZP9dRWfXQSDucIilgZy/view' }
            ],
            blocks: [
              { type: 'ieGap', id: 'ieb2w1d2009-q31', from: 31, layout: 'notes',
                instruction: 'Complete the notes below. Write **ONE WORD ONLY** for each answer.',
                rule: 'ONE WORD ONLY', max: 1,
                title: 'Céide Fields',
                text: `- an important Neolithic archaeological site in the northwest of Ireland
# Discovery
- In the 1930s, a local teacher realised that stones beneath the bog surface were once [[walls]].
- His [[son]] became an archaeologist and undertook an investigation of the site:
– a traditional method used by local people to dig for [[fuel]] was used to identify where stones were located
– carbon dating later proved the site was Neolithic.
- Items are well preserved in the bog because of a lack of [[oxygen]].
# Neolithic farmers
- Houses were [[rectangular]] in shape and had a hole in the roof.
- Neolithic innovations include:
– cooking indoors
– pots used for storage and to make [[lamps]].
- Each field at Céide was large enough to support a big [[family]].
- The fields were probably used to restrict the grazing of animals – no evidence of structures to house them during [[winter]].
# Reasons for the decline in farming
- a decline in [[soil]] quality
- an increase in [[rain]]` }
            ] },
          { key: true, label: 'Answers & scripts', scripts: [
            { title: 'Part 1', text: `SALLY: Good morning. Hinchingbrooke Country Park, Sally speaking. I’m one of the rangers.

JOHN: Oh hello. My name’s John Chapman, and I’m a teaching assistant at a local primary school. I’ve been asked to arrange a visit to the park for two of our classes.

SALLY: OK. What would you like to know?

JOHN: Well, I’m new to this area, so perhaps you could tell me something about the park first, please.

SALLY: Of course. {{1}}Altogether the park covers 170 acres, that’s ==69== hectares. There are three main types of habitat: wetland, grassland and woodland. The woods are well established and varied, with an oak plantation, and other areas of mixed species.

JOHN: Right.

SALLY: The wetland is quite varied, too. The original farmland was dug up around 40 years ago to extract gravel. Once this work was completed, the gravel pits filled with water, forming the two large lakes. There are also several smaller ones, {{2}}ponds and a ==stream== that flows through the park.

JOHN: OK, so I suppose with these different habitats there’s quite a variety of wildlife.

SALLY: There certainly is – a lot of different species of birds and insects, and also animals like deer and rabbits.

JOHN: And I understand you organise educational visits for school parties.

SALLY: That’s right. We can organise a wide range of activities and adapt them to suit all ages.

JOHN: Can you give me some examples of the activities?

SALLY: Well, one focus is on science, where we help children to discover and study plants, trees and insects. {{3}}They also collect and analyse ==data== about the things they see.

JOHN: Uhuh.

SALLY: Another focus is on geography. The park is a great environment to learn and {{4}}practise reading a ==map== and using a compass to navigate around the park.

JOHN: Do you do anything connected with history?

SALLY: Yes, we do. For instance, the children can explore how the use of the land has changed over time. Then there’s leisure and tourism.

JOHN: {{5}}That focuses on your ==visitors==, I would imagine.

SALLY: Yes, mostly. The children find out about them, their requirements, the problems they may cause and how we manage these. And another subject we cover is music: {{6}}here the children experiment with natural materials to create ==sounds== and explore rhythm and tempo.

JOHN: That must be fun!

SALLY: Most children really enjoy it.

SALLY: And of course, all the activities are educational, too. Learning outside the classroom encourages children to be creative, and to explore and discover for themselves.

JOHN: {{7}}I would imagine they get a sense of ==freedom== that might not be a normal part of their lives.

SALLY: That’s right. And very often the children discover that they can do things they didn’t know they could do, {{8}}and they develop new ==skills==. This gives them greater self-confidence.

JOHN: It sounds great. So, what about the practical side of it? How much does it cost for a full-day visit? We would expect to bring between 30 and 40 children.

SALLY: {{9}}If there are over 30, it costs £==4.95== for each child who attends on the day. We invoice you afterwards, so you don’t pay for children who can’t come because of sickness, for example. {{10}}There’s no charge for ==leaders== and other adults – as many as you want to bring.

JOHN: That sounds very fair. Well, thanks for all the information. I’ll need to discuss it with my colleagues, and I hope to get back to you soon to make a booking.

SALLY: We’ll look forward to hearing from you. Goodbye.

JOHN: Goodbye, and thank you.` },
            { title: 'Part 2', text: `It’s great to see so many members of the Twinning Association here tonight. Since the twinning link between our two towns, Stanthorpe here in England and Malatte in France, was established, the relationship between the towns has gone from strength to strength.

Last month, 25 members of the association from Stanthorpe spent a weekend in Malatte. Our hosts had arranged a great programme. We learned how cheese is produced in the region and had the chance to taste the products. The theme park trip had to be cancelled, but we all had a great time on {{11}}==the final boat trip down the river – that was the real highlight==.

This is a special year for the Association because it’s 25 years since we were founded. In Malatte, they’re planning to mark this by building a footbridge in the municipal park. We’ve been discussing what to do here and {{12}}==we’ve decided to plant a poplar tree in the museum gardens==. We considered buying a garden seat to put there, but the authorities weren’t happy with that idea.

In terms of fundraising to support our activities, we’ve done very well. {{13}}==Our pancake evening was well attended and made record profits==. And everyone enjoyed the demonstration of French cookery, which was nearly as successful. Numbers for our film show were limited because of the venue so we’re looking for somewhere bigger next year.

We’re looking forward to welcoming our French visitors here next week, and I know that many of you here will be hosting individuals or families. The coach from France will arrive at 5 pm on Friday. Don’t try to do too much that first evening as they’ll be tired, so {{14}}==have dinner in the house or garden rather than eating out==. The weather looks as if it’ll be OK so you might like to plan a barbecue. Then the next morning’s market day in town, and that’s always a good place to stroll round.

On Saturday evening, we’ll all meet up at the football club, where once again {{15}}==we’ll have Toby Sharp and his band performing English and Scottish country songs==. Toby will already be well known to many of you as last year he organised our special quiz night and presented the prizes.

Now on Sunday, we’ll be taking our visitors to Farley House. You may not all be familiar with it, so here’s a map to help you. You can see the car park at the bottom of the map. There’s an excellent farm shop in the grounds where our visitors can buy local produce – {{16}}==it’s in the old stables, which is the first building you come to==. They’re built round a courtyard, and the shop’s ==in the far corner on the left==. There’s also a small café on the right as you go in.

I know that one or two of our visitors may not be all that mobile. The main entrance to the house has a lot of steps so you might want to use the disabled entry. {{17}}==This is on the far side of the house from the car park==.

Children will probably be most interested in the adventure playground. {{18}}==That’s at the northern end of the larger lake, in a bend on the path that leads to the lake==. There’s lots for children to do there.

There are a number of lovely gardens near the house. {{19}}==The kitchen gardens are rectangular and surrounded by a wall. They’re to the north-east of the house, quite near the smaller lake==. They’re still in use and have a great collection of fruit and vegetables.

The Temple of the Four Winds is a bit more of a walk – but it’s worth it. Take the path from the car park and go past the western sides of the stables and the house. Then {{20}}==when the path forks, take the right-hand path. Go up there with the woods on your left and the temple is right at the end==. There are great views over the whole area.

OK, so that’s …` },
            { title: 'Part 3', text: `COLIN: I haven’t seen you for a bit, Marie.

MARIE: No. I’ve been busy with my project.

COLIN: You’re making a vegan alternative to eggs, aren’t you? Something that doesn’t use animal products?

MARIE: Yes. I’m using chickpeas. I had two main aims when I first started looking for an alternative to eggs, but actually I’ve found chickpeas have got more advantages.

COLIN: Right.

MARIE: But how about your project on reusing waste food – you were looking at bread, weren’t you?

COLIN: Yes. It’s been hard work, but I’ve enjoyed it. The basic process was quite straightforward – breaking the stale bread down to a paste then reforming it.

MARIE: But you were using 3-D printing, weren’t you, to make the paste into biscuits?

COLIN: Yeah, I’d used that before, but in this project, {{21}}==I had time to play around with different patterns for the biscuits and finding how I could add fruit and vegetables to make them a more appetising colour, and I was really pleased with what I managed to produce==.

MARIE: {{22}}==It must’ve been a great feeling to make something appetising out of bits of old bread that would’ve been thrown away otherwise==.

COLIN: ==It was==. And I’m hoping that some of the restaurants in town will be interested in the biscuits. I’m going to send them some samples.

MARIE: I came across something on the internet yesterday that might interest you. It was a company that’s developed touch-sensitive sensors for food labels.

COLIN: Mmm?

MARIE: It’s a special sort of label on the food package. When the label’s smooth, the food is fresh and then when you can feel bumps on the label, that means the food’s gone bad. It started off as a project to help visually impaired people know whether food was fit to eat or not.

COLIN: Interesting. So just solid food?

MARIE: No, things like milk and juice as well. But actually, {{23}}==I thought it might be really good for drug storage in hospitals and pharmacies==.

COLIN: ==Right==. And coming back to food, maybe it’d be possible to use it for other things besides freshness. {{24}}Like ==how many kilograms a joint of meat is, for example==.

MARIE: ==Yes==, there’s all sorts of possibilities.

COLIN: I was reading an article about food trends predicting how eating habits might change in the next few years.

MARIE: Oh – things like {{25}}==more focus on local products==? That seems so obvious, but the shops are still full of imported foods.

COLIN: ==Yes, they need to be more proactive to address that==.

MARIE: ==And somehow motivate consumers to change, yes==.

COLIN: One thing everyone’s aware of is {{26}}==the need for a reduction in unnecessary packaging== – but just about everything you buy in supermarkets is still covered in plastic. The government needs to do something about it.

MARIE: ==Absolutely. It’s got to change==.

COLIN: Do you think there’ll be more interest in gluten- and lactose-free food?

MARIE: For people with allergies or food intolerances? I don’t know. {{27}}==Lots of people I know have been buying that type of food for years now==.

COLIN: ==Yes, even if they haven’t been diagnosed with an allergy==.

MARIE: That’s right. One thing I’ve noticed is the number of branded products related to celebrity chefs – people watch them cooking on TV and then buy things like spice mixes or frozen foods with the chef’s name on … {{28}}==I bought something like that once, but I won’t again==.

COLIN: ==Yeah – I bought a ready-made spice mix for chicken which was supposed to be used by a chef I’d seen on television, and it didn’t actually taste of anything==.

MARIE: Mm. Did the article mention ‘ghost kitchens’ used to produce takeaway food?

COLIN: No. What are they?

MARIE: Well, they might have the name of a restaurant, but actually they’re a cooking facility just for delivery meals – the public don’t ever go there. But {{29}}==people aren’t aware of that – it’s all kept very quiet==.

COLIN: ==So people don’t realise the food’s not actually from the restaurant==?

MARIE: Right.

COLIN: Did you know more and more people are using all sorts of different mushrooms now, to treat different health concerns? Things like heart problems?

MARIE: Hmm. {{30}}==They might be taking a big risk there==.

COLIN: ==Yes, it’s hard to know which varieties are safe to eat==. Anyway maybe now …` },
            { title: 'Part 4', text: `For my presentation today, I’m going to talk about the Céide Fields in the northwest of Ireland, one of the largest Neolithic sites in the world. I recently visited this site and observed the work that is currently being done by a team of archaeologists there.

The site was first discovered in the 1930s by a local teacher, Patrick Caulfield. He noticed that when local people were digging in the bog, they were constantly hitting against what seemed to be {{31}}==rows of stones. He realised that these must be walls== and that they must be thousands of years old for them to predate the bog which subsequently grew over them.

He wrote to the National Museum in Dublin to ask them to investigate, but no one took him seriously. It wasn’t until 40 years later, when {{32}}==Patrick Caulfield’s son Seamus, who had become an archaeologist== by then, began to explore further. He inserted iron probes into the bog to map the formation of the stones, {{33}}==a traditional method which local people had always used for finding fuel== buried in the bog for thousands of years. Carbon dating later proved that the site was over 5,000 years old and was the largest Neolithic site in Ireland.

Thanks to the bog which covers the area, the remains of the settlement at Céide Fields, which is over 5,000 years old, are extremely well-preserved. A bog is 90 percent water; its soil is so saturated that when the grasses and heathers that grow on its surface die, they don’t fully decay but accumulate in layers. {{34}}==Objects remain so well preserved in these conditions because of the acidity of the peat and the deficiency of oxygen==. At least 175 days of rain a year are required for this to happen; this part of Ireland gets an average of 225 days.

The Neolithic farmers at Céide would have enjoyed several centuries of relative peace and stability. Neolithic farmers generally lived in larger communities than their predecessors, with a number of houses built around a community building. As they lived in permanent settlements, Neolithic farmers were able to build bigger {{35}}==houses. These weren’t round as people often assume, but rectangular== with a small hole in the roof that allowed smoke to escape. This is one of many innovations and indicates that the Neolithic farmers were the first people to cook indoors. Another new technology that Neolithic settlers brought to Ireland was pottery. Fragments of Neolithic pots have been found in Céide and elsewhere in Ireland. The pots were used for many things; as well as for storing food, pots were filled with a small amount of fat and when this was set alight, {{36}}==they served as lamps==.

It’s thought that the Céide Fields were mainly used as paddocks for animals to graze in. Evidence from the Céide Fields suggests that {{37}}==each plot of land was of a suitable size to sustain an extended family==. They may have used a system of rotational grazing in order to prevent over-grazing and to allow for plant recovery and regrowth. This must have been a year-round activity as {{38}}==no structures have been found which would have been used to shelter animals in the winter==.

However, archaeologists believe that this way of life at Céide ceased abruptly. Why was this? Well, several factors may have contributed to the changing circumstances. {{39}}==The soil would have become less productive== and led to the abandonment of farming. The crop rotation system was partly responsible for this as it would have been very intensive and was not sustainable. But there were also climatic pressures too. The farmers at Céide would have enjoyed a relatively dry period, but this began to change and the conditions became wetter as {{40}}==there was a lot more rain==. It was these conditions that encouraged the bog to form over the area which survives today.

So now I’d like to show you some …` }
          ] }
        ]
      }]
    }]
  }],
  extras: [],
  glossary: []
};
