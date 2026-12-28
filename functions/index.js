// Página inicial: quando o endereço é um orçamento (?o=...), troca a prévia do WhatsApp pelo nome e logo da empresa.
import {perfil, idOk, LG_EID, escAttr} from '../lib-funcoes/comum.js';

export function trocaPrevia(html, {titulo, imagem}) {
  const set = (prop, val) => {
    const re = new RegExp(`(<meta property="${prop}" content=")[^"]*(")`);
    html = html.replace(re, `$1${escAttr(val)}$2`);
  };
  set('og:title', titulo);
  set('og:image', imagem);
  // a logo da empresa não tem o tamanho fixo da imagem padrão
  html = html.replace(/\s*<meta property="og:image:width" content="[^"]*">/, '').replace(/\s*<meta property="og:image:height" content="[^"]*">/, '');
  html = html.replace(/<meta name="twitter:card" content="[^"]*">/, '<meta name="twitter:card" content="summary">');
  return html;
}

async function previaPadrao(resp, url) {
  if (!(resp.headers.get('content-type') || '').includes('text/html')) return resp;
  // link do próprio app (sem orçamento): prévia com a marca LG Orçamentos de Higienização
  const html = (await resp.text())
    .replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${url.origin}/preview.png?v=2$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, '$1LG Orçamentos de Higienização$2')
    .replace(/(<meta property="og:description" content=")[^"]*(")/, '$1Orçamentos, agenda e retornos para empresas de higienização, direto no WhatsApp.$2');
  const h = new Headers(resp.headers); h.delete('content-length'); h.delete('etag');
  return new Response(html, {status: resp.status, headers: h});
}

export async function onRequestGet(context) {
  const resp = await context.next();
  const url = new URL(context.request.url);
  const o = url.searchParams.get('o');
  if (!o) return previaPadrao(resp, url);
  const eid = url.searchParams.get('e') || LG_EID;
  if (!idOk(eid)) return resp;
  let p = null;
  try { p = await perfil(eid, ['nome']); } catch (e) { p = null; }
  if (!p || !p.nome) return resp;
  const html = await resp.text();
  const out = trocaPrevia(html, {titulo: 'Orçamento de ' + p.nome, imagem: `${url.origin}/logo/${eid}`});
  const h = new Headers(resp.headers);
  h.set('content-type', 'text/html; charset=utf-8');
  h.set('cache-control', 'no-cache');
  h.delete('content-length'); h.delete('etag');
  return new Response(out, {status: 200, headers: h});
}
