# TP CI/CD avec GitHub Actions

Etudiante : Ines Mansouri

Dépôt GitHub : https://github.com/ines-mansouri/nodejs

## Présentation

Application Node.js utilisant Express. La route / répond avec Hello World!.

Le pipeline est composé de quatre jobs :

job-1 -> job-2
job-1 -> job-3
job-2 et job-3 -> job-4

## Différence entre CI, livraison continue et déploiement continu

L intégration continue consiste à intégrer régulièrement les modifications et à exécuter automatiquement les vérifications.
La livraison continue garde une version validée prête à être livrée, avec une validation manuelle possible.
Le déploiement continu automatise aussi la mise en production après validation.

## Définitions GitHub Actions

Workflow : fichier YAML dans .github/workflows qui décrit le pipeline.
Job : groupe de steps exécutées sur le même runner.
Step : étape qui utilise une action ou exécute une commande shell.
Runner : machine virtuelle fournie par GitHub Actions.

## Différence entre uses et run

uses utilise une action GitHub existante, par exemple actions/checkout@v4.
run exécute directement une commande shell, par exemple ls.

## Rôle de needs

needs indique qu un job doit attendre la réussite d un ou plusieurs autres jobs.
Les jobs sans needs démarrent en parallèle par défaut.

job-2 et job-3 attendent job-1.
job-4 attend job-2 et job-3.

## Pourquoi chaque job doit-il refaire checkout ?

Chaque job utilise un runner séparé et temporaire. Le checkout réalisé dans un job n est pas automatiquement disponible dans les autres jobs.

## Pourquoi job-2 réussit alors que job-4 est ignoré ?

job-2 dépend seulement de job-1. Il peut donc réussir même si job-3 échoue.
job-4 dépend de job-2 et job-3. Il est ignoré si job-3 échoue.

## Pourquoi utiliser pull_request ?

Le déclenchement sur pull_request teste les changements avant leur fusion dans main et protège la branche principale.

## Résultats des exécutions

Exécution 1 : job-1 réussi.
Exécution 2 : les quatre jobs réussissent avec les dépendances.
Exécution 3 : job-3 échoue à cause de la commande inexistante lss.
Exécution 3 : job-4 est ignoré car job-3 a échoué.
Exécution 4 : le pipeline est corrigé et tous les jobs réussissent.

## Fichiers du projet

server.js
package.json
package-lock.json
.gitignore
.github/workflows/cicd.yml
COMMANDES.md

## Lien GitHub

https://github.com/ines-mansouri/nodejs

## TP06 : qualité et sécurité du code

La branche `feature/quality` ajoute une analyse automatique sur chaque Pull Request vers `main`.
Le workflow `.github/workflows/quality.yml` lance deux jobs en parallèle :

- **SonarCloud** mesure les bugs, code smells et la couverture à partir de `coverage/lcov.info`.
- **Snyk** vérifie les dépendances avec Snyk Open Source et le code source avec Snyk Code.

Une analyse de qualité vérifie la maintenabilité et le comportement du code. Une analyse de sécurité recherche des vulnérabilités dans les dépendances et dans le code.

Le Quality Gate s'applique au nouveau code ajouté par la Pull Request. Il évite qu'une modification dégrade la qualité du projet déjà présent dans `main`.

Snyk Open Source analyse les paquets npm et leur arbre de dépendances. Snyk Code analyse les fichiers source et peut détecter, par exemple, l'utilisation dangereuse de `eval`.

Le déclencheur `pull_request` est utilisé pour contrôler une modification avant sa fusion. Un déclencheur uniquement sur `push` vers `main` interviendrait après la fusion.

La branche `main` doit exiger une Pull Request et les checks `sonarcloud` et `snyk` au vert avant toute fusion.

## Fichiers ajoutés pour TP06

- `.github/workflows/quality.yml`
- `sonar-project.properties`
- `test/server.test.js`

Les secrets `SONAR_TOKEN` et `SNYK_TOKEN` ne sont jamais écrits dans le dépôt. Ils doivent être ajoutés dans les secrets GitHub Actions.
