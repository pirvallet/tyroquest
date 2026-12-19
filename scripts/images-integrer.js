// Intègre les images retenues : recadrage 800 × 600, conversion en WebP, nom <id>-entier.webp / <id>-coupe.webp,
// et mise à jour de assets/images/credits.json.
//  1. Photos de Wikimedia Commons choisies sur la planche contact : assets/images/candidats/choix.json
//  2. Images générées déposées par Pivi : assets/images/a-integrer/<id>-entier.png (ou .jpg, .webp), <id>-coupe.png
// Usage : npm run images:integrer
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const ROOT = path.join(__dirname, '..');
const IMG = path.join(ROOT, 'assets/images');
const CAND = path.join(IMG, 'candidats'), GEN = path.join(IMG, 'a-integrer'), OUT = path.join(IMG, 'fromages');
const ids = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'data/fromages.json'), 'utf8')).map(f => f.id));
const credits = JSON.parse(fs.readFileSync(path.join(IMG, 'credits.json'), 'utf8'));
const setCredit = c => { const i = credits.findIndex(x => x.fichier === c.fichier); if (i >= 0) credits[i] = c; else credits.push(c); };
const convert = (src, fichier) => sharp(src).rotate().resize(800, 600, { fit: 'cover', position: 'attention' }).webp({ quality: 80 }).toFile(path.join(OUT, fichier));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  let n = 0;
  const choixF = process.env.CHOIX || path.join(CAND, 'choix.json'); // CHOIX=… pour intégrer une sélection différente
  if (fs.existsSync(choixF)) {
    const choix = JSON.parse(fs.readFileSync(choixF, 'utf8')), cands = JSON.parse(fs.readFileSync(path.join(CAND, 'candidats.json'), 'utf8'));
    for (const [id, vs] of Object.entries(choix)) for (const [v, i] of Object.entries(vs)) {
      const c = (cands[id] || [])[i]; if (!c) { console.log(`Introuvable : ${id} ${v} n°${i}`); continue; }
      const fichier = `${id}-${v}.webp`;
      await convert(path.join(CAND, c.fichier), fichier);
      setCredit({ fichier, auteur: c.auteur, licence: c.licence, url: c.url, source: 'wikimedia', original: c.titre });
      n++; console.log(`${fichier} ← ${c.titre} (${c.licence})`);
    }
  }
  if (fs.existsSync(GEN)) for (const f of fs.readdirSync(GEN)) {
    const m = f.match(/^(.+)-(entier|coupe)\.(png|jpe?g|webp)$/i); if (!m) continue;
    if (!ids.has(m[1])) { console.log(`Ignoré (fromage inconnu) : ${f}`); continue; }
    const fichier = `${m[1]}-${m[2]}.webp`;
    await convert(path.join(GEN, f), fichier);
    setCredit({ fichier, auteur: 'Image générée', licence: '', url: '', source: 'generee' });
    n++; console.log(`${fichier} ← ${f} (image générée)`);
  }
  credits.sort((a, b) => a.fichier.localeCompare(b.fichier));
  fs.writeFileSync(path.join(IMG, 'credits.json'), JSON.stringify(credits, null, 2) + '\n');
  console.log(n ? `${n} image(s) intégrée(s). Lance ensuite : npm run build` : 'Rien à intégrer : ni choix.json, ni image dans a-integrer/.');
})().catch(e => { console.error(e.message); process.exit(1); });
