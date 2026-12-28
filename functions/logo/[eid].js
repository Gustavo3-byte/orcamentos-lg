// Logo da empresa para a prévia do WhatsApp. Sem logo enviada: ícone do app.
import {perfil, idOk, LG_EID} from '../../lib-funcoes/comum.js';

export async function onRequestGet(context) {
  const eid = String(context.params.eid || '');
  const url = new URL(context.request.url);
  const neutra = () => Response.redirect(`${url.origin}/icon-512.png`, 302);   // empresa sem logo: ícone do app
  if (eid === LG_EID) return Response.redirect(`${url.origin}/logo-lg.png`, 302);
  if (!idOk(eid)) return neutra();
  let p = null;
  try { p = await perfil(eid, ['logo']); } catch (e) { p = null; }
  const m = p && typeof p.logo === 'string' && p.logo.match(/^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!m) return neutra();
  const bin = Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0));
  return new Response(bin, {headers: {'content-type': m[1], 'cache-control': 'public, max-age=3600'}});
}
