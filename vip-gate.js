/* The Crossing Time · bloqueio das matérias VIP abertas por link direto.
   Mostra o início do texto e, para quem não é assinante, um convite para a Área VIP.
   Usa a mesma consulta de assinante dos guias (tabela vip_members). */
(function(){
  var d=document,root=d.documentElement,ready=false,state='locked',PREVIEW=900,CAMPO='form,input,select,textarea';
  function txt(pt,fr,en){
    var l=(d.body&&d.body.getAttribute('data-lang'))||root.getAttribute('lang')||'pt';
    if(/^\/fr\//.test(location.pathname))l='fr'; if(/^\/en\//.test(location.pathname))l='en';
    l=l.slice(0,2); return l==='fr'?fr:(l==='en'?en:pt);
  }
  function blocks(){
    var out=[];
    (function walk(el){
      for(var i=0;i<el.children.length;i++){
        var c=el.children[i];
        if(/^(SCRIPT|STYLE|NOSCRIPT|LINK|TEMPLATE|HEADER|NAV|FOOTER)$/.test(c.tagName))continue;
        if(c.id==='tct-vip-lock'||c.id==='tct-voltar'||c.id==='tct-langs-bar')continue;
        if(/\b(tct-topbar|art-back|lang-toggle|lang-bar|tct-foot|tct-rel|tct-relnav|hero|art-header|sitefoot)\b/.test(c.className||''))continue;
        if(/^(P|H1|H2|H3|H4|UL|OL|TABLE|FIGURE|BLOCKQUOTE|FORM|IFRAME|DETAILS|IMG|A|BUTTON|INPUT|SELECT|TEXTAREA|CANVAS|SVG|svg)$/.test(c.tagName)||!c.children.length||c.textContent.length<400){out.push(c);}
        else walk(c);
      }
    })(d.body);
    return out;
  }
  function paint(){
    if(!ready)return;
    var old=d.getElementById('tct-vip-lock');
    if(state==='unlocked'){
      if(old)old.remove();
      [].forEach.call(d.querySelectorAll('.tct-vip-hid'),function(e){e.classList.remove('tct-vip-hid');});
      root.classList.remove('tct-vip-wait'); return;
    }
    if(!old){
      var bs=blocks(),n=0,last=null;
      bs.forEach(function(b){
        // formulário nunca entra na prévia: o corte acontece antes do primeiro campo
        if(n<PREVIEW&&(b.matches(CAMPO)||b.querySelector(CAMPO)))n=PREVIEW;
        if(n<PREVIEW){ n+=(b.innerText||b.textContent||'').trim().length; last=b; }
        else b.classList.add('tct-vip-hid');
      });
      // some com as caixas que ficaram vazias depois do corte
      [].slice.call(d.body.querySelectorAll('*')).reverse().forEach(function(e){
        if(!e.children.length||/^(SCRIPT|STYLE|svg|SVG)$/.test(e.tagName)||e.classList.contains('tct-vip-hid'))return;
        var hid=0,vis=0;
        [].forEach.call(e.children,function(c){ if(/^(SCRIPT|STYLE|LINK|BR)$/.test(c.tagName))return; if(c.classList.contains('tct-vip-hid'))hid++; else vis++; });
        if(hid&&!vis)e.classList.add('tct-vip-hid');
      });
      var box=d.createElement('section'); box.id='tct-vip-lock';
      if(last&&last.parentNode)last.parentNode.insertBefore(box,last.nextSibling); else d.body.appendChild(box);
      old=box;
    }
    old.innerHTML='<p class="k">'+txt('Área VIP','Espace VIP','VIP area')+'</p><h2>'+txt('Esta matéria continua na Área VIP','La suite de cet article est dans l’Espace VIP','This article continues in the VIP area')+'</h2><p>'+txt('O restante do texto é exclusivo dos membros.','La suite est réservée aux membres.','The rest of the text is for members only.')+'</p><a href="/index.html#vip" target="_top">'+txt('Entrar na Área VIP','Entrer dans l’Espace VIP','Go to the VIP area')+'</a><p class="n">'+txt('Já é membro? Entre na Área VIP e volte a esta página: ela abre automaticamente.','Déjà membre ? Connectez-vous à l’Espace VIP puis revenez sur cette page : elle s’ouvre automatiquement.','Already a member? Sign in to the VIP area and come back to this page: it opens automatically.')+'</p>';
    root.classList.remove('tct-vip-wait');
  }
  function set(s){state=s;paint();}
  function check(){
    try{ if(window.parent!==window&&window.parent.TCT_SUB===true){set('unlocked');return;} }catch(e){}
    var s=d.createElement('script');
    s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
    s.onload=function(){
      try{
        var sb=window.supabase.createClient('https://vafapralyahudvkqvjdu.supabase.co','sb_publishable_YQDnfpu-_MFUleKlv1rmHw_w4bGrjf0');
        var apply=function(sess){
          if(!sess||!sess.user||!sess.user.id){set('locked');return;}
          sb.from('vip_members').select('is_subscriber').eq('user_id',sess.user.id).maybeSingle()
            .then(function(r){set(r&&r.data&&r.data.is_subscriber===true?'unlocked':'locked');},function(){set('locked');});
        };
        sb.auth.getSession().then(function(r){apply(r&&r.data&&r.data.session);},function(){set('locked');});
        sb.auth.onAuthStateChange(function(ev,sess){setTimeout(function(){apply(sess);},0);});
      }catch(e){set('locked');}
    };
    s.onerror=function(){set('locked');};
    d.head.appendChild(s);
  }
  function start(){
    ready=true; paint(); check();
    if(window.MutationObserver)new MutationObserver(function(){if(state!=='unlocked')paint();}).observe(d.body,{attributes:true,attributeFilter:['data-lang']});
  }
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',start);else start();
})();
