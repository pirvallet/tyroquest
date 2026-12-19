# Tyroquest : document de cadrage

*Version 1, 19 décembre 2026. À donner à Claude Code comme point de départ.*

---

## 1. L'intention

Je pars presque de zéro en fromage. Je ne cherche pas à devenir expert. Je veux comprendre les bases, savoir lire un plateau au restaurant ou chez le fromager et choisir en connaissance de cause. Je veux aussi mieux comprendre ce que j'aime.

L'appli est la petite sœur d'Oenoquest, l'appli vin. Elle est **autonome** : aucun lien technique ni donnée partagée entre les deux. Elle part simplement de la même base de code et reprend le même esprit visuel. Les notions de vin utiles pour les accords sont intégrées directement à son contenu.

Elle est faite pour un usage personnel et quelques amis, sans publication sur le Play Store.

**Niveau visé** : un amateur averti, capable de reconnaître les grandes familles, de situer une soixantaine de fromages, de décrire une dégustation avec des mots justes et de composer un plateau cohérent.

---

## 2. Le fil conducteur : du lait à l'assiette

Toute l'appli raconte une seule histoire : **la façon dont le fromage est fabriqué explique ce qu'on trouve dans l'assiette.**

```
Le lait (espèce, cru ou non, saison)
   ↓ est caillé (présure ou acidification lactique)
   ↓ puis travaillé (découpé, chauffé ou non, pressé ou non)
   ↓ puis affiné (croûte fleurie, lavée, naturelle ; durée)
= une FAMILLE → une texture, une force, des arômes
   + un TERROIR → des noms, des appellations, des saisons
```

Chaque fromage de l'appli se rattache à ce fil. Quand on découvre un nom, on voit tout de suite son lait, sa famille et sa région, et les noms se rangent d'eux-mêmes au lieu d'être une liste à apprendre par cœur.

---

## 3. Le contenu, en 6 blocs

### Bloc 1 : Fabrication (le socle)
- Le lait : cru, thermisé ou pasteurisé, et ce que ce choix change au goût
- Le caillage : présure (pâte souple, fromages qui se gardent) ou lactique (pâte fragile, chèvres, fromages frais)
- Le décaillage, le moulage, l'égouttage et le salage
- Chauffer et presser le caillé : la clé des pâtes pressées et des pâtes cuites
- L'affinage : la flore de surface (Penicillium candidum, ferments du rouge), le lavage de la croûte, le persillage, la durée et la cave

### Bloc 2 : Les laits
- Vache, chèvre, brebis, bufflonne, mélanges
- Pour chacun : la couleur de la pâte, les arômes typiques, les saisons, les régions
- Les notions d'alpage, de lait d'hiver et de lait d'été (foin ou herbe)

### Bloc 3 : Les familles
| Famille | Ce qui la fait | Exemples |
|---|---|---|
| Pâte fraîche | Pas d'affinage | Brousse, brocciu frais, faisselle |
| Pâte molle à croûte fleurie | Flore blanche | Camembert, brie de Meaux, chaource |
| Pâte molle à croûte lavée | Croûte lavée, orangée | Époisses, munster, maroilles, mont d'or |
| Pâte persillée | Moisissures internes | Roquefort, bleu d'Auvergne, fourme d'Ambert |
| Pâte pressée non cuite | Caillé pressé, pas chauffé | Reblochon, saint-nectaire, cantal, morbier |
| Pâte pressée cuite | Caillé chauffé puis pressé | Comté, beaufort, gruyère, parmesan |
| Pâte filée | Caillé étiré dans l'eau chaude | Mozzarella, burrata |
| Chèvres (croûte naturelle ou cendrée) | Caillage lactique en général | Crottin de Chavignol, sainte-maure, valençay |

### Bloc 4 : Géographie et labels
- Les labels : AOP, IGP, Label Rouge, fermier, laitier, artisanal, lait cru
- Les cartes par bassin (voir le corpus en §4)
- France détaillée ; Suisse et Italie en version courte (les incontournables, sans entrer dans le détail des zones)

### Bloc 5 : Dégustation
- **Voir** : la croûte, la couleur de la pâte, les trous (« yeux »), le persillage
- **Toucher** : souple, coulant, ferme, friable, cristaux de tyrosine dans les vieux fromages
- **Sentir** : les familles d'arômes (lactique, végétal, fruité, floral, animal, sous-bois, torréfié, épicé)
- **Goûter** : le sel, l'acidité, l'amertume, l'intensité, la persistance
- Sur un plateau : déguster du plus doux au plus fort, et goûter la croûte (ou non)

### Bloc 6 : En pratique
- Lire un chariot ou un plateau au restaurant et choisir dedans
- Composer un plateau : de 3 à 5 fromages, avec des laits, des familles et une progression variés
- La saisonnalité : mont d'or en hiver, chèvres au printemps, fromages d'alpage
- Couper chaque forme (meule, pyramide, bûche, part de brie) et conserver
- Le vocabulaire du fromager
- **Les accords avec le vin** : une carte de cours sur les principes (gras et acidité, sel et sucre, intensités qui se répondent, accords de terroir, vin blanc souvent plus facile que le rouge) et les accords classiques (comté et vin jaune, crottin de Chavignol et sancerre, roquefort et sauternes, munster et gewurztraminer, beaufort et vins blancs de Savoie, ossau-iraty et jurançon, époisses et bourgogne blanc, maroilles et bière, à vérifier et à compléter). Chaque fiche fromage indique un ou deux vins conseillés et la raison de l'accord.

---

## 4. Le corpus de fromages

Ce corpus sert de base de travail. Avec Claude Code, il faudra **générer une fiche par fromage, puis vérifier chaque statut AOP/IGP et chaque famille** sur des sources officielles (INAO, eAmbrosia).

### France (environ 55 fromages, détaillés)
- **Normandie** : camembert de Normandie, pont-l'évêque, livarot, neufchâtel
- **Île-de-France et Champagne** : brie de Meaux, brie de Melun, coulommiers, chaource, langres, brillat-savarin
- **Nord** : maroilles, mimolette
- **Est (Alsace-Lorraine)** : munster
- **Bourgogne** : époisses, charolais, mâconnais
- **Jura et Franche-Comté** : comté, morbier, mont d'or, bleu de Gex, cancoillotte
- **Savoie et Alpes** : beaufort, reblochon, abondance, tome des Bauges, tomme de Savoie, raclette de Savoie, emmental de Savoie, chevrotin, saint-marcellin, bleu du Vercors-Sassenage
- **Auvergne** : cantal, salers, saint-nectaire, bleu d'Auvergne, fourme d'Ambert, laguiole, gaperon
- **Val de Loire et Centre-Ouest (chèvres)** : crottin de Chavignol, sainte-maure de Touraine, valençay, selles-sur-cher, pouligny-saint-pierre, chabichou du Poitou
- **Sud-Ouest et Pyrénées** : roquefort, ossau-iraty, rocamadour, bleu des Causses, tomme des Pyrénées
- **Sud-Est** : banon, pélardon, picodon, brousse du Rove, rigotte de Condrieu
- **Corse** : brocciu

### Suisse (version courte, environ 7 fromages)
Gruyère, emmentaler, vacherin fribourgeois, vacherin Mont-d'Or, tête de moine, raclette du Valais, appenzeller.

### Italie (version courte, environ 9 fromages)
Parmigiano reggiano, grana padano, pecorino romano, gorgonzola, taleggio, fontina, mozzarella di bufala, burrata, ricotta.

**Pièges pédagogiques à exploiter dans les jeux** : comté, gruyère et beaufort ; mont d'or et vacherin Mont-d'Or ; emmental et emmentaler ; tome et tomme.

---

## 5. L'expérience

Les principes sont les mêmes que pour l'appli vin :
- **Pas de progression linéaire.** Un hub donne accès aux 6 blocs, aux cartes, aux jeux et au carnet.
- **Un espace de jeu libre**, accessible dès le départ.
- **Un niveau adaptatif** : chaque notion et chaque fromage ont un score de maîtrise. Les jeux piochent en priorité dans ce qui est fragile, avec un principe de répétition espacée.
- **Un démarrage débutant** : au premier lancement, un parcours d'accueil court (« Du lait à l'assiette », 5 minutes) pose le fil conducteur, puis tout est ouvert.
- **On joue seul**, sans compte ni classement.
- **Des cours courts** : des cartes de 1 à 3 minutes, très visuelles (schémas de fabrication, coupes de fromages), avec une anecdote ou un morceau d'histoire quand il y en a un bon.

---

## 6. Les jeux

| Jeu | Principe | Ce qu'il fait apprendre |
|---|---|---|
| **Qui suis-je ?** | Les indices arrivent un par un (lait, croûte, région, forme, anecdote). Moins on en utilise, plus on marque de points. | Relier un nom à son profil |
| **Le tri** | Glisser des fromages dans leur famille, leur lait ou leur région sur la carte | Classer et situer |
| **La fabrique** | Remettre dans l'ordre les étapes qui mènent à un fromage, ou deviner la famille à partir d'un procédé | Comprendre le fil conducteur |
| **Le chariot du resto** | Un scénario : 6 fromages proposés et une consigne (« plateau varié de 3 », « je n'aime pas les goûts forts », « avec un vin jaune »). On choisit, puis on reçoit un retour argumenté. | Choisir en situation réelle |
| **Composer un plateau** | Un puzzle sous contraintes (laits, familles, progression, saison) | Équilibrer un plateau |
| **Reconnais-le** | Une photo (fromage entier, puis vue en coupe), on choisit parmi 4 noms. En mode difficile, seule la coupe est montrée. | Identifier à l'œil, comme sur un plateau |
| **Vrai ou faux express** | 60 secondes de chrono avec les pièges du §4 | Consolider |
| **Collection** | Les fiches se débloquent quand un fromage est maîtrisé ou dégusté dans la vraie vie (via le carnet) | Motivation, vue d'ensemble |

---

## 7. Le carnet de dégustation

Son but : **découvrir ce que j'aime, plus précisément qu'aujourd'hui.** Le carnet n'est pas un examen. Il doit se remplir en 1 à 2 minutes, au resto ou chez soi.

### La fiche de dégustation
1. **Le fromage** : choisi dans le corpus (les infos se pré-remplissent) ou saisi librement
2. **Le contexte** (facultatif) : lieu, fromager, avec quoi
3. **La texture** : un curseur de coulant à ferme, plus une puce « cristaux » si besoin
4. **L'intensité** : un curseur de doux à puissant
5. **Les arômes** : des puces à cocher par famille (lactique, végétal, fruité, animal…)
6. **Le sel, l'acidité et l'amertume** : peu, moyen ou marqué
7. **J'aime** : une note de 1 à 5, la donnée la plus importante
8. Une note libre et une photo (facultatives)

### Ce qu'il en tire
- **Un profil de goût**, qui apparaît après une dizaine de dégustations : laits, familles, niveau d'intensité et arômes les mieux notés. Par exemple : « Tu notes mieux les pâtes pressées cuites et le brebis, et tu es moins à l'aise avec les croûtes lavées puissantes. »
- **Une liste « à goûter »** : des fromages du corpus proches de ce que j'aime, plus un pas de côté pour élargir mes goûts
- **Un lien avec l'apprentissage** : un fromage dégusté se débloque dans la collection et compte dans la maîtrise

Les données restent stockées en local, avec un export JSON pour la sauvegarde.

---

## 8. Le modèle de données (première version)

```json
{
  "id": "comte",
  "nom": "Comté",
  "pays": "FR",
  "region": "jura-franche-comte",
  "coords": [46.9, 6.3],
  "label": "AOP",
  "lait": ["vache"],
  "lait_traitement": "cru",
  "famille": "pressee-cuite",
  "caillage": "presure",
  "croute": "naturelle-brossee",
  "forme": "meule",
  "affinage_mois": [4, 36],
  "saison": "toute l'annee (laits d'ete et d'hiver differents)",
  "intensite": 2,
  "texture": "ferme, cristaux avec l'age",
  "aromes": ["fruite", "lactique", "torrefie"],
  "anecdote": "...",
  "pieges": ["gruyere", "beaufort"],
  "images": {
    "entier": "assets/images/fromages/comte-entier.webp",
    "coupe": "assets/images/fromages/comte-coupe.webp"
  },
  "accords": [
    { "vin": "Vin jaune (Jura)", "pourquoi": "Notes de noix communes, accord de terroir" }
  ],
  "niveau": 1
}
```

Les autres fichiers prévus : `familles.json`, `laits.json`, `regions.json` (avec les contours pour les cartes), `cours.json` et `carnet` (local, propre à l'utilisateur).

---

## 9. Les choix techniques et visuels

- **Le socle** : on part d'une **copie** de la base de code d'Oenoquest (elle-même issue de GéoQuest), en HTML/JS hébergé sur GitHub. C'est un dépôt séparé, sans dépendance avec Oenoquest. Avant de commencer, Claude Code lira le code d'Oenoquest pour reprendre sa structure, ses composants et ses mécaniques (cartes, quiz, score de maîtrise).
- **Pas d'IA dans l'appli en V1.**
- **Le design** : minimaliste et moderne, en version claire, cousin du style « carnet de voyage » d'Oenoquest, avec la même grammaire (typographie, cartes, composants) et une palette propre (ivoire, crème, ocre de croûte, touches de vert alpage).
- **Les illustrations** : des schémas de fabrication et des pictogrammes de familles, dessinés en SVG simple. Les fromages eux-mêmes sont montrés en images (§10).

---

## 10. Les images des fromages

Pour apprendre à reconnaître un fromage, il faut le voir. Les images servent sur les fiches, dans le cours sur les familles et dans les jeux (Qui suis-je ?, Reconnais-le, Le tri, Le chariot du resto).

### Le besoin
- **Deux images par fromage** : le fromage entier (sa forme et sa croûte) et une vue en coupe (la pâte, les trous, le persillage). C'est la coupe qu'on voit sur un plateau.
- **Environ 150 images** pour le corpus complet. Le prototype n'en demande qu'une vingtaine (Auvergne et Jura).
- **Un rendu homogène** : fond clair et neutre, lumière douce, même cadrage. Sans cette cohérence, les jeux deviennent trop faciles (on reconnaît la photo au lieu du fromage) et l'appli perd son style.
- **Le format** : WebP, environ 800 px de côté, poids léger.

### Les sources, par ordre de préférence
1. **Les images libres de droits**, sur Wikimedia Commons d'abord : seulement des licences CC0, domaine public, CC BY ou CC BY-SA. Les licences CC BY et CC BY-SA imposent de citer l'auteur, même pour un usage personnel. Chaque image est donc consignée dans `assets/images/credits.json` (fichier, auteur, licence, URL d'origine), et l'appli affiche ces crédits dans une page « À propos ».
2. **Les images générées** (par exemple avec Nano Banana 2), quand aucune image libre n'est exploitable ou pour harmoniser le style. Ces images sont signalées `"source": "generee"` dans les crédits.

### Les précautions pour les images générées
- Un modèle d'image peut se tromper sur un fromage précis (couleur de croûte, trous qui n'existent pas, mauvaise forme). Chaque image générée est donc **comparée à une vraie photo de référence** avant d'être validée.
- Pas d'étiquette, de marque ni de logo sur les images.
- Le même gabarit de consigne pour toutes les images, pour garder la cohérence. Par exemple : *« Photographie culinaire réaliste d'un [fromage] entier, [forme, croûte, couleur], posé sur une planche en bois clair, fond blanc cassé uni, lumière naturelle douce, vue de trois quarts, sans étiquette ni texte. »* La version coupe ajoute la description de la pâte.

### Le processus dans Claude Code
1. Claude Code écrit un petit script qui cherche des images candidates sur Wikimedia Commons pour chaque fromage, les télécharge dans `assets/images/candidats/` avec leurs licences, puis produit une **planche contact HTML** pour que je choisisse.
2. Les images retenues sont recadrées, converties en WebP, renommées (`comte-entier.webp`, `comte-coupe.webp`) et ajoutées aux crédits.
3. Pour les manques, Claude Code génère un fichier `docs/images-a-generer.md` avec une consigne prête à l'emploi par image, en suivant le gabarit et la fiche du fromage.
4. Je génère ces images et les dépose dans `assets/images/a-integrer/`. Claude Code les intègre ensuite (format, nom, crédits).

---

## 11. Le plan de construction dans Claude Code

1. **Le prototype**, sur un périmètre réduit :
   - Le parcours d'accueil « Du lait à l'assiette » et le bloc Familles
   - Deux régions : **Auvergne** (5 AOP qui couvrent plusieurs familles) et **Jura** (pont avec le vin jaune)
   - Les images des fromages de ces deux régions (§10)
   - Quatre jeux : Qui suis-je ?, Reconnais-le, Le tri et Le chariot du resto
   - Un carnet de dégustation minimal
2. **Le test en conditions réelles** : au restaurant et chez le fromager, pour ajuster le carnet et le chariot.
3. **L'extension** : le reste de la France, les autres jeux et le profil de goût.
4. **Suisse et Italie**, en version courte.

---

## 12. Les décisions prises

- **Le démarrage** : le prototype d'Oenoquest est stabilisé, on peut partir de sa base.
- **Le contenu** : pas de relecture avec des livres. Les labels, les zones et les familles seront vérifiés auprès des sources officielles (INAO pour la France, eAmbrosia pour l'Europe, registre AOP/IGP suisse).
- **Les images** : d'abord des images libres de droits avec crédits, sinon des images générées et vérifiées (§10).
- **Le nom** : Tyroquest (du grec *tyros*, « fromage », comme *oinos* pour Oenoquest).
