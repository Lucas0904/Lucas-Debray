// Tu préfères : aucun point, juste pour se découvrir. « option A|option B »
const PREF = `
Voyager dans le passé|Voyager dans le futur
Vivre à la mer|Vivre à la montagne
Ne plus jamais manger de fromage|Ne plus jamais manger de chocolat
Pouvoir voler|Être invisible
Avoir toujours trop chaud|Avoir toujours trop froid
Une soirée canapé|Une soirée dehors
Petit-déjeuner au lit|Dîner aux chandelles
Partir en road trip|Partir en croisière
Vivre sans téléphone|Vivre sans télé ni séries
Toujours dire la vérité|Ne plus jamais pouvoir poser de questions
Être très riche et débordé|Vivre simplement avec du temps libre
Un chien|Un chat
L'été toute l'année|Noël toute l'année
Savoir parler toutes les langues|Savoir jouer de tous les instruments
Lire les pensées de l'autre pendant un jour|Qu'il ou elle lise les tiennes pendant un jour
Une grande maison à la campagne|Un petit appartement à Paris
Cuisiner ensemble|Commander et ne rien faire
Une surprise chaque mois|Un grand voyage chaque année
Revivre votre premier rendez-vous|Voir un jour de votre vie dans 20 ans
Des vacances au Japon|Des vacances aux Maldives
Ne manger que salé|Ne manger que sucré
Être en avance d'une heure|Être en retard de dix minutes à chaque fois
Une panne de chauffage en hiver|Une panne de frigo en été
Danser devant tout le monde|Chanter devant tout le monde
Recevoir une longue lettre|Recevoir un petit cadeau
Un mariage intime|Une énorme fête de mariage
Dormir collés|Dormir chacun de son côté du lit
Se lever à 6 h|Se coucher à 3 h
Voir la mer chaque matin|Voir la neige chaque hiver
Une soirée jeux|Une soirée film
Camping sous les étoiles|Hôtel cinq étoiles
Piloter un avion pour l'autre|Plaider une cause pour l'autre
Perdre toutes tes photos|Perdre tous tes messages
Avoir un cuisinier à domicile|Avoir un chauffeur
Toujours savoir quoi offrir|Toujours savoir quoi répondre
Un week-end surprise sans connaître la destination|Tout organiser ensemble
Redevenir enfant une semaine|Être retraité une semaine
Raclette|Fondue
Crêpes|Gaufres
Une île déserte à deux|Une grande ville où personne ne vous connaît
Avoir une mémoire parfaite|Pouvoir oublier ce que tu veux
Un massage de 30 minutes|Un repas préparé avec amour
Que l'autre choisisse ta tenue|Que l'autre choisisse ta coupe de cheveux
Embrasser sous la pluie|Embrasser sur une plage au coucher du soleil
Un câlin qui dure une heure|Des bisous toute la journée
Une nuit blanche à parler|Une grasse matinée à deux
Un bain à deux|Un massage à deux
Recevoir un message coquin|Recevoir un mot très romantique
Ne plus jamais avoir de disputes|Ne plus jamais vous ennuyer
Gagner au loto et le dire à tout le monde|Gagner au loto en secret
Être célèbre|Être la personne la plus chanceuse
Ne plus faire le ménage|Ne plus faire les courses
Vivre près de tes parents|Vivre à l'autre bout du monde
Toujours choisir le film|Toujours choisir le restaurant
Un anniversaire surprise avec 50 personnes|Un anniversaire à deux
Tout savoir sur le passé de l'autre|Garder une part de mystère
Parler en chantant toute une journée|Danser à chaque pas toute une journée
Avoir un robot ménager parfait|Avoir une téléportation une fois par jour
Passer un an sans vacances|Passer un an sans restaurant
Retrouver toujours tes clés|Ne jamais faire la queue
Le premier bisou du matin|Le dernier bisou du soir
`.trim().split('\n').map(l => l.split('|'));
