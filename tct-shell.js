/* THE CROSSING TIME: topo e menu lateral padrao das paginas internas (v264).
   Mesmo cabecalho e mesmo menu lateral da pagina inicial. Um unico arquivo para todas as paginas. */
(function () {
  if (window.__tctShell) return;
  window.__tctShell = 1;
  try { if (window.self !== window.top) return; } catch (e) { return; }

  var LANGS = ['pt', 'fr', 'en'];
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;'); }
  function T(a, b, c) {
    return '<span data-t="pt">' + a + '</span><span data-t="fr">' + b + '</span><span data-t="en">' + c + '</span>';
  }
  function A(href, a, b, c, cls) {
    var ext = /^https?:|^mailto:/.test(href);
    return '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + esc(href) + '"' + (ext && href.indexOf('mailto:') !== 0 ? ' target="_blank" rel="noopener"' : '') + '>' + T(a, b, c) + '</a>';
  }

  /* ---------- dados do menu ---------- */
  var MAT = 'index.html#materias';
  function MC(k) { return 'index.html#materias-' + k; }
  var NAV = [
    { l: ['Início', 'Accueil', 'Home'], h: 'index.html' },
    { l: ['Revista', 'Revue', 'Magazine'], m: [
      ['Edições', 'Éditions', 'Issues', 'index.html#revista'],
      ['E-books', 'E-books', 'E-books', 'index.html#ebooks'],
      ['Livros', 'Livres', 'Books', 'index.html#livros']] },
    { l: ['Matérias', 'Articles', 'Articles'], m: [
      ['Todas as matérias', 'Tous les articles', 'All articles', MAT],
      ['França', 'France', 'France', 'franca.html'],
      ['Brasil', 'Brésil', 'Brazil', 'brasil.html'],
      ['Imigração', 'Immigration', 'Immigration', 'imigracao.html'],
      ['Economia', 'Économie', 'Economy', 'economia.html'],
      ['Investimentos', 'Investissements', 'Investments', 'investimentos.html'],
      ['Mundo', 'Monde', 'World', 'mundo.html'],
      ['Moda e Fotografia', 'Mode et Photographie', 'Fashion and Photography', 'moda.html']] },
    { l: ['Colunas', 'Chroniques', 'Columns'], m: [
      ['Colunistas', 'Chroniqueurs', 'Columnists', 'index.html#colunas'],
      ['Blog', 'Blog', 'Blog', 'index.html#blog'],
      ['Culinária', 'Cuisine', 'Cooking', 'culinaria.html']] },
    { l: ['Moda, Beleza e Foto', 'Mode, Beauté et Photo', 'Fashion, Beauty and Photo'], h: 'moda.html' },
    { l: ['Entrevistas', 'Entretiens', 'Interviews'], h: 'entrevistas.html' },
    { l: ['Reportagens', 'Reportages', 'Reports'], h: 'reportagens.html' },
    { l: ['Imigração', 'Immigration', 'Immigration'], m: [
      ['Dossiês de imigração', 'Dossiers immigration', 'Immigration dossiers', 'index.html#civique'],
      ['Emprego', 'Emploi', 'Jobs', 'imigracao-emprego.html'],
      ['Moradia', 'Logement', 'Housing', 'imigracao-moradia.html'],
      ['Direitos', 'Droits', 'Rights', 'imigracao-direitos.html'],
      ['Informações úteis', 'Informations utiles', 'Useful information', 'imigracao-informacoes.html'],
      ['Desaparecidos', 'Disparus', 'Missing persons', 'index.html#missing']] },
    { l: ['Guias e ferramentas', 'Guides et outils', 'Guides and tools'], m: [
      ['Todos os guias e ferramentas', 'Tous les guides et outils', 'All guides and tools', 'guias.html'],
      ['Nível de francês', 'Niveau de français', 'French level', 'guia-rapido-nivel-frances.html'],
      ['Perdão das dívidas do MEI', 'Remise des dettes du MEI', 'MEI debt forgiveness', 'guia-rapido-perdao-mei.html'],
      ['Assurance Maladie aos 29 anos', 'Assurance Maladie à 29 ans', 'Assurance Maladie at 29', 'guia-rapido-carta-fertilidade.html'],
      ['Titre de séjour passo a passo', 'Titre de séjour pas à pas', 'Residence permit step by step', 'ferramenta-titre-de-sejour.html'],
      ['Calculadora de orçamento', 'Calculateur de budget', 'Budget calculator', 'ferramenta-orcamento-franca.html'],
      ['Quanto rende no Brasil o seu euro', 'Ce que rapporte votre euro au Brésil', 'What your euro earns in Brazil', 'ferramenta-investir-brasil-euro.html'],
      ['Checklist de chegada', 'Checklist d’arrivée', 'Arrival checklist', 'ferramenta-checklist-chegada.html']] },
    { l: ['Turismo e Dicas', 'Tourisme et Conseils', 'Travel and Tips'], m: [
      ['Turismo no Brasil', 'Tourisme au Brésil', 'Travel in Brazil', 'turismo-brasil.html'],
      ['Turismo na França', 'Tourisme en France', 'Travel in France', 'turismo-franca.html'],
      ['Turismo', 'Tourisme', 'Travel', 'index.html#turismo'],
      ['Dicas', 'Conseils', 'Tips', 'index.html#dicas']] },
    { l: ['Comunidade', 'Communauté', 'Community'], m: [
      ['Editorial da semana', 'Éditorial de la semaine', 'Editorial of the week', 'editorial-da-semana.html'],
      ['Cartas dos leitores', 'Lettres des lecteurs', 'Readers’ letters', 'cartas.html'],
      ['Foto da semana', 'Photo de la semaine', 'Photo of the week', 'foto-da-semana.html'],
      ['Mural', 'Mural', 'Board', 'mural.html'],
      ['Pergunta do leitor', 'Question du lecteur', 'Ask the editors', 'pergunta-do-leitor.html'],
      ['Colabore com a TCT', 'Collaborez avec TCT', 'Contribute to TCT', 'colabore.html']] },
    { l: ['Eventos', 'Événements', 'Events'], m: [
      ['Agenda', 'Agenda', 'Calendar', 'index.html#eventos'],
      ['Sorrisos', 'Sourires', 'Smiles', 'index.html#sorrisos']] }
  ];
  var CONTATO = { l: ['Contato', 'Contact', 'Contact'], m: [
    ['Sobre a The Crossing Time','À propos de The Crossing Time','About The Crossing Time','index.html#sobre-revista'],
    ['Nossa direção','Notre direction','Our leadership','index.html#anne'],
    ['Nossa equipe','Notre équipe','Our team','equipe.html'],
    ['Fale conosco','Écrivez-nous','Contact us','index.html#contato'],
    ['Enviar matéria','Proposer un sujet','Submit an article','mailto:redaction@thecrossingtime.com?subject=Proposta%20de%20mat%C3%A9ria'],
    ['Sinalizar um conteúdo','Signaler un contenu','Report content','signaler-un-contenu.html'],
    ['Menções legais','Mentions légales','Legal notice','mentions-legales.html'],
    ['Condições de venda dos e-books','Conditions de vente des e-books','E-book terms of sale','cgv-ebooks.html'],
    ['Política de privacidade','Politique de confidentialité','Privacy policy','politique-confidentialite.html'],
    ['Assessoria jurídica','Conseil juridique','Legal counsel','conseil-juridique.html'],
    ['Carta editorial','Charte éditoriale','Editorial charter','charte-editoriale.html'],
    ['Diretrizes da redação','Lignes directrices','Newsroom guidelines','lignes-directrices.html'],
    ['Correções','Corrections','Corrections','corrections.html'],
    ['Sobre','À propos','About','a-propos.html'],
    ['Imprensa','Presse','Press','mailto:contact.presse@thecrossingtime.com?subject=Imprensa']] };

  var PANELS = {
    edit: { t: ['Editorias', 'Rubriques', 'Sections'], it: [
      ['Página principal', 'Page principale', 'Main page', MAT],
      ['França', 'France', 'France', 'franca.html'],
      ['Brasil', 'Brésil', 'Brazil', 'brasil.html'],
      ['Economia', 'Économie', 'Economy', 'economia.html'],
      ['Investimentos', 'Investissements', 'Investments', 'investimentos.html'],
      ['Mundo', 'Monde', 'World', 'mundo.html'],
      ['Sociedade', 'Société', 'Society', 'sociedade.html'],
      ['Geopolítica', 'Géopolitique', 'Geopolitics', MC('geopolitica')],
      ['Esporte', 'Sport', 'Sports', MC('esporte')],
      ['Mobilidade', 'Mobilité', 'Mobility', MC('mobilidade')]] },
    imi: { t: ['Imigração e vistos', 'Immigration et visas', 'Immigration and visas'], it: [
      ['Página principal', 'Page principale', 'Main page', 'imigracao.html'],
      ['Emprego', 'Emploi', 'Jobs', 'imigracao-emprego.html'],
      ['Moradia', 'Logement', 'Housing', 'imigracao-moradia.html'],
      ['Direitos', 'Droits', 'Rights', 'imigracao-direitos.html'],
      ['Informações', 'Informations', 'Information', 'imigracao-informacoes.html'],
      ['Dossiês de imigração', 'Dossiers immigration', 'Immigration dossiers', 'index.html#civique'],
      ['Todas as matérias do tema', 'Tous les articles du thème', 'All articles on the topic', MC('imigracao')]] },
    cult: { t: ['Cultura', 'Culture', 'Culture'], it: [
      ['Página principal', 'Page principale', 'Main page', MC('cultura')],
      ['Agenda cultural', 'Agenda culturelle', 'Cultural agenda', 'agenda-cultural.html'],
      ['Livros', 'Livres', 'Books', 'index.html#livros'],
      ['Moda e Fotografia', 'Mode et Photographie', 'Fashion and Photography', 'moda.html'],
      ['Eventos', 'Événements', 'Events', 'index.html#eventos'],
      ['Jogos', 'Jeux', 'Games', 'index.html#jogos']] },
    rev: { t: ['Revista', 'Revue', 'Magazine'], it: [
      ['Edições', 'Éditions', 'Issues', 'index.html#revista'],
      ['E-books', 'E-books', 'E-books', 'index.html#ebooks'],
      ['Livros', 'Livres', 'Books', 'index.html#livros']] },
    tur: { t: ['Turismo e dicas', 'Tourisme et conseils', 'Travel and tips'], it: [
      ['Turismo no Brasil', 'Tourisme au Brésil', 'Travel in Brazil', 'turismo-brasil.html'],
      ['Turismo na França', 'Tourisme en France', 'Travel in France', 'turismo-franca.html'],
      ['Turismo', 'Tourisme', 'Travel', 'index.html#turismo'],
      ['Dicas de viagem', 'Conseils de voyage', 'Travel tips', 'index.html#dicas']] },
    com: { t: ['Comunidade', 'Communauté', 'Community'], it: [
      ['Editorial da semana', 'Éditorial de la semaine', 'Editorial of the week', 'editorial-da-semana.html'],
      ['Cartas dos leitores', 'Lettres des lecteurs', 'Readers\' letters', 'cartas.html'],
      ['Foto da semana', 'Photo de la semaine', 'Photo of the week', 'foto-da-semana.html'],
      ['Mural', 'Mur', 'Bulletin board', 'mural.html']] },
    con: { t: ['Contato', 'Contact', 'Contact'], it: CONTATO.m },
    col: { t: ['Colunas e blogs', 'Chroniques et blogs', 'Columns and blogs'], it: [
      ['Colunistas', 'Chroniqueurs', 'Columnists', 'index.html#colunas'],
      ['Blog', 'Blog', 'Blog', 'index.html#blog'],
      ['Culinária', 'Cuisine', 'Cooking', 'culinaria.html']] }
  };

  /* ---------- CSS ---------- */
  var CSS = ''
    + '.tsh [data-t]{display:none}'
    + '.tsh[data-lang="pt"] [data-t="pt"],.tsh[data-lang="fr"] [data-t="fr"],.tsh[data-lang="en"] [data-t="en"]{display:inline}'
    + '.tsh-hd{position:sticky;top:0;z-index:300;font-family:Jost,Arial,sans-serif;background:#0E1A2B;color:#fff;box-sizing:border-box}'
    + '.tsh-hd *{box-sizing:border-box}'
    + '.tsh-bar{display:flex;align-items:center;gap:6px 14px;padding:10px 28px;flex-wrap:wrap}'
    + '.tsh-burger{background:transparent;border:0;color:#F4F2ED;font:600 11px Jost,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;display:inline-flex;align-items:center;gap:9px;cursor:pointer;padding:8px 10px;flex:none}'
    + '.tsh-burger i{display:block;width:20px;height:2px;background:#C6A15B;box-shadow:0 6px 0 #C6A15B,0 -6px 0 #C6A15B}'
    + '.tsh-burger:hover{color:#C6A15B}'
    + '.tsh-logo{display:flex;flex-direction:column;text-decoration:none;line-height:1.15;flex:none}'
    + '.tsh-logo b{font:700 19px "Cormorant Garamond",Georgia,serif;letter-spacing:.14em;text-transform:uppercase;color:#F4F2ED}'
    + '.tsh-logo small{font:600 8.5px Jost,Arial,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#C6A15B;margin-top:2px}'
    + '.tsh-logo em{font:italic 400 11.5px "Cormorant Garamond",Georgia,serif;color:#C6A15B;margin-top:3px;white-space:nowrap}'
    + '.tsh-links{list-style:none;margin:0 auto;padding:0;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:2px 16px;flex:1 1 auto}'
    + '.tsh-links>li>a,.tsh-links>li>button{color:rgba(255,255,255,.88);font:500 11px Jost,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;text-decoration:none;background:none;border:0;cursor:pointer;padding:8px 4px;display:inline-flex;align-items:center;gap:5px}'
    + '.tsh-links>li>a:hover,.tsh-links>li>button:hover,.tsh-dd.open>button{color:#C6A15B}'
    + '.tsh-dd{position:relative}'
    + '.tsh-dd>button b{font-size:8px;font-weight:400}'
    + '.tsh-menu{position:absolute;top:calc(100% + 6px);left:0;list-style:none;margin:0;padding:7px 0;background:#0E1A2B;border:1px solid rgba(198,161,91,.32);border-radius:6px;min-width:210px;box-shadow:0 14px 34px rgba(0,0,0,.45);display:none;z-index:3000}'
    + '.tsh-dd::after{content:"";position:absolute;left:0;right:0;top:100%;height:10px}'
    + '.tsh-dd:hover .tsh-menu,.tsh-dd.open .tsh-menu{display:block}'
    + '.tsh-menu a{display:block;padding:9px 18px;font:500 11px Jost,Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.82);text-decoration:none;white-space:nowrap}'
    + '.tsh-menu a:hover{color:#C6A15B;background:rgba(198,161,91,.08)}'
    + '.tsh-right{display:flex;align-items:center;gap:10px;flex:none;margin-left:auto}'
    + '.tsh-right .tsh-dd>button{color:rgba(255,255,255,.88);font:500 11px Jost,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;background:none;border:0;cursor:pointer;padding:8px 4px;display:inline-flex;align-items:center;gap:5px}'
    + '.tsh-right .tsh-menu{left:auto;right:0}'
    + '.tsh-right .tsh-ct{display:none}'
    + '.tsh-ghost,.tsh-gold{font:600 11px Jost,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;text-decoration:none;padding:10px 18px;border-radius:2px;white-space:nowrap}'
    + '.tsh-ghost{color:#fff;border:1px solid rgba(255,255,255,.55)}'
    + '.tsh-ghost:hover{border-color:#C6A15B;color:#C6A15B}'
    + '.tsh-gold{background:#C6A15B;color:#0E1A2B;border:1px solid #C6A15B}'
    + '.tsh-gold:hover{background:#d8b56e}'
    + '.tsh-lang{display:flex;gap:6px;padding-left:12px;border-left:1px solid rgba(255,255,255,.18)}'
    + '.tsh-lang button{font:600 10.5px Jost,Arial,sans-serif;letter-spacing:.1em;color:rgba(255,255,255,.8);background:transparent;border:1px solid rgba(255,255,255,.25);border-radius:3px;padding:6px 10px;cursor:pointer}'
    + '.tsh-lang button.on{background:rgba(198,161,91,.18);border-color:#C6A15B;color:#C6A15B}'
    + '.tsh-clock{background:rgba(0,0,0,.22);border-top:1px solid rgba(255,255,255,.06);text-align:center;padding:7px 12px;font:600 10px Jost,Arial,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.78)}'
    + '.tsh-clock .c{color:#C6A15B}.tsh-clock i{color:#C6A15B;font-style:normal;margin:0 12px;font-size:8px}'
    + '@media(max-width:1080px){.tsh-links,.tsh-right .tsh-ct,.tsh-ghost{display:none}.tsh-bar{padding:10px 16px}.tsh-logo em{display:none}}'
    + '@media(max-width:520px){.tsh-logo b{font-size:15px}.tsh-lang{padding-left:8px}.tsh-lang button{padding:5px 7px}.tsh-gold{padding:9px 12px}}'
    /* menu lateral */
    + '#tsh-dr-bg{position:fixed;inset:0;background:rgba(10,22,40,.55);z-index:100000;display:none}#tsh-dr-bg.on{display:block}'
    + '#tsh-dr{position:fixed;top:0;bottom:0;left:0;width:330px;max-width:88vw;background:#fff;z-index:100001;transform:translateX(-102%);transition:transform .28s ease;overflow-y:auto;font-family:Jost,Arial,sans-serif;color:#0E1A2B;box-shadow:6px 0 30px rgba(10,22,40,.3)}'
    + '#tsh-dr.on{transform:none}'
    + '#tsh-dr .dr-top{display:flex;align-items:center;gap:12px;padding:18px 20px;border-bottom:1px solid rgba(14,26,43,.12);background:#F4F2ED;text-decoration:none;color:#0E1A2B}'
    + '#tsh-dr .dr-top .ic{width:38px;height:38px;border-radius:50%;background:#0E1A2B;color:#C6A15B;display:flex;align-items:center;justify-content:center;font-size:18px;flex:none}'
    + '#tsh-dr .dr-top b{display:block;font-size:15px}#tsh-dr .dr-top small{font-size:12px;color:#5a6472}'
    + '#tsh-dr .dr-x{position:absolute;right:10px;top:10px;background:transparent;border:0;font-size:26px;line-height:1;color:#0E1A2B;cursor:pointer;padding:4px 10px;z-index:2}'
    + '#tsh-dr .dr-sec{padding:8px 0;border-bottom:1px solid rgba(14,26,43,.1)}'
    + '#tsh-dr a.dr-i{display:flex;justify-content:space-between;align-items:center;padding:12px 20px;font-size:17px;color:#0E1A2B;text-decoration:none;cursor:pointer}'
    + '#tsh-dr a.dr-i:hover{background:#F4F2ED;color:#8A6A2F}'
    + '#tsh-dr .dr-panel{display:none}#tsh-dr .dr-panel.on{display:block}'
    + '#tsh-dr .dr-go .ar{font-size:22px;color:#8A6A2F}'
    + '#tsh-dr .dr-back{display:block;padding:20px 20px 14px;font-size:18px;font-weight:600;cursor:pointer;border-bottom:1px solid rgba(14,26,43,.12)}'
    + '#tsh-dr .dr-pt{padding:18px 20px 6px;font-size:16px;font-weight:700}'
    + '#tsh-dr .dr-small a.dr-i{font-size:13.5px;color:#5a6472;padding:8px 20px}'
    + '#tsh-dr .dr-lang{display:flex;gap:8px;padding:14px 20px}'
    + '#tsh-dr .dr-lang button{flex:1;border:1px solid rgba(14,26,43,.25);background:#fff;border-radius:4px;padding:8px;font:600 12px Jost,Arial,sans-serif;letter-spacing:.1em;cursor:pointer}'
    + '#tsh-dr .dr-lang button.on{background:#0E1A2B;color:#C6A15B;border-color:#0E1A2B}'
    + '#tsh-dr .dr-vip{display:block;margin:14px 20px;background:#C6A15B;color:#0E1A2B;text-align:center;font-weight:700;font-size:12px;letter-spacing:.16em;text-transform:uppercase;padding:12px;border-radius:999px;text-decoration:none}'
    + '#tsh-dr [data-t]{display:none}#tsh-dr[data-lang="pt"] [data-t="pt"],#tsh-dr[data-lang="fr"] [data-t="fr"],#tsh-dr[data-lang="en"] [data-t="en"]{display:inline}';

  /* ---------- HTML ---------- */
  function navHtml() {
    var h = '';
    var KEEP = {'Início': 1, 'Matérias': 1};
    NAV.forEach(function (n) {
      if (!KEEP[n.l[0]] && n.l[0] !== 'Entrevistas' && n.l[0] !== 'Reportagens') return;
      if (n.h) { h += '<li>' + A(n.h, n.l[0], n.l[1], n.l[2]) + '</li>'; return; }
      h += '<li class="tsh-dd"><button type="button" data-dd>' + T(n.l[0], n.l[1], n.l[2]) + ' <b>&#9660;</b></button><ul class="tsh-menu">'
        + n.m.map(function (x) { return '<li>' + A(x[3], x[0], x[1], x[2]) + '</li>'; }).join('') + '</ul></li>';
    });
    return h;
  }
  function headerHtml() {
    return '<div class="tsh-bar">'
      + '<button type="button" class="tsh-burger" aria-label="Menu" data-open><i></i><span>Menu</span></button>'
      + '<a class="tsh-logo" href="index.html"><b>The Crossing Time</b><em>'
      + T('Sua conexão com as oportunidades entre Brasil e França', 'Votre lien avec les opportunités entre le Brésil et la France', 'Your bridge to the opportunities between Brazil and France')
      + '</em></a>'
      + '<ul class="tsh-links">' + navHtml() + '</ul>'
      + '<div class="tsh-right"><div class="tsh-ct tsh-dd"><button type="button" data-dd>' + T(CONTATO.l[0], CONTATO.l[1], CONTATO.l[2]) + ' <b>&#9660;</b></button><ul class="tsh-menu">'
      + CONTATO.m.map(function (x) { return '<li>' + A(x[3], x[0], x[1], x[2]) + '</li>'; }).join('') + '</ul></div>'
      + '<a class="tsh-ghost" href="index.html#vip">' + T('Entrar', 'Connexion', 'Sign in') + '</a>'
      + '<a class="tsh-gold" href="index.html#vip">&#10022; ' + T('Área VIP', 'Espace VIP', 'VIP area') + '</a>'
      + '<div class="tsh-lang"><button type="button" data-l="pt">PT</button><button type="button" data-l="fr">FR</button><button type="button" data-l="en">EN</button></div></div>'
      + '</div>'
      + '<div class="tsh-clock"><span class="c">Paris</span><i>&#9670;</i><span id="tsh-d"></span><i>&#9670;</i><span id="tsh-h"></span></div>';
  }
  function drawerHtml() {
    function D(x) { return A(x[3], x[0], x[1], x[2], 'dr-i'); }
    function GO(k) { var P = PANELS[k]; return '<a class="dr-i dr-go" data-go="' + k + '">' + T(P.t[0], P.t[1], P.t[2]) + '<span class="ar">&#8250;</span></a>'; }
    function S(a, b, c, href) { return D([a, b, c, href]); }
    var main = '<a class="dr-top" href="index.html#vip"><span class="ic">&#9786;</span><div><b>' + T('Acesse sua conta', 'Accédez à votre compte', 'Access your account') + '</b><small>' + T('ou cadastre-se', 'ou inscrivez-vous', 'or sign up') + '</small></div></a>'
      + '<div class="dr-sec">' + S('Início', 'Accueil', 'Home', 'index.html') + S('Últimas matérias', 'Derniers articles', 'Latest articles', MAT)
      + S('Edição digital (jornal)', 'Édition numérique (journal)', 'Digital edition (newspaper)', 'jornal.html') + S('Newsletters', 'Newsletters', 'Newsletters', 'newsletters.html')
      + S('Guias e ferramentas', 'Guides et outils', 'Guides and tools', 'guias.html') + '</div>'
      + '<div class="dr-sec">' + GO('edit') + GO('imi') + S('Saúde', 'Santé', 'Health', MC('saude')) + GO('cult') + S('Sociedade', 'Société', 'Society', 'sociedade.html') + GO('tur') + GO('rev') + '</div>'
      + '<div class="dr-sec">' + GO('col') + GO('com') + S('Entrevistas', 'Entretiens', 'Interviews', 'entrevistas.html') + S('Reportagens', 'Reportages', 'Reports', 'reportagens.html') + '</div>'
      + '<div class="dr-sec">' + S('Anuncie e parcerias', 'Publicité et partenariats', 'Advertise and partnerships', 'parceiros.html')
      + GO('con') + S('Diretrizes editoriais', 'Charte éditoriale', 'Editorial guidelines', 'diretrizes-editoriais.html')
      + '<a class="dr-i" href="https://www.instagram.com/thecrossingtime/" target="_blank" rel="noopener">Instagram</a></div>'
      + '<div class="dr-sec dr-small">' + S('Correções', 'Corrections', 'Corrections', 'corrections.html') + S('Política de privacidade', 'Politique de confidentialité', 'Privacy policy', 'politique-confidentialite.html')
      + S('Menções legais', 'Mentions légales', 'Legal notice', 'mentions-legales.html') + '</div>'
      + '<a class="dr-vip" href="index.html#vip">' + T('Área VIP', 'Espace VIP', 'VIP area') + '</a>'
      + '<div class="dr-lang"><button type="button" data-l="pt">PT</button><button type="button" data-l="fr">FR</button><button type="button" data-l="en">EN</button></div>';
    var h = '<button type="button" class="dr-x" aria-label="Fechar" data-close>&times;</button><div class="dr-panel on" data-p="main">' + main + '</div>';
    Object.keys(PANELS).forEach(function (k) {
      var P = PANELS[k];
      h += '<div class="dr-panel" data-p="' + k + '"><a class="dr-back" data-go="main">&#8249; ' + T('voltar', 'retour', 'back') + '</a><div class="dr-pt">' + T(P.t[0], P.t[1], P.t[2]) + '</div>'
        + P.it.map(D).join('') + '</div>';
    });
    return h;
  }

  /* ---------- montagem ---------- */
  function build() {
    if (document.getElementById('tsh-hd')) return;
    /* tira o topo antigo de cada pagina */
    [].forEach.call(document.querySelectorAll('header.hd'), function (n) { n.parentNode.removeChild(n); });
    var tp = document.querySelector('.wrap > .top');
    if (tp) tp.parentNode.removeChild(tp);

    if (!document.querySelector('link[href*="fonts.googleapis.com"]')) {
      var lk = document.createElement('link'); lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,400&display=swap';
      document.head.appendChild(lk);
    }
    var st = document.createElement('style'); st.id = 'tsh-css'; st.textContent = CSS; document.head.appendChild(st);

    var hd = document.createElement('header'); hd.id = 'tsh-hd'; hd.className = 'tsh tsh-hd'; hd.innerHTML = headerHtml();
    document.body.insertBefore(hd, document.body.firstChild);
    var bg = document.createElement('div'); bg.id = 'tsh-dr-bg';
    var dr = document.createElement('div'); dr.id = 'tsh-dr'; dr.className = 'tsh'; dr.innerHTML = drawerHtml();
    document.body.appendChild(bg); document.body.appendChild(dr);
    [].forEach.call(document.querySelectorAll('#tsh-hd a[href],#tsh-dr a[href]'), function (a) { var h = a.getAttribute('href'); if (h && !/^(\/|#|https?:|mailto:|tel:|javascript:)/.test(h)) a.setAttribute('href', '/' + h); });

    function go(p) { [].forEach.call(dr.querySelectorAll('.dr-panel'), function (x) { x.classList.toggle('on', x.getAttribute('data-p') === p); }); dr.scrollTop = 0; }
    function open() { go('main'); dr.classList.add('on'); bg.classList.add('on'); document.body.style.overflow = 'hidden'; }
    function close() { dr.classList.remove('on'); bg.classList.remove('on'); document.body.style.overflow = ''; }
    bg.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    hd.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-open],[data-dd],[data-l]') : null; if (!b) return;
      if (b.hasAttribute('data-open')) { open(); return; }
      if (b.hasAttribute('data-dd')) {
        e.stopPropagation();
        var p = b.parentNode, was = p.classList.contains('open');
        [].forEach.call(document.querySelectorAll('.tsh-dd.open'), function (x) { x.classList.remove('open'); });
        if (!was) p.classList.add('open'); return;
      }
      if (b.hasAttribute('data-l')) setL(b.getAttribute('data-l'));
    });
    document.addEventListener('click', function () { [].forEach.call(document.querySelectorAll('.tsh-dd.open'), function (x) { x.classList.remove('open'); }); });
    dr.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-close],[data-go],[data-l],a.dr-i,a.dr-vip,a.dr-top') : null; if (!t) return;
      if (t.hasAttribute('data-close')) { close(); return; }
      if (t.hasAttribute('data-go')) { go(t.getAttribute('data-go')); return; }
      if (t.hasAttribute('data-l')) { setL(t.getAttribute('data-l')); return; }
      close();
    });
    sync();
    paint();
    setInterval(paint, 30000);
    if (window.MutationObserver) new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['data-lang'] });
  }

  /* ---------- idioma e relogio ---------- */
  function curLang() {
    var l = document.body.getAttribute('data-lang');
    if (LANGS.indexOf(l) < 0) { try { l = localStorage.getItem('tct-lang'); } catch (e) { l = null; } }
    return LANGS.indexOf(l) > -1 ? l : 'pt';
  }
  function sync() {
    var l = curLang();
    [].forEach.call(document.querySelectorAll('.tsh'), function (n) { n.setAttribute('data-lang', l); });
    [].forEach.call(document.querySelectorAll('.tsh-lang button,#tsh-dr .dr-lang button'), function (b) { b.classList.toggle('on', b.getAttribute('data-l') === l); });
    paint();
  }
  function setL(l) {
    try { localStorage.setItem('tct-lang', l); } catch (e) {}
    if (window.TCT_LANGS && window.TCT_LANGS[l] && window.TCT_LANGS[l] !== location.pathname) { location.href = window.TCT_LANGS[l]; return; }
    var f = window.setLang || window.setL;
    if (typeof f === 'function') { try { f(l); } catch (e) {} }
    if (document.body.hasAttribute('data-lang') || typeof f === 'function') document.body.setAttribute('data-lang', l);
    sync();
  }
  var MON = {
    pt: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
    fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  };
  function paint() {
    var d = document.getElementById('tsh-d'), h = document.getElementById('tsh-h'); if (!d || !h) return;
    var o = {};
    try {
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false })
        .formatToParts(new Date()).forEach(function (p) { o[p.type] = p.value; });
    } catch (e) { return; }
    var l = curLang(), m = MON[l][parseInt(o.month, 10) - 1];
    d.textContent = l === 'pt' ? o.day + ' de ' + m + ' de ' + o.year : o.day + ' ' + m + ' ' + o.year;
    h.textContent = o.hour + 'h' + o.minute;
  }

  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build);

  /* faixa Guias e ferramentas no fim das editorias e da imigracao */
  (function () {
    if (!/\/(franca|brasil|mundo|economia|sociedade|moda|imigracao[^\/]*)\.html$/.test(location.pathname) || window.self !== window.top) return;
    function go() {
      var sc = document.createElement('script'); sc.src = 'tct-guias.js';
      sc.onload = function () {
        var ft = document.querySelector('footer'); 
        window.tctGuiasMount(document, ft ? { before: ft } : { parent: document.body });
      };
      document.head.appendChild(sc);
    }
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
  })();
})();
