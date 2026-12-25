// Banque de questions. Culture : [niveau 1-3, thème, question, bonne réponse, mauvaise, mauvaise, mauvaise]
const CULTURE = [
[1,"Géo","Quelle est la capitale de l'Australie ?","Canberra","Sydney","Melbourne","Perth"],
[1,"Géo","Quel fleuve traverse La Roche-sur-Yon ?","L'Yon","La Loire","La Sèvre","La Vie"],
[1,"Géo","La Vendée porte quel numéro de département ?","85","44","79","17"],
[2,"Géo","Quelle est la capitale du Canada ?","Ottawa","Toronto","Montréal","Vancouver"],
[2,"Géo","Quel pays a la forme d'une botte et abrite un autre État dans sa capitale ?","L'Italie","La Grèce","Le Portugal","La Croatie"],
[3,"Géo","Quel est le plus profond lac du monde ?","Le lac Baïkal","Le lac Tanganyika","La mer Caspienne","Le lac Supérieur"],
[3,"Géo","Quelle est la capitale de la Mongolie ?","Oulan-Bator","Astana","Bichkek","Tachkent"],
[1,"Histoire","En quelle année a eu lieu la prise de la Bastille ?","1789","1792","1815","1776"],
[1,"Histoire","En quelle année le mur de Berlin est-il tombé ?","1989","1991","1985","1979"],
[2,"Histoire","Qui a fait de La Roche-sur-Yon une ville préfecture en 1804 ?","Napoléon","Louis XIV","Charles de Gaulle","Louis-Philippe"],
[2,"Histoire","Qui fut la première femme à recevoir un prix Nobel ?","Marie Curie","Simone Veil","Rosalind Franklin","Ada Lovelace"],
[3,"Histoire","En quelle année les Françaises ont-elles obtenu le droit de vote ?","1944","1936","1958","1920"],
[3,"Histoire","Quel traité a mis fin à la guerre entre l'Allemagne et les Alliés en 1919 ?","Le traité de Versailles","Le traité de Rome","Le traité de Vienne","Le traité de Maastricht"],
[1,"Sciences","Quelle planète est surnommée la planète rouge ?","Mars","Vénus","Jupiter","Mercure"],
[1,"Sciences","Quel est le symbole chimique de l'eau ?","H₂O","CO₂","O₂","NaCl"],
[2,"Sciences","Quel est le plus grand organe du corps humain ?","La peau","Le foie","Le cerveau","Les poumons"],
[2,"Sciences","Quel gaz est le plus présent dans l'air ?","L'azote","L'oxygène","Le dioxyde de carbone","L'argon"],
[3,"Sciences","Quel est le symbole chimique de l'or ?","Au","Or","Ag","Go"],
[3,"Sciences","Environ combien de temps la lumière du Soleil met-elle à nous parvenir ?","8 minutes","8 secondes","1 heure","1 jour"],
[1,"Cinéma","Dans Titanic, qui interprète Jack ?","Leonardo DiCaprio","Brad Pitt","Matt Damon","Johnny Depp"],
[1,"Séries","Dans Friends, comment s'appelle le café du groupe ?","Central Perk","MacLaren's","Luke's","Monk's"],
[2,"Cinéma","Avec qui Éric Toledano a-t-il réalisé Intouchables ?","Olivier Nakache","Luc Besson","Dany Boon","Cédric Klapisch"],
[2,"Séries","Dans quelle ville a lieu le premier braquage de La Casa de papel ?","Madrid","Barcelone","Séville","Lisbonne"],
[2,"Cinéma","Quel film raconte l'histoire d'Amélie, serveuse à Montmartre ?","Le Fabuleux Destin d'Amélie Poulain","La Môme","Paris, je t'aime","Ensemble, c'est tout"],
[3,"Cinéma","Quel film français a reçu l'Oscar du meilleur film en 2012 ?","The Artist","Amour","La Môme","Les Choristes"],
[3,"Séries","Dans Breaking Bad, quelle matière enseigne Walter White ?","La chimie","La physique","La biologie","Les maths"],
[1,"Musique","Quel chanteur belge a sorti « Alors on danse » ?","Stromae","Angèle","Damso","Jacques Brel"],
[1,"Musique","Combien de cordes a une guitare classique ?","6","4","5","7"],
[2,"Musique","Dans quel groupe chantait Freddie Mercury ?","Queen","The Beatles","ABBA","U2"],
[2,"Musique","Quelle chanteuse française a chanté « La Vie en rose » ?","Édith Piaf","Dalida","Barbara","France Gall"],
[3,"Musique","Qui a composé Les Quatre Saisons ?","Vivaldi","Mozart","Bach","Chopin"],
[1,"Divers","Combien de joueurs une équipe de football aligne-t-elle sur le terrain ?","11","9","10","12"],
[2,"Divers","Qui a peint La Nuit étoilée ?","Van Gogh","Monet","Picasso","Renoir"],
[2,"Divers","Qui a écrit Les Misérables ?","Victor Hugo","Émile Zola","Balzac","Flaubert"],
[3,"Divers","Combien d'os compte le squelette d'un adulte (environ) ?","206","150","300","412"]
];
// Droit : posé à Lucas. Aéro : posé à Margaux. Même niveau à chaque duel.
const DROIT = [
[1,"À quel âge est-on majeur en France ?","18 ans","16 ans","21 ans","17 ans"],
[1,"Comment appelle-t-on la personne qui est poursuivie devant un tribunal pénal correctionnel ?","Le prévenu","Le plaignant","Le greffier","Le témoin"],
[1,"Qui rend la justice dans un tribunal ?","Le juge","Le notaire","Le commissaire de justice","Le préfet"],
[1,"Quel texte est au sommet des normes en droit interne français ?","La Constitution","Le Code civil","Un décret","Un arrêté"],
[2,"Quelle est la plus haute juridiction de l'ordre judiciaire ?","La Cour de cassation","Le Conseil d'État","La cour d'appel","Le Conseil constitutionnel"],
[2,"Quelle est la plus haute juridiction de l'ordre administratif ?","Le Conseil d'État","La Cour de cassation","La Cour des comptes","Le tribunal administratif"],
[2,"Quelle cour juge en principe les crimes aux côtés de jurés ?","La cour d'assises","Le tribunal de police","Le tribunal correctionnel","Le conseil de prud'hommes"],
[2,"Quelle juridiction règle les litiges entre salarié et employeur ?","Le conseil de prud'hommes","Le tribunal de commerce","Le tribunal de police","Le tribunal administratif"],
[3,"En quelle année le Code civil a-t-il été promulgué ?","1804","1789","1848","1958"],
[3,"Que signifie l'adage « nul n'est censé ignorer la loi » ?","On ne peut pas invoquer son ignorance pour y échapper","Chacun doit connaître tous les codes par cœur","Les lois secrètes sont valables","Seuls les juristes sont responsables"],
[3,"Comment appelle-t-on l'ensemble des décisions rendues par les tribunaux ?","La jurisprudence","La doctrine","La coutume","La législation"],
[3,"Une SARL, c'est une société…","à responsabilité limitée","à risques limités","anonyme réglementée","à revenus libres"]
];
const AERO = [
[1,"Comment appelle-t-on le poste de pilotage d'un avion ?","Le cockpit","La soute","Le fuselage","L'empennage"],
[1,"Quel mot de l'alphabet aéronautique désigne la lettre A ?","Alpha","Avion","Alice","Atlas"],
[1,"Quel message annonce une détresse à la radio ?","Mayday","Roger","Wilco","Bravo"],
[1,"Quelle force, créée surtout par les ailes, permet à l'avion de voler ?","La portance","La traînée","La poussée","Le poids"],
[2,"En aviation, en quelle unité exprime-t-on le plus souvent l'altitude ?","En pieds","En mètres","En miles","En nœuds"],
[2,"Un nœud correspond à…","1 mille nautique par heure","1 km par heure","1 mile terrestre par heure","1 mètre par seconde"],
[2,"Face à quel vent décolle-t-on de préférence ?","Vent de face","Vent arrière","Vent de travers","Peu importe"],
[2,"Comment appelle-t-on les parties mobiles au bout des ailes qui font pencher l'avion ?","Les ailerons","Les volets","La dérive","Les trappes"],
[3,"Que signifie le sigle PPL ?","Licence de pilote privé","Plan de vol local","Pilote professionnel de ligne","Point de poser limite"],
[3,"Quel instrument indique l'altitude grâce à la pression de l'air ?","L'altimètre","Le variomètre","L'anémomètre","Le compas"],
[3,"Quel code transpondeur signale une détresse ?","7700","7000","1200","7500"],
[3,"Que désigne un METAR ?","Un bulletin météo observé sur un aérodrome","Une carte des pistes","Un plan de vol","Une panne moteur"]
];
// Estimations : le plus proche gagne. [question, réponse, unité]
const ESTIM = [
["Combien de marches jusqu'au sommet de la tour Eiffel (escalier complet) ?",1665,"marches"],
["En quelle année est sorti le premier iPhone ?",2007,""],
["Quelle est l'altitude du mont Blanc, à quelques mètres près ?",4806,"m"],
["En quelle année le Concorde a-t-il volé pour la première fois ?",1969,""],
["Combien de touches a un piano classique ?",88,"touches"],
["Combien d'États y a-t-il aux États-Unis ?",50,"États"],
["En quelle année est sorti le film Titanic ?",1997,""],
["Combien de pays sont membres de l'Union européenne ?",27,"pays"]
];
// Couple. {t: ton, q: question à soi, g: question pour deviner ({n} = prénom), o: choix (sinon texte libre)}
const COUPLE = [
{t:"drole",q:"Ton pire défaut au réveil ?",g:"Le pire défaut de {n} au réveil ?",o:["Grognon","Invisible sans café","Bavardage immédiat","Snooze 10 fois"]},
{t:"drole",q:"Si tu gagnais 1 000 € ce soir, tu fais quoi ?",g:"Avec 1 000 € ce soir, {n} fait quoi ?",o:["Un voyage","Du shopping","Épargne sage","Un objet high-tech"]},
{t:"drole",q:"En voiture, tu es plutôt…",g:"En voiture, {n} est plutôt…",o:["DJ officiel","Copilote qui dort","Critique de conduite","Chanteur à plein volume"]},
{t:"drole",q:"Face à une araignée, tu…",g:"Face à une araignée, {n}…",o:["Fuis","Appelles à l'aide","La sors gentiment","L'écrases"]},
{t:"drole",q:"Ton aliment doudou ?",g:"L'aliment doudou de {n} ?"},
{t:"drole",q:"La chose que tu fais et qui agace un peu l'autre ?",g:"Quelle habitude {n} pense avoir qui t'agace un peu ?"},
{t:"romantique",q:"Ton moment préféré à deux ?",g:"Le moment préféré de {n} à deux ?",o:["Le câlin du matin","Un bon resto","Une soirée film","Une balade"]},
{t:"romantique",q:"Comment préfères-tu qu'on te montre qu'on t'aime ?",g:"Comment {n} préfère qu'on lui montre qu'on l'aime ?",o:["Des mots doux","Du temps ensemble","Des câlins","Des petites attentions"]},
{t:"romantique",q:"Destination de rêve à deux ?",g:"La destination de rêve de {n} à deux ?",o:["Japon","Italie","Île paradisiaque","New York"]},
{t:"romantique",q:"Qu'est-ce que tu as remarqué en premier chez l'autre ?",g:"Qu'est-ce que {n} a remarqué en premier chez toi ?",o:["Le sourire","Les yeux","L'humour","La voix"]},
{t:"romantique",q:"Le truc chez l'autre qui te fait craquer ?",g:"Ce qui fait craquer {n} chez toi ?"},
{t:"souvenirs",q:"Où a eu lieu votre premier rendez-vous ?",g:"Qu'a répondu {n} : où était votre premier rendez-vous ?"},
{t:"souvenirs",q:"Le premier cadeau que l'autre t'a fait ?",g:"Selon {n}, quel est le premier cadeau que tu lui as fait ?"},
{t:"souvenirs",q:"Ton plus beau souvenir avec l'autre ?",g:"Le plus beau souvenir de {n} avec toi ?"},
{t:"souvenirs",q:"Le plus gros fou rire ensemble, c'était quand ?",g:"Le plus gros fou rire ensemble selon {n} ?"},
{t:"souvenirs",q:"La première chanson ou le premier film qui te fait penser à vous ?",g:"La chanson ou le film qui fait penser {n} à vous ?"},
{t:"coquin",q:"Où préfères-tu qu'on t'embrasse ?",g:"Où {n} préfère qu'on l'embrasse ?",o:["Sur la bouche","Dans le cou","Sur le front","Surprise, partout"]},
{t:"coquin",q:"Ta tenue préférée sur l'autre ?",g:"La tenue que {n} préfère sur toi ?",o:["Tenue chic","Ton t-shirt trop grand","Pyjama cosy","Très peu de tissu"]},
{t:"coquin",q:"Le moment où tu es le plus câlin ?",g:"Le moment où {n} est le plus câlin ?",o:["Le matin","Après la douche","Devant un film","Tard le soir"]},
{t:"coquin",q:"Ce qui te fait le plus d'effet ?",g:"Ce qui fait le plus d'effet à {n} ?",o:["Un regard","Un murmure à l'oreille","Un massage","Un long baiser"]}
];
const QUI = [
"est le plus souvent en retard","dit « je t'aime » le plus souvent","s'endort en premier devant un film","a toujours faim","a le dernier mot","est le plus jaloux (ou jalouse)","prend le plus de temps pour se préparer","ferait la meilleure surprise","perd le plus ses affaires","est le plus têtu","pleure devant un film","chante le plus faux","envoie le premier message le matin","dépense le plus","est le plus câlin","survivrait le mieux sur une île déserte","fait le mieux à manger","s'excuse en premier","a les idées les plus folles","est le plus mauvais joueur"
];
