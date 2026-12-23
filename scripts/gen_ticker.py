# -*- coding: utf-8 -*-
"""Refaz a faixa "Últimas" no HTML da home (pt, fr e en) com as matérias mais
recentes da grelha #mat-grid. Assim quem lê a página sem JavaScript também vê
notícias atuais. O script tct-ticker-auto continua a fazer o mesmo no navegador.

Corre na raiz do repositório: python3 scripts/gen_ticker.py
"""
import re

PAGES = ['index.html', 'fr/index.html', 'en/index.html']
MAX = 14


def items(page):
    start = page.find('id="mat-grid"')
    if start < 0:
        return []
    out = []
    for card in re.split(r'(?=<[a-z]+[^>]*class="mat-card\b)', page[start:])[1:]:
        tag = card[:card.find('>') + 1]
        key = re.search(r"openMateria\('([^']+)'\)", tag)
        title = re.search(r'<(\w+)[^>]*class="mat-cover-title[^>]*>(.*?)</\1>', card, re.S)
        if not key or not title:
            continue
        cat = re.search(r'data-cat="([^"]*)"', tag)
        cat = cat.group(1) if cat else ''
        if not cat:
            m = re.search(r'class="mat-cover-tag.*?class="ng-(?:pt|fr|en)"[^>]*>([^<]*)', card, re.S)
            cat = m.group(1).split('·')[0].strip() if m else ''
        cat = cat[:1].upper() + cat[1:]
        text = re.sub(r'</?a\b[^>]*>', '', title.group(2)).strip()
        out.append('<a class="tk-it" onclick="openMateria(\'%s\')" href="materias/%s.html" data-tct-ml>'
                   '<i class="tk-d">&#9670;</i>%s%s</a>'
                   % (key.group(1), key.group(1),
                      '<em class="tk-cat">%s</em>' % cat if cat else '', text))
        if len(out) == MAX:
            break
    return out


for path in PAGES:
    with open(path, encoding='utf-8', newline='') as f:
        page = f.read()
    new = items(page)
    if len(new) < 5:
        print('faixa: %s sem matérias suficientes, mantida' % path)
        continue
    # duas vezes: a animação anda meia faixa e recomeça sem salto
    body = ''.join(new) * 2
    page, n = re.subn(r'(<div class="tk-fita">).*?(</div>)',
                      lambda m: m.group(1) + body + m.group(2), page, count=1, flags=re.S)
    if n:
        with open(path, 'w', encoding='utf-8', newline='') as f:
            f.write(page)
    print('faixa: %s, %d matérias' % (path, len(new)))
