/* IELTS · the course map on the home page: an illustrated map of Australia. Each part of the course is its city from the
   Learn pages (js/oz.js): Listening in Sydney, Reading in Melbourne, Writing Task 1 in Brisbane, Writing Task 2 in Perth,
   Speaking in Adelaide, Vocabulary in Hobart, Grammar in Canberra. Every city has a round window showing its own painting
   (the same picture as its Learn page, at the same time of day), its name and state, and a ribbon with the part's name
   and progress; it opens the part (#/skill/<n>). Uluru in the middle says "Start anywhere": the parts have no order.
   Around them: the states and their names, deserts, the Great Dividing Range, the Great Barrier Reef, the Murray, roads
   and the railway, and moving life (kangaroos, emus, camels, a road train, the Indian Pacific, a plane, whales, yachts
   racing from Sydney to Hobart) with Aussie words and what they mean. Replaces js/campus.js when it is loaded. */
(function () {
  const OZ = () => window.IELTSOz;
  /* the map: longitude / latitude to the picture (viewBox 0 -64 1200 684) */
  const X = lon => 200 + (lon - 112) * 19, Y = lat => -40 + (-lat - 10) * 16.5;
  const f = v => +(+v).toFixed(1), P = ([lo, la]) => [f(X(lo)), f(Y(la))];
  /* a smooth closed (or open) line through the points */
  const smooth = (pts, closed = true) => { const p = pts.map(P), n = p.length, at = i => p[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
    let d = `M${p[0][0]} ${p[0][1]}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = at(i - 1), b = at(i), q = at(i + 1), e = at(i + 2);
      d += `C${f(b[0] + (q[0] - a[0]) / 6)} ${f(b[1] + (q[1] - a[1]) / 6)} ${f(q[0] - (e[0] - b[0]) / 6)} ${f(q[1] - (e[1] - b[1]) / 6)} ${q[0]} ${q[1]}`; }
    return d + (closed ? 'Z' : ''); };
  const poly = pts => 'M' + pts.map(P).map(p => p.join(' ')).join('L') + 'Z';
  const MAIN = [[114.1, -21.8], [113.5, -23.6], [113.6, -26.6], [114.6, -28.8], [115, -30.5], [115.7, -32], [115.6, -33.4], [115, -34.3], [116.6, -35], [117.9, -35.1], [119.9, -34], [121.9, -33.9], [123.6, -33.9], [124.2, -33], [126, -32.3], [128, -31.7], [129, -31.7], [131.1, -31.5], [132.5, -32], [133.8, -32.2], [134.2, -32.9], [135.4, -34.6], [136, -34], [137, -33.6], [137.8, -32.6], [137.9, -33.6], [137.5, -34.9], [138, -34.3], [138.5, -34.8], [138.1, -35.6], [139.3, -35.6], [139.8, -36.6], [140.6, -38], [141.6, -38.4], [143.5, -38.8], [144.4, -38.2], [144.9, -37.9], [145.1, -38.4], [146.3, -39.1], [147.6, -38], [149, -37.7], [149.9, -37.5], [150.1, -36.3], [150.5, -35.3], [151.2, -33.9], [152.5, -32.4], [153, -31], [153.6, -28.6], [153.2, -27.4], [153.1, -25.9], [152.4, -24.9], [151.1, -23.7], [150.8, -22.6], [149.4, -21.4], [148.6, -20.2], [147.1, -19.3], [146.3, -18.4], [145.9, -17], [145.3, -15.5], [144.6, -14.3], [143.6, -14], [143.4, -12.5], [142.5, -10.7], [142, -11.5], [141.6, -12.9], [141.5, -15], [141.4, -16.6], [140.8, -17.4], [139.8, -17.6], [138.2, -16.8], [137, -15.9], [135.7, -15.1], [135.9, -13.8], [136.6, -13.2], [136.9, -12.2], [136, -12], [134.9, -12], [133, -11.4], [132, -11.3], [131, -12.2], [130.8, -12.4], [130.1, -13.1], [129.6, -14.9], [128.9, -15], [128, -14.9], [127, -14], [126.2, -14.2], [125.1, -15], [124.4, -16.1], [123.6, -16.6], [122.2, -17.9], [121.6, -19], [120.2, -19.9], [118.8, -20.3], [117.2, -20.6], [116.7, -20.6], [115.5, -21.3]];
  const TAS = [[144.7, -40.7], [146, -41.1], [147, -41], [148.3, -40.9], [148.3, -42], [147.9, -43.2], [147.3, -43], [146.8, -43.6], [145.9, -43.5], [145.2, -42.2]];
  const STATES = {
    WA: [[100, -5], [129, -5], [129, -45], [100, -45]], NT: [[129, -5], [138, -5], [138, -26], [129, -26]], SA: [[129, -26], [141, -26], [141, -45], [129, -45]],
    QLD: [[138, -5], [160, -5], [160, -28.2], [153.5, -28.2], [151, -28.8], [149, -28.6], [141, -29], [141, -26], [138, -26]],
    NSW: [[141, -29], [149, -28.6], [151, -28.8], [153.5, -28.2], [160, -28.2], [160, -37.5], [149.98, -37.5], [148.2, -36.8], [147, -36.1], [144.5, -36.1], [142.8, -34.7], [141, -34]],
    VIC: [[141, -34], [142.8, -34.7], [144.5, -36.1], [147, -36.1], [148.2, -36.8], [149.98, -37.5], [150.5, -40], [141, -40]],
    ACT: [[149, -35.1], [149.25, -35.1], [149.4, -35.35], [149.15, -35.9], [148.85, -35.65], [148.95, -35.3]] };
  const LAND = { WA: '#ecd09a', NT: '#e7b07e', SA: '#eed7a6', QLD: '#d3e2a2', NSW: '#c2dca0', VIC: '#acd296', ACT: '#f4bfcc', TAS: '#9fcb8e' };
  const SNAME = { WA: ['WESTERN', 'AUSTRALIA', [121, -25.6]], NT: ['NORTHERN', 'TERRITORY', [133.6, -17.4]], SA: ['SOUTH', 'AUSTRALIA', [134.6, -28.4]], QLD: ['QUEENSLAND', '', [144.4, -23.6]],
    NSW: ['NEW SOUTH', 'WALES', [145.4, -31.9]], VIC: ['VICTORIA', '', [143.6, -36.9]], TAS: ['TASMANIA', '', [146.6, -44.4]] };
  /* where each city is, its state, its round window (centre in the picture) and the part of its painting the window shows */
  const CITIES = {
    sydney: { at: [151.21, -33.87], st: 'NSW', win: [1110, 300], crop: [70, 14, 190, 190], tag: ['r', 0] },
    melbourne: { at: [144.96, -37.81], st: 'VIC', win: [740, 518], crop: [50, 14, 190, 190], tag: ['l', 44] },
    brisbane: { at: [153.03, -27.47], st: 'QLD', win: [1110, 132], crop: [100, 14, 210, 210], tag: ['l', 0] },
    perth: { at: [115.86, -31.95], st: 'WA', win: [102, 292], crop: [240, 14, 190, 190], tag: ['r', -50] },
    adelaide: { at: [138.6, -34.93], st: 'SA', win: [540, 488], crop: [340, 14, 210, 210], tag: ['l', 16] },
    hobart: { at: [147.33, -42.88], st: 'TAS', win: [960, 518], crop: [130, 14, 210, 210], tag: ['r', 0] },
    canberra: { at: [149.13, -35.28], st: 'ACT', win: [1112, 478], crop: [390, 14, 190, 190], tag: ['r', 52] } };
  const R = 54;   // the round windows' radius

  /* the city paintings for the windows: drawn once per city and time of day, then kept as pictures */
  const PICS = new Map();
  function picture(city, art, phase) { const key = city + phase; if (PICS.has(key)) return PICS.get(key);
    let src = ''; try { const html = window.IELTSRoadmap([{ n: 1, label: '', st: 'next' }], { scene: art, city, phase, view: CITIES[city].crop, bare: true });
      const t = document.createElement('template'); t.innerHTML = html; const svg = t.content.querySelector('svg.rm-back');
      if (svg) { svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg)); } } catch (e) { /* the window stays a plain sky */ }
    PICS.set(key, src); return src; }
  function fillPictures() { const imgs = [...document.querySelectorAll('img.ozm-pic:not([src])')]; let i = 0;
    const next = () => { const img = imgs[i++]; if (!img) return; const src = picture(img.dataset.city, img.dataset.art, img.dataset.phase); if (src) { img.onload = () => img.classList.add('is-in'); img.src = src; }
      (window.requestIdleCallback || (cb => setTimeout(cb, 30)))(next); };
    next(); }

  window.IELTSCampus = function ({ parts, esc, meta }) {
    const by = art => parts.find(w => w.art === art);
    const CITY = OZ() ? OZ().CITY : {}, NAMES = OZ() ? OZ().NAMES : {}, cityArt = Object.fromEntries(Object.entries(CITY).map(([a, cty]) => [cty, a]));
    const PH = OZ() ? (OZ().forcedPhase() || OZ().phase(new Date().getHours())) : 'afternoon', NIGHT = PH === 'night', MORN = PH === 'morning';
    const ink = '#18213f';
    const T = (x, y, s, k = 1) => `<g transform="translate(${f(x)} ${f(y)})${k !== 1 ? ` scale(${k})` : ''}">${s}</g>`;
    const AN = (cls, d, s, extra = '') => `<g class="${cls}" style="animation-delay:${d}s${extra}">${s}</g>`;
    const mix = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
    const dim = col => NIGHT ? mix(col, '#1c2a66', .4) : MORN ? mix(col, '#ffb27a', .07) : col;
    const FA = window.IELTSFauna ? window.IELTSFauna({ c: dim, mix, T: (x, y, k, s) => T(x, y, s, k), INK: ink, night: NIGHT, LIT2: '#ffe9b0' }) : null;
    const SEA = NIGHT ? ['#1b2a62', '#23366f', '#2e4580'] : MORN ? ['#9fc3e6', '#b9d5ee', '#d6e6f2'] : ['#6fb0e4', '#93c6ee', '#b8dcf4'];
    const coast = smooth(MAIN), tas = smooth(TAS), land = coast + tas;
    const Pt = ll => P(ll);

    /* ── the painted map (still) ── */
    const waves = Array.from({ length: 46 }, (_, i) => { const x = (i * 137 + 40) % 1200, y = -50 + (i * 71) % 660; return `<path d="M${x} ${y}q5-3 10 0t10 0" stroke="#fff" stroke-opacity="${NIGHT ? .12 : .35}" stroke-width="1.200" fill="none" stroke-linecap="round"/>`; }).join('');
    const stateFills = Object.entries(STATES).map(([k, pts]) => `<path d="${poly(pts)}" fill="${dim(LAND[k])}" clip-path="url(#ozm-land)"/>`).join('');
    const border = (pts) => `<path d="${'M' + pts.map(P).map(p => p.join(' ')).join('L')}" stroke="#fffaf0" stroke-opacity=".9" stroke-width="1.600" stroke-dasharray="5 4" fill="none" clip-path="url(#ozm-land)"/>`;
    const borders = [[[129, -14.8], [129, -31.7]], [[129, -26], [141, -26]], [[138, -16.2], [138, -26]], [[141, -26], [141, -38.2]], [[141, -29], [149, -28.6], [151, -28.8], [153.5, -28.2]], [[141, -34], [142.8, -34.7], [144.5, -36.1], [147, -36.1], [148.2, -36.8], [149.98, -37.5]]].map(border).join('');
    const stateNames = Object.entries(SNAME).map(([k, [a, b, ll]]) => { const [x, y] = Pt(ll); return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Outfit, Manrope, sans-serif" font-size="${k === 'TAS' ? 10 : 13}" font-weight="800" letter-spacing="3" fill="${NIGHT ? '#cfd7f2' : ink}" fill-opacity="${NIGHT ? .45 : .32}">${a}${b ? `<tspan x="${x}" dy="15">${b}</tspan>` : ''}</text>`; }).join('');
    /* the Great Dividing Range: little mountains along the east */
    const RANGE = [[145.3, -16.5], [145.6, -18.6], [146.6, -20.8], [147.6, -22.6], [148.8, -24.4], [150.3, -26], [151.3, -27.6], [151.8, -29.4], [151.6, -31], [150.6, -32.4], [150.1, -33.7], [149.4, -35.6], [148.4, -36.4], [147, -36.9], [145.6, -37.3]];
    const mountains = RANGE.map((ll, i) => { const [x, y] = Pt(ll), h = 9 + (i % 3) * 3; return `<path d="M${x - 9} ${y + 4}L${x} ${y - h}L${x + 9} ${y + 4}z" fill="${dim('#8fae7c')}"/><path d="M${x} ${y - h}L${x + 9} ${y + 4}H${x + 2}z" fill="${dim('#6f9468')}"/>${i > 9 && !NIGHT ? `<path d="M${x - 2.400} ${y - h + 4}L${x} ${y - h}l2.400 4-1.200-.6z" fill="#fff"/>` : ''}`; }).join('');
    /* the deserts: soft dunes and a red heart around Uluru */
    const dunes = Array.from({ length: 40 }, (_, i) => { const lon = 118 + (i * 37 % 200) / 10, lat = -19 - (i * 53 % 120) / 10; if (lon > 139 || (lon < 124 && lat < -29)) return ''; const [x, y] = Pt([lon, lat]);
      return `<path d="M${x - 8} ${y}q4-4 8 0t8 0" stroke="${dim('#c98a52')}" stroke-opacity=".45" stroke-width="1.300" fill="none" stroke-linecap="round"/>`; }).join('');
    const spinifex = Array.from({ length: 60 }, (_, i) => { const lon = 116 + (i * 29 % 250) / 10, lat = -16 - (i * 41 % 160) / 10; if (lon > 141 || (lon > 136 && lat > -18) || lat < -31 && lon < 126) return ''; const [x, y] = Pt([lon, lat]);
      return `<path d="M${x} ${y}l-2-3M${x} ${y}v-3.400M${x} ${y}l2-3" stroke="${dim('#a3a85a')}" stroke-width=".9" stroke-linecap="round"/>`; }).join('');
    const forest = (pts) => pts.map(([lo, la], i) => { const [x, y] = Pt([lo, la]); return `<circle cx="${x}" cy="${y - 5}" r="${4.400 + (i % 2)}" fill="${dim(i % 3 ? '#5f9a58' : '#4d8a4e')}"/><path d="M${x} ${y}v-3" stroke="${dim('#6b5438')}" stroke-width="1.200"/>`; }).join('');
    const rainforest = forest([[145.3, -16.2], [145.5, -16.9], [145.1, -17.6], [145.7, -17.4], [144.9, -16.6], [145.2, -15.6]]) + forest([[152.4, -28.6], [152.8, -29.4], [152.2, -30.6], [150.6, -33.9], [150.3, -35.3], [149.6, -36.6], [148.2, -37.4], [146.4, -38.3], [145.6, -42.2], [146.4, -41.6], [147.6, -41.6]]) + forest([[116.2, -34.4], [116.8, -34.7], [115.6, -33.9]]);
    const lake = (ll, rx, ry, name) => { const [x, y] = Pt(ll); return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${NIGHT ? '#4a5a8a' : '#f6f1e4'}" stroke="${dim('#d9c9a6')}" stroke-width="1"/><ellipse cx="${x - 2}" cy="${y - 1}" rx="${rx * .5}" ry="${ry * .45}" fill="${dim('#bfe0ee')}" opacity=".7"/>`; };
    const murray = `<path d="${smooth([[148.2, -36.5], [146.8, -36], [145, -35.9], [143.4, -35.1], [142.4, -34.3], [140.9, -34.1], [139.6, -34.4], [139.3, -35.4]], false)}" stroke="${dim('#5aa0d8')}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="${smooth([[150.4, -28.6], [148.6, -29.6], [146.4, -30.4], [144.6, -31.6], [143.3, -32.8], [142.2, -33.6], [141.9, -34.1]], false)}" stroke="${dim('#6aaedf')}" stroke-width="1.400" fill="none" stroke-linecap="round"/>`;
    /* the Great Barrier Reef, out from the Queensland coast */
    const REEF = [[143.8, -12.2], [144.3, -13.6], [145.2, -14.6], [145.9, -15.8], [146.5, -17], [147.2, -18.2], [148.4, -19.2], [149.6, -20.2], [150.8, -21.2], [151.9, -22.4], [152.8, -23.6]];
    const reef = REEF.map((ll, i) => { const [x, y] = Pt(ll); return `<path d="M${x + 6} ${y - 3}c3 1 5 3 5 6" stroke="${NIGHT ? '#4fb3b8' : '#5fd0c8'}" stroke-width="3.400" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="${x + 10}" cy="${y + 4}" r="1.600" fill="${['#f28bab', '#f6c453', '#ff7a59'][i % 3]}"/>`; }).join('');
    /* roads and the railway */
    const stuart = `<path d="${smooth([[138.6, -34.9], [137.8, -32.5], [136.5, -31], [134.7, -29], [134.2, -26.4], [133.9, -23.7], [134.2, -19.6], [133.3, -16.6], [132.3, -14.5], [130.8, -12.4]], false)}" stroke="${dim('#b07a52')}" stroke-width="1.400" stroke-dasharray="4 3" fill="none"/>`;
    const eyre = `<path d="M${X(121.8)} ${Y(-31.2)}H${X(134.4)}" stroke="${dim('#b07a52')}" stroke-width="1.400" stroke-dasharray="4 3"/>`;
    const rail = `<path d="${smooth([[115.86, -31.95], [117.5, -31.4], [121.5, -30.6], [128, -30.6], [134.6, -30.6], [137.8, -32.3], [138.6, -34.9]], false)}M${X(137.8)} ${Y(-32.3)}C${X(141)} ${Y(-32)} ${X(146)} ${Y(-32.4)} ${X(151.2)} ${Y(-33.87)}" stroke="${dim('#59606e')}" stroke-width="2" fill="none"/>
      <path d="M${X(121.5)} ${Y(-30.6)}H${X(134.6)}" stroke="${dim('#59606e')}" stroke-width="5" stroke-dasharray="1 4" fill="none"/>`;
    const smallIsland = (ll, rx, ry, rot = 0) => { const [x, y] = Pt(ll); return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="${dim('#b8d69a')}" stroke="#fffaf0" stroke-width="1.400"/>`; };
    const islands = smallIsland([137.2, -35.8], 10, 3.400, -6) + smallIsland([153.15, -25.2], 2.200, 7, 18) + smallIsland([130.9, -11.5], 9, 3, -8) + smallIsland([136.6, -14], 3.600, 3.400) + smallIsland([115.5, -32], 1.600, 1) + smallIsland([148.9, -20.3], 1.800, 1.400) + smallIsland([144, -40], 2.400, 3.400);
    /* small names: places worth knowing */
    const PLACES = [['Darwin', [130.84, -12.46], 1], ['Cairns', [145.77, -16.92], 1], ['Alice Springs', [133.88, -23.7], 1], ['Broome', [122.24, -17.96], 1], ['Gold Coast', [153.4, -28], 1], ['Kakadu', [132.8, -14.4], 0], ['Daintree', [145.4, -16.2], 0],
      ['Great Sandy Desert', [124.5, -20.5], 0], ['Gibson Desert', [124.5, -24.2], 0], ['Simpson Desert', [137, -25.4], 0], ['Nullarbor Plain', [128.6, -29.8], 0], ['the Kimberley', [126, -16.6], 0], ['Lake Eyre', [137.3, -28.4], 0], ['Murray River', [142.5, -34.9], 0],
      ['Kangaroo Island', [137.2, -36.4], 0], ['Twelve Apostles', [143.1, -39.4], 0], ['Shark Bay', [113.2, -25.4], 0], ['Rottnest Island', [115.3, -32.4], 0], ['Whitsundays', [149.2, -20.9], 0], ["K'gari", [153.15, -24.2], 0]];
    const placeNames = PLACES.map(([n, ll, town]) => { const [x, y] = Pt(ll), left = ['Rottnest Island', 'Shark Bay', 'Twelve Apostles', 'Darwin'].includes(n), below = n === 'Alice Springs', dx = left ? -5 : 5;
      return `${town ? `<circle cx="${x}" cy="${y}" r="2.400" fill="${NIGHT ? '#ffd778' : '#fffaf0'}" stroke="${ink}" stroke-width="1"/>${NIGHT ? `<circle cx="${x}" cy="${y}" r="7" fill="#ffd778" opacity=".25"/>` : ''}` : ''}
        <text x="${x + (town && !below ? dx : 0)}" y="${y + (below ? 13 : town ? 3.400 : 0)}" text-anchor="${town && !below ? (left ? 'end' : 'start') : 'middle'}" font-family="${town ? 'Manrope, sans-serif' : 'Fraunces, Georgia, serif'}" font-size="${town ? 9 : 8.600}" font-weight="${town ? 800 : 500}" ${town ? '' : 'font-style="italic"'} fill="${NIGHT ? '#e3e9ff' : ink}" fill-opacity="${town ? .75 : .55}" stroke="${NIGHT ? '#1c2a66' : '#fffaf0'}" stroke-width="2.400" stroke-opacity=".55" paint-order="stroke">${n}</text>`; }).join('');
    const sea = (x, y, t, k = 12) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="${k}" letter-spacing="2" fill="${NIGHT ? '#cfe0ff' : '#2d5d8a'}" fill-opacity="${NIGHT ? .45 : .55}">${t}</text>`;
    const seas = sea(170, 470, 'Indian Ocean', 16) + sea(430, -30, 'Timor Sea') + sea(650, -50, 'Arafura Sea') + sea(905, 30, 'Coral Sea', 14) + sea(1000, 432, 'Tasman Sea', 13) + sea(330, 600, 'Southern Ocean', 16) + sea(560, 348, 'Great Australian Bight', 10) + sea(870, 465, 'Bass Strait', 8.600)
      + `<text x="${X(150.4) + 18}" y="${Y(-18.6)}" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="9" fill="${NIGHT ? '#bff0ec' : '#1f7f7a'}" fill-opacity=".8" transform="rotate(48 ${X(150.4) + 18} ${Y(-18.6)})">Great Barrier Reef</text>`;
    /* a compass rose */
    const compass = T(56, 560, `<circle r="26" fill="#fffaf0" fill-opacity=".55" stroke="${ink}" stroke-opacity=".25"/><path d="M0-24 5 0 0 24-5 0z" fill="${ink}" fill-opacity=".75"/><path d="M-24 0 0 5 24 0 0-5z" fill="${ink}" fill-opacity=".35"/><path d="M0-24 5 0H-5z" fill="#d6283c"/><circle r="2.400" fill="#fffaf0"/>
      <text y="-30" text-anchor="middle" font-family="Outfit, Manrope, sans-serif" font-size="10" font-weight="800" fill="${ink}" fill-opacity=".7">N</text>`);
    const back = `<svg class="cp-back" viewBox="0 -64 1200 684" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ozm-sea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${SEA[0]}"/><stop offset=".55" stop-color="${SEA[1]}"/><stop offset="1" stop-color="${SEA[2]}"/></linearGradient>
        <radialGradient id="ozm-red" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${dim('#d9784a')}" stop-opacity=".55"/><stop offset=".6" stop-color="${dim('#e09460')}" stop-opacity=".25"/><stop offset="1" stop-color="#e09460" stop-opacity="0"/></radialGradient>
        <clipPath id="ozm-land"><path d="${land}"/></clipPath>
        <filter id="ozm-paint" filterUnits="userSpaceOnUse" x="0" y="-64" width="1200" height="684"><feTurbulence type="fractalNoise" baseFrequency=".02 .03" numOctaves="2" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>
        <filter id="ozm-grain" filterUnits="userSpaceOnUse" x="0" y="-64" width="1200" height="684"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .16  0 0 0 0 .22  0 0 0 .9 -.42"/></filter>
        <filter id="ozm-wash" filterUnits="userSpaceOnUse" x="0" y="-64" width="1200" height="684"><feTurbulence type="fractalNoise" baseFrequency=".009 .016" numOctaves="3" seed="3"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.5 -.62"/></filter>
      </defs>
      <rect y="-64" width="1200" height="684" fill="url(#ozm-sea)"/>${waves}
      <g filter="url(#ozm-paint)">
        <path d="${land}" fill="none" stroke="${NIGHT ? '#33508f' : '#cfe8f6'}" stroke-width="16" stroke-linejoin="round" opacity=".8"/><path d="${land}" fill="none" stroke="${NIGHT ? '#3d5d9e' : '#e6f4fa'}" stroke-width="7" stroke-linejoin="round"/>
        ${reef}${islands}
        <path d="${land}" fill="${dim('#e6cf98')}"/>${stateFills}<path d="${tas}" fill="${dim(LAND.TAS)}"/>
        <ellipse cx="${X(132)}" cy="${Y(-24.6)}" rx="190" ry="120" fill="url(#ozm-red)" clip-path="url(#ozm-land)"/>
        ${dunes}${spinifex}${lake([137.3, -28.4], 14, 7)}${lake([136.2, -31], 7, 3.400)}${lake([139.6, -29.4], 4, 2.600)}${murray}${mountains}${rainforest}
        <path d="${land}" fill="none" stroke="#fffaf0" stroke-width="2.400" stroke-linejoin="round"/>${borders}
      </g>
      ${stateNames}${seas}${stuart}${eyre}${rail}${placeNames}${compass}
      
      <rect y="-64" width="1200" height="684" filter="url(#ozm-wash)" opacity="${NIGHT ? .1 : .28}"/><rect y="-64" width="1200" height="684" filter="url(#ozm-grain)" opacity="${NIGHT ? .45 : .3}"/>
    </svg>`;

    /* ── speech bubbles in Australian English, with the meaning underneath ── */
    const bubble = (x, y, txt, mean, d = 0) => { const w = Math.max(txt.length * 6, (mean || '').length * 4.300) + 16, h = mean ? 24 : 15;
      return AN('rm-balloon ozm-bub', d, `<path d="M${f(x - w / 2)} ${y - h}h${f(w)}v${h}h-${f(w / 2 - 6)}l-5 6-1-6H${f(x - w / 2)}z" fill="#fffdf6" stroke="${ink}" stroke-opacity=".25" stroke-width=".8" stroke-linejoin="round"/><text x="${x}" y="${y - h + 10.600}" text-anchor="middle" font-size="9.600" font-family="Fraunces, Georgia, serif" font-style="italic" font-weight="600" fill="${ink}">${txt}</text>${mean ? `<text x="${x}" y="${y - 4.400}" text-anchor="middle" font-size="7.200" font-family="Manrope, sans-serif" font-weight="700" fill="${ink}" fill-opacity=".62">${mean}</text>` : ''}`, ';animation-duration:6s'); };

    /* ── life on the map ── */
    const at = (lo, la) => Pt([lo, la]);
    const camel = (x, y, k = 1) => T(x, y, `<ellipse cy=".6" rx="9" ry="1.400" fill="${ink}" opacity=".12"/><g class="oz-keep oz-legs"><path class="oz-leg1" d="M-5-8v8M4-8v8" stroke="${dim('#b48a5a')}" stroke-width="1.600" stroke-linecap="round"/><path class="oz-leg2" d="M-3-8v8M6-8v8" stroke="${dim('#9a7448')}" stroke-width="1.500" stroke-linecap="round"/></g>
      <path d="M-8-8c-1-4 2-6 4-6 1-3 3-4 5-2 2-1 4 0 5 2l2 1c0 3-2 5-5 5h-9c-1 0-2 0-2 0z" fill="${dim('#c79a64')}"/><path d="M7-10c2-2 2-6 3-8 1-1 3-1 4 0l1 2-2 .6c-1 2-2 5-4 7z" fill="${dim('#c79a64')}"/><circle cx="13.600" cy="-17" r=".5" fill="#222"/>
      <path d="M-8-9c-2 0-3 2-3 4" stroke="${dim('#a07a4a')}" stroke-width="1" fill="none"/><path d="M-5-14c2 1 4 1 6 0" stroke="${dim('#e0b884')}" stroke-width=".8" fill="none"/>`, k);
    const croc = (x, y) => T(x, y, `<path d="M-16 0c4-3 10-4 16-3 4 0 8 1 12 2l4 .4c-1 1.400-3 2-6 2H-12c-2 0-3-.6-4-1.400z" fill="${dim('#5f7a46')}"/>${Array.from({ length: 7 }, (_, i) => `<path d="M${-10 + i * 3} -2.600l1.400-1.600 1.400 1.600" fill="${dim('#4a6236')}"/>`).join('')}
      <path d="M8-1.400l8 .6M9 .6l7-.2" stroke="#fffaf0" stroke-width=".5" stroke-dasharray=".8 .8"/><circle cx="7" cy="-3.400" r="1.400" fill="${dim('#5f7a46')}"/><circle cx="7.300" cy="-3.600" r=".6" fill="#f6c453"/>
      <path d="M-16 0c-3 0-6 1-8 2" stroke="${dim('#5f7a46')}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-22 4q22 3 44 0" stroke="#fff" stroke-opacity=".5" fill="none"/>`);
    const sign = (x, y, l1, l2, col = '#f6c453') => T(x, y, `<path d="M0 0v-16" stroke="#6b4f36" stroke-width="1.400"/><rect x="-17" y="-34" width="34" height="19" rx="2.400" fill="${col}" stroke="#1f2233" stroke-width=".8"/><text y="-26.400" text-anchor="middle" font-size="5.400" font-family="Manrope, sans-serif" font-weight="800" fill="#1f2233">${l1}</text><text y="-19.600" text-anchor="middle" font-size="5.400" font-family="Manrope, sans-serif" font-weight="800" fill="#1f2233">${l2}</text>`);
    const gumTree = (x, y, k = 1) => T(x, y, `<path d="M-1.500 0c.6-6 .4-11-2-15M1 0c.6-6 2-11 5-14" stroke="${dim('#e9e2d2')}" stroke-width="2.400" fill="none" stroke-linecap="round"/>${[[-6, -18, 7], [5, -19, 7.600], [0, -24, 6.400], [-9, -13, 5], [9, -13, 5]].map(([cx, cy, r], i) => `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * .7}" fill="${dim(['#8fae7f', '#6f9468', '#b4cda3'][i % 3])}"/>`).join('')}`, k);
    const windmill = (x, y) => `${T(x, y, `<path d="M-4 0 0-26 4 0M-2.600-10h5.200M-1.600-18h3.200" stroke="${dim('#7d8992')}" stroke-width="1" fill="none"/><path d="M0-26h8l-2 2" stroke="${dim('#7d8992')}" stroke-width="1" fill="none"/><rect x="5" y="-7" width="8" height="7" fill="${dim('#a9b6c2')}"/>`)}${AN('rm-spin', 0, T(x, y - 27, Array.from({ length: 12 }, (_, i) => `<path d="M0 0l${f(Math.cos(i * Math.PI / 6) * 9)} ${f(Math.sin(i * Math.PI / 6) * 9)}" stroke="${dim('#c9d2dc')}" stroke-width="1.600"/>`).join('') + '<circle r="1.600" fill="#7d8992"/>'), ';animation-duration:5s')}`;
    const sheep = (x, y, k = 1) => T(x, y, `<path d="M-3 0v-2M2 0v-2" stroke="#3a3a3a" stroke-width=".9"/><ellipse cy="-4" rx="5" ry="3.400" fill="${dim('#fbf7ec')}"/>${[-3, 0, 3].map(dx => `<circle cx="${dx}" cy="-6" r="2" fill="${dim('#fbf7ec')}"/>`).join('')}<ellipse cx="5" cy="-4.600" rx="1.800" ry="1.400" fill="#3a3a3a"/>`, k);
    const cow = (x, y, k = 1) => T(x, y, `<path d="M-4 0v-3M-2 0v-3M3 0v-3M5 0v-3" stroke="${dim('#5a3a2a')}" stroke-width="1.100"/><rect x="-6" y="-8" width="12" height="5.600" rx="2.600" fill="${dim('#a5653e')}"/><path d="M-2-8c1 2 3 3 4 2" fill="${dim('#f6efe2')}"/><rect x="5" y="-9.400" width="4" height="4" rx="1.400" fill="${dim('#a5653e')}"/><path d="M5.400-9.400l-1-1.400M8.600-9.400l1-1.400" stroke="#e8dcc4" stroke-width=".7"/>`, k);
    const whale = (x, y, d) => `${T(x, y, `<path d="M-18 2c2-8 14-11 26-7 4 1.400 6 4 6 6l5-4-1 6 4 2-6 .4c-4 3-12 4-22 2-6-1-10-2-12-5.400z" fill="${NIGHT ? '#3a4a78' : '#46607e'}"/><path d="M-14 3c8 3 18 3 26 0" stroke="#dfe8ee" stroke-width="1.400" fill="none"/><circle cx="-11" cy="-1.400" r=".8" fill="#fff"/><path d="M-20 6q22 4 46 0" stroke="#fff" stroke-opacity=".55" fill="none"/>`)}
      ${AN('ozm-spout', d, T(x - 8, y - 6, `<path d="M0 0c-1-4-4-6-6-6M0 0c0-5 0-8 0-10M0 0c1-4 4-6 6-6" stroke="#fff" stroke-width="1.600" fill="none" stroke-linecap="round"/><circle cx="-6" cy="-6.600" r="1.400" fill="#fff"/><circle cy="-10.600" r="1.600" fill="#fff"/><circle cx="6" cy="-6.600" r="1.400" fill="#fff"/>`))}`;
    const turtle = (x, y) => AN('oz-glide', -3, T(x, y, `<ellipse rx="5" ry="3.600" fill="#5f8a52"/><path d="M-3-1.600h6M-3 1.400h6M0-3.400v6.800" stroke="#4a6e3e" stroke-width=".6"/><circle cx="6" r="1.800" fill="#7aa36a"/><path d="M-3-3l-2-2M3-3l2-2M-3 3l-2 2M3 3l2 2" stroke="#7aa36a" stroke-width="1.400" stroke-linecap="round"/>`), ';animation-duration:24s');
    const bigBanana = (x, y) => T(x, y, `<path d="M-8 0h16v-3h-16z" fill="${dim('#c9b9a0')}"/><path d="M-10-4c2-10 12-14 22-12-6 2-12 6-14 12z" fill="${dim('#f3d23a')}" stroke="${dim('#b8961e')}" stroke-width=".8"/><path d="M11-16l2-1" stroke="#6b4f36" stroke-width="1.400"/>`);
    const surfer = (x, y) => AN('ozm-bob', -1, T(x, y, `<path d="M-7 0h14l-2 1.600h-10z" fill="#f2994a"/><path d="M-1-1v-5M1-1v-5" stroke="#3b4a66" stroke-width="1.100"/><path d="M-1.600-6h3.200l.6-4h-4.400z" fill="#2b67d1"/><circle cy="-11.600" r="1.600" fill="#d9a57a"/><path d="M-2-9l-4 2M2-9l4-2" stroke="#d9a57a" stroke-width=".9"/><path d="M-12 3q6-6 14-4" stroke="#fff" stroke-width="1.400" fill="none" stroke-linecap="round"/>`));
    const life = `
      ${FA ? `${FA.kangaroo(...at(145.2, -30.9), 1, -1, true, '#a8865e')}${AN('oz-hop', -2, FA.kangaroo(...at(143.2, -31.4), 1.1, 1, false, '#b98a5e', { joey: 1 }))}${AN('oz-hop oz-left', -7, FA.kangaroo(...at(120.4, -27.4), 1.05, -1, false, '#c07a4e'))}${FA.kangaroo(...at(118.8, -27.9), .9, 1, true, '#c07a4e')}
        ${AN('oz-stroll', -3, FA.emu(...at(124.8, -29.2), 1), ';animation-duration:30s')}${AN('oz-stroll', -9, FA.emu(...at(125.6, -29.5), .85), ';animation-duration:30s')}
        ${FA.koala(...at(150.6, -31.6), 1.1, { branch: 1, leaf: 1 })}${AN('oz-waddle', 0, FA.penguin(...at(145.6, -38.6), 1.2))}${AN('oz-waddle', -.3, FA.penguin(...at(145.9, -38.7), 1))}
        ${FA.wombat(...at(146.4, -41.9), 1)}${AN('oz-stroll', -12, FA.echidna(...at(140.4, -35.9), 1.1), ';animation-duration:50s')}${FA.quokka(...at(116.6, -32.6), 1.1)}${FA.devil(...at(147.6, -41.6), .9)}
        ${FA.cockatoo(...at(147.8, -30.4), 1.1)}${FA.galahs(...at(139.4, -32.6), 1)}${FA.lorikeets(...at(152.6, -26.7), 1)}${FA.kookaburra(...at(148.4, -34.3), 1.1)}` : ''}
      ${gumTree(...at(150.6, -31.2), 1.2)}${gumTree(...at(147.4, -34.9), 1)}${gumTree(...at(117.2, -32.2), 1)}${gumTree(...at(140.8, -36.2), .9)}
      ${AN('oz-stroll', -5, camel(...at(126.2, -22.6), 1) + camel(...at(127.2, -22.6), .95) + camel(...at(128.2, -22.6), .9), ';animation-duration:70s')}
      ${croc(...at(132.2, -12.6))}${sign(...at(134.4, -13.2), "DON'T SWIM", 'CROCS!', '#fffaf0')}${sign(...at(141.6, -33.2), 'ROO', 'CROSSING')}
      ${windmill(...at(139.9, -27.2))}${[[143.2, -22.1], [144, -21.8], [144.6, -22.4]].map(ll => cow(...at(...ll))).join('')}${[[144.6, -34.3], [145.2, -34.6], [145.7, -34.2], [146.2, -34.7]].map(ll => sheep(...at(...ll))).join('')}
      ${bigBanana(...at(153.2, -30.3))}${surfer(X(153.4) + 14, Y(-28) + 8)}${turtle(X(149.2) + 26, Y(-20.6) + 4)}
      ${whale(1006, 214, 0)}${whale(260, 560, -2.600)}${whale(980, 22, -1.300)}
      ${AN('oz-dolphin', -1, T(170, 236, `<path d="M-10 2c4-8 12-10 18-4l3 2-3 1c-4-4-11-4-15 2z" fill="#6f8aa6"/><path d="M-1-4.600c.6-1.600 1.800-2.600 3-3-.4 1.400-.4 2.400 0 3.400z" fill="#5e7895"/>`), ';animation-duration:7s')}`;
    const bubbles = `${bubble(...at(144.2, -32.1).map((v, i) => i ? v - 32 : v), 'Strewth, it’s hot!', 'strewth = wow / really?', -1)}
      ${bubble(X(132.2), Y(-12.6) - 10, 'Crikey!', 'crikey = wow!', -2)}${bubble(X(150.6), Y(-31.6) - 22, 'No worries!', 'no worries = it’s OK', -3)}
      ${bubble(X(127.2), Y(-22.6) - 26, 'Are we there yet?', '', -4)}${bubble(X(145.8), Y(-38.7) - 18, 'Brrr!', '', -1.400)}`;

    /* ── the cities: a pin, a line to the round window, the window's frame and its ribbon ── */
    const ULURU = at(131.04, -25.34);
    const routes = Object.entries(CITIES).filter(([cty]) => by(cityArt[cty])).map(([, o]) => { const [x, y] = Pt(o.at), mx = (ULURU[0] + x) / 2, my = (ULURU[1] + y) / 2 - 40;
      return `<path d="M${ULURU[0]} ${ULURU[1] - 10}Q${f(mx)} ${f(my)} ${x} ${y}" stroke="${NIGHT ? '#ffe9b0' : '#fffaf0'}" stroke-width="2.400" stroke-dasharray="1 6" stroke-linecap="round" fill="none" opacity=".9"/>`; }).join('');
    const ABBR = { NSW: 'New South Wales', VIC: 'Victoria', QLD: 'Queensland', WA: 'Western Australia', SA: 'South Australia', TAS: 'Tasmania', ACT: 'Australian Capital Territory' };
    /* on a phone the windows would be too small to read: the map fits the screen and each pin gets a pill with the part and the city */
    const phoneTag = (px, py, o, t, nm, col) => { const sub = `${nm.toUpperCase()} · ${o.st}`, tw = Math.max(t.length * 18.500, sub.length * 14.500) + 28, [dir, oy] = o.tag || ['r', 0];
      const right = dir === 'r' && px + 14 + tw < 1196, x0 = right ? px + 14 : px - 14 - tw, cy = py - 10 + oy;
      return `<g class="ozm-tag" aria-hidden="true"><rect x="${f(x0)}" y="${f(cy - 34)}" width="${f(tw)}" height="68" rx="16" fill="${col}" stroke="#fff" stroke-width="4"/>
        <text x="${f(x0 + tw / 2)}" y="${f(cy - 3)}" text-anchor="middle" font-family="Outfit, Manrope, sans-serif" font-size="32" font-weight="800" fill="#fff">${esc(t)}</text>
        <text x="${f(x0 + tw / 2)}" y="${f(cy + 23)}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="22" font-weight="800" letter-spacing="1" fill="#fff" fill-opacity=".92">${esc(sub)}</text></g>`; };
    const places = Object.entries(CITIES).map(([cty, o]) => { const art = cityArt[cty], w = by(art); if (!w) return '';
      const [px, py] = Pt(o.at), [cx, cy] = o.win, nm = (NAMES[cty] || [cty])[0], col = w.color || '#0e8a8f', t = w.short || w.theme, sub = meta(w);
      const dx = cx - px, dy = cy - py, L = Math.hypot(dx, dy), ex = cx - dx / L * (R + 4), ey = cy - dy / L * (R + 4);
      const rw = Math.max(t.length * 8.400, (nm + ' · ' + o.st).length * 6.200, sub.length * 5) + 30;
      return `<a class="cp-place ozm-place" href="#/skill/${w.n}" aria-label="${esc(w.theme)} in ${esc(nm)}, ${esc(ABBR[o.st])}: ${esc(sub)}">
        <path class="ozm-win" d="M${px} ${py}L${f(ex)} ${f(ey)}" stroke="${col}" stroke-width="2" stroke-dasharray="4 3" opacity=".9"/>
        <g transform="translate(${px} ${py})"><circle r="9" fill="${col}" opacity=".22"/><path d="M0 0c-4-5-6-8-6-11a6 6 0 0 1 12 0c0 3-2 6-6 11z" fill="${col}" stroke="#fff" stroke-width="1.400"/><circle cy="-11" r="2.200" fill="#fff"/></g>
        <g class="cp-lift ozm-win" transform="translate(${cx} ${cy})">
          <circle r="${R + 5}" fill="${ink}" opacity=".16" transform="translate(0 4)"/><circle r="${R}" fill="transparent" stroke="#fffaf0" stroke-width="7"/><circle r="${R + 3.600}" fill="none" stroke="${col}" stroke-width="2.600"/>
          <g transform="translate(0 ${R - 6})"><path d="M${f(-rw / 2 - 8)} 4h10v30h-10l4-15z" fill="${mix(col, '#000000', .25)}"/><path d="M${f(rw / 2 + 8)} 4h-10v30h10l-4-15z" fill="${mix(col, '#000000', .25)}"/>
            <rect x="${f(-rw / 2)}" y="-4" width="${f(rw)}" height="44" rx="6" fill="${col}"/><rect x="${f(-rw / 2 + 3)}" y="-1" width="${f(rw - 6)}" height="38" rx="4" fill="none" stroke="#fff" stroke-opacity=".35" stroke-dasharray="2 3"/>
            <text y="11" text-anchor="middle" font-family="Outfit, Manrope, sans-serif" font-size="13" font-weight="800" fill="#fff">${esc(t)}</text>
            <text y="23.200" text-anchor="middle" font-family="Manrope, sans-serif" font-size="8.400" font-weight="800" letter-spacing=".5" fill="#fff" fill-opacity=".92">${esc(nm.toUpperCase())} · ${o.st}</text><text y="34" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="8.400" fill="#fff" fill-opacity=".9">${esc(sub)}</text></g>
        </g></a>`; }).join('');
    const tags = Object.entries(CITIES).map(([cty, o]) => { const w = by(cityArt[cty]); if (!w) return ''; const [px, py] = Pt(o.at);
      return `<a href="#/skill/${w.n}" tabindex="-1" aria-hidden="true">${phoneTag(px, py, o, w.short || w.theme, (NAMES[cty] || [cty])[0], w.color || '#0e8a8f')}</a>`; }).join('');
    const uluru = T(ULURU[0], ULURU[1], `<ellipse cy="2" rx="34" ry="6" fill="${ink}" opacity=".14"/><path d="M-30 2c2-10 8-17 18-19 10-2 20-1 26 4 5 4 8 9 9 15z" fill="${dim('#c8562f')}"/><path d="M-22-6c8-6 20-7 30-3M-16-12c6-2 12-2 18 0M-26-2c10-2 24-2 34 0" stroke="${dim('#a8401f')}" stroke-width="1" fill="none"/><path d="M10-14c4 3 8 8 10 14l3 2H12c0-6-1-11-2-16z" fill="${dim('#a8401f')}" opacity=".5"/>
      <g transform="translate(36 -2)"><rect x="-1.400" y="-58" width="2.800" height="58" fill="#7c5f42"/><g transform="translate(2 -50)"><path d="M0-10h66l9 10-9 10H0z" fill="${ink}"/><text x="35" y="4" text-anchor="middle" font-family="Outfit, Manrope, sans-serif" font-size="10.400" font-weight="800" letter-spacing=".6" fill="#fff">START</text></g>
        <g transform="translate(-2 -27)"><path d="M0-10h-78l-9 10 9 10H0z" fill="#d6283c"/><text x="-41" y="4" text-anchor="middle" font-family="Outfit, Manrope, sans-serif" font-size="10.400" font-weight="800" letter-spacing=".6" fill="#fff">ANYWHERE</text></g></g>
      <text y="16" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="9" fill="${ink}" fill-opacity=".7">Uluru</text>`);
    const ugday = bubble(ULURU[0] + 74, ULURU[1] - 70, 'G’day! Pick a city.', 'g’day = hello', -2.200);

    /* ── the sky: the sun or the moon and stars, clouds, the balloon with her name ── */
    const sky = NIGHT ? `${Array.from({ length: 34 }, (_, i) => { const x = (i * 97 + 31) % 1200, y = -58 + (i * 53) % 640; return i % 3 ? `<circle cx="${x}" cy="${y}" r="${.8 + (i % 3) * .4}" fill="#fff" opacity=".6"/>` : `<path class="rm-star" style="animation-delay:-${(i * .37).toFixed(2)}s" d="M${x} ${y - 4}l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#fff6d6"/>`; }).join('')}
        <circle cx="1040" cy="-8" r="70" fill="#dfe6ff" opacity=".1"/><path d="M1052-28a24 24 0 1 0 12 40 19 19 0 0 1-12-40z" fill="#f4f1dc"/>
        ${Object.values(CITIES).map(o => { const [x, y] = Pt(o.at); return `<circle cx="${x}" cy="${y}" r="16" fill="#ffd778" opacity=".22"/>`; }).join('')}`
      : `<circle cx="1040" cy="-10" r="80" fill="#ffe6a8" opacity="${MORN ? .5 : .35}"/><circle cx="1040" cy="-10" r="26" fill="${MORN ? '#ffbf78' : '#ffd88a'}"/><circle cx="1032" cy="-18" r="8" fill="#fff" opacity=".35"/>`;
    const pos = (x, y, w) => `left:${(x / 12).toFixed(2)}%;top:${((y + 64) / 6.84).toFixed(2)}%;width:${(w / 12).toFixed(2)}%`;
    const cloudF = (x, y, k, i) => `<div class="cp-f cp-cloudf" style="${pos(x - 36 * k, y - 16 * k, 72 * k)};animation-duration:${40 + i * 9}s;animation-delay:-${i * 7}s"><svg viewBox="-36 -16 72 24"><path d="M-34 6a12 12 0 0 1 12-14 18 18 0 0 1 33-5 13 13 0 0 1 21 9 9 9 0 0 1 2 10z" fill="${NIGHT ? '#39457f' : '#fff'}" fill-opacity=".92"/><path d="M-22-6a13 13 0 0 1 12-9" stroke="#fff" stroke-opacity="${NIGHT ? .2 : .9}" stroke-width="2.200" fill="none" stroke-linecap="round"/></svg></div>`;
    const who = window.IELTS_GATE?.firstName || '', BK = 1.3, RL = Math.max(84, Math.round((who.trim() ? 'for ' + who.trim().slice(0, 22) : 'your road to Band 7').length * 7.4 + 34)), BW = 30 + 6 + RL + 30;
    /* what travels a long way moves as small HTML layers (css/atelier.css "the map of Australia"), measured in cqw */
    const u = v => (v / 12).toFixed(2) + 'cqw';
    const arc = (a, b, c2, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, x = (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c2[0] + t * t * b[0], y = (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c2[1] + t * t * b[1];
      const dx = 2 * (1 - t) * (c2[0] - a[0]) + 2 * t * (b[0] - c2[0]), dy = 2 * (1 - t) * (c2[1] - a[1]) + 2 * t * (b[1] - c2[1]); return [x, y, Math.atan2(dy, dx) * 180 / Math.PI]; });
    const PERTH = Pt(CITIES.perth.at), SYD = Pt(CITIES.sydney.at), FLY = arc([PERTH[0], PERTH[1] - 30], [SYD[0] - 10, SYD[1] - 30], [610, 40]);
    const kf = (name, pts, x0, y0) => `@keyframes ${name} { ${pts.map(([x, y, a], i) => `${(i / (pts.length - 1) * 88 + 4).toFixed(1)}% { transform: translate(${u(x - x0)}, ${u(y - y0)}) rotate(${a.toFixed(0)}deg); opacity: ${i === 0 || i === pts.length - 1 ? 0 : 1}; }`).join(' ')} 0%, 100% { opacity: 0; } }`;
    const ROAD = [X(121.9), Y(-31.2)], TRAIN = [X(121.5), Y(-30.6)], YACHT = [[972, 372], [948, 432], [912, 482]];
    const style = `<style>${kf('ozmFly', FLY, FLY[0][0], FLY[0][1])}
      @keyframes ozmTruck { 0% { transform: translate(0, 0) scaleX(1); opacity: 0; } 4% { opacity: 1; } 46% { transform: translate(${u(X(134) - ROAD[0])}, 0) scaleX(1); opacity: 1; } 49% { transform: translate(${u(X(134) - ROAD[0])}, 0) scaleX(1); opacity: 0; } 51% { transform: translate(${u(X(134) - ROAD[0])}, 0) scaleX(-1); opacity: 0; } 54% { opacity: 1; } 96% { transform: translate(0, 0) scaleX(-1); opacity: 1; } 100% { transform: translate(0, 0) scaleX(-1); opacity: 0; } }
      @keyframes ozmTrain { 0% { transform: translate(0, 0); opacity: 0; } 6% { opacity: 1; } 92% { opacity: 1; } 100% { transform: translate(${u(X(134.4) - TRAIN[0])}, 0); opacity: 0; } }
      @keyframes ozmYacht { 0% { transform: translate(0, 0); opacity: 0; } 8% { opacity: 1; } 50% { transform: translate(${u(YACHT[1][0] - YACHT[0][0])}, ${u(YACHT[1][1] - YACHT[0][1])}); } 92% { opacity: 1; } 100% { transform: translate(${u(YACHT[2][0] - YACHT[0][0])}, ${u(YACHT[2][1] - YACHT[0][1])}); opacity: 0; } }
      @keyframes ozmShip { 0% { transform: translate(0, 0); opacity: 0; } 8% { opacity: 1; } 92% { opacity: 1; } 100% { transform: translate(${u(300)}, ${u(-120)}); opacity: 0; } }</style>`;
    const plane = `<div class="cp-f ozm-fly" style="${pos(FLY[0][0] - 14, FLY[0][1] - 8, 28)}"><svg viewBox="-14 -8 28 16"><path d="M-12 0c0-1.400 1.400-2 3-2h16c3 0 5 1 5 2s-2 2-5 2H-9c-1.600 0-3-.6-3-2z" fill="#fffdf6" stroke="#2b3556" stroke-width=".6"/><path d="M-1-1.600l-5-6h3l7 6zM-1 1.600l-5 6h3l7-6zM-11-1.400l-2-4h2l3 4z" fill="#d6283c"/>${[-4, -1, 2, 5].map(x => `<circle cx="${x}" cy="-.4" r=".6" fill="#7fb3e0"/>`).join('')}</svg></div>`;
    const truck = `<div class="cp-f ozm-truck" style="${pos(ROAD[0] - 22, ROAD[1] - 12, 44)}"><svg viewBox="-22 -12 44 16"><rect x="-21" y="-8" width="11" height="7" fill="#e5484d"/><rect x="-9" y="-8" width="11" height="7" fill="#f6c453"/><rect x="3" y="-8" width="11" height="7" fill="#2f9d8b"/><path d="M15-7h4l2 3v3h-6z" fill="#2b3556"/><rect x="16" y="-6" width="2.600" height="2" fill="#bfe1f2"/>${[-19, -14, -7, -2, 5, 10, 18].map(x => `<circle cx="${x}" cy="0" r="1.400" fill="#222"/>`).join('')}<path d="M-22-3c-4 0-7-1-10-3" stroke="#d9b98a" stroke-width="2" opacity=".6" fill="none"/></svg></div>`;
    const train = `<div class="cp-f ozm-train" style="${pos(TRAIN[0] - 30, TRAIN[1] - 8, 60)}"><svg viewBox="-30 -8 60 10"><rect x="18" y="-7" width="11" height="6.400" rx="1.400" fill="#c8102e"/><rect x="20" y="-5.600" width="3" height="2" fill="#bfe1f2"/>${[0, 1, 2, 3].map(i => `<rect x="${-28 + i * 11.400}" y="-6.400" width="10.600" height="5.800" rx="1" fill="#c9ced6"/><path d="M${-28 + i * 11.400} -3.600h10.600" stroke="#c8102e" stroke-width=".7"/>`).join('')}${Array.from({ length: 10 }, (_, i) => `<circle cx="${-26 + i * 5.600}" cy="0" r=".9" fill="#333"/>`).join('')}</svg></div>`;
    const yachts = [0, 1, 2].map(i => `<div class="cp-f ozm-yacht" style="${pos(YACHT[0][0] - 10 + i * 12, YACHT[0][1] - 20 + i * 8, 20)};animation-delay:-${i * 4}s"><svg viewBox="-10 -20 20 24"><path d="M-8 0h16l-3 3h-10z" fill="#fbfbf6"/><path d="M0 0v-18" stroke="#7a6a58" stroke-width=".8"/><path d="M.6-17 8-1H.6z" fill="#fffdf6"/><path d="M-.6-16c-9 2-10 10-7 15h7z" fill="${['#e5484d', '#2b67d1', '#f6c453'][i]}"/></svg></div>`).join('');
    const ship = `<div class="cp-f ozm-ship" style="${pos(60, 470, 50)}"><svg viewBox="-25 -14 50 18"><path d="M-24-2h46l-4 6h-38z" fill="#2b3556"/>${[-18, -11, -4, 3].map((x, i) => `<rect x="${x}" y="-8" width="6.400" height="6" fill="${['#e5484d', '#f6c453', '#2f9d8b', '#7a8fe8'][i]}"/>`).join('')}<rect x="11" y="-12" width="8" height="10" fill="#fffaf0"/><rect x="15" y="-14" width="2" height="3" fill="#d6283c"/></svg></div>`;
    const labelF = `<div class="cp-f ozm-route" style="${pos(530, 70, 160)}" aria-hidden="true"><svg viewBox="0 0 160 14"><text x="80" y="10" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="9" fill="${NIGHT ? '#fff' : '#2b3556'}" fill-opacity=".6">Perth to Sydney: 3,290 km</text></svg></div>`;
    const SKYF = [[150, 40, 1.1], [470, -30, .8], [760, 90, 1], [330, 420, .7], [1150, 610, .7]].map(([x, y, k], i) => cloudF(x, y, k, i)).join('')
      + (window.IELTSBalloon ? `<div class="cp-f cp-balloonf" style="${pos(150 - 30 * BK, 70 - 32 * BK, BW * BK)}"><div class="cp-bob"><svg viewBox="-30 -32 ${BW} 84" overflow="visible">${window.IELTSBalloon('#d6283c', who, 'cp-rib')}</svg></div></div>` : '');
    const MOVERS = `${style}${plane}${truck}${train}${yachts}${ship}`;

    /* the round windows' paintings, as HTML pictures between the map and the front layer */
    const pics = Object.entries(CITIES).map(([cty, o]) => { const art = cityArt[cty]; if (!by(art)) return ''; const [cx, cy] = o.win;
      return `<img class="ozm-pic" alt="" aria-hidden="true" data-city="${cty}" data-art="${art}" data-phase="${PH}" style="${pos(cx - R, cy - R, R * 2)}">`; }).join('');
    setTimeout(fillPictures, 60);

    const under = `<svg class="cp-under" viewBox="0 -64 1200 684" preserveAspectRatio="none" aria-hidden="true" focusable="false">${sky}<g pointer-events="none">${!NIGHT ? [[300, 120, 1], [322, 130, .7], [720, 400, .8], [1000, 380, .7]].map(([x, y, k], i) => `<g class="rm-bird" style="animation-delay:-${i * .4}s"><g transform="translate(${x} ${y}) scale(${k * 1.3})"><g class="oz-keep oz-flap" style="animation-delay:-${i * .13}s"><path d="M-8 .6Q-5-3.600-1 0M8 .6Q5-3.600 1 0" stroke="#6b7a95" stroke-width="1.500" fill="none" stroke-linecap="round"/></g></g></g>`).join('') : ''}</g></svg>`;
    const front = `<svg class="campus-svg cp-front ozm-front" viewBox="0 -64 1200 684" role="group" aria-label="Course map of Australia: ${esc(parts.map(w => { const cty = CITY[w.art]; return cty ? `${w.theme} in ${(NAMES[cty] || [cty])[0]}` : w.theme; }).join(', '))}. Start with any part.">
      ${routes}${life}${uluru}${places}
      ${NIGHT ? '' : ''}${bubbles}${ugday}
    </svg>`;
    return `<div class="cp-paint ozm" data-rm>${back}<div class="cp-sky" aria-hidden="true">${SKYF}</div>${under}<div class="ozm-pics" aria-hidden="true">${pics}</div>${front}<div class="cp-snow ozm-movers" aria-hidden="true">${MOVERS}</div><svg class="ozm-tags" viewBox="0 -64 1200 684" aria-hidden="true" focusable="false">${tags}</svg></div>`;
  };
})();
