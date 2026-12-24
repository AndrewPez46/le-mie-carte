// Scarica i due file pubblici di Cardmarket e li riduce per il sito.
// Se il download non riesce, conserva i dati già pubblicati.
import { mkdir, writeFile } from 'node:fs/promises';

const OUT = process.argv[2] || '_site/data';
const SITO = (process.env.SITO || '').replace(/\/$/, '');
const BASE = process.env.BASE || 'https://downloads.s3.cardmarket.com/productCatalog/';
const CAMPI = ['trend', 'avg30', 'avg7', 'avg1', 'low', 'avg'];
const buono = n => (typeof n === 'number' && n > 0 ? n : 0);

async function json(url, tentativi = 3) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(180000) });
      if (!r.ok) throw Error('HTTP ' + r.status);
      return await r.json();
    } catch (e) {
      if (i >= tentativi) throw e;
      await new Promise(r => setTimeout(r, i * 5000));
    }
  }
}
function listino(o) {
  if (o.version !== 1 || !Array.isArray(o.priceGuides)) throw Error('formato del listino cambiato');
  const compatto = {};
  for (const x of o.priceGuides) {
    const a = [...CAMPI.map(k => buono(x[k])), ...CAMPI.map(k => buono(x[k + '-holo']))];
    if (a.some(Boolean)) compatto[x.idProduct] = a;
  }
  if (Object.keys(compatto).length < 100) throw Error('listino quasi vuoto');
  return { version: 1, createdAt: o.createdAt, compatto };
}
function cinese(o) {
  if (o.version !== 1 || !Array.isArray(o.products)) throw Error('formato dell\'elenco carte cambiato');
  // Le espansioni in cinese semplificato hanno id da 6001 in su: il sito fa la selezione finale
  const products = o.products.filter(x => x.idExpansion > 6000).map(({ idProduct, name, idExpansion }) => ({ idProduct, name, idExpansion }));
  if (!products.length) throw Error('elenco carte vuoto');
  return { version: 1, createdAt: o.createdAt, products };
}

await mkdir(OUT, { recursive: true });
const info = {};
for (const [nome, url, riduci] of [
  ['listino', BASE + 'priceGuide/price_guide_6.json', listino],
  ['cinese', BASE + 'productList/products_singles_6.json', cinese],
]) {
  let dati = null;
  try { dati = riduci(await json(url)); }
  catch (e) {
    console.log(`::warning::${nome}: download da Cardmarket non riuscito (${e.message}). Provo a tenere i dati di prima.`);
    if (SITO) dati = await json(`${SITO}/data/${nome}.json`, 1).catch(() => null);
  }
  if (!dati) { console.log(`::warning::${nome}: nessun dato disponibile.`); continue; }
  await writeFile(`${OUT}/${nome}.json`, JSON.stringify(dati));
  info[nome] = String(dati.createdAt).slice(0, 10);
  console.log(`${nome}: dati del ${info[nome]}`);
}
await writeFile(`${OUT}/info.json`, JSON.stringify(info));
