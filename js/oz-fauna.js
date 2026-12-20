/* IELTS · the animals and birds of the Australian road maps (js/oz.js), drawn in detail: proper shapes, fur and feather
   shading, eyes with a catch light, so each one is easy to recognise when the picture is zoomed in.
   window.IELTSFauna(ctx) returns the drawing functions; ctx = { c, mix, T, INK, night, LIT2 }.
   Every animal stands on (x, y): y is the ground under its feet. Some of them move:
   a class on the outer group (css/atelier.css "the animals move") makes the whole animal move, and parts marked
   oz-keep (wings, legs, tails, heads) move inside it (js/roadmap.js lets those keep moving in their small drawing). */
window.IELTSFauna = function ({ c, mix, T, INK, night, LIT2 }) {
  const sh = (rx, ry = rx * .18, cy = .6) => `<ellipse cy="${cy}" rx="${rx}" ry="${ry}" fill="${INK}" opacity=".13"/>`;
  const eye = (x, y, r = .8, col = '#1b1b1f') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .38}" fill="#fff"/>`;
  const glowEye = (x, y, r = .8) => night ? `<circle cx="${x}" cy="${y}" r="${r * 1.2}" fill="${LIT2}"/><circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="${LIT2}" opacity=".2"/>` : eye(x, y, r);
  const g = (cls, s, style = '') => `<g class="${cls}"${style ? ` style="${style}"` : ''}>${s}</g>`;
  const F = {};

  /* ── birds ── */
  /* Australian white ibis ("bin chicken"): white body, bald black head, long curved black bill, black tail plumes */
  F.ibis = (x, y, k = 1, o = {}) => T(x, y, k * 1.25, `${sh(6)}
    <path d="M-1.200 0l.8-7.400M2 0l-.4-7.400" stroke="#2a2a2a" stroke-width=".9" stroke-linecap="round"/><path d="M-2.800 0h3M.6 0h3" stroke="#2a2a2a" stroke-width=".7" stroke-linecap="round"/>
    <path d="M-8.400-8.600c-1.800.4-3.400 1.800-4 3.600 1.400-.8 2.800-1 4-.8zM-7.400-7.200c-1.600 1.200-2.400 2.600-2.400 4 1-.9 2-1.500 3-1.700z" fill="#232323"/>
    <path d="M-8.400-9c0-4 4-6.200 9.200-5.700 3 .3 5.200 2 5.600 4 .3 1.600-.8 3-2.600 3.600-3 1-8.200 1-10.200-.4-1.300-.8-2-1.300-2-1.500z" fill="${c('#f5f3ed')}"/>
    <path d="M-6.400-10.400c3-1.600 7.400-1.600 10 0" stroke="${c('#d8d4c8')}" stroke-width="1" fill="none"/><path d="M-4-8c2.400.6 5 .6 7.400-.2" stroke="${c('#e2dfd5')}" stroke-width=".7" fill="none"/>
    <path d="M-1-11.200h3.400" stroke="#e39a96" stroke-width=".8" stroke-linecap="round"/>
    ${g('oz-keep oz-peck-head', `<path d="M4.400-12c1-2 1.400-4.600 1.200-7.200" stroke="${c('#f5f3ed')}" stroke-width="2.800" fill="none" stroke-linecap="round"/><path d="M5.300-17.600c0-.8.1-1.400.3-1.900" stroke="#1d1d1d" stroke-width="2.200" stroke-linecap="round"/>
      <path d="M4.500-19c.2-1.900 1.400-3 2.700-3 1.400 0 2.300 1 2.300 2.300 0 .9-.5 1.700-1.100 2.100z" fill="#1d1d1d"/>${o.chip ? '<path d="M12.600-14.600l3.400 2.400" stroke="#f3c13a" stroke-width="1.600" stroke-linecap="round"/>' : ''}
      <path d="M9-20.200c2.200 0 3.800 1.400 4.600 4.800" stroke="#1d1d1d" stroke-width=".9" fill="none" stroke-linecap="round"/>${eye(7.300, -19.800, .55, '#7a2b20')}`)}`);

  /* sulphur-crested cockatoo: white, a tall yellow crest, grey-black beak */
  F.cockatoo = (x, y, k = 1, flip = 1) => T(x, y, k * 1.3, `<g transform="scale(${flip} 1)">
    <path d="M-1 0v-2M1.200 0v-2" stroke="#6b6b6b" stroke-width=".8"/>
    <path d="M-2.400-1c-2.200-1.400-3.200-4.200-2.400-7 .8-2.800 3.600-4.200 6-3.400 2.400.8 3.400 3.600 2.600 6.400-.6 2.400-2.800 4.400-6.200 4z" fill="#fbfaf4"/>
    <path d="M-3.600-2.400c-1.200 2-2.400 3.400-3.800 4.400 1.600 0 3-.6 4.200-1.600" fill="#f0eee6"/><path d="M-3.200-6c1-.6 2.200-.8 3.400-.4" stroke="#e8e4d8" stroke-width=".7" fill="none"/>
    ${g('oz-keep oz-crest', `<path d="M.6-11.400c-1.400-1.600-1.800-3.600-1-5.600 1 1.400 1.600 3 1.800 5M1.600-11.600c-.6-2-.2-4 1.200-5.400.4 1.800.2 3.600-.6 5.200M2.600-11.200c.4-1.800 1.600-3.200 3.400-3.800-.2 1.600-1 3-2.400 4" fill="#f3c623"/>`)}
    <circle cx="1.200" cy="-9.400" r="2.900" fill="#fbfaf4"/><circle cx="2.600" cy="-9.800" r="1.100" fill="#dfe6ee" opacity=".7"/>${eye(2.400, -9.800, .55)}
    <path d="M3.600-9c1.600-.2 2.400 1 1.800 2.400-.4.8-1.200 1-1.800.6z" fill="#3a3a3a"/>
    <path d="M-3.400-.6l-2.400 3.600M-2.600-.4l-1.400 3.800" stroke="#f0eee6" stroke-width="1.400" stroke-linecap="round"/></g>`);

  /* laughing kookaburra: a big square head, a dark eye stripe, brown wings with a blue patch, a heavy bill */
  F.kookaburra = (x, y, k = 1) => T(x, y, k * 1.35, `
    <path d="M-2.200 0v1.800M1 0v1.800" stroke="${c('#6d5b48')}" stroke-width=".8"/>
    <path d="M-3.600-1c-1.200 2.600-2.400 4.600-4 6l2.200.2c1.400-1.400 2.400-3.400 3-5.400z" fill="${c('#7a5c40')}"/><path d="M-6.600 2.400l1.600.2M-6 1l1.400.2" stroke="${c('#5a4430')}" stroke-width=".5"/>
    <path d="M-3.800-.6c-.8-3.400.4-6.800 3.400-7.600 3-.8 5.200 1.200 5.200 4.200 0 2.400-1.600 4-4.200 4.200-2 .2-3.600-.2-4.400-.8z" fill="${c('#efe6d4')}"/>
    <path d="M-3.800-1c-.6-2.800.2-5.400 2-6.600l1.600 1.400c-1.200 1.400-1.600 3.400-1.200 5.600z" fill="${c('#8a6a4a')}"/><path d="M-3.200-2.400c.4-.8 1.200-1.400 2-1.600" stroke="${c('#6aa0d8')}" stroke-width="1.300" stroke-linecap="round"/>
    <path d="M-3-4.600h1.600M-3.200-3.400h1.400" stroke="${c('#5a4430')}" stroke-width=".4"/>
    ${g('oz-keep oz-laugh', `<path d="M-3.400-8.600c-.2-2.800 1.600-4.600 4.200-4.600 2.600 0 4.200 1.600 4.200 4 0 2.200-1.800 3.400-4 3.400-2.400 0-4.200-.8-4.400-2.800z" fill="${c('#f1e8d8')}"/>
      <path d="M-3.300-9.400c.4-2.400 2-3.800 4.200-3.800 1.200 0 2.200.4 2.800 1.200-1.600-.2-3.200.2-4.200 1.200-1 .9-1.800 1.400-2.800 1.400z" fill="${c('#9a7a58')}"/>
      <path d="M-3-8.600c1.400-.2 3-.2 4.200.2" stroke="${c('#5a4430')}" stroke-width="1" stroke-linecap="round"/>${eye(.4, -9, .55)}
      <path d="M3.600-9.600l5.600 1.200-5.600 1.200z" fill="${c('#3c3a33')}"/><path d="M3.600-8.400l5.400-.1-5.200 1.100z" fill="${c('#d8cfb8')}"/>`)}`);

  /* rainbow lorikeet: blue head, red-orange breast, yellow collar, green wings, orange beak */
  const lori = (dx, dy, fl) => `<g transform="translate(${dx} ${dy}) scale(${fl} 1)">
    <path d="M-1.800 0l-3.400 4.800M-1 0l-2 5" stroke="${c('#2f8f3c')}" stroke-width="1.300" stroke-linecap="round"/>
    <path d="M-.6 0c-2.200-1-3.200-3.600-2.600-6 .6-2.200 2.800-3.200 4.600-2.400 1.800.8 2.400 3 1.600 5.200z" fill="${c('#38a34a')}"/>
    <path d="M.4-1.400c-1.200-.4-1.800-2-1.400-3.400.4-1.200 1.600-1.800 2.600-1.400 1 .4 1.400 1.800.8 3.200-.4 1-1.200 1.600-2 1.600z" fill="${c('#f0662a')}"/><path d="M-.2-3.400c.6.2 1.400.2 2-.2" stroke="${c('#f6b82e')}" stroke-width=".6"/>
    <path d="M-1-6.400c1-.6 2.200-.8 3.200-.4" stroke="${c('#c7e33a')}" stroke-width="1"/>
    <circle cx=".8" cy="-8.200" r="2.200" fill="${c('#3b56c4')}"/><circle cx=".2" cy="-8.800" r="1" fill="${c('#5873e0')}" opacity=".7"/>${eye(1.400, -8.500, .45, '#c23a1e')}
    <path d="M2.700-8.400c1 .1 1.500.8 1.200 1.700l-1.400-.3z" fill="${c('#ef5a2a')}"/></g>`;
  F.lorikeets = (x, y, k = 1) => T(x, y, k * 1.3, lori(0, 0, 1) + lori(8, -1, -1));

  /* galahs: rose-pink face and breast, pale pink crown, grey back */
  const galah = (dx, dy) => `<g transform="translate(${dx} ${dy})"><path d="M-1-.2v1.400M1 0v1.200" stroke="#8e8e8e" stroke-width=".6"/>
    <path d="M-2.200-.6l-2.800 3.600M-1.400-.4l-1.600 3.800" stroke="${c('#8f9298')}" stroke-width="1.300" stroke-linecap="round"/>
    <path d="M-.4 0c-2.200-1-3.200-3.600-2.600-6 .6-2.200 2.800-3.200 4.600-2.400 1.800.8 2.400 3 1.600 5.200z" fill="${c('#a6a8ad')}"/>
    <path d="M.8-1c-1.400-.6-2-2.400-1.400-3.800.6-1.400 2-1.800 3-1.200.9.6 1 2.200.4 3.400-.4 1-1.200 1.600-2 1.600z" fill="${c('#e8798f')}"/>
    <circle cx=".8" cy="-8.200" r="2.200" fill="${c('#ec8ca1')}"/><path d="M-1-9c.6-1.600 2.200-2.400 3.400-1.600" fill="${c('#f7d0da')}"/>${eye(1.400, -8.400, .45)}
    <path d="M2.700-8.300c.9.1 1.300.7 1 1.500l-1.200-.3z" fill="${c('#efe9dc')}"/></g>`;
  F.galahs = (x, y, k = 1) => T(x, y, k * 1.3, galah(0, 0) + galah(8, -1) + galah(15, 0));
  F.galah = galah;

  /* Australian magpie: black, a white nape and wing bar, a pale bill, red-brown eye */
  F.magpie = (x, y, k = 1) => T(x, y, k * 1.35, `${sh(4)}<path d="M-1 0l.4-3M1.200 0l-.2-3" stroke="#333" stroke-width=".7"/>
    <path d="M-4.400-4.800l-3.600 2.400M-4-4l-3.200 3" stroke="${c('#1f2227')}" stroke-width="1.400" stroke-linecap="round"/>
    <path d="M-4.600-4.600c0-2 2-3.200 4.600-3.200 2.400 0 4 1 4.200 2.600.2 1.400-1.200 2.600-3.600 2.800-2.400.2-5.200-.4-5.200-2.200z" fill="${c('#1f2227')}"/>
    <path d="M-3.600-6.200c2-.8 4.600-.8 6.400.2" stroke="#f4f4f0" stroke-width="1.100" fill="none"/><path d="M-2-4.200c1.400.4 3 .4 4.200 0" stroke="#3a3e46" stroke-width=".6" fill="none"/>
    ${g('oz-keep oz-peck-head', `<path d="M2.400-7.400c.4-1.400 1.400-2.200 2.600-2.200 1.400 0 2.200 1 2.200 2 0 .8-.6 1.400-1.400 1.600z" fill="${c('#1f2227')}"/><path d="M2.600-6.800c.2-.6.6-1 1-1.200" stroke="#f4f4f0" stroke-width="1"/>${eye(5.200, -7.900, .45, '#8a3a24')}
      <path d="M6.800-8c1.400.2 2.400.6 2.800 1.200-1 .2-2 .2-2.800-.2z" fill="#d3d7de"/><path d="M8.800-6.900l.8.1" stroke="#333" stroke-width=".4"/>`)}`);

  /* Australian pelican: white, black wing feathers, a long pale-pink pouched bill */
  F.pelican = (x, y, k = 1) => T(x, y, k * 1.25, `<path d="M-9 1.200q9 2 18 0" stroke="#fff" stroke-opacity=".5" stroke-width=".8" fill="none"/>
    <path d="M-8.600-1.400c0-3 3-4.800 8-4.800 4.400 0 7.200 1.600 7.400 3.600.2 2-2.600 3.400-7.400 3.400-5 0-8-.6-8-2.200z" fill="#fbfaf6"/>
    <path d="M-8.400-2.400c3-.4 6.400-.2 9 .6-1.400 1.200-4.600 1.800-7.200 1.400-1.200-.2-1.800-1-1.800-2z" fill="#2b2b2e"/><path d="M-6-4.400c2.400-.8 5.400-.8 7.600 0" stroke="#e2e0da" stroke-width=".8" fill="none"/>
    <path d="M4.600-3.600c1-2.800 1.200-6 .4-8.600" stroke="#fbfaf6" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    <circle cx="5.600" cy="-12.600" r="2.400" fill="#fbfaf6"/><circle cx="6" cy="-13.200" r=".9" fill="#f5e2a0"/>${eye(6, -13.200, .4)}
    <path d="M7.400-13.600l9.600 3.800c.4.4 0 .9-.5.8l-9.100-2z" fill="#f3bca6"/><path d="M7.400-11.600c3 .4 6 1.200 8.800 2.200-2.600 2-6.200 2.200-8.400-.2z" fill="#f6cfbe"/>`);

  /* black swan: black, curved neck, red bill with a white band, white flight-feather tips */
  F.swan = (x, y, k = 1, col = '#1d1f26') => T(x, y, k * 1.25, `<path d="M-9 1.400q9 2 18 0" stroke="#fff" stroke-opacity=".45" stroke-width=".8" fill="none"/>
    <path d="M-8.400-.6c0-3.400 3.400-5.400 7.600-4.800 2.400.4 3.800 1.200 4.600 2.400 1.200-4.200 0-7 .8-9.400.6-1.800 3-1.800 3.400 0 .4 1.400-.8 2.400-1.200 3.600-1 2.400.2 5.400-1 8.400-1.200 1.400-5 1.800-8.600 1.400-3.400-.4-5.600-.8-5.600-1.600z" fill="${col}"/>
    <path d="M-7.200-3.400c-1.400-1.400-1.600-3.200-.6-4.200 1 1 1.400 2.400 1.400 3.800M-5.400-4.200c-.8-1.400-.6-3 .4-3.800.6 1 .8 2.400.4 3.600" fill="${col}"/><path d="M-7.400-3.200l-1.200-.4M-5.600-4l-1-.8" stroke="#fff" stroke-width=".6"/>
    <path d="M-6-2.600c2.400-1 5-1 7.400 0" stroke="#3a3d48" stroke-width=".7" fill="none"/><ellipse cx="8.800" cy="-12.400" rx="1.700" ry="1.400" fill="${col}"/>${eye(9.200, -12.400, .4, '#c23a2e')}
    <path d="M9.800-12.800l3.400 1-.2 1.200-3.600-.6z" fill="#d8403a"/><path d="M12-12.300v1.200" stroke="#fff" stroke-width=".6"/>`);

  /* little penguin: blue-grey back, white front, small flippers, pink feet */
  F.penguin = (x, y, k = 1) => T(x, y, k * 1.35, `${sh(3)}<path d="M-1.800 0h1.600M.6 0h1.600" stroke="#e7a88a" stroke-width=".9" stroke-linecap="round"/>
    <path d="M-3.200-1c-.6-3.600.2-7.200 1.600-8.800 1.400-1.400 3.400-1 4 .6.8 2.200.6 5.600-.2 8.200-1 .8-3.800 1-5.400 0z" fill="#405784"/>
    <path d="M-.6-1.200c-.8-2.400-.6-5.200.4-7 .8 1 1.600 3 1.600 5.200 0 1-.4 1.600-.8 1.800z" fill="#f6f6f0"/>
    <path d="M-3-6c-1.200 1.400-1.800 3-1.800 4.400 1-.6 1.800-1.400 2.200-2.400M2.400-6.400c1 1.200 1.600 2.600 1.600 4-1-.6-1.600-1.400-1.800-2.400" fill="#344a74"/>
    <circle cx=".4" cy="-10.400" r="2.400" fill="#405784"/><path d="M-.6-9.400c.6.6 1.600.8 2.400.4" stroke="#f6f6f0" stroke-width=".8" fill="none"/>${eye(1.200, -10.800, .45)}
    <path d="M2.600-10.600l1.800.4-1.800.6z" fill="#2a2a2a"/>`);

  /* Australian brush turkey: black, a tall flat fan tail held upright, a bare red head and a yellow wattle */
  F.turkey = (x, y, k = 1) => T(x, y, k * 1.35, `${sh(5)}<path d="M-1 0l.4-3.600M1.600 0l-.2-3.600" stroke="#5a5550" stroke-width=".9"/><path d="M-2.400 0h2.400M.4 0h2.600" stroke="#5a5550" stroke-width=".6"/>
    <path d="M-4.600-4.600c-1.600-1.600-2.200-4.200-1.400-6.400.6-1.600 2-2 2.600-1 .6 1.400.4 3.800-.2 5.800z" fill="#1d1d22"/><path d="M-5.200-6.400c0-1.400.4-3 1-4" stroke="#3a3a42" stroke-width=".5" fill="none"/>
    <path d="M-5-3.600c0-2.600 2.800-4.200 6-3.600 2.200.4 3.400 1.800 3 3.200-.4 1.400-2.400 2.200-5 2-2.400-.2-4-.6-4-1.600z" fill="#24242a"/><path d="M-3.400-5c1.600-.6 3.600-.6 5 .2" stroke="#3e3e48" stroke-width=".6" fill="none"/>
    ${g('oz-keep oz-peck-head', `<path d="M2.800-6.200c.6-1.600.8-3.200.6-4.800" stroke="#d8453a" stroke-width="1.500" fill="none" stroke-linecap="round"/><circle cx="3.800" cy="-11.400" r="1.500" fill="#d8453a"/>${eye(4.200, -11.700, .35)}
      <path d="M5-11.400l1.300.4-1.300.4z" fill="#3a3a3a"/><path d="M2.800-7.400c.2 1.400.8 2.400 1.800 2.600.6-.8.4-2-.4-2.800z" fill="#f3c13a"/>`)}`);

  /* silver gull: white, grey back, red bill and legs */
  F.gull = (x, y, k = 1, o = {}) => T(x, y, k * 1.3, `${sh(3)}<path d="M-1 0v-2.400M1 0v-2.400" stroke="#e0472f" stroke-width=".6"/>
    <path d="M-3.800-3.400c0-1.600 1.800-2.600 4-2.400 2 .2 3.200 1.200 3 2.400-.2 1-1.600 1.600-3.600 1.600-2 0-3.400-.6-3.400-1.600z" fill="#fbfbf6"/>
    <path d="M-3.600-3.800c1.600-1.400 4-1.600 5.400-.6-1.600.8-3.800 1.200-5.400.6zM-4.400-3.400l-1.800-.8 1.800 1.400" fill="#a8b2c0"/><path d="M-5.600-4.200l1.200.6" stroke="#222" stroke-width=".7"/>
    <circle cx="2.800" cy="-5.400" r="1.600" fill="#fbfbf6"/>${eye(3.300, -5.700, .35)}<path d="M4.200-5.400l1.800.4-1.800.5z" fill="#e0472f"/>${o.chip ? '<path d="M5.400-5l4 1.600" stroke="#f3c13a" stroke-width="1.300" stroke-linecap="round"/>' : ''}`);

  /* emu: a tall shaggy brown body, long neck, small blue-grey head */
  F.emu = (x, y, k = 1, o = {}) => T(x, y, k, `${sh(8)}
    ${g('oz-keep oz-legs', `<path class="oz-leg1" d="M-1 0l1.400-9" stroke="${c('#6b5a48')}" stroke-width="1.300" stroke-linecap="round"/><path class="oz-leg2" d="M3 0l-1-9" stroke="${c('#5a4a3a')}" stroke-width="1.300" stroke-linecap="round"/>`)}
    <path d="M-3 0h3M1.800 0h3" stroke="${c('#5a4a3a')}" stroke-width=".8"/>
    <path d="M-9-11c0-4.400 3.600-7.400 8.400-7.400 4.400 0 7.600 2.600 7.600 6.200 0 3-2.600 4.600-7.600 4.600-5 0-8.400-.6-8.400-3.400z" fill="${c('#5e4b3a')}"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${-7 + i * 1.600} ${-9.600 + (i % 2)}l${-.6 + (i % 3) * .3} 2.400" stroke="${c(i % 2 ? '#4a3a2c' : '#7a6450')}" stroke-width=".7" stroke-linecap="round"/>`).join('')}
    <path d="M4.600-15.400c1.600-3.400 1.800-8.600 1-12.800" stroke="${c('#6b5a48')}" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M5.200-21c.4-2 .4-4.400 0-6.400" stroke="${c('#8fa3b8')}" stroke-width="1.400" fill="none"/>
    <ellipse cx="6.600" cy="-29.400" rx="2.400" ry="2" fill="${c('#6b5a48')}"/>${eye(7.300, -29.800, .45, '#7a3a1e')}<path d="M8.600-29.400l2.600.6-2.600.6z" fill="${c('#3a3330')}"/>
    ${o.hat ? '<path d="M3.600-32h7l-1.400-3.400h-4.200z" fill="#e8c46a"/><path d="M2.600-32h9" stroke="#c9a24a" stroke-width="1"/><path d="M4.600-33.400h5" stroke="#d6283c" stroke-width=".7"/>' : ''}`);

  /* ── animals ── */
  /* eastern grey kangaroo: long ears, a fine snout, small forearms, big hind legs and feet, a thick tail */
  F.kangaroo = (x, y, k = 1, fl = 1, graze = false, col = '#b98a5e', o = {}) => { const dk = c(mix(col, '#5a3e28', .35)), lt = c(mix(col, '#fff6e6', .45)), cl = c(col);
    const upper = `<path d="M-5.800-1.200C-8.400-4.600-7.400-9.800-3.800-13.200-2-15 .4-16.800 2.800-17.200c1.600-.2 2.200 1.200 1.800 2.600-.6 2.200-1.200 4.200-1 6.400.2 2.200 1.600 4 3 5.800l-1 1.600C2.600-.2-1.800 0-3.800-.2c-1-.2-1.600-.5-2-1z" fill="${cl}"/>
      <path d="M-4.600-3.200C-6.200-6-5.400-9-3-10.600" stroke="${lt}" stroke-width="1" fill="none" stroke-linecap="round" opacity=".7"/><path d="M2.200-14.800c-.6 3-1 6 .2 9.200" stroke="${lt}" stroke-width="1.800" fill="none" stroke-linecap="round" opacity=".85"/>
      <path d="M-2.400-5.600c1.600.8 3.600 1 5.400.4" stroke="${dk}" stroke-width=".6" fill="none"/>
      <path d="M3.400-12.400c1 .8 1.800 1.600 2.200 2.800l-.2.6c-.8-.6-1.600-1.400-2.400-2z" fill="${cl}" stroke="${dk}" stroke-width=".4"/>
      ${o.joey ? `<path d="M1.200-8.800c.4-1.200 1.400-1.800 2.400-1.400.8.4 1 1.400.6 2.200z" fill="${cl}"/><path d="M1.800-10.200l-.2-1.200M2.600-10.200l.4-1.100" stroke="${cl}" stroke-width=".6"/>${eye(2.600, -9.400, .28)}` : ''}
      ${g('oz-keep oz-ears', `<path d="M3.600-19.400c-.8-1.200-1.100-3-.6-4.400 1 .9 1.500 2.400 1.500 4zM4.900-19.800c0-1.600.6-3 1.600-3.800.4 1.400.2 2.900-.6 4.200z" fill="${cl}"/><path d="M3.700-20.200c-.3-.8-.4-1.700-.2-2.400M5.200-20.400c.1-.8.4-1.600.9-2.200" stroke="${c('#e9c2a6')}" stroke-width=".45"/>`)}
      <path d="M2.600-17.600c.4-1.600 1.800-2.600 3.400-2.400 1.400.2 2.600 1 3.800 2 .6.4.6 1.200-.1 1.400-1.200.4-2.400.4-3.400.2-1 .5-2.400.5-3.200 0-.6-.4-.7-.8-.5-1.200z" fill="${cl}"/>
      <circle cx="9.400" cy="-17" r=".5" fill="#2a2018"/>${eye(6.300, -18.300, .45)}<path d="M7.800-16.300c.5.2 1 .1 1.500-.2" stroke="${dk}" stroke-width=".35" fill="none"/>`;
    /* grazing: low and long, the head down in the grass, the forearms on the ground */
    const low = `<path d="M5.200-4.400l.6 4.200M6.600-4.800l1 4.400" stroke="${dk}" stroke-width="1" stroke-linecap="round"/>
      <path d="M-6.400-1C-8.400-4.400-6.600-9.600-2.200-10.200 1.600-10.800 4.600-8.800 6.400-6.400c1 1.400 1.800 2.800 2.600 4L7.600-1.600C6.400-2.800 5.200-3.600 3.800-3.800 3-2.400 2-1 0-.4c-2.400.4-5 .4-6.400-.6z" fill="${cl}"/>
      <path d="M-5.200-3C-6.400-5.600-5.200-8.200-2.400-9" stroke="${lt}" stroke-width="1" fill="none" stroke-linecap="round" opacity=".7"/><path d="M0-9.600c2.400 0 4.400 1.400 5.600 3.200" stroke="${c(mix(col, '#ffffff', .2))}" stroke-width=".8" fill="none" opacity=".7"/>
      ${g('oz-keep oz-ears', `<path d="M8-4.400l-1.600-2.800 2.400 1.600zM9.200-4.600l-.2-3 1.400 2.400z" fill="${cl}" stroke="${dk}" stroke-width=".3"/>`)}
      <path d="M7.600-4.200c1.400-.6 3-.2 3.800 1 .6.8.8 1.800.4 2.400-.6.4-1.600 0-2.400-.6-1-.2-1.800-.8-1.800-1.600z" fill="${cl}"/><circle cx="11.600" cy="-.9" r=".45" fill="#2a2018"/>${eye(9.400, -2.900, .4)}
      <path d="M10.400.4c.6-1 1.400-1.400 2.200-1.200M9.200.4l.6-1.400" stroke="${c('#7fa36a')}" stroke-width=".6" stroke-linecap="round"/>`;
    return T(x, y, k * 1.3, `<g transform="scale(${fl} 1)">${sh(10, 1.600)}
      ${g('oz-keep oz-tail', `<path d="M-5.400-2.200C-9-1.600-14-.4-19 .2l.2-1.200C-14.600-2-10.400-3.400-6.600-4.800z" fill="${dk}"/>`)}
      ${graze ? low : upper}
      <path d="M-.6-.4h8.400c.8 0 1 .8.2 1H-.6z" fill="${dk}"/></g>`); };
  /* koala: big fluffy ears with white tufts, a large black nose, grey fur, a pale chest; hugs a branch (o.branch) */
  F.koala = (x, y, k = 1, o = {}) => T(x, y, k * 1.35, `${o.branch ? `<path d="M-9 1c6-1 12-1 18 .4" stroke="${c('#7d6650')}" stroke-width="2.400" stroke-linecap="round" fill="none"/>` : sh(4)}
    <path d="M-3.600-.4c-.8-3 0-6 3.600-6.800 3.600-.8 4.800 2.200 4.200 5.200-.4 1.800-1.800 2.400-3.800 2.400-1.800 0-3.400-.2-4-.8z" fill="${c('#9aa0a6')}"/>
    <path d="M-1.600-1c-.2-1.800.2-3.600 1.600-4.200 1.400.6 1.800 2.400 1.400 4.200z" fill="${c('#e9e6e0')}"/>
    <path d="M-3.600-.6c-1 .4-1.600 1.200-1.400 2M3.800-.8c1 .4 1.600 1.200 1.400 2" stroke="${c('#8e949b')}" stroke-width="1.400" stroke-linecap="round"/>
    ${g('oz-keep oz-blink-head', `<circle cx="-3.400" cy="-10" r="2.600" fill="${c('#a7adb3')}"/><circle cx="3.400" cy="-10" r="2.600" fill="${c('#a7adb3')}"/>
      <circle cx="-3.600" cy="-10" r="1.600" fill="${c('#f2eeea')}"/><circle cx="3.600" cy="-10" r="1.600" fill="${c('#f2eeea')}"/><path d="M-5-10.800l-1-1M5-10.800l1-1" stroke="#fff" stroke-width=".5"/>
      <ellipse cy="-8" rx="3.800" ry="3.400" fill="${c('#a7adb3')}"/><path d="M-2.600-6.200c1.600.8 3.600.8 5.200 0" stroke="${c('#c6cbd0')}" stroke-width=".7" fill="none"/>
      <path d="M-1.200-8.400c0-1 .6-1.600 1.200-1.600s1.200.6 1.200 1.600c0 1.200-.4 2.200-1.200 2.200s-1.200-1-1.200-2.200z" fill="#2a2a2e"/><path d="M-.5-9.200h.6" stroke="#6a6a72" stroke-width=".4"/>
      ${eye(-1.900, -8.900, .42)}${eye(1.900, -8.900, .42)}${o.leaf ? '<path d="M.6-6.400c2-.4 3.400.4 4.200 1.800-1.800.4-3.200 0-4.200-1.800z" fill="#6f9a52"/>' : ''}`)}`);

  /* common wombat: a round barrel body, short strong legs, small round ears, a broad bare nose */
  F.wombat = (x, y, k = 1) => T(x, y, k * 1.4, `${sh(7, 1.300)}
    ${g('oz-keep oz-legs', `<path class="oz-leg1" d="M-4.400-1.400v1.800M3.400-1.400v1.800" stroke="${c('#6d5a48')}" stroke-width="1.700" stroke-linecap="round"/><path class="oz-leg2" d="M-2-1.200v1.600M5.400-1.200v1.600" stroke="${c('#5e4c3c')}" stroke-width="1.600" stroke-linecap="round"/>`)}
    <path d="M-7.400-1.800c-1-4.400 1.800-7.800 7-7.800 4.200 0 7.400 2.200 7.600 5.400.1 2.200-1.400 3.200-3.400 3.400-3.400.4-8.200.4-11.200-1z" fill="${c('#8a7560')}"/>
    <path d="M-5.400-6.800c2.400-1.600 6-1.800 8.800-.6" stroke="${c('#a08a72')}" stroke-width="1" fill="none"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${-5 + i * 2} ${-4 + (i % 2) * .6}l.4 1.400" stroke="${c('#75614e')}" stroke-width=".5"/>`).join('')}
    <ellipse cx="6.400" cy="-5" rx="3.400" ry="3" fill="${c('#8f7a64')}"/><circle cx="4.600" cy="-7.800" r="1.100" fill="${c('#8f7a64')}"/><circle cx="7.200" cy="-8" r="1.100" fill="${c('#8f7a64')}"/><circle cx="4.600" cy="-7.800" r=".5" fill="${c('#c9a58e')}"/>
    <path d="M8.200-5.400c1.200-.2 1.800.4 1.800 1.200s-.8 1.200-1.800 1c-.8-.2-1-.8-1-1.200z" fill="#2c2622"/>${eye(6.700, -5.800, .45)}`);

  /* short-beaked echidna: a low body of cream-tipped spines, a long thin snout */
  F.echidna = (x, y, k = 1) => T(x, y, k * 1.4, `${sh(6)}
    <path d="M-6.400 0c-.4-4 2.800-6.600 6.600-6.600 3.600 0 6.200 2.400 6.200 5.400 0 .6-.1 1-.3 1.200z" fill="${c('#4f3f30')}"/>
    ${Array.from({ length: 22 }, (_, i) => { const a = Math.PI * (.08 + .84 * (i / 21)), r = 5 + (i % 3) * .5, sx = Math.cos(a) * -r * 1.05, sy = -Math.sin(a) * r * 1.05, ex = sx * 1.35, ey = sy * 1.35 - .6;
      return `<path d="M${(sx * .7).toFixed(1)} ${(sy * .7 - .3).toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${c(i % 2 ? '#efe3c8' : '#d9c6a2')}" stroke-width=".7" stroke-linecap="round"/><circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r=".25" fill="#3a2f24"/>`; }).join('')}
    <path d="M5.400-2.600c1.600-.2 2.800.4 3.400 1.400l3.400.8-.2.6-3.600-.2c-.8.8-2 1-3 .4z" fill="${c('#5e4a38')}"/>${eye(6.600, -1.800, .35)}
    <path d="M-4 0l-.6 1.200M3.400 0l.6 1.200" stroke="${c('#4f3f30')}" stroke-width="1.100" stroke-linecap="round"/>`);

  /* Tasmanian devil: black, a white band across the chest, pink ears, a big head and a wide mouth */
  F.devil = (x, y, k = 1, o = {}) => T(x, y, k * 1.4, `${sh(6)}
    <path d="M-5 0v-2.200M-2.600 0v-2M3 0v-2.400M5.200 0v-2.200" stroke="#18171b" stroke-width="1.400" stroke-linecap="round"/>
    <path d="M-7.200-3.400c-2 0-3.200 1-3.400 2.400 1.400-.6 2.600-.8 3.600-.4z" fill="#18171b"/>
    <path d="M-7-2c-.6-3.600 1.800-5.600 5.400-5.600 3.400 0 5.800 1 6.600 3 .6 1.800-.4 3.200-2.400 3.400-3.200.4-7.200.4-9.600-.8z" fill="#1f1d22"/>
    <path d="M1.400-7c1.200 1.600 1.600 3.400 1.200 5.200" stroke="#f3f0ea" stroke-width="1.300" fill="none" stroke-linecap="round"/><path d="M-4-6.200c1.800-.6 3.800-.6 5.200 0" stroke="#34313a" stroke-width=".7" fill="none"/>
    <ellipse cx="6" cy="-5.200" rx="3.400" ry="3" fill="#1f1d22"/><circle cx="4.200" cy="-8" r="1.300" fill="#1f1d22"/><circle cx="7" cy="-8.200" r="1.300" fill="#1f1d22"/><circle cx="4.200" cy="-8" r=".7" fill="#e38e8e"/><circle cx="7" cy="-8.200" r=".7" fill="#e38e8e"/>
    ${glowEye(6.600, -5.900, .45)}<path d="M8.400-5.400c.8 0 1.400.4 1.400 1" stroke="#5a3a3e" stroke-width=".6" fill="none"/>
    <path d="M6.400-3.400c1.400.6 2.600.4 3.400-.4-.6 1.400-1.800 2-3 1.600z" fill="#c95a62"/><path d="M7-3.200l.2.6M8.200-3.400l.2.6" stroke="#fff" stroke-width=".4"/>
    ${o.hat ? '<path d="M5.200-9l1.800-6.400 2.200 6z" fill="#f28bab"/><path d="M6-11.600l2.200-.4M5.600-10.200l3-.4" stroke="#fff" stroke-width=".5"/><circle cx="7" cy="-15.600" r=".9" fill="#f6c453"/>' : ''}`);

  /* quokka: a small round brown marsupial with round ears, a dark nose and a little smile */
  F.quokka = (x, y, k = 1) => T(x, y, k * 1.35, `${sh(5)}
    <path d="M-4.200-.6c-2 .2-4 .2-5.400-.6.8-.6 2.400-.8 4-.6" stroke="${c('#86684a')}" stroke-width="1.100" fill="none" stroke-linecap="round"/>
    <path d="M-4.200 0c-1-4.600.4-8.600 3.600-9.200 3.400-.6 4.600 2.400 4.400 5.600l1.200 3.600z" fill="${c('#9b7b5c')}"/><path d="M-1.800-1c-.4-2.200 0-4.400 1.400-5.200 1 .8 1.400 3 1 5.200z" fill="${c('#c9ad8c')}"/>
    <path d="M1.200-6.200l2.400 1.400M1.400-5l2 1.600" stroke="${c('#86684a')}" stroke-width=".8" stroke-linecap="round"/>
    <circle cx="1.800" cy="-10.600" r="3" fill="${c('#a5856a')}"/><circle cx="-.4" cy="-13.200" r="1.300" fill="${c('#a5856a')}"/><circle cx="3.400" cy="-13.200" r="1.300" fill="${c('#a5856a')}"/><circle cx="-.4" cy="-13.200" r=".6" fill="${c('#d9b8a0')}"/><circle cx="3.400" cy="-13.200" r=".6" fill="${c('#d9b8a0')}"/>
    <circle cx="4.200" cy="-10.200" r=".6" fill="#2a2018"/>${eye(2.600, -11.200, .5)}<path d="M2.600-9.200q1 .8 2 0" stroke="#3a2a20" stroke-width=".5" fill="none" stroke-linecap="round"/><circle cx="1.400" cy="-9.800" r=".6" fill="#f2a6a0" opacity=".6"/>`);

  /* common brushtail possum: grey, big dark eyes, pink nose, pointed ears, a bushy black tail */
  F.possum = (x, y, k = 1) => T(x, y, k * 1.35, `
    ${g('oz-keep oz-tail', `<path d="M-4-2.400c-3.600 0-5.600 2.400-5 5.800.6-1.800 2-2.800 3.600-2.800" stroke="#2f323a" stroke-width="2.400" fill="none" stroke-linecap="round"/>`)}
    <path d="M-4.600-1.600c-.6-2.600 1.400-4.600 4.600-4.600 3 0 4.800 1.400 4.800 3.400 0 1.400-1.200 2.200-3.400 2.200-2.400 0-5.400 0-6-1z" fill="#5c6372"/><path d="M-2.400-1.600c1.400.4 3 .4 4.400 0" stroke="#d8d4cc" stroke-width=".9" fill="none"/>
    <ellipse cx="4.600" cy="-5.200" rx="2.600" ry="2.300" fill="#667080"/><path d="M3-6.600l-.6-2.200 1.600 1.400M5.400-7l.6-2.200.8 2.200" fill="#667080"/><path d="M3.100-7.200l-.2-.8M5.700-7.400l.3-.8" stroke="#e8b4b4" stroke-width=".4"/>
    ${glowEye(4.200, -5.600, .55)}${glowEye(5.800, -5.600, .55)}<path d="M6.800-4.600l.8.2-.4.6z" fill="#e88f9a"/>`);

  /* grey-headed flying fox, flapping across the night sky */
  F.bat = (x, y, k = 1) => T(x, y, k * 1.3, `${g('oz-keep oz-wing', `<path d="M0 0c-2.400-2.800-6.400-3.600-10-2 1.400.4 2.200 1.400 2.400 2.400 1-.8 2-.8 3 0 .8-.8 2-.8 3 .2.4-.4 1-.6 1.600-.6zM0 0c2.400-2.800 6.400-3.600 10-2-1.400.4-2.200 1.400-2.400 2.400-1-.8-2-.8-3 0-.8-.8-2-.8-3 .2-.4-.4-1-.6-1.600-.6z" fill="#2a2440"/><path d="M-1-.6l-6-1.600M1-.6l6-1.600" stroke="#4a3f66" stroke-width=".4"/>`)}
    <ellipse cy=".6" rx="1.500" ry="2.200" fill="#3a2f4c"/><circle cy="-1.600" r="1.200" fill="#6a4a3a"/><path d="M-.8-2.400l-.3-.8M.8-2.400l.3-.8" stroke="#6a4a3a" stroke-width=".6"/>`);

  /* a dog on a walk: a tail that wags */
  F.dog = (x, y, k = 1, col = '#b7814e') => { const cl = c(col), dk = c(mix(col, '#3a2a1a', .35));
    return T(x, y, k * 1.25, `${sh(5)}
    ${g('oz-keep oz-legs', `<path class="oz-leg1" d="M-3.600-1.800l-.4 1.800M2.800-1.800l.6 1.800" stroke="${cl}" stroke-width="1.200" stroke-linecap="round"/><path class="oz-leg2" d="M-2-1.800l.4 1.800M4.200-1.800l-.4 1.800" stroke="${dk}" stroke-width="1.100" stroke-linecap="round"/>`)}
    ${g('oz-keep oz-wag', `<path d="M-4.600-3.200c-1.400-.6-2-1.800-2-3" stroke="${cl}" stroke-width="1.200" fill="none" stroke-linecap="round"/>`)}
    <path d="M-5-2.800c0-1.400 1.400-2.200 4.800-2.200s4.800.8 4.800 2.200-1.600 1.600-4.800 1.600-4.800-.2-4.800-1.600z" fill="${cl}"/>
    <path d="M3.600-4.200c.4-1.400 1.400-2.200 2.600-2 1.200.2 1.800 1.200 1.800 2.200l1.200.6c0 .8-.6 1.200-1.400 1.200-1 0-1.800-.2-2.600-.6-1 .2-1.800-.4-1.600-1.400z" fill="${cl}"/>
    <path d="M5.200-6c-.8.2-1.200 1.200-1 2.200" stroke="${dk}" stroke-width="1.300" stroke-linecap="round"/><circle cx="9.200" cy="-3.400" r=".45" fill="#1b1b1b"/>${eye(7, -4.600, .38)}
    <path d="M3.400-3.600c.4.6.4 1.200.2 1.600" stroke="#d6283c" stroke-width=".6"/>`); };

  /* bottlenose dolphin, leaping */
  F.dolphin = (x, y, k = 1) => T(x, y, k, `<path d="M-12 2c4-8 14-10 20-4 1.400 1.400 2.200 2.600 2.600 3.800l2.600.4-2.400 1c-2-.4-3.200-1.400-4.200-2.400-4.600-3.400-10.400-2.800-14.600 1.800z" fill="#6f8aa6"/>
    <path d="M-8 .4c4-3.400 10-3.400 13.400-.4-3.600-.4-8.400 0-13.400 .4z" fill="#d7e2ea"/><path d="M-2-5.400c.6-1.800 2-3 3.400-3.400-.4 1.600-.4 2.800 0 4z" fill="#5e7895"/>
    <path d="M-12 2l-2.400-2.200.4 3.200 3.200 1.600z" fill="#5e7895"/>${eye(6.200, -1.600, .4)}`);

  /* a bluetongue lizard sunbaking */
  F.lizard = (x, y, k = 1) => T(x, y, k, `<path d="M-14-2c3-1 6-1 8-.6 4-1.400 10-1.400 13 0 2 .2 3.400.6 4 1.400-.6.8-2 1.200-4 1.200-4 .6-9 .6-13-.2-3 .4-6 .2-8-1.800z" fill="${c('#9a8a5e')}"/>
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${-8 + i * 3} -2.600v1.800" stroke="${c('#6e6040')}" stroke-width="1.100"/>`).join('')}<path d="M-6-.8l-1.400 1.600M4-.8l1.400 1.600M-3-.8l-.6 1.600M6-.8l.6 1.600" stroke="${c('#8a7a50')}" stroke-width=".8" stroke-linecap="round"/>
    ${eye(9, -1.800, .4)}<path d="M11-1.200c1.400.2 2.200.6 2.600 1.200-.8.2-1.800 0-2.600-.4z" fill="#3b56c4"/>`);

  /* parts that move inside an animal start at different moments, so a flock never moves as one */
  const dl = (x, y) => '-' + (((x * 13 + y * 7) % 97) / 97 * 9).toFixed(1) + 's';
  Object.keys(F).forEach(n => { if (n === 'galah') return; const fn = F[n];
    F[n] = (x, y, ...a) => fn(x, y, ...a).replace(/class="oz-keep [\w-]+"(?! style)/g, m => `${m} style="animation-delay:${dl(x, y)}"`); });
  return F;
};
