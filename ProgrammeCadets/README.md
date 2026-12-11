# Programme Cadets

Entraînement quotidien aux tests de sélection Air France Cadets (Psy0) et Ryanair (CUT-E) avec Pilotest, du 11 décembre 2026 au premier week-end de septembre 2027. Appli web installable (PWA), en français, pensée pour l'iPad.

- Adresse : <https://lucas0904.github.io/Lucas-Debray/ProgrammeCadets/>
- Création du projet Firebase indépendant, mise en ligne et rôle admin : voir [FIREBASE.md](FIREBASE.md)

## Fichiers

- `index.html` : toute l'appli (écrans, calculs, accès Firebase)
- `vendor/chart.umd.min.js` : Chart.js 4.4.7, épinglé et hébergé avec l'appli (fonctionne hors ligne)
- `sw.js`, `manifest.webmanifest`, icônes : installation sur l'écran d'accueil et hors ligne
- `config.js` : configuration de ton projet Firebase (à remplir) ; `firestore.rules` : règles de ce projet
- `tests/` : tests dans Chromium avec une fausse base (`node tests/run.js`, Playwright requis)

## Règles de lecture du CSV Pilotest

Format `test,score,stanine,at`. Lignes non triées, tabulations et lignes vides ignorées, dates en français. Clé de doublon : test + date et heure, donc on peut réimporter le fichier complet. Rien n'est automatisé sur pilotest.com.
