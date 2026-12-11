# Gratte-moi

Page de cartes à gratter, une par jour, verrouillée jusqu'au 4 décembre. Installable sur l'écran d'accueil de l'iPhone (PWA).

- **Adresse :** `https://lucas0904.github.io/Lucas-Debray/04-decembre/`
- **Hébergement :** GitHub Pages. Ne pas renommer ni déplacer ce dossier : la page est peut-être déjà installée sur un téléphone avec ce chemin.
- **Page de gestion :** `admin/` (ajouter des cartes, prévisualiser la prochaine).
- **Notifications :** serveur Cloudflare Worker dans `push-worker/` (cartes et abonnements stockés côté serveur). Les notifications ne partent que si `WORKER` est renseigné dans `index.html`.
- **Fichiers :** `index.html` (la page), `sw.js` (service worker), `manifest.webmanifest`, `icon-*.png`.
