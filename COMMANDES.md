# COMMANDES.md - TP CI/CD avec GitHub Actions

Etudiante : Ines Mansouri
Dépôt GitHub : https://github.com/ines-mansouri/nodejs

## 1. Vérification de environnement

node --version
npm --version
git --version
git config --global user.name
git config --global user.email
git config --global --list

Role : vérifier les versions de Node.js, npm et Git ainsi que identité Git.

## 2. Création de application

npm init -y
npm install express
npm install
npm start
curl http://localhost:3000

Role : créer package.json, installer Express, installer les dépendances, démarrer et tester le serveur.

Pour arrêter le serveur : Ctrl+C

## 3. Initialisation et publication Git

git init
git status
git add .
git commit -m "init"
git branch -M main
git remote add origin https://github.com/ines-mansouri/nodejs.git
git remote -v
git push -u origin main

Role : initialiser Git, préparer les fichiers, créer un commit, configurer la branche main, ajouter GitHub et publier le projet.

## 4. Premier workflow

mkdir -p .github/workflows
git add .github/workflows/cicd.yml
git commit -m "ci: add job-1"
git push origin main

Le premier workflow contient le job job-1.

## 5. Pipeline multi-jobs

git add .github/workflows/cicd.yml
git commit -m "ci: add job-2, job-3 and job-4"
git push origin main

Dépendances du pipeline :
job-1 -> job-2
job-1 -> job-3
job-2 et job-3 -> job-4

job-2 et job-3 s exécutent en parallèle après job-1. job-4 attend job-2 et job-3.

## 6. Echec volontaire

Dans job-3, remplacer temporairement ls par lss.

git add .github/workflows/cicd.yml
git commit -m "test: break job-3"
git push origin main

Résultat attendu : job-1 réussi, job-2 réussi, job-3 échoué et job-4 ignoré.
La commande lss est inexistante et retourne normalement le code 127.

## 7. Correction du pipeline

sed -i 's/run: lss/run: ls/' .github/workflows/cicd.yml
grep -n "run:" .github/workflows/cicd.yml
git add .github/workflows/cicd.yml
git commit -m "fix"
git push origin main

Résultat attendu : les quatre jobs réussissent.

## 8. Diagnostic Git

git status
git log --oneline --decorate --graph -10
git remote -v
git branch -a
find .github -type f -maxdepth 3 -print
ls -la .github/workflows

## 9. Résumé des exécutions

Exécution 1 : job-1
Exécution 2 : pipeline avec les quatre jobs
Exécution 3 : échec volontaire de job-3
Exécution 4 : correction du pipeline
