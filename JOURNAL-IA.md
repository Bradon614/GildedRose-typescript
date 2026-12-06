# Journal d'utilisation de l'IA — Gilded Rose TypeScript

## 1. Objectif du travail

Réaliser le kata **Gilded Rose en TypeScript** pour le cours PROG5 — Clean Code, à partir du
squelette officiel du kata, en reprenant les objectifs pédagogiques et les règles métier du
projet PHP correspondant (`Bradon614/GildRose-php`), mais en respectant les conventions
TypeScript.

Le travail ne consistait donc pas seulement à faire passer des tests, mais à :

1. respecter les règles métier (y compris la nouvelle règle des objets *Conjured*) ;
2. garantir le comportement par des tests, dont des tests de caractérisation et un
   golden master ;
3. appliquer les principes Clean Code du cours ;
4. respecter les bonnes pratiques TypeScript ;
5. documenter le travail (ce journal et le `README.md`) ;
6. vérifier le dépôt puis pousser sur `origin/main`.

## 2. Méthodologie suivie

La démarche suit celle du projet PHP, en quatre étapes, plus l'outillage :

| Étape | Contenu | Résultat |
| --- | --- | --- |
| Inspection | État du dossier, dépôt Git, contenu du squelette, projet PHP de référence | Squelette du kata présent, dossier **non** versionné |
| A — Compréhension | Lecture du code initial, identification des règles réellement implémentées | Le code d'origine respectait déjà toutes les règles non-Conjured |
| B — Caractérisation | Tests de caractérisation + golden master généré **depuis le code d'origine** | 20 tests, référence de 372 lignes |
| C — Refactorisation | Découpage du code, constantes nommées, bornes centralisées | Comportement identique, vérifié 3 fois |
| D — Conjured | Tests métier écrits **avant** l'implémentation (rouge → vert) | 5 tests, golden master mis à jour de 4 lignes |
| Outillage | TypeScript strict, Vitest, ESLint, build, vérifications, Git | Dépôt poussé sur `main` |

Chaque étape a donné lieu à un commit Conventional Commits distinct, afin que l'historique
Git raconte la démarche complète.

## 3. Utilisation de l'IA

### Cadre de l'interaction

Cette mission a été confiée à l'IA sous forme d'**une seule consigne écrite**, longue et
détaillée. L'utilisateur a ensuite indiqué qu'il dormait et a autorisé l'IA à travailler de
manière autonome jusqu'à la fin du projet, y compris à pousser sur `main`.

**Il n'y a donc eu aucune décision prise par l'utilisateur pendant le travail** : aucun
échange interactif, aucune validation intermédiaire, aucune correction demandée. Toutes les
décisions techniques décrites ci-dessous ont été prises par l'IA, dans le cadre et les
limites fixés par la consigne. Le présent journal ne rapporte donc pas de conversation : il
rapporte la consigne reçue, ce que l'IA a proposé, ce qu'elle a retenu, et pourquoi. Les
seules décisions attribuables à l'utilisateur sont celles formulées dans la consigne
elle-même ; elles sont listées dans chaque étape.

### Étape 0 — Inspection du dépôt

**Objectif.** Vérifier l'état réel du dépôt avant toute modification, sans rien supposer.

**Prompt (résumé fidèle de la consigne).** « Ne suppose pas que le dépôt contient déjà le
code initial du kata. Commence par inspecter son contenu. » Puis : vérifier le dossier
courant, `git status`, la branche, les fichiers, les remotes, le README, et la présence d'un
squelette TypeScript.

**Proposition de l'IA.** Exécution de `pwd`, `ls -la`, `git status`, `git branch -a`,
`git remote -v`, `find`, et lecture de tous les fichiers du squelette.

**Constat — deux écarts par rapport à la consigne, signalés sans être « corrigés » en
silence :**

1. La consigne annonçait un dépôt « initialisé avec un README.md et une branche `main` ».
   Or `git ls-remote https://github.com/Bradon614/GildedRose-typescript.git` ne renvoie
   **aucune référence** : le dépôt distant est **totalement vide**, sans branche `main`.
2. Le dossier de travail `/Users/bradon/Documents/PROG5/GildedRose_TypeScript` n'était
   **pas un dépôt Git** (`fatal: not a git repository`), mais contenait déjà un squelette
   du kata complet.

**Modifications retenues.** Le README et les fichiers existants ont été conservés. Le
dépôt local a été créé (`git init -b main`) et le remote `origin` ajouté, puisque la
consigne demandait de pousser sur `origin/main`.

**Décisions de l'utilisateur.** Le remote à utiliser et l'autorisation exceptionnelle de
gérer Git, y compris `git push` sur `main`.

**Raisons.** Repartir du squelette existant plutôt que de recréer un projet vide, comme
demandé (« Si un squelette de kata existe déjà, conserve sa structure autant que
possible »).

**Vérifications.** `git status` (dossier vide de suivi), `git ls-remote` sur les deux
dépôts, lecture de tous les fichiers du squelette avant toute modification.

---

### Étape A — Compréhension

**Objectif.** Identifier les responsabilités du code initial et le comportement réellement
implémenté, sans commencer par le réécrire.

**Prompt (résumé fidèle de la consigne).** « Lis les règles métier et le code initial s'il
existe. Identifie les responsabilités des classes et méthodes. Ne commence pas par réécrire
tout le programme. »

**Proposition de l'IA.** Lecture ligne à ligne de `app/gilded-rose.ts` (69 lignes) et
analyse du comportement de `updateQuality` pour chaque catégorie d'objet, seuil par seuil.

**Constat important et contre-intuitif.** Le code d'origine, malgré sa forme illisible,
**implémentait déjà correctement toutes les règles non-Conjured** du cahier des charges :
objets normaux (−1 puis −2), Aged Brie (+1 puis +2), Backstage passes (+1 / +2 / +3 / 0),
Sulfuras (immuable), noms inconnus (comportement normal), plafond à 50 et plancher à 0.
Le seul écart réel concernait les objets **Conjured**, qui se comportaient comme des objets
normaux — ce que le squelette signalait lui-même par le commentaire
`// this conjured item does not work properly yet`.

**Autres constats.** Une seule méthode portait toutes les règles ; les trois noms d'objets
apparaissaient sous forme de 8 littéraux répétés ; les bornes `0..50` étaient vérifiées à
6 endroits différents (4 fois `quality < 50`, 2 fois `quality > 0`) ; le seuil de 50 était
un nombre magique ; `tsconfig.json` activait `strict` mais désactivait `noImplicitAny`.

**Modifications retenues.** Aucune à cette étape, conformément à la consigne.

**Décisions de l'utilisateur.** Les règles métier de référence, et la précision
« Les qualités initiales supérieures à 50 ne sont pas normalisées artificiellement ».

**Raisons.** Comprendre le comportement historique avant de le figer par des tests : c'est
ce comportement, et non une interprétation personnelle, qui doit être préservé par le
refactoring.

**Vérifications.** Analyse confirmée à l'étape B : les 19 tests de comportement écrits
d'après cette lecture passent **sur le code d'origine, sans aucune modification de
celui-ci**. C'est la preuve que la lecture était exacte.

---

### Étape B — Tests de caractérisation et golden master

**Objectif.** Écrire des tests qui enregistrent le comportement initial du programme avant
toute refactorisation, et couvrir les cas demandés : objets normaux, Aged Brie, Backstage
passes, Sulfuras, noms inconnus, valeurs limites de qualité, seuils de `sellIn`, et
comportement initial des Conjured.

**Prompt (résumé fidèle de la consigne).** « Écris des tests qui enregistrent le comportement
initial du programme. […] Si le dépôt ne contient pas de code initial, documente cette
situation. Ne prétends pas avoir caractérisé un comportement qui n'existait pas. »

**Proposition de l'IA.** Trois fichiers de test et une fixture purifiée :

- `test/gilded-rose.spec.ts` — 18 tests de comportement : objets normaux, Aged Brie,
  Backstage passes (seuils inclus), Sulfuras, noms inconnus, bornes de qualité, contrat de
  `updateQuality`, et deux blocs pour les comportements hors périmètre à préserver (qualité
  initiale > 50 non normalisée, qualité initiale négative laissée telle quelle) ;
- `test/conjured.spec.ts` — caractérisation du comportement **actuel** des Conjured,
  c'est-à-dire la dégradation d'un objet normal ;
- `test/golden-master.spec.ts` + `test/golden-master/expected-inventory.txt` — golden master :
  l'inventaire de la fixture imprimé sur 30 jours, comparé à un fichier de référence ;
- `test/fixture/` — l'utilitaire `afterDays` et le rendu pur `buildFixtureOutput`.

**Modifications retenues.** Toutes, avec deux choix de conception :

1. **Le golden master est un fichier texte versionné**, et non un snapshot Vitest opaque.
   Le diff Git est ainsi directement lisible : c'est ce qui a permis de prouver, à
   l'étape D, que seules 4 lignes changeaient.
2. **La fixture a été séparée en un rendu pur et un script**. Le script d'origine
   (`test/golden-master-text-test.ts`) imprimait sur la sortie standard dès qu'on
   l'importait ; il fallait donc lancer un sous-processus et capturer `stdout` pour le
   tester. Le calcul est maintenant dans `buildFixtureOutput`, testable directement, et le
   script ne fait plus que l'afficher. C'est une application directe de l'objectif
   « maîtriser les effets de bord ».

**Décisions de l'utilisateur.** La liste des cas à couvrir, et l'interdiction explicite de
présenter la compilation comme une preuve suffisante.

**Raisons.** Figer le comportement historique **avant** de le modifier : sans cela, un
refactoring ne peut pas être distingué d'un changement de comportement.

**Vérifications.** `npm run test` → **20 tests, 20 passés**, exécutés contre le code
d'origine non modifié. Le golden master de 372 lignes a été généré depuis ce code
d'origine, puis vérifié : la commande `npm run golden-master -- 30` reproduit le fichier de
référence **octet pour octet**.

---

### Étape C — Refactorisation

**Objectif.** Améliorer la structure sans changer le comportement.

**Prompt (résumé fidèle de la consigne).** « Améliore progressivement la structure du code.
[… ] Conserve le comportement historique, sauf pour les nouvelles règles Conjured
explicitement demandées. »

**Proposition de l'IA.** Découpage de `updateQuality` en fonctions nommées, une par notion
métier, avec des constantes pour toutes les valeurs métier :

| Fonction | Responsabilité |
| --- | --- |
| `updateQuality` | itérer sur l'inventaire (et renvoyer l'inventaire, contrat d'origine) |
| `updateItem` | seul endroit qui modifie un objet |
| `qualityOfNextDay` | calcul **pur** de la qualité du lendemain |
| `backstagePassBonus` | bonus des Backstage passes selon les jours restants |
| `expiryMultiplier` / `hasReachedSellDate` | accélération après la date de vente |
| `decreaseQuality` / `increaseQuality` | les deux seuls endroits qui appliquent les bornes `0..50` |
| `degradationPerDay` / `isConjured` | (étape D) reconnaissance du préfixe `Conjured` |

**Modifications retenues.** Toutes, avec une réserve importante : l'IA a **volontairement
conservé deux comportements hors périmètre** du code d'origine, pour ne pas changer le
comportement historique :

- une qualité initiale **négative** n'est pas ramenée à 0 ;
- une qualité initiale **supérieure à 50** n'est pas ramenée à 50.

Un refactoring « naturel » utilisant directement `Math.max(0, …)` / `Math.min(50, …)` aurait
au contraire normalisé ces valeurs, ce que le cahier des charges interdit explicitement. Ces
deux cas sont documentés par un commentaire dans le code et par deux tests de
caractérisation.

**Décisions de l'utilisateur.** « Conserve le comportement historique » et « Ne complexifie
pas inutilement le projet ».

**Raisons.** Un refactoring ne doit pas modifier le comportement observable. Le découpage
choisi évite toute abstraction superflue (pas de classe de stratégie, pas d'interface
`QualityRule`, pas de `Map` de règles) tout en supprimant la duplication : chaque règle
n'est plus écrite qu'une fois, et les bornes qu'une seule fois pour les deux sens.

**Vérifications — trois preuves indépendantes :**

1. **Les 20 tests de caractérisation** passent sans être modifiés.
2. **Le golden master est inchangé** : le fichier de référence n'apparaît pas dans le diff
   du commit de refactoring, alors que le test régénère l'inventaire complet sur 30 jours.
3. **Un test différentiel randomisé** a été écrit spécifiquement pour cette étape :
   300 inventaires aléatoires de 3 objets, vieillis de 0 à 14 jours (noms variés, `sellIn`
   de −5 à 14, qualités de −5 à 54, donc des valeurs hors bornes), soit **900 comparaisons
   objet par objet** entre l'implémentation d'origine et l'implémentation refactorisée.
   Résultat : **0 différence**.

   Ce test était temporaire : il a été supprimé après l'étape C, car il nécessitait de
   conserver une copie du code d'origine dans l'arborescence de tests. Sa vérification a
   elle-même été contrôlée par un **test de mutation** : en remplaçant volontairement
   `EXPIRED_FACTOR = 2` par `3`, le test différentiel échoue bien et affiche les
   divergences, par exemple
   `"+5 Dexterity Vest (sellIn -1, quality 39) after 8 days: legacy -9/23, refactored -9/15"`.
   Le fichier a ensuite été restauré à l'identique (somme de contrôle `md5`
   `c0ac1cfbe82ce247f6b46293496c23a8` avant et après).

---

### Étape D — Objets Conjured

**Objectif.** Ajouter la règle des objets Conjured, tests d'abord.

**Prompt (résumé fidèle de la consigne).** « Ajoute les tests métier des objets Conjured
avant l'implémentation. Couvre notamment : dégradation normale de 2 points, dégradation de
4 points après expiration, `sellIn = 0`, qualité égale à 0, 1 et 2, qualité supérieure à 50,
nom commençant par `Conjured`. Reconnais le préfixe avec une méthode adaptée à TypeScript.
Ne crée pas de tests redondants. »

**Proposition de l'IA.** Cinq tests métier dans `test/conjured.spec.ts`, chacun couvrant un
point distinct du cahier des charges :

| Test | Cas couvert |
| --- | --- |
| `lose two quality points per day before the sell date` | −2/jour |
| `lose four quality points once the sell date has been reached` | −4/jour, `sellIn = 0` |
| `never drop below a quality of 0` | qualités initiales 0, 1, 2 et perte de 4 points |
| `is not normalised when its quality is already above 50` | qualité initiale > 50 |
| `is recognised by its "Conjured" name prefix` | préfixe, sur un second nom |

Puis l'implémentation : une constante `CONJURED_PREFIX`, une constante
`CONJURED_DEGRADATION = 2`, une fonction `isConjured` utilisant
`name.startsWith(CONJURED_PREFIX)` — la méthode TypeScript adaptée, choisie plutôt qu'une
expression régulière ou une comparaison de sous-chaîne — et une fonction
`degradationPerDay`.

**Modifications retenues.** Toutes. La logique existante n'est presque pas touchée : les
multiplicateurs et les bornes déjà en place suffisent, la règle Conjured ne change que la
vitesse de dégradation.

**Décisions de l'utilisateur.** « Reconnais le préfixe avec une méthode adaptée à
TypeScript », « Ne crée pas de tests redondants », « Les catégories combinées, comme
`Conjured Aged Brie`, sont hors périmètre ».

**Raisons.** Écrire les tests avant l'implémentation garantit qu'ils échouent vraiment pour
la bonne raison. Aucun test n'a été ajouté pour reformuler un cas déjà couvert : le fichier
`gilded-rose.spec.ts` couvrant déjà le comportement des noms inconnus, il n'a pas été
dupliqué dans `conjured.spec.ts`.

**Vérifications.**

- **État rouge vérifié** : après le commit des tests et avant l'implémentation, la suite
  affiche **5 tests échoués sur 24** — exactement les 5 tests Conjured — les 19 autres
  restant verts.
- **État vert vérifié** : après l'implémentation, **24 tests sur 24** passent.
- **Le golden master a détecté le changement attendu** et lui seul. Le diff complet entre
  la référence enregistrée et le nouveau comportement porte sur **4 lignes, toutes sur
  `Conjured Mana Cake`** :

  ```
  < Conjured Mana Cake, 2, 5      > Conjured Mana Cake, 2, 4
  < Conjured Mana Cake, 1, 4      > Conjured Mana Cake, 1, 2
  < Conjured Mana Cake, 0, 3      > Conjured Mana Cake, 0, 0
  < Conjured Mana Cake, -1, 1     > Conjured Mana Cake, -1, 0
  ```

  La suite du fixture (`6 → 4 → 2 → 0` au lieu de `6 → 5 → 4 → 3 → 1`) est bien la
  dégradation doublée, et **aucun autre objet de l'inventaire n'a bougé**. La référence a
  été mise à jour dans le même commit que l'implémentation, ce qui rend le changement
  explicite et réversible.

---

### Étape E — Outillage, documentation et Git

**Objectif.** Configurer un environnement adapté, documenter, puis pousser un travail
vérifié.

**Prompt (résumé fidèle de la consigne).** « Privilégie : TypeScript strict, Node.js, npm,
Vitest ou Jest […], ESLint […]. Évite d'ajouter des dépendances inutiles. » Puis la liste
des vérifications à exécuter, la documentation à produire, et l'autorisation Git
exceptionnelle avec ses interdictions (`--force`, `reset --hard`, réécriture d'historique,
push sans vérification).

**Proposition de l'IA.** Un seul outil par rôle : Vitest comme unique lanceur de tests
(Jest, Mocha, Chai, nyc et rimraf retirés), ESLint avec `typescript-eslint`, TypeScript en
mode `strict`, `README.md` et ce journal.

**Modifications retenues.** Toutes, avec un ajout : `tsconfig.build.json`, pour que
`npm run build` n'émette que le code de l'application vers `dist/` et non les fichiers de
test.

**Décisions de l'utilisateur.** Le choix « Vitest ou Jest », l'interdiction des opérations
Git destructrices, l'obligation de ne pas pousser un travail non vérifié.

**Raisons.** Le squelette proposait trois frameworks de test avec des fichiers de test
strictement identiques, et son propre commentaire invitait à en choisir un seul ; en
garder un divise les dépendances de développement par deux environ, et supprime trois
exemplaires du même test factice.

**Vérifications.** Détaillées en section 5.

---

## 4. Décisions techniques

**Vitest plutôt que Jest.** Le squelette fournissait Jest, Mocha et Vitest avec des tests
identiques. Vitest a été retenu pour quatre raisons : un seul fichier de configuration,
exécution native du TypeScript sans étape de transpilation, lecture directe de
`tsconfig.json`, et couverture `v8` intégrée. Conséquence : Jest, ts-jest, Mocha, Chai, nyc,
rimraf et `vite-tsconfig-paths` ont été retirés, ainsi que `jest.config.ts`, `.mocharc.js`,
`.nycrc.js` et les deux répertoires de tests dupliqués. Le squelette autorisait
explicitement ce choix : « *I suggest choosing one style to develop and deleting the
other.* »

**Imports relatifs, pas d'alias `@/`.** Le squelette déclarait
`paths: { "@/*": ["app/*"] }`, ce qui exigeait `vite-tsconfig-paths` côté tests et
`pathsToModuleNameMapper` côté Jest. Avec un seul dossier source, l'alias n'apportait rien
et cassait le JavaScript émis : `tsc` ne réécrit pas les alias, donc
`dist/gilded-rose.js` aurait été inutilisable. Ce point a été vérifié après le build en
exécutant le JavaScript produit (`require('./dist/gilded-rose.js')`).

**`strict` complet, cible ES2022.** `noImplicitAny: false` a été retiré — le garder vidait
l'option `strict` d'une grande partie de son intérêt — et complété par `noUnusedLocals`,
`noUnusedParameters`, `noImplicitReturns` et `noFallthroughCasesInSwitch`. La cible passe
de `es5` à `ES2022` : `String.prototype.startsWith`, la méthode adaptée pour reconnaître le
préfixe `Conjured`, n'existe pas dans la bibliothèque standard d'ES5. Le passage à
`ES2022` correspond aussi au Node.js utilisé (24.18.0).

**Compilation et vérification de types séparées.** `npm run build`
(`tsc -p tsconfig.build.json`) produit un vrai JavaScript exécutable dans `dist/`, limité à
`app/`. `npm run typecheck` (`tsc --noEmit`) vérifie `app/` **et** `test/` sans rien écrire.
Une compilation réussie n'étant pas une preuve de bon fonctionnement, les tests, la
couverture et le golden master complètent la vérification.

**Aucune hiérarchie de classes.** Une classe de stratégie par type d'objet, une interface
`QualityRule` ou une `Map` de règles auraient paru plus « professionnelles », mais auraient
demandé plusieurs fichiers pour exprimer cinq règles. Le code utilise des `if` nommés, des
constantes métier et des fonctions pures : c'est plus court, plus lisible pour un étudiant
de L3, et suffisant.

**Précision sur les seuils des Backstage passes.** Les seuils sont évalués sur la valeur de
`sellIn` **avant** que le jour ne passe, exactement comme dans l'implémentation d'origine.
« `sellIn` inférieur à 11 » signifie donc `sellIn ≤ 10`. Ce point est subtil et aurait pu
être interprété autrement : il est figé par deux tests de seuil et vérifié sur 30 jours par
le golden master.

**`Item` modifié a minima.** Le kata d'origine déconseille de modifier la classe `Item`.
Seuls des changements de typage ont été faits : paramètres typés (obligatoire avec
`noImplicitAny`) et `name` déclaré `readonly`, car il ne change jamais. `sellIn` et
`quality` restent mutables : ce sont précisément les deux valeurs que le magasin fait
évoluer.

## 5. Résultats des vérifications

Toutes les commandes ont été exécutées à la racine du projet, sur l'état final.

| Vérification | Commande | Résultat |
| --- | --- | --- |
| Installation propre | `npm install` | 224 paquets installés + lockfile, aucune erreur |
| Vérification des types | `npm run typecheck` | **OK**, aucune erreur (`app/` et `test/`) |
| Compilation | `npm run build` | **OK**, `dist/gilded-rose.js` + source map |
| JavaScript émis exécutable | `node -e "require('./dist/gilded-rose.js')"` | **OK**, résultats conformes aux règles |
| Tests | `npm run test` | **24 tests / 24 passés**, 3 fichiers, ~0,3 s |
| Assertions | `grep -c expect(` | **36** assertions (27 + 8 + 1) |
| Couverture | `npm run coverage` | **100 %** instructions, branches, fonctions, lignes |
| Lint | `npm run lint` | **OK**, aucune erreur ni avertissement |
| Golden master | `npm run test` | référence de 372 lignes respectée |
| Fixture en ligne de commande | `npm run golden-master -- 30` | reproduit la référence octet pour octet |
| Vérification complète | `npm run check` | **OK** (code de sortie 0) |

Sortie réelle de la suite de tests :

```
 ✓ test/golden-master.spec.ts (1 test) 2ms
 ✓ test/conjured.spec.ts (5 tests) 3ms
 ✓ test/gilded-rose.spec.ts (18 tests) 4ms

 Test Files  3 passed (3)
      Tests  24 passed (24)
```

Sortie réelle de la couverture :

```
 % Coverage report from v8
----------------|---------|----------|---------|---------|-------------------
File            | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
----------------|---------|----------|---------|---------|-------------------
All files       |     100 |      100 |     100 |     100 |
```

Vérifications Git : état de l'arbre propre avant livraison, `git log` linéaire, aucune
opération destructive utilisée (`--force`, `reset --hard` ou réécriture d'historique jamais
employés).

### Difficultés rencontrées et solutions

1. **`timeout` indisponible** (macOS ne fournit pas la commande GNU `timeout`) : les
   vérifications réseau ont été relancées sans elle, et le code de sortie de `git ls-remote`
   a été relu correctement après avoir constaté qu'il était masqué par un `| head`.
2. **Golden master introuvable au premier lancement** : le test échouait avec
   `ENOENT: no such file or directory` car le dossier `test/golden-master/` n'existait pas
   encore. Le test crée désormais son dossier (`mkdirSync` avec `recursive: true`) avant
   d'écrire la référence.
3. **Avertissement `npm allow-scripts`** signalant que le script `postinstall` d'`esbuild`
   n'avait pas été exécuté. Vérification faite : Vitest fonctionne (224 paquets installés,
   suite verte), le binaire de plateforme étant fourni par les dépendances optionnelles. La
   configuration n'a donc pas été modifiée arbitrairement.
4. **Erreur commise par l'IA, détectée et corrigée** : en préparant le premier commit,
   l'IA a écrasé le script de fixture déjà refactorisé en le remplaçant par la version
   d'origine, perdant ce travail. Le problème a été vu dans `git status` (le fichier
   n'apparaissait pas comme modifié), le fichier a été réécrit, et le commit **non encore
   poussé** a été amendé pour l'inclure.
5. **Build trop large** : `npm run build` émettait aussi les fichiers `.spec.ts` dans
   `dist/`. Un `tsconfig.build.json` limité à `app/` a été ajouté, sans changer la
   vérification des types des tests.
6. **Deux affirmations erronées dans la documentation, corrigées après mesure** :
   - le `README.md` affirmait d'abord que les bornes de qualité étaient « quatorze tests
     imbriqués » dans le code d'origine. La mesure réelle (`grep -c`) donne **six**
     conditions (quatre `quality < 50`, deux `quality > 0`) ;
   - le nombre de littéraux de noms d'objets avait été compté « sept » par un premier
     `grep` dont le motif était glouton (`'[A-Za-z+].*'`), qui fusionnait deux chaînes
     situées sur la même ligne. Un comptage non glouton (`grep -o "'[^']*'"`) donne
     **8 occurrences pour 3 noms distincts**.

   Dans les deux cas, la documentation a été corrigée avec les chiffres réellement mesurés
   plutôt qu'estimés.

## 6. Bilan

### Acquis

- Le comportement du kata est **entièrement garanti par 24 tests** (36 assertions) et par un
  golden master de 372 lignes, sans aucun test désactivé ni ignoré.
- Le refactoring a été validé par trois preuves indépendantes : tests de caractérisation
  inchangés, golden master identique, et un test différentiel de 900 comparaisons contre le
  code d'origine (lui-même contrôlé par un test de mutation).
- La démarche « tests d'abord » a réellement été suivie, avec un état rouge vérifié
  (5 tests en échec) avant l'implémentation Conjured, puis un état vert.
- La couverture est de 100 % (instructions, branches, fonctions, lignes) pour un total de
  77 lignes de code non vides et non commentées.
- Les principes Clean Code du cours sont appliqués de façon vérifiable : noms explicites,
  responsabilités séparées, effets de bord maîtrisés, immutabilité (`readonly`) lorsque
  c'est pertinent, bornes centralisées, duplication supprimée.
- L'environnement est simple (8 dépendances de développement), documenté, et reproductible
  grâce au `package-lock.json` versionné.

### Limites

- **Le test différentiel n'a pas été conservé** dans le dépôt : il exigeait de garder une
  copie du code d'origine dans l'arborescence de tests, ce qui aurait été de la duplication
  permanente et aurait de toute façon été invalidé par la nouvelle règle Conjured. Sa
  vérification ponctuelle de l'étape C n'est donc pas rejouable automatiquement ; elle est
  documentée ici.
- **Les catégories combinées** (`Conjured Aged Brie`, `Conjured Sulfuras`) sont hors
  périmètre, comme demandé, et ne sont donc pas traitées.
- **Aucun test de charge ni test de bout en bout** : hors du périmètre du kata.
- **`texttest_rig.py`** est conservé du squelette d'origine sans être utilisé : c'est un pont
  vers l'outil Python *TextTest*, qui dépend d'un dossier `../texttests/` absent de ce
  dépôt. Il n'a pas été supprimé pour ne pas retirer un fichier fourni sans nécessité.
- **ESLint est configuré sans règles typées** (`typescript-eslint` en mode `recommended`) :
  les règles « type-aware » ont été écartées pour garder une configuration compréhensible et
  rapide. La vérification de types est assurée séparément par `npm run typecheck`.
- **Aucun workflow d'intégration continue** n'a été mis en place, le dépôt distant étant
  vide au départ.
- La mission a été menée en autonomie totale, sans relecture humaine intermédiaire : les
  choix de conception décrits ici n'ont été validés par personne d'autre que l'IA.

### Améliorations possibles

1. Ajouter un workflow GitHub Actions (`npm ci`, `npm run check`, `npm run coverage`) pour
   que ces vérifications tournent automatiquement à chaque push.
2. Ajouter des règles ESLint typées, en gardant l'objectif de lisibilité pour un étudiant
   de L3.
3. Rétablir une version permanente et légère du test différentiel, en remplaçant le code
   d'origine par un oracle explicitement gelé, afin de garantir à tout moment que les
   règles historiques n'ont pas bougé.
4. Rendre paramétrable l'inventaire du golden master (aujourd'hui la fixture du kata),
   pour comparer une liste d'objets fournie en argument.
5. Supprimer `texttest_rig.py` si le professeur confirme que *TextTest* n'est pas attendu
   pour la version TypeScript.
