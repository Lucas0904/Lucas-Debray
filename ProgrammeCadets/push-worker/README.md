# Serveur de rappels de Programme Cadets

Petit Cloudflare Worker, même principe que celui de Gratte-moi. Il envoie le rappel quotidien même quand l'appli est fermée.
Il ne stocke rien de personnel : un identifiant d'appareil aléatoire, l'heure choisie, les jours de séance et les jours faits.

## Mise en route (une seule fois, sur https://dash.cloudflare.com/)

1. **Workers & Pages**, **Create**, **Create Worker**. Nom : `programme-cadets`. **Deploy**.
2. **Edit code** : remplace tout par le contenu de `worker.js`, puis **Deploy**.
3. **Storage & Databases**, **KV**, **Create a namespace** : nom `programme-cadets-subs`.
4. Retour dans le Worker, **Settings**, **Bindings**, **Add**, **KV namespace** : nom de variable `SUBS`, namespace `programme-cadets-subs`.
5. **Settings**, **Trigger Events**, **Add**, **Cron Triggers** : `*/15 * * * *` (toutes les 15 minutes).

L'adresse attendue par l'appli est `https://ancient-fog-c3ceprogramme-cadets.prepa-vfr-lucas.workers.dev` (constante `PUSH_WORKER` dans `index.html`).

## Fonctionnement

- L'appli envoie à `/sync` l'heure du rappel, les jours de séance de la semaine, les jours déjà faits et les aptitudes qui stagnent.
- Toutes les 15 minutes, le Worker prévient les abonnés dont l'heure est passée (jusqu'à 3 h après), une seule fois par jour,
  seulement un jour de séance et, si l'option est cochée, seulement si la séance n'est pas faite.
- Le dimanche, l'alerte de stagnation est ajoutée au message.
