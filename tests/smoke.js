// Test automatique : ouvre l'appli, parcourt l'accueil, la carte, les fiches, joue chaque jeu jusqu'au bout,
// remplit le carnet et vérifie l'export. Échoue s'il y a une erreur JavaScript. Captures (400 px de large) dans tests/shots/.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const SHOTS = path.join(__dirname, 'shots');
fs.mkdirSync(SHOTS, { recursive: true });

(async () => {
  const exe = ['/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => fs.existsSync(p));
  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  const ctx = await browser.newContext({ viewport: { width: 400, height: 860 }, deviceScaleFactor: 2, acceptDownloads: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('dialog', d => d.accept());
  await page.goto('file://' + path.join(__dirname, '..', 'dist', 'index.html'));
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  const shot = async n => { await page.waitForTimeout(350); await page.screenshot({ path: path.join(SHOTS, n + '.png') }); };
  const full = async n => { await page.waitForTimeout(350); await page.screenshot({ path: path.join(SHOTS, n + '.png'), fullPage: true }); };

  // Premier lancement : le parcours « Du lait à l'assiette »
  if (!(await page.isVisible('#cours'))) throw new Error('le parcours d\'accueil ne s\'ouvre pas au premier lancement');
  await shot('01-accueil');
  for (let k = 0; k < 5; k++) { if (k === 2) await shot('02-accueil-caille'); await page.click('#cNext'); }
  await shot('03-accueil-fin');
  await page.click('[data-go="carte"]');
  await page.reload();
  if (await page.isVisible('#cours')) throw new Error('le parcours d\'accueil revient à chaque lancement');

  // Carte, bassin, fiche
  await full('10-carte');
  await page.click('#regList [data-r="auvergne"]');
  await full('11-auvergne');
  await page.click('#rvList [data-f="saint-nectaire"]');
  await full('12-fiche-saint-nectaire');
  await page.click('#sheet [data-fa]');
  await full('13-fiche-famille');
  await page.click('#sheet .close');
  await page.click('#rvBack');
  await page.click('#frMap [data-r="jura"]');
  await shot('14-jura');
  await page.click('#rvBack');

  // Apprendre
  await page.click('#tabs [data-t="apprendre"]');
  await full('20-apprendre');

  // Les jeux
  async function play(mode, step, name) {
    await page.click('#tabs [data-t="jeux"]');
    await page.click(`#modes [data-m="${mode}"]`);
    if (!(await page.isVisible('#game'))) return false;
    for (let guard = 0; guard < 40; guard++) {
      if (await page.isVisible('#end')) break;
      await step(page, guard);
      if (guard === 0) await shot(name + '-question');
      const next = await page.$('.fb [data-n]');
      if (next) { if (guard === 0) await full(name + '-verdict'); await next.click(); }
    }
    if (!(await page.isVisible('#end'))) throw new Error('partie non terminée : ' + mode);
    await shot(name + '-fin');
    await page.click('#home');
    return true;
  }
  const ans = async p => {
    if (await p.$('#ans')) { await p.fill('#ans', 'comte'); await p.press('#ans', 'Enter'); await p.waitForTimeout(50); if (await p.$('#pass:not([disabled])')) await p.click('#pass'); return; }
    if (await p.$('#tc')) { // le tri : un glisser-déposer sur le premier bac
      const c = await p.$('#tc'), b = await p.$('.bin'); const cb = await c.boundingBox(), bb = await b.boundingBox();
      await p.mouse.move(cb.x + 20, cb.y + 20); await p.mouse.down(); await p.mouse.move(cb.x + 40, cb.y + 60, { steps: 4 }); await p.mouse.move(bb.x + 20, bb.y + 20, { steps: 6 }); await p.mouse.up();
      if (!(await p.$('.fb'))) throw new Error('le glisser-déposer du tri ne répond pas');
      return;
    }
    if (await p.$('#chGo')) { // le chariot : on prend les n premiers
      const n = await p.evaluate(() => G.qs[G.i].s.n);
      for (let k = 0; k < n; k++) await p.click(`.ch:nth-child(${k + 1})`);
      await p.click('#chGo'); return;
    }
    const o = await p.$('.opt:not([disabled])'); if (o) await o.click();
  };
  await play('qui', ans, '30-qui');
  await play('tri', ans, '31-tri');
  await play('chariot', ans, '32-chariot');
  const reco = await play('reco', ans, '33-reco');
  if (!reco) console.log('Reconnais-le : pas encore assez de photos, jeu non testé');
  // Palier 2 de Qui suis-je ? : réponse écrite
  await page.evaluate(() => { const t = today(); for (const f of FROS) S.k['f:' + f.id] = { s: 35, iv: 5, due: t, last: t, n: 3, lap: 0 }; });
  await play('qui', ans, '34-qui-p2');

  // Le carnet : une dégustation, puis l'export
  await page.click('#tabs [data-t="carnet"]');
  await page.click('#newDeg');
  await page.selectOption('#dFro', 'comte');
  await page.fill('#dLieu', 'Fromagerie du marché');
  await page.click('#dCri'); await page.click('#dAro [data-a="fruite"]'); await page.click('#dNote [data-n="4"]');
  await full('40-carnet-fiche');
  await page.click('#dSave');
  if (await page.evaluate(() => S.carnet.length) !== 1) throw new Error('dégustation non enregistrée');
  await full('41-carnet');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#exportBtn')]);
  const out = JSON.parse(fs.readFileSync(await dl.path(), 'utf8'));
  if (out.app !== 'tyroquest' || out.carnet.length !== 1) throw new Error('export incorrect');
  // Import du même fichier : rien en double
  await page.setInputFiles('#importFile', await dl.path());
  await page.waitForTimeout(200);
  if (await page.evaluate(() => S.carnet.length) !== 1) throw new Error('l\'import a créé des doublons');
  // Profil de goût après 10 dégustations
  await page.evaluate(() => { for (let i = 0; i < 10; i++) S.carnet.push({ id: 'x' + i, date: Date.now() - i * 864e5, fromage: FROS[i % FROS.length].id, nom: '', lieu: '', avec: '', texture: 50, cristaux: false, intensite: 1 + i % 5, aromes: ['fruite', 'lactique'].slice(i % 2), sel: 1, acidite: 1, amertume: 0, note: 1 + (i * 7) % 5, texte: '' }); renderCarnet(); });
  await full('42-carnet-profil');
  await page.click('#aboutBtn');
  await shot('43-credits');

  await browser.close();
  if (errors.length) { console.error('ERREURS :\n' + errors.join('\n')); process.exit(1); }
  console.log('OK : l\'accueil, la carte, les fiches, les jeux et le carnet fonctionnent sans erreur. Captures dans tests/shots/');
})().catch(e => { console.error(e); process.exit(1); });
