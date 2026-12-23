/* The Crossing Time · Área VIP.
   A página publicada só traz a prévia. O texto completo fica no banco de dados
   (tabela vip_paginas), que só o entrega a quem está conectado e é assinante.
   Para trocar uma matéria VIP, ver LEIAME em supabase/vip_paginas.sql. */
(function(){
  var d=document,root=d.documentElement,feito=false,buscando=false;
  var caminho=location.pathname.replace(/^\//,'').replace(/\/$/,'');
  if(!/\.html$/.test(caminho))caminho+='.html';
  function txt(pt,fr,en){
    var l=(d.body&&d.body.getAttribute('data-lang'))||root.getAttribute('lang')||'pt';
    if(/^\/fr\//.test(location.pathname))l='fr'; if(/^\/en\//.test(location.pathname))l='en';
    l=l.slice(0,2); return l==='fr'?fr:(l==='en'?en:pt);
  }
  function aviso(){
    root.classList.remove('tct-vip-wait');
    var box=d.getElementById('tct-vip-lock'); if(!box||feito)return;
    box.innerHTML='<p class="k">'+txt('Área VIP','Espace VIP','VIP area')+'</p><h2>'+txt('Esta matéria continua na Área VIP','La suite de cet article est dans l’Espace VIP','This article continues in the VIP area')+'</h2><p>'+txt('O restante do texto é exclusivo dos membros.','La suite est réservée aux membres.','The rest of the text is for members only.')+'</p><a href="/index.html#vip" target="_top">'+txt('Entrar na Área VIP','Entrer dans l’Espace VIP','Go to the VIP area')+'</a><p class="n">'+txt('Já é membro? Entre na Área VIP e volte a esta página: ela abre automaticamente.','Déjà membre ? Connectez-vous à l’Espace VIP puis revenez sur cette page : elle s’ouvre automatiquement.','Already a member? Sign in to the VIP area and come back to this page: it opens automatically.')+'</p>';
  }
  function abrir(html){
    if(feito)return; feito=true;
    d.open(); d.write(html); d.close();
  }
  function buscar(sb,sess,vez){
    if(feito||buscando||!sess||!sess.user)return;
    buscando=true;
    var falhou=function(){ buscando=false; if(vez<3)setTimeout(function(){buscar(sb,sess,vez+1);},1500*vez); };
    sb.from('vip_paginas').select('html').eq('caminho',caminho).maybeSingle().then(function(r){
      if(r&&r.error){falhou();return;}
      buscando=false;
      if(r&&r.data&&r.data.html)abrir(r.data.html);
    },falhou);
  }
  function check(){
    var s=d.createElement('script');
    s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
    s.onload=function(){
      try{
        var sb=window.supabase.createClient('https://vafapralyahudvkqvjdu.supabase.co','sb_publishable_YQDnfpu-_MFUleKlv1rmHw_w4bGrjf0');
        sb.auth.getSession().then(function(r){buscar(sb,r&&r.data&&r.data.session,1);},function(){});
        sb.auth.onAuthStateChange(function(ev,sess){setTimeout(function(){buscar(sb,sess,1);},0);});
      }catch(e){}
    };
    d.head.appendChild(s);
  }
  function start(){
    aviso(); check();
    if(window.MutationObserver)new MutationObserver(aviso).observe(d.body,{attributes:true,attributeFilter:['data-lang']});
  }
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',start);else start();
})();
