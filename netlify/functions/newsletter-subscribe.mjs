/*  NEWSLETTER: inscricao na lista do Brevo
 *
 *  Nenhuma chave aparece neste arquivo. Tudo vem de variaveis de ambiente,
 *  definidas no painel da Netlify (Project configuration > Environment variables):
 *    BREVO_API_KEY          obrigatoria  (chave de API do Brevo)
 *    BREVO_LIST_ID          obrigatoria  (numero da lista no Brevo)
 *    BREVO_LIST_ID_FR       opcional     (lista para quem escolhe frances)
 *    BREVO_LIST_ID_EN       opcional     (lista para quem escolhe ingles)
 *    BREVO_DOI_TEMPLATE_ID  opcional     (modelo de e-mail de confirmacao; se existir,
 *                                         a inscricao usa dupla confirmacao)
 *    BREVO_DOI_REDIRECT     opcional     (pagina aberta apos confirmar;
 *                                         padrao: /newsletter-confirmada.html)
 *
 *  Se faltar a chave ou a lista, a funcao responde 503 e a inscricao continua
 *  guardada pelo formulario da Netlify (aba Forms), sem perder ninguem.
 */

const H = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
const out = (status, body) => new Response(JSON.stringify(body), { status, headers: H });

const visitas = new Map();
function limite(ip) {
  const agora = Date.now();
  const lista = (visitas.get(ip) || []).filter((t) => t > agora - 3600000);
  if (lista.length >= 10) return false;
  lista.push(agora);
  visitas.set(ip, lista);
  if (visitas.size > 3000) visitas.clear();
  return true;
}

export default async (req) => {
  if (req.method !== 'POST') return out(405, { ok: false, error: 'method' });

  let d;
  try { d = await req.json(); } catch (e) { return out(400, { ok: false, error: 'json' }); }

  if (d.website || d['bot-field']) return out(200, { ok: true }); // robo: finge sucesso

  const email = String(d.email || '').trim().toLowerCase();
  const nome = String(d.nome || '').trim().slice(0, 80);
  const idioma = ['pt', 'fr', 'en'].includes(d.idioma) ? d.idioma : 'pt';
  if (!/^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/.test(email) || email.length > 254) {
    return out(400, { ok: false, error: 'email' });
  }
  if (!d.consentimento) return out(400, { ok: false, error: 'consent' });

  const ip = (req.headers.get('x-nf-client-connection-ip') || req.headers.get('x-forwarded-for') || '').split(',')[0].trim();
  if (!limite(ip || 'anon')) return out(429, { ok: false, error: 'rate' });

  const key = process.env.BREVO_API_KEY;
  const listaBase = process.env.BREVO_LIST_ID;
  if (!key || !listaBase) return out(503, { ok: false, error: 'not-configured' });

  const listaId = Number(process.env['BREVO_LIST_ID_' + idioma.toUpperCase()] || listaBase);
  if (!Number.isInteger(listaId) || listaId < 1) return out(503, { ok: false, error: 'list' });

  const attributes = nome ? { FIRSTNAME: nome } : {};
  const doi = Number(process.env.BREVO_DOI_TEMPLATE_ID || 0);
  const headers = { 'api-key': key, 'content-type': 'application/json', accept: 'application/json' };

  let url, body;
  if (doi > 0) {
    const redirect = process.env.BREVO_DOI_REDIRECT || 'https://thecrossingtime.com/newsletter-confirmada.html';
    url = 'https://api.brevo.com/v3/contacts/doubleOptinConfirmation';
    body = { email, attributes, includeListIds: [listaId], templateId: doi, redirectionUrl: redirect };
  } else {
    url = 'https://api.brevo.com/v3/contacts';
    body = { email, attributes, listIds: [listaId], updateEnabled: true };
  }

  try {
    const r = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
    if (r.ok || r.status === 204) return out(200, { ok: true, doi: doi > 0 });
    let info = {};
    try { info = await r.json(); } catch (e) {}
    // contato ja existente: tratar como sucesso
    if (r.status === 400 && /already exist|duplicate/i.test(String(info.message || ''))) return out(200, { ok: true, existing: true });
    return out(502, { ok: false, error: 'brevo', status: r.status });
  } catch (e) {
    return out(502, { ok: false, error: 'network' });
  }
};
