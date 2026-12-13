# Publier Programme Cadets : pas à pas

Programme Cadets est indépendant : **son propre projet Firebase**, Seul lien avec l'appli Calcul mental : un petit espace protégé par un code (règles `calclinks`), qui sert de passage pour les séances et leurs résultats. Rien de ce que tu fais ici ne touche aux autres applis.

Compte à avoir : un compte Google (gratuit). Tout se fait dans le navigateur d'un PC, environ 20 minutes.

## Étape 1 : créer le projet Firebase

1. Ouvre <https://console.firebase.google.com> et connecte-toi avec ton compte Google.
2. Clique **Créer un projet** (ou **Ajouter un projet**).
3. Nom du projet : `programme-cadets`. Clique **Continuer**.
4. Si on te propose **Gemini** ou **Google Analytics** : désactive-les (inutiles), puis **Créer le projet**. Attends la fin, clique **Continuer**.

## Étape 2 : activer les deux services

**a) Connexion par e-mail et mot de passe**
1. Menu de gauche : **Créer** (ou **Build**), puis **Authentication**. Clique **Commencer** si le bouton apparaît.
2. Onglet **Sign-in method** (Méthode de connexion), clique **E-mail/Mot de passe**.
3. Active le premier interrupteur **E-mail/Mot de passe** (pas « Lien par e-mail »), puis **Enregistrer**.
4. Toujours dans **Sign-in method**, clique **Ajouter un fournisseur**, puis **Google** :
   - **Active** l'interrupteur **Activer**.
   - Nom public du projet : `Programme Cadets`.
   - E-mail d'assistance du projet : choisis ton adresse Gmail dans la liste.
   - Clique **Enregistrer**.
5. Onglet **Settings** (Paramètres), **Authorized domains** (Domaines autorisés) : clique **Ajouter un domaine**, écris `lucas0904.github.io`, valide.

**b) Base de données Firestore**
1. Menu de gauche : **Créer**, puis **Firestore Database**, puis **Créer une base de données**.
2. Édition **Standard** si on te le demande. Emplacement : **eur3 (Europe)** ou **europe-west9 (Paris)**. **Suivant**.
3. Mode : **Démarrer en mode production**. **Créer**.
4. Onglet **Règles** : sélectionne tout le texte, supprime-le, ouvre le fichier `firestore.rules` de ce dossier, copie tout son contenu, colle-le, puis clique **Publier**.

## Étape 3 : relier l'appli à ton projet

1. Dans la console : roue dentée en haut à gauche, **Paramètres du projet**.
2. Descends à **Vos applications**, clique l'icône **Web** (`</>`).
3. Surnom : `programme-cadets`. **Ne coche pas** Firebase Hosting. Clique **Enregistrer l'appli**.
4. Un bloc de code s'affiche avec `const firebaseConfig = { apiKey: "…", authDomain: "…", projectId: "…", storageBucket: "…", messagingSenderId: "…", appId: "…" };`
5. Ouvre le fichier `config.js` de ce dossier et recopie ces six valeurs entre les guillemets correspondants. Enregistre. (Ces valeurs ne sont pas secrètes : la protection vient des règles de l'étape 2.)

## Étape 4 : mettre l'appli en ligne (GitHub Pages)

L'appli est dans le dossier `ProgrammeCadets/` du dépôt `Lucas0904/Lucas-Debray`, branche `claude/zen-bell-rkn0bx`.

1. Sur GitHub, dépôt **Lucas-Debray**, bandeau jaune de la branche **Compare & pull request**, puis **Create pull request**, puis **Merge pull request**. Le code arrive sur la branche principale.
2. Dépôt, **Settings**, **Pages** : **Source** = **Deploy from a branch**, branche **main**, dossier **/ (root)**, **Save**. (Si Pages est déjà actif pour le dépôt, rien à changer.)
3. Après une minute, l'appli est à : **https://lucas0904.github.io/Lucas-Debray/ProgrammeCadets/**
4. Quand tu modifies `config.js`, refais l'étape 1 (merge) pour que la version en ligne ait ta configuration.

## Étape 5 : créer ton compte et devenir administrateur

1. Ouvre l'adresse ci-dessus, **Créer un compte** (prénom, e-mail, mot de passe de 6 caractères minimum).
2. Onglet **Compte**, tout en bas, déplie **Informations techniques** et copie ton **identifiant de compte**.
3. Console Firebase, **Firestore Database**, onglet **Données**, **Démarrer une collection** :
   - ID de la collection : `Admins` (avec un A majuscule)
   - ID du document : colle ton identifiant de compte
   - Ajoute un champ : nom `ok`, type `boolean`, valeur `true`. **Enregistrer**.
4. Recharge l'appli : l'onglet **Admin** apparaît. Personne d'autre ne peut créer ce document depuis l'appli.

## Étape 6 : installer sur l'iPad

Safari, ouvre l'adresse, touche **Partager**, **Sur l'écran d'accueil**.

## Étape 7 : ton ami

Onglet **Duo**, **Créer un lien d'invitation**, envoie le lien. Ton ami crée son compte, ouvre le lien, accepte. Chacun choisit ce qu'il montre (heures, régularité, stanines, progression). Par défaut, rien n'est partagé.

## Si ça ne marche pas

- « Firebase n'est pas encore configuré » : `config.js` est vide ou n'a pas été mis en ligne (étape 3, puis étape 4.1).
- « Règles Firebase à publier » : étape 2b, point 4.
- « La connexion par e-mail n'est pas activée » : étape 2a.
- Un compte supprimé depuis la page Admin perd ses données, mais son identifiant de connexion reste à supprimer à la main dans **Authentication > Users**.
