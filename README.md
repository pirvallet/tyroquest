# Tyroquest

L'appli pour apprendre le fromage, du lait à l'assiette.

Version 0.1 : le prototype, en appli Android (APK) et en page web. Le parcours d'accueil « Du lait à l'assiette », les neuf familles de fromages, deux bassins (Auvergne et Jura, 12 fromages), quatre jeux (Qui suis-je ?, Reconnais-le, Le tri, Le chariot du resto) et un carnet de dégustation avec export et import JSON. L'appli fonctionne sans Internet, dans un seul fichier.

## Installer l'application (Android)

1. Sur le téléphone, ouvrir la page [Releases](https://github.com/pirvallet/tyroquest/releases/latest) de ce dépôt et télécharger le fichier `Tyroquest-x.y.z.apk`.
2. L'ouvrir. Android demande d'autoriser l'installation depuis le navigateur : accepter, puis « Installer ».
3. Pour une nouvelle version, refaire la même chose : la progression et le carnet sont conservés.

## Essayer la version web

Ouvre le fichier `dist/index.html` dans Chrome ou Safari (double-clic). Sur un téléphone, envoie-toi ce fichier et ouvre-le dans le navigateur. La progression et le carnet restent dans le navigateur qui a ouvert le fichier : pense à exporter ton carnet de temps en temps.

## Contenu du dossier

- `CLAUDE.md` : les consignes que Claude Code lit automatiquement à chaque session
- `docs/cadrage-tyroquest.md` : le document de cadrage du projet
- `docs/verification-labels.md` : la vérification des labels AOP/IGP et des familles auprès de l'INAO
- `data/` : les fiches fromages, familles, bassins, le cours d'accueil et les scénarios du chariot
- `src/template.html` : l'appli (HTML, CSS et JavaScript)
- `scripts/` : l'assemblage de l'appli et les outils d'images
- `assets/images/` : les images des fromages et leurs crédits
  - `fromages/` : les images validées
  - `candidats/` : les images téléchargées en attente de choix (non versionnées)
  - `a-integrer/` : les images générées, à déposer ici
- `dist/index.html` : l'appli assemblée, prête à ouvrir

## Pour les développeurs

Node.js est dans `~/.local/node/current/bin` : `export PATH=~/.local/node/current/bin:$PATH`.

- `npm install` : installe les outils
- `npm run build` : assemble `dist/index.html` à partir de `src/` et `data/`
- `npm test` : parcourt toute l'appli dans Chrome et échoue à la moindre erreur ; captures dans `tests/shots/`
- `npm run images:candidats` : cherche des photos libres sur Wikimedia Commons et produit la planche contact `assets/images/candidats/planche.html`
- `npm run apk` : produit l'APK Android (Java 21 et le SDK Android : `JAVA_HOME=$(/usr/libexec/java_home -v 21) ANDROID_HOME=~/Library/Android/sdk`)
- `npm run images:integrer` : intègre les photos choisies (`choix.json`) et les images générées (`a-integrer/`), puis met à jour `credits.json`

On ne modifie jamais `dist/` à la main : on modifie `src/` ou `data/`, puis on relance le build et le test.

## Sources et licences

- Labels et familles : référentiel des produits sous SIQO de l'INAO (data.gouv.fr, Licence Ouverte).
- Contours des départements : [france-geojson](https://github.com/gregoiredavid/france-geojson), d'après les données de l'IGN (Licence Ouverte).
- Photos : voir `assets/images/credits.json` et la page « Crédits et sources » de l'appli.
- Polices Fraunces et Inter : SIL Open Font License 1.1, voir `licences/`.
