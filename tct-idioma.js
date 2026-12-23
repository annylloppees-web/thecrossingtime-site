/* The Crossing Time: mostra um só idioma por vez nas páginas de modelo antigo. */
(function(){
  var d=document,h=d.documentElement,b=d.body,css=d.createElement('style');
  css.textContent=['pt','fr','en'].map(function(l){
    return ['pt','fr','en'].filter(function(x){return x!==l}).map(function(x){
      return 'html[data-tct-idioma="'+l+'"] .ng-'+x;
    }).join(',')+'{display:none!important}';
  }).join('')+['pt','fr','en'].map(function(l){
    return 'html[data-tct-idioma="'+l+'"] .ng-'+l;
  }).join(',')+'{display:revert!important}';
  d.head.appendChild(css);
  /* Quantos trechos do texto existem em cada idioma, sem contar menu e rodapé.
     Se o idioma pedido não tem tradução na página, fica o idioma que tem. */
  var n={};
  ['pt','fr','en'].forEach(function(l){
    n[l]=1+[].filter.call(d.querySelectorAll('.ng-'+l),function(e){
      return !e.closest('header,nav,footer,.tct-rel,.tct-foot,.hd');
    }).length;
  });
  function atual(){
    if(b.classList.contains('le'))return 'en';
    if(b.classList.contains('lf'))return 'fr';
    var l=b.getAttribute('data-lang')||b.getAttribute('lang-mode');
    if(!l&&!d.querySelector('.xpt'))l=h.lang;
    l=(l||'pt').slice(0,2).toLowerCase();
    if(!n[l])l='pt';
    var mais=Math.max(n.pt,n.fr,n.en);
    if(n[l]*2<mais)l=n.pt*2>=mais?'pt':'fr';
    return l;
  }
  function aplicar(){var l=atual();if(h.getAttribute('data-tct-idioma')!==l)h.setAttribute('data-tct-idioma',l)}
  aplicar();
  var o=new MutationObserver(aplicar);
  o.observe(b,{attributes:true,attributeFilter:['class','data-lang','lang-mode']});
  o.observe(h,{attributes:true,attributeFilter:['lang']});
})();
