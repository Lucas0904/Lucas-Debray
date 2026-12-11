# Ce que tu dois activer dans la console Firebase (une seule fois, environ 10 minutes)

Projet : **bastide** (le même que ton appli Calcul mental). Console : <https://console.firebase.google.com>

## 1. Activer la connexion par e-mail et mot de passe

1. Ouvre le projet **bastide**, menu de gauche **Créer** (ou **Build**), puis **Authentication**.
2. Si on te le propose, clique **Commencer**.
3. Onglet **Sign-in method** (Méthode de connexion), clique **E-mail/Mot de passe**.
4. Active **E-mail/Mot de passe** (le premier interrupteur, pas « Lien par e-mail »), puis **Enregistrer**.
5. Onglet **Settings** (Paramètres), section **Authorized domains** (Domaines autorisés) : vérifie que `lucas0904.github.io` est dans la liste, sinon **Ajouter un domaine**.

## 2. Publier les nouvelles règles Firestore

Important : les règles sont communes à tout le projet. Le fichier `firestore.rules` de ce dossier contient les anciennes règles (check-list de la bastide, duels et comptes de l'appli Calcul mental, recopiées à l'identique) **et** les nouvelles. Tu remplaces donc tout par ce fichier, rien n'est perdu.

1. **Firestore Database**, onglet **Règles**.
2. Sélectionne tout le texte, supprime-le, colle le contenu de `firestore.rules`.
3. Clique **Publier**.

Sans cette étape, l'appli affiche « Règles Firebase à publier » et ne synchronise rien.

## 3. Te donner le rôle d'administrateur

1. Ouvre l'appli : `https://lucas0904.github.io/Lucas-Debray/ProgrammeCadets/`, **Créer un compte** avec ton e-mail.
2. Va dans **Compte**, déplie **Informations techniques**, copie ton **identifiant de compte** (une suite de lettres et de chiffres).
3. Console Firebase, **Firestore Database**, onglet **Données** : **Démarrer une collection**.
   - ID de la collection : `admins`
   - ID du document : colle ton identifiant de compte
   - Ajoute un champ quelconque, par exemple `ok` de type booléen à `true`, puis **Enregistrer**.
4. Recharge l'appli : l'onglet **Admin** apparaît. Personne d'autre ne peut créer ce document depuis l'appli.

## 4. Ajouter ton ami

Dans l'appli, onglet **Duo**, **Créer un lien d'invitation**, envoie le lien à ton ami. Il crée son compte, ouvre le lien et accepte. Chacun choisit ensuite ce qu'il montre (heures, régularité, stanines, progression). Par défaut, rien n'est partagé.

## Limites à connaître

- Un compte supprimé depuis la page Admin perd ses données, mais son identifiant de connexion reste à supprimer à la main dans **Authentication > Users** (le navigateur ne peut pas le faire).
- Les mots de passe ne sont jamais visibles, ni pour l'admin ni dans la console.
- Un lien d'invitation reste valable jusqu'à ce que tu cliques **Désactiver le lien**.
