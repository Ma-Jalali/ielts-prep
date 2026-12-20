/* IELTS · the road map on a skill's Learn page, as a small painting.
   - Every skill has its own season (opt.scene = the part's art): Listening a spring morning in blossom, Reading high
     summer, Writing Task 1 autumn, Writing Task 2 a snowy winter, Speaking lavender fields, Vocabulary a tulip garden,
     Grammar harvest gold.
   - The sky is the sky of the hour she opens it: dawn, day, dusk, or a night with a moon, stars and lit windows.
   - The road she has already walked is in flower: every finished lesson lets the verge bloom up to the next stop.
   - Her first name flies on the ribbon behind the balloon.
   Two layers: a still, painted backdrop (its brush-wobble and paper grain are filtered once and never repainted) and a
   light layer on top with everything that moves (transforms and opacity only). Same contract as courseMapRich in
   js/app.js: stops are .cm-stop groups with data-go, states cm-past / cm-now / cm-next. Styles: css/atelier.css. */
/* The balloon that carries her name on its ribbon: on every road map, and over the town on the home page. */
/* the ribbon has one short, kind message with her name, a different one for each skill (the scene of its road map);
   the home page and the sign-in page say "for Isla". "Isla ♥" has a drawn heart, not an emoji.
   A message too long for a long name (over 24 characters) falls back to "for Isla". Change them here. */
const BALLOON_SAYS = {
  listening: n => 'Go, ' + n + '!',                 // Listening (Sydney)
  reading: n => 'Proud of you, ' + n,               // Reading (Melbourne)
  chart: n => 'You’ve got this, ' + n,              // Writing Task 1 (Brisbane)
  essay: n => 'Band 7, ' + n + '!',                 // Writing Task 2 (Perth)
  discussion: n => [n, 'heart'],                    // Speaking (Adelaide): "Isla ♥"
  research: n => 'Keep shining, ' + n,              // Vocabulary (Hobart)
  critical: n => 'I believe in you, ' + n           // Grammar (Canberra)
};
const balloonSay = (who, kind) => { const name = String(who || '').trim().slice(0, 22); if (!name) return ['your road to Band 7'];
  const m = BALLOON_SAYS[kind] ? BALLOON_SAYS[kind](name) : 'for ' + name, say = Array.isArray(m) ? m : [m];
  return say[1] || say[0].length <= 24 ? say : ['for ' + name]; };
const balloonRibbon = (who, kind) => { const [t, h] = balloonSay(who, kind); return Math.max(84, Math.round(t.length * 7.4 + (h ? 18 : 0) + 34)); };
window.IELTSBalloon = function (accent, who, id, kind) {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), INK = '#18213f';
  const SAY = balloonSay(who, kind), rl = balloonRibbon(who, kind), waves = Math.max(3, Math.round(rl / 26)), wl = rl / waves;
  const rpath = `M10 0${Array.from({ length: waves }, (_, i) => `q${(wl / 2).toFixed(1)} ${i % 2 ? 5 : -5} ${wl.toFixed(1)} 0`).join('')}`;
  const waveY = x => { const u = Math.min(Math.max((x - 10) / wl, 0), waves - .001), i = Math.floor(u), t = u - i; return 2 * t * (1 - t) * (i % 2 ? 5 : -5); };
  const HEART = 'M0 2.6C-1.2 1.5-4.4-.8-4.4-3.2c0-1.5 1.1-2.600 2.400-2.600.9 0 1.600.5 2 1.200.4-.7 1.100-1.200 2-1.200 1.300 0 2.400 1.100 2.400 2.600 0 2.400-3.200 4.700-4.400 5.800z';
  const say = ([t, h]) => { const mid = 10 + rl / 2, tw = t.length * 7.4, off = h ? -9 : 0, hx = mid + off + tw / 2 + 9;
    const heart = h ? `<g transform="translate(${hx.toFixed(1)} ${(waveY(hx) + 1).toFixed(1)}) scale(1.35)"><path d="${HEART}" fill="#e5484d"/><path d="M-2.600-3.600c.4-.7 1-1 1.600-1" stroke="#fff" stroke-opacity=".7" stroke-width=".8" fill="none" stroke-linecap="round"/></g>` : '';
    return `<g class="rm-say"><text font-family="Fraunces, Georgia, serif" font-style="italic" font-size="14.5" fill="${INK}" dy="4.6"><textPath href="#${id}" startOffset="${((rl / 2 + off) / rl * 100).toFixed(1)}%" text-anchor="middle">${esc(t)}</textPath></text>${heart}</g>`; };
  const ribbon = `<g class="rm-ribbon"><path d="M0 0h10" stroke="#8a6f4e" stroke-width=".9"/><path id="${id}" d="${rpath}" fill="none" stroke="#fffaf0" stroke-width="18" stroke-linecap="butt"/>
      <path d="M${rl + 9.5} -9l8 9-8 9z" fill="#fffaf0"/>
      <path d="${rpath}" fill="none" stroke="#e3a843" stroke-width="1" transform="translate(0 -7.2)" opacity=".8"/><path d="${rpath}" fill="none" stroke="#e3a843" stroke-width="1" transform="translate(0 7.2)" opacity=".8"/>
      ${say(SAY)}</g>`;
  return `<path d="M0-28c-16 0-26 11-26 24 0 11 9 18 15 25l3 5h16l3-5c6-7 15-14 15-25 0-13-10-24-26-24z" fill="${accent}"/>
      <path d="M0-28c-8 0-12 11-12 24 0 11 4 18 7 25l2 5h6l2-5c3-7 7-14 7-25 0-13-4-24-12-24z" fill="#f6c453"/>
      <path d="M0-28c-2.4 0-3.8 11-3.8 24 0 11 1.6 18 2.200 25l.6 5h2l.6-5c.6-7 2.200-14 2.200-25 0-13-1.400-24-3.800-24z" fill="#fffaf0"/>
      <path d="M-26-4h52" stroke="${INK}" stroke-opacity=".12"/><path d="M-16-21a19 19 0 0 1 9-6" stroke="#fff" stroke-opacity=".6" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      <path d="M-8 26l2.400 9M8 26l-2.400 9" stroke="#8a6f4e" stroke-width=".9"/><rect x="-6" y="34" width="12" height="9" rx="1.800" fill="#a7774a"/><path d="M-6 37.500h12M-2 34v9M2 34v9" stroke="#8a5f3a" stroke-width=".7"/>
      <g transform="translate(6 39)">${ribbon}</g>`;
};
window.IELTSBalloon.ribbon = balloonRibbon;
/* The frame around the portrait on the home page. Plain by default; it answers what is happening:
   - late at night (22:00–05:00): a moon and stars, and the character yawns behind a hand (css/atelier.css);
   - a lesson or activity finished today: a reward for the rest of the day. Flowers of a different kind each day
     (cherry blossom, daisies with butterflies, a laurel in flower); for boys a green laurel, bunting or a rainbow;
   - otherwise the weather where the student is: sun, clouds, rain or snow (Open-Meteo, asked for the main city of the
     device's time zone only: no location permission, nothing about the student is sent);
   - otherwise nothing.
   To look at one: IELTSFrame.preview('blossom') in the console (none, moon, blossom, daisy, laurel, leaves, bunting,
   rainbow, sun, cloud, rain, snow); IELTSFrame.preview() goes back to the real one. */
window.IELTSWreath = function (kind) {
  if (!kind || kind === 'none') return '<svg class="pic-wreath pic-none" viewBox="-74 -74 148 148" aria-hidden="true" focusable="false"></svg>';
  const R = 58, f = v => v.toFixed(1), pt = (t, r = R) => [r * Math.cos(t * Math.PI / 180), r * Math.sin(t * Math.PI / 180)];
  const at = (t, s, r = R, rot = '') => { const [x, y] = pt(t, r); return `<g transform="translate(${f(x)} ${f(y)})${rot !== '' ? ` rotate(${rot})` : ''}">${s}</g>`; };
  const pop = (i, s, base = 100, step = 45) => `<g class="rm-bloom" style="animation-delay:${base + i * step}ms">${s}</g>`;
  const petals = (col, rx = 2.5, ry = 3.7, n = 5, off = 0) => Array.from({ length: n }, (_, k) => `<ellipse cy="${-ry + .1}" rx="${rx}" ry="${ry}" fill="${col}" stroke="#fff" stroke-width=".4" transform="rotate(${k * 360 / n + off})"/>`).join('');
  const star = (k, col) => `<path d="M0-${5 * k}l${1.4 * k} ${3.6 * k} ${3.6 * k} ${1.4 * k}-${3.6 * k} ${1.4 * k}-${1.4 * k} ${3.6 * k}-${1.4 * k}-${3.6 * k}-${3.6 * k}-${1.4 * k} ${3.6 * k}-${1.4 * k}z" fill="${col}"/>`;
  const arc = (a, b, r = R, sweep = 1) => `M${pt(a, r).map(f).join(' ')}A${r} ${r} 0 ${Math.abs(b - a) > 180 ? 1 : 0} ${sweep} ${pt(b, r).map(f).join(' ')}`;
  const bow = `<g transform="translate(0 ${R + 1})"><path d="M0 0c-5-6-12-6-13-1s6 5 13 1zM0 0c5-6 12-6 13-1s-6 5-13 1z" fill="#e3a843"/><path d="M-1 1-6 11l4-2 2 3 1-11zM1 1l5 10-4-2-2 3-1-11z" fill="#c98a24"/><circle r="2.600" fill="#f6c453"/></g>`;
  const leaf = 'M0 0c3.200-4.400 9.400-4.600 13.500 0-4.100 4.600-10.300 4.400-13.500 0z';
  const butterfly = (t, r, col, d) => at(t, `<g class="rm-flutter" style="animation-delay:${d}s"><g class="rm-wing"><path d="M0 0c-6-7-11-3-8.500 1.500 1.500 3.500 6 2.500 8.500-1.500z" fill="${col}"/><path d="M0 0c6-7 11-3 8.500 1.500-1.500 3.500-6 2.500-8.500-1.500z" fill="${col}"/></g><path d="M0-2.500v6" stroke="#18213f" stroke-width="1" stroke-linecap="round"/></g>`, r);
  const cloud = (k = 1, col = '#fff') => `<path d="M-13 5a5.500 5.500 0 0 1 3-9.600 8 8 0 0 1 15-2 6 6 0 0 1 8 6.600 4.600 4.600 0 0 1-1 5z" fill="${col}" stroke="#d5deee" stroke-width=".8" transform="scale(${k})"/>`;
  const laurel = () => { let o = `<path d="${arc(100, 262)}${arc(80, -82, R, 0)}" fill="none" stroke="#7a9a6a" stroke-width="1.400" stroke-linecap="round"/>`;
    [1, -1].forEach(dir => { for (let i = 0; i < 12; i++) { const t = 90 + dir * (12 + i * 13.4), [x, y] = pt(t), tan = t + dir * 90, k = 1 - i * .028;
      o += pop(i, `<path d="${leaf}" fill="${i % 2 ? '#8fbf8a' : '#6fa877'}" transform="translate(${f(x)} ${f(y)}) rotate(${(tan - dir * 30).toFixed(0)}) scale(${k.toFixed(2)})"/><path d="${leaf}" fill="${i % 2 ? '#a9d3a1' : '#86b98b'}" transform="translate(${f(x)} ${f(y)}) rotate(${(tan + dir * 34).toFixed(0)}) scale(${(k * .82).toFixed(2)})"/>`); } });
    return o; };
  const clouds = dark => [[-150, 1.25, 0], [-92, 1, -2], [-34, 1.2, -4]].map(([t, k, d], i) => pop(i, `<g class="rm-cloudlet" style="animation-delay:${d}s">${at(t, cloud(k, dark ? '#e9eef7' : '#fff'), R + 3)}</g>`, 100, 140)).join('');
  const falling = (n, mk) => Array.from({ length: n }, (_, i) => { const [x, y] = pt(-160 + i * (140 / (n - 1)), R + 6); return `<g transform="translate(${f(x)} ${f(y + 9)})"><g class="rm-rainfall" style="animation-delay:-${(i * .37).toFixed(2)}s">${mk(i)}</g></g>`; }).join('');
  let out = '', cls = 'rm-wreath';
  if (kind === 'sun') {   // a clear day
    cls = 'rm-wreath rm-wheel';
    out = `<circle r="${R + 1}" fill="none" stroke="#f6c453" stroke-width="1.600"/>`
      + Array.from({ length: 20 }, (_, i) => pop(i, at(i * 18 - 90, `<path d="M0 0h${i % 2 ? 4.5 : 9}" stroke="${i % 2 ? '#f9d77e' : '#f2b441'}" stroke-width="${i % 2 ? 2.4 : 3}" stroke-linecap="round"/>`, R + 5, i * 18 - 90), 60, 30)).join('');
  } else if (kind === 'cloud') { out = clouds(false);
  } else if (kind === 'rain') { out = falling(9, () => '<path d="M0 0l-1.800 5" stroke="#6fa3e0" stroke-width="1.700" stroke-linecap="round"/>') + clouds(true);
  } else if (kind === 'snow') { out = falling(9, i => `<circle r="${1.3 + (i % 3) * .4}" fill="#fff" stroke="#c9d8ee" stroke-width=".6"/>`) + clouds(false);
  } else if (kind === 'laurel') {   // a laurel in flower
    out = laurel() + [118, 62, 146, 34, 174, 6, 202, -22, 230, -50, 255, -75].map((t, i) => pop(i, at(t, petals(['#f28bab', '#fffaf0', '#f6c453', '#c9a5ee'][i % 4], 2.5, 3.7, 5, i * 17) + '<circle r="2.100" fill="#ffe9a6"/>'), 700, 70)).join('') + bow;
  } else if (kind === 'leaves') {   // a green laurel, with gold berries
    out = laurel() + [130, 50, 170, 10, 210, -30, 250, -70].map((t, i) => pop(i, at(t, '<circle r="2.300" fill="#e3a843"/><circle cx="-.6" cy="-.7" r=".7" fill="#fff" opacity=".7"/>'), 700, 70)).join('') + bow;
  } else if (kind === 'moon') {   // late at night
    out = `<circle r="${R}" fill="none" stroke="#8ea2e8" stroke-width="1" stroke-dasharray="1.500 6" stroke-linecap="round" opacity=".8"/>`
      + Array.from({ length: 16 }, (_, i) => pop(i, at(i * 22.5 - 60, `<g class="rm-twinkle" style="animation-delay:-${(i * .43).toFixed(2)}s">${star([1.25, .7, 1, .55][i % 4], ['#f0b84e', '#8ea2e8', '#f6c453', '#c9a5ee'][i % 4])}</g>`, R + (i % 2 ? 4 : -2)), 80, 50)).join('')
      + at(-128, '<path d="M4-9a10 10 0 1 0 6 16 8 8 0 0 1-6-16z" fill="#f6c453" stroke="#fffdf6" stroke-width="1"/>', R + 3)
      + at(-52, '<g class="rm-zzz"><text font-family="Fraunces, Georgia, serif" font-style="italic" font-size="11" fill="#7a8fe8">z</text><text x="6" y="-7" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="8" fill="#7a8fe8">z</text></g>', R + 6);
  } else if (kind === 'blossom') {   // cherry blossom
    out = `<path d="${arc(128, 300)}" fill="none" stroke="#9a6b55" stroke-width="2" stroke-linecap="round"/><path d="${arc(60, -40, R, 0)}" fill="none" stroke="#9a6b55" stroke-width="1.600" stroke-linecap="round"/>`
      + [136, 158, 182, 206, 228, 250, 272, 292, 52, 28, 4, -20, -36].map((t, i) => pop(i, at(t, i % 4 === 3 ? '<circle r="2.600" fill="#f7a9c0"/><path d="M-2.600.8c1.800 1.600 3.400 1.600 5.200 0" stroke="#8fbf8a" stroke-width="1.300" fill="none" stroke-linecap="round"/>' : petals(i % 2 ? '#fbd0dc' : '#f7b3c8', 3, 4.3, 5, i * 23) + '<circle r="1.900" fill="#f28bab"/><circle r=".8" fill="#ffe9a6"/>', R + (i % 3 - 1) * 3), 120, 70)).join('')
      + [[100, 0], [84, -1.4], [112, -2.6]].map(([t, d]) => at(t, `<path class="rm-petal" style="animation-delay:${d}s" d="M0-3c2.400 1 2.600 3.600 0 5.400-2.600-1.800-2.400-4.400 0-5.400z" fill="#f7b3c8"/>`, R + 2)).join('');
  } else if (kind === 'daisy') {   // daisies and butterflies
    out = `<circle r="${R}" fill="none" stroke="#8fbf8a" stroke-width="1.400"/>`
      + Array.from({ length: 12 }, (_, i) => pop(i, at(i * 30 - 75, `<path d="${leaf}" fill="#8fbf8a" transform="rotate(${i * 30 + 60}) scale(.7)"/>` + petals('#fffdf8', 1.9, 4.2, 9, i * 11) + '<circle r="2.300" fill="#f6c453"/>'), 100, 60)).join('')
      + butterfly(-140, R + 9, '#f28bab', 0) + butterfly(24, R + 10, '#8ea2e8', -1.3);
  } else if (kind === 'bunting') {
    const cols = ['#e5484d', '#f6c453', '#2f9d8b', '#7a8fe8', '#f2994a'];
    out = `<circle r="${R - 1}" fill="none" stroke="#8a6f4e" stroke-width="1"/>`
      + Array.from({ length: 20 }, (_, i) => pop(i, at(i * 18 - 90, `<path class="rm-pennant" style="animation-delay:-${(i * .31).toFixed(2)}s" d="M-4.600 0h9.200L0 10z" fill="${cols[i % 5]}" stroke="#fffdf6" stroke-width=".5"/>`, R - 1, i * 18), 60, 35)).join('')
      + Array.from({ length: 10 }, (_, i) => at(i * 36 - 72, `<circle class="rm-twinkle" style="animation-delay:-${(i * .5).toFixed(1)}s" r="${1.2 + (i % 3) * .4}" fill="${cols[(i + 2) % 5]}"/>`, R + 12 + (i % 2) * 3)).join('');
  } else if (kind === 'rainbow') {
    out = ['#e5484d', '#f6a43f', '#f6c453', '#3fa98c', '#7a8fe8'].map((col, i) => `<path class="rm-arc" style="animation-delay:${200 + i * 110}ms" d="${arc(196, 344, R + 6 - i * 2.4)}" fill="none" stroke="${col}" stroke-width="2.500" stroke-linecap="round" pathLength="1"/>`).join('')
      + `<g class="rm-cloudlet">${at(196, cloud(), R + 1)}</g><g class="rm-cloudlet" style="animation-delay:-2s">${at(344, cloud(), R + 1)}</g>`
      + [[150, 1], [120, .6], [90, .9], [60, .6], [30, 1]].map(([t, k], i) => at(t, `<g class="rm-twinkle" style="animation-delay:-${i * .5}s">${star(k * .9, ['#f6c453', '#7a8fe8', '#3fa98c'][i % 3])}</g>`, R + 2)).join('');
  } else return window.IELTSWreath('none');
  return `<svg class="pic-wreath pic-${kind}" viewBox="-74 -74 148 148" aria-hidden="true" focusable="false"><g class="${cls}">${out}</g></svg>`;
};
window.IELTSFrame = (() => {
  const WIN = 'ielts-win', WX = 'ielts-weather', today = () => new Date().toLocaleDateString('en-CA');
  const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } };
  let forced = null, gender = 'unspecified';
  const REWARD = { female: ['blossom', 'daisy', 'laurel'], male: ['leaves', 'bunting', 'rainbow'] };
  function sky() { const w = get(WX); if (!w || Date.now() - w.t > 3 * 3600e3) return 'none'; const c = w.code;
    return c <= 1 ? (new Date().getHours() >= 7 && new Date().getHours() < 19 ? 'sun' : 'none') : c <= 3 || c === 45 || c === 48 ? 'cloud' : (c >= 71 && c <= 77) || c === 85 || c === 86 ? 'snow' : 'rain'; }
  function pick(g = gender) { gender = g || 'unspecified'; if (forced) return forced; const h = new Date().getHours();
    if (h >= 22 || h < 5) return 'moon';
    if (get(WIN)?.d === today()) { const list = REWARD[gender] || ['blossom', 'leaves', 'daisy', 'bunting', 'laurel', 'rainbow']; return list[Math.floor(Date.now() / 864e5) % list.length]; }
    return sky(); }
  const html = g => window.IELTSWreath(pick(g));
  function refresh() { document.querySelectorAll('svg.pic-wreath').forEach(el => { const k = pick(); if (!el.classList.contains('pic-' + k)) el.outerHTML = window.IELTSWreath(k); }); }
  /* the weather, at most every 45 minutes: the main city of the device's time zone, by name */
  async function weather() { const w = get(WX); if (w && Date.now() - w.t < 45 * 60e3) return;
    try { const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '', city = tz.split('/').pop().replace(/_/g, ' '); if (!city || !tz.includes('/')) return;
      let at = w && w.tz === tz && w.lat != null ? w : null;
      if (!at) { const g = await (await fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&name=' + encodeURIComponent(city))).json(), r = g.results && g.results[0]; if (!r) return; at = { lat: r.latitude, lon: r.longitude }; }
      const d = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${at.lat}&longitude=${at.lon}&current=weather_code`)).json(), code = d.current && d.current.weather_code;
      if (typeof code !== 'number') return; set(WX, { t: Date.now(), tz, lat: at.lat, lon: at.lon, code }); refresh();
    } catch (e) { /* offline, or the weather service is unreachable: no weather frame */ } }
  if (typeof document !== 'undefined' && document.addEventListener) { setTimeout(weather, 2500); setInterval(() => { weather(); refresh(); }, 10 * 60e3);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { weather(); refresh(); } }); }
  return { pick, html, refresh, win() { set(WIN, { d: today() }); refresh(); }, preview(k) { forced = k || null; refresh(); return pick(); } };
})();

/* The hour of the day, for the sky: dawn, day, dusk or night. */
/* The season outside, by the month, for the sign-in page and the home town. The students live in Australia, so on a
   device set to an Australian (or other southern) time zone the seasons are the southern ones: December is summer. */
window.IELTSSouth = (() => { try { const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; return /^(Australia|Antarctica)\//.test(tz) || /^(Pacific\/(Auckland|Chatham|Fiji|Noumea)|America\/(Sao_Paulo|Santiago|Montevideo|Asuncion|Argentina\/.*)|Africa\/(Johannesburg|Maputo|Harare|Windhoek|Gaborone|Maseru|Mbabane))$/.test(tz); } catch (e) { return false; } })();
window.IELTSSeasonNow = () => { const m = (new Date().getMonth() + (window.IELTSSouth ? 6 : 0)) % 12; return ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'][m]; };
window.IELTSSkyPhase = h => { h = h ?? new Date().getHours(); return h >= 5 && h < 8 ? 'dawn' : h >= 8 && h < 17 ? 'day' : h >= 17 && h < 20 ? 'dusk' : 'night'; };

window.IELTSRoadmap = function (stops, opt = {}) {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const W = 1000, H = 380, N = stops.length, INK = '#18213f', U = (window.IELTSRoadmap.n = (window.IELTSRoadmap.n || 0) + 1);

  /* ── colour: every landscape colour is washed with the light of the hour ── */
  const rgb = h => { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
  const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const hour = opt.hour ?? new Date().getHours();
  /* An Australian city (js/oz.js) for a skill's own map; the old seasons stay for the sign-in page (opt.season). */
  const OZ = window.IELTSOz && !opt.season ? window.IELTSOz.cityOf(opt) : null;
  const phase = OZ ? ({ dawn: 'morning', day: 'afternoon', dusk: 'afternoon' }[opt.phase] || opt.phase || window.IELTSOz.forcedPhase() || window.IELTSOz.phase(hour)) : opt.phase || window.IELTSSkyPhase(hour);
  const LIGHT = { dawn: ['#ff9c8a', .12], day: ['#ffffff', 0], dusk: ['#ef7240', .19], night: ['#131a47', .6], morning: ['#ffb27a', .07], afternoon: ['#fff1d0', .03] }[phase];
  if (OZ && phase === 'night') LIGHT[0] = '#1c2a66', LIGHT[1] = .5;   // a city night: moonlit, a little bluer than the farm's
  const c = h => LIGHT[1] ? mix(h, LIGHT[0], LIGHT[1]) : h;
  const night = phase === 'night';
  const cr = h => night ? mix(h, LIGHT[0], .34) : c(h);   // the road keeps a little moonlight
  const SKY = { dawn: ['#aebfe6', '#f3c6cf', '#fde3c0'], day: ['#bcdcf2', '#dfeef4', '#fbf0d9'], dusk: ['#625f9f', '#ee967f', '#fbd396'], night: ['#0c1232', '#1b2658', '#3a4780'],
    morning: ['#9fc2ea', '#f4cdb9', '#fde4bd'], afternoon: ['#5ea6e4', '#a9d4f2', '#e9f4f4'] }[phase];

  /* ── the season of each skill ── */
  const SEASONS = {
    spring:   { far: '#e3ebcd', near: '#cfe4b6', fore: '#b3d397', crown: ['#f5b9cd', '#ec97b5', '#fcdde7'], leaf: ['#a3cf90', '#83b771', '#c4e3b2'], pine: '#6d9c7a', f1: '#d8e9c4', f2: '#f5e4c0', row1: '#b7d19d', row2: '#e3cf95', flowers: ['#f28bab', '#ffffff', '#f6c453', '#b58be0'], fall: 'petal', fallC: ['#f7b3c8', '#fcd9e4'], water: ['#9fcbd8', '#cfe8ec'] },
    summer:   { far: '#dbe8bf', near: '#bfdc9c', fore: '#9cc978', crown: ['#8cc272', '#64a551', '#b2dc95'], leaf: ['#8cc272', '#64a551', '#b2dc95'], pine: '#5c9468', f1: '#cfe5b0', f2: '#f6d766', row1: '#a9cf88', row2: '#e2b93f', flowers: ['#f6c453', '#ef6f5b', '#ffffff', '#5aa0e0'], fall: 'seed', fallC: ['#ffffff', '#fff8de'], water: ['#8fc6dc', '#c9e9f1'] },
    autumn:   { far: '#eddcb6', near: '#dfcc93', fore: '#c8ae69', crown: ['#eaa43f', '#d2672e', '#f5cb6c'], leaf: ['#d98a3a', '#b8532a', '#f0bb5c'], pine: '#7c8f5b', f1: '#e9cb8c', f2: '#d99f58', row1: '#d3b36c', row2: '#c07f3d', flowers: ['#d9652f', '#f0b63f', '#fff3d0', '#b0483a'], fall: 'leaf', fallC: ['#dc7a30', '#eeb04a'], water: ['#9fc3cf', '#d4e6e6'] },
    winter:   { far: '#f0f4f9', near: '#e4edf6', fore: '#d2e0ee', crown: ['#e6eef6', '#c6d6e6', '#ffffff'], leaf: ['#e6eef6', '#c6d6e6', '#ffffff'], pine: '#5d8a83', f1: '#eaf1f8', f2: '#dde8f3', row1: '#d3e0ee', row2: '#c8d8e9', flowers: ['#d6283c', '#ffffff', '#d6283c', '#ffffff'], fall: 'snow', fallC: ['#ffffff', '#ffffff'], water: ['#cfe2ee', '#eef5fa'] },
    lavender: { far: '#ebe4cc', near: '#d5dfbb', fore: '#b9cf9d', crown: ['#7ba77f', '#5a8763', '#9cc39e'], leaf: ['#7ba77f', '#5a8763', '#9cc39e'], pine: '#56805f', f1: '#cdb9ee', f2: '#b79be0', row1: '#a184d6', row2: '#8f6fcb', flowers: ['#a184d6', '#c9b3f0', '#ffffff', '#f2a7c3'], fall: 'petal', fallC: ['#c4adf0', '#e3d6fb'], water: ['#a5c4dc', '#d6e6f0'] },
    garden:   { far: '#dcebc8', near: '#c2e0ac', fore: '#a2cf8b', crown: ['#93c97d', '#6aa85a', '#b9e2a4'], leaf: ['#93c97d', '#6aa85a', '#b9e2a4'], pine: '#5f9a6c', f1: '#f3b7b0', f2: '#f6dc7e', row1: '#e37f78', row2: '#e6bb3c', flowers: ['#e5484d', '#f6c453', '#ffffff', '#f28bab'], fall: 'petal', fallC: ['#ffffff', '#fde6ec'], water: ['#9fcbd8', '#cfe8ec'] },
    harvest:  { far: '#f0e2b6', near: '#e6d089', fore: '#d2b455', crown: ['#a5bf6a', '#84a252', '#c5d98f'], leaf: ['#a5bf6a', '#84a252', '#c5d98f'], pine: '#77935a', f1: '#f1d67c', f2: '#e7bd4c', row1: '#dcb54a', row2: '#c99a2e', flowers: ['#e0752f', '#ffffff', '#d6283c', '#f6c453'], fall: 'seed', fallC: ['#fff6cf', '#ffffff'], water: ['#a3cbd6', '#d3e8ea'] }
  };
  const SCENE = { listening: 'spring', reading: 'summer', chart: 'autumn', essay: 'winter', discussion: 'lavender', research: 'garden', critical: 'harvest' };
  const season = OZ || (SEASONS[opt.season] ? opt.season : SCENE[opt.scene] || 'spring'), S = OZ ? window.IELTSOz.palette(OZ) : SEASONS[season], snowy = season === 'winter';
  const accent = opt.accent || '#0e8a8f';

  /* ── small parts ── */
  const T = (x, y, k, s) => `<g transform="translate(${x} ${y})${k && k !== 1 ? ` scale(${k})` : ''}">${s}</g>`;
  const AN = (cls, d, s, extra = '') => `<g class="${cls}" style="animation-delay:${d}s${extra}">${s}</g>`;
  const trunk = c('#8a6b4c');
  const tree = (x, y, k = 1, p = S.crown) => T(x, y, k, `<ellipse cy="9" rx="13" ry="2.8" fill="${INK}" opacity=".09"/>
    <path d="M-2.2 9c.6-5 .4-9-.2-13h4.4c-.5 4-.6 8 .4 13z" fill="${trunk}"/><path d="M0 1 5-5M0 3-4-3" stroke="${trunk}" stroke-width="1.4" stroke-linecap="round"/>
    <circle cx="-7" cy="-9" r="7.5" fill="${c(p[1])}"/><circle cx="7.5" cy="-8" r="8" fill="${c(p[1])}"/><circle cy="-14" r="11.5" fill="${c(p[0])}"/><circle cx="-5.5" cy="-18" r="6" fill="${c(p[2])}" opacity=".85"/>
    <circle cx="4.5" cy="-21" r="3.4" fill="${c(p[2])}" opacity=".7"/><circle cx="-2" cy="-22" r="1.6" fill="#fff" opacity=".5"/>
    ${[[-9, -12], [3, -8], [8, -15], [-2, -6], [-6, -22], [9, -6]].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="1.1" fill="${c(p[2])}"/>`).join('')}`);
  const pine = (x, y, k = 1, col = S.pine) => T(x, y, k, `<path d="M-1.1 0h2.2v5h-2.2z" fill="${trunk}"/><path d="M0-24 6-13H3l6 7H5l6 7H-11l6-7h-4l6-7h-3z" fill="${c(col)}"/><path d="M0-24-6-13h3l-6 7h4l-6 7H0z" fill="#fff" opacity=".13"/>${snowy ? '<path d="M0-24 4-17l-2 1-2-1.5-2 1.5-2-1zM-5-11l10 0 2 3-3-1-2 1.5-2-1.5-3 1.5-3-1z" fill="#fff"/>' : ''}`);
  const cypress = (x, y, k = 1) => T(x, y, k, `<ellipse cy="1" rx="6" ry="1.6" fill="${INK}" opacity=".1"/><path d="M0-34c5 9 6 22 3 34h-6c-3-12-2-25 3-34z" fill="${c('#4f7d5b')}"/><path d="M0-34c-5 9-6 22-3 34h3z" fill="#fff" opacity=".1"/>`);
  const bush = (x, y, k = 1) => T(x, y, k, `<ellipse cy="3.5" rx="13" ry="2.2" fill="${INK}" opacity=".07"/><circle cx="-5" r="5.4" fill="${c(S.leaf[0])}"/><circle cx="3" cy="-1.5" r="6.6" fill="${c(S.leaf[1])}"/><circle cx="9" cy="1" r="4.4" fill="${c(S.leaf[0])}"/><circle cx="1" cy="-4" r="2.2" fill="${c(S.leaf[2])}"/>`);
  const flower = (x, y, col, k = 1) => T(x, y, k, `<path d="M0 0c.4-3 .2-5.6 0-8" stroke="${c('#7fa36a')}" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M0-3.4c1.8-.4 2.8-1.4 3.2-2.8" stroke="${c('#7fa36a')}" stroke-width="1" fill="none" stroke-linecap="round"/>
    ${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-11.2" rx="1.7" ry="2.5" fill="${col}" transform="rotate(${a} 0 -8.6)"/>`).join('')}<circle cy="-8.6" r="1.5" fill="#ffe9a6"/>`);
  const tuft = (x, y, col = S.fore) => `<path d="M${x} ${y}c-1-4-3-7-3-9m3 9c1-4 1-8 2-10m-2 10c2-3 4-5 6-6" stroke="${c(mix(col, '#3f6b3a', .28))}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
  const cloud = (x, y, k, d, dur) => AN('rm-cloud', d, T(x, y, k, `<path d="M-34 6a11 11 0 0 1 9-15 17 17 0 0 1 31-6 13 13 0 0 1 22 6 10 10 0 0 1 6 15z" fill="${night ? '#33407a' : c('#ffffff')}" opacity="${night ? .75 : .96}"/>
    <path d="M-30 6c8-4 20-3 28 0 9-4 22-4 32 0" stroke="${night ? '#27326a' : c('#e7dcd0')}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/><path d="M-22-6a12 12 0 0 1 12-9" stroke="#fff" stroke-opacity="${night ? .2 : .8}" stroke-width="2" fill="none" stroke-linecap="round"/>`), `;animation-duration:${dur}s`);
  const bird = (x, y, k, d) => AN('rm-bird', d, T(x, y, k, `<path d="M-7 0q3.5-4.4 7 0q3.5-4.4 7 0" stroke="${c('#5d6e85')}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`));
  const sheep = (x, y, k = 1, f = 1, nib = false) => T(x, y, k, `<g transform="scale(${f} 1)"><ellipse cy="7" rx="9" ry="1.8" fill="${INK}" opacity=".09"/><path d="M-4 3v4M3 3v4" stroke="#3d4a52" stroke-width="1.6" stroke-linecap="round"/><circle cx="-5" cy="-1" r="3.6" fill="${c('#fffdf8')}"/><circle cx="0" cy="-2.4" r="4.4" fill="${c('#fffdf8')}"/><circle cx="4.6" cy="-.6" r="3.6" fill="${c('#fffdf8')}"/><circle cx="-1" cy="1.6" r="3.6" fill="${c('#f3ecde')}"/><g class="${nib ? 'rm-nibble' : ''}"><ellipse cx="8.6" cy="-2.4" rx="2.6" ry="2.2" fill="#3d4a52"/><circle cx="9.4" cy="-3" r=".5" fill="#fff"/><path d="M7-4.4l-1.4-1.2" stroke="#3d4a52" stroke-width="1.2" stroke-linecap="round"/></g></g>`);
  const lit = night ? '#ffd778' : phase === 'dusk' ? '#ffe2a0' : c('#a9d0d8');   // a window

  const CITY = OZ ? window.IELTSOz.paint(OZ, { c, mix, T, AN, INK, U, accent, tree, bush, flower, tuft, phase, SKY }) : null;
  if (CITY && !opt.balloon) opt = { ...opt, balloon: CITY.balloon };

  /* ── the road: a smooth line through the stops, sampled so that flowers can follow it ── */
  const pts = stops.map((_, i) => { const k = N > 1 ? i / (N - 1) : opt.single === 'end' ? 1 : 0; return [Math.round(140 + 765 * k), Math.round(216 - 84 * k + (i % 2 ? -9 : 8))]; });
  const lead = N === 1 && opt.single === 'end' ? [[-30, 254], [70, 240], [250, 226], [430, 196], [600, 182], [770, 148]] : [[-30, pts[0][1] + 34], [50, pts[0][1] + 22]];
  const line = [...lead, ...pts];
  const samples = [], at = [];   // at[i] = index in samples of stop i
  for (let i = 0; i < line.length - 1; i++) {
    const p0 = line[i - 1] || line[i], p1 = line[i], p2 = line[i + 1], p3 = line[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    for (let s = 0; s < 20; s++) { const t = s / 20, u = 1 - t;
      samples.push([u * u * u * p1[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p2[0], u * u * u * p1[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p2[1]]); }
    if (i + 1 >= lead.length) at[i + 1 - lead.length] = samples.length;   // the stop at the end of this piece
  }
  samples.push(line[line.length - 1].slice()); at[N - 1] = samples.length - 1;
  const poly = a => a.map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)).join('');
  const road = poly(samples);
  const stateOf = w => w.st || 'next';
  const nowI = stops.findIndex(w => stateOf(w) === 'now'), allDone = N > 0 && stops.every(w => stateOf(w) === 'past');
  const walkedTo = allDone ? samples.length - 1 : nowI >= 0 ? at[nowI] : stops.some(w => stateOf(w) === 'past') ? at[stops.map(stateOf).lastIndexOf('past')] : -1;
  /* flowers along the walked verge, alternating sides, clear of the stops */
  const blooms = []; let dist = 0, side = 1, nb = 0;
  for (let j = 1; j <= walkedTo && nb < 96; j++) { const [x, y] = samples[j], [px, py] = samples[j - 1]; dist += Math.hypot(x - px, y - py);
    if (dist < 13 || x < 6) continue; dist = 0; side = -side;
    if (pts.some(([sx, sy]) => Math.hypot(sx - x, sy - y) < 29)) continue;
    const L = Math.hypot(x - px, y - py) || 1, nx = -(y - py) / L, ny = (x - px) / L, off = 14.5 + (nb % 3) * 1.6;
    blooms.push(`<g class="rm-bloom" style="animation-delay:${(nb * 22 + 250)}ms">${flower(+(x + nx * off * side).toFixed(1), +(y + ny * off * side + 4).toFixed(1), S.flowers[nb % S.flowers.length], .74 + (nb % 4) * .07)}</g>`); nb++; }

  /* the bridge and the river, between the two middle stops */
  const m = Math.max(0, Math.floor((N - 1) / 2)), has2 = !!pts[m + 1];
  const [bx, by] = has2 ? [(pts[m][0] + pts[m + 1][0]) / 2, (pts[m][1] + pts[m + 1][1]) / 2] : [522, 174];
  const ang = has2 ? Math.atan2(pts[m + 1][1] - pts[m][1], pts[m + 1][0] - pts[m][0]) * 180 / Math.PI : -6;
  const river = `M${bx + 30} ${by - 60}C${bx + 14} ${by - 34} ${bx + 4} ${by - 14} ${bx} ${by}S${bx + 30} ${by + 56} ${bx + 70} ${by + 80}S${bx + 110} ${by + 100} ${bx + 132} ${by + 108}`;
  const rail = s => `<path d="M-19 ${s}Q0 ${s + (s < 0 ? -3 : 3)} 19 ${s}" stroke="${trunk}" stroke-width="1.9" fill="none" stroke-linecap="round"/>${[-16, -8, 0, 8, 16].map(px => `<path d="M${px} ${s}v${s < 0 ? 4 : -4}" stroke="${trunk}" stroke-width="1.4"/>`).join('')}`;
  const lx = bx + 104, ly = by + 112;   // the lake
  const WM = [852, 358], WK = 1.25, wy = WM[1] - 37 * WK;   // the windmill in the near meadow, and the hub of its sails

  /* ── labels (as before: they alternate below / above so neighbours never collide) ── */
  const up = i => i % 2 === 1 && i < N - 1;
  const lab = (w, i) => { const y = pts[i][1], now = stateOf(w) === 'now'; if (opt.bare && !now) return '';
    const txt = now ? (opt.bare ? (opt.nowText || 'You are here') : (opt.nowText || 'You are here') + ' · ' + w.label) : w.label, wd = Math.round(txt.length * (now ? 6.3 : 6.5) + (now ? 34 : 20)), ty = y + (up(i) ? -34 : 43);
    const x = Math.max(wd / 2 + 8, Math.min(W - wd / 2 - 8, pts[i][0] + (i === N - 1 && N > 1 ? 22 : 0)));
    return now
      ? `<g class="cm-label cm-label-now"><rect x="${x - wd / 2}" y="${ty - 14.5}" width="${wd}" height="22" rx="11" fill="${INK}"/><circle cx="${x - wd / 2 + 12}" cy="${ty - 3.5}" r="3" fill="#f0b84e"/><text x="${x + 7}" y="${ty}" text-anchor="middle" font-size="11.5" font-weight="700" font-family="Manrope, sans-serif" fill="#fff">${esc(txt)}</text></g>`
      : `<g class="cm-label"><rect x="${x - wd / 2}" y="${ty - 13}" width="${wd}" height="19" rx="9.5" fill="#fffdf6" fill-opacity=".93" stroke="${INK}" stroke-opacity=".1"/><text x="${x}" y="${ty}" text-anchor="middle" font-size="11.5" font-weight="700" font-family="Manrope, sans-serif" fill="${INK}">${esc(txt)}</text></g>`; };

  /* ── things that fall, float or fly, by season and hour ── */
  const FALL = { petal: (col) => `<path d="M0-3c2.4 1 2.6 3.6 0 5.4-2.6-1.8-2.4-4.4 0-5.4z" fill="${col}"/>`, leaf: (col) => `<path d="M0-4c3 1.4 3.2 5 0 7.6-3.2-2.6-3-6.200 0-7.600z" fill="${col}"/><path d="M0-3v6" stroke="#9c4f1f" stroke-width=".5"/>`,
    snow: () => '<circle r="1.7" fill="#fff"/>', seed: (col) => `<circle r="1.1" fill="${col}"/><path d="M0 0l-3-3M0 0l3-3M0 0v-4" stroke="${col}" stroke-width=".5" stroke-linecap="round"/>` };
  const falling = Array.from({ length: snowy ? 26 : 14 }, (_, i) => { const x = (i * 73 + 40) % 980, dur = 9 + (i * 7) % 8, sway = 26 + (i * 13) % 34;
    return `<g class="rm-fall${S.fall === 'seed' ? ' rm-rise' : ''}" style="animation-duration:${dur}s;animation-delay:${-((i * 2.3) % dur).toFixed(1)}s;--sx:${i % 2 ? sway : -sway}px">${T(x, 0, .8 + (i % 3) * .25, FALL[S.fall](S.fallC[i % 2]))}</g>`; }).join('');
  const stars = night ? Array.from({ length: 34 }, (_, i) => { const x = (i * 97 + 31) % 1000, y = 8 + (i * 53) % 118, r = .6 + (i % 4) * .28;
    return i % 3 ? `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${.45 + (i % 5) * .1}"/>` : `<path class="rm-star" style="animation-delay:${-(i * .37).toFixed(2)}s" d="M${x} ${y - 3.4}l.9 2.5 2.5.9-2.5.9-.9 2.5-.9-2.5-2.5-.9 2.5-.9z" fill="#fff6d6"/>`; }).join('') : '';
  const fireflies = night || phase === 'dusk' ? Array.from({ length: 12 }, (_, i) => `<g class="rm-fly" style="animation-duration:${6 + i % 5}s;animation-delay:${-(i * 1.1)}s"><circle cx="${60 + (i * 83) % 900}" cy="${262 + (i * 29) % 96}" r="1.7" fill="#ffe680"/><circle cx="${60 + (i * 83) % 900}" cy="${262 + (i * 29) % 96}" r="4.6" fill="#ffe680" opacity=".22"/></g>`).join('') : '';
  const butterfly = (x, y, col, d) => `<g class="rm-flit" style="animation-delay:${d}s">${T(x, y, 1, `<g class="rm-wing"><path d="M0 0c-5-6-9-3-7 1 1 3 5 2 7-1z" fill="${col}"/><path d="M0 0c5-6 9-3 7 1-1 3-5 2-7-1z" fill="${col}"/></g><path d="M0-2v5" stroke="${INK}" stroke-width=".9" stroke-linecap="round"/>`)}</g>`;
  const butterflies = !night && !snowy ? butterfly(318, 250, '#f6c453', 0) + butterfly(704, 300, S.flowers[0], -3) + butterfly(170, 318, '#ffffff', -6) : '';
  const birds = night ? '' : bird(176, 42, 1, 0) + bird(196, 53, .7, -.4) + bird(212, 40, .55, -.9) + bird(742, 34, .8, -.8) + bird(760, 43, .6, -.2);
  const walker = window.IELTSCharacter ? window.IELTSCharacter.walker(window.IELTS_GATE?.member?.gender, window.IELTS_GATE?.member?.avatar) : '';

  const peaksA = [[40, 118], [130, 100], [236, 112], [330, 96], [452, 108], [560, 90], [672, 104], [790, 92], [900, 104], [1000, 98]];
  const peaksB = [[70, 128], [168, 104], [262, 120], [384, 100], [498, 110], [610, 90], [726, 106], [846, 92], [962, 102]];
  const mA = mix(SKY[1], '#8fa3c4', night ? .2 : .32), mB = mix(SKY[1], '#6f86ad', night ? .34 : .52), mist = night ? '#6f7fb8' : '#ffffff';
  const fieldRows = (d, col, id) => `<path d="${d}" fill="${c(col)}"/><path d="${d}" fill="url(#rm${U}-${id})"/>`;

  /* ═══ the still backdrop ═══ */
  const VB = opt.view ? opt.view.join(' ') : `0 0 ${W} ${H}`, PAR = opt.view ? 'xMidYMid slice' : null;   // opt.view: show only a part of the painting, filling its box (the sign-in page)
  const farm = () => `
    ${stars}
    <circle cx="640" cy="60" r="92" fill="url(#rm${U}-glow)"/>
    ${night ? `<circle cx="640" cy="60" r="20" fill="#f4f1dc"/><circle cx="632" cy="53" r="20" fill="${SKY[0]}" opacity=".0"/><circle cx="634" cy="54" r="3.4" fill="#d9d5bb" opacity=".6"/><circle cx="646" cy="66" r="2.2" fill="#d9d5bb" opacity=".6"/><circle cx="648" cy="52" r="1.5" fill="#d9d5bb" opacity=".5"/>`
      : `<circle cx="640" cy="60" r="24" fill="${phase === 'day' ? '#fbdb8c' : '#ffc27a'}"/><circle cx="640" cy="60" r="24" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"/><circle cx="632" cy="52" r="8" fill="#fff" opacity=".4"/>`}
    <g filter="url(#rm${U}-paint)">
      <path d="M0 150${peaksA.map(([x, y], i) => `L${x} ${y}L${x + 46} ${y + 20 + (i % 3) * 5}`).join('')}V210H0Z" fill="url(#rm${U}-mA)"/>
      <rect y="118" width="${W}" height="46" fill="url(#rm${U}-mist)"/>
      <path d="M0 164${peaksB.map(([x, y], i) => `L${x} ${y}L${x + 50} ${y + 28 + (i % 3) * 6}`).join('')}L1000 132V214H0Z" fill="url(#rm${U}-mB)"/>
      ${peaksB.map(([x, y]) => `<path d="M${x - 11} ${y + 6.5}L${x} ${y}l11 6.500-3.600 3-3.600-2.400-3.800 3.600-3.600-3-3.800 1.800z" fill="${night ? '#c9d3f2' : '#fdfdfb'}"/><path d="M${x} ${y}l-13 28" stroke="#fff" stroke-opacity=".3" stroke-width="1.3"/><path d="M${x} ${y}l16 26" stroke="${INK}" stroke-opacity=".07" stroke-width="7"/>`).join('')}
      <rect y="150" width="${W}" height="54" fill="url(#rm${U}-mist)"/>
      <!-- the ridge behind the road -->
      <path d="M0 190C120 148 230 172 340 158S560 114 700 134 880 94 1000 108V${H}H0Z" fill="url(#rm${U}-far)"/>
      <path d="M0 190C120 148 230 172 340 158S560 114 700 134 880 94 1000 108" stroke="#fff" stroke-opacity="${night ? .2 : .7}" stroke-width="1.8" fill="none"/>
      ${[[34, 180, .8], [48, 177, 1], [62, 174, .7], [276, 165, .8], [290, 163, 1], [304, 162, .75], [446, 142, .85], [460, 139, 1], [474, 137, .7], [620, 129, .8], [634, 131, .65], [948, 104, .8], [962, 102, 1], [978, 104, .7]].map(([x, y, k]) => pine(x, y, k, k > .9 ? mix(S.pine, '#3b6a52', .2) : S.pine)).join('')}
      <!-- the meadow, the fields, the farm -->
      <path d="M0 262C150 240 300 270 470 250S760 220 1000 234V${H}H0Z" fill="url(#rm${U}-near)"/>
      <path d="M0 262C150 240 300 270 470 250S760 220 1000 234" stroke="#fff" stroke-opacity="${night ? .18 : .75}" stroke-width="1.8" fill="none"/>
      ${fieldRows('M150 290l130-14 40 34-150 18z', S.f1, 'rows')}${fieldRows('M330 286l120-10 30 30-128 12z', S.f2, 'rows2')}${fieldRows('M10 338l120-8 18 26-140 6z', S.f1, 'rows')}
      ${season === 'lavender' ? fieldRows('M470 312l120-6 24 28-136 10z', S.f2, 'rows') + fieldRows('M820 300l150-12 30 32-160 14z', S.f1, 'rows') : ''}
      <path d="M150 290l130-14M330 286l120-10" stroke="#fff" stroke-opacity=".55" stroke-width="1.2"/>
      <!-- the river -->
      <path d="${river}" stroke="${c(S.water[0])}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="${river}" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round" transform="translate(-3 0)"/>
      <!-- the lake -->
      <path d="M${lx} ${ly}c26-15 98-17 152-8s58 31 14 42-130 12-162 0-30-23-4-34z" fill="url(#rm${U}-lake)"/>
      <path d="M${lx} ${ly}c26-15 98-17 152-8" stroke="#fff" stroke-opacity=".7" stroke-width="1.5" fill="none"/>
      ${snowy ? `<path d="M${lx + 20} ${ly + 12}l30-4M${lx + 70} ${ly + 26}l40-5M${lx + 120} ${ly + 8}l24-2" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>` : ''}
      <!-- the cottage where the road begins -->
      ${T(60, 304, 1, `<ellipse cy="14" rx="30" ry="3.2" fill="${INK}" opacity=".1"/><path d="M-18 0h28v14h-28z" fill="${c('#fbf4e4')}"/><path d="M-18 0h28v3h-28z" fill="${INK}" opacity=".06"/><path d="M-23 1l17-14 17 14z" fill="${c(snowy ? '#f4f8fc' : '#c2562f')}"/><path d="M-23 1l17-14 4.200 3.500" fill="#fff" opacity=".2"/>
        <rect x="2" y="-13" width="4.400" height="8" fill="${c('#b5573a')}"/><rect x="1.200" y="-14.600" width="6" height="2.400" rx=".8" fill="${c('#8f432c')}"/>
        <rect x="-10" y="4" width="6" height="10" rx="1" fill="${trunk}"/><circle cx="-5.400" cy="9.400" r=".7" fill="#e3a843"/><rect x="0" y="3" width="6.400" height="5.600" rx="1" fill="${lit}"/><path d="M3.200 3v5.600M0 5.800h6.400" stroke="#fff" stroke-width=".7"/>
        <path d="M10 14V2h12v12z" fill="${c('#e6d3ae')}"/><path d="M8 3l8-7 8 7z" fill="${c(snowy ? '#e8eef5' : '#a74a2a')}"/><path d="M14 8h4v6h-4z" fill="${trunk}"/>
        <path d="M-1.600 10.400h9.200" stroke="${c('#c2562f')}" stroke-width="2.400" stroke-linecap="round"/>${[0, 2.6, 5.2].map((fx, i) => `<circle cx="${fx}" cy="9" r="1.300" fill="${S.flowers[i % 4]}"/>`).join('')}`)}
      <path d="M110 298h170M118 292v10M150 290v10M182 288v10M214 287v10M246 286v10M278 285v10" stroke="${c('#b49a76')}" stroke-width="1.4" stroke-linecap="round"/>
      <!-- the school at the end of the road -->
      ${T(930, 254, 1, `<ellipse cy="2" rx="64" ry="4.200" fill="${INK}" opacity=".1"/>
        <path d="M-56 0v-26h112V0z" fill="${c('#ead2a4')}"/><path d="M-60-26h120l-6-8H-54z" fill="${c(snowy ? '#eef3f8' : '#b7744a')}"/><path d="M-56-20h112" stroke="${c('#d9bb85')}" stroke-width="1"/>
        ${[-46, -32, -18, 18, 32, 46].map(x => `<path d="M${x - 4}-6v-11a4 4 0 0 1 8 0V-6z" fill="${night || phase === 'dusk' ? lit : c('#7d93a3')}"/><path d="M${x}-17v11" stroke="${c('#ead2a4')}" stroke-width=".8"/>`).join('')}
        <path d="M-10 0V-50h20V0z" fill="${c('#e3c792')}"/><path d="M-13-50h26l-13-16z" fill="${c(snowy ? '#eef3f8' : '#a8663f')}"/>
        <circle cy="-38" r="5.500" fill="#fffdf5" stroke="${c('#b49a76')}"/><path d="M0-38v-3.600M0-38h2.600" stroke="${INK}" stroke-width=".9" stroke-linecap="round"/>
        <path d="M-5 0v-14a5 5 0 0 1 10 0V0z" fill="${trunk}"/><path d="M-26 0h52" stroke="${c('#d9bb85')}" stroke-width="2"/>`)}
      <!-- an old windmill in the near meadow (its sails turn, in the layer above) -->
      ${T(WM[0], WM[1], WK, `<ellipse cy="1" rx="16" ry="2.6" fill="${INK}" opacity=".1"/><path d="M-9 0l3.600-34h10.800L9 0z" fill="${c('#fbf4e4')}"/><path d="M-9 0l3.600-34h3.400L-3 0z" fill="${INK}" opacity=".06"/><path d="M-7-34l7-9 7 9z" fill="${c('#b5573a')}"/><rect x="-2.500" y="-9" width="5" height="9" rx="2.500" fill="${trunk}"/><rect x="-2" y="-24" width="4" height="5" rx="1" fill="${lit}"/>`)}
      ${tree(196, 176, .95)}${tree(214, 182, .75)}${tree(414, 162, .8)}${tree(22, 236, .85)}${tree(862, 260, .9)}${tree(1000, 258, .85)}
      ${season === 'lavender' ? cypress(96, 284, 1) + cypress(108, 286, .8) + cypress(1000 - 150, 258, .9) : pine(880, 254, .8)}
      ${bush(300, 276, .8)}${bush(470, 268, .7)}${bush(128, 280, .7)}
    </g>
`;
  const back = `<svg class="rm-back" viewBox="${VB}" preserveAspectRatio="${PAR || 'none'}" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="rm${U}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SKY[0]}"/><stop offset=".55" stop-color="${SKY[1]}"/><stop offset="1" stop-color="${SKY[2]}"/></linearGradient>
      <radialGradient id="rm${U}-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${night ? '#dfe6ff' : phase === 'day' ? '#fff0b8' : '#ffd08a'}" stop-opacity="${night ? .5 : .95}"/><stop offset=".45" stop-color="${night ? '#aab8f0' : '#ffe1a6'}" stop-opacity=".32"/><stop offset="1" stop-color="#ffe1a6" stop-opacity="0"/></radialGradient>
      <linearGradient id="rm${U}-mA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mA}"/><stop offset="1" stop-color="${mix(mA, SKY[2], .55)}"/></linearGradient>
      <linearGradient id="rm${U}-mB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mB}"/><stop offset="1" stop-color="${mix(mB, SKY[2], .6)}"/></linearGradient>
      <linearGradient id="rm${U}-far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c(mix(S.far, '#ffffff', .25))}"/><stop offset="1" stop-color="${c(S.far)}"/></linearGradient>
      <linearGradient id="rm${U}-near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c(S.near)}"/><stop offset="1" stop-color="${c(S.fore)}"/></linearGradient>
      <linearGradient id="rm${U}-lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c(mix(S.water[0], SKY[1], .35))}"/><stop offset="1" stop-color="${c(S.water[1])}"/></linearGradient>
      <linearGradient id="rm${U}-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mist}" stop-opacity="0"/><stop offset=".6" stop-color="${mist}" stop-opacity="${night ? .2 : .55}"/><stop offset="1" stop-color="${mist}" stop-opacity="0"/></linearGradient>
      <pattern id="rm${U}-rows" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"><path d="M0 4h8" stroke="${c(S.row1)}" stroke-width="1.6"/></pattern>
      <pattern id="rm${U}-rows2" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><path d="M0 3.5h7" stroke="${c(S.row2)}" stroke-width="1.8"/></pattern>
      ${CITY ? CITY.defs : ''}
      <filter id="rm${U}-paint" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feTurbulence type="fractalNoise" baseFrequency=".03 .045" numOctaves="2" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4.5" xChannelSelector="R" yChannelSelector="G"/></filter>
      <filter id="rm${U}-wash" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feTurbulence type="fractalNoise" baseFrequency=".011 .02" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.5 -.62"/></filter>
      <filter id="rm${U}-grain" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="2"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .16  0 0 0 0 .22  0 0 0 .9 -.42"/></filter>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#rm${U}-sky)"/>
    ${CITY ? `${CITY.sky}${CITY.back}<g filter="url(#rm${U}-paint)">${CITY.park}</g>${CITY.fore}` : farm()}
    <rect width="${W}" height="${H}" filter="url(#rm${U}-wash)" opacity="${night ? .1 : .34}"/>
    <rect width="${W}" height="${H}" filter="url(#rm${U}-grain)" opacity="${night ? .5 : .36}"/>
  </svg>`;

  /* ═══ everything that moves, and the road ═══ */
  const front = `<svg class="course-map-svg cm-rich rm-front rm-${phase} rm-${season}" viewBox="${VB}"${PAR ? ` preserveAspectRatio="${PAR}"` : ''} role="group" aria-label="${esc(opt.aria || `Road map: ${stops.map(w => w.label).join('; ')}`)}">
    <defs>
      <linearGradient id="cm${U}-past" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(accent, '#ffffff', .12)}"/><stop offset="1" stop-color="${mix(accent, INK, .38)}"/></linearGradient>
      <linearGradient id="cm${U}-now" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8cf6c"/><stop offset="1" stop-color="#dc972b"/></linearGradient>
      <linearGradient id="cm${U}-next" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#f1e7d4"/></linearGradient>
    </defs>
    ${CITY ? CITY.front : ''}    ${night || CITY ? '' : `<g class="rm-rays" style="transform-origin:640px 60px">${Array.from({ length: 12 }, (_, i) => `<path d="M640 22v-${i % 2 ? 9 : 15}" stroke="${phase === 'day' ? '#f3c96d' : '#ffb876'}" stroke-width="2.4" stroke-linecap="round" opacity=".42" transform="rotate(${i * 30} 640 60)"/>`).join('')}</g>`}
    ${cloud(118, 52, 1, 0, 46)}${cloud(486, 34, .78, -9, 58)}${cloud(866, 30, .66, -18, 52)}${cloud(30, 104, .5, -5, 64)}
    ${CITY ? '' : birds}
    <!-- the balloon, with her name on the ribbon -->
    <g class="rm-voyage"><g class="rm-balloon">${T(opt.balloon ? opt.balloon[0] : 350, opt.balloon ? opt.balloon[1] : 46, opt.balloon ? opt.balloon[2] || .95 : .95, window.IELTSBalloon(accent, opt.name, 'rm' + U + '-rib', opt.scene))}</g></g>
    ${CITY ? '' : `
    <!-- windmill sails -->
    <g class="rm-sails" style="transform-origin:${WM[0]}px ${wy}px">${[0, 90, 180, 270].map(a => `<g transform="rotate(${a} ${WM[0]} ${wy})"><path d="M${WM[0]} ${wy}v-30" stroke="${trunk}" stroke-width="1.500"/><path d="M${WM[0] + 1.2} ${wy - 7}h8v-22h-8z" fill="${c('#fffaf0')}" stroke="${c('#c9b89a')}" stroke-width=".7"/><path d="M${WM[0] + 1.2} ${wy - 14}h8M${WM[0] + 1.2} ${wy - 21}h8M${WM[0] + 5.2} ${wy - 7}v-22" stroke="${c('#c9b89a')}" stroke-width=".6"/></g>`).join('')}</g><circle cx="${WM[0]}" cy="${wy}" r="2.600" fill="${trunk}"/>
    <!-- smoke from the chimney -->
    ${[0, -1.7, -3.4].map(d => `<circle class="rm-smoke" style="animation-delay:${d}s" cx="64" cy="288" r="3.600" fill="${night ? '#8f9bd0' : '#ffffff'}"/>`).join('')}
    <path d="${river}" stroke="#fff" stroke-opacity=".8" stroke-width="2.400" fill="none" stroke-linecap="round" stroke-dasharray="6 10" class="rm-flow"/>
    ${snowy ? '' : `<g class="rm-shimmer"><path d="M${lx + 26} ${ly + 14}h22M${lx + 68} ${ly + 23}h30M${lx + 112} ${ly + 10}h18M${lx + 50} ${ly + 31}h16" stroke="#fff" stroke-width="1.600" stroke-linecap="round" opacity=".85"/></g>
    <g class="rm-boat">${T(lx + 96, ly + 15, 1, `<path d="M-10 0h20l-4 5h-12z" fill="${trunk}"/><path d="M0-1v-16" stroke="#6b5438" stroke-width="1.200"/><path d="M1-16l9 14H1z" fill="#fffdf5"/><path d="M-1-13l-7 11h7z" fill="${accent}"/><path d="M-12 7h24" stroke="#fff" stroke-opacity=".6" stroke-linecap="round"/>`)}</g>
    <g class="rm-swim">${[0, 1, 2].map(i => T(lx + 30 - i * 9, ly + 26 + (i % 2) * 2, i ? .6 : 1, `<path d="M-5 0c0-3 3-4 6-4 2 0 3-1 3-3 0-1.800 2.600-1.800 2.600 0 0 2-1 3-1.600 3.600 1 .8 1 3.400-2 3.400z" fill="#fffdf8"/><path d="M6.600-6.600l2 .5-2 .6z" fill="#e9a23b"/><path d="M-7 1.600h12" stroke="#fff" stroke-opacity=".7" stroke-width=".8" stroke-linecap="round"/>`)).join('')}</g>`}
    ${[[lx - 2, ly + 8], [lx + 4, ly + 12], [lx + 164, ly]].map(([x, y]) => `<path d="M${x} ${y}v-10M${x + 3} ${y}v-8M${x - 3} ${y}v-7" stroke="${c('#7fa36a')}" stroke-width="1.200" stroke-linecap="round"/><rect x="${x - .9}" y="${y - 13}" width="1.800" height="5" rx=".9" fill="${trunk}"/>`).join('')}
    <!-- a washing line by the cottage, and a cat on the fence -->
    <path d="M84 299q22 7 44-1" stroke="${c('#8a6b4c')}" stroke-width=".8" fill="none"/><path d="M128 298v22" stroke="${trunk}" stroke-width="1.600" stroke-linecap="round"/>
    <g class="rm-wash" style="transform-origin:106px 302px"><path d="M91 302.500l6 1.200-.4 7-6-.8z" fill="${accent}"/><path d="M101 304.400l7 .2v8l-7-.4z" fill="#fffdf5"/><path d="M112 304.200l5.600-1.400 1 6.600-5.600 1z" fill="#f6c453"/></g>
    ${T(232, 285, 1, `<path d="M-5 2c-1-5 1-8 4-8 1-2 3-2 4 0 1.600.4 2.400 2 2 4 .6 1.600 0 3.400-1 4z" fill="${night ? '#2a2f4d' : '#3d4a52'}"/><path d="M-1.600-6l.4-2.600 1.800 1.800M2.200-6.200l1.400-2.200.8 2.600" fill="${night ? '#2a2f4d' : '#3d4a52'}"/><g class="rm-tail" style="transform-origin:-4px 1px"><path d="M-4.400 1c-3 .4-4.600 2.400-4 5" stroke="${night ? '#2a2f4d' : '#3d4a52'}" stroke-width="1.700" fill="none" stroke-linecap="round"/></g><circle cx="1" cy="-3.600" r=".45" fill="#ffe680"/><circle cx="3" cy="-3.600" r=".45" fill="#ffe680"/>`)}
    ${sheep(214, 316, 1, 1, true)}${sheep(240, 324, .9, -1)}${sheep(190, 328, .85, 1)}
    <!-- a kite over the school -->
    <g class="rm-kite"><path d="M968 244C962 214 950 196 938 180" stroke="${INK}" stroke-opacity=".4" stroke-width=".7" fill="none"/>${T(938, 180, 1, `<path d="M0-9 6 0 0 11-6 0z" fill="#f6c453"/><path d="M0-9 6 0H-6z" fill="${accent}"/><path d="M0 11c2 4-2 6 0 10" stroke="${accent}" stroke-width="1" fill="none" stroke-linecap="round"/>`)}</g>
    ${T(968, 252, 1, `<circle cy="-9" r="2.200" fill="#f0c9a0"/><path d="M-2-6.600h4l1 7h-6z" fill="${accent}"/><path d="M-1 .4v4M1 .4v4" stroke="${INK}" stroke-width="1.200" stroke-linecap="round"/><path d="M1.600-5l1.400-4" stroke="#f0c9a0" stroke-width="1.100" stroke-linecap="round"/>`)}
    `}
    <!-- the road -->
    <path d="${road}" stroke="${INK}" stroke-opacity=".1" stroke-width="25" fill="none" stroke-linecap="round" transform="translate(0 5)"/>
    <path d="${road}" stroke="${cr(snowy ? '#cfdbe8' : '#e0d0b0')}" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="${road}" stroke="${cr('#fffaf0')}" stroke-width="17" fill="none" stroke-linecap="round"/>
    <path d="${road}" stroke="${INK}" stroke-opacity=".28" stroke-width="2.200" stroke-dasharray="2 9" fill="none" stroke-linecap="round"/>
    ${walkedTo > 0 ? `<path class="rm-walked" d="${poly(samples.slice(0, walkedTo + 1))}" stroke="#eeb04a" stroke-width="3.200" fill="none" stroke-linecap="round" pathLength="1"/>` : ''}
    ${CITY ? '' : `<g transform="translate(${bx} ${by}) rotate(${ang})">${[-15, -9, -3, 3, 9, 15].map(px => `<path d="M${px}-8.500v17" stroke="${c('#c9a777')}" stroke-width="1" opacity=".7"/>`).join('')}${rail(-11.500)}${rail(11.500)}</g>`}
    ${blooms.join('')}
    <!-- the signpost where it starts -->
    <g transform="translate(64 ${pts[0][1] + 6})"><rect x="-1.600" y="-28" width="3.200" height="32" rx="1" fill="${trunk}"/><path d="M-3-39h34l6 7.500-6 7.500H-3z" fill="#fffaf0" stroke="#c9b89a" stroke-width="1.200"/><text x="14" y="-27.800" text-anchor="middle" font-size="10.500" font-style="italic" font-family="Fraunces, Georgia, serif" fill="${INK}">Start</text></g>
    ${CITY ? '' : `${tree(560, 252, .9)}${bush(620, 326, .9)}${bush(840, 322, .8)}${bush(390, 334, .75)}`}
    ${stops.map((w, i) => { const [x, y] = pts[i], st = stateOf(w), last = i === N - 1;
      return `<g class="cm-stop cm-${st}${w.go ? ' cm-link' : ''}" transform="translate(${x} ${y})"${w.go ? ` data-go="${esc(w.go)}" role="link" tabindex="0" aria-label="${esc(w.aria || w.label)}"` : ''}>
        ${st === 'now' ? '<circle class="rm-halo" r="32" fill="#f0b84e" opacity=".26"/><circle r="27" fill="none" stroke="#e3a843" stroke-opacity=".6" stroke-width="1.400" stroke-dasharray="3 5" class="rm-spin"/>' : ''}
        <title>${esc(w.label)}${w.sub ? ' — ' + esc(w.sub) : ''}</title>
        ${last ? `<path d="M2-18V-62" stroke="${INK}" stroke-opacity=".12" stroke-width="3" stroke-linecap="round"/><path d="M0-20V-64" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cy="-65" r="2.600" fill="#e3a843"/>
          <g class="rm-flag"><path d="M1.500-63h42l-7 9 7 9h-42z" fill="#d6283c"/><path d="M1.500-63h42l-7 9h-35z" fill="#fff" opacity=".18"/><text x="19.500" y="-50.800" text-anchor="middle" font-size="8.600" font-weight="800" font-family="Manrope, sans-serif" fill="#fff" letter-spacing=".04em">BAND 7</text></g>
          ${[[-16, -50, '#e3a843'], [52, -66, '#2f6db5'], [56, -40, '#13887a'], [-12, -74, '#d6283c']].map(([cx, cy, col], k) => `<path class="rm-twinkle" style="animation-delay:${-k * .7}s" d="M${cx} ${cy - 4}l1.200 2.800 2.800 1.200-2.800 1.200-1.200 2.800-1.200-2.800-2.800-1.200 2.800-1.200z" fill="${col}"/>`).join('')}` : ''}
        <ellipse cy="24" rx="18" ry="4.200" fill="${INK}" opacity=".14"/>
        <circle cy="1.600" r="22.600" fill="${INK}" opacity=".1"/><circle r="22" fill="#fffdf6"/>
        <circle class="cm-disc" r="18" fill="url(#cm${U}-${st})" stroke="${st === 'next' ? '#d9cdb6' : 'none'}" stroke-width="1.200"/>
        <path d="M-12-7a14 14 0 0 1 11-10" stroke="#fff" stroke-opacity="${st === 'next' ? '.9' : '.45'}" stroke-width="2.400" fill="none" stroke-linecap="round"/>
        ${st === 'past' ? `<path d="m-7 0 5 5 9-10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${T(15, -13, .9, [0, 72, 144, 216, 288].map(a => `<ellipse cy="-3.400" rx="2.200" ry="3.200" fill="${S.flowers[i % S.flowers.length]}" stroke="#fffdf6" stroke-width=".5" transform="rotate(${a})"/>`).join('') + '<circle r="1.900" fill="#ffe9a6"/>')}`
          : `<text y="5.500" text-anchor="middle" font-size="${String(w.n).length > 1 ? 14.5 : 16}" font-weight="800" font-family="Manrope, sans-serif" fill="${st === 'now' ? INK : '#7d8992'}">${esc(w.n)}</text>`}
        ${st === 'now' ? walker : ''}
      </g>`; }).join('')}
    ${stops.map((w, i) => lab(w, i)).join('')}
    ${CITY ? '' : `
    <!-- the near meadow: grasses and flowers in front -->
    ${tree(500, 330, 1.05)}${tree(976, 334, .95)}${tree(10, 348, .85)}
    ${[[22, 322], [300, 318], [424, 336], [470, 356], [700, 350], [780, 348], [880, 318], [930, 352], [128, 350], [600, 362], [350, 366], [840, 366], [60, 368], [250, 356]].map(([x, y], i) => snowy ? `<circle cx="${x}" cy="${y - 2}" r="1.800" fill="#d6283c"/><circle cx="${x + 3}" cy="${y}" r="1.500" fill="#d6283c"/><path d="M${x - 2} ${y + 2}c2-3 4-3 7-1" stroke="#5d8a83" stroke-width="1.200" fill="none"/>` : `<g class="rm-sway" style="animation-delay:${-(i * .6)}s">${flower(x, y, S.flowers[i % S.flowers.length], 1.05)}</g>`).join('')}
    ${[[200, 340], [256, 372], [340, 344], [520, 366], [664, 340], [742, 366], [952, 330], [590, 344], [90, 344], [410, 372], [900, 372]].map(([x, y]) => tuft(x, y)).join('')}
    `}
    ${butterflies}${CITY ? '' : fireflies}
    <g class="rm-falling">${falling}</g>
    ${CITY ? CITY.label : ''}
  </svg>`;

  return `<div class="rm rm-${phase} rm-${season}${opt.view ? ' rm-fill' : ''}" data-rm>${back}${front}</div>`;
};

/* Keeping the paintings light (road map, home town): measured, the moving parts made the browser redraw the whole
   picture on every frame, and the painted backdrop's filters were drawn again with it, so scrolling could stall.
   Once a painting is on the page:
   1. its still backdrop becomes a plain picture (an <img>), drawn once and kept;
   2. every part that moves for ever moves out into a tiny drawing of its own, laid exactly over the same place, so a
      turning windmill redraws a windmill and never the whole landscape;
   3. it rests (stops moving) while it is off screen. */
(() => {
  if (typeof document === 'undefined' || !document.addEventListener) return;
  const NS = 'http://www.w3.org/2000/svg';
  function still(svg) {   // 1. the painted backdrop as a picture
    try { const img = new Image(); img.className = svg.getAttribute('class'); img.alt = ''; img.setAttribute('aria-hidden', 'true'); img.decoding = 'async';
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
      img.onload = () => svg.replaceWith(img); } catch (e) { /* keep the drawing */ }
  }
  function islands(box, svg) {   // 2. each moving part in a drawing of its own
    const vb = svg.viewBox.baseVal; if (!vb || !vb.width) return;
    const br = box.getBoundingClientRect(), sr = svg.getBoundingClientRect(); if (!sr.width || !br.width) return false;
    const root = svg.getScreenCTM(); if (!root) return false; const inv = root.inverse();
    const moving = [...svg.querySelectorAll('*')].filter(el => { const cs = getComputedStyle(el); return cs.animationName !== 'none' && cs.animationIterationCount === 'infinite'; });
    const top = moving.filter(el => !moving.some(o => o !== el && o.contains(el)));
    const z = getComputedStyle(svg).zIndex, after = []; let n = 0;
    for (const el of top) {
      const par = el.parentNode.getScreenCTM && el.parentNode.getScreenCTM(); if (!par) continue;
      const P = inv.multiply(par), own = el.transform && el.transform.baseVal.consolidate(), M = own ? P.multiply(own.matrix) : P;
      let bb; try { bb = el.getBBox(); } catch (e) { continue; } if (!bb.width && !bb.height) continue;
      const pts = [[bb.x, bb.y], [bb.x + bb.width, bb.y], [bb.x, bb.y + bb.height], [bb.x + bb.width, bb.y + bb.height]].map(([x, y]) => [M.a * x + M.c * y + M.e, M.b * x + M.d * y + M.f]);
      const x0 = Math.min(...pts.map(p => p[0])) - 2, y0 = Math.min(...pts.map(p => p[1])) - 2, x1 = Math.max(...pts.map(p => p[0])) + 2, y1 = Math.max(...pts.map(p => p[1])) + 2;
      const isle = document.createElementNS(NS, 'svg'); isle.setAttribute('class', 'rm-isle'); isle.setAttribute('aria-hidden', 'true'); isle.setAttribute('focusable', 'false');
      isle.setAttribute('viewBox', `${x0} ${y0} ${x1 - x0} ${y1 - y0}`); isle.setAttribute('preserveAspectRatio', 'none');
      const kx = sr.width / vb.width, ky = sr.height / vb.height, L = sr.left - br.left + (x0 - vb.x) * kx, T = sr.top - br.top + (y0 - vb.y) * ky;
      isle.style.cssText = `left:${(100 * L / br.width).toFixed(3)}%;top:${(100 * T / br.height).toFixed(3)}%;width:${(100 * (x1 - x0) * kx / br.width).toFixed(3)}%;height:${(100 * (y1 - y0) * ky / br.height).toFixed(3)}%;${z !== 'auto' ? 'z-index:' + z : ''}`;
      const g = document.createElementNS(NS, 'g'); g.setAttribute('transform', `matrix(${P.a} ${P.b} ${P.c} ${P.d} ${P.e} ${P.f})`);
      /* the motion itself moves onto the little drawing as a whole, which the browser can slide without painting */
      const cs = getComputedStyle(el), o = cs.transformOrigin.split(' ').map(parseFloat), W = x1 - x0, H = y1 - y0;
      /* the pivot: for 'fill-box' it is measured from the part's own box, for 'view-box' in the picture's coordinates */
      const fill = cs.transformBox === 'fill-box', ox = fill ? (bb.width ? o[0] / bb.width : .5) : (o[0] - x0) / W, oy = fill ? (bb.height ? o[1] / bb.height : .5) : (o[1] - y0) / H;
      const sx = el.style.getPropertyValue('--sx');
      isle.style.transformOrigin = `${(100 * Math.min(1, Math.max(0, ox))).toFixed(1)}% ${(100 * Math.min(1, Math.max(0, oy))).toFixed(1)}%`;
      isle.style.animation = `${cs.animationName} ${cs.animationDuration} ${cs.animationTimingFunction} ${cs.animationDelay} ${cs.animationIterationCount} ${cs.animationDirection} ${cs.animationFillMode}`;
      if (sx) isle.style.setProperty('--sx', sx);
      el.style.animation = 'none';
      /* smaller motions inside it would be painted every frame: they rest, except her pet's hop */
      el.querySelectorAll('*').forEach(c => { const k = getComputedStyle(c); if (k.animationName !== 'none' && k.animationIterationCount === 'infinite' && !c.closest('.ch-pet-walk, .oz-keep')) c.style.animation = 'none'; });
      el.replaceWith(document.createComment('moves in its own drawing')); g.appendChild(el); isle.appendChild(g); after.push(isle); n++;
    }
    svg.after(...after); return n;
  }
  function light(box) {
    if (box.hasAttribute('data-rm-light')) return; const r = box.getBoundingClientRect(); if (!r.width) return;   // not laid out yet: next time
    box.setAttribute('data-rm-light', '');
    if (!box.classList.contains('rm-fill')) box.querySelectorAll(':scope > svg.rm-front, :scope > svg.cp-under, :scope > svg.cp-front, :scope > svg.cp-over').forEach(svg => islands(box, svg));
    /* the road map's place labels stay on top of everything that moves */
    const front = box.querySelector(':scope > svg.rm-front'), labs = front ? front.querySelectorAll('.cm-label') : [];
    if (labs.length && !box.classList.contains('rm-fill')) { const top = document.createElementNS(NS, 'svg'); top.setAttribute('class', 'rm-top'); top.setAttribute('aria-hidden', 'true');
      top.setAttribute('viewBox', front.getAttribute('viewBox')); labs.forEach(l => top.appendChild(l)); box.appendChild(top); }
    box.querySelectorAll(':scope > svg.rm-back, :scope > svg.cp-back').forEach(still);
  }
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('rm-rest', !e.isIntersecting)), { rootMargin: '80px' }) : null;
  const scan = () => document.querySelectorAll('[data-rm]').forEach(el => { if (!el.hasAttribute('data-rm-seen')) { el.setAttribute('data-rm-seen', ''); io && io.observe(el); } light(el); });
  let queued = false;
  new MutationObserver(() => { if (queued) return; queued = true; requestAnimationFrame(() => requestAnimationFrame(() => { queued = false; scan(); })); }).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('resize', () => requestAnimationFrame(scan));
  scan();
})();
