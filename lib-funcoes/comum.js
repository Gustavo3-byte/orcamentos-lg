// Funções da Cloudflare Pages: a prévia do link no WhatsApp mostra o nome e a logo da empresa que mandou o orçamento.
// Lê só o perfil público da empresa (o mesmo que o cliente já vê ao abrir o link).
export const PROJETO = 'orcamentos-plataforma';
export const CHAVE = 'AIzaSyDGxxzko6QRFxL5oLP2ZIaxA7NNCH4e7UY';   // chave pública do app web (a mesma do index.html)
export const LG_EID = 'EWsrDE6damaPUtTJtmOjJSMHyC63';               // links antigos (?o= sem empresa) são da LG
const ID_OK = /^[A-Za-z0-9_-]{6,64}$/;
export const idOk = (s) => ID_OK.test(String(s || ''));
export async function perfil(eid, campos = ['nome', 'logo']) {
  if (!idOk(eid)) return null;
  const q = campos.map((c) => 'mask.fieldPaths=' + c).join('&');
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${PROJETO}/databases/(default)/documents/perfis/${eid}?key=${CHAVE}&${q}`,
    {cf: {cacheTtl: 300, cacheEverything: true}});
  if (!r.ok) return null;
  const j = await r.json();
  const f = j.fields || {}, out = {};
  for (const k of campos) if (f[k] && 'stringValue' in f[k]) out[k] = f[k].stringValue;
  return out;
}
export const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
