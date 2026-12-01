/* tct-guias.js: faixa "Guias e ferramentas" reutilizavel (home, materias, editorias, imigracao).
   window.tctGuiasMount(doc, opts): insere a faixa no documento informado.
   opts.before: elemento antes do qual inserir; opts.parent: elemento onde acrescentar; opts.compact: versao curta. */
(function () {
  var ITEMS = [
    { k: 'g', h: 'guia-rapido-nivel-frances.html',
      t: ['Nível de francês: A2, B1 ou B2', 'Niveau de français : A2, B1 ou B2', 'French level: A2, B1 or B2'],
      d: ['O que cada pedido exige e como comprovar.', 'Ce que chaque demande exige et comment le prouver.', 'What each application requires and how to prove it.'] },
    { k: 'g', h: 'guia-rapido-perdao-mei.html',
      t: ['Perdão das dívidas do MEI', 'Remise des dettes du MEI', 'MEI debt forgiveness'],
      d: ['O que é perdoado, quando e a condição.', 'Ce qui est effacé, quand et à quelle condition.', 'What is forgiven, when and on what condition.'] },
    { k: 'g', h: 'guia-rapido-carta-fertilidade.html',
      t: ['Mensagem da Assurance Maladie aos 29 anos', "Message de l'Assurance Maladie à 29 ans", 'Assurance Maladie message at 29'],
      d: ['O que informa, o que fazer e quanto custa.', 'Ce qu’il indique, quoi faire et combien ça coûte.', 'What it says, what to do and what it costs.'] },
    { k: 'f', h: 'ferramenta-titre-de-sejour.html',
      t: ['Titre de séjour passo a passo', 'Titre de séjour pas à pas', 'Residence permit step by step'],
      d: ['Roteiro por situação, com fontes oficiais.', 'Parcours selon la situation, sources officielles.', 'A route by situation, with official sources.'] },
    { k: 'f', h: 'ferramenta-orcamento-franca.html',
      t: ['Calculadora de orçamento mensal', 'Calculateur de budget mensuel', 'Monthly budget calculator'],
      d: ['Some os seus custos e compare com referências oficiais.', 'Additionnez vos coûts et comparez aux repères officiels.', 'Add up your costs and compare with official benchmarks.'] },
    { k: 'f', h: 'ferramenta-checklist-chegada.html',
      t: ['Checklist de chegada à França', 'Checklist d’arrivée en France', 'Arrival checklist for France'],
      d: ['O que fazer nos primeiros dias, com progresso salvo.', 'Quoi faire les premiers jours, avec progression enregistrée.', 'What to do in the first days, with saved progress.'] }
  ];
  var TAG = { g: ['Guia rápido', 'Guide rapide', 'Quick guide'], f: ['Ferramenta', 'Outil', 'Tool'] };
  var HEAD = ['Guias e ferramentas', 'Guides et outils', 'Guides and tools'];
  var SUB = ['Serviço prático para quem vive entre dois países', 'Un service pratique pour ceux qui vivent entre deux pays', 'Practical help for people living between two countries'];
  var ALL = ['Ver todos os guias e ferramentas', 'Voir tous les guides et outils', 'See all guides and tools'];

  var CSS = '.tgb{box-sizing:border-box;margin:36px 0;padding:22px 24px 20px;background:#F4F2ED;border-top:3px solid #C6A15B;font-family:Jost,Arial,sans-serif;color:#0E1A2B;clear:both}'
    + '.tgb *{box-sizing:border-box}'
    + '.tgb .tgb-h{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 16px;margin:0 0 14px}'
    + '.tgb .tgb-h h2{font:700 24px/1.15 "Cormorant Garamond",Georgia,serif;margin:0;color:#0E1A2B}'
    + '.tgb .tgb-h p{margin:0;font-size:14px;color:#5a6472}'
    + '.tgb .tgb-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}'
    + '.tgb.tgb-c .tgb-g{grid-template-columns:repeat(2,minmax(0,1fr))}'
    + '.tgb a.tgb-i{display:block;background:#fff;border:1px solid rgba(14,26,43,.14);padding:12px 14px;text-decoration:none;color:#0E1A2B;min-width:0}'
    + '.tgb a.tgb-i:hover{border-color:#C6A15B}'
    + '.tgb .tgb-t{display:block;font:700 10.5px Jost,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#9c7a33;margin-bottom:3px}'
    + '.tgb .tgb-n{display:block;font:600 18px/1.2 "Cormorant Garamond",Georgia,serif;margin-bottom:3px}'
    + '.tgb .tgb-d{display:block;font-size:12.5px;line-height:1.4;color:#5a6472}'
    + '.tgb a.tgb-all{display:inline-block;margin-top:14px;font:700 11px Jost,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#0E1A2B;border-bottom:2px solid #C6A15B;text-decoration:none;padding-bottom:2px}'
    + '.tgb [data-gl]{display:none}.tgb[data-lang="pt"] [data-gl="pt"],.tgb[data-lang="fr"] [data-gl="fr"],.tgb[data-lang="en"] [data-gl="en"]{display:inline}'
    + '.tgb[data-lang] .tgb-n[data-gl],.tgb[data-lang] .tgb-d[data-gl]{}'
    + '@media(max-width:820px){.tgb .tgb-g,.tgb.tgb-c .tgb-g{grid-template-columns:1fr}.tgb{padding:18px 16px}}';

  function lang(doc) {
    var b = doc.body, l = '';
    try { l = b.getAttribute('lang-mode') || b.getAttribute('data-lang') || ''; } catch (e) {}
    if (!l) { try { l = (doc.defaultView.localStorage.getItem('tct-lang')) || ''; } catch (e) {} }
    return (l === 'fr' || l === 'en') ? l : 'pt';
  }
  function S(a, tag) { return '<' + tag + ' data-gl="pt">' + a[0] + '</' + tag + '><' + tag + ' data-gl="fr">' + a[1] + '</' + tag + '><' + tag + ' data-gl="en">' + a[2] + '</' + tag + '>'; }
  function base(doc) { return (doc.defaultView && /\/materias\//.test(doc.defaultView.location.pathname)) ? '../' : ''; }

  function html(doc, compact) {
    var p = base(doc);
    var h = '<div class="tgb-h"><h2>' + S(HEAD, 'span') + '</h2><p>' + S(SUB, 'span') + '</p></div><div class="tgb-g">';
    (compact ? ITEMS.slice(0, 4) : ITEMS).forEach(function (x) {
      h += '<a class="tgb-i" target="_top" href="' + p + x.h + '"><span class="tgb-t">' + S(TAG[x.k], 'span') + '</span><span class="tgb-n">' + S(x.t, 'span') + '</span><span class="tgb-d">' + S(x.d, 'span') + '</span></a>';
    });
    return h + '</div><a class="tgb-all" target="_top" href="' + p + 'guias.html">' + S(ALL, 'span') + ' &rarr;</a>';
  }

  window.tctGuiasMount = function (doc, opts) {
    try {
      opts = opts || {};
      if (!doc || !doc.body || doc.getElementById('tgb-box')) return null;
      if (!doc.getElementById('tgb-css')) {
        var st = doc.createElement('style'); st.id = 'tgb-css'; st.textContent = CSS; (doc.head || doc.body).appendChild(st);
      }
      var box = doc.createElement('aside'); box.id = 'tgb-box'; box.className = 'tgb' + (opts.compact ? ' tgb-c' : '');
      box.innerHTML = html(doc, opts.compact);
      box.setAttribute('data-lang', lang(doc));
      var sync = function () { box.setAttribute('data-lang', lang(doc)); };
      try { new doc.defaultView.MutationObserver(sync).observe(doc.body, { attributes: true, attributeFilter: ['lang-mode', 'data-lang'] }); } catch (e) {}
      doc.addEventListener('click', function () { setTimeout(sync, 60); }, true);
      if (opts.before && opts.before.parentNode) opts.before.parentNode.insertBefore(box, opts.before);
      else (opts.parent || doc.body).appendChild(box);
      return box;
    } catch (e) { return null; }
  };
  window.tctGuiasHtml = html;
})();
