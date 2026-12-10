// Gera sitemap.xml com a data REAL de cada página (data do último commit no git).
// Sem dependências. Corre na raiz do repositório: `node scripts/gen-sitemap.mjs`
import { execSync } from 'node:child_process';
import { readdirSync, writeFileSync, statSync, readFileSync, existsSync } from 'node:fs';

const BASE = 'https://thecrossingtime.com';
const TODAY = new Date().toISOString().slice(0, 10);

// Secções do site a incluir. Cada pasta é varrida automaticamente,
// por isso matérias NOVAS entram sozinhas no sitemap.
const SECTIONS = [
  { file: 'index.html', loc: '/',            priority: '1.0', changefreq: 'daily'  },
  { file: 'todas-as-materias.html', loc: '/todas-as-materias.html', priority: '0.9', changefreq: 'daily' },
  { file: 'a-propos.html',             loc: '/a-propos.html',             priority: '0.5', changefreq: 'monthly' },
  { file: 'charte-editoriale.html',    loc: '/charte-editoriale.html',    priority: '0.4', changefreq: 'monthly' },
  { file: 'corrections.html',          loc: '/corrections.html',          priority: '0.4', changefreq: 'monthly' },
  { file: 'conseil-juridique.html',    loc: '/conseil-juridique.html',    priority: '0.3', changefreq: 'yearly'  },
  { file: 'mentions-legales.html',     loc: '/mentions-legales.html',     priority: '0.3', changefreq: 'yearly'  },
  { file: 'politique-confidentialite.html', loc: '/politique-confidentialite.html', priority: '0.3', changefreq: 'yearly' },
  { file: 'lignes-directrices.html',   loc: '/lignes-directrices.html',   priority: '0.4', changefreq: 'monthly' },
  { file: 'equipe.html',               loc: '/equipe.html',               priority: '0.5', changefreq: 'monthly' },
  { file: 'franca.html', loc: '/franca.html', priority: '0.7', changefreq: 'daily' },
  { file: 'brasil.html', loc: '/brasil.html', priority: '0.7', changefreq: 'daily' },
  { file: 'economia.html', loc: '/economia.html', priority: '0.7', changefreq: 'daily' },
  { file: 'mundo.html', loc: '/mundo.html', priority: '0.7', changefreq: 'daily' },
  { file: 'sociedade.html', loc: '/sociedade.html', priority: '0.7', changefreq: 'daily' },
  { file: 'imigracao.html', loc: '/imigracao.html', priority: '0.7', changefreq: 'weekly' },
  { file: 'imigracao-direitos.html', loc: '/imigracao-direitos.html', priority: '0.6', changefreq: 'monthly' },
  { file: 'imigracao-emprego.html', loc: '/imigracao-emprego.html', priority: '0.6', changefreq: 'monthly' },
  { file: 'imigracao-informacoes.html', loc: '/imigracao-informacoes.html', priority: '0.6', changefreq: 'monthly' },
  { file: 'imigracao-moradia.html', loc: '/imigracao-moradia.html', priority: '0.6', changefreq: 'monthly' },
  { file: 'diretrizes-editoriais.html', loc: '/diretrizes-editoriais.html', priority: '0.4', changefreq: 'monthly' },
  { file: 'agenda-cultural.html', loc: '/agenda-cultural.html', priority: '0.5', changefreq: 'weekly' },
  { file: 'entrevistas.html', loc: '/entrevistas.html', priority: '0.6', changefreq: 'weekly' },
  { file: 'signaler-un-contenu.html', loc: '/signaler-un-contenu.html', priority: '0.2', changefreq: 'yearly' },
  { file: 'newsletter.html', loc: '/newsletter.html', priority: '0.5', changefreq: 'monthly' },
  { dir:  'materias',   base: '/materias/',  priority: '0.8', changefreq: 'weekly' },
  { dir:  'colunas',    base: '/colunas/',   priority: '0.6', changefreq: 'monthly'},
];

const MESES = { janeiro:'01', fevereiro:'02', 'março':'03', marco:'03', abril:'04',
  maio:'05', junho:'06', julho:'07', agosto:'08', setembro:'09',
  outubro:'10', novembro:'11', dezembro:'12' };

function gitDate(file){
  try{ const d = execSync(`git log -1 --format=%cs -- "${file}"`, {encoding:'utf8'}).trim();
       if(/^\d{4}-\d{2}-\d{2}$/.test(d)) return d; }catch(e){}
  return null;
}
function innerDate(file){ // fallback: data escrita dentro da matéria ("21 de agosto de 2026")
  try{ const h = readFileSync(file,'utf8');
       const m = h.match(/(\d{1,2})\s+de\s+([A-Za-zçÇ]+)\s+de\s+(20\d{2})/);
       if(m){ const mm = MESES[m[2].toLowerCase()]; if(mm)
         return `${m[3]}-${mm}-${String(m[1]).padStart(2,'0')}`; } }catch(e){}
  return null;
}
function mtime(file){ try{ return statSync(file).mtime.toISOString().slice(0,10); }catch(e){ return TODAY; } }
function lastmod(file){ return gitDate(file) || innerDate(file) || mtime(file); }
function xmlEscape(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function listHtml(dir){ try{ return readdirSync(dir).filter(f=>f.endsWith('.html')).sort(); }catch(e){ return []; } }

const urls = [];
for(const s of SECTIONS){
  if(s.file){
    if(existsSync(s.file)) urls.push({ loc: BASE + s.loc, file: s.file, priority: s.priority, changefreq: s.changefreq });
  } else {
    for(const name of listHtml(s.dir)){
      if(/ \(\d+\)\.html$/.test(name)) continue; // copias "(1)" nunca entram
      const file = `${s.dir}/${name}`;
      try{ // páginas marcadas noindex ficam fora do sitemap
        const head = readFileSync(file,'utf8').slice(0, 4000);
        if(/name=["']robots["'][^>]*noindex/i.test(head)) continue;
      }catch(e){}
      // Netlify serve em minusculas: o loc sai sempre em minusculas
      // minusculas so quando existe a copia em minusculas; senao mantem o nome real (o Netlify diferencia maiusculas)
      const lowerName = name.toLowerCase();
      const loc = BASE + s.base + (name === lowerName || listHtml(s.dir).includes(lowerName) ? lowerName : name);
      // se existem duas versoes do mesmo nome (MAIUSCULAS e minusculas), fica so uma no sitemap
      const dup = urls.findIndex(u => u.loc === loc);
      if(dup !== -1){ if(name === name.toLowerCase()) urls[dup].file = file; continue; }
      urls.push({ loc, file, priority: s.priority, changefreq: s.changefreq });
    }
  }
}

const body = urls.map(u =>
`  <url>
    <loc>${xmlEscape(u.loc)}</loc>
    <lastmod>${lastmod(u.file)}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
writeFileSync('sitemap.xml', xml);
console.log(`sitemap.xml gerado com ${urls.length} URLs.`);
