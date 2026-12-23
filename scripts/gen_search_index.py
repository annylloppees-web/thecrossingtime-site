# -*- coding: utf-8 -*-
"""Gera search-index.json, a lista usada pela pagina busca.html.

Junta os cards da pagina inicial (index.html e home-grid-rest.html), o que ja
estava no indice e, para as demais, o que esta escrito na propria materia.
Corre na raiz do repositorio, sem dependencias: python3 scripts/gen_search_index.py
O Netlify corre este script a cada publicacao (netlify.toml).
"""
import glob
import html
import json
import os
import re

MES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ']
CLS = {'pt': ('ng-pt', 'xpt', 'lang-pt'), 'fr': ('ng-fr', 'xfr', 'lang-fr'), 'en': ('ng-en',)}
AREAS = [('imigracao', r'imigra|visto|titre|préfecture|naturaliza|asilo|anef'),
         ('economia', r'econom|imposto|fiscal|juros|infla|finan|consumo'),
         ('saude', r'saúde|saude|hospital|médic'), ('cultura', r'cultura|música|cinema|museu|livro|memória'),
         ('brasil', r'brasil'), ('franca', r'frança|paris'), ('mundo', r'mundo|europa|internacional|geopol')]


# a pagina de busca filtra por estas areas; as outras entram na mais proxima
NOMES = {'franca': ['França', 'France', 'France'], 'brasil': ['Brasil', 'Brésil', 'Brazil'],
         'imigracao': ['Imigração', 'Immigration', 'Immigration'], 'economia': ['Economia', 'Économie', 'Economy'],
         'mundo': ['Mundo', 'Monde', 'World'], 'sociedade': ['Sociedade', 'Société', 'Society'],
         'saude': ['Saúde', 'Santé', 'Health'], 'cultura': ['Cultura', 'Culture', 'Culture'],
         'mobilidade': ['Mobilidade', 'Mobilité', 'Mobility']}
JUNTAR = {'geopolitica': 'mundo', 'politica': 'mundo', 'cooperacao': 'mundo', 'esporte': 'cultura'}


def area_final(k, c):
    if re.match(r'civ_|dossie_', k):
        return 'imigracao'
    c = (c or '').split(' ')[0]
    return c if c in NOMES else JUNTAR.get(c, 'sociedade')


def clean(t):
    t = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', t or ''))).strip()
    t = re.sub(r'\s+([,.;])', r'\1', t)
    t = re.sub(r'(?<=\d)\s*\u2013\s*(?=\d)', '-', t)
    return re.sub(r',\s*,', ',', re.sub(r'\s*[\u2014\u2013]\s*', ', ', t)).strip(' ,')


def element(s, start):
    """conteudo do elemento cuja tag de abertura comeca em start"""
    m = re.compile(r'<(\w+)[^>]*>').match(s, start)
    if not m:
        return ''
    depth, tag = 1, m.group(1)
    for x in re.compile(r'<(/?)%s\b[^>]*>' % tag).finditer(s, m.end()):
        depth += -1 if x.group(1) else 1
        if not depth:
            return s[m.end():x.start()]
    return ''


def langs(block):
    out = []
    for l in ('pt', 'fr', 'en'):
        m = re.search(r'<\w+[^>]*class="[^"]*\b(?:%s)\b[^"]*"[^>]*>' % '|'.join(CLS[l]), block)
        out.append(clean(element(block, m.start())) if m else '')
    return out


def full(t):
    """sem traducao, repete o texto que existe para o resultado nunca sair vazio"""
    pt = t[0] or t[1] or t[2]
    return [pt, t[1] or pt, t[2] or t[1] or pt]


def attr(tag, name):
    m = re.search(r'\b%s="([^"]*)"' % name, tag)
    return clean(m.group(1)) if m else ''


def cards():
    out = {}
    for f in ('index.html', 'home-grid-rest.html'):
        if not os.path.exists(f):
            continue
        s = open(f, encoding='utf-8').read()
        for m in re.finditer(r'<div class="mat-card[^"]*"[^>]*>', s):
            k = re.search(r"openMateria\('([^']+)'", m.group(0))
            if not k or k.group(1) in out:
                continue
            c, tag = element(s, m.start()), m.group(0)
            tit = re.search(r'<h3[^>]*>(.*?)</h3>', c, re.S)
            kick = re.search(r'<div class="mat-cover-tag"[^>]*>(.*?)</div>', c, re.S)
            img = re.search(r'<img[^>]*src="(img/[^"]+)"', c)
            dt = re.search(r'\d{1,2}º?\s+[A-Z]{3}\s+20\d\d', clean(c))
            t = langs(tit.group(1)) if tit else ['', '', '']
            if not t[0] and tit:
                t[0] = clean(tit.group(1))
            if not t[0]:
                continue
            out[k.group(1)] = {'t': full(t), 'tag': full(langs(kick.group(1))) if kick else ['', '', ''],
                               'd': [attr(tag, 'data-dek-' + l) for l in ('pt', 'fr', 'en')],
                               'c': attr(tag, 'data-cat'), 'a': attr(tag, 'data-author'),
                               'dt': dt.group(0) if dt else '', 'th': img.group(1) if img else ''}
    return out


def article(k, s):
    head, body = s[:s.find('<body')], s[s.find('<body'):]
    h1s = [(m.group(0), m.group(1)) for m in re.finditer(r'<h1[^>]*>(.*?)</h1>', body, re.S)]
    t = langs(' '.join(x[0] for x in h1s)) if h1s else ['', '', '']
    title = clean((re.search(r'<title[^>]*>(.*?)</title>', head, re.S) or [None, ''])[1])
    title = re.split(r'\s+[·|]\s+The Crossing Time|, The Crossing Time', title)[0].strip()
    if not t[0]:
        t[0] = title if title and title != 'The Crossing Time' else (clean(h1s[0][1]) if h1s else '')
    d = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', head)
    au = re.search(r'data-author="([^"]+)"', body[:400]) or re.search(r'"author"\s*:\s*\{[^}]*"name"\s*:\s*"([^"]+)"', s)
    img = re.search(r'<img[^>]*src="(?:\.\./|/)(img/[^"]+)"', body)
    th = 'img/cards/%s.webp' % k
    if not os.path.exists(th):
        th = img.group(1) if img and os.path.exists(img.group(1).split('?')[0]) else ''
    area = next((a for a, p in AREAS if re.search(p, (t[0] + ' ' + (d.group(1) if d else '')).lower())), 'sociedade')
    return {'t': full(t), 'tag': ['', '', ''], 'd': [clean(d.group(1)) if d else '', '', ''], 'c': area,
            'a': clean(au.group(1)) if au else '', 'dt': '', 'th': th}


def iso(s):
    m = re.search(r'"datePublished"\s*:\s*"(20\d\d)-(\d\d)-(\d\d)', s)
    return '-'.join(m.groups()) if m else ''


def iso_card(dt):
    m = re.match(r'(\d{1,2})º?\s+([A-Z]{3})\s+(20\d\d)', dt or '')
    return '%s-%02d-%02d' % (m.group(3), MES.index(m.group(2)) + 1, int(m.group(1))) if m and m.group(2) in MES else ''


def main():
    try:
        old = {x['k']: x for x in json.load(open('search-index.json', encoding='utf-8'))}
    except Exception:
        old = {}
    home = open('index.html', encoding='utf-8').read()
    vip = re.search(r'TCT_VIPKEYS\s*=\s*\{(.*?)\}', home, re.S)
    vip = set(re.findall(r"'([^']+)'\s*:", vip.group(1))) if vip else set()
    crd, out = cards(), []
    for f in sorted(glob.glob('materias/*.html')):
        k = os.path.basename(f)[:-5]
        s = open(f, encoding='utf-8', errors='replace').read()
        if re.search(r'http-equiv="refresh"', s[:6000], re.I):
            continue
        if k not in vip and re.search(r'name=["\']robots["\'][^>]*noindex', s[:6000], re.I):
            continue
        r = article(k, s)
        for src in (old.get(k), crd.get(k)):
            for campo in ('t', 'tag', 'd', 'c', 'a', 'dt', 'th'):
                v = (src or {}).get(campo)
                if v and v != ['', '', '']:
                    r[campo] = v
        if not r['t'][0]:
            continue
        r['c'] = area_final(k, r['c'])
        if not r['tag'][0]:
            r['tag'] = NOMES[r['c']]
        data = iso_card(r['dt']) or iso(s)
        if data and not r['dt']:
            r['dt'] = '%d %s %s' % (int(data[8:]), MES[int(data[5:7]) - 1], data[:4])
        out.append((data, dict(k=k, ig=False, **{c: r[c] for c in ('t', 'tag', 'd', 'c', 'a', 'dt', 'th')})))
    out.sort(key=lambda x: x[0], reverse=True)
    if len(out) < 100:
        raise SystemExit('indice pequeno demais (%d), mantido o anterior' % len(out))
    with open('search-index.json', 'w', encoding='utf-8') as fh:
        json.dump([x[1] for x in out], fh, ensure_ascii=False, separators=(',', ':'))
    print('search-index.json gerado com %d materias.' % len(out))


if __name__ == '__main__':
    main()
