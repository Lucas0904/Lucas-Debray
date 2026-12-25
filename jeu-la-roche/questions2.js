// Grande banque. Format : niveau|question|bonne réponse|mauvaise|mauvaise|mauvaise
const PLUS = {
"Histoire":`
1|Qui était le roi de France surnommé le Roi-Soleil ?|Louis XIV|Louis XVI|François Iᵉʳ|Henri IV
1|En quelle année a commencé la Première Guerre mondiale ?|1914|1918|1939|1905
1|En quelle année s'est terminée la Seconde Guerre mondiale ?|1945|1944|1918|1950
1|Qui a été le premier homme à marcher sur la Lune ?|Neil Armstrong|Buzz Aldrin|Youri Gagarine|John Glenn
1|Quelle civilisation a construit les pyramides de Gizeh ?|Les Égyptiens|Les Romains|Les Mayas|Les Grecs
2|En quelle année Christophe Colomb atteint-il l'Amérique ?|1492|1515|1453|1610
2|En quelle année Charlemagne a-t-il été couronné empereur ?|800|987|496|1066
2|Qui a été le premier président de la Cinquième République ?|Charles de Gaulle|Georges Pompidou|Vincent Auriol|René Coty
2|Dans quelle ville les rois de France étaient-ils traditionnellement sacrés ?|Reims|Paris|Orléans|Chartres
2|Quelle reine d'Égypte fut liée à Jules César et à Marc Antoine ?|Cléopâtre|Néfertiti|Hatchepsout|Néfertari
2|Quel peuple a mené les raids en drakkar ?|Les Vikings|Les Huns|Les Celtes|Les Wisigoths
3|Quelle bataille Napoléon a-t-il perdue en 1815 ?|Waterloo|Austerlitz|Iéna|Wagram
3|En quelle année Constantinople est-elle prise par les Ottomans ?|1453|1492|1204|1571
3|Quel roi a signé l'édit de Nantes ?|Henri IV|Louis XIII|Henri III|Louis XIV
3|En quelle année l'esclavage est-il définitivement aboli en France ?|1848|1794|1865|1905
3|Quelle guerre a opposé les maisons d'York et de Lancastre ?|La guerre des Deux-Roses|La guerre de Cent Ans|La guerre de Trente Ans|La guerre de Sécession`,
"Géographie":`
1|Quelle est la capitale de l'Italie ?|Rome|Milan|Venise|Naples
1|Quelle est la capitale de l'Espagne ?|Madrid|Barcelone|Séville|Valence
1|Quel est le plus grand océan ?|Le Pacifique|L'Atlantique|L'Indien|L'Arctique
1|Dans quel pays se trouve la ville de Kyoto ?|Le Japon|La Chine|La Corée du Sud|Le Vietnam
1|Quel fleuve traverse Paris ?|La Seine|La Loire|Le Rhône|La Garonne
1|Quelle île est surnommée l'île de Beauté ?|La Corse|La Réunion|L'île de Ré|La Martinique
2|Quelle est la capitale du Portugal ?|Lisbonne|Porto|Faro|Coimbra
2|Quel est le plus petit État du monde ?|Le Vatican|Monaco|Saint-Marin|Le Liechtenstein
2|Quel désert chaud est le plus grand du monde ?|Le Sahara|Le Gobi|Le Kalahari|L'Atacama
2|Quelle est la capitale de la Grèce ?|Athènes|Thessalonique|Sparte|Patras
2|Dans quel pays se trouve le Machu Picchu ?|Le Pérou|La Bolivie|Le Mexique|Le Chili
2|Quelle chaîne de montagnes sépare la France de l'Espagne ?|Les Pyrénées|Les Alpes|Le Jura|Les Vosges
2|Quel détroit sépare l'Espagne du Maroc ?|Gibraltar|Messine|Béring|Ormuz
3|Quelle est la capitale de la Nouvelle-Zélande ?|Wellington|Auckland|Christchurch|Sydney
3|Quelle est la capitale de la Turquie ?|Ankara|Istanbul|Izmir|Antalya
3|Quelle est la capitale du Maroc ?|Rabat|Casablanca|Marrakech|Fès
3|Quel est le plus grand pays d'Amérique du Sud ?|Le Brésil|L'Argentine|Le Pérou|La Colombie
3|Quelle est la préfecture de la Charente-Maritime ?|La Rochelle|Saintes|Rochefort|Royan
3|Quel est le plus haut sommet d'Afrique ?|Le Kilimandjaro|Le mont Kenya|Le Toubkal|Le Ruwenzori`,
"Gastronomie":`
1|De quel pays vient la pizza ?|L'Italie|La France|La Grèce|Les États-Unis
1|Quel fruit entre dans le guacamole ?|L'avocat|La mangue|Le kiwi|La courgette
1|Avec quoi fait-on le houmous ?|Des pois chiches|Des lentilles|Des haricots rouges|Des fèves de soja
1|Quel est l'ingrédient principal d'une omelette ?|Les œufs|La farine|Le lait|Le beurre
2|De quelle région vient la galette-saucisse ?|La Bretagne|L'Alsace|La Provence|La Savoie
2|Quelle spécialité vendéenne est une grande brioche de fête ?|La gâche|Le kouglof|La fouace aveyronnaise|La pompe à huile
2|Quel haricot blanc est une spécialité de Vendée ?|La mogette|Le coco de Paimpol|Le lingot du Nord|Le flageolet
2|Quel fromage met-on traditionnellement dans la tartiflette ?|Le reblochon|Le comté|La raclette|Le camembert
2|De quelle ville vient la bouillabaisse ?|Marseille|Nice|Toulon|Sète
2|Quel est le pays d'origine du sushi tel qu'on le connaît ?|Le Japon|La Chine|La Thaïlande|La Corée
2|Quelle pâte utilise-t-on pour les éclairs ?|La pâte à choux|La pâte sablée|La pâte feuilletée|La pâte brisée
2|Quel fromage va dans un vrai tiramisu ?|Le mascarpone|La ricotta|La mozzarella|Le fromage blanc
3|Quelle épice vient des pistils d'un crocus ?|Le safran|Le curcuma|Le paprika|La cannelle
3|De quelle région vient le kouign-amann ?|La Bretagne|La Normandie|Le Pays basque|La Lorraine
3|Quel est l'alcool de base d'un mojito ?|Le rhum|La vodka|Le gin|La tequila
3|Qu'est-ce qu'une chiffonnade ?|Des feuilles taillées en fines lanières|Une sauce à l'œuf|Une cuisson à la vapeur|Une pâte très fine
3|Quelle sauce est à base de basilic, pignons et parmesan ?|Le pesto|La tapenade|L'aïoli|La rouille
3|Quel dessert breton est un flan aux pruneaux (ou nature) ?|Le far|Le clafoutis|La flognarde|Le millas`,
"Musique":`
1|Qui est surnommé le roi de la pop ?|Michael Jackson|Elvis Presley|Prince|Freddie Mercury
1|Quel instrument a des touches noires et blanches ?|Le piano|La harpe|La flûte|Le violon
1|Qui chante « Dernière danse » ?|Indila|Louane|Vianney|Zaz
1|Quelle chanteuse américaine a fait la tournée « The Eras Tour » ?|Taylor Swift|Beyoncé|Ariana Grande|Billie Eilish
1|Quel groupe français porte des casques de robots ?|Daft Punk|Justice|Air|Phoenix
2|De quel pays vient le groupe ABBA ?|La Suède|La Norvège|Le Danemark|Les Pays-Bas
2|Qui chante « Papaoutai » ?|Stromae|Soprano|Gims|Orelsan
2|Quelle chanteuse a sorti l'album « 21 » ?|Adele|Rihanna|Lady Gaga|Dua Lipa
2|Combien de membres comptaient les Beatles ?|4|3|5|6
2|Qui chante « Je veux » ?|Zaz|Jain|Camille|Olivia Ruiz
2|Quel artiste a sorti l'album « Civilisation » ?|Orelsan|Nekfeu|Lomepal|Damso
2|Qui a chanté « Balance ton quoi » ?|Angèle|Aya Nakamura|Clara Luciani|Pomme
2|Qui chante « Djadja » ?|Aya Nakamura|Shay|Wejdene|Imen Es
3|Qui a composé la Lettre à Élise ?|Beethoven|Mozart|Schubert|Liszt
3|Qui a composé Le Lac des cygnes ?|Tchaïkovski|Stravinsky|Ravel|Prokofiev
3|Qui a composé le Boléro ?|Ravel|Debussy|Bizet|Satie
3|Combien de cordes a un violon ?|4|5|6|3
3|Quel chanteur est surnommé « le Boss » ?|Bruce Springsteen|Bob Dylan|David Bowie|Elton John
3|De quel groupe Chris Martin est-il le chanteur ?|Coldplay|Muse|Oasis|Radiohead`,
"Culture pop":`
1|Comment s'appelle le chien dans Tintin ?|Milou|Idéfix|Rantanplan|Pluto
1|Quel est le petit village gaulois célèbre pour résister aux Romains dans les BD ?|Celui d'Astérix|Celui de Tintin|Celui de Lucky Luke|Celui de Spirou
1|Dans Harry Potter, comment s'appelle l'école de sorcellerie ?|Poudlard|Beauxbâtons|Durmstrang|Narnia
1|Quelle application est connue pour ses photos qui disparaissent ?|Snapchat|Pinterest|LinkedIn|Spotify
1|Quelle entreprise fabrique la PlayStation ?|Sony|Microsoft|Nintendo|Sega
2|Dans quel jeu construit-on tout avec des blocs ?|Minecraft|Fortnite|Among Us|Overwatch
2|Quel réseau social a été renommé X ?|Twitter|Facebook|Tumblr|Reddit
2|Dans Harry Potter, à quelle maison appartient Harry ?|Gryffondor|Serpentard|Serdaigle|Poufsouffle
2|Comment s'appelle le royaume de Game of Thrones à conquérir ?|Les Sept Couronnes|La Terre du Milieu|Panem|Gilead
2|Dans Hunger Games, comment s'appelle l'héroïne ?|Katniss|Tris|Hermione|Bella
2|Qui a fondé Apple avec Steve Wozniak ?|Steve Jobs|Bill Gates|Elon Musk|Jeff Bezos
2|Quelle émission française suit des candidats à l'aventure sur une île ?|Koh-Lanta|Pékin Express|The Voice|Top Chef
3|Dans la série Stranger Things, comment s'appelle la ville ?|Hawkins|Riverdale|Derry|Sunnydale
3|Qui a écrit « Le Seigneur des anneaux » ?|J. R. R. Tolkien|C. S. Lewis|J. K. Rowling|George R. R. Martin
3|Quelle est la couleur d'un passeport français ?|Bordeaux|Bleu marine|Vert|Noir
3|Dans Matrix, quelle pilule Neo choisit-il ?|La rouge|La bleue|La verte|La blanche`,
"Cinéma":`
1|Quel acteur français jouait dans « La Grande Vadrouille » avec Bourvil ?|Louis de Funès|Jean Gabin|Fernandel|Pierre Richard
1|Dans « Bienvenue chez les Ch'tis », où est muté le héros ?|À Bergues|À Lille|À Calais|À Arras
1|Quel film met en scène un paquebot qui heurte un iceberg ?|Titanic|Poséidon|Master and Commander|L'Odyssée de Pi
2|Qui a réalisé « Titanic » et « Avatar » ?|James Cameron|Steven Spielberg|Ridley Scott|Peter Jackson
2|Qui a réalisé « Inception » ?|Christopher Nolan|David Fincher|Martin Scorsese|Denis Villeneuve
2|Dans quelle ville se déroule principalement « La La Land » ?|Los Angeles|New York|Chicago|San Francisco
2|Quelle actrice joue Amélie Poulain ?|Audrey Tautou|Marion Cotillard|Sophie Marceau|Eva Green
2|Dans « Intouchables », qui joue Driss ?|Omar Sy|Jamel Debbouze|Gad Elmaleh|Franck Dubosc
2|Quel film de 1980 a révélé Sophie Marceau ?|La Boum|L'Étudiante|LOL|Diabolo Menthe
3|Qui a remporté un Oscar pour son rôle d'Édith Piaf ?|Marion Cotillard|Juliette Binoche|Isabelle Adjani|Catherine Deneuve
3|Qui a réalisé « Pulp Fiction » ?|Quentin Tarantino|Guy Ritchie|Joel Coen|Oliver Stone
3|Dans quel festival français remet-on la Palme d'or ?|Cannes|Deauville|Annecy|Gérardmer
3|Qui a réalisé « Les Dents de la mer » ?|Steven Spielberg|George Lucas|Alfred Hitchcock|Brian De Palma`,
"Séries":`
1|Dans « Stranger Things », quel chiffre sert de surnom à l'héroïne ?|Onze|Sept|Neuf|Treize
1|Quelle série suit des internes en chirurgie à Seattle ?|Grey's Anatomy|Urgences|Dr House|Scrubs
2|Dans « La Casa de papel », les braqueurs ont pour surnoms des…|Villes|Fleurs|Planètes|Couleurs
2|Dans « Friends », qui répète « How you doin' » ?|Joey|Chandler|Ross|Gunther
2|Quelle série française met en scène une agence d'artistes ?|Dix pour cent|Plan cœur|Engrenages|Kaamelott
2|Quelle série raconte la vie de la famille royale britannique ?|The Crown|Downton Abbey|Victoria|Bridgerton
2|Qui joue Lupin dans la série de Netflix ?|Omar Sy|Romain Duris|Tahar Rahim|Vincent Cassel
3|Qui a créé « Kaamelott » ?|Alexandre Astier|Alain Chabat|Simon Astier seul|Bruno Solo
3|Dans « How I Met Your Mother », qui raconte l'histoire ?|Ted|Barney|Marshall|Robin
3|Dans « Gossip Girl », dans quelle ville vivent les héros ?|New York|Los Angeles|Boston|Miami`,
"Sciences":`
1|Combien de planètes compte le système solaire ?|8|9|7|10
1|À quelle température l'eau bout-elle au niveau de la mer ?|100 °C|90 °C|120 °C|80 °C
1|Quel est l'astre au centre de notre système ?|Le Soleil|La Terre|Jupiter|La Lune
2|Quelle est la plus grosse planète du système solaire ?|Jupiter|Saturne|Neptune|Uranus
2|Qui a formulé la théorie de la relativité ?|Einstein|Newton|Galilée|Darwin
2|Quel organe produit l'insuline ?|Le pancréas|Le foie|La rate|Les reins
2|Combien de côtés a un hexagone ?|6|5|7|8
2|Quelle est la valeur approchée de pi ?|3,14|2,72|1,62|3,41
3|Quel est l'élément chimique de numéro atomique 1 ?|L'hydrogène|L'hélium|L'oxygène|Le carbone
3|Quelle unité mesure la résistance électrique ?|L'ohm|Le volt|L'ampère|Le watt
3|Qui a proposé la théorie de l'évolution par sélection naturelle ?|Darwin|Mendel|Pasteur|Lamarck
3|Quelle planète tourne presque « couchée » sur son axe ?|Uranus|Mars|Vénus|Saturne`,
"Animaux":`
1|Quel est le plus grand animal du monde ?|La baleine bleue|L'éléphant d'Afrique|La girafe|Le requin-baleine
1|Quel animal est le plus rapide à la course ?|Le guépard|Le lion|La gazelle|Le lévrier
1|Comment appelle-t-on le petit du cheval ?|Le poulain|Le faon|Le veau|L'agneau
2|Quel mammifère peut vraiment voler ?|La chauve-souris|L'écureuil volant|Le pingouin|Le lémurien volant
2|Combien de pattes a une araignée ?|8|6|10|12
2|Quel est le cri du cerf ?|Le brame|Le hennissement|Le glapissement|Le barrissement
2|De quoi se nourrit principalement le panda géant ?|De bambou|De poisson|D'insectes|De fruits
3|Combien de cœurs a une pieuvre ?|3|1|2|4
3|Comment appelle-t-on la femelle du sanglier ?|La laie|La hase|La biche|La chevrette
3|Chez quelle espèce le mâle porte-t-il les petits ?|L'hippocampe|Le manchot|La grenouille taureau|Le dauphin`,
"Sport":`
1|Tous les combien ont lieu les Jeux olympiques d'été ?|4 ans|2 ans|3 ans|5 ans
1|Dans quel sport utilise-t-on un volant ?|Le badminton|Le tennis|Le squash|Le ping-pong
1|Quelle course cycliste finit traditionnellement sur les Champs-Élysées ?|Le Tour de France|Le Giro|La Vuelta|Paris-Roubaix
2|Quelle ville a accueilli les Jeux olympiques d'été de 2024 ?|Paris|Los Angeles|Tokyo|Londres
2|En quelle année la France a-t-elle gagné sa première Coupe du monde de football ?|1998|2018|1984|2006
2|Combien de joueurs par équipe au rugby à XV ?|15|13|11|14
2|Quel tournoi de tennis se joue sur terre battue à Paris ?|Roland-Garros|Wimbledon|L'US Open|L'Open d'Australie
3|Quelle est la distance officielle d'un marathon ?|42,195 km|40 km|45 km|38,5 km
3|Dans quel sport parle-t-on de « birdie » ?|Le golf|Le polo|Le cricket|Le curling
3|Quelle course à la voile autour du monde part des Sables-d'Olonne ?|Le Vendée Globe|La Route du Rhum|La Transat Jacques-Vabre|La Solitaire du Figaro`,
"Art et littérature":`
1|Qui a peint La Joconde ?|Léonard de Vinci|Michel-Ange|Raphaël|Botticelli
1|Dans quel musée parisien est exposée La Joconde ?|Le Louvre|Orsay|Pompidou|L'Orangerie
1|Qui a écrit « Le Petit Prince » ?|Saint-Exupéry|Jules Verne|Marcel Pagnol|Perrault
2|Qui a écrit « Roméo et Juliette » ?|Shakespeare|Molière|Racine|Goethe
2|Qui a écrit « Le Malade imaginaire » ?|Molière|Corneille|Beaumarchais|Marivaux
2|Qui a écrit « Vingt mille lieues sous les mers » ?|Jules Verne|Alexandre Dumas|H. G. Wells|Jack London
2|Qui a peint les Nymphéas ?|Monet|Manet|Degas|Cézanne
3|Qui a écrit « L'Étranger » ?|Camus|Sartre|Gide|Malraux
3|Qui a écrit « Madame Bovary » ?|Flaubert|Stendhal|Maupassant|Zola
3|Qui a sculpté Le Penseur ?|Rodin|Camille Claudel|Bartholdi|Maillol
3|Quel peintre espagnol a peint Guernica ?|Picasso|Dalí|Goya|Miró`,
"Langues et mots":`
1|Comment dit-on « merci » en italien ?|Grazie|Gracias|Danke|Obrigado
1|Comment dit-on « bonjour » en japonais (dans la journée) ?|Konnichiwa|Arigato|Sayonara|Ni hao
1|Quel est le contraire de « prolixe » ?|Concis|Bavard|Confus|Généreux
2|Que veut dire « procrastiner » ?|Remettre au lendemain|Travailler sans relâche|Parler pour ne rien dire|Se vanter
2|Quelle langue compte le plus de locuteurs natifs ?|Le mandarin|L'anglais|L'espagnol|L'hindi
2|Comment s'appelle un mot qui se lit dans les deux sens ?|Un palindrome|Une anagramme|Un oxymore|Un acronyme
3|Que veut dire « sérendipité » ?|Trouver par hasard ce qu'on ne cherchait pas|Être toujours serein|La peur du soir|L'art de convaincre
3|Que désigne une « anagramme » ?|Des lettres mélangées formant un autre mot|Deux mots de même son|Un mot inventé|Une phrase répétée`,
"Mode et beauté":`
1|Quelle marque est connue pour ses semelles rouges ?|Louboutin|Chanel|Dior|Gucci
2|Quelle créatrice a popularisé la petite robe noire ?|Coco Chanel|Sonia Rykiel|Vivienne Westwood|Jeanne Lanvin
2|Quel est le nom du célèbre parfum n°5 ?|N°5 de Chanel|N°5 de Dior|N°5 de Guerlain|N°5 de Givenchy
2|Dans quelle ville italienne a lieu une grande Fashion Week ?|Milan|Turin|Florence|Bologne
3|Quelle marque est associée au monogramme LV ?|Louis Vuitton|Lancel|Longchamp|Lacoste
3|Quel animal est le logo de Lacoste ?|Un crocodile|Un lézard|Un dragon|Une panthère`,
"Vendée et région":`
1|Quelle course à la voile célèbre porte le nom de la Vendée ?|Le Vendée Globe|La Vendée Cup|Le Tour de Vendée|La Vendée Race
1|Quel parc de spectacles historiques est célèbre en Vendée ?|Le Puy du Fou|Le Futuroscope|Vulcania|Terra Botanica
2|Quelle statue équestre trône sur la grande place de La Roche-sur-Yon ?|Napoléon|Louis XIV|Jeanne d'Arc|Clemenceau
2|Quels animaux mécaniques peut-on voir place Napoléon à La Roche-sur-Yon ?|Des animaux d'un bestiaire animé|Des dinosaures|Des chevaux de manège seulement|Des robots géants
2|Quelle île vendéenne est reliée par le passage du Gois ?|Noirmoutier|L'île d'Yeu|L'île de Ré|Oléron
3|Quel homme d'État surnommé « le Tigre » est né en Vendée ?|Clemenceau|Jaurès|Gambetta|Poincaré
3|Quelle île vendéenne n'est accessible qu'en bateau ou par les airs ?|L'île d'Yeu|Noirmoutier|L'île d'Olonne|Ré`,
"Amour":`
1|Quelle fête des amoureux a lieu le 14 février ?|La Saint-Valentin|La Saint-Nicolas|La Sainte-Catherine|La Saint-Jean
1|Qui est le dieu romain de l'amour ?|Cupidon|Mars|Mercure|Apollon
2|Qui est la déesse grecque de l'amour ?|Aphrodite|Athéna|Héra|Artémis
2|Les noces d'or fêtent combien d'années de mariage ?|50|25|40|60
3|Les noces d'argent fêtent combien d'années de mariage ?|25|20|30|50
3|Au premier anniversaire de mariage, on fête les noces de…|Coton|Bois|Cuir|Cristal
3|Quelle ville italienne est liée à Roméo et Juliette ?|Vérone|Venise|Florence|Sienne`
};
for (const [th, bloc] of Object.entries(PLUS))
  for (const l of bloc.trim().split('\n')) { const [n, ...r] = l.split('|'); CULTURE.push([+n, th, ...r]); }

const lignes = (bloc, liste) => { for (const l of bloc.trim().split('\n')) { const [n, ...r] = l.split('|'); liste.push([+n, ...r]); } };
lignes(`
1|Comment appelle-t-on le document où les époux fixent le régime de leurs biens ?|Le contrat de mariage|Le testament|Le bail|Le procès-verbal
1|Qui défend un accusé devant le tribunal ?|L'avocat|Le procureur|Le greffier|L'huissier
1|Qui vote la loi en France ?|Le Parlement|Les juges|Les préfets|La police
1|Comment appelle-t-on la personne qui loue un logement qu'elle habite ?|Le locataire|Le bailleur|L'usufruitier|Le mandant
2|Qui représente l'accusation au procès pénal ?|Le procureur|L'avocat de la défense|Le greffier|Le juré
2|Quel principe protège toute personne poursuivie ?|La présomption d'innocence|La charge de la peine|La chose promise|La libre preuve du juge
2|Quelles sont les deux chambres du Parlement français ?|Assemblée nationale et Sénat|Sénat et Conseil d'État|Assemblée et Matignon|Chambre et Cour
2|Que signifie « faire appel » ?|Demander que l'affaire soit rejugée|Appeler un témoin|Saisir la police|Payer une amende
3|Comment appelle-t-on les trois catégories d'infractions, de la plus légère à la plus grave ?|Contravention, délit, crime|Délit, faute, crime|Faute, contravention, délit|Amende, délit, forfait
3|Qui est le demandeur dans un procès civil ?|Celui qui introduit l'action|Celui qui est attaqué|Le juge|Le témoin principal
3|Qui nomme le Premier ministre ?|Le président de la République|Le Sénat|Le Conseil constitutionnel|Les députés par vote
3|Quel document donne aux sociétés leur identité au registre du commerce ?|L'extrait Kbis|Le relevé d'identité bancaire|Le bilan|La carte grise`, DROIT);
lignes(`
1|Comment appelle-t-on la bande sur laquelle les avions décollent ?|La piste|Le tarmac à bagages|La rampe|Le quai
1|Qui contrôle le trafic depuis la tour ?|Le contrôleur aérien|Le steward|Le mécanicien|Le commandant
1|Quel appareil permet à l'avion d'avancer ?|Le moteur|Les volets|La dérive|Le train
1|Comment s'appellent les roues d'un avion avec leurs jambes ?|Le train d'atterrissage|L'empennage|Le fuselage|La voilure
2|Dans l'alphabet aéronautique, comment dit-on la lettre M ?|Mike|Mama|Metro|Martin
2|Que veut dire « Roger » à la radio ?|Message reçu|Répétez|Atterrissez|Négatif
2|Comment appelle-t-on l'enregistreur de vol, pourtant orange ?|La boîte noire|La boîte rouge|Le mouchard jaune|Le coffre blanc
2|À quoi sert la manche à air sur un terrain ?|Indiquer le vent|Mesurer la pluie|Signaler la tour|Donner l'heure
3|Quelle pièce permet surtout de monter ou descendre le nez ?|La gouverne de profondeur|La gouverne de direction|Les ailerons|Le compensateur de cap
3|Comment appelle-t-on la perte de portance à trop grande incidence ?|Le décrochage|La vrille moteur|Le roulis|Le dérapage
3|Que désigne le « QNH » ?|La pression ramenée au niveau de la mer|La direction du vent|Le code radio|La longueur de piste
3|Quelle ville est le siège du constructeur Airbus ?|Toulouse|Bordeaux|Nantes|Marseille`, AERO);

ESTIM.push(
["En quelle année la tour Eiffel a-t-elle été inaugurée ?",1889,""],["Quelle est la hauteur de la tour Eiffel, antennes comprises ?",330,"m"],["Combien d'os compte une main humaine ?",27,"os"],["En quelle année est sorti le premier film Harry Potter ?",2001,""],["Combien de cartes dans un jeu de tarot ?",78,"cartes"],["Combien de cases sur un échiquier ?",64,"cases"],["Combien de départements compte la France, outre-mer compris ?",101,"départements"],["En quelle année Facebook a-t-il été créé ?",2004,""],["Combien de temps met la Lune pour faire le tour de la Terre ?",27,"jours"],["Quelle est la vitesse de la lumière, en milliers de km par seconde ?",300,"milliers de km/s"],["Combien de kilomètres à vol d'oiseau entre Paris et New York ?",5840,"km"],["En quelle année est né Napoléon ?",1769,""],["Combien de dents a un adulte, sagesses comprises ?",32,"dents"],["Combien de minutes dans une semaine ?",10080,"minutes"],["En quelle année a eu lieu la première Coupe du monde de football ?",1930,""],["Combien d'épisodes compte la série Friends ?",236,"épisodes"],["Combien de sonnets a écrits Shakespeare ?",154,"sonnets"],["Quelle est la température à la surface du Soleil ?",5500,"°C"],["En quelle année est sorti le premier Toy Story ?",1995,""],["Combien de pays membres à l'ONU ?",193,"pays"],["Combien de touches de couleur noire sur un piano de 88 touches ?",36,"touches"],["En quelle année le premier SMS a-t-il été envoyé ?",1992,""],["Combien de km mesure la Loire, environ ?",1006,"km"],["Combien de muscles à peu près dans le corps humain ?",640,"muscles"],["En quelle année a ouvert le Puy du Fou (première Cinéscénie) ?",1978,""]
);

// Couple : encore plus de questions
const C = (t, q, g, o) => COUPLE.push(o ? {t, q, g, o:o.split('/')} : {t, q, g});
C("drole","Ton excuse préférée quand tu es en retard ?","L'excuse préférée de {n} quand il y a du retard ?","Les transports/Le réveil/J'arrive !/Aucune, c'est assumé");
C("drole","Qui commande au restaurant : toi, tu es plutôt…","Au restaurant, {n} est plutôt…","Toujours le même plat/Une heure à hésiter/Je goûte dans l'assiette de l'autre/L'aventure totale");
C("drole","Ton talent le plus inutile ?","Le talent le plus inutile de {n} ?");
C("drole","Quand tu es malade, tu…","Quand {n} tombe malade…","Dramatises/Fais comme si de rien n'était/Réclames des soins/Dors sans parler");
C("drole","Ton pire défaut en vacances ?","Le pire défaut de {n} en vacances ?","Planifier tout/Ne rien planifier/Traîner au lit/Râler sur la chaleur");
C("drole","Le plat que tu rates le mieux ?","Le plat que {n} rate le mieux ?");
C("drole","Si tu étais un animal, ce serait…","{n} se verrait en quel animal ?","Chat/Chien/Loutre/Paresseux");
C("drole","Ta réaction devant un film d'horreur ?","Devant un film d'horreur, {n}…","Se cache/Commente tout/Rigole/Refuse de regarder");
C("drole","Ce que tu fais en premier au réveil ?","La première chose que fait {n} au réveil ?","Regarder le téléphone/Aller aux toilettes/Boire un café/Se rendormir");
C("drole","Au karaoké, tu choisis quoi ?","La chanson de karaoké de {n} ?");
C("drole","Ton achat le plus inutile ?","L'achat le plus inutile de {n} ?");
C("drole","Dans une dispute, ta technique ?","Dans une dispute, la technique de {n} ?","Argumenter à fond/Bouder/Faire rire/Partir respirer");
C("drole","Tu survivrais combien de temps sans téléphone ?","Sans téléphone, {n} tient…","Une heure/Une journée/Une semaine/Pour toujours, facile");
C("drole","L'appli que tu ouvres le plus ?","L'appli que {n} ouvre le plus ?","Instagram/TikTok/Snapchat/Messages");
C("romantique","Ton rendez-vous idéal ?","Le rendez-vous idéal de {n} ?","Dîner aux chandelles/Pique-nique au coucher du soleil/Week-end surprise/Plaid et film");
C("romantique","La saison que tu préfères vivre à deux ?","La saison préférée de {n} à deux ?","Printemps/Été/Automne/Hiver");
C("romantique","Le cadeau qui te toucherait le plus ?","Le cadeau qui toucherait le plus {n} ?","Une lettre/Un bijou ou un objet/Un voyage/Un album de souvenirs");
C("romantique","Le petit geste de l'autre que tu adores ?","Le petit geste de toi que {n} adore ?");
C("romantique","Dans 5 ans, tu nous vois faire quoi ?","Dans 5 ans, {n} vous voit faire quoi ?");
C("romantique","La qualité de l'autre que tu admires le plus ?","La qualité que {n} admire le plus chez toi ?");
C("romantique","Ton surnom préféré quand l'autre te parle ?","Le surnom que {n} préfère entendre ?");
C("romantique","Une ville pour un week-end à deux ?","La ville choisie par {n} pour un week-end à deux ?","Venise/Rome/Londres/Amsterdam");
C("romantique","Quand tu as un coup de mou, tu veux…","Quand {n} a un coup de mou, il faut…","Un câlin/Parler/Manger un truc bon/Un moment au calme");
C("romantique","Plutôt message du matin ou du soir ?","{n} préfère…","Le message du matin/Le message du soir/Les deux !/Un appel");
C("souvenirs","Le premier film ou la première série vus ensemble ?","Selon {n}, votre premier film ou série à deux ?");
C("souvenirs","Le premier restaurant ensemble ?","Selon {n}, votre premier restaurant ensemble ?");
C("souvenirs","Qu'est-ce que tu as pensé la première fois que tu as vu l'autre ?","Ce que {n} a pensé en te voyant la première fois ?");
C("souvenirs","Qui a fait le premier pas ?","Selon {n}, qui a fait le premier pas ?","Lucas/Margaux/Les deux en même temps/Le destin");
C("souvenirs","Qui a dit « je t'aime » en premier ?","Selon {n}, qui a dit « je t'aime » en premier ?","Lucas/Margaux/En même temps/Pas encore tranché");
C("souvenirs","Le voyage ou la sortie que tu referais demain ?","La sortie que {n} referait demain ?");
C("souvenirs","Le moment où tu as su que c'était sérieux ?","Le moment où {n} a su que c'était sérieux ?");
C("souvenirs","La gaffe la plus drôle de l'autre ?","Selon {n}, ta gaffe la plus drôle ?");
C("souvenirs","Le plat qui te rappelle un moment à deux ?","Le plat qui rappelle à {n} un moment à deux ?");
C("souvenirs","La photo de vous deux que tu préfères ?","La photo de vous deux préférée de {n} ?");
C("coquin","Le baiser que tu préfères ?","Le baiser préféré de {n} ?","Doux et lent/Passionné/Volé par surprise/Dans le cou");
C("coquin","Ce qui te fait craquer physiquement chez l'autre ?","Ce qui fait craquer {n} physiquement chez toi ?","Le regard/La bouche/Les mains/Le dos");
C("coquin","L'ambiance idéale pour une soirée à deux ?","La soirée idéale de {n} à deux ?","Bougies et massage/Musique et danse/Bain chaud/Couette et câlins");
C("coquin","Qui prend l'initiative le plus souvent, selon toi ?","Selon {n}, qui prend le plus l'initiative ?","Lucas/Margaux/Moitié-moitié/Joker");
C("coquin","Un massage, tu le veux où ?","Le massage préféré de {n} ?","Dos/Épaules/Jambes/Pieds");
C("coquin","Le matin ou le soir, les câlins ?","{n} est plutôt câlins…","Du matin/Du soir/De l'après-midi/À toute heure");

// Encore des questions sur vous
[
["drole","Ta manie la plus bizarre ?","La manie la plus bizarre de {n} ?"],
["drole","Le truc que tu dis tout le temps ?","L'expression que {n} dit tout le temps ?"],
["drole","Ta plus grande peur ridicule ?","La peur la plus ridicule de {n} ?"],
["drole","Au supermarché, tu es…","Au supermarché, {n} est…","Liste à la main/Tout dans le caddie/Perdu au rayon gâteaux/Pressé de sortir"],
["drole","Ton grignotage de 23 h ?","Le grignotage de 23 h de {n} ?","Chocolat/Chips/Fromage/Rien, je dors"],
["drole","Sur la route des vacances, ton rôle ?","En route pour les vacances, {n}…","Gère le GPS/Gère la musique/Dort/Réclame une pause"],
["drole","Pour monter un meuble, tu…","Pour monter un meuble, {n}…","Lit la notice/Improvise/Supervise/Disparaît"],
["drole","Le super-pouvoir que tu choisirais ?","Le super-pouvoir choisi par {n} ?","Voler/Lire les pensées/Arrêter le temps/Se téléporter"],
["romantique","La chose qui te rassure le plus chez l'autre ?","Ce qui rassure le plus {n} chez toi ?"],
["romantique","Le voyage que tu rêves de faire avec l'autre ?","Le voyage dont {n} rêve avec toi ?"],
["romantique","Un dimanche parfait à deux ?","Le dimanche parfait de {n} ?","Grasse matinée/Brunch et balade/Cuisiner ensemble/Canapé toute la journée"],
["romantique","Où aimerais-tu vivre plus tard ?","Où {n} aimerait vivre plus tard ?","Grande ville/Bord de mer/Campagne/À l'étranger"],
["romantique","Combien d'enfants tu imagines ?","Combien d'enfants {n} imagine ?","Aucun pour l'instant/1/2/3 ou plus"],
["romantique","Quel animal tu voudrais à la maison ?","L'animal que {n} voudrait à la maison ?","Chien/Chat/Les deux/Aucun"],
["romantique","La fête que tu préfères passer ensemble ?","La fête préférée de {n} à deux ?","Noël/Saint-Valentin/Nouvel An/Anniversaire"],
["souvenirs","La chose la plus gentille que l'autre a faite pour toi ?","La chose la plus gentille que tu as faite, selon {n} ?"],
["souvenirs","La première photo prise ensemble, c'était où ?","Selon {n}, où a été prise votre première photo ?"],
["souvenirs","Le dernier moment où l'autre t'a fait rire aux larmes ?","La dernière fois que tu as fait rire {n} aux larmes ?"],
["souvenirs","La première fois que tu as parlé de l'autre à quelqu'un, c'était à qui ?","La première personne à qui {n} a parlé de toi ?"],
["souvenirs","Le pire moment gênant vécu ensemble ?","Le pire moment gênant à deux selon {n} ?"],
["souvenirs","Un endroit qui est devenu « le vôtre » ?","L'endroit qui est « le vôtre » selon {n} ?"],
["coquin","Ce que tu préfères : un long câlin ou un long baiser ?","{n} préfère…","Un long câlin/Un long baiser/Les deux à la fois/Un massage d'abord"],
["coquin","La petite chose qui te fait fondre ?","La petite chose qui fait fondre {n} ?","Un baiser dans le cou/Une main dans les cheveux/Un compliment murmuré/Un regard insistant"],
["coquin","Pour toi, le plus sexy chez l'autre c'est…","Pour {n}, le plus sexy chez toi c'est…","L'assurance/L'humour/Le style/Le sourire"],
["coquin","Une soirée en amoureux finit idéalement…","Pour {n}, la soirée idéale finit…","En dansant/Dans un bain/Sous la couette/Sous les étoiles"]
].forEach(([t,q,g,o])=>C(t,q,g,o));

QUI.push("râle le plus","rit le plus fort","a le plus mauvais sens de l'orientation","répond le plus vite aux messages","oublie les anniversaires","conduit le mieux","est le plus romantique","a la meilleure playlist","mange le plus vite","vole la couette","ronfle","a le plus froid","parle en dormant","est le plus gourmand","est le plus organisé","procrastine le plus","ferait le meilleur parent","serait le premier à paniquer","gagnerait à Koh-Lanta","deviendrait célèbre","est le plus têtu pendant un jeu","triche aux jeux de société","danse le mieux","a le plus de chaussures ou de vêtements","passe le plus de temps sur son téléphone","propose le plus de sorties","a le meilleur goût en cadeaux","est le plus drôle","se perd dans les détails","dit « j'arrive » sans être prêt","choisit le film","prend le plus de photos","a la plus grosse mémoire","craque en premier après une dispute","serait le meilleur pilote en secret","plaiderait le mieux sa cause","a le plus peur dans le noir","adopterait un animal sur un coup de tête","dépenserait tout au marché de Noël","envoie le plus de vidéos drôles","dort le plus","fait le plus de bêtises","est le plus patient","a toujours raison (ou le croit)","organiserait la plus belle demande");
