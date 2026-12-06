/* IELTS · Writing Task 2 · Learn · Lesson 11 — Course summary.
   A Learn lesson on one page (js/sheet.js, learnPage). The teacher's video comes first ("Video Course Summary" in the
   Google Drive folder 1fn7Z6-IOTQy9Fna-GJSFTvjAVR0-i4tD; the id is also in public.ielts_audio for the 'ielts-audio' relay).
   The course summary: not a new lesson, it closes the ten lessons.
   Ids (lesson, activities) are the keys of students' saved work: never rename them. */
window.DEC15_LESSON = {
  id: 'ieb2w4d11', week: 4, day: 11, sheet: true, illus: 'grad',
  title: 'Course summary',
  duration: 'About 20 minutes',
  journey: 'A summary of everything in the Writing Task 2 lessons. This is not a new lesson: it brings the ten lessons together.',
  finish: { title: 'Well done', text: 'You have finished the Writing Task 2 lessons.' },
  learn: {
    tags: ['Task 2', 'Summary'],
    jump: [['xl-videos', 'Video', 'play'], ['xl-soon', 'What next', 'info']],
    blocks: [
      { type: 'videos', anchor: 'xl-videos', kicker: 'Watch first', title: 'A video from your teacher', intro: 'You can pause, go back and watch again as often as you like.',
        items: [{ title: 'Course summary', note: 'A summary of the whole Writing Task 2 course.', src: 'https://drive.google.com/file/d/11UJO70tFWh5juhlQEpqURcD6ANrjq3OE/view' }] },
      { type: 'note', anchor: 'xl-soon', tone: 'info', title: 'This is a summary, not a new lesson', text: 'Watch it when you have finished Lessons 1 to 10, and again before your test. Model answers for each kind of essay will appear under Model answers.' }
    ]
  },
  sections: [{
    id: 'learn', number: '11', minutes: 20, tone: 'clay', art: 'essay',
    title: 'Course summary', subtitle: 'The whole course in one video',
    outcome: 'A summary of everything in the Writing Task 2 lessons. This is not a new lesson: it brings the ten lessons together.',
    activities: [
      { id: 'watch', short: 'Video', minutes: 15, grouping: 'Alone', title: 'Watch the video', goal: 'Watch the video: course summary.', blocks: [{ type: 'text', title: 'Video', text: 'Course summary.' }] }
    ]
  }],
  extras: [],
  glossary: []
};
