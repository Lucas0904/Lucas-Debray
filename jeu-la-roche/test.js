'use strict';
// Test de culture générale : 30 QCM, 15 thèmes (2 chacun), 10 faciles, 10 moyennes, 10 difficiles.
// Chaque ligne : niveau|question|bonne réponse|trois mauvaises
const TEST={
'Antiquité et Moyen Âge':`1|Quel peuple a construit les pyramides de Gizeh ?|Les Égyptiens|Les Romains|Les Grecs|Les Perses
1|Quel empereur est sacré à Rome en l’an 800 ?|Charlemagne|Clovis|Jules César|Saint Louis
1|Dans quelle ville se trouve le Colisée ?|Rome|Athènes|Naples|Istanbul
2|Quel chef gaulois se rend à César à Alésia ?|Vercingétorix|Brennus|Ambiorix|Clovis
2|Quel roi des Francs se fait baptiser à Reims ?|Clovis|Pépin le Bref|Dagobert|Hugues Capet
2|Quelle ville byzantine tombe aux mains des Ottomans en 1453 ?|Constantinople|Antioche|Thessalonique|Alexandrie
3|Quel roi de Babylone est célèbre pour son code de lois gravé ?|Hammurabi|Nabuchodonosor|Gilgamesh|Sargon
3|En quelle année tombe l’Empire romain d’Occident ?|476|410|395|529
3|Quelle bataille de 1214 est remportée par Philippe Auguste ?|Bouvines|Poitiers|Azincourt|Crécy`,
'Histoire moderne et contemporaine':`1|En quelle année commence la Révolution française ?|1789|1776|1804|1815
1|Qui devient empereur des Français en 1804 ?|Napoléon Bonaparte|Louis XVIII|Napoléon III|Robespierre
1|Quelle guerre se déroule de 1914 à 1918 ?|La Première Guerre mondiale|La Seconde Guerre mondiale|La guerre de Cent Ans|La guerre froide
2|Qui était président des États-Unis pendant la guerre de Sécession ?|Abraham Lincoln|George Washington|Thomas Jefferson|Ulysses Grant
2|Qui dirigeait l’URSS pendant la Seconde Guerre mondiale ?|Staline|Lénine|Khrouchtchev|Brejnev
2|En quelle année Nelson Mandela devient-il président ?|1994|1990|1985|2000
3|Quel traité de 1648 met fin à la guerre de Trente Ans ?|Les traités de Westphalie|Le traité d’Utrecht|Le traité de Vienne|Le traité de Tordesillas
3|Quelle dynastie règne sur la Chine jusqu’en 1912 ?|Les Qing|Les Ming|Les Han|Les Tang
3|En quelle année s’ouvre le congrès de Vienne ?|1814|1789|1830|1848`,
'Géographie':`1|Quelle est la capitale de l’Espagne ?|Madrid|Barcelone|Séville|Lisbonne
1|Quel océan borde la côte ouest de la France ?|L’Atlantique|Le Pacifique|L’Indien|L’Arctique
1|Dans quel pays se trouve le Caire ?|L’Égypte|Le Maroc|La Turquie|La Jordanie
2|Quelle est la capitale du Canada ?|Ottawa|Toronto|Montréal|Vancouver
2|Quelle chaîne de montagnes sépare la France de l’Espagne ?|Les Pyrénées|Les Alpes|Le Jura|Les Carpates
2|Quel fleuve traverse Budapest ?|Le Danube|Le Rhin|La Vistule|L’Elbe
3|Quelle est la capitale du Kazakhstan ?|Astana|Almaty|Tachkent|Bichkek
3|Quel détroit sépare l’Asie de l’Amérique ?|Le détroit de Béring|Le détroit de Magellan|Le détroit d’Ormuz|Le détroit de Malacca
3|Quel pays enclavé se trouve entièrement à l’intérieur de l’Afrique du Sud ?|Le Lesotho|Le Botswana|La Namibie|Le Malawi`,
'Littérature':`1|Qui a écrit « Les Misérables » ?|Victor Hugo|Émile Zola|Honoré de Balzac|Gustave Flaubert
1|Qui a écrit « Le Petit Prince » ?|Antoine de Saint-Exupéry|Jules Verne|Marcel Pagnol|Charles Perrault
1|Qui a écrit « Roméo et Juliette » ?|Shakespeare|Molière|Dante|Goethe
2|Qui a écrit « Le Rouge et le Noir » ?|Stendhal|Balzac|Maupassant|Musset
2|Quel auteur a créé le détective Hercule Poirot ?|Agatha Christie|Arthur Conan Doyle|Georges Simenon|Maurice Leblanc
2|Qui a écrit « Germinal » ?|Émile Zola|Victor Hugo|Guy de Maupassant|Alphonse Daudet
3|Qui a écrit « Cent ans de solitude » ?|Gabriel García Márquez|Mario Vargas Llosa|Jorge Luis Borges|Pablo Neruda
3|Qui est l’auteur de « La Divine Comédie » ?|Dante|Pétrarque|Boccace|Virgile
3|Qui a écrit « À la recherche du temps perdu » ?|Marcel Proust|André Gide|Paul Valéry|Romain Rolland`,
'Peinture et architecture':`1|Qui a peint « La Joconde » ?|Léonard de Vinci|Michel-Ange|Raphaël|Botticelli
1|Dans quel musée parisien est exposée « La Joconde » ?|Le Louvre|Le musée d’Orsay|Le Centre Pompidou|L’Orangerie
1|Quel monument indien de marbre blanc est un mausolée ?|Le Taj Mahal|Angkor Vat|Pétra|Le Parthénon
2|Qui a peint « La Nuit étoilée » ?|Van Gogh|Monet|Cézanne|Gauguin
2|Quel courant doit son nom à « Impression, soleil levant » ?|L’impressionnisme|Le cubisme|Le fauvisme|Le romantisme
2|Qui a dessiné la Sagrada Família ?|Antoni Gaudí|Le Corbusier|Gustave Eiffel|Jean Nouvel
3|Qui a peint « La Jeune Fille à la perle » ?|Vermeer|Rembrandt|Rubens|Van Eyck
3|Qui a peint « Le Radeau de la Méduse » ?|Géricault|Delacroix|David|Ingres
3|De quel style est la cathédrale Notre-Dame de Paris ?|Gothique|Roman|Baroque|Classique`,
'Musique':`1|Quel instrument a des touches noires et blanches ?|Le piano|La harpe|La flûte|Le violoncelle
1|Qui est surnommé « le roi de la pop » ?|Michael Jackson|Elvis Presley|Prince|David Bowie
1|De quelle ville anglaise viennent les Beatles ?|Liverpool|Londres|Manchester|Birmingham
2|Qui a composé « La Flûte enchantée » ?|Mozart|Beethoven|Verdi|Wagner
2|Qui chante « La Vie en rose » à l’origine ?|Édith Piaf|Dalida|Barbara|Juliette Gréco
2|Dans quel pays est né le tango ?|En Argentine et en Uruguay|En Espagne|Au Mexique|À Cuba
3|Qui a composé « Carmen » ?|Bizet|Offenbach|Debussy|Gounod
3|Combien de lignes compte une portée musicale ?|Cinq|Quatre|Six|Sept
3|Quel compositeur a écrit « Le Sacre du printemps » ?|Stravinsky|Prokofiev|Ravel|Tchaïkovski`,
'Cinéma et séries':`1|De quelle saga vient « Que la Force soit avec toi » ?|Star Wars|Star Trek|Matrix|Avatar
1|Quel studio a créé « Toy Story » ?|Pixar|DreamWorks|Ghibli|Illumination
1|Qui incarne Harry Potter au cinéma ?|Daniel Radcliffe|Rupert Grint|Tom Felton|Elijah Wood
2|Qui a réalisé « Titanic » ?|James Cameron|Steven Spielberg|Ridley Scott|Christopher Nolan
2|Dans quelle série trouve-t-on la famille Stark ?|Game of Thrones|Vikings|The Witcher|Succession
2|Quelle récompense est remise à Hollywood chaque année ?|L’Oscar|Le César|La Palme d’or|Le Lion d’or
3|Qui a réalisé « Les Quatre Cents Coups » ?|François Truffaut|Jean-Luc Godard|Claude Chabrol|Éric Rohmer
3|Qui a réalisé « Le Voyage de Chihiro » ?|Hayao Miyazaki|Isao Takahata|Akira Kurosawa|Makoto Shinkai
3|Quels frères organisent à Paris les premières projections payantes en 1895 ?|Les frères Lumière|Les frères Pathé|Les frères Gaumont|Les frères Méliès`,
'Langue française':`1|Quel est le pluriel de « cheval » ?|Chevaux|Chevals|Chevaus|Chevales
1|Quel est le contraire de « généreux » ?|Avare|Modeste|Timide|Prudent
1|Quelle phrase est correcte ?|Ils sont partis|Ils sont parti|Ils sont partie|Ils ont partis
2|Que signifie « procrastiner » ?|Remettre à plus tard|Parler sans arrêt|Se vanter|Travailler vite
2|Quelle orthographe est correcte ?|Accueil|Acceuil|Accueuil|Acueil
2|Qu’est-ce qu’un pléonasme ?|Une répétition inutile de sens|Une contradiction|Une exagération|Une comparaison
3|Que signifie « obséquieux » ?|Poli à l’excès|Très obstiné|Funèbre|Distrait
3|De quel genre est le mot « pétale » ?|Masculin|Féminin|Les deux|Uniquement pluriel
3|Comment appelle-t-on une phrase lisible dans les deux sens ?|Un palindrome|Une anagramme|Un oxymore|Un acronyme`,
'Langues du monde':`1|Que signifie « thank you » ?|Merci|Bonjour|Pardon|Au revoir
1|Dans quelle langue dit-on « gracias » ?|En espagnol|En italien|En portugais|En roumain
1|Quelle langue parle-t-on principalement au Brésil ?|Le portugais|L’espagnol|Le brésilien indigène|Le français
2|Comment dit-on « bonjour » en italien le matin ?|Buongiorno|Buenos días|Bom dia|Guten Tag
2|Quelle langue a le plus de locuteurs natifs ?|Le chinois mandarin|L’anglais|L’espagnol|L’hindi
2|Quel alphabet utilise le russe ?|Le cyrillique|Le grec|Le latin|L’arménien
3|Laquelle de ces langues n’est pas indo-européenne ?|Le hongrois|Le polonais|Le grec|Le persan
3|De quelle langue vient le mot « algorithme », via un nom de savant ?|L’arabe|Le grec|Le latin|L’hébreu
3|Que signifie le latin « carpe diem » ?|Cueille le jour|Le temps fuit|Souviens-toi de mourir|Je suis venu`,
'Sciences et nature':`1|Quelle planète est surnommée la planète rouge ?|Mars|Vénus|Jupiter|Saturne
1|Quelle est la formule de l’eau ?|H2O|CO2|O2|NaCl
1|Quel est le plus grand animal du monde ?|La baleine bleue|L’éléphant d’Afrique|La girafe|Le requin-baleine
2|Quel gaz les plantes absorbent-elles par la photosynthèse ?|Le dioxyde de carbone|L’oxygène|L’azote|L’hydrogène
2|Qui a formulé la théorie de la relativité ?|Einstein|Newton|Galilée|Darwin
2|Quel organe produit l’insuline ?|Le pancréas|Le foie|La rate|Le rein
3|Quel est le symbole chimique du potassium ?|K|P|Po|Pt
3|Qui a proposé la théorie de l’évolution par sélection naturelle avec Wallace ?|Darwin|Lamarck|Mendel|Pasteur
3|Comment appelle-t-on le passage direct du solide au gaz ?|La sublimation|La condensation|La fusion|La liquéfaction`,
'Mythologie et religions':`1|Qui est le roi des dieux chez les Grecs ?|Zeus|Poséidon|Hadès|Apollon
1|Quel héros grec est vulnérable au talon ?|Achille|Hercule|Ulysse|Persée
1|Quel est le livre saint de l’islam ?|Le Coran|La Torah|La Bible|Les Védas
2|Qui est la déesse romaine de l’amour ?|Vénus|Junon|Diane|Minerve
2|Dans quelle religion fête-t-on Hanoukka ?|Le judaïsme|L’hindouisme|Le bouddhisme|L’islam
2|Quel dieu égyptien a une tête de chacal ?|Anubis|Horus|Rê|Thot
3|Comment s’appelle le paradis des guerriers chez les Vikings ?|Le Valhalla|L’Olympe|Les champs Élysées|Le Nirvana
3|Qui est le dieu hindou à tête d’éléphant ?|Ganesh|Shiva|Vishnou|Brahma
3|Quel fleuve des Enfers grecs apporte l’oubli ?|Le Léthé|Le Styx|L’Achéron|Le Cocyte`,
'Philosophie et idées':`1|Qui a dit « Je pense, donc je suis » ?|Descartes|Voltaire|Rousseau|Pascal
1|De quel pays venait Socrate ?|La Grèce|L’Italie|L’Égypte|La Perse
1|Quel mot désigne le « pouvoir du peuple » ?|La démocratie|La monarchie|L’oligarchie|La théocratie
2|Quel philosophe fut l’élève de Socrate ?|Platon|Aristote|Épicure|Diogène
2|Qui a écrit « Candide » ?|Voltaire|Diderot|Rousseau|Montesquieu
2|Qui a écrit « Du contrat social » ?|Rousseau|Voltaire|Tocqueville|Hobbes
3|Quel philosophe a écrit « Ainsi parlait Zarathoustra » ?|Nietzsche|Kant|Hegel|Schopenhauer
3|Qui a écrit « Le Deuxième Sexe » ?|Simone de Beauvoir|Hannah Arendt|Simone Weil|Olympe de Gouges
3|Qui a écrit « Critique de la raison pure » ?|Kant|Hegel|Spinoza|Leibniz`,
'Sport':`1|Combien de joueurs une équipe de football aligne-t-elle sur le terrain ?|11|10|12|15
1|Quel sport pratique-t-on à Roland-Garros ?|Le tennis|Le golf|Le rugby|La natation
1|Combien d’anneaux comporte le drapeau olympique ?|Cinq|Quatre|Six|Sept
2|Quelle est la couleur du maillot du leader du Tour de France ?|Jaune|Vert|Blanc|Rouge
2|Dans quel sport réalise-t-on un « strike » et un « spare » ?|Le bowling|Le golf|Le curling|Le billard
2|Quelle est la distance d’un marathon, environ ?|42 km|21 km|50 km|36 km
3|Dans quelle ville ont lieu les premiers Jeux olympiques modernes en 1896 ?|Athènes|Paris|Londres|Rome
3|Combien de joueurs compte une équipe de handball sur le terrain ?|Sept|Six|Cinq|Huit
3|Quel pays a remporté la première Coupe du monde de football ?|L’Uruguay|Le Brésil|L’Italie|L’Argentine`,
'Gastronomie':`1|Quel est l’ingrédient principal du guacamole ?|L’avocat|La courgette|Le petit pois|Le concombre
1|De quel pays viennent les sushis ?|Le Japon|La Chine|La Thaïlande|La Corée
1|Avec quoi fabrique-t-on le vin ?|Le raisin|La pomme|L’orge|La canne
2|Quel fromage entre traditionnellement dans la tartiflette ?|Le reblochon|Le comté|La raclette|Le munster
2|De quel pays est originaire la paella ?|L’Espagne|L’Italie|Le Portugal|Le Mexique
2|Quelle légumineuse est la base du houmous ?|Le pois chiche|La lentille|Le haricot blanc|La fève
3|De quelle fleur vient le safran ?|Le crocus|La tulipe|L’iris|Le lys
3|Quelle sauce se prépare avec des jaunes d’œufs et du beurre clarifié ?|La hollandaise|La béchamel|La mayonnaise|La vinaigrette
3|Quel chef français a codifié la cuisine au début du XXe siècle ?|Auguste Escoffier|Paul Bocuse|Antonin Carême|Joël Robuchon`,
'Société et inventions':`1|Quelle est la monnaie du Royaume-Uni ?|La livre sterling|L’euro|Le dollar|Le franc
1|Qui a cofondé Apple avec Steve Wozniak ?|Steve Jobs|Bill Gates|Mark Zuckerberg|Elon Musk
1|Que signifie le sigle ONU ?|Organisation des Nations unies|Office national des universités|Organisation nord-unie|Ordre national unique
2|Qui a mis au point l’imprimerie à caractères mobiles en Europe ?|Gutenberg|Edison|Bell|Marconi
2|Où siège le Fonds monétaire international ?|Washington|New York|Genève|Bruxelles
2|Qui est associé à l’invention du téléphone, breveté en 1876 ?|Graham Bell|Nikola Tesla|Thomas Edison|Samuel Morse
3|Qui a inventé le World Wide Web ?|Tim Berners-Lee|Alan Turing|Vint Cerf|Bill Gates
3|Qui a écrit « La Richesse des nations » ?|Adam Smith|Karl Marx|John Keynes|David Ricardo
3|Qui a mis au point le premier vaccin contre la rage ?|Louis Pasteur|Edward Jenner|Robert Koch|Alexander Fleming`
};
const NIV=['','facile','moyenne','difficile'];
function nouveauTest(){
  const themes=melange(Object.keys(TEST)), paires=[[1,2],[2,3],[1,3]];
  const q=themes.flatMap((t,k)=>paires[k%3].map(n=>{
    const liste=TEST[t].split('\n').map((l,i)=>({id:t+i,x:l.split('|')})).filter(o=>+o.x[0]===n);
    const [,enonce,bon,...faux]=tirer('test_'+t+n,liste,1)[0].x;
    return {t,n,q:enonce,bon,o:melange([bon,...faux])};
  }));
  ecrire('test',{q:melange(q),r:[]});
}
function ecranTest(){
  const T=lire('test',null); if(!T) return '';
  const i=T.r.length;
  if(i<30){ const x=T.q[i];
    return `<div class="haut"><span>${i+1} sur 30</span><span>${esc(x.t)}</span></div><p class="centre"><span class="badge">Question ${NIV[x.n]}</span></p><h2>${esc(x.q)}</h2>${x.o.map((o,k)=>bouton(esc(o),'test-rep','',`data-v="${i}:${k}"`)).join('')}${bouton('Arrêter (je reprendrai plus tard)','accueil','mini')}` }
  const juste=(x,k)=>T.r[k]===x.bon, total=T.q.filter(juste).length;
  const par=n=>T.q.filter((x,k)=>x.n===n&&juste(x,k)).length+' sur '+T.q.filter(x=>x.n===n).length;
  return `<div class="reveal"><p class="etiquette">Culture générale</p><p class="vraie">${total} / 30</p><p>Faciles ${par(1)} · Moyennes ${par(2)} · Difficiles ${par(3)}</p></div>
  <div class="carte">${Object.keys(TEST).map(t=>`<p>${esc(t)} : <b>${T.q.filter((x,k)=>x.t===t&&juste(x,k)).length} sur 2</b></p>`).join('')}</div>
  <h2>La correction</h2>${T.q.map((x,k)=>`<div class="carte"><p><b>${k+1}. ${esc(x.q)}</b></p><p>${juste(x,k)?'✅':'❌'} Ta réponse : ${esc(T.r[k])}</p>${juste(x,k)?'':`<p>La bonne : <b>${esc(x.bon)}</b></p>`}</div>`).join('')}
  ${bouton('Refaire un test','test-neuf','fort')}${bouton('Retour','accueil')}`;
}
function clicTest(a,v){
  if(a==='test-go'){ const T=lire('test',null); if(!T||T.r.length>=30) nouveauTest(); vue='test' }
  else if(a==='test-neuf') nouveauTest();
  else if(a==='test-rep'){ const T=lire('test',null), [i,k]=v.split(':').map(Number); if(T&&T.r.length===i){ T.r.push(T.q[i].o[k]); ecrire('test',T) } }
  scrollTo(0,0);
}
