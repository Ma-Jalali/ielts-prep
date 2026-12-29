# IELTS Prep — course app

The DEC10 design (layout, colours, illustrations, every interactive block, the class tools) with **none of its course content**, set up as one course: **IELTS Preparation** (Academic, B2 → Band 6.5–7). It adds **Studio**, an editor that lets you change any page in place and build new pages from the blocks.

## The course outline: by skill, not by week

The course has seven parts: the four skills, with Writing split into Task 1 (Academic) and Task 2 because each task has its own lessons, plus Grammar and Vocabulary. Each part has its own ordered list of lessons. Students work through each skill's lessons in order. There are no weeks or days.

| # | Skill | Lesson folder |
|---|---|---|
| 1 | Listening | `lessons/b2/listening/` |
| 2 | Reading | `lessons/b2/reading/` |
| 3 | Writing Task 1 (Academic) | `lessons/b2/writing-task1/` |
| 4 | Writing Task 2 | `lessons/b2/writing-task2/` |
| 5 | Speaking | `lessons/b2/speaking/` |
| 6 | Grammar | `lessons/b2/grammar/` (15 Learn lessons) |
| 7 | Vocabulary | `lessons/b2/vocabulary/` |

The lessons are still to be planned: each skill is empty in `lessons/course.js` and shows "To plan" on the course map. Add each lesson to its skill's `days`, in the order students study it.

- **Skills and Language.** Listening, Reading, Writing Task 1 (Academic), Writing Task 2 and Speaking are the **Skills**. Vocabulary and Grammar are **Language**: they are language systems, not skills. Each part's `group` in course.js decides which heading it sits under, in the side panel and on the home page. Each part also has its own `color` and icon.
- **Side panel.** Under **Course map** come the **Skills**, then **Language**, then **Course** (calendar, assessments, Band calculator, My workspace), then **Class & tools**. Click a group's heading to fold it shut or open it again. This is remembered on each device, and a folded group still shows the page you are on. Readings and Copy Detector are removed.
- **Hide or show menus for students.** Sign in as a teacher, open the side panel's **Settings** (gear), then use **Side panel for students** to switch Course calendar, Assessments, Band calculator, Class board, Chats, Shared with me and Name wheel on or off. This applies to every student at once. It is saved in the class settings, so students who aren't signed in follow it too. Students can't open a hidden page. You still see hidden menus, dimmed and marked "hidden". `menusHidden` in course.js sets which menus start hidden before you choose.
- **No order between the parts.** Students can start with any part. The home page shows the seven parts as cards side by side. Choosing one shows that part's own road map, with its lessons as the stops in order (done lessons are ticked, and the first unfinished one is "Up next"), then its lesson cards.
- **How the data is stored.** The app keeps its original weeks/days structure: each entry in `weeks` is a **skill** and each of its `days` is a **lesson**. The setting `units: { unit: 'Skill', lesson: 'Lesson' }` makes the app say "Reading · Lesson 3" instead of "Week 2, Day 3".
- **Lesson ids carry the level:** `ieb2w<skill>d<lesson>`. For example, `ieb2w2d3` is B2 · Reading · Lesson 3. A future level gets its own prefix, such as `ieb1` or `iec1`, so ids never clash.
- **Lesson files go in the skill's folder:** `lessons/b2/<skill>/<id>.js`, as set by `folder` in course.js.

Site (after GitHub Pages is switched on): `https://ma-jalali.github.io/ielts-prep/`

## Look and tools

- **Course map (home page):** a painted map of Australia (`js/ozmap.js`, styles under "the map of Australia" in `css/atelier.css`). It replaces the old illustrated town (`js/campus.js` is still loaded, but `js/ozmap.js` takes over `window.IELTSCampus`). It is kept simple on purpose: no words on the map at all (no state, city, sea or place names, no signs, no speech bubbles), only the parts. Each part sits in its city, the same city as its Learn-page painting: Listening in Sydney, Reading in Melbourne, Writing Task 1 in Brisbane, Writing Task 2 in Perth, Speaking in Adelaide, Vocabulary in Hobart and Grammar in Canberra. A pin marks each city, and a thin line leads to a round window around the map that shows a small crop of that city's painting at the same time of day, with a ribbon giving the part, the city, the state and its progress (`CITIES` in `js/ozmap.js`: `win` places the window, `crop` picks the part of the painting). The picture is 1200 × 500; the map of Australia is drawn smaller in the middle of it (`MT` / `M` in `js/ozmap.js`, scale .78) so the windows have room around it. Hovering a window gives it a soft glow; it does not move (its position is on an outer group, because a CSS transform on the `.cp-lift` group would replace it). The map has the states in pastel colours, the Great Dividing Range, the red centre and Uluru, Lake Eyre, the Murray and Darling rivers and the Great Barrier Reef. At night it has stars and the cities glow. Things move: a plane flies from Perth to Sydney, a road train crosses the Nullarbor, the Indian Pacific train, yachts racing Sydney to Hobart, a container ship, whales spouting, hopping kangaroos, walking emus and camels; there are also koalas, penguins, a wombat, a quokka, a crocodile, the Big Banana and a surfer. On a phone (640px wide or less) the picture shows Australia only, bigger (`PHONE` and `VB` in `js/ozmap.js`): the round windows and the balloon are hidden, and a row of buttons under the map names each part and its city, with a dot in the colour of its pin (`.ozm-legend`).
- **Old course map:** an illustrated town (`js/campus.js`), painted like the road map: a still painted backdrop with a light layer on top for the buildings, labels and what moves. It follows the season outside (snow on the roofs and falling snow in winter, blossom petals in spring, leaves in autumn) and the hour (lit windows and lamps, a moon and stars at night). Each building has its own small life: birds and a blinking light on the radio tower, a reader on the library steps, a flag on the observatory, an owl on the writers' hall, bunting, music and an audience at the stage, butterflies at the glasshouse, a turning gear and chimney smoke at the workshop. Before this: an illustrated town, with one landmark for each part around a central plaza that says "Start anywhere". Each landmark opens its part. Inside each part, the road map shows its lessons in order. While a part has no lessons, the road leads to a flag that says "Lessons on the way".
- **Part icons:** `js/part-icons.js`, one line icon for each part, drawn in the same style as the side panel's other icons (a tinted tile that turns solid when the part is open). They are inline, so they stay sharp at any zoom.
- **Toggles (fold-out sections) in lessons** (`js/sheet.js`, "Toggles"; `css/sheet.css`, end of file): the toggle you click never moves on the screen; its content slides open below it. Only one exercise (or one fold in a list) is open at a time; when opening one closes another above it, the page is scrolled by the same amount, so nothing seems to jump. An open toggle is framed and tinted in the part's colour. A long one (over about 420 px) keeps its title pinned under the top bars while you scroll through it and ends with an **End of …** bar with a **Close** button; closing from there puts the closed toggle where you were reading and lights it up for a moment.
- **Page width on computers** (`css/width.css`, screens wider than 900px only): the page column is up to **1320px** with the side panel open and **1640px** with it folded; running text in lessons is up to **82** characters per line (open) and **92** (folded). Change the four numbers at the top of that file to make every page wider or narrower. Phones are not affected. Tables in Learn lessons use the full width of their box (in tabs and toggles too), and the Learn video player is at most 720px wide and centred, with its title on the left (students can go full screen).
- **Example first, then the pattern.** In a Learn table that teaches language, put the example in the first column and give it the heading *Example* (or *Examples*): the page then shows the sentence as plain text and the pattern or words after it in bold. For example `head: ['Example', 'Pattern'], rows: [['Sales ==rose sharply== in 2001.', 'noun + verb + adverb']]`.
- **Top menu (Listening, Reading, Writing…, computers only):** pointing at or clicking a part opens a menu with three columns (`js/app.js` `skillPanel`, `css/menubar.css` end of file). On the left are **Learn · Practise · Test**; pointing at one (or moving to it with the keyboard) shows **everything inside it** in the middle: every lesson, every part or type of question, every test. Clicking it opens that page. It is kept clean: no counts and no "You are here" under the tabs, lessons and question types by name only, and Practise rows look like Learn rows (no box, small icon the size of the lesson numbers). On the right is one picture, different for each part and each tab (`MG_PIC` in `skillPanel`, pictures from `js/sheet-art.js`). If the mouse crosses another tab on its way to the contents, the menu waits a moment before switching. It is all built from `lessons/course.js`, so new lessons appear in it by themselves. Parts without Learn/Practise/Test (Vocabulary for now) keep the simple "coming soon" panel.
- **Smooth moves on a skill's page** (`js/app.js` `keepTop`, `placeInk`; `css/skills.css` "smooth moves"): going from Learn to Practise or Test, the title and the tabs stay still. The highlight slides to the new tab, and only the content below slides in from that side. A new part or type keeps its cards in place and gently fades the list. Pages fade in without moving up or down (`css/fresh.css` pageIn).
- **Writing Task 1 · Model answers** (the second tab of Writing Task 1): one group per kind of chart (line graphs, bar charts, pie charts, tables, two different charts, process diagrams, maps). In the list, each model answer **opens in place** (a toggle: the task, the answer with its highlights, and one chart beside it, tap to enlarge; "I've read it" ticks it off), so students never change page; the data is `lessons/b2/writing-task1/wt1-models-data.js`, written by the generator, and a group uses it through `inline:` in `lessons/course.js`. Each answer also still has its own page (for links and search). Each model answer is one page: the task, the chart, the answer with the booklet's underlined phrases highlighted (with the chart again, small, beside it: tap it to see it large), and those phrases again as "Words to reuse". The charts are our own drawings, not scans: `tools/data/wt1-model-charts.json` holds each chart's data (titles, labels, values) and `python3 tools/wt1-model-charts.py` draws them as SVGs into `assets/lessons/wt1/models/` (its top comment explains the format; colours are chosen by the tool). The Learn lessons' model answers have the same small chart beside them (`chart:` on a `model` block); Lesson 5's two tables are drawn from `tools/data/wt1-lesson-charts.json`. Process diagrams are the booklet's own pictures (`pNN.webp`, cropped from the scan), not redrawn: in the exam they are pictures, and students need practice reading them. (The drawer's `flow` panel can still draw a flowchart if one is wanted.) Maps are the booklet's own pictures too (`mNNN.webp`); Laguna Beach's three side-by-side panels are stacked one above the other so they stay readable beside the text. Highlights include the article where it belongs to the phrase (==a greater percentage of==), and "Words to reuse" gives verbs in their base form from `tools/data/wt1-reuse-forms.json` (add a line there for a new answer's past or -ing verb phrases). To add or change one, edit `tools/data/wt1-models.json` (kind, title, prompt, paragraphs with `==highlights==`, words, picture) and run `node tools/wt1-models.js`: it writes the pages and their list in `lessons/course.js`. Add new answers at the end of their kind; never reorder them.
- **Phones (≤ 720px).** `css/mobile.css` and `js/mobile.js`. Single-column grids (exercises `.xs`, tests `.ix`, reading panes `.iq-split`, `.xs-read-q`) use `minmax(0, 1fr)`, so a long line never makes the column wider than the screen. A skill's road map scrolls sideways inside its card: on a phone it starts at the "Up next" stop and shows a *Swipe for more* cue until the student scrolls (`roads()` in `js/mobile.js`). Desktop is not affected by any of this.
- **Breadcrumbs.** Two, in the same style. **At the top of a lesson or exercise page** (`js/sheet.js` `trailNav`, `css/sheet.css` "the path"): one white bar, *Home › Writing Task 1 › Learn › Bar charts*. The skill has its coloured icon, and the page you are on is a pill in the skill's colour. It scrolls away with the page, and on phones it wraps onto two lines. **In the top bar** (`js/app.js` render, `css/precision.css` "the breadcrumb, 2"): it stays on screen, with the word *Home* (hidden when space is short), the skill's coloured icon, and the current page in the skill's colour.
- **Start again** (`js/restart.js`; buttons drawn in `js/sheet.js` and `js/ielts.js`; styles at the end of `css/sheet.css`), asked for by a student: one tap clears an exercise so it can be done again on a clean page. It is on every practice exercise (a round-arrow button in the sticky bar beside *Answers*, *Want another go?* at the end of the answer key, and *Start again* beside "I have finished"), on every exercise inside a Learn page (at the end of its answers; *Start all the exercises again* in the page's footer), and on the Cambridge tests (in the *Answer key* tab and the footer). A small window first lists exactly what will go: the answers, highlights and notes (with *Keep my highlights and notes* as an option), the ticks in the answer key or the test's marks and band, and where each recording stopped. Then everything goes at once: recordings rewind, a test goes back to its first part with both timers full, and the page scrolls back to the start. **Undo** at the bottom of the screen puts it all back for ten seconds. The "I have finished" tick and course progress stay; Writing answers are never touched. Online: `state.cleared` records which questions were cleared and when, and `js/cloud.js` `merge` uses it so another device that still holds the old answers cannot bring them back.
- **Highlights in the Cambridge tests (v4.09: Listening and Reading):** students can select words in a passage, **a question, an option or a table** to highlight, underline or add a note, as in the exercises and the computer-delivered test (`data-hl` on the passage and on every question block in `js/ielts.js`; saved on the device, `js/highlight.js`). An option is a `<div role="radio">`, not a `<button>`, because words inside a button cannot be selected; selecting its words does not choose it.
- **Answers never redraw the page (v4.09, `js/patch.js`):** choosing an answer, checking, ticking "finished" or saving online changes only what is different on the page. Before, the whole page was replaced each time, which stopped the recording and made the screen flash. *Start again* and Studio still draw the page anew.
- **Theme:** `css/theme.css` holds the colours and type: IELTS-style red, a deep indigo-navy, cool paper, and Outfit for headings. Change the look there.
- **Side panel colour:** Settings (gear) → Side panel colour offers 13 colours, chosen on each device.
- **Top bar:** "Word game" is removed. "Word meanings" (the lesson's own glossary) appears only on lessons that have one. The dictionary is the book button at the bottom right.
- **Band score calculator** (`#/band`, `js/band.js`): students choose their results from menus, and each band appears at once.
  - Listening and Reading: correct answers out of 40. Reading has a switch for Academic or General Training, which are marked differently.
  - Writing: Task 1 and Task 2. Task 2 counts twice as much, so the Writing band is (Task 1 + 2 × Task 2) ÷ 3, rounded to the nearest half band.
  - Speaking: the band.
  - Overall: the average of the four, with the official rounding, compared with the course target of 6.5–7.
  - Results are saved on the device only.

## Made for each student: their first name around the app

The first name you give a student on the Students page (`first_name` in `ielts_members`) appears across the app once they sign in, so the course feels made for them. With no first name, every place falls back to the usual wording.

- **Sign-in page:** "Welcome back, Isla" on a device she has signed in on before.
- **Side panel card:** "Isla's IELTS plan". **Browser tab:** "Isla's IELTS · Reading".
- **Home:** "Isla's course map" and "Good morning, Isla".
- **Skill pages:** the headings stay plain ("Listening", "Grammar"); the name is in "Isla's road to Band 7" above the road map, and "Isla, your Speaking lessons are on the way." for a part with no lessons yet. The top menu says "Up next for Isla".
- **Lessons:** "Stage complete, Isla!" and "Lesson finished. Well done, Isla!".
- **Milestones:** the 1st, 5th, 10th, 25th, 50th and 100th finished lesson each get a message of their own, said once (for example "10 lessons done, Isla! Keep going.").
- **Practice tests:** "Isla's score", "Isla, 34 / 40 correct · Band 7.5", "Time's up, Isla." Her 1st, 5th and 10th full test get their own message.
- **Band calculator:** "Isla's band score" and "Isla, you are inside your target of 6.5–7."
- **Notebook:** "Isla's notebook", also in the PDF and Word files (`Isla-IELTS-notebook-….pdf`).
- **My workspace:** "Isla's workspace", "Plan your day, Isla", "Done — nice work, Isla."
- **Chats:** "Isla's words". **Class wall:** "What's on your mind, Isla?"

**The painted road map** (`js/roadmap.js` and `js/oz.js`, styles in `css/atelier.css`): the map on each skill's Learn page is a small painting of an Australian city, because the students live in Australia.
- **A capital city for each skill:** Listening is Sydney (New South Wales), Reading Melbourne (Victoria), Writing Task 1 Brisbane (Queensland), Writing Task 2 Perth (Western Australia), Speaking Adelaide (South Australia), Vocabulary Hobart (Tasmania) and Grammar Canberra (Australian Capital Territory). A name card in the top corner shows a small map of Australia with the state coloured in and a dot for the city, the city's name, the full state name with its short form (for example New South Wales (NSW)) and the time of day. Small white name tags point at the main landmarks (`NAMETAGS` in `js/oz.js`). Change which skill gets which in `CITY` at the top of `js/oz.js`.
- **The animals and people** (`js/oz-fauna.js`): every bird and animal is drawn there in detail, so each one is easy to recognise when zoomed in (ibis, cockatoo, kookaburra, lorikeets, galahs, magpie, pelican, black swan, little penguin, brush turkey, gull, emu, kangaroo standing and grazing, koala, wombat, echidna, Tasmanian devil, quokka, possum, flying fox, dog, dolphin, lizard). Parts of them move: heads peck and tilt, crests lift, kookaburras laugh, tails and ears twitch, wings flap. Some people walk along the paths with swinging arms and legs (others sit or stand still), dogs walk with their owners, kangaroos hop, penguins waddle and pelicans glide. The motion classes start with `oz-` in `css/atelier.css` (section "the animals move"). A moving part must sit in a group with the class `oz-keep`, or `IELTSRoadmap` stops it when it splits the painting into still and moving layers. Everything stops when the device asks for reduced motion.
- **What each city has:** its skyline and landmarks across the water (Sydney: the Opera House, the Harbour Bridge with its two flags and climbers, Sydney Tower, Fort Denison, ferries and water taxis; Melbourne: Flinders Street Station, St Paul's, the Arts Centre spire, Eureka Tower, a tram, rowers on the Yarra; Brisbane: the Story Bridge, the Wheel of Brisbane, City Hall, the Mt Coot-tha masts, a CityCat, the South Bank lagoon and bougainvillea arbour, jacarandas; Perth: the Bell Tower, Elizabeth Quay, black swans, dolphins in the Swan River, a boab, kangaroo paws, grass trees, a quokka; Adelaide: Adelaide Oval, St Peter's Cathedral, the Festival Centre, the Popeye boat, pelicans, a koala, vineyards, backyard cricket; Hobart: kunanyi / Mt Wellington with its organ pipes, Salamanca Place, the Tasman Bridge, the red Antarctic ship, yachts, apple trees, lavender, a wombat, an echidna and a Tasmanian devil at night; Canberra: Parliament House and its flag, the Carillon, the Captain Cook jet, Telstra Tower, hot-air balloons in the morning, Floriade tulips, cherry blossom, kangaroos, gang-gangs). Every park also has gum trees, birds (cockatoos, kookaburras, lorikeets, galahs, magpies, ibis), people, benches, lamps and the state's flower; the university at the end of the road is the city's best-known one, drawn in its own style with its name on a ribbon (the University of Sydney, the University of Melbourne, the University of Queensland, the University of Western Australia, Adelaide University, the University of Tasmania, the Australian National University), and a signpost beside it points to the city's other universities and a famous place nearby (`UNI` in `js/oz.js`).
- **The silly bits** (`SILLY` in `js/oz.js`): every city has a few jokes (speech bubbles are turned off, because they covered the paintings: `bubble` in `js/oz.js` returns nothing; the slang below is kept there in case they come back) (for example "Bin chicken!" for the ibis, "Heaps good!" in Adelaide, "She'll be right!", "Good arvo!"). Sydney has a "Beware of drop bears" sign, a koala asleep in a tree with floating z's (a possum has the tree at night instead; each tree has one animal), an ibis with a chip, a crab in sunglasses and a seagull stealing chips; Melbourne has a little rain cloud over one person ("Four seasons in one day!"), a magpie swooping a cyclist and a penguin in a bow tie; Brisbane a lizard sunbaking in sunglasses and a brush turkey with a flower; Perth a quokka selfie and an emu stealing a hat; Adelaide upside-down galahs and a koala eating grapes; Hobart a wombat and its square poo, an echidna with an apple and a devil in a party hat; Canberra a kangaroo in a tie ("Order! Order!"), a dizzy one at a roundabout and a gang-gang with a briefcase. In the afternoon a graduate throws a cap at the university.
- **Three times of day:** morning (5:00–11:59: a low sun, mist on the water, tai chi, joggers, coffee), afternoon (12:00–17:59: a high sun, picnics, a kite, frisbee, ice cream, more boats) and night (18:00–4:59: the Southern Cross and its two pointers, the Milky Way, the moon, lit windows and landmarks with their reflections, flying foxes, possums, lamps, a stargazer with a telescope), by the clock on her device. To look at one: `IELTSOz.preview('hobart', 'night')` in the browser console; `IELTSOz.preview()` goes back.
- **Seasons:** on a device set to an Australian time zone, the seasons on the sign-in page and the home page's town are the southern ones (December to February is summer). The sign-in page keeps its painted countryside. The home page's town keeps its own four skies (dawn, day, dusk and night).
- **Her name** flies on the ribbon behind the balloon, on the road map and over the course map on the home page. It is each student's own first name. Each skill's road map has its own message, always the same for that skill: Listening "Go, Isla!", Reading "Proud of you, Isla", Writing Task 1 "You've got this, Isla", Writing Task 2 "Band 7, Isla!", Speaking "Isla" with a drawn red heart, Vocabulary "Keep shining, Isla" and Grammar "I believe in you, Isla". The home page and the sign-in page say "for Isla". A message longer than 24 characters (with a long name) falls back to "for Isla". Change them in `BALLOON_SAYS` in `js/roadmap.js` (keyed by the scene: listening, reading, chart, essay, discussion, research = Vocabulary, critical = Grammar). With no first name the ribbon says "your road to Band 7". Change the messages in `balloonSays` in `js/roadmap.js`; the fading is `.rm-say` in `css/atelier.css`.
- **The road she has walked is in flower:** flowers line the road up to the lesson that is up next, and each finished lesson's stop gets a small flower.
- **Her pet hops** beside her character on the road.
- The painting moves only while it is on screen, and stays still for people who ask their device for less motion.

**The lesson pictures** (`js/sheet-art.js`, the 32 drawings in skill and lesson headers and the top menu) sit in a small painted setting that follows the hour: by day soft hills and a sun, at dusk a warm evening sky, and after 20:00 a night version with a dark blue sky, a moon and stars, and the picture a little dimmed. Their sparkles twinkle.

**The sign-in page** shows the end of the painted road beside the form: the Band 7 flag, the school and the balloon with the name of whoever last signed in on that device. Its season follows the month (on an Australian device December to February is summer, and so on) and its sky follows the hour.

**The frame around the portrait** on the home page (`IELTSWreath` and `IELTSFrame` in `js/roadmap.js`). It is plain by default and answers what is happening, in this order:
1. **Late at night (22:00–05:00):** a moon and stars, and the character smiles, then yawns behind a hand.
2. **A lesson or activity finished today:** a reward for the rest of that day, a different one each day. Girls get cherry blossom, daisies with butterflies, or a laurel in flower. Boys get a green laurel, bunting or a rainbow. A student with no gender set gets all six in turn.
3. **The weather where the student is:** sun, clouds, rain or snow. It asks the free Open-Meteo service for the weather in the main city of the device's time zone (for example "Tehran" for Asia/Tehran), at most every 45 minutes. It does not ask for the device's location and sends nothing about the student. If the service cannot be reached, there is no weather frame.
4. **Otherwise nothing.**

The reward frame also appears after any celebration (a perfect exercise, a test at 85% or more) and after a full practice test at Band 6.5 or higher.

**Lesson cards on a skill's page** (`learnList` in `js/app.js`): the cards keep their design. A finished lesson also keeps a small pressed flower in the colours of the season, and the progress bar of a lesson in progress runs from gold to the skill's colour.

**Page transitions:** moving to another page, the old page dissolves into the new one while the side panel and the top bar stay still (the browser's view transitions; `css/atelier.css` "page transitions"). Switching Learn, Practise and Test inside a skill keeps its own slide, and lessons keep their fade-in. Ticking "I have finished this lesson" also lets a few of the season's petals fly.

**Keeping the paintings smooth** (end of `js/roadmap.js`): once a road map or the home town is on the page, its painted backdrop becomes a plain picture, drawn once. Every part that moves goes into a tiny drawing of its own that the browser slides without painting, so nothing redraws the whole landscape while she scrolls. Small motions inside those parts rest (except her pet's hop), and the river's dashes and the lesson pictures' sparkles hold still. Anything that moves in the paintings should move with transform or opacity only.

**Celebrations** (`js/play.js` confetti) burst as petals in spring, summer flowers, leaves in autumn or snowflakes in winter, with a few gold stars.

**Long lessons scroll faster:** lesson sections off screen are not drawn until they come near (`css/atelier.css`, `content-visibility`). The scroll bar can change length a little the first time you scroll down a long lesson.

To look at one, open the browser console and run `IELTSFrame.preview('blossom')` (or `none`, `moon`, `leaves`, `bunting`, `rainbow`, `daisy`, `laurel`, `sun`, `cloud`, `rain`, `snow`); `IELTSFrame.preview()` goes back to the real one.

**Study-time messages** (`js/studytime.js`): when a student has studied for 30 minutes, 1, 2, 3 and 4 hours in a day, a card with their character appears at the top right for about 9 seconds (it stays while the pointer is on it), for example "Isla, half an hour already. You've got this." Only time on screen counts: the student clicked, typed or scrolled in the last 2 minutes, or a recording is playing. The count starts again every day, and the teacher is not counted. Each milestone has 12 messages, shown in a shuffled order with no repeats until all 12 have been seen. The 3- and 4-hour messages also suggest a break. Edit the messages at the top of `js/studytime.js`. To see a card, open the browser console and run `IELTSStudyTime.preview(60)` (or 30, 120, 180, 240).

**The year in review** (`js/yearreview.js`, styles in `css/yearreview.css`): at the end of the year the home page opens a card that looks back on the student's year: fireworks over a night harbour, their character, "A whole year of work, Isla. Look how far you've come.", the lessons they finished, the words they saved and the practice tests they marked, a pressed flower for every finished lesson in the colour of its skill, a short note for the new year, and 새해 복 많이 받으세요 (Happy New Year) for a student whose first language is Korean.
- It opens by itself once, on the first visit to the home page from 31 December to 15 January (the device's own date). In that time a small "Your 2026" button at the bottom right opens it again. In January it looks back on the year just ended.
- Everything it counts is on the student's device. Hours and days of study come from a daily log that `js/studytime.js` began keeping in December 2026, so they appear from the 2027 review on.
- Students only. Change the dates, the note and the sign-off at the top of `js/yearreview.js`. To see it, open the browser console and run `IELTSYearReview.preview()`.

**Birthday morning** (`js/birthday.js`, styles in `css/birthday.css`): on a student's birthday their home page opens a card: a morning sky with the sun coming up, a string of paper lanterns and petals in the air, their character, "Happy birthday, Isla." and a short note. For a student whose first language is Korean (set in their character on the Students page) it also says 생일 축하해요 and shows a little bowl of miyeokguk (the seaweed soup eaten on birthdays in Korea) with "Have you had your miyeokguk yet?".
- **Set the birthday** on the Students page: open the student's character (the picture beside their name), Basics, then **Birthday** (day and month). Only the day and month are kept, with the student's character on the server, never in the website's files. The student does not see this field.
- It opens by itself once that day, on the home page (the device's own date). All that day a small "Your birthday" button at the bottom right opens it again. A birthday on 29 February is celebrated on 28 February in other years.
- Students only. Change the words at the top of `js/birthday.js`. To see it, open the browser console and run `IELTSBirthday.preview()`.
- The server keeps the birthday because `birthday` is in the list of character fields in `supabase/functions/ielts-admin/index.ts`. Deploy that function again if you change it.

The name is kept out of error messages on purpose. A teacher signed in sees their own name in the same places.

## Listening: Learn · Practise · Test

Listening is organised in three sections. Rename anything in `lessons/course.js` → Listening → `sections`.

| Section | What is in it | Lesson numbers (id `ieb2w1d<number>`) |
|---|---|---|
| **Learn** | 6 strategy lessons, in order: Listening overview, Parts 1–4, Skills and strategies. Shown as numbered stops on the road map (no names on the map; names in the list below it). | 1–6 |
| **Practise · By part** | Part 1, Part 2, Part 3, Part 4: 25 exercises each, in two columns (1–13 on the left, 14–25 on the right; `cols: 2` in course.js), or as a grid of numbered tiles | 101–120, 201–220, 301–320, 401–420 |
| **Practise · By question type** | Multiple choice, Matching, Note completion, Table completion, Diagram completion, Maps: 10 places each, which you can extend up to 99 | 501…, 601…, 701…, 801…, 901…, 1001… |
| **Test** | 12 full practice tests: 4 parts, 40 questions, about 30 minutes. Tests 1–4 are **Cambridge IELTS 21**, Tests 1–4; Tests 5–8 are **Cambridge IELTS 20**, Tests 1–4; Tests 9–12 are **Cambridge IELTS 19**, Tests 1–4. Shown in two columns, Test 1 beside Test 2 | 2001–2012 |

**How students find their way:**
- The Listening page has three tabs, Learn, Practise and Test, each showing progress. The side panel shows the same three under Listening.
- Every lesson shows where it is, for example "Listening / Part 2 / Exercise 7", and the middle link goes back to the Part 2 grid.
- **Next** moves only inside the same set (Part 2 Exercise 7 → Exercise 8).
- Every page has its own address, for example `#/skill/1/practise/part2`.

**Adding an exercise:**
1. Studio → New page → **Place** (for example "Practise · Part 2").
2. Enter the **Number** (for example 7) and the title. The page becomes lesson 207 and appears in tile 7 straight away.
3. To publish it, add `{ id: 'ieb2w1d207', day: 207, status: 'ready', title: '…', scripts: ['lessons/b2/listening/ieb2w1d207.js'] }` to Listening's `days` (Studio's **course.js entry** button writes it for you).

**Changing the plan:** change `size` (how many places are shown) or `slots` (the Learn lesson names). Never change a `base` once students have started, because the number is part of each lesson's id. The same structure can be given to Reading, Writing and the other parts later.

## Writing Task 1 (Academic): Learn

Nine Learn lessons, `ieb2w3d1`–`ieb2w3d9`, in `lessons/b2/writing-task1/`. Each is one Learn page (`learnPage` in `js/sheet.js`).

| Lesson | Topic | What is in it |
|---|---|---|
| 1 | Introduction to Task 1 | Course aims video; the task, the marking, the four-paragraph plan, five mistakes |
| 2 | Line graphs | Video; words of change (tabs), prepositions, two sentence patterns, adjectives and adverbs; 6 exercises; model answer |
| 3 | Bar charts | Video; comparison structures, percentage verbs, adding figures, number / amount / rate; 5 exercises; model answer |
| 4 | Pie charts | Video; fractions and approximations, ranking; 3 exercises; model answer |
| 5 | Tables | Video; selecting and grouping, rounding, predictions; 3 exercises; 2 model answers |
| 6 | Two different charts | Video only: training to come |
| 7 | Process diagrams | Video; the passive, sequencers, once / where clauses; 3 exercises; model answer |
| 8 | Maps | Video; verbs for change, location, paragraph starters, noun forms; 4 exercises; model answer |
| 9 | Overview | Video only: training to come |

- **Order on every page:** the video, then the training (tables, tabs, folds), then the exercises (each a fold that marks itself), then the model answer in a fold. In model answers, `==…==` highlights the useful expressions.
- **Every model answer puts the overview second**, straight after the introduction, and says so where the teacher's booklet put it at the end.
- **Charts** are in `assets/lessons/wt1/`. The SVG charts are drawn by `tools/wt1-charts.py` (`python3 tools/wt1-charts.py`): change a number there and in the lesson together. The Youngsville map is a picture cropped from the booklet.

## Writing Task 2: Learn

Eleven Learn lessons, `ieb2w4d1`–`ieb2w4d11`, in `lessons/b2/writing-task2/`, built the same way as Writing Task 1: each is one Learn page with the teacher's video first. The videos are in the Google Drive folder `1fn7Z6-IOTQy9Fna-GJSFTvjAVR0-i4tD`, and each video's id is in `public.ielts_audio`.

| Lesson | Topic |
|---|---|
| 1 | Course aims |
| 2 | Introductions |
| 3 | Main body paragraphs |
| 4 | Conclusions |
| 5 | Planning |
| 6 | Opinion essays |
| 7 | Discussion essays |
| 8 | Problem and solution essays |
| 9 | Two-part questions |
| 10 | Extra help for agree or disagree questions |
| 11 | Course summary (not a new lesson: it closes the course) |

- **For now each lesson is the video only.** The training (tables, exercises) and model answers go below the video, in the same order as Task 1.
- **Model answers** (the second tab): six groups, one for each kind of essay. Each answer opens in place (the task, then the answer; "I've read it" ticks it off) and also has its own page.

| Group | Which tasks go here | Lesson numbers (id `ieb2w4d<number>`) |
|---|---|---|
| Opinion essays | One statement and one question that asks if you agree: "To what extent do you agree or disagree?", "Do you agree or disagree?", "How far do you agree?" | 101– |
| Discussion essays | The task gives two views and asks for yours: "Discuss both views and give your opinion", and also two views followed by "What is your opinion?" or "What are your views?" | 201– |
| Problem and solution essays | The problems and how to solve them | 301– |
| Advantages and disadvantages essays | Two series, each under its own heading: **What are the advantages and disadvantages?** and **Do the advantages outweigh the disadvantages?** (this series also takes the single question "Is this a positive or negative development?") | 401– and 451– |
| Cause essays | Two series: **Causes and effects** and **Causes and solutions** | 501– and 551– |
| Two-part questions | Two different questions that do not fit a group above (for example a cause, then a question that asks for the writer's view: "Do the advantages outweigh the drawbacks?" or "Does it have positive or negative effects?") | 601– |

- **To add or change a model answer,** edit `tools/data/wt2-models.json` (kind, series where the kind has two, title, the task as lines, the paragraphs, the word count) and run `node tools/wt2-models.js`: it writes the pages, the list in `lessons/course.js` and `lessons/b2/writing-task2/wt2-models-data.js`. Add new answers at the end of their kind or series; never reorder them. To move an answer to another group, change its `kind` (do this before students start: its number changes).
- **Highlights.** Each answer has about six or seven useful expressions and collocations marked `==like this==` in the data (422 in the 62 answers): only ones a student can reuse on another topic (*a workable solution*, *there is no guarantee that*, *act as a deterrent*). They are our own choice, not the book's. To change one, move or remove the `==` marks and run the tool again. An essay has no picture beside it, so the answer takes the full width of its box.
- **A group with two series** has `series` in `lessons/course.js`; the second series starts at number 51 of the group (`js/app.js` `seriesOf`, `css/skills.css` "ma-series"). A series with no answers yet says "More model answers will appear here soon."
- **Source of the first 62 answers:** the eBook "IELTS Model Essays" (IELTS buddy). Two of its 65 essays are left out because the book's own text is incomplete (Childcare has no introduction; Influence of scientists and politicians has no paragraph on politicians), and Human cloning was removed at the teacher's request. Clear typing slips in the book were corrected; each one is listed in `tools/data/wt2-models-corrections.json`. Word counts are counted from the answer, so a few differ slightly from the book's.

## Speaking: Learn · Practise · Test

Built from the teacher's notes "IELTS Speaking Section" and their Part 2 book (adapted: the book is written for Iranian students, ours are from Korea, Japan, Colombia, Brazil and other Asian and South American countries, all living in Sydney, so the examples and model answers are set in Sydney with speakers from those countries). Level: upper-intermediate students aiming for Band 6.5–7. No videos for now.

**Learn:** fourteen lessons, `ieb2w5d1`–`ieb2w5d14`, in `lessons/b2/speaking/`. Each is one Learn page: the method and the language (tabs, tables, toggles), a model answer in a toggle with the useful language highlighted, then **practice questions in toggles at the end**, each with a recorder (and timers for Part 2). Each file's top comment says which parts of the notes it uses and what was corrected or left out.

| Lesson | Topic |
|---|---|
| 1 | Speaking overview: the three parts, the four criteria, Band 6 vs 7 |
| 2 | Part 1: how to answer (A·R·E; work, studies, home) |
| 3 | Part 1: habits and routines (frequency, *used to*) |
| 4 | Part 1: likes, dislikes and preferences |
| 5 | Part 1: giving your opinion (and common mistakes) |
| 6 | Part 2: the cue card (notes, timing, keeping going) |
| 7 | Part 2: describing a person |
| 8 | Part 2: describing a place |
| 9 | Part 2: describing an event or experience (and problems) |
| 10 | Part 2: describing a thing (objects, films, books, animals) |
| 11 | Part 2: imagined situations and plans (and any other card) |
| 12 | Part 3: how to discuss (the eight kinds of question) |
| 13 | Part 3: problems, causes, effects and solutions |
| 14 | Part 3: advantages, comparisons and evaluating ideas |

- **The `speak` block** (in `js/sheet.js`, styles at the end of `css/ielts.css`): a Speaking Part 1, 2 or 3 card on a Learn page, with the recorder (and the Prepare/Talk timers for Part 2). Part 3 questions can be `{ q, tag, hint }`: the tag (Causes, Comparing…) says what the question asks you to do and the hint is a way to start. Its `id` is the key of the student's recording: never rename it.
- **Practise** (the second tab): two groups, each shown in two columns on computers (`cols: 2` on the group in course.js), with titles only (no labels under them). **Part 1 topics** (`ieb2w5d101`–`120`): 20 topics, each with the questions, useful language, sample answers in a toggle and a tip. **Part 2 & 3** (`ieb2w5d201`–`230`): 30 sets (people, places, events, things, imagined situations), each with the cue card and timers, example notes, useful language, a band-7 model talk in a toggle, then the Part 3 discussion with labelled questions and two sample answers. Topics: those reported in 2026 tests and classic cards, some from the teacher's Part 2 book. The pages are written by `node tools/sp-practice.js` from `tools/data/sp-part1.js` and `tools/data/sp-part23-a.js`, `-b.js`, `-c.js` (the top comment of each explains the fields); it also lists them in `lessons/course.js` between `sp-practice:start` and `sp-practice:end`. Add new topics at the end; never reorder them.
- **Test** (the third tab): 20 full speaking tests (`ieb2w5d2001`–`2020`), from Cambridge IELTS 21, 20, 19, 18 and 17: one card per book (groups `cam21`…`cam17`, four days each: `span: 4`), and under it the book's four tests.
- Practise topics and tests **open in place, as toggles**, like the Writing model answers: the groups' `inline` points at `lessons/b2/speaking/sp-practice-data.js` / `sp-tests-data.js`, which the two scripts write next to the pages. A new book: add `tools/data/sp-tests-NN.js`, add it to the list at the top of `tools/sp-tests.js` (new tests at the end), and add a group with the next base (2020, 2024…). Each page has the real Part 1, 2 and 3 questions with record buttons, and Band 7 sample answers in toggles, all from one candidate per test. Built by `node tools/sp-tests.js` from `tools/data/sp-tests-NN.js`: edit the data, never the pages. Keep the sample answers at B2 level and the ==highlights== few (about one per Part 1 answer, seven in the talk, one or two per Part 3 answer); the script refuses more.

## Grammar: Learn

Fifteen Learn lessons, `ieb2w7d1`–`ieb2w7d15`, in `lessons/b2/grammar/`, built from the teacher's grammar notes (`Grammar_ih.docx`), put in teaching order and tidied. Each is one Learn page (`learnPage` in `js/sheet.js`), like Writing Task 1, with no video: short rules with simple examples (tables, tabs, cards), a **short exercise after each step** (a fold that marks itself; **Answers** at its foot gives each answer and, for multiple choice, *Why*), then *Check yourself* (true or false) and *Remember*. Each file's top comment says which parts of the notes it uses and what was corrected or left out. The Persian notes, the Persian translation exercise and the speaking and discussion tasks in the notes are not used.

| Lesson | Topic | What is in it |
|---|---|---|
| 1 | Subject–verb agreement | **Test first** (20 sentences, each answer with its reason), then the rules in four tabs, then new sentences |
| 2 | Prepositions | **Test first** (adjective, verb and noun + preposition), then tips: at / to, feelings, in / on, multi-word prepositions, verbs with no preposition, in / on / at for time |
| 3 | Nouns | Singular nouns need *a / the*, plurals for general ideas, irregular plurals, uncountable nouns, nouns with two meanings, quantifiers |
| 4 | Connectors | Three parts, each with a *Part n of 3* banner and its own exercise. Part 1: the teacher's parallel-structure table (*and / or / but / yet* in one merged cell). Part 2: the four pairs and a same-form table. Part 3: all conjunctive adverbs in one table by meaning. A: *and, but, or, yet* (parallel structure; *nor* is not taught), *so, for*. B: *either … or, neither … nor, both … and, not only … but also* (the word after the first part decides what follows the second). C: conjunctive adverbs, in two positions only (start of the sentence + comma; middle, between commas) |
| 5 | Verb patterns | to + verb, the base form (*let, make, had better …*), -ing (subject, after prepositions, after *enjoy* …), verbs that take both |
| 6 | The passive | The form in every tense, verbs that are never passive, two objects, passive -ing / to, have / get something done |
| 7 | Conditionals | Zero, 1, 2, 3 and mixed; *unless, as long as, provided that*; *in case* |
| 8 | Adverb clauses | Time and place, reason and purpose, contrast and result; reduction in three steps (same subject?) |
| 9 | Adjective clauses | Adjective → clause, who / which / that, no extra pronoun, whose / where / when / why, commas (defining and non-defining), prepositions (*in which, most of which*), reduction |
| 10 | Noun clauses | As the object (word order, if / whether, what to do), as the subject, after a preposition, *how* + adjective |
| 11 | Inversion | Negative words (*Never have I …*), *Not only*, conditionals without *if* (*Had I known*), *So do I / Neither can I*, a short story |
| 12 | Strong adjectives | Regular and strong adjectives, *very* or *absolutely*, adverb + adjective pairs (*fully aware, highly recommended*) |
| 13 | Present perfect and past simple | No time or a finished time, *just / already / yet / ever*, *for / since / How long*, one-moment verbs (*started … ago*), *It has been … since*, the present perfect continuous and state verbs |
| 14 | too, enough and as … as | *too* (+ to verb), *too many / much*, *so … that*, *enough* (word order), *as … as*, *not as … as*, *three times as … as*, exclamations (*How …! / What a …!*) |
| 15 | Tense agreement | Thinking verbs in the past + past (*I thought you would call*), time clauses (*when / as soon as / until* + present for the future) |

- **Links between lessons:** Lesson 4 (*Not only*) and Lesson 7 (*Were I you*) link to Lesson 11, which teaches inversion; Lesson 8 links to Lesson 7 for conditions; Lessons 14 and 15 link to Lesson 8. A link is written `[Lesson 11 · Inversion](#/ieb2w7d11)`.
- **Not used yet from the notes:** preposition + subject + -ing (*I'm worried about him being late*). *see / hear someone do / doing* is in Lesson 5.
- **Page design (v4.07):** each lesson mixes at least six kinds of block, chosen by job: column `cards` for rules side by side, `tabs` for related sub-topics, `folds` (toggle menus) for extra detail and more examples, `steps` for a process, `examples` (hide: true, Wrong → Right) for common mistakes, `reveal` for quick try-it questions, `chips` for word lists, `scale` for degrees (in / on / at, how likely, cold → freezing), `spot` for short dialogues. Tables only for side-by-side comparisons (at most three a lesson, short); at most two notes. Examples are short and everyday, with the grammar point highlighted.
- **Bold, not highlight (v4.08):** the grammar point in an example is **bold**. Highlighting (`==…==`) is kept for one job only: marking the two parts that must match in parallel structure (Lesson 4). Explanations after an example go in brackets, so they do not read like the next example.
- **Two Learn blocks for long lessons (v4.08, `js/sheet.js`, also in Studio):** `part` { n, of, title, text, words } is a dark banner that starts *Part 2 of 3* with dots for where you are (Lesson 4 has three parts, each ending with its exercise). `table` takes `merge: n`: column n is one cell down the whole table, written in the first row (`'and\nor\nbut\nyet'`, one word per line); on phones the cell becomes a strip at the top and each row reads *noun + noun* with its example under it.
- **Lessons 5–15 in parts (v4.10):** every grammar lesson from 5 to 15 is laid out like Lesson 4. A part banner starts each part, and each part ends with its own exercise. The jump bar reads *Part 1 · …, Part 1 · Exercise, …*, and every kicker says which part it belongs to. Lists of patterns, words and examples that were cards or bullet lists are now tables (pattern | meaning | example). Content, ids and answers are unchanged.
- **Tables (v4.10, `js/sheet.js` + `css/sheet.css`, every Learn page):**
  - When every row has bold, the rows are not tinted (`is-flat`, light zebra instead), because the tint only helps when it marks some rows.
  - A first-column cell with its own bold is drawn at normal weight (`th.is-plain`), so the bold words stand out.
  - On a phone (≤720px), a table with three or more columns becomes one card per row (`is-stack`), with each cell labelled by its column name, so nothing is cut off.
- **Course map:** the Grammar part has a Learn section (`sections` in its entry in `lessons/course.js`, 15 places).

## Vocabulary: Functions · Topics

Two halves, each with its own road map (`sections` in the Vocabulary entry in `lessons/course.js`), in `lessons/b2/vocabulary/`:

- **Functions** (`ieb2w6d1`–`ieb2w6d12`): the words for what you *do* with English in Writing Task 2 and Speaking Part 3: problems, solutions, causes and reasons, effects and results, advantages and disadvantages, giving your opinion, agreeing and conceding, hedging, approximation, importance, examples and generalising, the future.
- **Topics** (`ieb2w6d101`–`ieb2w6d110`): the words for what you *talk about* in Speaking Parts 1 and 2: appearance, personality, feelings, books and films, cities, buildings and homes, nature, life events, memories, plans and ambitions.

Ready now (v4.11): **Functions 1 · Problems** and **Topics 2 · People: personality**. The other places on the two maps say *Coming soon*.

Each lesson is one Learn page laid out like the Grammar lessons: two parts, each with a part banner and its own exercise. Inside: a `table` word bank (word · what it means or when to use it · an example), `tabs` for groups of words, a `scale` for strength (*minor → crisis*), `folds` for topic lists and easy-to-confuse pairs, `examples` (Wrong → Right, Plain → Band 7), then a `write` task or `speak` cue cards, a model answer in a fold, a true / false check and a recap. Formal language (for Writing) and natural language (for Speaking) are always marked apart.

- **Links to Speaking:** Speaking lessons 7 (a person) and 13 (problems, causes, effects, solutions) teach the spoken frames; the vocabulary lessons go deeper into the words.
- **Answers:** in multiple-choice questions the right answer is in a different place each time (not always A). An explanation (`why`) never names an option by its letter.
- **Examples** are about family, friends, cities and public life.

## Cambridge IELTS 21, 20 and 19 (Listening and Academic Reading, Tests 1–12)

The four tests of Cambridge IELTS 21 are Listening and Reading Tests 1–4 (lessons `ieb2w1d2001`–`2004` and `ieb2w2d2001`–`2004`). The four tests of **Cambridge IELTS 20** come right after them as Tests 5–8 (lessons `ieb2w1d2005`–`2008` and `ieb2w2d2005`–`2008`; their titles say "Cambridge IELTS 20 · Test 1"–"Test 4", as in the book). **Cambridge IELTS 19** follows as Tests 9–12 (lessons `ieb2w1d2009`–`2012` and `ieb2w2d2009`–`2012`, titled "Cambridge IELTS 19 · Test 1"–"Test 4"). Their Writing and Speaking are not added here (Speaking has its own tests). Reading is marked as **Academic**.

- Each test is one **ieExam** block (`js/ielts.js`, `css/ielts.css`): a header with the book, the test, a timer and the student's progress, then **tabs**. Listening has five: Part 1–4 and **Answers & scripts**. Reading has four: Passage 1–3 and **Answer key**.
- Each Listening part uses the same recording player as the exercises (waveform, ±10 seconds, speed, volume, resume; `window.IELTSPlayer` in `js/sheet.js`, controls in `js/player.js`). Each recording sits just above the questions it is for. Each Reading passage shows the passage on the left and the questions on the right.
- **Check answers per part:** inside a test the question groups have no button of their own; each part (or passage) has one **Check answers** at its foot, on the left, with **Next** on the right (in the last part, Next leads to the answers).
- The last tab: **Check all answers** marks every part at once and gives the score and band (the Listening or Academic Reading table). The key is hidden until the student opens it or checks. The Listening scripts show where each answer is heard (a numbered marker) and highlight the answer.
- All 960 answers were checked against the books' keys; any form the key accepts (for example "the 13th of January") is marked right. `node tools/check-exam.js <lesson file>` lists a test's 40 answers and checks the numbering.
- Pictures: `assets/lessons/c21/` (the Test 2 map) `assets/lessons/c20/` (Cambridge 20) and `assets/lessons/c19/` (Cambridge 19: the Test 1 map of Farley House).
- **Recordings** stay in Google Drive (Cambridge 21: folder `1mJfTP-efjVj7USlV2NiKBXlAG8TVh9Fv`; Cambridge 20: folder `1L5NhBrJ6qweJPTHIo0V_-OMAvsxp3UI6`; Cambridge 19: folder `10VPeSxYGqt3ZbXuqCWJ-gcLYmnZwxZsH`, one file per part, "Test N Part M.mp3") and stream through the `ielts-audio` relay, as in the exercises; nothing is stored in Supabase except each file's id in `public.ielts_audio`. A new or replaced recording needs its id added to that table. Google can block a file it takes for a copyright match ("in violation of our Terms of Service"); then nobody but the owner can open it and the player shows "could not play". Replace the file (a new upload gets a new id) and put the new id in the lesson and in `public.ielts_audio`.

## IELTS question types you can add (Studio → Add block)

Everything is in `js/ielts.js` (blocks), `css/ielts.css` (look) and `js/studio-blocks.js` (the ready-made blocks). Each block checks answers itself: **Check answers** marks every question, shows the right answers and gives a score. Answers are saved like every other answer, online too.

| Group | Blocks |
|---|---|
| **IELTS Reading** | Reading test screen (passage left, questions right, timer) · True/False/Not Given · Yes/No/Not Given · Multiple choice (A–D) · Choose TWO letters · Matching headings · Matching information (which paragraph?) · Matching features · Matching sentence endings · Classification · Sentence completion · Summary completion · Summary completion with a box · Note completion · Table completion · Flow-chart completion · Diagram labelling · Short-answer questions |
| **IELTS Listening** | Recording · Recording in exam mode (plays once) · Listening test screen · Form, note, sentence, table and flow-chart completion · Multiple choice (A–C) · Choose TWO letters · Map/plan labelling · Diagram labelling with a box · Matching · Classification · Short-answer questions |
| **IELTS Writing** | Writing Task 1 (Academic): the picture, the task, an answer box with a word count and a 20-minute timer · Writing Task 2: the question, the answer box, a 40-minute timer · Band descriptor self-check |
| **IELTS Speaking** | Part 1 · Part 2 cue card with 1-minute and 2-minute timers · Part 3. Each has a voice recorder; recordings stay on the student's device. |
| **IELTS Media** | Video (YouTube, Vimeo, Google Drive, mp4) · Audio (mp3 link, Google Drive, Dropbox, OneDrive, SoundCloud, YouTube) |
| **Grammar & vocabulary** | Quizzes: choose the correct answer · complete the sentences · gap fill with a word box · match words and meanings · right or wrong |

**How to write them (in Studio → Edit):**
- **Gaps:** write the answer in double brackets: `The tower is made of [[stone|granite]].` Separate alternative right answers with `|`. Capitals and extra spaces don't matter. `max` sets the word limit, so an answer over the limit is marked wrong, as in the test.
- **First question number:** `from` (for example, 14).
- **Instruction:** `instruction`, with `**bold**` for the capitals in the rubric.
- **Notes layout:** a line starting `# ` is a heading, and a line starting `- ` is a bullet point.
- **Form layout:** write each line as `Label: [[answer]]`.
- **Flow-chart layout:** one box per line.
- **Word box:** add `bank` (a list of words). The gaps then take a letter, and the answer is the letter.
- **Matching:** `options` is the box, and each item's `answer` is a letter. For headings, set `numbering: 'roman'` and use answers i, ii, iii. `reuse: true` adds "NB You may use any letter more than once".
- **Pictures and recordings:** paste a link in `src`. Google Drive files must be shared as "Anyone with the link".
- **Test screens:** the questions sit inside the test screen. Add, move or edit them on the page, like any other block.

## Adding a lower or higher level later

The course is set up so that a new level can be added without touching this one:

- Lesson ids carry the level (`ieb2…`), and lesson files sit in a folder per level (`lessons/b2/`).
- A new level gets its own prefix and folder: for example, `ieb1` and `lessons/b1/` for Band 5–5.5, or `iec1` and `lessons/c1/` for Band 7.5+.

When the time comes, there are two ways to do it:

1. **Recommended: one site, a level switch.** Each level gets its own course file (`lessons/b1/course.js` and so on) and its own course id (`ielts-b1`). That keeps each level's class list, chats, board and announcements separate. A **Level** choice in the side panel decides which course file opens, and students choose once (it is remembered). Logins, the design and Studio stay shared, and a Grammar or Vocabulary lesson can be used in two levels by listing the same file in both. This needs a small change to `js/boot.js` and a level picker.
2. **A separate copy of the site per level** (for example a repository `ielts-b1`). It needs no code, but every fix to the app then has to be made in each copy.

## Studio: edit and build pages in the browser

1. Open **`…/ielts-prep/#/studio`** once on your computer. A **Studio** link appears in the side panel and a dock appears at the bottom of the screen. Students never see it.
2. Switch on **Edit mode**, then open any lesson page:
   - **Hover a block** to see its toolbar. You can move it up or down, duplicate it, copy it, delete it, open **Edit** (every field, plus a JSON tab), or press **+** to add a block below.
   - **Double-click any text** to type over it. **Enter** saves; **Shift + Enter** adds a new line.
   - **Activity bar:** edit the activity, add a new one after it, duplicate it, move it earlier or later, or delete it.
   - **Stage bar:** the same actions for a stage. **Page bar** (on the overview): edit the page details or add a stage.
   - **Add a block** opens the catalogue. It starts with IELTS question types: True/False/Not Given, Yes/No/Not Given, sentence and note completion, gap-fill, multiple choice, matching, reading passage, listening recording, writing task box, Speaking Part 1/2/3 and a band-descriptor self-check. After those come all the design's blocks.
   - **Undo:** the dock button, or Ctrl/⌘ + Z when you're not typing in a box.
3. **New page:** Studio → New page. Pick a part, the lesson number, a title and a starting point: blank, Listening, Reading, Writing Task 1, Writing Task 2, Speaking, Vocabulary or grammar, all four skills, or a copy of an existing page.
4. Everything is saved at once as a **draft on this device**. A draft replaces the published page on this device only.

### Publishing a draft

- **Option A:** In Studio → Drafts, press **Lesson file**. Put the file in the skill's folder (`lessons/b2/<skill>/`). Then press **course.js entry** and paste it into that skill's `days` in `lessons/course.js`.
- **Option B:** Press **Download all drafts** and give the `.json` file to Claude. Claude runs `node tools/import-drafts.js <file>`, adds the course.js entries and publishes.
- Then raise the version (see below) and discard the drafts in Studio.

## Files

| Path | What it is |
|---|---|
| `index.html` | the single page |
| `js/config.js` | settings: Supabase keys, version |
| `lessons/course.js` | **the course outline**: the seven parts (skills) and their lessons (to plan), downloads |
| `lessons/guide.js` | Course calendar + Assessments pages (dates, mock tests, the four skills) |
| `lessons/b2/<skill>/` | the lesson files of each skill (empty for now) |
| `lessons/studio/ieblocks.js` | **Block gallery**: every block, working (built from `js/studio-blocks.js`). Not on the course map; Studio links to it |
| `lessons/_template.js` | every block type documented, for writing lessons by hand |
| `lessons/lab/_template.js` | a Skills Lab lesson (Warm-up · Learn · Practise · Use it) |
| `js/studio.js`, `css/studio.css` | Studio |
| `js/studio-blocks.js` | Studio's block catalogue and IELTS presets: add new presets here |
| `js/patch.js` | redraws a lesson page in place, so recordings keep playing and nothing flashes |
| `js/restart.js` | **Start again** on exercises and tests: clears answers, highlights and marks, with Undo |
| `js/app.js` and the other `js/`, `css/` files | the app and design system (from DEC10) |
| `tools/build-sw.js` | rebuilds the offline file list |
| `tools/import-drafts.js` | turns a "Download all drafts" file into lesson files |
| `supabase/` | the database migrations of the shared project (already applied; for reference) |

## Rules that protect students' work

- **Lesson ids start with `ie`**, for example `ieb2w3d2`. To reorder lessons after students have started, add new ids; never renumber old ones. Activity and field ids are the keys of saved answers, so never rename any of these once students have started.
- The Supabase project is **shared with DEC15/DEC10**. Logins work on every site. This class (class list, chats, boards, announcements) is kept apart by the course id `ielts`. No database change is needed.
- Every release: raise the version in `js/config.js` **and** every `?v=` in `index.html`, then run `node tools/build-sw.js`.

## What is placeholder

- The logo, app icon and share image are simple placeholder marks.
- `lessons/guide.js` has example dates, test formats and a readiness checklist.
- `lessons/guide.js` (Course calendar) still uses example weeks and dates. Change it to match how your classes run, or remove it.
- The Skills Lab is switched off because the main course is now by skill. To bring it back, add `lab` to course.js again (see `lessons/lab/_template.js`).
