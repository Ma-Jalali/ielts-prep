/* Cambridge IELTS 21 · Listening · Test 3.
   Source: Cambridge IELTS 21 Academic (Cambridge University Press & Assessment), Test 3, Listening; answers checked against
   the book's answer key. Recordings stream from Supabase Storage (bucket ielts-audio, folder cambridge-21): Google Drive blocked the copies there. Ids are the keys of students' saved work: never rename them.
   Key notes: Q3 the key also accepts “two hundred and fifty” (longer than the two-word limit, so only 250 is listed);
   Q11–12, 13–14, 21–22 and 23–24 are “IN EITHER ORDER” pairs (ieMulti). */
window.DEC15_LESSON = {
  id: 'ieb2w1d2003', week: 1, day: 2003, sheet: true, illus: 'headset',
  title: 'Cambridge IELTS 21 · Test 3',
  duration: 'About 30 minutes',
  journey: 'A full Listening test from Cambridge IELTS 21: four parts and 40 questions. A ferry trip to the Shetland Islands, starting a street food business, sustainable fashion fabrics and invasive species.',
  finish: { title: 'Next', text: 'Test 4' },
  sections: [{
    id: 'test', number: '01', minutes: 30, tone: 'teal', art: 'listening',
    title: 'Questions 1–40', subtitle: 'Four parts · 40 questions',
    outcome: 'Take the whole test under exam conditions, then check your answers and read the scripts.',
    activities: [{
      id: 'test', short: 'The test', minutes: 30, grouping: 'Alone',
      title: 'Listening Test 3', goal: 'Open each part in turn, read the questions, then play the recording and answer as you listen.',
      blocks: [{
        type: 'ieExam', id: 'ieb2w1d2003-exam', book: 'Cambridge IELTS 21', test: 3, skill: 'listening', minutes: 30,
        tabs: [
          { label: 'Part 1', topic: 'Ferry to Shetland Islands', note: 'Two friends talk about travelling to the Shetland Islands by ferry.',
            audios: [
              { title: 'Questions 1–10', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T3P1.mp3' }
            ],
            blocks: [
              { type: 'ieGap', id: 'ieb2w1d2003-q1', from: 1, layout: 'notes', title: 'Ferry to Shetland Islands',
                instruction: 'Complete the notes below. Write **ONE WORD AND/OR A NUMBER** for each answer.', rule: 'ONE WORD AND/OR A NUMBER', max: 2,
                text: `- Name of ferry company: [[Northern]] Ferries
- Ferries depart seven times per [[week]] in summer
- Cost for four people with car: a little less than £[[250|two hundred and fifty]]
- Cancellation policy: receive a [[voucher]] (if cancelled a month in advance)
# Advice
- Cabins:
– book one with a [[window]]
– luxury cabins have a TV
- Bring snacks and [[books]] for the children
- A [[blanket]] is required for the dog kennels
- Try to see [[dolphins]] in the morning
- If time, visit [[Drum]] Castle
- The [[Italian]] restaurant in a nearby village is recommended` }
            ] },
          { label: 'Part 2', topic: 'Starting a street food business', note: 'The owner of a street food business gives advice to people who want to start one.',
            audios: [
              { title: 'Questions 11–14', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T3P2.1.mp3' },
              { title: 'Questions 15–20', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T3P2.2.mp3' }
            ],
            blocks: [
              { type: 'ieMulti', id: 'ieb2w1d2003-q11', from: 11, pick: 2, instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which TWO explanations for the popularity of street food are given?',
                options: ['low price', 'locally sourced', 'freshly made', 'convenience', 'unusual food'], answers: ['C', 'E'] },
              { type: 'ieMulti', id: 'ieb2w1d2003-q13', from: 13, pick: 2, instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which TWO places are recommended for new street food businesses?',
                options: ['music festivals', 'food markets', 'weddings', 'parties', 'parks'], answers: ['B', 'E'] },
              { type: 'ieChoice', id: 'ieb2w1d2003-q15', from: 15, instruction: 'Choose the correct letter, **A**, **B** or **C**.',
                items: [
                  { q: 'What does the speaker say about getting equipment for a street food business?',
                    options: ['High quality equipment is a good investment.', 'It’s best to buy second-hand equipment.', 'Renting equipment can be cheap.'], answer: 'B' },
                  { q: 'What advice is given about creating a product for a street food business?',
                    options: ['Provide information about the ingredients.', 'It is important to have an original product.', 'The presentation is an important factor.'], answer: 'C' }
                ] },
              { type: 'ieMatch', id: 'ieb2w1d2003-q17', from: 17, title: 'Street food businesses',
                instruction: 'What problem did the owners of each of the following street food businesses experience? Choose **FOUR** answers from the box and write the correct letter, **A–F**, next to Questions 17–20.',
                boxTitle: 'Problems',
                options: ['Some ingredients were too expensive.', 'The meals took a long time to prepare.', 'They had no money for marketing.', 'It was difficult to get a permit to sell food.', 'A competitor was selling similar food in their area.', 'They worked very long hours.'],
                items: [
                  { q: 'Thai Basil', answer: 'F' },
                  { q: 'Basque', answer: 'A' },
                  { q: 'Lou’s kitchen', answer: 'B' },
                  { q: 'Chip Chop', answer: 'D' }
                ] }
            ] },
          { label: 'Part 3', topic: 'Sustainable fashion', note: 'Two students discuss their research for a project on sustainable fashion.',
            audios: [
              { title: 'Questions 21–24', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T3P3.1.mp3' },
              { title: 'Questions 25–30', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T3P3.2.mp3' }
            ],
            blocks: [
              { type: 'ieMulti', id: 'ieb2w1d2003-q21', from: 21, pick: 2, instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which TWO points do the speakers make about the terms ‘ethical’ and ‘sustainable’ fashion?',
                options: ['Their definitions keep changing.', 'People think they mean the same thing.', 'The term ‘eco-friendly’ is preferable.', 'They are often used imprecisely.', 'Companies should avoid using them on clothing labels.'], answers: ['B', 'D'] },
              { type: 'ieMulti', id: 'ieb2w1d2003-q23', from: 23, pick: 2, instruction: 'Choose **TWO** letters, **A–E**.',
                q: 'Which TWO claims about wool production do the speakers disagree with?',
                options: ['Sheep are generally well-treated.', 'Wool is easy to recycle.', 'Wool is a long-lasting fabric.', 'Wool production involves few chemicals.', 'Sheep do less environmental damage than other livestock.'], answers: ['D', 'E'] },
              { type: 'ieMatch', id: 'ieb2w1d2003-q25', from: 25, title: 'Semi-synthetic fabrics',
                instruction: 'What comment do the speakers make about each of the following semi-synthetic fabrics? Choose **SIX** answers from the box and write the correct letter, **A–H**, next to Questions 25–30.',
                boxTitle: 'Comments',
                options: ['The production process is fuel efficient.', 'It is the least sustainable of alternative fabrics.', 'Production costs are high.', 'It provides additional health benefits.', 'It is not durable in the long-term.', 'It needs to be produced in a certain way to be sustainable.', 'Chemicals required for production can be reused.', 'This is from a wholly sustainable source.'],
                items: [
                  { q: 'Lyocell', answer: 'G' },
                  { q: 'Cupro', answer: 'B' },
                  { q: 'Bamboo', answer: 'F' },
                  { q: 'EcoVero', answer: 'A' },
                  { q: 'Cork', answer: 'H' },
                  { q: 'Hemp', answer: 'D' }
                ] }
            ] },
          { label: 'Part 4', topic: 'Invasive species', note: 'A lecturer talks about invasive species and how to tackle them.',
            audios: [
              { title: 'Questions 31–40', src: 'https://bogagtbkiavnhuohzqzb.supabase.co/storage/v1/object/public/ielts-audio/cambridge-21/C21T3P4.mp3' }
            ],
            blocks: [
              { type: 'ieGap', id: 'ieb2w1d2003-q31', from: 31, layout: 'notes', title: 'Invasive species',
                instruction: 'Complete the notes below. Write **ONE WORD ONLY** for each answer.', rule: 'ONE WORD ONLY', max: 1,
                text: `**Definition:** an animal or plant that causes harm to an environment after being introduced by humans
# An invasive species can be a problem when it:
- eats native species.
- introduces a new [[disease]].
- takes food from native species.
- threatens an entire [[ecosystem]].
# How invasive species spread
- accidentally e.g. via people returning from their [[holiday|holidays]] or on cargo ships
- intentionally e.g. for pest control, or as [[pets]]
# Examples of invasive species
- Rhinella marina (toads)
– were introduced to Australia from Hawaii in 1935 to eat a type of insect that was damaging the [[sugar]] plantations.
– failed to solve the problem and became widespread in the north of Australia.
– are poisonous for any species that eats them and reduce the food available for native frogs.
- Japanese knotweed plants were popular among 19th-century gardeners in the UK.
- Rhododendron plants prevent [[light]] from reaching native plants.
- Grey squirrels from N. America reduce sources of food for the UK’s native red squirrels and spread a [[virus]] that kills red squirrels.
# Tackling invasive species
- Monitoring helps us to understand the [[behaviour|behavior]] of invasive species and the impact they have.
- Setting up a national [[database]] makes it easier to track them.
- Asking the public to [[photograph]] and report them helps with monitoring.` }
            ] },
          { key: true, label: 'Answers & scripts', scripts: [
            { title: 'Part 1', text: `TAMMY: You know when you went to the Shetland Islands last year, Paul? Did you go by ferry or did you fly?

PAUL: We went by ferry, Tammy. I prefer driving to flying – the journey feels like part of the holiday.

TAMMY: Mmm. Which ferry company did you use?

PAUL: There’s only one – it’s called {{1}}==Northern== Ferries. The ferries all leave from Aberdeen.

TAMMY: How frequent are they?

PAUL: The service is pretty limited – there’s only one ferry leaving every evening in summer anyway, seven days a {{2}}==week== – I’m not sure about the winter months. They may only run on four or five days then.

TAMMY: OK. So it’s an overnight trip. I quite like that idea. Leaving at night and waking up as you arrive on the island. Can you remember how much you paid for your tickets?

PAUL: They were really cheap and four people and a car worked out at just under {{3}}==£250==.

TAMMY: Really? I was expecting it to be more like £400 during the peak season.

PAUL: So was I. It’s great value. It’s a good idea to book in advance because I think they get booked up quite quickly – especially during the school holidays.

TAMMY: Yes, I suppose so. I’m just not 100% sure of our plans yet. What if I had to cancel?

PAUL: That could be a problem. I don’t think it’s their policy to give refunds – just a {{4}}==voucher== – which you can use at a later date. But you have to cancel a month in advance to get that.

TAMMY: Right. Well we need to make up our minds quickly then.

PAUL: You’d want to book a cabin too. We booked too late to get a cabin with a {{5}}==window==. They’re more expensive but much nicer than the inner cabins. You don’t have to book a cabin at all but I think it’s worth paying for. They also have luxury cabins, which are only for two people and have a TV – but I wouldn’t bother with those.

TAMMY: No, I agree.

PAUL: The only other thing I can think of is to make sure you bring snacks for the kids. The selection on board is quite limited and not that healthy either.

TAMMY: Mmm. What about wifi on board? Is that any good?

PAUL: Not really. So it’s best to bring some {{6}}==books== for them.

TAMMY: OK. We may need to bring the dog if I can’t get anyone to look after him.

PAUL: We brought ours and it was fine. The kennels on board are OK – they’re quite big – you just need to provide a {{7}}==blanket==.

TAMMY: Uhuh. Sounds good.

PAUL: It was all very easy really – and it was quite an adventure for the kids. They loved being on the sea at night and in the morning keeping a lookout for {{8}}==dolphins== – we saw loads.

TAMMY: Oh, the kids would love that!

PAUL: One other thing. We arrived in Aberdeen hours before the ferry was due to leave so we decided to go somewhere else rather than hang around at the port for so long.

TAMMY: Where did you go?

PAUL: {{9}}==Drum== Castle.

TAMMY: I’ve never heard of it. Is that spelt like the instrument?

PAUL: Yeah. It’s really worth visiting. It’s got an impressive tower and beautiful gardens and ancient woodland.

TAMMY: Sounds lovely. Does it have a restaurant?

PAUL: It’s only got a coffee shop – no restaurant. We looked up restaurants in the area and found an {{10}}==Italian== one in a village nearby. I can check the name of it for you if you’re interested.

TAMMY: Oh thanks Paul that would be ….` },
            { title: 'Part 2', text: `Good evening everyone. My name’s Jon and I run Veg Out, a street food business selling vegan food. Since 2012 I’ve been travelling all around the country cooking vegan food in my converted van and selling it at all kinds of outdoor events. I’m here to give you some advice based on my experience.

The good news is that there’s never been a better time to start your own street food business. Street food continues to grow in popularity. I think there are a couple of reasons for this. The first is that street food is a reaction against fast food. Street food ranges from high quality burgers to vegan curries and everything in between. But while fast food is cheap and easy to find, it’s not particularly good for you. It’s also the same everywhere. What you get with street food on the other hand is something different. {{11}}==People like the idea of trying something they can’t get anywhere else==. {{12}}==They also like seeing food prepared in front of them and which hasn’t come straight out of a freezer==.

You need to think about the best place to sell your street food. People always think music festivals are an obvious place to start but the cost of renting a space can be huge. And there’s always a lot of competition. {{13}}==Food markets, on the other hand, are great because customers are always really interested in food and give great feedback==. {{14}}==And if you can get a spot in your local park – fantastic==. Usually very relaxed but with lots of customers passing by. Once you get established you’ll start getting asked to do parties – which can be really challenging but lots of fun. Having street food at weddings has become quite fashionable too – but you need to really know what you’re doing as everything needs to be perfect.

Setting up a street food business costs a lot less than opening a restaurant or café but you’ll have to buy some basic equipment. {{15}}==I’d try to get things like hobs and fridges second hand if you can==. You can replace them with better quality stuff if your business takes off. Renting is another option but you’ll end up spending more money rather than saving it.

You’ve probably got a good idea about the food you’re planning to sell. I expect you’ve done some research to find out if anyone else is selling a similar product. And you’ll have thought about any possible allergies to nuts or eggs etc. But there’s one thing people don’t always think about and that’s how you’re going to serve it. On a plate? In a bag? Will you provide a fork? Will it all be easily recyclable or reusable? {{16}}==It’s got to be easy to eat and look attractive or customers won’t come back==.

Once you get started, you should be prepared for things to go wrong. Every business faces problems and here are a few examples from street food businesses that I know.

My friends who run Thai Basil started by juggling their street food business with their day jobs in a restaurant. {{17}}==Their work-life balance was non-existent== as they were working til midnight in the restaurant all week and then took their food truck to markets on their days off.

{{18}}==The owners of Basque found it was hard to make a profit because the price of fish – essential for some of their dishes – was so high==. And it was hard to charge customers a lot more for those dishes. So they had to stop focussing on fish dishes and include more vegetarian food.

The owners of Lou’s kitchen were making salads to order from their van and {{19}}==some of their dishes were quite complicated. At one of their first events they ended up with people standing in a long queue for more than 15 minutes== – and many of them lost patience. So make sure whatever you offer can be served quickly and efficiently.

The owners of Chip Chop had found a perfect venue near a beach where there weren’t any other street food trucks. {{20}}==But what they hadn’t realised was that they’d need a special licence – which individual businesses don’t need at markets or festivals. It was a complicated process and in the end they gave up==.

So I hope that’s given you a flavour of ….` },
            { title: 'Part 3', text: `MADDY: Shall we go through our research for our sustainable fashion project?

RYAN: Good idea. I think I’ve done enough reading now.

MADDY: Me too. I’ve learnt such a lot about what sustainability actually means.

RYAN: Mmm, same for me with ethical fashion. I didn’t really appreciate the difference between that and sustainable fashion before doing this research.

MADDY: I know – {{21}}==most people use these terms interchangeably – but in fact the difference is quite distinct when you think about it==. Sustainable relates to the environment and ethical relates more to the way workers or animals are treated.

RYAN: I totally understand why people get confused, though. There are so many other terms used – like ‘eco-friendly’, which is actually quite meaningless.

MADDY: And the way companies use these terms when describing their products doesn’t help. {{22}}==They’re often deliberately vague, I think, and don’t provide enough information about how their products are made==.

RYAN: Yes.

MADDY: It was interesting to read about the debates surrounding wool production and how ethical and sustainable that is. It’s generally considered to be sustainable because it’s a natural product.

RYAN: And it also lasts a long time and can be recycled. All very positive. {{23}}==But I wasn’t convinced by the argument that wool production is sustainable because it doesn’t use many chemicals – what about all the fungicides and insecticides used in sheep farming==?

MADDY: Good point. {{24}}==And I couldn’t find any evidence for the claim about sheep farming being better for the environment than cattle farming==.

RYAN: No – they’re both really bad. I read different reports about how unethical it is to even shear sheep. Some people say it’s cruel but as long as the sheep are kept in good condition I can’t see anything wrong with it.

MADDY: Me neither.

RYAN: Shall we talk about some of the semi-synthetic new fabrics now?

MADDY: OK, let’s do that.

RYAN: Let’s start with Lyocell, I’ve been reading about that.

MADDY: Yeah, that’s the one produced from the pulp of eucalyptus trees, isn’t it?

RYAN: Yes, and what happens with that is really impressive. {{25}}==Over 99% of dissolving agents used in the manufacturing process are used again==.

MADDY: Yeah. Now, there are a few semi-synthetic fabrics that I’d never heard of. Like Cupro, for example.

RYAN: Made from byproducts of the cotton industry to create a kind of vegan silk. But I’m not sure how sustainable this really is as there are so many reports of pollution caused by the manufacturing process.

MADDY: Mmm. {{26}}==It doesn’t compare favourably with all the other sustainable fabrics we’ve looked at==, no.

RYAN: Bamboo is one fabric we’re all familiar with. But I didn’t know that it was only organic bamboo that’s truly sustainable.

MADDY: Me neither. {{27}}==Apparently, the manufacturing process for a significant proportion of bamboo is chemically quite intensive== – which obviously can be quite damaging.

RYAN: EcoVero is an example of a semi-synthetic fabric which is becoming really popular.

MADDY: Probably because {{28}}==manufacturing causes 50 percent fewer emissions and takes up half as much energy== as conventional fabrics. That saves production costs as well as being better for the environment.

RYAN: That’s true. I think demand for cork will continue to grow. It works really well in vegan shoes and bags.

MADDY: Mmm and it’s the only fabric that’s fundamentally sustainable – {{29}}==the cork trees it comes from are renewable and the product itself is both recyclable and biodegradable== – which is unique.

RYAN: And the harvesting process is actually good for the trees. There are no downsides to using this source at all.

MADDY: Hemp is another really good sustainable fabric from a natural source.

RYAN: Yes. {{30}}==Did you know that clothes made from hemp protect the wearer from the sun and it’s also antibacterial==?

MADDY: No, I didn’t. But I did read that it’s quite hard to grow, so perhaps that’s why it’s not as common as you’d think.

RYAN: I’m sure that’ll change.` },
            { title: 'Part 4', text: `Today I’m going to talk about invasive species. Let me start by saying what an invasive species is and what it’s not. Invasive species are any animal or plant that is introduced into an environment by humans, and which is then harmful to that environment. It’s important to be clear that not all introduced species are invasive. Many introduced – or non-native – species thrive in new areas without posing any threat.

In some cases, invasive species have changed the natural world beyond recognition, so let’s look at the different ways they can be problematic. First of all, invasive species may eat native species, or sometimes they may bring a {{31}}==disease== with them, which native species have never faced before and therefore have no defences against. Often the invasive species breed very quickly – which further adds to the problem of native species losing their sources of food. Species invasions are one of the biggest causes of damage in an {{32}}==ecosystem==, actually putting its survival at risk.

So, how do invasive species spread? Without a doubt, the biggest cause is human activity. This could be intentional, or it could be accidental, such as when people who’ve been on {{33}}==holiday== in another country come back with, say, the seeds of plants on their clothes or shoes. Plants and animals, especially insects, arrive in or on the cargo of ships, and then escape into their new ‘home’. But sometimes humans deliberately move animals and plants around the world, for example to use them to control pests on farms, or to be {{34}}==pets==. This can go very wrong if those animals and plants move into wild settings and start breeding or begin growing in ways that weren’t predicted.

Let’s now look at an example of an invasive species here in Australia: Rhinella marina is a species of toad that was deliberately introduced from Hawaii in 1935 as a form of biological control. It was hoped that the toads would eat the grey-backed beetles responsible for destroying crops of {{35}}==sugar== on many of the plantations. At first, just a handful of toads were released by scientists into Queensland, but this number soon grew as other states followed suit. Within two years, 62,000 young toads had been released into the wild. The toads did nothing to protect the plantations, but they did reproduce rapidly and could soon be found all over the northern half of the country. The toads are poisonous at every stage of their life cycle, and anything that eats them will die.

My second example regarding invasive species is the United Kingdom. Actually, there are more than three-thousand invasive species there, including some that are extremely common. Some invasive plants, such as Japanese knotweed, have had a devastating impact on parts of the UK. Gardeners in the nineteenth century considered it a beautiful ornamental plant – which it is, when it’s kept under control – but it soon spread into the countryside and remains a problem even to this day as it’s so hard to eradicate. Another invasive plant is rhododendrons, which can be found in UK parks and woodlands. Their introduction dates back to 1763, but they’re now seen as harmful because they block out so much {{36}}==light== that native wild flowers can’t grow beneath them.

And then there are grey squirrels, which are one invasive species almost everyone in the UK will have come across. They were brought to the UK from North America and introduced to private estates around the 1870s but are now found everywhere, from forests to city squares. Grey squirrels have outcompeted the smaller, native red squirrels. They both eat the same food, and the grey squirrels carry a type of {{37}}==virus== that is deadly to the red squirrels. Red squirrel populations have collapsed, and there are only a handful of sites left in the UK where they’re found.

An important question for ecologists worldwide is, what can we do to tackle the problem of invasive species? The first step in controlling invasive species is learning about the {{38}}==behaviour== of new species coming into the country. Monitoring is an important part of this, so that we can know if the new species begins to have a negative impact in its new environment. One effective way to keep track of invasive species is to create a {{39}}==database== for the whole country. That way, all relevant authorities and agencies can share important information and take whatever action’s needed. But the public also have a vital role to play in this process. They should be encouraged to {{40}}==photograph== harmful species – because this helps with identification – and then to report when and where these were observed. But it’s important to tell people not to destroy or even touch what they’ve found.

Now, I’m going to move on to …` } ] }
        ]
      }]
    }]
  }],
  extras: [],
  glossary: []
};
