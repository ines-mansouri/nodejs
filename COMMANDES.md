# COMMANDES.md - TP CI/CD avec GitHub Actions

Etudiante : Ines Mansouri
Dépôt GitHub : https://github.com/ines-mansouri/nodejs

Ce fichier conserve les commandes utilisées pendant le TP et le rôle de chacune.

## 1. Vérification de l'environnement

```bash
node --version
npm --version
git --version
git status
git branch -a
```

Rôle : vérifier les versions installées et l'état du dépôt.

## 2. Installation et vérification de l'application

```bash
npm install
npm start
curl http://localhost:3000
curl http://localhost:3000/health
```

Rôle : installer les dépendances, démarrer l'application et vérifier les deux routes Express.
Pour arrêter le serveur : `Ctrl+C`.

## 3. Préparation de la branche du TP

```bash
git switch main
git pull origin main
git switch -c feature/quality
npm install --save-dev jest supertest
npm test
npx jest --coverage
git status
```

Rôle : travailler sur une branche dédiée, exécuter les 7 tests et générer `coverage/lcov.info`.
Le dossier `coverage/` est ignoré par Git, car il est régénéré à chaque exécution.

## 4. Configuration de SonarCloud

Dans SonarCloud :

1. Se connecter avec GitHub et importer l'organisation.
2. Autoriser le dépôt `ines-mansouri/nodejs`.
3. Créer le projet `nodejs` et choisir `Previous version` pour le nouveau code.
4. Relever l'Organization Key et le Project Key dans la page **Information**.
5. Désactiver **Automatic Analysis** dans **Administration > Analysis Method**.
6. Créer un token dans **My Account > Security**.
7. Enregistrer ce token dans GitHub sous **Settings > Secrets and variables > Actions** avec le nom `SONAR_TOKEN`.

```bash
cat sonar-project.properties
```

Rôle : vérifier que SonarCloud analyse les sources, les tests et `coverage/lcov.info`.
Les valeurs `sonar.organization` et `sonar.projectKey` doivent correspondre aux clés affichées dans SonarCloud.

## 5. Configuration de Snyk

Dans Snyk :

1. Créer un compte avec GitHub.
2. Ouvrir **Account Settings > Auth Token**.
3. Copier le token dans GitHub sous **Settings > Secrets and variables > Actions** avec le nom `SNYK_TOKEN`.

```bash
npx snyk test --severity-threshold=high
npx snyk code test
```

Rôle : analyser les dépendances avec Snyk Open Source et le code source avec Snyk Code.

## 6. Workflow qualité et sécurité

```bash
mkdir -p .github/workflows
git add .github/workflows/quality.yml sonar-project.properties package.json package-lock.json server.js test .gitignore
git commit -m "ci: add quality and security workflow"
git push -u origin feature/quality
```

Rôle : publier la branche et lancer `.github/workflows/quality.yml`.
Les jobs `sonarcloud` et `snyk` s'exécutent en parallèle sur chaque Pull Request vers `main`.

## 7. Protection de la branche main

Dans GitHub : **Settings > Branches > Add branch ruleset** pour `main`.

Activer **Require a pull request before merging**, **Require status checks to pass before merging**, sélectionner les vérifications `sonarcloud` et `snyk`, puis interdire le push direct sur `main`.

Rôle : empêcher la fusion d'une Pull Request quand une analyse échoue.

## 8. Scénarios de test du workflow

Chaque scénario est réalisé sur `feature/quality`, puis déclenche une Pull Request vers `main`.

```bash
# 1. Analyse saine
npm test
git add . && git commit -m "test: run quality checks" && git push

# 2. Code vulnérable volontaire, puis correction
printf '\nconst unsafe = eval("1 + 1")\n' >> server.js
npm test
git add server.js && git commit -m "test: detect unsafe code" && git push
sed -i '/const unsafe = eval/d' server.js
git add server.js && git commit -m "fix: remove unsafe code" && git push

# 3. Dépendance vulnérable volontaire, puis suppression
npm install lodash@4.17.15
npm audit
npm uninstall lodash
git add package.json package-lock.json && git commit -m "test: verify dependency analysis" && git push

# 4. Fusion après validation
# Une fois les jobs verts, fusionner la Pull Request dans main.
```

Rôle : obtenir au moins quatre exécutions et observer un échec de Snyk Code, un échec de Snyk Open Source, puis les corrections et une exécution finale verte.
Ne jamais conserver la dépendance ou le code vulnérable dans `main`.

## 9. Diagnostic Git

```bash
git status
git log --oneline --decorate --graph -10
git remote -v
git branch -a
find .github -type f -maxdepth 3 -print
ls -la .github/workflows
```

Rôle : vérifier la branche courante, l'historique, le dépôt distant et les workflows présents.
