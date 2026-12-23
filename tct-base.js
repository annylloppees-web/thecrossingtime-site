/* The Crossing Time · troca de idioma, botão voltar e menu para as matérias
   de modelos antigos que ficaram sem essas funções. Só define o que falta. */
(function(){
  var d=document,b=d.body,css=d.createElement('style');
  css.textContent='body[data-lang="pt"] .ng-fr,body[data-lang="pt"] .ng-en,body[data-lang="fr"] .ng-pt,body[data-lang="fr"] .ng-en,body[data-lang="en"] .ng-pt,body[data-lang="en"] .ng-fr{display:none!important}body[data-lang="pt"] .ng-pt,body[data-lang="fr"] .ng-fr,body[data-lang="en"] .ng-en{display:revert!important}';
  var pasta=/^\/(fr|en)\//.exec(location.pathname);
  if(!pasta)d.head.appendChild(css);
  function set(l){
    if(l==='en'&&!d.getElementById('b-en')&&!pasta)l='pt';
    b.setAttribute('data-lang',l);b.setAttribute('lang-mode',l);b.classList.toggle('lf',l==='fr');
    d.documentElement.setAttribute('lang',l);
    ['pt','fr','en'].forEach(function(x){['b-','btn-','lng-','b'].forEach(function(p){var e=d.getElementById(p+x);if(e&&e.tagName==='BUTTON'){e.classList.toggle('on',x===l);e.classList.toggle('active',x===l);}});});
    if(!pasta)try{localStorage.setItem('tct-lang',l);}catch(e){}
  }
  window.setLang=set;window.setArtLang=set;
  if(!window.goBack)window.goBack=function(){if(window.parent&&window.parent!==window){try{window.parent.closeMateria();return;}catch(e){}}window.location.href=(pasta?'/'+pasta[1]+'/':'../index.html')+'#materias';};
  var l='pt';try{l=localStorage.getItem('tct-lang')||'pt';}catch(e){}
  set(pasta?pasta[1]:l);
})();
if(!window.hdDD){
window.hdDD=function(e){e.preventDefault();e.stopPropagation();var p=e.currentTarget.parentNode,o=p.classList.contains('open');document.querySelectorAll('.hd-dd.open').forEach(function(x){x.classList.remove('open')});if(!o)p.classList.add('open')};
document.addEventListener('click',function(){document.querySelectorAll('.hd-dd.open').forEach(function(x){x.classList.remove('open')})});
(function(){var M={pt:['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],fr:['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],en:['January','February','March','April','May','June','July','August','September','October','November','December']};
function L(){var l=document.body.getAttribute('data-lang')||'pt';return M[l]?l:'pt'}
function P(){var o={};new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',day:'numeric',month:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).forEach(function(p){o[p.type]=p.value});return o}
function paint(){var d=document.getElementById('rl-data'),t=document.getElementById('rl-hora');if(!d||!t)return;var p=P(),l=L(),m=M[l][parseInt(p.month,10)-1];d.textContent=(l==='pt')?p.day+' de '+m+' de '+p.year:p.day+' '+m+' '+p.year;t.textContent=p.hour+'h'+p.minute}
paint();setInterval(paint,30000);if(window.MutationObserver)new MutationObserver(paint).observe(document.body,{attributes:true,attributeFilter:['data-lang']});})();
(function(){try{var nav=document.querySelector('.hd-nav');if(!nav||document.getElementById('hd-dr'))return;
if(!document.getElementById('tct-slim-css')){var st=document.createElement('style');st.id='tct-slim-css';st.textContent=".hd-links>li:not(:has(a[href$=\"index.html\"]:only-child,a[href$=\"entrevistas.html\"],a[href$=\"reportagens.html\"],a[href$=\"index.html#materias\"])):not(.hd-keep){display:none!important}\n.hd-ct{display:none!important}\n.hd-burger{display:inline-flex;align-items:center;gap:8px;background:none;border:0;color:#fff;font:600 11px Jost,Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase;cursor:pointer;padding:6px 8px;margin-right:6px}\n.hd-burger i{display:block;width:20px;height:2px;background:#C6A15B;box-shadow:0 6px 0 #C6A15B,0 -6px 0 #C6A15B;margin:6px 0}\n#hd-dr-bg{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9998;display:none}\n#hd-dr{position:fixed;top:0;left:0;bottom:0;width:min(340px,86vw);background:#0E1A2B;color:#fff;z-index:9999;overflow:auto;padding:18px 20px 40px;transform:translateX(-102%);transition:transform .22s;font-family:Jost,Arial,sans-serif}\n#hd-dr.on{transform:none}#hd-dr-bg.on{display:block}\n#hd-dr .x{background:none;border:0;color:#fff;font-size:28px;cursor:pointer;float:right;line-height:1}\n#hd-dr h4{margin:22px 0 6px;font:600 10px Jost,Arial,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#C6A15B;clear:both}\n#hd-dr a{display:block;padding:8px 0;color:rgba(255,255,255,.88);font-size:14px;text-decoration:none;border-bottom:1px solid rgba(255,255,255,.07)}\n#hd-dr a:hover{color:#C6A15B}";document.head.appendChild(st);}
var b=document.createElement('button');b.type='button';b.className='hd-burger';b.setAttribute('aria-label','Menu');b.innerHTML='<i></i><span>Menu</span>';
var back=nav.querySelector('.tct-back');nav.insertBefore(b,back?back.nextSibling:nav.firstChild);
var h='<button type="button" class="x" aria-label="Fechar">&times;</button>';
function sec(li){var a=li.querySelector(':scope>a'),m=li.querySelector(':scope>.hd-menu');if(m){h+='<h4>'+a.innerHTML.replace(/<b>.*?<\/b>/,'')+'</h4>'+[].map.call(m.querySelectorAll('a'),function(x){return x.outerHTML}).join('')}else{h+=a.outerHTML.replace('<a ','<a style="font-weight:600" ')}}
[].forEach.call(document.querySelectorAll('.hd-links>li, .hd-ct>li'),sec);
var dr=document.createElement('div');dr.id='hd-dr';dr.innerHTML=h;var bg=document.createElement('div');bg.id='hd-dr-bg';
document.body.appendChild(bg);document.body.appendChild(dr);
function o(){dr.classList.add('on');bg.classList.add('on')}function c(){dr.classList.remove('on');bg.classList.remove('on')}
b.onclick=function(e){e.stopPropagation();o()};bg.onclick=c;dr.querySelector('.x').onclick=c;document.addEventListener('keydown',function(e){if(e.key==='Escape')c()});
}catch(e){}})();
}
