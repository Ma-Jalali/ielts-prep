/* IELTS · Writing Task 2 · Learn · Lesson 1 — Course aims.
   A Learn lesson on one page (js/sheet.js, learnPage). The teacher's video comes first ("Lesson 1- Course Aims" in the
   Google Drive folder 1fn7Z6-IOTQy9Fna-GJSFTvjAVR0-i4tD; the id is also in public.ielts_audio for the 'ielts-audio' relay).
   To come: training (words, structures, exercises), then model answers, each in its own fold with useful expressions
   highlighted (==…==).
   Ids (lesson, activities) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w4d1', week: 4, day: 1, sheet: true, illus: 'books',
  title: 'Course aims',
  duration: 'About 30 minutes',
  journey: 'What this Writing Task 2 course covers and what you will be able to do at the end of it. Watch the video first.',
  finish: { title: 'Next', text: 'Introductions' },
  learn: {
    tags: ['Task 2', 'Course aims'],
    jump: [['xl-videos', 'Video', 'play'], ['xl-soon', 'Training', 'pen']],
    blocks: [
      { type: 'videos', anchor: 'xl-videos', kicker: 'Watch first', title: 'A video from your teacher', intro: 'Watch it before you read on. You can pause, go back and watch again as often as you like.',
        items: [{ title: 'Course aims', note: 'What this Writing Task 2 course covers and what you will be able to do at the end of it.', src: 'https://drive.google.com/file/d/1mdJ2u6uwOMsFyZFA11K2Fk9ULYyACGIu/view' }] },
      { type: 'note', anchor: 'xl-soon', tone: 'info', title: 'Training and model answers are on the way', text: 'Training and exercises on the Task 2 essay, and model answers with the useful expressions highlighted, will appear here soon.' }
    ]
  },
  sections: [{
    id: 'learn', number: '01', minutes: 30, tone: 'clay', art: 'essay',
    title: 'Course aims', subtitle: 'What the course covers and how Task 2 is marked',
    outcome: 'What this Writing Task 2 course covers and what you will be able to do at the end of it.',
    activities: [
      { id: 'watch', short: 'Video', minutes: 15, grouping: 'Alone', title: 'Watch the video', goal: 'Watch the video: course aims.', blocks: [{ type: 'text', title: 'Video', text: 'Course aims.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
