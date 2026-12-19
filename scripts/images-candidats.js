// Cherche des photos candidates sur Wikimedia Commons pour chaque fromage, les télécharge dans assets/images/candidats/
// et produit une planche contact (assets/images/candidats/planche.html) pour choisir l'image entière et la coupe.
// Licences gardées : CC0, domaine public, CC BY, CC BY-SA. Usage : npm run images:candidats [-- comte morbier]
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'assets/images/candidats');
const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'Tyroquest/0.1 (application educative personnelle)';
const fromages = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/fromages.json'), 'utf8'));
const only = process.argv.slice(2);
const PAR_FROMAGE = 16;

const strip = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
// Licence acceptée ? On renvoie un nom court, ou null
function licence(meta) {
  const l = strip(meta.LicenseShortName && meta.LicenseShortName.value);
  if (/^CC0/i.test(l)) return 'CC0';
  if (/public domain|^PD/i.test(l)) return 'Domaine public';
  if (/^CC BY(-SA)? \d/i.test(l)) return l.toUpperCase().replace('CC BY', 'CC BY');
  return null;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
// Wikimedia limite le nombre de requêtes : on attend le délai demandé (retry-after) et on réessaie
async function get(u) {
  for (let essai = 0; essai < 6; essai++) {
    const r = await fetch(u, { headers: { 'User-Agent': UA } });
    if (r.status === 429) { const s = +(r.headers.get('retry-after') || 30); console.log(`  (Commons demande d'attendre ${s} s)`); await sleep((s + 2) * 1000); continue; }
    if (!r.ok) throw new Error('Commons : ' + r.status);
    return r;
  }
  throw new Error('Commons refuse les requêtes : réessaie plus tard');
}
async function api(params) {
  return (await get(API + '?' + new URLSearchParams({ format: 'json', ...params }))).json();
}
// Les images d'un fromage viennent de sa catégorie sur Commons (« Cantal (cheese) », « Gaperon »…) et de ses sous-catégories.
// On évite le moteur de recherche de Commons, souvent saturé pour les clients sans compte.
// Noms de catégorie qui ne suivent pas le nom du fromage
const COMMONS = { 'mont-d-or': ["Mont d'Or, France"] };
const variantes = f => { const n = f.nom.replace(/^./, c => c.toUpperCase()), N = n.replace(/-(.)/g, (m, c) => '-' + c.toUpperCase());
  return [...new Set([n, N, f.nom, ...(COMMONS[f.id] || [])])].flatMap(x => [`${x} (cheese)`, `${x} cheese`, `${x}, France (cheese)`, x]).map(x => 'Category:' + x); };
async function existantes(titres) {
  const ok = new Set();
  for (let i = 0; i < titres.length; i += 50) {
    const j = await api({ action: 'query', titles: titres.slice(i, i + 50).join('|'), prop: 'categoryinfo' });
    for (const p of Object.values(j.query.pages)) if (!('missing' in p) && p.categoryinfo && p.categoryinfo.files > 0) ok.add(p.title);
    await sleep(1500);
  }
  return ok;
}
async function fichiers(cat) {
  const j = await api({ action: 'query', generator: 'categorymembers', gcmtitle: cat, gcmtype: 'file', gcmlimit: '60', prop: 'imageinfo', iiprop: 'url|extmetadata|size|mime', iiurlwidth: '800' });
  await sleep(1500);
  return Object.values((j.query && j.query.pages) || {});
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const tout = {};
  const CATS = await existantes([...new Set(fromages.filter(f => !only.length || only.includes(f.id)).flatMap(variantes))]);
  console.log('Catégories trouvées :', [...CATS].join(', '));
  for (const f of fromages) {
    if (only.length && !only.includes(f.id)) continue;
    const vus = new Map();
    // « Cantal » ou « Salers » tout court désignent aussi un département ou un village : on préfère la catégorie du fromage
    let cats = [...CATS].filter(c => variantes(f).includes(c));
    if (cats.some(c => /cheese/i.test(c))) cats = cats.filter(c => /cheese/i.test(c));
    if (!cats.length) console.log(`  ${f.nom} : pas de catégorie trouvée sur Commons`);
    for (const cat of cats) {
      for (const p of await fichiers(cat)) {
        const ii = p.imageinfo && p.imageinfo[0]; if (!ii || vus.has(p.title)) continue;
        if (!/jpeg|png|webp/.test(ii.mime) || ii.width < 600) continue;
        const lic = licence(ii.extmetadata || {}); if (!lic) continue;
        vus.set(p.title, { titre: p.title.replace(/^File:/, ''), auteur: strip(ii.extmetadata.Artist && ii.extmetadata.Artist.value) || 'Auteur inconnu', licence: lic, url: ii.descriptionurl, thumb: ii.thumburl, w: ii.width, h: ii.height });
      }
    }
    const L = [...vus.values()].slice(0, PAR_FROMAGE);
    const dir = path.join(OUT, f.id); fs.mkdirSync(dir, { recursive: true });
    for (const [i, c] of L.entries()) {
      c.fichier = `${f.id}/${String(i + 1).padStart(2, '0')}${path.extname(new URL(c.thumb).pathname) || '.jpg'}`;
      const dest = path.join(OUT, c.fichier);
      if (!fs.existsSync(dest)) { const r = await get(c.thumb); fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer())); await sleep(1200); }
    }
    tout[f.id] = L.filter(c => fs.existsSync(path.join(OUT, c.fichier)));
    console.log(`${f.nom} : ${tout[f.id].length} candidates`);
  }
  // On garde les résultats des fromages non relancés
  const prev = fs.existsSync(path.join(OUT, 'candidats.json')) ? JSON.parse(fs.readFileSync(path.join(OUT, 'candidats.json'), 'utf8')) : {};
  const all = { ...prev, ...tout };
  fs.writeFileSync(path.join(OUT, 'candidats.json'), JSON.stringify(all, null, 2));
  fs.writeFileSync(path.join(OUT, 'planche.html'), planche(all));
  console.log('Planche contact : assets/images/candidats/planche.html');
})().catch(e => { console.error(e.message); process.exit(1); });

function planche(all) {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const blocs = fromages.filter(f => all[f.id]).map(f => `<section><h2>${esc(f.nom)} <small>${esc(f.forme)}</small></h2>
    ${all[f.id].length ? `<div class="g">${all[f.id].map((c, i) => `<figure><img src="${esc(c.fichier)}" loading="lazy"><figcaption>${esc(c.licence)} · ${esc(c.auteur).slice(0, 60)} · <a href="${esc(c.url)}" target="_blank">source</a></figcaption>
      <div class="b"><label><input type="radio" name="${f.id}-entier" value="${i}"> Entier</label><label><input type="radio" name="${f.id}-coupe" value="${i}"> Coupe</label></div></figure>`).join('')}</div>` : '<p class="m">Aucune image libre trouvée : à générer.</p>'}
    <div class="b"><label><input type="radio" name="${f.id}-entier" value="-1" checked> Pas d'image entière ici</label><label><input type="radio" name="${f.id}-coupe" value="-1" checked> Pas de coupe ici</label></div></section>`).join('');
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>Tyroquest · planche contact</title><style>
body{font-family:system-ui,sans-serif;background:#fffdf8;color:#231e17;max-width:1100px;margin:0 auto;padding:24px}
h1{font-family:Georgia,serif;font-weight:400} h2{font-family:Georgia,serif;font-weight:400;margin:36px 0 10px} h2 small{font:13px system-ui;color:#6f675b}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px} figure{margin:0;background:#fff;border:1px solid #ece3d3;border-radius:12px;padding:8px}
img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px;display:block} figcaption{font-size:11px;color:#6f675b;margin:6px 0;line-height:1.35}
.b{display:flex;gap:12px;font-size:13px;margin-top:6px} .m{color:#6f675b} a{color:#a5611c}
.bar{position:sticky;top:0;background:#fffdf8;padding:12px 0;border-bottom:1px solid #ece3d3;display:flex;gap:12px;align-items:center;z-index:2}
button{font:inherit;padding:10px 16px;border-radius:10px;border:0;background:#231e17;color:#fff;cursor:pointer}
</style></head><body><h1>Choisis les photos</h1>
<p>Pour chaque fromage, coche une image <b>entière</b> (on voit sa forme et sa croûte) et une <b>coupe</b> (on voit la pâte). Évite les étiquettes, les logos et les fonds chargés. Puis clique sur « Enregistrer mon choix » et dépose le fichier <code>choix.json</code> dans <code>assets/images/candidats/</code>.</p>
<div class="bar"><button id="go">Enregistrer mon choix</button><span id="n" class="m"></span></div>${blocs}
<script>
const ids=${JSON.stringify(fromages.filter(f => all[f.id]).map(f => f.id))};
const lire=()=>{ const o={}; for(const id of ids) for(const v of ['entier','coupe']){ const r=document.querySelector('input[name="'+id+'-'+v+'"]:checked'); if(r && +r.value>=0) (o[id]=o[id]||{})[v]=+r.value; } return o; };
document.addEventListener('change',()=>{ const o=lire(); document.getElementById('n').textContent=Object.values(o).reduce((n,x)=>n+Object.keys(x).length,0)+' images choisies'; });
document.getElementById('go').onclick=()=>{ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([JSON.stringify(lire(),null,2)],{type:'application/json'})); a.download='choix.json'; a.click(); };
</script></body></html>`;
}
