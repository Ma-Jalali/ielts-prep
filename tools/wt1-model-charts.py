"""Draws the charts of Writing Task 1 · Model answers as SVG, in the course's own style and colours.

    python3 tools/wt1-model-charts.py            # all of them
    python3 tools/wt1-model-charts.py 3 12       # only samples 3 and 12
It also draws the two tables of Learn Lesson 5 (tools/data/wt1-lesson-charts.json, "file" names the picture), shown small
beside that lesson's model answers.

Reads tools/data/wt1-model-charts.json and writes assets/lessons/wt1/models/sNN.svg. The data was read from the teacher's
booklet (values estimated from the printed charts to the nearest gridline or so); the model answers describe these
charts, so if you change a number, check the answer still fits it.

One object per chart:
  { "num": 3, "title": "Fish and meat consumption", "sub": "Grams per person per week", "layout": "row" | "col",
    "panels": [ panel, ... ], "note": "a footnote, if any" }
A panel is one of:
  line  { "type": "line", "title": "…", "x": ["1979", "1984", …],  "series": [{ "name": "Beef", "values": [220, …] }],
          "y": { "min": 0, "max": 300, "step": 50, "label": "Grams", "fmt": "{}%" }, "labels": "end" | "legend",
          "split": "2004" (dashed after this x: a projection), "markers": true }
        or numbers on x: "xnum": [1901, 1921, …] (the ticks) and each series has "points": [[1901, 20], [1911, 25], …]
  bar   { "type": "bar", "orient": "v" | "h", "stacked": false, "cats": ["England", …],
          "series": [{ "name": "1980", "values": [25, …] }], "y": { … }, "values": true (print each number) }
  pie   { "type": "pie", "title": "1985", "slices": [{ "label": "Privately owned", "value": 55 }], "note": "22 million homes",
          "fmt": "{}%" }
  table { "type": "table", "title": "…", "head": ["", "1996", "1997"], "rows": [["Asian", "64,814", …], …] }
  flow  (a process diagram) { "type": "flow", "w": 760, "cols": 4,
          "nodes": [{ "id": "cam", "row": 0, "col": 0, "span": 1, "step": 1, "title": "Digital camera", "lines": ["Smart card"],
                      "kind": "step" | "io" (an input or output: a dashed pill) | "text" (words only), "group": 0 (colour) }],
          "edges": [{ "from": "cam", "to": "pc", "label": "Downloading", "dashed": false, "via": "v" (go down first) }],
          "gap": 46 (the space between boxes side by side: make it wider for a label on a short arrow) }
        Nodes sit on a grid (row, col); an arrow between two nodes goes straight when they share a row or column, else
        across and then down (or down and then across with "via": "v").
"""
import json, math, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'assets', 'lessons', 'wt1', 'models')
FONT = "font-family=\"Outfit, 'Segoe UI', Arial, sans-serif\""
INK, MUTED, GRID, AXIS, SOFT = '#18213f', '#5a6382', '#e6e8ef', '#9aa1b8', '#f6f7fb'
PAL = ['#2b67d1', '#e2552f', '#1f9254', '#e0a526', '#7a4fd0', '#0f8a8a', '#c0396f', '#8a5a2b', '#6c7f1d', '#5a6382', '#d97706', '#0e7490']
DASH = [None, '8 5', None, '2 5', None, '10 4 2 4', None, '6 3']

def esc(s): return str(s).replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')
def text(x, y, s, size=13, fill=MUTED, anchor='middle', weight=400, extra=''):
    return f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" fill="{fill}" text-anchor="{anchor}" font-weight="{weight}" {extra}>{esc(s)}</text>'
def tw(s, size): return len(str(s)) * size * 0.56   # rough width of a text
def num(v, fmt=None):
    if v is None: return ''
    s = (f'{v:,.0f}' if abs(v) >= 1000 else (str(int(v)) if float(v).is_integer() else str(v)))
    return fmt.replace('{}', s) if fmt else s
def col(i, s=None): return (s or {}).get('color') or PAL[i % len(PAL)]

def wrap(s, size, width):   # split a label into lines that fit
    words, lines, cur = str(s).split(), [], ''
    for w in words:
        if cur and tw(cur + ' ' + w, size) > width: lines.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
    if cur: lines.append(cur)
    return lines or ['']

def ticks(y):
    lo, hi, st = y.get('min', 0), y['max'], y.get('step') or (y['max'] - y.get('min', 0)) / 5
    out, v = [], lo
    while v <= hi + 1e-9: out.append(round(v, 6)); v += st
    return lo, hi, out

def legend(items, x, y, maxw, size=12):
    """items: [(name, colour, kind, dash)] kind: 'line' | 'box'. Returns (svg, height). Lays out in rows."""
    out, cx, cy, rowh = [], x, y, size + 10
    for name, c, kind, dash in items:
        w = 26 + tw(name, size) + 18
        if cx + w > x + maxw and cx > x: cx, cy = x, cy + rowh
        if kind == 'line': out.append(f'<line x1="{cx}" y1="{cy - 4}" x2="{cx + 20}" y2="{cy - 4}" stroke="{c}" stroke-width="3" stroke-linecap="round"{f" stroke-dasharray=\"{dash}\"" if dash else ""}/>')
        else: out.append(f'<rect x="{cx + 4}" y="{cy - 10}" width="12" height="12" rx="3" fill="{c}"/>')
        out.append(text(cx + 26, cy + 1, name, size, INK, 'start'))
        cx += w
    return ''.join(out), cy - y + rowh

def frame_title(p, x, y, w):
    if not p.get('title'): return '', 0
    lines = wrap(p['title'], 15, w - 20)
    return ''.join(text(x + w / 2, y + 18 + i * 19, l, 15, INK, weight=650) for i, l in enumerate(lines)), 10 + 19 * len(lines)

def axis_y(x0, y0, h, w, y, fs, horizontal=False):
    lo, hi, T = ticks(y); out = []
    for t in T:
        if horizontal:
            X = x0 + (t - lo) / (hi - lo) * w
            out.append(f'<line x1="{X:.1f}" y1="{y0}" x2="{X:.1f}" y2="{y0 + h}" stroke="{GRID}"/>')
            out.append(text(X, y0 + h + 18, num(t, y.get('fmt')), fs))
        else:
            Y = y0 + h - (t - lo) / (hi - lo) * h
            out.append(f'<line x1="{x0}" y1="{Y:.1f}" x2="{x0 + w}" y2="{Y:.1f}" stroke="{GRID}"/>')
            out.append(text(x0 - 8, Y + 4, num(t, y.get('fmt')), fs, anchor='end'))
    if y.get('label'):
        if horizontal: out.append(text(x0 + w / 2, y0 + h + 38, y['label'], fs, MUTED))
        else: out.append(text(x0 - 46, y0 + h / 2, y['label'], fs, MUTED, extra=f'transform="rotate(-90 {x0 - 46} {y0 + h / 2})"'))
    return ''.join(out)

def line_panel(p, x, y, W, H):
    out, th = frame_title(p, x, y, W); S = p['series']; fs = 12
    leg = p.get('labels', 'legend') == 'legend' and len(S) > 1
    lg, lh = legend([(s['name'], col(i, s), 'line', s.get('dash', DASH[i % len(DASH)] if len(S) > 2 else None)) for i, s in enumerate(S)], x + 70, y + th + 18, W - 90) if leg else ('', 0)
    endw = max((tw(s['name'], 12) for s in S), default=0) + 14 if p.get('labels') == 'end' else 0
    x0, y0 = x + (78 if p['y'].get('label') else 56), y + th + lh + 18
    w, h = W - (x0 - x) - 24 - endw, H - (y0 - y) - 44
    lo, hi, _ = ticks(p['y'])
    if 'xnum' in p:
        xs = p["xnum"]; xa, xb = min(xs), max(xs); X = lambda v, xa=xa, xb=xb: x0 + (v - xa) / (xb - xa) * w
        xl = [(v, str(v)) for v in xs]
    else:
        n = len(p['x']); X = lambda i: x0 + (i / (n - 1) if n > 1 else .5) * w
        xl = list(enumerate(p['x']))
    Y = lambda v: y0 + h - (v - lo) / (hi - lo) * h
    out += axis_y(x0, y0, h, w, p['y'], fs)
    out += f'<path d="M{x0} {y0}V{y0 + h}H{x0 + w}" fill="none" stroke="{AXIS}" stroke-width="1.4"/>'
    every = max(1, math.ceil(len(xl) * 40 / w))
    for k, (v, lab) in enumerate(xl):
        out += f'<line x1="{X(v):.1f}" y1="{y0 + h}" x2="{X(v):.1f}" y2="{y0 + h + 5}" stroke="{AXIS}"/>'
        if k % every == 0 or k == len(xl) - 1: out += text(X(v), y0 + h + 20, lab, fs)
    split = p.get('split')
    if split is not None:
        sx = X(split if 'xnum' in p else p['x'].index(split))
        out += f'<rect x="{sx:.1f}" y="{y0}" width="{x0 + w - sx:.1f}" height="{h}" fill="{SOFT}"/>' + text((sx + x0 + w) / 2, y0 + 16, p.get('splitLabel', 'Projected'), 12, MUTED, weight=600)
    ends = []
    for i, s in enumerate(S):
        c, dash = col(i, s), s.get('dash', DASH[i % len(DASH)] if len(S) > 2 else None)
        pts = [(X(a), Y(b)) for a, b in s['points']] if 'points' in s else [(X(k), Y(v)) for k, v in enumerate(s['values']) if v is not None]
        segs, cur = [], []
        raw = s['points'] if 'points' in s else [(k, v) for k, v in enumerate(s['values'])]
        for a, b in raw:
            if b is None: (segs.append(cur) if cur else None); cur = []
            else: cur.append((X(a), Y(b)))
        if cur: segs.append(cur)
        for sg in segs:
            if len(sg) == 1: out += f'<circle cx="{sg[0][0]:.1f}" cy="{sg[0][1]:.1f}" r="4" fill="{c}"/>'; continue
            out += f'<path d="M' + ' L'.join(f'{a:.1f} {b:.1f}' for a, b in sg) + f'" fill="none" stroke="{c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"{f" stroke-dasharray=\"{dash}\"" if dash else ""}/>'
            if p.get('markers'): out += ''.join(f'<circle cx="{a:.1f}" cy="{b:.1f}" r="4" fill="#fff" stroke="{c}" stroke-width="2.2"/>' for a, b in sg)
        if pts: ends.append([pts[-1][1], s['name'], c])
    if p.get('labels') == 'end':   # names at the right end of each line, nudged apart
        ends.sort();
        for k in range(1, len(ends)):
            if ends[k][0] - ends[k - 1][0] < 15: ends[k][0] = ends[k - 1][0] + 15
        out += ''.join(text(x0 + w + 8, yy + 4, n, 12, c, 'start', 650) for yy, n, c in ends)
    return out + lg

def bar_panel(p, x, y, W, H):
    out, th = frame_title(p, x, y, W); S, cats, fs = p['series'], p['cats'], 12
    hz, stk = p.get('orient') == 'h', p.get('stacked')
    lg, lh = legend([(s['name'], col(i, s), 'box', None) for i, s in enumerate(S)], x + 60, y + th + 18, W - 80) if len(S) > 1 else ('', 0)
    lo, hi, _ = ticks(p['y'])
    if hz:
        catw = min(200, max(tw(l, fs) for c in cats for l in wrap(c, fs, 190)) + 14)
        x0, y0 = x + catw + 6, y + th + lh + 14
        w, h = W - (x0 - x) - 26, H - (y0 - y) - (48 if p['y'].get('label') else 32)
        out += axis_y(x0, y0, h, w, p['y'], fs, True)
        band = h / len(cats); V = lambda v: (v - lo) / (hi - lo) * w
        for ci, c in enumerate(cats):
            by = y0 + ci * band; inner = band * .72; bh = inner / (1 if stk else len(S)); acc = 0
            for si, s in enumerate(S):
                v = s['values'][ci]
                if v is None: continue
                yy = by + (band - inner) / 2 + (0 if stk else si * bh)
                xx = x0 + (V(acc) if stk else 0); ww = V(v) if not stk else V(acc + v) - V(acc)
                out += f'<rect x="{xx:.1f}" y="{yy:.1f}" width="{max(ww, 0):.1f}" height="{bh - (2 if not stk and len(S) > 1 else 0):.1f}" rx="3" fill="{col(si, s)}"/>'
                if p.get('values'): out += text(xx + ww + 5, yy + bh / 2 + 4, num(v, p.get('vfmt')), 11, INK, 'start')
                if stk: acc += v
            ls = wrap(c, fs, catw - 14)
            out += ''.join(text(x0 - 8, by + band / 2 + 4 + (k - (len(ls) - 1) / 2) * 14, l, fs, INK, 'end') for k, l in enumerate(ls))
        out += f'<path d="M{x0} {y0}V{y0 + h}" stroke="{AXIS}" stroke-width="1.4"/>'
    else:
        x0, y0 = x + (78 if p['y'].get('label') else 56), y + th + lh + 18
        band0 = (W - (x0 - x) - 20) / len(cats)
        labl = max(len(wrap(c, fs, band0 - 6)) for c in cats)
        w, h = W - (x0 - x) - 20, H - (y0 - y) - 22 - 15 * labl
        out += axis_y(x0, y0, h, w, p['y'], fs)
        band = w / len(cats); Y = lambda v: (v - lo) / (hi - lo) * h
        for ci, c in enumerate(cats):
            bx = x0 + ci * band; inner = band * (.62 if len(S) > 1 else .5); bw = inner / (1 if stk else len(S)); acc = 0
            for si, s in enumerate(S):
                v = s['values'][ci]
                if v is None: continue
                xx = bx + (band - inner) / 2 + (0 if stk else si * bw)
                hh = Y(v) if not stk else Y(acc + v) - Y(acc); yy = y0 + h - (Y(acc + v) if stk else Y(v))
                out += f'<rect x="{xx + (1 if len(S) > 1 and not stk else 0):.1f}" y="{yy:.1f}" width="{bw - (2 if len(S) > 1 and not stk else 0):.1f}" height="{max(hh, 0):.1f}" rx="3" fill="{col(si, s)}"/>'
                if p.get('values'): out += text(xx + bw / 2, yy - 5 if not stk else yy + hh / 2 + 4, num(v, p.get('vfmt')), 11 if bw > 22 else 9, INK if not stk else '#fff', weight=600)
                if stk: acc += v
            ls = wrap(c, fs, band - 6)
            out += ''.join(text(bx + band / 2, y0 + h + 18 + k * 15, l, fs, INK) for k, l in enumerate(ls))
        out += f'<path d="M{x0} {y0}V{y0 + h}H{x0 + w}" fill="none" stroke="{AXIS}" stroke-width="1.4"/>'
    return out + lg

COLOR_OF = {}   # one colour per label in all the pies of a chart
def pcol(label, i): return COLOR_OF.get(label, PAL[i % len(PAL)])
def pie_panel(p, x, y, W, H):
    out, th = frame_title(p, x, y, W); sl = p['slices']; tot = sum(s['value'] for s in sl) or 1
    own = not p.get('_shared')   # its own legend on the right (a single pie), or one legend under all the pies
    lgw = min(230, max(tw(f"{s['label']}  {num(s['value'], p.get('fmt', '{}%'))}", 12) for s in sl) + 30) if own else 0
    r = min((W - lgw - 40) / 2, (H - th - 30 - (24 if p.get('note') else 0)) / 2)
    cx, cy = (x + 20 + r) if own else (x + W / 2), y + th + 14 + r
    a = -math.pi / 2
    for i, s in enumerate(sl):
        f = s['value'] / tot; b = a + f * 2 * math.pi; c = s.get('color') or pcol(s['label'], i)
        if f >= .999: out += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{c}"/>'
        elif f > 0:
            large = 1 if b - a > math.pi else 0
            out += f'<path d="M{cx:.1f} {cy:.1f}L{cx + r * math.cos(a):.1f} {cy + r * math.sin(a):.1f}A{r:.1f} {r:.1f} 0 {large} 1 {cx + r * math.cos(b):.1f} {cy + r * math.sin(b):.1f}Z" fill="{c}" stroke="#fff" stroke-width="2"/>'
        if f >= .07:
            m = (a + b) / 2; out += text(cx + r * .64 * math.cos(m), cy + r * .64 * math.sin(m) + 5, num(s['value'], p.get('fmt', '{}%')), 13 if r > 80 else 11, '#fff', weight=700)
        a = b
    lx, ly = x + 40 + 2 * r, cy - len(sl) * 11 + 6
    for i, s in (enumerate(sl) if own else []):
        out += f'<rect x="{lx}" y="{ly + i * 22 - 10}" width="12" height="12" rx="3" fill="{s.get("color") or pcol(s["label"], i)}"/>' + text(lx + 20, ly + i * 22 + 1, s['label'], 12, INK, 'start') + text(lx + lgw - 8, ly + i * 22 + 1, num(s['value'], p.get('fmt', '{}%')), 12, MUTED, 'end', 600)
    if p.get('note'): out += text(cx, cy + r + 22, p['note'], 12, MUTED, weight=600)
    return out

def table_cols(p, W, fs=12.5):   # column widths, and how many lines the header row needs
    head, rows = p['head'], p['rows']; n = len(head); cellsOf = lambda r: r['cells'] if isinstance(r, dict) else r
    cw = [max(tw(str(cellsOf(r)[j]), fs) for r in [head] + rows) + 22 for j in range(n)]
    cw[0] = max(cw[0], 1.2 * sum(cw[1:]) / max(1, n - 1)) if n > 1 else cw[0]
    sc = (W - 20) / sum(cw); cw = [c * sc for c in cw]
    return cw, max(len(wrap(h, fs, cw[j] - 12)) for j, h in enumerate(head))
def table_panel(p, x, y, W, H):
    out, th = frame_title(p, x, y, W); head, rows = p['head'], p['rows']; n = len(head)
    fs = 12.5; rh = 28; cellsOf = lambda r: r['cells'] if isinstance(r, dict) else r
    cw, _ = table_cols(p, W, fs)
    x0, y0 = x + 10, y + th + 12
    hl = max(len(wrap(h, fs, cw[j] - 12)) for j, h in enumerate(head)); hh = 12 + 15 * hl
    out += f'<rect x="{x0}" y="{y0}" width="{W - 20}" height="{hh}" rx="8" fill="{PAL[0]}"/>'
    cx = x0
    for j, hd in enumerate(head):
        ls = wrap(hd, fs, cw[j] - 12)
        out += ''.join(text(cx + (12 if j == 0 else cw[j] / 2), y0 + hh / 2 + 5 + (k - (len(ls) - 1) / 2) * 15, l, fs, '#fff', 'start' if j == 0 else 'middle', 650) for k, l in enumerate(ls))
        cx += cw[j]
    for i, r in enumerate(rows):
        yy = y0 + hh + i * rh
        bold = isinstance(r, dict)
        cells = r['cells'] if bold else r
        if i % 2 == 0 or bold: out += f'<rect x="{x0}" y="{yy}" width="{W - 20}" height="{rh}" fill="{"#e8eefb" if bold else SOFT}"/>'
        cx = x0
        for j, c in enumerate(cells):
            out += text(cx + (12 if j == 0 else cw[j] / 2), yy + rh / 2 + 5, c, fs, INK, 'start' if j == 0 else 'middle', 650 if (j == 0 or bold) else 400)
            cx += cw[j]
    out += f'<rect x="{x0}" y="{y0}" width="{W - 20}" height="{hh + len(rows) * rh}" rx="8" fill="none" stroke="{GRID}"/>'
    return out

# process diagrams: boxes on a grid, joined by arrows
FLOW_GAP_X, FLOW_GAP_Y = 46, 54
def flow_layout(p, W):
    th = 10 + 19 * len(wrap(p['title'], 15, W - 20)) if p.get('title') else 0
    gx = p.get('gap', FLOW_GAP_X); C = p.get('cols') or 1 + max(n['col'] + n.get('span', 1) - 1 for n in p['nodes']); cw = W / C
    R = 1 + max(n['row'] for n in p['nodes'])
    for n in p['nodes']:
        kind = n.get('kind', 'step'); w = n.get('span', 1) * cw - gx
        n['_w'] = w; tl = wrap(n.get('title', ''), 13.5, w - (64 if n.get('step') else 22)) if n.get('title') else []
        ll = [l for x in n.get('lines', []) for l in wrap(x, 12, w - 22)]
        n['_tl'], n['_ll'] = tl, ll
        n['_h'] = 18 + 18 * len(tl) + 16 * len(ll) + (4 if tl and ll else 0) if kind != 'text' else 6 + 18 * len(tl) + 16 * len(ll)
    rowh = [max([n['_h'] for n in p['nodes'] if n['row'] == r] or [30]) for r in range(R)]
    top = th + 8; ys = []
    for r in range(R): ys.append(top + rowh[r] / 2); top += rowh[r] + FLOW_GAP_Y
    for n in p['nodes']: n['_cx'] = (n['col'] + n.get('span', 1) / 2) * cw; n['_cy'] = ys[n['row']]
    return th, top - FLOW_GAP_Y + 6
def flow_panel(p, x, y, W, H):
    out, th = frame_title(p, x, y, W); flow_layout(p, W)
    N = {n['id']: n for n in p['nodes']}; arrow = '#7c849e'
    out += f'<defs><marker id="fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="{arrow}"/></marker></defs>'
    box = lambda n: (x + n['_cx'] - n['_w'] / 2, y + n['_cy'] - n['_h'] / 2, n['_w'], n['_h'])
    for e in p.get('edges', []):
        a, b = N[e['from']], N[e['to']]; ax, ay, aw, ah = box(a); bx, by, bw, bh = box(b)
        acx, acy, bcx, bcy = ax + aw / 2, ay + ah / 2, bx + bw / 2, by + bh / 2
        if a['row'] == b['row']:
            x1, x2 = (ax + aw, bx) if bcx > acx else (ax, bx + bw); pts = [(x1, acy), (x2, acy)]
        elif abs(acx - bcx) < 1:
            y1, y2 = (ay + ah, by) if bcy > acy else (ay, by + bh); pts = [(acx, y1), (acx, y2)]
        elif e.get('via') == 'v':   # down/up first, then across
            y1 = ay + ah if bcy > acy else ay; x2 = bx if bcx > acx else bx + bw; pts = [(acx, y1), (acx, bcy), (x2, bcy)]
        else:   # across first, then down/up
            x1 = ax + aw if bcx > acx else ax; y2 = by if bcy > acy else by + bh; pts = [(x1, acy), (bcx, acy), (bcx, y2)]
        d = 'M' + ' L'.join(f'{px:.1f} {py:.1f}' for px, py in pts)
        out += f'<path d="{d}" fill="none" stroke="{arrow}" stroke-width="2" stroke-linejoin="round"{" stroke-dasharray=\"5 4\"" if e.get("dashed") else ""} marker-end="url(#fa)"/>'
        if e.get('label'):
            (p1x, p1y), (p2x, p2y) = pts[0], pts[1]; mx, my = (p1x + p2x) / 2, (p1y + p2y) / 2
            ls = wrap(e['label'], 11.5, max(60, abs(p2x - p1x) - 6) if p1y == p2y else 120)
            if p1y == p2y: out += ''.join(text(mx, my - 8 - 14 * (len(ls) - 1 - i), l, 11.5, MUTED, weight=600) for i, l in enumerate(ls))
            else: out += ''.join(text(mx + 8, my + 4 + 14 * (i - (len(ls) - 1) / 2), l, 11.5, MUTED, 'start', 600) for i, l in enumerate(ls))
    for n in p['nodes']:
        bx, by, bw, bh = box(n); kind = n.get('kind', 'step'); c = PAL[n.get('group', 0) % len(PAL)]
        if kind == 'step': out += f'<rect x="{bx:.1f}" y="{by:.1f}" width="{bw:.1f}" height="{bh:.1f}" rx="10" fill="#fff"/><rect x="{bx:.1f}" y="{by:.1f}" width="{bw:.1f}" height="{bh:.1f}" rx="10" fill="{c}" fill-opacity=".07" stroke="{c}" stroke-width="2"/>'
        elif kind == 'io': out += f'<rect x="{bx:.1f}" y="{by:.1f}" width="{bw:.1f}" height="{bh:.1f}" rx="{min(bh / 2, 16):.1f}" fill="{SOFT}" stroke="{AXIS}" stroke-width="1.4" stroke-dasharray="4 3"/>'
        tx = bx + bw / 2; yy = by + (22 if kind != 'text' else 16) - (0 if n['_tl'] else 4)
        if n.get('step'):
            out += f'<circle cx="{bx + 22:.1f}" cy="{by + 19:.1f}" r="11" fill="{c}"/>' + text(bx + 22, by + 23.5, n['step'], 12, '#fff', weight=700)
        if n.get('step'): tx = bx + (bw + 30) / 2   # the title sits to the right of the number
        for l in n['_tl']: out += text(tx, yy + 2, l, 13.5, INK, weight=650); yy += 18
        if n['_tl'] and n['_ll']: yy += 4
        for l in n['_ll']: out += text(bx + bw / 2, yy, l, 12, MUTED); yy += 16
    return out

DRAW = {'line': line_panel, 'bar': bar_panel, 'pie': pie_panel, 'table': table_panel, 'flow': flow_panel}
def size(p):
    t = p['type']; tl = len(wrap(p.get('title', ''), 15, 520)) if p.get('title') else 0
    if t == 'flow': w = p.get('w', 760); return w, flow_layout(p, w)[1]
    if t == 'table': return p.get('w', 640), (10 + 19 * tl if tl else 0) + 12 + 12 + 15 * table_cols(p, p.get('w', 640))[1] + 28 * len(p['rows']) + 10
    if t == 'pie': return p.get('w', 520), p.get('h', 300 + 19 * tl)
    if t == 'bar' and p.get('orient') == 'h': return p.get('w', 640), p.get('h', 90 + 19 * tl + len(p['cats']) * max(30, 14 * len(p['series']) + 12))
    return p.get('w', 640), p.get('h', 400)

def chart(c):
    P = c['panels']; pies = [p for p in P if p['type'] == 'pie']
    COLOR_OF.clear()
    for p in pies:
        for s in p['slices']:
            if s['label'] not in COLOR_OF: COLOR_OF[s['label']] = PAL[len(COLOR_OF) % len(PAL)]
    shared = len(pies) > 1 and len(pies) == len(P)
    for p in pies: p['_shared'] = shared; p.setdefault('w', 300 if shared else 520); p.setdefault('h', (250 if shared else 300) + (19 * len(wrap(p['title'], 15, 280)) if p.get('title') else 0) + (20 if p.get('note') else 0))
    lay = c.get('layout', 'row' if len(P) > 1 and all(p['type'] == 'pie' for p in P) else 'col' if len(P) > 1 else 'row')
    sizes = [size(p) for p in P]
    head = 0; body = []
    Wc = max(360, sum(s[0] for s in sizes) + 20 * (len(P) - 1) if lay == 'row' else max(s[0] for s in sizes))
    if c.get('title'):   # wrap the title to the drawing's own width
        tl = wrap(c['title'], 18, Wc + 10); head = 24 + 22 * len(tl)
        body.append(''.join(text(0, 30 + 22 * i, l, 18, INK, weight=700) for i, l in enumerate(tl)))
    if c.get('sub'): body.append(text(0, head + 6, c['sub'], 13, MUTED)); head += 22
    if lay == 'row':
        W = sum(s[0] for s in sizes) + 20 * (len(P) - 1); H = max(s[1] for s in sizes); x = 0
        for p, (w, h) in zip(P, sizes): body.append(DRAW[p['type']](p, x, head, w, H)); x += w + 20
    else:
        W = max(s[0] for s in sizes); H = sum(s[1] for s in sizes) + 16 * (len(P) - 1); yy = head
        for p, (w, h) in zip(P, sizes): body.append(DRAW[p['type']](p, (W - w) / 2, yy, w, h)); yy += h + 16
        H = yy - head - 16
    if shared:   # one legend for all the pies, under them
        lg, lh = legend([(k, v, 'box', None) for k, v in COLOR_OF.items()], 0, head + H + 26, W)
        lw = max(len(lg) and 0, 0)
        body.append(f'<g>{lg}</g>'); H += lh + 16
    W = max(W, 360)
    nl = wrap(c['note'], 11.5, W - 24) if c.get('note') else []   # the footnote, wrapped to the drawing's width
    tot_h = head + H + (26 + 16 * (len(nl) - 1) if nl else 6)
    body += [text(12, tot_h - 8 - 16 * (len(nl) - 1 - i), l, 11.5, MUTED, 'start') for i, l in enumerate(nl)]
    # centre the overall title and subtitle
    out = []
    for part in body[: (1 if c.get('title') else 0) + (1 if c.get('sub') else 0)]:
        out.append(part.replace('x="0.0"', f'x="{W / 2:.1f}"'))
    out += body[len(out):]
    alt = esc(c.get('alt') or c.get('title') or 'Chart')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -6 {W + 28:.0f} {tot_h + 14:.0f}" width="{W + 28:.0f}" height="{tot_h + 14:.0f}" role="img" aria-label="{alt}" {FONT}>'
            f'<title>{alt}</title><rect x="-14" y="-6" width="{W + 28:.0f}" height="{tot_h + 14:.0f}" fill="#fff"/>{"".join(out)}</svg>\n')

if __name__ == '__main__':
    data = json.load(open(os.path.join(HERE, 'data', 'wt1-model-charts.json')))
    only = {int(a) for a in sys.argv[1:]}
    os.makedirs(OUT, exist_ok=True)
    for c in data:
        if only and c['num'] not in only: continue
        open(os.path.join(OUT, f"s{c['num']:02d}.svg"), 'w').write(chart(c))
    print(f"{len(only) if only else len(data)} charts drawn into assets/lessons/wt1/models/")
    # the small pictures beside two Learn model answers (Lesson 5's tasks are tables on the page): tools/data/wt1-lesson-charts.json
    for c in json.load(open(os.path.join(HERE, 'data', 'wt1-lesson-charts.json'))):
        open(os.path.join(OUT, '..', c['file']), 'w').write(chart(c))
