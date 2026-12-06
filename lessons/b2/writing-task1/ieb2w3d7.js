/* IELTS · Writing Task 1 (Academic) · Learn · Lesson 7 — Process diagrams.
   A Learn lesson on one page (js/sheet.js, learnPage). The teacher's video comes first ("Lesson 7" in the
   Google Drive folder 1G34gAQJ3Qc0ghn6vpNfyfXQYTdnmeY37; the id is also in public.ielts_audio for the 'ielts-audio' relay).
   Then the training from the teacher's booklet (the present simple passive, sequencers, once / after / where clauses,
   the introduction and the overview), three exercises, and the model answer in a fold with the useful expressions
   highlighted (==…==). Diagram: assets/lessons/wt1/l7-darkroom.svg (redrawn from the booklet).
   Ids (lesson, activities, exercises) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w3d7', week: 3, day: 7, sheet: true, illus: 'science',
  title: 'Process diagrams',
  duration: 'About 75 minutes',
  journey: 'How to describe the stages of a process: the present simple passive, words that show the order of the stages, and how to write the introduction and the overview. Watch the video first.',
  finish: { title: 'Next', text: 'Maps' },
  learn: {
    tags: ['Task 1', 'Process diagrams'],
    jump: [['xl-videos', 'Video', 'play'], ['xl-rules', 'Five rules', 'list'], ['xl-seq', 'Sequencers', 'signpost'], ['xl-grammar', 'Grammar', 'abc'], ['xl-diagram', 'The diagram', 'eye'], ['xl-ex', 'Exercises', 'pen'], ['xl-model', 'Model answer', 'eye'], ['xl-check', 'Check yourself', 'ok']],
    blocks: [
      { type: 'videos', anchor: 'xl-videos', kicker: 'Watch first', title: 'A video from your teacher', intro: 'Watch it before you read on. You can pause, go back and watch again as often as you like.',
        items: [{ title: 'Process diagrams', note: 'How to describe a process in Task 1.', src: 'https://drive.google.com/file/d/1D-kwot-pfLdUqrC-DcjO-LtESb-Y2wv_/view' }] },
      { type: 'key', title: 'The big idea', text: 'A process diagram has **no numbers**. It shows **stages**, one after another. You describe each stage in order, mostly with the **present simple passive**.', sub: 'The diagram gives you most of the words you need. Your job is to put them into correct sentences and link them.' },
      { type: 'cards', anchor: 'xl-rules', kicker: 'Training · Rules', title: 'Five rules for a process', cols: 2,
        items: [
          { icon: 'clock', t: 'Present simple', d: 'A process happens again and again: *The film **is removed**.* (Use the past only if the diagram shows a past event.)' },
          { icon: 'repeat', t: 'Mostly passive', d: 'Who does it is not important: *Images **are captured** by the camera.* But some verbs are never passive: *happen, take place, arrive*.' },
          { icon: 'signpost', t: 'Show the order', d: 'Every stage needs a sequencer: *first of all*, *next*, *once…*, *finally*.' },
          { icon: 'target', t: 'Say "diagram"', d: 'Call it a *diagram* or a *flow chart*, not a *graph* or a *chart*.' },
          { icon: 'star', t: 'Always an overview', d: 'Say **how many stages** there are, and where the process **begins** and **ends**. A process still needs an overview for band 7.' }] },

      { type: 'table', anchor: 'xl-seq', kicker: 'Training · Words', title: 'Sequencers: the order of the stages', wide: true,
        head: ['Stage', 'Use', 'Avoid'],
        rows: [
          ['The first', 'First of all, / Firstly, / Initially, / In the first stage,', '~~At first~~ (it means *at the beginning, but later it changed*)'],
          ['The middle', 'Next, / Then, / After that, / Following this, / Subsequently, / In the next stage,', 'starting every sentence with *Then*'],
          ['The last', 'Finally, / In the final stage, / Lastly,', '~~At last~~ (it means *after a long wait*), ~~In the end~~']] },
      { type: 'tabs', anchor: 'xl-grammar', kicker: 'Training · Grammar', title: 'Join two stages in one sentence', intro: 'Short passive sentences one after another sound like a list. These three structures join them. Tap a tab.',
        items: [
          { label: 'Once / After', icon: 'clock', lead: 'The first stage is finished, then the next one starts.', blocks: [
            { type: 'table', head: ['Example', 'Structure'], rows: [
              ['==Once the negatives have been produced==, they are placed in an enlarger.', 'Once / After + present perfect passive, …'],
              ['==After being developed==, the film is washed.', 'After + being + past participle, …'],
              ['==When the prints are dry==, the photographs are ready.', 'When + present passive, …']] },
            { type: 'note', tone: 'warn', title: 'Not *Once being produced*', text: 'Write *Once **they have been** produced* or *After **being** produced*. *Once being produced* is wrong.' }] },
          { label: 'Where', icon: 'map', lead: 'Name a place or a machine, then say what happens there.', blocks: [
            { type: 'table', head: ['Example', 'Structure'], rows: [
              ['The film is taken to a darkroom, ==where it is developed and washed==.', '…, where + passive clause'],
              ['The negatives are placed in an enlarger, ==in which the images are viewed and edited==.', '…, in which + passive clause']] }] },
          { label: 'Purpose', icon: 'target', lead: 'Say why a stage happens.', blocks: [
            { type: 'table', head: ['Example', 'Structure'], rows: [
              ['The film is developed ==to produce== negatives.', '… to + verb'],
              ['The film is developed, ==which produces== negatives.', '…, which + produces / creates …']] }] }] },
      { type: 'table', title: 'Four useful verbs for a description', wide: true,
        head: ['Example', 'Verb'],
        rows: [
          ['The process ==involves== four pieces of equipment.', 'involve'],
          ['The process ==consists of== five main stages.', 'consist of'],
          ['The equipment ==includes== a camera and an enlarger.', 'include'],
          ['The process ==is made up of== five stages.', 'be made up of']],
        foot: '*Consist of* is never passive: ~~is consisted of~~. Use *is made up of* or *is composed of* if you need a passive.' },

      { type: 'image', anchor: 'xl-diagram', src: 'assets/lessons/wt1/l7-darkroom.svg', alt: 'Flow chart: producing black-and-white photographs with a camera, a development tank, an enlarger and a chemical bath in a darkroom.', caption: '*The diagram shows the process of producing black-and-white photographs.*' },
      { type: 'reveal', title: 'Understand the process first',
        items: [
          { q: 'What does the diagram illustrate?', a: 'How **black-and-white photographs** are produced.' },
          { q: 'What special workplace is needed?', a: 'A **darkroom**.' },
          { q: 'How many pieces of equipment are used?', a: '**Four**: a camera, a development tank, an enlarger and a chemical bath.' },
          { q: 'How many main stages are there? Where does it begin and end?', a: '**Five**: the camera, the tank, the enlarger, the chemical bath and drying. It **begins** with capturing images and **ends** with drying the prints.' }] },

      { type: 'exercises', anchor: 'xl-ex', kicker: 'Practice', title: 'Three exercises', intro: 'All three use the diagram above.',
        items: [
          { id: 'ieb2w3d7-e1', title: 'Write the introduction', kind: 'Gap fill', tip: 'The introduction says **what** the process is and names the **equipment**.',
            blocks: [{ type: 'ieGap', id: 'ieb2w3d7-e1-q1', from: 1, layout: 'sentences', instruction: 'Complete the introduction. Write **ONE WORD OR A NUMBER** for each answer.', rule: 'ONE WORD AND/OR A NUMBER', max: 1,
              text: 'The diagram shows how black-and-white photographs are [[produced|made]].\nThe process takes place in a [[darkroom]] and involves [[four|4]] pieces of equipment: a camera, a development tank, an [[enlarger]] and a chemical bath.' }] },
          { id: 'ieb2w3d7-e2', title: 'The passive', kind: 'Verb forms', tip: 'Use the verbs in brackets in the **present simple passive** (*is / are + past participle*). After *can*, use *be + past participle*.',
            blocks: [{ type: 'ieGap', id: 'ieb2w3d7-e2-q1', from: 1, layout: 'sentences', instruction: 'Write the verb in the correct passive form.',
              text: 'Images [[are captured]] (capture) by the camera and [[recorded|are recorded]] (record) onto film.\nThe film [[is removed]] (remove) from the camera.\nIt [[is developed]] (develop) and [[washed|is washed]] (wash) in a development tank in the darkroom.\nIn this way, negatives [[are produced]] (produce).\nThe negatives [[are viewed]] (view) in an enlarger, where the images can [[be enlarged]] (enlarge) and [[edited|be edited]] (edit).\nThey [[are printed]] (print) onto sheets of photographic paper.\nThe prints [[are developed]] (develop), fixed and washed in a chemical bath, and then they [[are dried]] (dry).\nThe finished photographs can then [[be removed]] (remove) from the darkroom.' }] },
          { id: 'ieb2w3d7-e3', title: 'Link the stages', kind: 'Sequencers', tip: 'Choose the best way to start each sentence.',
            blocks: [{ type: 'ieChoice', id: 'ieb2w3d7-e3-q1', from: 1, instruction: 'Choose the correct letter, **A**, **B** or **C**.',
              items: [
                { q: '___, images are captured by the camera and recorded onto film.', options: ['At first', 'First of all', 'At last'], answer: 'B' },
                { q: 'The film is taken to a darkroom, ___ it is developed and washed.', options: ['which', 'where', 'when'], answer: 'B' },
                { q: '___ the negatives have been produced, they are placed in an enlarger.', options: ['Once', 'After that', 'Then'], answer: 'A' },
                { q: '___ being printed onto paper, the images are taken to a chemical bath.', options: ['Once', 'After', 'Following this'], answer: 'B' },
                { q: '___, the prints are dried and the photographs are ready.', options: ['In the end', 'At last', 'Finally'], answer: 'C' }] }] }] },

      { type: 'steps', anchor: 'xl-model', kicker: 'Model answer', title: 'How the model answer is organised',
        items: [
          { t: 'Introduction', d: 'What the process is, where it happens, and the equipment.' },
          { t: 'Overview', d: 'How many stages; the beginning and the end.' },
          { t: 'Body 1', d: 'From the camera to the enlarger.' },
          { t: 'Body 2', d: 'From the chemical bath to the finished photograph.' }] },
      { type: 'model', chart: 'assets/lessons/wt1/l7-darkroom.svg', chartAlt: 'The process diagram: producing black-and-white photographs.', fold: true, label: 'Model answer · Black-and-white photographs', words: '160 words',
        text: 'The diagram ==illustrates how== black-and-white photographs ==are produced==. The process ==takes place in== a darkroom and ==involves four pieces of equipment==: a camera, a development tank, an enlarger and a chemical bath.\n\n==Overall==, there are ==five main stages==, ==beginning with== capturing images on film ==and ending with== drying the finished prints. ==All of the stages after the first== are carried out in the darkroom.\n\n==In the first stage==, images ==are captured== by a camera and ==recorded onto== film. The film ==is then removed== from the camera and taken to the darkroom, ==where it is developed and washed== in a development tank ==to produce== negatives. ==Next==, the negatives ==are placed in== an enlarger, ==in which== the images ==can be viewed, enlarged and edited== before they ==are printed onto== photographic paper.\n\n==Once the prints have been made==, they ==are transferred to== a chemical bath, ==where they are developed, fixed and washed==. ==Finally==, the prints ==are dried==, and the black-and-white photographs ==are ready==.',
        notes: ['**Present simple passive** in almost every sentence.', 'Each stage has a link: *In the first stage*, *then*, *Next*, *Once*, *Finally*.', '*where*, *in which* and *to produce* join stages, so the answer is not a list.', 'The **overview** counts the stages and names the start and the end.'] },

      { type: 'check', anchor: 'xl-check', kicker: 'Check yourself', title: 'True or false?',
        items: [
          { s: 'A process description does not need an overview.', answer: false, why: 'It does: the number of stages, and the beginning and the end.' },
          { s: 'Most verbs in a process description are in the present simple passive.', answer: true, why: '*The film **is removed** from the camera.*' },
          { s: '*At first* is a good way to start the description.', answer: false, why: 'Use *First of all* or *Initially*. *At first* suggests that something changed later.' },
          { s: '*Once being produced, the negatives are enlarged* is correct.', answer: false, why: '*Once the negatives **have been** produced, …* or *After **being** produced, …*' },
          { s: '*The process is consisted of five stages* is correct.', answer: false, why: '*Consist of* is never passive: *The process **consists of** five stages.*' }] },
      { type: 'recap', anchor: 'xl-sum', title: 'Remember',
        items: ['**Present simple passive** for most stages.', 'A **sequencer** for every stage; avoid *at first* and *at last*.', 'Join stages: *Once … have been …*, *…, where …*, *to + verb*.', 'Name the **equipment** in the introduction.', 'The **overview**: how many stages, the beginning and the end.'] }
    ]
  },
  sections: [{
    id: 'learn', number: '07', minutes: 75, tone: 'clay', art: 'chart',
    title: 'Process diagrams', subtitle: 'Stages, sequencing words and the passive',
    outcome: 'How to describe the stages of a process with the passive and sequencers, with an introduction and an overview.',
    activities: [
      { id: 'watch', short: 'Video', minutes: 15, grouping: 'Alone', title: 'Watch the video', goal: 'Watch the video on process diagrams.', blocks: [{ type: 'text', title: 'Video', text: 'Process diagrams.' }] },
      { id: 'train', short: 'Training', minutes: 35, grouping: 'Alone', title: 'Learn the language of processes', goal: 'Study the rules, sequencers and grammar, then do the three exercises.', blocks: [{ type: 'text', title: 'Training', text: 'The passive, sequencers and three exercises.' }] },
      { id: 'models', short: 'Model', minutes: 25, grouping: 'Alone', title: 'Study the model answer', goal: 'Read the model answer and notice the highlighted expressions.', blocks: [{ type: 'text', title: 'Model answer', text: 'A model answer for the darkroom process.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
