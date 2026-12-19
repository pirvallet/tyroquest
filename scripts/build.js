// Assemble Tyroquest : données + images + contours + bibliothèques + gabarit -> un seul fichier HTML (dist/index.html)
const fs = require('fs');
const path = require('path');
const topojson = require('topojson-server');
const topoS = require('topojson-simplify');
const ROOT = path.join(__dirname, '..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const json = f => JSON.parse(rd(f));
const fail = m => { throw new Error(m); };

// --- Données ---
const regions = json('data/regions.json');
const familles = json('data/familles.json');
const fromages = json('data/fromages.json');
const cours = json('data/cours.json');
const chariot = json('data/chariot.json');
const RBY = Object.fromEntries(regions.map(r => [r.id, r]));
const FAM = Object.fromEntries(familles.map(f => [f.id, f]));
const FRO = Object.fromEntries(fromages.map(f => [f.id, f]));

// Familles d'arômes (carnet de dégustation, fiches)
const aromes = [
  ['lactique', 'Lactique', 'lait frais, crème, beurre, yaourt'], ['vegetal', 'Végétal', 'herbe, foin, noisette fraîche'],
  ['fruite', 'Fruité', 'noix, noisette grillée, fruits secs, agrumes'], ['floral', 'Floral', 'fleurs des prés, miel'],
  ['animal', 'Animal', 'étable, cuir, bouillon'], ['sousbois', 'Sous-bois', 'champignon, cave, humus'],
  ['torrefie', 'Torréfié', 'grillé, caramel, brioche'], ['epice', 'Épicé', 'poivre, ail, piquant'],
].map(([id, nom, ex]) => ({ id, nom, ex }));
const ARO = Object.fromEntries(aromes.map(a => [a.id, a]));

const hors = new Set(); // pièges qui ne sont pas encore dans le corpus (ex. beaufort)
for (const f of fromages) {
  for (const k of ['id', 'nom', 'region', 'famille', 'lait', 'intensite', 'indices', 'anecdote']) if (f[k] === undefined || f[k] === '') fail(`fiche ${f.id} : champ ${k} manquant`);
  if (fromages.filter(g => g.id === f.id).length > 1) fail('identifiant en double : ' + f.id);
  if (!RBY[f.region]) fail(`${f.id} : région inconnue ${f.region}`);
  if (!FAM[f.famille]) fail(`${f.id} : famille inconnue ${f.famille}`);
  if (!['AOP', 'IGP', ''].includes(f.label)) fail(`${f.id} : label inconnu ${f.label}`);
  if (!(f.intensite >= 1 && f.intensite <= 5)) fail(`${f.id} : intensité hors de 1 à 5`);
  if (f.indices.length < 4) fail(`${f.id} : il faut au moins 4 indices`);
  for (const a of f.aromes) if (!ARO[a]) fail(`${f.id} : arôme inconnu ${a}`);
  for (const p of f.pieges) if (!FRO[p]) hors.add(p);
  f.pieges = f.pieges.filter(p => FRO[p]);
}
for (const p of cours) for (const id of p.fromages) if (!FRO[id]) fail(`cours ${p.id} : fromage ${id}`);
for (const s of chariot) {
  if (s.fromages.length !== 6) fail(`chariot ${s.id} : il faut 6 fromages`);
  for (const id of [...s.fromages, ...(s.ok || []), ...Object.keys(s.mid || {}), ...Object.keys(s.ko || {})]) if (!FRO[id]) fail(`chariot ${s.id} : fromage ${id}`);
  if (s.type === 'regle') for (const id of s.fromages) if (!s.ok.includes(id) && !(s.mid || {})[id] && !(s.ko || {})[id]) fail(`chariot ${s.id} : pas de retour pour ${id}`);
}

// --- Images : assets/images/fromages/<id>-entier.webp et <id>-coupe.webp, intégrées au fichier ---
const IMG = path.join(ROOT, 'assets/images/fromages');
const credits = json('assets/images/credits.json');
const images = {};
let poids = 0;
for (const f of fromages) for (const v of ['entier', 'coupe']) {
  const p = path.join(IMG, `${f.id}-${v}.webp`);
  if (!fs.existsSync(p)) continue;
  const b = fs.readFileSync(p); poids += b.length;
  (images[f.id] = images[f.id] || {})[v] = 'data:image/webp;base64,' + b.toString('base64');
  if (!credits.find(c => c.fichier === `${f.id}-${v}.webp`)) fail(`image sans crédit : ${f.id}-${v}.webp (à ajouter dans assets/images/credits.json)`);
}
for (const f of fromages) delete f.images;

// --- Fond de carte : départements de France (france-geojson, d'après l'IGN), simplifié ---
const deps = json('data/raw/france-departements.geojson').features.map(ft => ({ type: 'Feature', id: ft.properties.code, properties: { nom: ft.properties.nom }, geometry: ft.geometry }));
for (const r of regions) for (const d of r.deps) if (!deps.find(x => x.id === d)) fail(`département inconnu ${d} (${r.nom})`);
const simplify = (t, q) => { t = topoS.presimplify(t); t = topoS.simplify(t, topoS.quantile(t, q)); return t; };
const ftopo = simplify(topojson.topology({ france: { type: 'FeatureCollection', features: deps } }, 1e4), 0.5);

const DB = { regions, familles, fromages, aromes, cours, chariot, credits, ftopo };
const lib = p => rd('node_modules/' + p);
const libs = [lib('@capacitor/core/dist/capacitor.js'), lib('d3-array/dist/d3-array.min.js'), lib('d3-geo/dist/d3-geo.min.js'), lib('topojson-client/dist/topojson-client.min.js')].join('\n');

// Polices embarquées (licence SIL OFL 1.1) : l'appli fonctionne sans Internet
const LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const face = (family, weight, file) => `@font-face{font-family:${family};font-style:normal;font-display:swap;font-weight:${weight};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, 'node_modules', file)).toString('base64')}) format('woff2');unicode-range:${LATIN}}`;
const fonts = ['/* Fraunces (c) The Fraunces Project Authors ; Inter (c) The Inter Project Authors ; SIL Open Font License 1.1 */',
  face('Fraunces', '100 900', '@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2'),
  ...[400, 500, 600].map(w => face('Inter', w, `@fontsource/inter/files/inter-latin-${w}-normal.woff2`))];

let html = rd('src/template.html');
const version = json('package.json').version;
html = html.replace('/*FONTS*/', () => fonts.join('\n')).replace('/*LIBS*/', () => libs)
  .replace('/*DATA*/', () => 'const DB=' + JSON.stringify(DB) + ';const IMAGES=' + JSON.stringify(images) + ';const VERSION=' + JSON.stringify(version) + ';');
fs.mkdirSync(path.join(ROOT, 'dist'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'dist/index.html'), html);
const nImg = Object.values(images).reduce((n, x) => n + Object.keys(x).length, 0);
console.log(`OK ${fromages.length} fromages, ${familles.length} familles, ${chariot.length} scénarios, ${nImg} images (${poids / 1024 | 0} Ko), ${html.length / 1024 | 0} Ko au total`);
if (hors.size) console.log('Pièges hors du corpus pour l\'instant :', [...hors].join(', '));
