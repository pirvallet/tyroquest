# Tyroquest : consignes pour Claude Code

## Le projet
Tyroquest est une appli ludique pour apprendre les bases du fromage : fabrication, laits, familles, géographie et labels, dégustation, et comment choisir au restaurant. Elle est destinée à un usage personnel et à quelques amis, sans publication sur un store.

**Le document de référence est `docs/cadrage-tyroquest.md`.** Lis-le en entier avant toute proposition. Son fil conducteur, « du lait à l'assiette », doit se retrouver partout dans l'appli.

## L'utilisateur
- Pivi n'est pas développeur. Explique tes choix simplement, sans jargon inutile, et dis-lui concrètement comment tester (quel fichier ouvrir, quelle commande lancer).
- Réponds en français.
- Dans les listes à puces, mets une majuscule au premier mot de chaque élément.
- Il aime les designs minimalistes et modernes, en version claire.

## La base de code de départ
On part d'une **copie** de la base d'Oenoquest, son appli vin, elle-même issue de GéoQuest.
- Chemin du dossier Oenoquest : `/Users/pivi/Downloads/oenoquest`. S'il n'est pas renseigné, demande-le avant de commencer.
- Lis ce code pour reprendre sa structure, ses composants (cartes, quiz, score de maîtrise, navigation) et sa grammaire visuelle.
- Tyroquest reste **un dépôt séparé, sans aucune dépendance** vers Oenoquest : aucun import, aucun fichier partagé, aucun lien entre les deux applis.

## La méthode de travail
1. **Commence par proposer, sans coder** : la structure du projet, la liste des écrans et le plan du prototype défini au §11 du cadrage. Attends la validation de Pivi.
2. Avance par petites étapes testables, avec à chaque fois un résultat visible dans le navigateur.
3. Pas d'IA intégrée à l'appli en V1.
4. Le carnet de dégustation est stocké en local, avec un export et un import JSON.

## Les données
- Les fiches fromages sont dans `data/`, selon le modèle du §8 du cadrage.
- Les connaissances générales ne suffisent pas : **vérifie chaque statut AOP/IGP, chaque zone et chaque famille** auprès des sources officielles (INAO, eAmbrosia, registre suisse des AOP/IGP). Signale à Pivi tout point incertain au lieu de trancher seul.

## Les images (§10 du cadrage)
- Deux images par fromage : `[id]-entier.webp` et `[id]-coupe.webp`, environ 800 px, dans `assets/images/fromages/`.
- Cherche d'abord sur Wikimedia Commons, en ne gardant que les licences CC0, domaine public, CC BY ou CC BY-SA. Les candidates vont dans `assets/images/candidats/` (non versionné), avec une planche contact HTML pour que Pivi choisisse.
- Chaque image retenue est consignée dans `assets/images/credits.json` (fichier, auteur, licence, URL d'origine, source).
- Pour les manques, rédige `docs/images-a-generer.md` avec une consigne par image (gabarit du §10). Pivi génère les images lui-même et les dépose dans `assets/images/a-integrer/`. Tu les intègres ensuite, avec la mention `"source": "generee"` dans les crédits.
- Jamais de marque, d'étiquette ni de logo sur les images.

## État du projet (mis à jour le 19/12/2026, version 0.2.0)

Même architecture qu'Oenoquest : un seul fichier HTML assemblé par `scripts/build.js` (`src/template.html` + `data/*.json` + images en base64 + polices + d3-geo/topojson) → `dist/index.html`. `npm run build`, puis `npm test` (Playwright avec le Chrome du Mac). Node : `export PATH=~/.local/node/current/bin:$PATH`. On ne modifie jamais `dist/` à la main.

- Données : `fromages.json` (12 fiches, modèle du §8 plus `zone` et `indices`), `familles.json` (8 familles du cadrage + « Fromage fondu » pour la cancoillotte), `regions.json`, `cours.json` (les 5 pages de l'accueil), `chariot.json` (scénarios : `type` « varie » calculé, ou « regle » avec `ok`, `mid`, `ko`). Le build vérifie les liens entre fichiers.
- Labels vérifiés dans le référentiel SIQO de l'INAO (data.gouv.fr) : voir `docs/verification-labels.md`, avec les points incertains.
- Appli : onglets Carte (France puis bassin), Apprendre (6 blocs, 2 ouverts), Jeux (Qui suis-je ? à 2 paliers, Reconnais-le, Le tri par famille ou bassin, Le chariot du resto), Carnet (dégustations, profil de goût dès 10 fiches, export/import JSON, crédits). Maîtrise et répétition espacée reprises d'Oenoquest (clés `f:` fromage, `ch:` scénario). Sauvegarde `localStorage` sous la clé `tyroquest`.
- Sans photo, un fromage est dessiné par le pictogramme SVG de sa famille ; Reconnais-le ne se lance qu'avec au moins deux fromages photographiés.
- Photos (0.2.0) : 15 photos Wikimedia Commons choisies par Pivi (toutes CC BY-SA, crédits dans `credits.json`). Les deux photos du mont d'or qu'il avait cochées ont été écartées (boîte imprimée « Les Monts de Joux », étalage avec étiquettes). 9 images restent à générer : voir `docs/images-a-generer.md`. La photo entière du salers montre « TRADITION SALERS » frappé dans la croûte : elle donne la réponse dans Reconnais-le, à remplacer un jour.
- Images : `npm run images:candidats` (catégories Wikimedia Commons, le moteur de recherche de Commons refuse souvent les clients anonymes) → planche contact → `choix.json` → `npm run images:integrer`.
- GitHub : dépôt public `pirvallet/tyroquest` (rendu public le 19/12/2026 à la demande de Pivi, comme Oenoquest). `dist/index.html` est versionné pour pouvoir l'ouvrir directement.
- Application Android (Capacitor 8, dossier `android/`, identifiant `fr.tyroquest.app`), même démarche qu'Oenoquest : `JAVA_HOME=$(/usr/libexec/java_home -v 21) ANDROID_HOME=~/Library/Android/sdk npm run apk` → `android/app/build/outputs/apk/debug/app-debug.apk`. `npm run icons` regénère l'icône (part de fromage ocre) et l'écran de démarrage. Sauvegarde copiée dans `@capacitor/preferences` ; export du carnet par `@capacitor/filesystem` + `@capacitor/share` (le lien de téléchargement ne marche pas dans la WebView). Bouton retour : fiche, cours, partie, bassin, puis quitte depuis la carte de France. Émulateur : `A55`.
- Chaque version = une release GitHub `vX.Y.Z` avec `Tyroquest-X.Y.Z.apk`. Monter `version` dans `package.json` et `versionCode`/`versionName` dans `android/app/build.gradle`. Les amis installent l'APK depuis https://github.com/pirvallet/tyroquest/releases/latest.
