"""Draws the Writing Task 1 lesson pictures as SVG into assets/lessons/wt1/.
The data here is the data the lessons' exercises, answers and model answers use: change one, change both."""
import math, os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'lessons', 'wt1')
FONT = "font-family=\"Outfit, 'Segoe UI', Arial, sans-serif\""
INK, MUTED, GRID, AXIS = '#18213f', '#5a6382', '#e6e8ef', '#9aa1b8'
C = {'clay': '#e2552f', 'blue': '#2b67d1', 'green': '#1f9254', 'amber': '#c97a0a', 'plum': '#7a4fd0', 'teal': '#0f8a8a'}

def svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="{title}" {FONT}>'
            f'<title>{title}</title><rect width="{w}" height="{h}" fill="#fff"/>{body}</svg>\n')

def text(x, y, s, size=13, fill=MUTED, anchor='middle', weight=400, extra=''):
    return f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" fill="{fill}" text-anchor="{anchor}" font-weight="{weight}" {extra}>{s}</text>'

def line_chart(x0, y0, w, h, xs, xlabels, ymax, yticks, series, ylabel=None, small=False):
    """series: [(values, colour, dash, marker, name)]; xs: positions in data units (any numbers)"""
    out = []
    lo, hi = min(xs), max(xs)
    X = lambda v: x0 + (v - lo) / (hi - lo) * w
    Y = lambda v: y0 + h - v / ymax * h
    fs = 11 if small else 13
    for t in yticks:
        out.append(f'<line x1="{x0}" y1="{Y(t):.1f}" x2="{x0 + w}" y2="{Y(t):.1f}" stroke="{GRID}" stroke-width="1"/>')
        out.append(text(x0 - 8, Y(t) + 4, t, fs, anchor='end'))
    out.append(f'<path d="M{x0} {y0}V{y0 + h}H{x0 + w}" fill="none" stroke="{AXIS}" stroke-width="1.4"/>')
    for v, lab in xlabels:
        out.append(f'<line x1="{X(v):.1f}" y1="{y0 + h}" x2="{X(v):.1f}" y2="{y0 + h + 5}" stroke="{AXIS}"/>')
        out.append(text(X(v), y0 + h + (17 if small else 20), lab, fs))
    if ylabel:
        out.append(text(x0 - (34 if not small else 26), y0 + h / 2, ylabel, fs, anchor='middle', extra=f'transform="rotate(-90 {x0 - (34 if not small else 26)} {y0 + h / 2})"'))
    for pts, col, dash, marker, _ in series:
        d = 'M' + ' L'.join(f'{X(a):.1f} {Y(b):.1f}' for a, b in pts)
        out.append(f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{2.4 if small else 3}" stroke-linejoin="round" stroke-linecap="round"{f" stroke-dasharray=\"{dash}\"" if dash else ""}/>')
        if marker:
            for a, b in pts:
                cx, cy = X(a), Y(b)
                if marker == 'diamond': out.append(f'<path d="M{cx} {cy - 7}L{cx + 7} {cy}L{cx} {cy + 7}L{cx - 7} {cy}Z" fill="#fff" stroke="{col}" stroke-width="2.2"/>')
                elif marker == 'square': out.append(f'<rect x="{cx - 5.5}" y="{cy - 5.5}" width="11" height="11" fill="#fff" stroke="{col}" stroke-width="2.2"/>')
                elif marker == 'triangle': out.append(f'<path d="M{cx} {cy - 7}L{cx + 7} {cy + 5}L{cx - 7} {cy + 5}Z" fill="#fff" stroke="{col}" stroke-width="2.2"/>')
    return ''.join(out)

# ── Lesson 2: six small graphs, A–F ──
def graphs():
    P = [
        ('A', [(1990, 3), (1991, 5.5), (1992, 8), (1993, 8.1), (1994, 8)], 10, [0, 5, 10], [(v, str(v)) for v in range(1990, 1995, 2)], None),
        ('B', [(1999, 1), (2000, 1.7), (2001, 3), (2002, 2.4), (2003, 2.1)], 4, [0, 2, 4], [(v, str(v)) for v in (1999, 2001, 2003)], None),
        ('C', [(1990, 25), (1997, 25), (1997.5, 31), (1998, 21), (1998.5, 30), (1999, 22), (1999.5, 30), (2000, 25)], 50, [0, 25, 50], [(v, str(v)) for v in (1990, 1995, 2000)], None),
        ('D', [(2001, 18), (2001.5, 19.2), (2001.9, 20), (2002, 13.5), (2002.12, 20), (2002.5, 21), (2003, 23)], 30, [0, 15, 30], [(v, str(v)) for v in (2001, 2002, 2003)], None),
        ('E', [(2000, 2), (2001, 2.5), (2002, 3), (2003, 3.7), (2004, 4.5)], 6, [0, 3, 6], [(v, str(v)) for v in (2000, 2002, 2004)], [(2000, 5), (2001, 4.9), (2002, 4.5), (2003, 3.7), (2004, 3)]),
        ('F', [(1995, 18), (1997, 22), (1999, 26), (2001, 21), (2003, 15), (2005, 17.5)], 30, [0, 15, 30], [(v, str(v)) for v in (1995, 2000, 2005)], None),
    ]
    W, H, out = 300, 210, []
    for i, (L, pts, ymax, yt, xl, costs) in enumerate(P):
        ox, oy = (i % 3) * W, (i // 3) * H
        out.append(f'<rect x="{ox + 8}" y="{oy + 8}" width="{W - 16}" height="{H - 16}" rx="16" fill="#fafbfe" stroke="{GRID}"/>')
        out.append(f'<rect x="{ox + 20}" y="{oy + 20}" width="30" height="30" rx="9" fill="{C["clay"]}"/>' + text(ox + 35, oy + 41, L, 17, '#fff', weight=700))
        out.append(text(ox + 62, oy + 40, '$ million', 11, anchor='start'))
        ser = [(pts, C['blue'], None, None, 'sales')]
        if costs: ser.append((costs, C['clay'], '7 6', None, 'costs'))
        out.append(line_chart(ox + 58, oy + 60, W - 92, H - 106, [p[0] for p in pts], xl, ymax, yt, ser, small=True))
        if costs:
            out.append(f'<line x1="{ox + 150}" y1="{oy + 34}" x2="{ox + 172}" y2="{oy + 34}" stroke="{C["blue"]}" stroke-width="2.6"/>' + text(ox + 176, oy + 38, 'sales', 11, INK, 'start'))
            out.append(f'<line x1="{ox + 214}" y1="{oy + 34}" x2="{ox + 236}" y2="{oy + 34}" stroke="{C["clay"]}" stroke-width="2.6" stroke-dasharray="6 5"/>' + text(ox + 240, oy + 38, 'costs', 11, INK, 'start'))
    return svg(3 * W, 2 * H, ''.join(out), 'Six line graphs, A to F, showing sales in millions of dollars')

# ── Lesson 2: the sports club ──
CLUB = {'swimming': [50, 42, 28, 15, 15], 'team sports': [32, 32, 35, 40, 32], 'gym activities': [5, 8, 15, 25, 25]}
def club():
    yrs = [1983, 1988, 1993, 1998, 2003]
    ser = [(list(zip(yrs, CLUB['swimming'])), C['blue'], '8 6', 'diamond', 'Swimming'),
           (list(zip(yrs, CLUB['team sports'])), C['clay'], None, 'square', 'Team sports'),
           (list(zip(yrs, CLUB['gym activities'])), C['green'], None, 'triangle', 'Gym activities')]
    body = text(380, 34, 'Participation by club members, 1983–2003', 18, INK, weight=700)
    body += line_chart(90, 64, 560, 300, yrs, [(y, str(y)) for y in yrs], 60, [0, 10, 20, 30, 40, 50, 60], ser, ylabel='% of club members')
    lx = 150
    for name, col, dash, mk in [('Swimming', C['blue'], '8 6', 'diamond'), ('Team sports', C['clay'], None, 'square'), ('Gym activities', C['green'], None, 'triangle')]:
        body += f'<line x1="{lx}" y1="420" x2="{lx + 34}" y2="420" stroke="{col}" stroke-width="3"{f" stroke-dasharray=\"{dash}\"" if dash else ""}/>'
        body += text(lx + 42, 425, name, 14, INK, 'start')
        lx += 170
    return svg(700, 445, body, 'Line graph: participation in swimming, team sports and gym activities at a UK sports club, 1983 to 2003')

# ── Lesson 3: workforce by sector ──
WORK = {'Japan': [7, 32, 61], 'Brazil': [25, 25, 50], 'India': [61, 12, 27]}
def workforce():
    x0, y0, w, h, ymax = 80, 60, 600, 300, 80
    Y = lambda v: y0 + h - v / ymax * h
    body = text(400, 32, 'Percentage of the workforce in each sector', 18, INK, weight=700)
    for t in range(0, 81, 20):
        body += f'<line x1="{x0}" y1="{Y(t)}" x2="{x0 + w}" y2="{Y(t)}" stroke="{GRID}"/>' + text(x0 - 8, Y(t) + 4, t, 13, anchor='end')
    body += f'<path d="M{x0} {y0}V{y0 + h}H{x0 + w}" fill="none" stroke="{AXIS}" stroke-width="1.4"/>'
    body += text(x0 - 46, y0 + h / 2, '% of workforce', 13, extra=f'transform="rotate(-90 {x0 - 46} {y0 + h / 2})"')
    cols = [C['blue'], C['clay'], C['green']]
    for s, sector in enumerate(['Agriculture', 'Industry', 'Services']):
        gx = x0 + 40 + s * 190
        for c, (country, vals) in enumerate(WORK.items()):
            bx, v = gx + c * 40, vals[s]
            body += f'<rect x="{bx}" y="{Y(v)}" width="34" height="{y0 + h - Y(v)}" rx="4" fill="{cols[c]}"/>' + text(bx + 17, Y(v) - 6, f'{v}%', 12, INK, weight=600)
        body += text(gx + 57, y0 + h + 22, sector, 14, INK, weight=600)
    for c, country in enumerate(WORK):
        body += f'<rect x="{x0 + w + 20}" y="{y0 + 20 + c * 28}" width="16" height="16" rx="4" fill="{cols[c]}"/>' + text(x0 + w + 44, y0 + 33 + c * 28, country, 14, INK, 'start')
    return svg(800, 400, body, 'Bar chart: the percentage of workers in agriculture, industry and services in Japan, Brazil and India')

# ── Lesson 4: household spending ──
PIES = {'Britain': [('Other goods and services', 36), ('Food', 22), ('Housing', 18), ('Transport', 17), ('Clothing', 7)],
        'Hong Kong': [('Housing', 32), ('Other goods and services', 28), ('Food', 27), ('Transport', 9), ('Clothing', 4)]}
PIECOL = {'Food': C['blue'], 'Housing': C['amber'], 'Transport': C['clay'], 'Clothing': C['green'], 'Other goods and services': C['plum']}
def pies():
    body = ''
    for k, (place, parts) in enumerate(PIES.items()):
        cx, cy, r = 190 + k * 400, 210, 120
        a = -90.0
        for name, p in parts:
            b = a + p * 3.6
            x1, y1 = cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a))
            x2, y2 = cx + r * math.cos(math.radians(b)), cy + r * math.sin(math.radians(b))
            body += f'<path d="M{cx} {cy}L{x1:.1f} {y1:.1f}A{r} {r} 0 {1 if p > 50 else 0} 1 {x2:.1f} {y2:.1f}Z" fill="{PIECOL[name]}" stroke="#fff" stroke-width="3"/>'
            m = math.radians((a + b) / 2)
            rr = r * (0.66 if p >= 9 else 1.18)
            col = '#fff' if p >= 9 else INK
            body += text(cx + rr * math.cos(m), cy + rr * math.sin(m) + 5, f'{p}%', 15 if p >= 9 else 13, col, weight=700)
            a = b
        body += text(cx, 372, f'Household spending in {place}, 2000', 16, INK, weight=700)
    lx = 70
    for name, col in PIECOL.items():
        body += f'<rect x="{lx}" y="402" width="16" height="16" rx="4" fill="{col}"/>' + text(lx + 22, 415, name, 13, INK, 'start')
        lx += 22 + len(name) * 7.4 + 26
    return svg(780, 432, body, 'Two pie charts: average household spending in Britain and Hong Kong in 2000')

# ── Lesson 7: black-and-white photographs ──
def darkroom():
    def box(x, y, w, h, title, items, col):
        s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="14" fill="#fff" stroke="{col}" stroke-width="2.4"/>'
        s += f'<rect x="{x}" y="{y}" width="{w}" height="34" rx="14" fill="{col}"/><rect x="{x}" y="{y + 20}" width="{w}" height="14" fill="{col}"/>'
        s += text(x + w / 2, y + 23, title, 15, '#fff', weight=700)
        for i, it in enumerate(items):
            s += f'<circle cx="{x + 18}" cy="{y + 54 + i * 21}" r="3.2" fill="{col}"/>' + text(x + 28, y + 59 + i * 21, it, 14, INK, 'start')
        return s
    arrow = lambda d, lab=None, lx=0, ly=0: f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="2" marker-end="url(#ah)"/>' + (text(lx, ly, lab, 13, MUTED, extra='font-style="italic"') if lab else '')
    body = '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#18213f"/></marker></defs>'
    body += f'<rect x="240" y="18" width="640" height="364" rx="20" fill="#f6f7fb" stroke="{AXIS}" stroke-width="1.6" stroke-dasharray="8 6"/>' + text(560, 44, 'In the darkroom', 15, MUTED, weight=700)
    body += box(20, 70, 170, 102, 'Camera', ['capturing images', 'recording'], C['blue'])
    body += box(275, 64, 200, 102, 'Development tank', ['developing', 'washing'], C['teal'])
    body += box(640, 110, 210, 144, 'Enlarger', ['viewing', 'enlarging', 'editing', 'printing'], C['clay'])
    body += box(330, 252, 210, 122, 'Chemical bath', ['developing', 'fixing', 'washing'], C['plum'])
    body += arrow('M190 115 H268', 'film', 229, 106)
    body += arrow('M475 100 H745 V104', 'negatives', 610, 91)
    body += arrow('M745 254 V312 H548', 'prints', 650, 304)
    body += arrow('M866 336 H800 V262', None)
    body += text(834, 312, 'photographic', 13, MUTED, 'middle', extra='font-style="italic"') + text(834, 327, 'paper', 13, MUTED, 'middle', extra='font-style="italic"')
    body += arrow('M330 330 H160', '(drying)', 250, 322)
    body += text(84, 326, 'black-and-white', 14, INK, weight=700) + text(84, 344, 'photographs', 14, INK, weight=700)
    return svg(900, 400, body, 'Process diagram: how black-and-white photographs are produced, from the camera to the darkroom')

files = {'l2-graphs.svg': graphs(), 'l2-club.svg': club(), 'l3-workforce.svg': workforce(), 'l4-pies.svg': pies(), 'l7-darkroom.svg': darkroom()}
for n, s in files.items():
    open(os.path.join(OUT, n), 'w').write(s)
print('written', list(files))
