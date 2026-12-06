/* IELTS · Writing Task 1 (Academic) · Learn · Lesson 8 — Maps.
   A Learn lesson on one page (js/sheet.js, learnPage). The teacher's video comes first ("Lesson 8" in the
   Google Drive folder 1G34gAQJ3Qc0ghn6vpNfyfXQYTdnmeY37; the id is also in public.ielts_audio for the 'ielts-audio' relay).
   Then the training from the teacher's booklet (verbs for changes, the passive, location, paragraph starters, noun forms),
   four exercises, and the model answer in a fold with the useful expressions highlighted (==…==).
   Map: assets/lessons/wt1/l8-youngsville.jpg (cropped from the booklet).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w3d8', week: 3, day: 8, sheet: true, illus: 'map',
  title: 'Maps',
  duration: 'About 90 minutes',
  journey: 'How to describe a place that has changed: the verbs for building, removing and replacing, the passive, words for location, and how to organise the paragraphs. Watch the video first.',
  finish: { title: 'Next', text: 'Overview' },
  learn: {
    tags: ['Task 1', 'Maps'],
    jump: [['xl-videos', 'Video', 'play'], ['xl-plan', 'The plan', 'target'], ['xl-words', 'Words for change', 'repeat'], ['xl-where', 'Location', 'map'], ['xl-map', 'The maps', 'eye'], ['xl-ex', 'Exercises', 'pen'], ['xl-model', 'Model answer', 'eye'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'videos', anchor: 'xl-videos', kicker: 'Watch first', title: 'A video from your teacher', intro: 'Watch it before you read on. You can pause, go back and watch again as often as you like.',
        items: [{ title: 'Maps', note: 'How to describe maps in Task 1.', src: 'https://drive.google.com/file/d/1AgyYoeTls6Ufgyc1_LvQAfqK4ifT9mM1/view' }] },
      { type: 'key', title: 'The big idea', text: 'Map tasks usually show **one place at two times**. You describe what was **built**, what was **removed**, what was **replaced** and what **stayed the same**.', sub: 'Most of your verbs will be **passive**: who built the stadium is not important; that it *was built* is.' },
      { type: 'steps', anchor: 'xl-plan', kicker: 'Training · Plan', title: 'Four paragraphs for a map',
        items: [
          { t: 'Introduction', d: 'What the maps show, the place and the years.' },
          { t: 'Overview', d: 'The **biggest** change in one or two sentences: *from rural to urban*, *more modern*, *less green*.' },
          { t: 'Body 1: one area', d: 'For example, the south, or the area around one building.' },
          { t: 'Body 2: another area', d: 'For example, the north. Start with *Turning to …*' }] },
      { type: 'note', tone: 'info', title: 'Which tense?', text: 'Two past dates: the **past simple passive** (*was built*). A map of the future or a plan: the **future passive** (*will be built*, *is going to be replaced*). Something that is still the same: *remained*, *was left*.' },

      { type: 'tabs', anchor: 'xl-words', kicker: 'Training · Words', title: 'Words for change', intro: 'Learn them in the passive: that is how you will use them. Tap a tab.',
        items: [
          { label: 'Buildings', icon: 'hash', lead: 'Things that are built, removed or changed.', blocks: [
            { type: 'table', head: ['Example', 'Verbs', 'Meaning'], rows: [
              ['The houses ==were demolished==.', 'demolish, knock down, pull down', 'Removed'],
              ['A stadium ==was built== in the north-east.', 'build, construct, erect, open', 'New'],
              ['The old factory ==was converted into== flats.', 'renovate, modernise, convert into', 'Changed'],
              ['The railway ==was extended== northwards.', 'extend, expand, enlarge', 'Made bigger'],
              ['The houses ==were replaced by== skyscrapers.', 'replace (A **with / by** B)', 'One thing in the place of another']] }] },
          { label: 'Trees and land', icon: 'map', lead: 'Green areas and open land.', blocks: [
            { type: 'table', head: ['Example', 'Verbs', 'Meaning'], rows: [
              ['Trees ==were planted== along the river.', 'plant', 'New trees'],
              ['All of the trees ==were cut down==.', 'cut down, clear', 'Trees removed'],
              ['The woodland ==was cleared to make way for== a park.', 'clear (land) to make way for', 'Land made ready for something'],
              ['The area ==was transformed== into an industrial estate.', 'develop, redevelop, transform, urbanise', 'A whole area changed']] }] },
          { label: 'No change', icon: 'ok', lead: 'Say what stayed the same: it helps the reader.', blocks: [
            { type: 'table', head: ['Example', 'Expression'], rows: [
              ['The hospital ==remained unchanged==.', 'remain (unchanged)'],
              ['The school ==was left as it was==.', 'was left / stayed as it was'],
              ['The picnic area ==disappeared==.', 'disappear']] },
            { type: 'note', tone: 'warn', title: 'No passive with these', text: '*remain*, *disappear*, *happen*, *occur*, *take place* have no object, so they are never passive: ~~was disappeared~~, ~~was happened~~.' }] }] },

      { type: 'table', anchor: 'xl-where', kicker: 'Training · Location', title: 'Where is it?', wide: true,
        head: ['Example', 'Expression', 'Meaning'],
        rows: [
          ['The stadium is ==in the north-east of== the town.', 'in the north of', 'inside the area'],
          ['The marina is ==to the east of== the station.', 'to the north of', 'outside the area, next to it'],
          ['The trees ==north of the river== were cleared.', 'north of the river', 'on that side of something'],
          ['A car park was built ==next to== the stadium.', 'next to / beside / near', 'close to'],
          ['The school is ==opposite== the factory.', 'opposite', 'facing, on the other side'],
          ['The houses ==along== the railway line were demolished.', 'along', 'in a line beside'],
          ['A marina was built ==at the mouth of== the river.', 'at the mouth of', 'where a river meets the sea']] },
      { type: 'chips', title: 'Start a body paragraph', intro: 'Use one of these to move the reader to a new area of the map.',
        groups: [{ label: 'Followed by a noun', items: ['Turning to the north, …', 'With regard to the south, …', 'As regards the town centre, …', 'Regarding the area around the lake, …', 'In terms of transport, …'] }] },

      { type: 'image', anchor: 'xl-map', src: 'assets/lessons/wt1/l8-youngsville.jpg', alt: 'Two maps of Youngsville, 1990 and 2010, showing a river, a lake, a hospital, a school, an airport, houses, trees, and in 2010 factories, skyscrapers, a stadium, a park and a marina.', caption: '*The maps below show the changes that took place in Youngsville in New Zealand over a 20-year period from 1990 to 2010.*', size: 'wide' },
      { type: 'reveal', title: 'Look at the maps first', intro: 'Answer each question, then tap to check.',
        items: [
          { q: 'What is the most noticeable difference between the two maps?', a: 'Youngsville became **much more developed**: most of the trees and houses were replaced by industry, tall buildings and leisure facilities.' },
          { q: 'Was the town more or less residential in 2010?', a: '**Less** residential: all of the houses disappeared.' },
          { q: 'Were there more or fewer trees in 2010?', a: '**Far fewer**: only a few trees near the lake remained.' },
          { q: 'Were the changes dramatic or slight?', a: '**Dramatic**.' },
          { q: 'What were the biggest changes north of the river?', a: 'A **park and a golf course** replaced most of the trees, and a **stadium** with a car park replaced the houses in the north-east. The railway was extended north, and a marina was built.' },
          { q: 'What happened to the houses and trees along the railway line, south of the river?', a: 'They were **knocked down and cut down**, and **skyscrapers** were built in their place.' }] },

      { type: 'exercises', anchor: 'xl-ex', kicker: 'Practice', title: 'Four exercises', intro: 'Exercises 1 and 2 use the Youngsville maps above.',
        items: [
          { id: 'ieb2w3d8-e1', title: 'Complete the model text', kind: 'Choose from a box', tip: 'Example: *The maps show the **developments** that took place…* Use each word once.',
            blocks: [{ type: 'ieGap', id: 'ieb2w3d8-e1-q1', from: 1, layout: 'summary', title: 'Youngsville, 1990–2010', instruction: 'Choose the right word from the box for each gap.', bankTitle: 'Words', bankFirst: true,
              bank: ['residential', 'experienced', 'noticeable', 'houses', 'factories', 'facilities', 'construction', 'corner', 'comparison'],
              text: 'The maps show the developments that took place in the coastal town of Youngsville over a 20-year period from 1990 to 2010.\n\nOverall, a [[I]] of the two maps reveals a change from a largely rural to a mainly urban landscape.\n\nIn 1990, the town was a much greener [[A]] area, with a large number of trees and individual houses, but over the next 20 years it [[B]] a number of dramatic changes. The most [[C]] change is that all of the trees south of the River Alanah were cut down, and all the [[D]] along the railway line were knocked down and replaced by skyscrapers. Moreover, a new industrial estate with [[E]] and a warehouse was built around the airport and the school.\n\nTurning to the north of the map, only a few trees north of the river remained. Most of them were cleared to make way for a park, a golf course and car parking [[F]]. Further developments were the [[G]] of a stadium near the north-east [[H]] of the lake and a new stretch of railway running north across the river. A marina was also built at the mouth of the river.' }] },
          { id: 'ieb2w3d8-e2', title: 'Nouns into passive verbs', kind: 'Rewriting', tip: 'Example: *There were spectacular changes in the area.* → *The area **was changed** spectacularly.* The noun becomes a passive verb, and the adjective becomes an adverb.',
            blocks: [{ type: 'ieGap', id: 'ieb2w3d8-e2-q1', from: 1, layout: 'short', instruction: 'Complete each sentence with a passive verb and an adverb.',
              text: 'There were dramatic developments in the town centre. → The town centre [[was dramatically developed|was developed dramatically]].\nThere was a complete transformation of the neighbourhood. → The neighbourhood [[was completely transformed|was transformed completely]].\nThere was a total reconstruction of the residential area. → The residential area [[was totally reconstructed|was reconstructed totally|was completely reconstructed]].\nThere was a total redevelopment of the old factories. → The old factories [[were totally redeveloped|were redeveloped totally|were completely redeveloped]].\nThere was a complete modernisation of the entertainment district. → The entertainment district [[was completely modernised|was completely modernized|was modernised completely]].' }] },
          { id: 'ieb2w3d8-e3', title: 'Verb to noun', kind: 'Word forms', tip: 'Nouns let you vary your sentences: *The **construction** of a stadium was the biggest change.*',
            blocks: [{ type: 'ieTable', id: 'ieb2w3d8-e3-q1', from: 1, instruction: 'Write the noun form of each verb.', title: 'Word forms', columns: ['Verb', 'Noun'],
              rows: [['demolish', '[[demolition]]'], ['construct', '[[construction]]'], ['extend', '[[extension]]'], ['convert', '[[conversion]]'], ['replace', '[[replacement]]'], ['transform', '[[transformation]]'], ['redevelop', '[[redevelopment]]'], ['modernise', '[[modernisation|modernization]]'], ['urbanise', '[[urbanisation|urbanization]]'], ['expand', '[[expansion]]'], ['disappear', '[[disappearance]]'], ['enlarge', '[[enlargement]]']] }] },
          { id: 'ieb2w3d8-e4', title: 'In or to?', kind: 'Location', tip: '*in the north of* = inside the area. *to the north of* = outside it.',
            blocks: [{ type: 'ieChoice', id: 'ieb2w3d8-e4-q1', from: 1, instruction: 'Choose the correct letter, **A** or **B**.',
              items: [
                { q: 'The stadium was built ___ the town.', options: ['in the north-east of', 'to the north-east of'], answer: 'A' },
                { q: 'The sea is ___ the town.', options: ['in the east of', 'to the east of'], answer: 'B' },
                { q: 'The houses ___ the railway line were demolished.', options: ['along', 'opposite of'], answer: 'A' },
                { q: 'A marina was built ___ the river.', options: ['at the mouth of', 'in the mouth to'], answer: 'A' },
                { q: 'The changes took place over ___.', options: ['a 20-years period', 'a 20-year period'], answer: 'B' }] }] }] },
      { type: 'note', tone: 'tip', title: 'A 20-year period, not *20-years*', text: 'When a number + noun comes **before** another noun, the noun has no *-s*: *a **20-year** period*, *a **five-storey** building*, *a **two-lane** road*. Compare: *over **20 years***.' },

      { type: 'model', chart: 'assets/lessons/wt1/l8-youngsville.jpg', chartAlt: 'The two maps of Youngsville, 1990 and 2010.', anchor: 'xl-model', fold: true, label: 'Model answer · Youngsville', words: '192 words',
        text: 'The two maps ==illustrate the changes that took place in== the coastal town of Youngsville ==over a 20-year period from== 1990 to 2010.\n\n==Overall==, the town ==was transformed from== a largely rural area ==into a mainly urban one==. Almost all of the trees and houses ==disappeared==, ==making way for== industry, high-rise buildings and leisure facilities.\n\n==South of the river==, the changes were ==the most dramatic==. All of the trees ==were cut down==, and the woodland and picnic area near the airport ==were replaced by== factories and a warehouse. The houses along the railway line ==were demolished==, and two blocks of skyscrapers ==were erected in their place==. ==Only== the school, the airport and its car park ==remained unchanged==.\n\n==Turning to the north==, most of the trees around the lake ==were cleared to make way for== a park and a golf course, ==with a car park beside them==. The houses ==in the north-east of the town== ==were knocked down==, and a stadium and a second car park ==were built==. ==In addition==, the railway ==was extended== northwards across the river, and a marina ==was constructed== at its mouth. The hospital ==was left as it was==.',
        notes: ['The overview (paragraph 2) gives the big change: **rural to urban**.', 'Two body paragraphs, one for each **area**: south, then north.', '**Past simple passive** for every change; *remained* and *disappeared* for things that stayed or went.', 'It also says what **did not** change: the school, the airport, the hospital.'] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: 'For two past maps, use the past simple passive: *was built*, *were demolished*.', answer: true, why: 'The changes are finished, and who did them is not important.' },
          { s: '*The picnic area was disappeared* is correct.', answer: false, why: '*Disappear* is never passive: *The picnic area **disappeared**.*' },
          { s: '*in the north of the town* means inside the town.', answer: true, why: '*to the north of* means outside it.' },
          { s: '*over a 20-years period* is correct.', answer: false, why: '*a 20-**year** period*: no *-s* when it comes before a noun.' },
          { s: 'Group the changes by **area** of the map.', answer: true, why: 'One paragraph for each area is easy for the reader to follow.' }] },
      { type: 'recap', anchor: 'xl-sum', title: 'Remember',
        items: ['Describe what was **built**, **removed**, **replaced** and what **stayed**.', 'Mostly **passive**; but never with *remain*, *disappear*, *happen*.', 'Group by **area**; start paragraphs with *Turning to …*', '*in the north of* (inside) / *to the north of* (outside).', 'Overview **second**: the biggest change in one or two sentences.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '08', minutes: 90, tone: 'clay', art: 'chart',
    title: 'Maps', subtitle: 'How a place has changed',
    outcome: 'How to describe changes to a place: verbs for building and removing, the passive, location and paragraph organisation.',
    activities: [
      { id: 'watch', short: 'Video', minutes: 15, grouping: 'Alone', title: 'Watch the video', goal: 'Watch the video on maps.', blocks: [{ type: 'text', title: 'Video', text: 'Maps.' }] },
      { id: 'train', short: 'Training', minutes: 45, grouping: 'Alone', title: 'Learn the language of maps', goal: 'Study the words for change and location, then do the four exercises.', blocks: [{ type: 'text', title: 'Training', text: 'Words for change, location and four exercises.' }] },
      { id: 'models', short: 'Model', minutes: 30, grouping: 'Alone', title: 'Study the model answer', goal: 'Read the model answer and notice the highlighted expressions.', blocks: [{ type: 'text', title: 'Model answer', text: 'A model answer for the Youngsville maps.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
