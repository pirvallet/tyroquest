# Vérification des labels et des familles

Source : **référentiel officiel des produits sous SIQO de l'INAO**, publié sur data.gouv.fr (fichier `2025-12-31-inao-ref-produit-siqo.csv`, extraction du 31 décembre 2025, la plus récente disponible au 19 décembre 2026).
Adresse : https://www.data.gouv.fr/fr/datasets/referentiel-des-produits-sous-signe-officiel-didentification-de-la-qualite-et-de-lorigine-siqo/

La colonne « catégorie » de l'INAO donne aussi la famille du fromage. C'est elle qui sert de référence pour les familles.

## Prototype : Auvergne et Jura

| Fromage | Nom officiel (INAO) | Label | Catégorie INAO (famille) | État |
|---|---|---|---|---|
| Cantal | Cantal ou Fourme de Cantal | AOP | Pâte pressée non cuite | Publié |
| Salers | Salers | AOP | Pâte pressée non cuite | Publié |
| Laguiole | Laguiole | AOP | Pâte pressée non cuite | Publié |
| Saint-nectaire | Saint-Nectaire | AOP | Pâte pressée non cuite | Publié |
| Bleu d'Auvergne | Bleu d'Auvergne | AOP | Pâte persillée | Publié |
| Fourme d'Ambert | Fourme d'Ambert | AOP | Pâte persillée | Publié |
| Gaperon | *absent du référentiel* | Aucun | *non classé par l'INAO* | — |
| Comté | Comté | AOP | Pâte pressée cuite | Publié |
| Morbier | Morbier | AOP | Pâte pressée non cuite | Publié |
| Mont d'or | Mont d'Or ou Vacherin du Haut-Doubs | AOP | Pâte molle et croûte lavée | Publié |
| Bleu de Gex | Bleu de Gex haut Jura ou Bleu de Septmoncel | AOP | Pâte persillée | Publié |
| Cancoillotte | Cancoillotte | IGP | Autres fromages (frais, blanc, fondu…) | Publié |

## Points incertains, à trancher par Pivi

- **Gaperon** : il n'a ni AOP ni IGP dans le référentiel. Sa famille n'est donc pas fixée par une source officielle ; l'appli le range en pâte pressée non cuite, ce qui reste à confirmer.
- **Cancoillotte** : c'est un fromage fondu, qui n'entre dans aucune des 8 familles du cadrage. L'appli ajoute une 9e famille, « Fromage fondu », pour elle seule.
- **Laguiole** : l'aire de l'AOP est l'Aubrac, à cheval sur l'Aveyron (Occitanie), le Cantal et la Lozère. Il est classé dans le bassin « Auvergne » comme le prévoit le cadrage, mais la ville de Laguiole est en Aveyron.
- **Bleu de Gex** : le village de Gex est dans l'Ain, la zone couvre aussi le haut Jura. Il est classé dans le bassin « Jura ».
- **Traitement du lait** : le lait cru est obligatoire pour le comté, le salers, le laguiole, le morbier, le mont d'or et le bleu de Gex. Pour le cantal, le saint-nectaire laitier, le bleu d'Auvergne et la fourme d'Ambert, le lait peut être pasteurisé ou thermisé selon les fabricants. Ces règles viennent de mes connaissances : elles restent à confirmer dans chaque cahier des charges (le site de l'INAO est protégé par un CAPTCHA, que je ne contourne pas).

## Pièges repérés dans le référentiel, utiles pour la suite

- **Gruyère** : il existe un gruyère **IGP français** (catégorie pâte pressée cuite), en plus du Gruyère AOP suisse.
- **Emmental de Savoie** et **Emmental français Est-Central** sont des IGP, pas des AOP.
- **Brillat-savarin**, **saint-marcellin**, **tomme de Savoie**, **tomme des Pyrénées** et **raclette de Savoie** sont des IGP.
