'use strict';
// Formats : Petit Bac, Une famille en or, Quitte ou double, Dessine-moi, La jauge, Classe-les, Je n'ai jamais.
// Les fonctions utilisent les variables du jeu (S, moi, saisie…), définies dans jeu.js.
const norme = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/[^a-z0-9 ]/g,' ').replace(/\b(le|la|les|un|une|des|du|de|d|l|son|sa|ses)\b/g,' ').replace(/\s+/g,' ').trim().replace(/(\w{3})[sx]\b/g,'$1');

const CATS = ["Prénom","Ville","Pays","Animal","Métier","Fruit ou légume","Objet","Marque","Film ou série","Chanteur ou groupe","Plat ou aliment","Sport","Vêtement","Chose dans une chambre","Cadeau","Personnage célèbre","Mot doux","Chose qu'on emporte en vacances","Défaut","Qualité"];
const LETTRES = "ABCDEFGILMNOPRSTV";

// [question, "réponse/synonyme:points|…"] — points choisis pour le jeu, ce n'est pas un vrai sondage
const FAMILLE = [
["Citez une chose qu'on emporte à la plage","serviette/drap de bain:38|crème solaire/crème:27|maillot:16|parasol:11|lunettes:5|ballon:3"],
["Citez une excuse pour arriver en retard","transport/métro/train/rer/bus:35|réveil/panne de réveil:28|embouteillage/bouchon/circulation:22|clé:8|douche:4|chat/chien:3"],
["Citez quelque chose qu'on fait un dimanche pluvieux","film/série/télé/netflix:40|dormir/sieste:22|cuisiner/crêpe/gâteau:14|lire/lecture:11|jeu:9|ménage:4"],
["Citez un cadeau de Saint-Valentin","fleur/rose/bouquet:37|chocolat:25|bijou/bague/collier/bracelet:20|parfum:9|resto/restaurant/dîner:6|peluche:3"],
["Citez une chose qu'on perd souvent","clé:42|téléphone/portable:22|chaussette:16|télécommande:9|lunettes:7|chargeur:4"],
["Citez un animal qu'on a à la maison","chien:44|chat:36|poisson/poisson rouge:9|lapin:6|hamster:3|oiseau:2"],
["Citez un plat qu'on commande en livraison","pizza:41|sushi/japonais:24|burger/hamburger/mcdo:21|kebab/tacos:8|chinois/asiatique:4|poke:2"],
["Citez une destination pour les amoureux","Paris:28|Venise:27|Maldives:16|Rome/Italie:13|Bali:9|Santorin/Grèce:7"],
["Citez quelque chose qui réveille la nuit","bruit:30|envie de pipi/pipi/toilette:24|cauchemar/rêve:18|moustique:13|ronflement:10|soif:5"],
["Citez une chose qu'il y a dans un avion","siege:28|hublot/fenêtre:22|hôtesse/steward:18|toilette:13|pilote/commandant:12|ceinture:7"],
["Citez un métier qu'on rêve de faire enfant","pompier:30|vétérinaire:22|pilote:16|docteur/médecin:13|maîtresse/professeur/prof:11|astronaute:8"],
["Citez une chose qu'on fait avant de dormir","brosser dent/dent:34|téléphone/portable:28|lire/lecture:14|bisou/câlin:11|pipi/toilette:8|réveil/alarme:5"],
["Citez un ingrédient d'une crêpe party","nutella/chocolat/pâte à tartiner:40|sucre:23|confiture:13|beurre:10|jambon:8|fromage:6"],
["Citez une chose qui énerve en voiture","embouteillage/bouchon:38|radar:17|clignotant:16|klaxon:12|musique:9|gps:8"],
["Citez quelque chose qu'on trouve dans un sac à main","téléphone/portable:29|clé:23|portefeuille/carte/argent:20|rouge à lèvres/maquillage:14|mouchoir:9|chewing gum/bonbon:5"],
["Citez une fête de l'année","Noël:45|anniversaire:20|nouvel an:16|Pâques:9|halloween:6|Saint-Valentin:4"],
["Citez un fruit d'été","fraise:30|pêche:24|melon:18|pastèque:16|cerise:8|abricot:4"],
["Citez une raison de se disputer en couple","ménage/vaisselle/rangement:31|téléphone/portable:23|jalousie:22|retard:12|argent:8|film/série/télé:4"],
["Citez un truc qu'on fait en amoureux","restaurant/resto/dîner:30|cinéma/film:25|balade/promenade:19|voyage/week end:13|câlin:9|cuisiner:4"],
["Citez une chose de Noël","sapin:37|cadeau:29|pere Noël:14|bûche:9|neige:7|guirlande:4"]
];

const MOTS = ["avion","parapluie","girafe","croissant","tour Eiffel","mariage","vélo","ananas","sirène","bisou","canapé","pizza","phare","cœur brisé","dragon","lunettes","valise","chaussette","arc-en-ciel","hélicoptère","gâteau","escargot","pingouin","fantôme","balance","couronne","bateau","éléphant","guitare","ronfler","bague","plage","bonhomme de neige","chauve-souris","sapin","montgolfière","lit","papillon","trampoline","brosse à dents","raclette","déménagement","câlin","requin","château","avocat","juge","pilote","manche à air","moustache","cactus","fusée","pieuvre","kangourou","réveil","lampe","tracteur","sablier","ampoule","cornet de glace"];

// [gauche, droite] de la jauge
const SPECTRES = [["Pas romantique du tout","Ultra romantique"],["Très mauvais cadeau","Cadeau parfait"],["Pas sexy","Très sexy"],["Ennuyeux","Passionnant"],["Immangeable","Divin"],["Totalement inutile","Indispensable"],["Pas grave du tout","Très grave"],["Pour les enfants","Pour les adultes"],["Froid","Chaud"],["Pas drôle","Hilarant"],["Vacances ratées","Vacances de rêve"],["Film nul","Chef-d'œuvre"],["Pas gênant","La honte absolue"],["Flemme totale","Motivation maximale"],["Sous-coté","Surcoté"],["Pas cher","Hors de prix"],["Pas stressant","Panique totale"],["Rien à voir avec nous","Tellement nous"],["Rendez-vous catastrophe","Rendez-vous inoubliable"],["Petit plaisir","Grand luxe"],["Pas mignon","Trop mignon"],["Facile à pardonner","Impardonnable"]];

const CLASSE = ["Dormir|Manger|Voyager|Les câlins","Pizza|Sushi|Raclette|Burger","La mer|La montagne|La ville|La campagne","Été|Automne|Hiver|Printemps","Un massage|Un bon resto|Une grasse matinée|Un cadeau","Netflix|Musique|Réseaux sociaux|Lecture","Les bisous|Les mots doux|Les petites attentions|Le temps à deux","Japon|États-Unis|Italie|Maldives","Chocolat|Fromage|Fruits|Bonbons","Le matin|L'après-midi|La soirée|La nuit","Argent|Temps libre|Santé|Amour","Ménage|Vaisselle|Courses|Lessive","Comédie|Horreur|Romance|Action","Chien|Chat|Lapin|Poisson","Noël|Anniversaire|Nouvel An|Saint-Valentin","Famille|Amis|Études ou travail|Nous deux","Café|Thé|Jus de fruits|Cocktail","Crêpes|Glace|Gâteau au chocolat|Tiramisu","Dans le cou|Sur la bouche|Sur le front|Dans le dos","Restaurant chic|Pique-nique|Bowling|Cinéma"];

// « * » = coquin (retiré si ce ton est désactivé dans l'admin)
const JAMAIS = `fait semblant d'aimer un cadeau
menti sur mon heure d'arrivée
pleuré devant un dessin animé
chanté sous la douche comme en concert
fouillé les vieilles photos de quelqu'un
mangé le dernier morceau sans le dire
fait semblant de dormir
envoyé un message à la mauvaise personne
ri pendant un moment très sérieux
oublié un anniversaire important
piqué un vêtement à l'autre
fait semblant d'avoir vu un film
googlé les symptômes d'une maladie à 3 h du matin
parlé à un animal comme à un humain
raté un train ou un avion
cassé quelque chose sans l'avouer
été jaloux pour une bêtise
relu nos anciens messages en souriant
regardé l'autre dormir
répété une dispute dans ma tête pour la gagner
dit « je suis presque là » en étant encore chez moi
dansé seul devant le miroir
boudé sans savoir pourquoi
fait une capture d'écran pour en parler à un ami
ressorti un vêtement sale parce qu'il était joli
prétendu aimer un plat pour faire plaisir
eu peur dans le noir en étant adulte
préparé une surprise qui a complètement raté
regardé la suite d'une série sans attendre l'autre
utilisé la brosse à dents de quelqu'un d'autre
dormi avec une peluche cette année
menti sur le prix d'un achat
fait un faux sourire sur une photo de famille
eu un fou rire impossible à arrêter en cours
gardé un objet juste parce qu'il me rappelait l'autre
*rêvé de l'autre d'une façon très agréable
*envoyé un message coquin
*embrassé dans un lieu public sans pouvoir m'arrêter
*pensé à l'autre très fort pendant un cours ou au travail
*fait un suçon
*pris un bain à deux
*mis une tenue exprès pour plaire à l'autre
*fait semblant d'avoir froid pour me coller
*eu envie d'embrasser l'autre au pire moment
*failli être surpris pendant un moment câlin
*dormi sans rien sur moi à côté de l'autre
*provoqué l'autre exprès pour avoir des bisous
*annulé un programme pour rester au lit à deux`.split('\n');

const bande = (cls, t) => `<div class="bande ${cls}">${t}</div>`;
const envoi = (v) => agir({a:'rep',i:S.i,v});

const FORMATS = {
  jamais: { titre:() => "Je n'ai jamais… · sans point", texte:q => "Je n'ai jamais " + q.q + '.',
    saisie:() => bouton('Je l’ai fait 🙈','rep','fort','data-v="oui"') + bouton('Jamais 😇','rep','','data-v="non"'),
    resultat:(q,v) => `<div class="duo">${['L','M'].map(r=>`<div class="joueur ${r}"><span>${NOMS[r]}</span><b>${v(r)==='oui'?'🙈':v(r)==='non'?'😇':'—'}</b><small>${v(r)==='oui'?'Déjà fait':v(r)==='non'?'Jamais':'pas de réponse'}</small></div>`).join('')}</div>`, sansPoint:true },

  petitbac: { titre:() => 'Petit Bac', duree:75000, texte:q => 'Lettre ' + q.lettre,
    saisie:q => q.cats.map((c,k)=>`<label class="champ">${esc(c)}<input id="pb${k}" data-s="pb${S.i}_${k}" maxlength="30" autocomplete="off" placeholder="${q.lettre}…"></label>`).join('') + bouton('J’ai fini','f','fort','data-f="fini"'),
    clic:() => FORMATS.petitbac.envoyer(),
    envoyer:() => envoi(S.q.cats.map((_,k)=>(saisie['pb'+S.i+'_'+k]||'').trim())),
    bonne:(q,m) => !!m && norme(m).startsWith(q.lettre.toLowerCase()),
    corriger(q,R,pts){ S.non={}; S.valide={}; FORMATS.petitbac.calcul(q,R,pts) },
    calcul(q,R,pts){ for(const r of ['L','M']){ pts[r]=0; q.cats.forEach((_,k)=>{ const a=R[r]&&R[r].v[k], b=R[autre(r)]&&R[autre(r)].v[k];
          if(FORMATS.petitbac.bonne(q,a) && !S.non[r+k]) pts[r]+= b&&norme(a)===norme(b) ? 15 : 25 }) } },
    resultat:(q) => q.cats.map((c,k)=>`<div class="carte"><p class="doux">${esc(c)}</p>${['L','M'].map(r=>{ const m=(S.rep[r]&&S.rep[r].v[k])||'', ok=FORMATS.petitbac.bonne(q,m)&&!S.non[r+k];
        return `<p class="ligne"><span><b>${NOMS[r]}</b> : ${esc(m||'—')} ${ok?'✅':'❌'}</span>${r!==moi&&FORMATS.petitbac.bonne(q,m)&&!S.valide[moi]?bouton(S.non[r+k]?'Accepter':'Refuser','f','mini',`data-f="non" data-v="${r+k}"`):''}</p>` }).join('')}</div>`).join('')
        + (S.valide[moi]?(FORMATS.petitbac.attend()?`<p class="doux">En attente de ${NOMS[autre(moi)]}…</p>`:''):bouton('Je valide les réponses','f','fort','data-f="valide"')),
    attend:() => !(S.valide&&S.valide.L&&S.valide.M),
    clicRes(f,v){ agir({a:'f',i:S.i,f,v}) },
    message(m){ if(S.etape!=='resultat'||S.valide[m.r]) return;
      if(m.f==='non'&&m.v[0]!==m.r) S.non[m.v]=!S.non[m.v];
      else if(m.f==='valide') S.valide[m.r]=true; else return;
      const avant={...S.res.pts}; FORMATS.petitbac.calcul(S.q,S.rep,S.res.pts);
      for(const r of ['L','M']) S.scores[r]+=S.res.pts[r]-avant[r] } },

  famille: { titre:() => 'Une famille en or · 3 réponses', duree:45000, texte:q => q.q,
    saisie:() => [0,1,2].map(k=>`<input id="fa${k}" data-s="fa${S.i}_${k}" maxlength="30" autocomplete="off" placeholder="Réponse ${k+1}">`).join('') + bouton('Valider','f','fort','data-f="fini"'),
    clic:() => FORMATS.famille.envoyer(),
    envoyer:() => envoi([0,1,2].map(k=>(saisie['fa'+S.i+'_'+k]||'').trim())),
    liste:q => q.r.split('|').map(x=>{ const [noms,p]=x.split(':'); return {noms:noms.split('/'),p:+p} }),
    trouve(q,m){ const n=' '+norme(m||'')+' '; if(n.trim().length<3) return -1;
      return FORMATS.famille.liste(q).findIndex(x=>x.noms.some(a=>{ const b=norme(a); return n.includes(' '+b+' ') || n.trim()===b })) },
    corriger(q,R,pts){ for(const r of ['L','M']){ const t=new Set(((R[r]&&R[r].v)||[]).map(m=>FORMATS.famille.trouve(q,m)).filter(i=>i>=0)); t.forEach(i=>pts[r]+=FORMATS.famille.liste(q)[i].p); pts[r]=Math.min(100,Math.round(pts[r]*1.2)) } },
    resultat(q){ const f=FORMATS.famille, qui=i=>['L','M'].filter(r=>((S.rep[r]&&S.rep[r].v)||[]).some(m=>f.trouve(q,m)===i));
      return `<div class="tableau">${f.liste(q).map((x,i)=>`<p style="animation-delay:${(5-i)*.25}s" class="${qui(i).length?'trouve':''}"><span>${i+1}. ${esc(x.noms[0])}</span><span>${qui(i).map(r=>`<i class="pion ${r}">${r==='L'?'Lu':'Ma'}</i>`).join('')}<b>${x.p}</b></span></p>`).join('')}</div>`
        + ['L','M'].map(r=>`<p class="doux">${NOMS[r]} : ${((S.rep[r]&&S.rep[r].v)||[]).filter(Boolean).map(esc).join(', ')||'aucune réponse'}</p>`).join('') } },

  quitte: { titre:q => 'Quitte ou double · ' + q.th, texte:q => S.phase==='mise' ? 'Combien mises-tu sur ce thème : ' + q.th + ' ?' : q.q, phase:'mise',
    avant:() => { if(S.mises[moi]!==undefined) return `<p class="doux">Mise enregistrée : ${S.mises[moi]}. ${NOMS[autre(moi)]} réfléchit…</p>`;
      return [['Prudent',50],['Confiant',100],['Quitte ou double',150]].map(([n,m])=>bouton(`${n} · gagne ou perds ${m}`,'f',m===150?'fort':'',`data-f="mise" data-v="${m}"`)).join('') },
    clic:(f,v) => agir({a:'f',i:S.i,f,v:+v}),
    message(m){ if(m.f!=='mise'||S.phase!=='mise'||S.mises[m.r]!==undefined) return; S.mises[m.r]=m.v; if(S.mises.L!==undefined&&S.mises.M!==undefined) lancer() },
    saisie:q => q.o.map(o=>bouton(esc(o),'rep','',`data-v="${esc(o)}"`)).join(''),
    corriger(q,R,pts){ for(const r of ['L','M']){ const m=S.mises[r]||0; pts[r]= R[r]&&R[r].v===q.bon ? m : -Math.min(m,S.scores[r]) } },
    resultat:(q,v) => q.o.map(o=>bouton(esc(o),'rien',o===q.bon?'bon':'','disabled')).join('') + `<div class="carte">${['L','M'].map(r=>`<p>${NOMS[r]} (mise ${S.mises[r]}) : ${v(r)?esc(v(r)):'pas de réponse'} ${v(r)===q.bon?'✅':'❌'}</p>`).join('')}</div>` },

  dessin: { titre:q => 'Dessine-moi ça · ' + NOMS[q.de] + ' dessine', duree:90000, texte:q => moi===q.de ? 'Dessine : ' + q.mot : 'Qu’est-ce que ' + NOMS[q.de] + ' dessine ?',
    saisie:q => `<div id="toile-ici"></div>` + (moi===q.de
        ? `<div class="deux">${bouton('Effacer','f','','data-f="efface"')}${bouton('Trouvé !','f','fort','data-f="trouve"')}</div>`
        : `<input id="dv" data-s="dv${S.i}" maxlength="40" autocomplete="off" placeholder="Ta proposition">${bouton('Proposer','f','fort','data-f="devine"')}`)
        + (S.essais.length?`<p class="doux">Essais : ${S.essais.map(esc).join(', ')}</p>`:''),
    clic(f){ if(f==='efface') effacerDessin(); else if(f==='devine'){ const t=(saisie['dv'+S.i]||'').trim(); if(t){ saisie['dv'+S.i]=''; agir({a:'f',i:S.i,f,v:t}) } } else agir({a:'f',i:S.i,f}) },
    message(m){ if(S.etape!=='question') return; const q=S.q;
      const juste = m.f==='trouve'&&m.r===q.de || m.f==='devine'&&m.r!==q.de&&norme(m.v).replace(/ /g,'')===norme(q.mot).replace(/ /g,'');
      if(juste){ S.trouve=true; corriger() } else if(m.f==='devine'&&m.r!==q.de) S.essais=[...S.essais,m.v].slice(-8) },
    corriger(q,R,pts){ if(S.trouve){ pts[autre(q.de)]=80+Math.round(20*Math.max(0,S.fin-Date.now())/90000) } },
    resultat:q => `<p class="centre">${S.trouve?'Trouvé 🎉':'Pas trouvé…'} C’était : <b>${esc(q.mot)}</b></p><div id="toile-ici"></div>` },

  jauge: { titre:q => 'La jauge · ' + NOMS[q.de] + ' donne l’indice', phase:'indice', texte:q => S.phase==='indice' ? (moi===q.de?'Donne un exemple qui tombe pile sur la cible':NOMS[q.de]+' cherche un exemple…') : 'Indice : « ' + S.indice + ' »',
    ligne:(q,cible,pos) => `<div class="jauge"><div class="bouts"><span>${esc(q.s[0])}</span><span>${esc(q.s[1])}</span></div><div class="rail">${cible!==null?`<i class="zone" style="left:${cible}%">🎯</i>`:''}${pos!==null?`<i class="curseur" id="curseur" style="left:${pos}%"></i>`:''}</div></div>`,
    avant:q => FORMATS.jauge.ligne(q, moi===q.de?q.cible:null, null) + (moi===q.de?`<input id="ind" data-s="ind${S.i}" maxlength="80" placeholder="Ton exemple">${bouton('Envoyer l’indice','f','fort','data-f="indice"')}`:''),
    saisie:q => moi===q.de ? FORMATS.jauge.ligne(q,q.cible,null)+`<p class="doux">${NOMS[autre(moi)]} place le curseur…</p>`
      : FORMATS.jauge.ligne(q,null,+(saisie['jg'+S.i]||50)) + `<input type="range" id="jg" data-s="jg${S.i}" min="0" max="100" value="50">${bouton('Valider ma position','f','fort','data-f="place"')}`,
    clic(f){ if(f==='indice'){ const t=(saisie['ind'+S.i]||'').trim(); if(t) agir({a:'f',i:S.i,f,v:t}) } else envoi(+(saisie['jg'+S.i]||50)) },
    message(m){ if(m.f==='indice'&&S.phase==='indice'&&m.r===S.q.de){ S.indice=m.v; lancer() } },
    seul:true,
    corriger(q,R,pts){ const g=R[autre(q.de)]; if(!g) return; const e=Math.abs(g.v-q.cible), p=e<=5?100:e<=12?70:e<=22?40:0; pts[autre(q.de)]=p },
    resultat:(q,v) => FORMATS.jauge.ligne(q,q.cible,v(autre(q.de))) + `<p class="centre">${v(autre(q.de))===null?'Pas de réponse':'Écart : '+Math.abs(v(autre(q.de))-q.cible)+' sur 100'}</p>` },

  classe: { titre:q => 'Classe-les · les goûts de ' + NOMS[q.de], texte:q => S.etape==='resultat' ? 'Le classement' : moi===q.de ? 'Classe de ton préféré au moins aimé' : 'Devine le classement de ' + NOMS[q.de],
    saisie(q){ const c=saisie['cl'+S.i]||[];
      return q.o.map((o,k)=>bouton((c.includes(k)?`<i class="rang">${c.indexOf(k)+1}</i> `:'')+esc(o),'f',c.includes(k)?'choisi':'',`data-f="rang" data-v="${k}"`)).join('') + `<div class="deux">${bouton('Recommencer','f','','data-f="raz"')}${bouton('Valider','f','fort',`data-f="ok"${c.length<4?' disabled':''}`)}</div>` },
    clic(f,v){ const k='cl'+S.i, c=saisie[k]||[]; if(f==='rang'){ if(!c.includes(+v)) saisie[k]=[...c,+v] } else if(f==='raz') saisie[k]=[]; else if(c.length===4) envoi(c) },
    corriger(q,R,pts){ const a=R[q.de], b=R[autre(q.de)]; if(!a||!b) return; const n=a.v.filter((x,i)=>b.v[i]===x).length; pts[autre(q.de)]=n*25 },
    resultat:(q) => `<div class="duo">${[q.de,autre(q.de)].map(r=>`<div class="joueur ${r}"><span>${r===q.de?'Le vrai classement de '+NOMS[r]:'Deviné par '+NOMS[r]}</span>${S.rep[r]?S.rep[r].v.map((k,i)=>`<p>${i+1}. ${esc(q.o[k])} ${r!==q.de&&S.rep[q.de]?(S.rep[q.de].v[i]===k?'✅':''):''}</p>`).join(''):'<p>—</p>'}</div>`).join('')}</div>` }
};

// Les questions de ces formats pour une partie (appelé par le téléphone arbitre)
function manches(L, tons){
  const prendre=(k,liste,n)=>tirer(k,liste.map((x,i)=>({id:k+i,x})),n).map(o=>o.x);
  // Les rôles alternent, et celui qui commence est tiré au sort
  const debut=Math.random()<.5?0:1, alterne=i=>(i+debut)%2?'M':'L';
  const jamais=JAMAIS.filter(t=>tons.includes('coquin')||t[0]!=='*').map(t=>t.replace(/^\*/,''));
  const lettres=melange([...LETTRES]);
  return [
    prendre('jamais',jamais,L.jnj).map(q=>({type:'jamais',q})),
    Array.from({length:L.pb},(_,i)=>({type:'petitbac',lettre:lettres[i],cats:melange(CATS).slice(0,4)})),
    prendre('famille',FAMILLE,L.fam).map(([q,r])=>({type:'famille',q,r})),
    tirer('quitte',CULTURE.map((q,i)=>({id:'q'+i,q})).filter(x=>x.q[0]===3),L.qod).map(({q})=>({type:'quitte',th:q[1],q:q[2],o:melange(q.slice(3)),bon:q[3]})),
    prendre('dessin',MOTS,L.des).map((mot,i)=>({type:'dessin',mot,de:alterne(i)})),
    prendre('jauge',SPECTRES,L.jau).map((s,i)=>({type:'jauge',s,de:alterne(i),cible:5+Math.random()*90|0})),
    prendre('classe',CLASSE,L.cla).map((o,i)=>({type:'classe',o:o.split('|'),de:alterne(i+1)}))
  ];
}

/* ---------- Dessin : les traits passent directement d'un téléphone à l'autre ---------- */
const dessins={}; let toile=null, trait=null, aEnvoyer=false;
const feuille = () => dessins[S.i] || (dessins[S.i]={v:0,t:[]});
function tracer(){
  if(!toile||!S||!S.q) return; const c=toile.getContext('2d'); c.clearRect(0,0,600,600); c.lineWidth=7; c.lineCap=c.lineJoin='round'; c.strokeStyle='#3d2530';
  for(const t of feuille().t){ c.beginPath(); c.moveTo(t[0],t[1]); for(let k=0;k<t.length;k+=2) c.lineTo(t[k],t[k+1]); c.stroke() }
}
function poserToile(){
  const ici=document.getElementById('toile-ici'); if(!ici) return;
  if(!toile){
    toile=document.createElement('canvas'); toile.width=toile.height=600; toile.id='toile';
    const xy=e=>{ const r=toile.getBoundingClientRect(); return [Math.round((e.clientX-r.left)*600/r.width),Math.round((e.clientY-r.top)*600/r.height)] };
    toile.onpointerdown=e=>{ if(!S||S.etape!=='question'||S.q.de!==moi) return; toile.setPointerCapture(e.pointerId); trait=xy(e); feuille().t.push(trait); tracer() };
    toile.onpointermove=e=>{ if(!trait) return; const p=xy(e); if(Math.hypot(p[0]-trait[trait.length-2],p[1]-trait[trait.length-1])<5) return; trait.push(...p); feuille().v++; aEnvoyer=true; tracer() };
    toile.onpointerup=toile.onpointercancel=()=>{ if(trait){ trait=null; feuille().v++; aEnvoyer=true } };
  }
  ici.appendChild(toile); tracer();
}
function effacerDessin(){ const f=feuille(); f.t=[]; f.v++; aEnvoyer=true; tracer() }
function recevoirDessin(m){ const f=dessins[m.i]; if(f&&f.v>=m.v) return; dessins[m.i]={v:m.v,t:m.t}; if(S&&S.i===m.i) tracer() }
let tics=0;
setInterval(()=>{ if(!S||!S.q||S.q.type!=='dessin'||S.q.de!==moi) return; if(!aEnvoyer&&++tics%6) return; aEnvoyer=false; const f=feuille(); envoyer(hote?'/i':'/h',{a:'dessin',i:S.i,v:f.v,t:f.t}) },500);
