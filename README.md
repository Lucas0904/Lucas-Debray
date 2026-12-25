# Mes applis

Quatre petites applis web, toutes au même rang. Chacune s'ouvre par son lien et s'installe sur l'écran d'accueil.

| Appli | À quoi elle sert | Lien | Code |
|---|---|---|---|
| **Programme Cadets** | Entraînement quotidien aux tests Pilotest pour Air France Cadets (Psy0) et Ryanair (CUT-E), de décembre 2026 à septembre 2027 : programme par phases, planning de la semaine, statistiques, Duo avec un ami, import du CSV Pilotest. | [Ouvrir](https://lucas0904.github.io/Lucas-Debray/ProgrammeCadets/) | dossier `ProgrammeCadets/` de ce dépôt |
| **Calcul mental** | Entraînement au calcul mental : choix des opérations et du niveau, défi du jour, duels entre amis, statistiques, séances du programme Cadets. | [Ouvrir](https://lucas0904.github.io/MathiasPuceau/) | dépôt [MathiasPuceau](https://github.com/Lucas0904/MathiasPuceau) |
| **Gratte-moi** | Appli-cadeau personnelle : une carte à gratter par jour. | [Ouvrir](https://lucas0904.github.io/Lucas-Debray/04-decembre/) | dossier `04-decembre/` de ce dépôt (avec `admin/` et `push-worker/`) |
| **Calculatrice DGAC** | Simulateur de calculatrice scientifique (trigonométrie en degrés, radians ou grades). | [Ouvrir](https://lucas0904.github.io/Lucas-Debray/calculatrice-dgac/) | dossier `calculatrice-dgac/` de ce dépôt |

## Liens entre applis

**Calcul mental et Programme Cadets** sont reliés par un code de liaison, et seulement par lui.

1. Dans Programme Cadets, **Compte**, carte « Calcul mental » : tu choisis combien de séances de calcul mental sont prévues chaque semaine, puis tu crées un code de liaison.
2. Dans Calcul mental, carte « Programme Cadets » : tu colles ce code. Les séances de la semaine apparaissent, avec le bon type, le bon niveau et la bonne durée.
3. À la fin d'une séance, le résultat est envoyé tout seul à Programme Cadets (réussite, rythme, durée), où il apparaît dans la séance du jour, la semaine et les statistiques.

Chaque appli garde son propre compte et sa propre base : seul un petit espace protégé par ce code, dans la base de Programme Cadets (règles `calclinks` de `ProgrammeCadets/firestore.rules`), sert de passage. Délier se fait des deux côtés depuis la même carte.

**Gratte-moi** n'est liée à aucune autre appli.

## Bases de données Firebase

- **Programme Cadets** : projet Firebase `programme-cadets` (comptes avec e-mail et Google, Firestore). Guide : `ProgrammeCadets/FIREBASE.md`.
- **Calcul mental** : sa propre base Firebase (comptes par code, stats synchronisées, duels, notifications). Guides : `COMPTE.md` et `NOTIFICATIONS.md` dans son dépôt.
- **Gratte-moi** : aucune base, appli statique avec un petit service de notifications.

## Autres dépôts du compte

Description à compléter : `notre-carte-3`, `Rami`, `panier`, `RevisionDroit`, `PrevolDR400`, `PrepaVFR`.

- `jeu-la-roche/` : quiz à deux sur deux téléphones.
