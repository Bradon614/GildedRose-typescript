# Gilded Rose — TypeScript

Projet du cours **PROG5 — Clean Code** : le kata *Gilded Rose*, en TypeScript.

Le point de départ est le squelette officiel du kata TypeScript. Son implémentation
initiale (`updateQuality`) tenait toutes les règles de la boutique dans une seule boucle de
49 lignes de conditions imbriquées, avec les huit littéraux de noms d'objets (seulement
trois noms distincts) et le seuil de qualité `50` répétés partout.
Ce projet livre cette implémentation refactorisée, un jeu de tests qui garantit que le
comportement n'a pas changé, et l'ajout de la règle des objets *Conjured*.

Le travail réalisé avec l'IA est documenté dans [JOURNAL-IA.md](JOURNAL-IA.md).

## Sommaire

- [Objectif pédagogique](#objectif-pédagogique)
- [Technologies](#technologies)
- [Structure du projet](#structure-du-projet)
- [Règles métier](#règles-métier)
- [Installation](#installation)
- [Commandes](#commandes)
- [Tests](#tests)
- [Décisions techniques](#décisions-techniques)

## Objectif pédagogique

L'objectif n'est pas seulement de faire fonctionner le programme, mais d'appliquer les
principes Clean Code du cours :

1. **Noms explicites** — `qualityOfNextDay`, `backstagePassBonus`, `expiryMultiplier`
   remplacent les blocs anonymes de conditions.
2. **Responsabilités séparées** — le calcul (`qualityOfNextDay`) est séparé de la
   mutation (`updateItem`), elle-même séparée de l'itération (`updateQuality`).
3. **Maîtrise des effets de bord** — une seule fonction écrit dans un objet ; la fixture
   de test ne produit plus de sortie console quand elle est importée.
4. **Immutabilité lorsque c'est pertinent** — `Item.name` et `GildedRose.items` sont
   `readonly`, aucune structure n'est recréée inutilement.
5. **Gestion des erreurs** — les bornes de qualité `0..50` sont appliquées à un seul
   endroit (`decreaseQuality` / `increaseQuality`), au lieu des six conditions
   disséminées dans le code d'origine (quatre `quality < 50`, deux `quality > 0`).
6. **Absence de duplication** — les noms d'objets et les valeurs métier sont des
   constantes nommées, chaque règle n'est écrite qu'une fois.

Le code reste volontairement simple, lisible par un étudiant de L3 et sans abstraction
superflue : pas de classe de stratégie, pas d'interface décorative, pas de fonctionnalité
TypeScript avancée utilisée juste pour démontrer qu'on la connaît.

## Technologies

| Outil | Version installée | Rôle |
| --- | --- | --- |
| Node.js | 24.18.0 | Exécution |
| npm | 11.16.0 | Dépendances et scripts |
| TypeScript | 5.9.3 | Langage, en mode `strict` |
| Vitest | 3.2.7 | Tests (`describe` / `it` / `expect`) |
| @vitest/coverage-v8 | 3.2.7 | Couverture de code |
| ESLint | 9.39.5 + typescript-eslint 8.74.0 | Analyse statique |
| ts-node | 10.9.2 | Exécution directe de la fixture en TypeScript |

Huit dépendances de développement, toutes justifiées. Le squelette d'origine en proposait
davantage : Jest, Mocha, Chai, nyc, rimraf et `vite-tsconfig-paths` ont été retirés, car
ils dupliquaient le même rôle (voir [Décisions techniques](#décisions-techniques)).

## Structure du projet

```
.
├── app/
│   └── gilded-rose.ts                  Code de production (classes + règles de qualité)
├── test/
│   ├── fixture/
│   │   ├── after-days.ts               Utilitaire : vieillit un objet de N jours
│   │   └── text-fixture.ts             Rendu pur de l'inventaire, sans effet de bord
│   ├── golden-master/
│   │   └── expected-inventory.txt      Référence : inventaire de la fixture sur 30 jours
│   ├── conjured.spec.ts                Règles métier des objets Conjured
│   ├── gilded-rose.spec.ts             Caractérisation + règles historiques
│   ├── golden-master.spec.ts           Test de non-régression global
│   └── golden-master-text-test.ts      Fixture exécutable en ligne de commande
├── eslint.config.mjs
├── JOURNAL-IA.md                       Journal d'utilisation de l'IA
├── tsconfig.json                       Configuration de référence (strict)
├── tsconfig.build.json                 Émission limitée à app/
├── vitest.config.ts
└── package.json
```

Le fichier `texttest_rig.py` du squelette d'origine est conservé tel quel : c'est un pont
optionnel vers l'outil Python *TextTest*, qui n'est pas utilisé ici (le golden master est
vérifié par Vitest). Il dépend d'un dossier `../texttests/` absent de ce dépôt.

## Règles métier

| Objet | Qualité | `sellIn` |
| --- | --- | --- |
| Objet normal | −1 par jour, −2 après la date de vente, jamais sous 0 | −1 par jour |
| `Aged Brie` | +1 par jour, +2 après la date de vente, jamais au-dessus de 50 | −1 par jour |
| `Backstage passes to a TAFKAL80ETC concert` | +1 si `sellIn` > 10, +2 si `sellIn` ≤ 10, +3 si `sellIn` ≤ 5, 0 après le concert, jamais au-dessus de 50 | −1 par jour |
| `Sulfuras, Hand of Ragnaros` | ne change jamais | ne change jamais |
| `Conjured …` | −2 par jour, −4 après la date de vente, jamais sous 0 | −1 par jour |

Comportements complémentaires, tous couverts par les tests :

- un nom inconnu suit le comportement d'un objet normal ;
- un objet est *Conjured* dès que son nom **commence par** `Conjured`
  (`name.startsWith('Conjured')`) ;
- les qualités initiales hors bornes ne sont **pas** normalisées artificiellement : une
  qualité de `55` reste `55`, une qualité négative n'est pas ramenée à `0` ;
- les catégories combinées (`Conjured Aged Brie`) sont hors périmètre ;
- pour `sellIn = 0`, un objet Conjured perd bien **4** points de qualité au total.

### Précision sur les seuils des Backstage passes

Les seuils sont évalués sur la valeur de `sellIn` **avant** que le jour ne passe, comme
dans l'implémentation historique. « `sellIn` inférieur à 11 » correspond donc à
`sellIn ≤ 10`. Les tests de caractérisation figent ce comportement, et le golden master
le vérifie sur 30 jours.

## Installation

Prérequis : Node.js 20 ou plus récent (testé avec Node.js 24.18.0) et npm.

```sh
npm install
```

## Commandes

| Commande | Effet |
| --- | --- |
| `npm run build` | Compile `app/` vers `dist/` (`tsc -p tsconfig.build.json`) |
| `npm run typecheck` | Vérifie les types de `app/` **et** `test/` sans rien écrire |
| `npm run lint` | Analyse ESLint sur tout le dépôt |
| `npm run test` | Lance toute la suite Vitest une fois |
| `npm run test:watch` | Relance les tests à chaque modification |
| `npm run coverage` | Tests + rapport de couverture (`coverage/`) |
| `npm run check` | `typecheck` puis `lint` puis `test` |
| `npm run golden-master` | Affiche l'inventaire de la fixture (2 jours par défaut) |
| `npm run golden-master -- 30` | Idem, sur 30 jours |

Avant de rendre ou de livrer une modification :

```sh
npm run check
```

## Tests

24 tests, 36 assertions, répartis en trois fichiers :

| Fichier | Tests | Rôle |
| --- | --- | --- |
| `test/gilded-rose.spec.ts` | 18 | Règles des objets normaux, Aged Brie, Backstage passes, Sulfuras, noms inconnus, bornes de qualité, comportements hors périmètre conservés |
| `test/conjured.spec.ts` | 5 | Règles métier des objets Conjured |
| `test/golden-master.spec.ts` | 1 | Inventaire complet de la fixture sur 30 jours |

Le golden master (`test/golden-master/expected-inventory.txt`) a d'abord été **généré à
partir de l'implémentation d'origine**, puis mis à jour **une seule fois**, volontairement,
lors de l'ajout de la règle Conjured. Cette mise à jour ne touchait que 4 lignes, toutes
sur `Conjured Mana Cake` : c'est la preuve que rien d'autre n'a bougé.

Si le fichier de référence est absent, le test le régénère, échoue, et demande une relecture
avant acceptation — même principe qu'un snapshot.

Les tests sont volontairement écrits contre l'API publique (`GildedRose.updateQuality`), et
testent le résultat après un ou plusieurs jours réels plutôt que des fonctions internes.

## Décisions techniques

**Vitest plutôt que Jest ou Mocha.** Le squelette proposait trois frameworks de test avec
des fichiers de test strictement identiques, et son propre commentaire invitait à en
choisir un seul. Vitest a été retenu : un seul fichier de configuration, TypeScript
exécuté nativement sans transpilation préalable, `tsconfig` lu directement pour les
alias, et une couverture `v8` intégrée. Jest, Mocha, Chai, nyc et rimraf ont donc été
retirés, ainsi que leurs configurations et leurs doublons de tests.

**Imports relatifs plutôt qu'alias `@/`.** Le squelette utilisait `paths: { "@/*": ... }`,
ce qui demandait `vite-tsconfig-paths` côté tests et `pathsToModuleNameMapper` côté Jest.
Avec un seul dossier source, l'alias n'apportait rien et cassait même le JavaScript émis :
`tsc` ne réécrit pas les alias, donc `dist/gilded-rose.js` n'aurait pas pu être exécuté.
Les imports sont désormais relatifs, lisibles et exécutables après compilation.

**`strict` plutôt que `noImplicitAny: false`.** Le `tsconfig.json` d'origine activait
`strict` tout en désactivant `noImplicitAny`, ce qui vidait la moitié de son intérêt. Elle
est réactivée, avec `noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns` et
`noFallthroughCasesInSwitch`. La cible passe de `es5` à `ES2022`, notamment parce que
`String.prototype.startsWith` — la méthode adaptée à TypeScript pour reconnaître le
préfixe `Conjured` — n'existe pas en ES5.

**`tsc --noEmit` en plus du build.** `npm run build` produit un vrai JavaScript exécutable
dans `dist/` (limité à `app/` grâce à `tsconfig.build.json`), tandis que
`npm run typecheck` vérifie aussi les fichiers de test sans rien écrire. Une compilation
réussie ne prouve pas le bon fonctionnement : les tests, la couverture et le golden master
sont là pour cela.

**Aucune hiérarchie de classes.** Une classe de stratégie par type d'objet, une interface
`QualityRule` ou une `Map` de règles auraient « fait plus professionnel », mais auraient
demandé cinq fichiers pour exprimer cinq règles. La règle est un `if` nommé dans
`qualityOfNextDay`, et les valeurs métier sont des constantes.

**Comportements hors périmètre conservés.** `decreaseQuality` et `increaseQuality`
n'appliquent pas les bornes `0..50` à une qualité initiale déjà hors bornes, car le kata
interdit de normaliser artificiellement les valeurs initiales et que l'implémentation
d'origine ne le faisait pas. Le refactoring devait préserver le comportement historique en
dehors des objets Conjured ; deux tests de caractérisation et commentaires documentent ce
choix.
