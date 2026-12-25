'use strict';
// Films en emojis, vrai ou faux, photo à deviner, bilan de couple, choix des manches.

// [emojis, titre, autres réponses acceptées…]
const EMOJIS = [["🚢🧊💔","Titanic"],["🦁👑","Le Roi lion"],["🕷️🧑","Spider-Man","Spiderman"],["❄️👭⛄","La Reine des neiges","Frozen"],["🐀👨‍🍳🇫🇷","Ratatouille"],["🦖🏞️","Jurassic Park"],["👻🚫","SOS Fantômes","Ghostbusters"],["🧙‍♂️💍🌋","Le Seigneur des anneaux"],["⚡👓🧹","Harry Potter"],["🐠🔍🌊","Le Monde de Nemo","Nemo"],["🎈🏠👴","Là-haut","La haut"],["🤖🌱🗑️","Wall-E","WallE"],["🦈🏖️","Les Dents de la mer"],["👽🚲🌕","E.T.","ET","E.T. l'extraterrestre"],["🚗⏰⚡","Retour vers le futur"],["🧸🤠🚀","Toy Story"],["🐼🥋","Kung Fu Panda"],["👹🧅👸","Shrek"],["🌌⚔️👨‍👦","Star Wars","La Guerre des étoiles"],["🍫🏭🎫","Charlie et la chocolaterie"],["🐒🏙️✈️","King Kong"],["🕶️💊💻","Matrix"],["🥊🇺🇸🏃","Rocky"],["🏎️⚡🏁","Cars"],["🧞‍♂️🪔🐒","Aladdin"],["🧜‍♀️🦀🐚","La Petite Sirène"],["🌹👹📚","La Belle et la Bête"],["💤🌀🏙️","Inception"],["🚀🌽⏳","Interstellar"],["🏝️🏐🧔","Seul au monde"],["🍝🐶💕","La Belle et le Clochard"],["🐘🎪👂","Dumbo"],["🦸‍♂️👨‍👩‍👧‍👦","Les Indestructibles"],["😀😢😡🧠","Vice-versa","Vice versa"],["🎸💀🌼","Coco"],["👨‍🦽🤝🚗","Intouchables"],["🍟🏘️📮","Bienvenue chez les Ch'tis"],["💇‍♀️🗼🦎","Raiponce"],["🐭🏰🎆","Fantasia","Disney"],["🦊🐰👮","Zootopie"],["🌊🛶🐓","Vaiana","Moana"],["🧊🐿️🌰","L'Âge de glace","Age de glace"],["👠🎃🕛","Cendrillon"],["🍎👸⛏️","Blanche-Neige"],["🐊⏰🧚","Peter Pan"],["🎩🐇⏱️","Alice au pays des merveilles"],["🦍🌿🧗","Tarzan"],["🐝🎬","Bee Movie","Drôle d'abeille"],["💃🕺🌃🎹","La La Land"],["⛵☠️💰","Pirates des Caraïbes"],["🦇🌃🃏","Batman","The Dark Knight"],["👩‍🚀🛰️🌍","Gravity"],["🔪🚿🏨","Psychose"],["🤡🎈🌧️","Ça","It"],["🏃‍♂️🍫🪑","Forrest Gump"],["🐺🌕🧛","Twilight"]];

// [affirmation, vrai ?, explication]
const VF = [["Les pieuvres ont trois cœurs.",true,"Deux pour les branchies, un pour le reste du corps."],["La Grande Muraille de Chine se voit à l'œil nu depuis la Lune.",false,"Elle est bien trop étroite."],["Les autruches enfouissent leur tête dans le sable.",false,"C'est une légende."],["Le miel peut se conserver des années sans pourrir.",true,"Sa faible teneur en eau empêche les microbes."],["Les chauves-souris sont aveugles.",false,"Elles voient, et utilisent aussi l'écholocation."],["La banane est, en botanique, une baie.",true,"Alors que la fraise n'en est pas une."],["Le mont Everest est le plus haut sommet au-dessus du niveau de la mer.",true,"Environ 8 849 m."],["Les poissons rouges ont une mémoire de trois secondes.",false,"Ils retiennent des choses pendant des mois."],["Les éclairs ne frappent jamais deux fois au même endroit.",false,"La tour Eiffel est frappée plusieurs fois par an."],["Il y a plus d'étoiles dans l'Univers que de grains de sable sur les plages de la Terre.",true,"D'après les estimations des astronomes."],["Vénus est la planète la plus chaude du système solaire.",true,"Son effet de serre est extrême."],["Le Soleil est une étoile.",true,"Une étoile de taille moyenne."],["L'Australie est plus large que la Lune.",true,"Environ 4 000 km contre 3 474 km de diamètre."],["Les humains n'utilisent que 10 % de leur cerveau.",false,"Toutes les zones servent."],["Une girafe a plus de vertèbres cervicales qu'un humain.",false,"Sept, comme nous."],["La capitale de l'Australie est Sydney.",false,"C'est Canberra."],["Les koalas ont des empreintes digitales proches des nôtres.",true,"Elles se confondent presque."],["La tour Eiffel grandit un peu en été.",true,"Le métal se dilate avec la chaleur."],["Napoléon était exceptionnellement petit pour son époque.",false,"Il était dans la moyenne."],["Un jour sur Vénus dure plus longtemps qu'une année sur Vénus.",true,"Elle tourne très lentement sur elle-même."],["La France partage sa plus longue frontière terrestre avec le Brésil.",true,"Grâce à la Guyane."],["Les carottes ont toujours été orange.",false,"Les premières cultivées étaient violettes ou jaunes."],["Le verre est fabriqué principalement à partir de sable.",true,"De la silice fondue."],["Les requins existaient avant les arbres.",true,"D'après les fossiles."],["On perd la plus grande partie de sa chaleur par la tête.",false,"Elle en perd à peu près selon sa surface."],["Cléopâtre a vécu plus près de nos premiers pas sur la Lune que de la construction de la grande pyramide.",true,"Environ 2 000 ans contre 2 500."],["Le cœur d'une crevette se trouve dans sa tête.",true,"Dans le céphalothorax."],["Les vaches ont quatre estomacs.",false,"Un seul estomac en quatre compartiments."],["Une année-lumière mesure une durée.",false,"C'est une distance."],["L'eau chaude peut parfois geler plus vite que l'eau froide.",true,"C'est l'effet Mpemba, observé dans certaines conditions."],["Le drapeau de la Suisse est carré.",true,"Comme celui du Vatican."],["Les abeilles meurent après avoir piqué un humain.",true,"Chez l'abeille domestique, le dard reste planté."],["Le désert le plus grand du monde est le Sahara.",false,"C'est l'Antarctique, désert froid."],["Les dauphins dorment avec une moitié du cerveau à la fois.",true,"L'autre reste éveillée."],["Un bébé naît avec plus d'os qu'un adulte.",true,"Certains se soudent en grandissant."],["La Vendée Globe se court en équipage.",false,"En solitaire, sans escale et sans assistance."],["Le Nutella a été inventé en Italie.",true,"Par la société Ferrero."],["Les flamants naissent roses.",false,"Ils naissent gris, leur nourriture les colore."],["Il existe plus de pyramides au Soudan qu'en Égypte.",true,"Elles sont plus petites."],["La langue a des zones séparées pour chaque goût.",false,"Toute la langue perçoit les saveurs."]];

Object.assign(FORMATS, {
  emoji: { titre:() => 'Film en emojis · le premier qui trouve', duree:45000, texte:q => q.e,
    saisie:() => `<input id="em" data-s="em${S.i}" maxlength="50" autocomplete="off" placeholder="Le titre du film">${bouton('Proposer','f','fort','data-f="devine"')}${S.rates[moi]?`<p class="doux">Raté ${S.rates[moi]} fois, essaie encore</p>`:''}`,
    clic(f){ const t=(saisie['em'+S.i]||'').trim(); if(t){ saisie['em'+S.i]=''; agir({a:'f',i:S.i,f,v:t}) } },
    juste:(q,t) => q.ok.some(o=>norme(o).replace(/ /g,'')===norme(t).replace(/ /g,'')),
    message(m){ if(S.etape!=='question'||m.f!=='devine') return; if(FORMATS.emoji.juste(S.q,m.v)){ S.gagnant=m.r; corriger() } else S.rates={...S.rates,[m.r]:(S.rates[m.r]||0)+1} },
    corriger(q,R,pts){ if(S.gagnant) pts[S.gagnant]=80+Math.round(20*Math.max(0,S.fin-Date.now())/45000) },
    resultat:q => `<p class="centre">C’était : <b>${esc(q.ok[0])}</b></p><p class="centre">${S.gagnant?NOMS[S.gagnant]+' a trouvé le premier 🎉':'Personne n’a trouvé…'}</p>` },

  vraifaux: { titre:() => 'Vrai ou faux', duree:20000, texte:q => q.q,
    saisie:() => bouton('✔️ Vrai','rep','','data-v="vrai"') + bouton('✖️ Faux','rep','','data-v="faux"'),
    corriger(q,R,pts){ for(const r of ['L','M']) if(R[r]&&R[r].v===q.bon) pts[r]=60+Math.round(20*Math.max(0,R[r].reste||0)/20000) },
    resultat:(q,v) => `<div class="reveal"><p class="vraie">${q.bon==='vrai'?'VRAI':'FAUX'}</p><p>${esc(q.expl)}</p></div><div class="duo">${['L','M'].map(r=>`<div class="joueur ${r} ${v(r)===q.bon?'gagne':''}"><span>${NOMS[r]}</span><b>${v(r)||'—'}</b></div>`).join('')}</div>` },

  photo: { titre:q => 'Devine la photo · ' + NOMS[autre(q.de)] + ' devine', duree:30000, phase:'envoi', seul:true,
    texte:q => moi===q.de ? 'Ta photo : ' + NOMS[autre(moi)] + ' cherche le souvenir' : 'Quel est ce souvenir ?',
    avant:() => `<p class="doux">La photo arrive…</p>`,
    saisie:q => `<div id="photo-ici"></div>` + (moi===q.de ? `<p class="doux">Plus c’est trouvé vite, plus ça rapporte.</p>` : `<input id="ph" data-s="ph${S.i}" maxlength="60" autocomplete="off" placeholder="Ta réponse">${bouton('Valider','f','fort','data-f="devine"')}`),
    clic(){ const t=(saisie['ph'+S.i]||'').trim(); if(t) envoi(t) },
    clicRes(f,v){ agir({a:'f',i:S.i,f,v}) },
    message(m){ if(m.f==='vue'&&S.phase==='envoi'&&m.r!==S.q.de) lancer();
      else if(m.f==='juge'&&S.etape==='resultat'&&m.r===S.q.de&&S.juge===null){ S.juge=m.v==='1'; if(S.juge){ const d=autre(S.q.de), a=S.rep[d], p=a?40+Math.round(60*Math.max(0,a.reste)/30000):0; S.res.pts[d]=p; S.scores[d]+=p } } },
    attend:() => S.juge===null && !!S.rep[autre(S.q.de)],
    resultat(q,v){ const d=autre(q.de), rep=v(d);
      return `<div id="photo-ici"></div><div class="carte"><p><b>La légende de ${NOMS[q.de]} :</b> ${esc(S.legende||'…')}</p><p>${NOMS[d]} a répondu : ${rep===null?'rien':esc(rep)} ${S.juge===true?'✅':S.juge===false||rep===null?'❌':''}</p></div>`
        + (rep!==null&&S.juge===null ? (moi===q.de ? `<div class="deux">${bouton('C’est juste','f','bon','data-f="juge" data-v="1"')}${bouton('Raté','f','faux','data-f="juge" data-v="0"')}</div>` : `<p class="doux">${NOMS[q.de]} décide…</p>`) : '') } }
});

/* ---------- Photos : gardées sur le téléphone, envoyées chiffrées seulement pendant la partie ---------- */
const recues={}; let cadre=null;
const mesPhotos = () => lire('photos',[]);
const imageDe = q => q.de===moi ? mesPhotos()[q.n] : recues[S.i];
function poserPhoto(){
  const ici=document.getElementById('photo-ici'); if(!ici||!S||!S.q) return; const p=imageDe(S.q); if(!p) return;
  if(!cadre){ cadre=document.createElement('div'); cadre.id='cadre'; cadre.appendChild(document.createElement('img')) }
  const img=cadre.firstChild; if(img.src!==p.img) img.src=p.img;
  img.style.transformOrigin=S.q.x+'% '+S.q.y+'%'; ici.appendChild(cadre); zoomer();
}
function zoomer(){
  if(!cadre||!S||!S.q||S.q.type!=='photo') return;
  const fini=S.etape!=='question'||S.q.de===moi, p=fini?1:Math.min(1,(Date.now()-debutLocal.t)/debutLocal.d);
  cadre.firstChild.style.transform='scale('+(1+7*Math.pow(1-p,2))+')';
}
function recevoirPhoto(m){ const neuve=!recues[m.i]; recues[m.i]={img:m.img}; if(S&&S.i===m.i){ if(S.phase==='envoi') agir({a:'f',i:m.i,f:'vue'}); if(neuve) poserPhoto() } }
function envoyerPhoto(){
  if(!S||!S.q||S.q.type!=='photo'||S.q.de!==moi) return;
  const p=mesPhotos()[S.q.n]; if(!p) return;
  // La légende part seulement quand la réponse est donnée
  if(S.etape==='resultat'&&!S.legende) return agir({a:'legende',i:S.i,v:p.legende});
  if(S.etape==='question'&&S.phase==='envoi') envoyer(hote?'/i':'/h',{a:'photo',r:moi,i:S.i,img:p.img});
}
setInterval(envoyerPhoto,1500);
setInterval(zoomer,100);
function ajouterPhoto(fichier,legende,fin){
  const url=URL.createObjectURL(fichier), im=new Image();
  im.onload=()=>{ const k=Math.min(1,600/Math.max(im.width,im.height)), c=document.createElement('canvas'); c.width=im.width*k; c.height=im.height*k; c.getContext('2d').drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(url);
    const liste=[...mesPhotos(),{img:c.toDataURL('image/jpeg',.65),legende}]; try{ localStorage.setItem('lr_photos',JSON.stringify(liste)); fin('') }catch{ fin('Plus de place : supprime une photo.') } };
  im.onerror=()=>fin('Image illisible, essaie une autre photo.'); im.src=url;
}
function ecranPhotos(){
  return `<h2>Mes photos souvenirs</h2><p class="doux">Elles restent sur ce téléphone. ${NOMS[autre(moi)]} les découvrira zoomées pendant la partie.</p>
  <div class="carte"><input id="fichier" type="file" accept="image/*"><input id="leg" data-s="leg" maxlength="80" placeholder="La légende : quel souvenir ?">${bouton('Ajouter la photo','photo-ajout','fort')}<p class="doux">${esc(erreur)}</p></div>
  ${mesPhotos().map((p,k)=>`<div class="carte"><img class="vignette" src="${p.img}" alt=""><p class="centre">${esc(p.legende)}</p>${bouton('Supprimer','photo-suppr','mini',`data-v="${k}"`)}</div>`).join('')}${bouton('Retour','accueil')}`;
}

/* ---------- Choix des manches ---------- */
const MANCHES={couple:'Tu connais l’autre ?',culture:'Culture générale',duel:'Duel droit contre aéro',estim:'Estimations',vraifaux:'Vrai ou faux',emoji:'Films en emojis',petitbac:'Petit Bac',famille:'Une famille en or',quitte:'Quitte ou double',dessin:'Dessine-moi ça',photo:'Devine la photo',jauge:'La jauge',classe:'Classe-les',qui:'Qui de nous deux ?',pref:'Tu préfères ?',jamais:'Je n’ai jamais'};
const sans = () => lire('sans',[]);
function ecranManches(){
  return `<h2>Choisir les manches</h2><p class="doux">Touche pour retirer ou remettre. Le choix de celui qui crée la partie compte.</p>
  ${Object.entries(MANCHES).map(([k,t])=>bouton((sans().includes(k)?'':'✓ ')+t,'manche',sans().includes(k)?'':'choisi',`data-v="${k}"`)).join('')}<p class="doux">${esc(erreur)}</p>${bouton('C’est bon','accueil','fort')}`;
}

/* ---------- Questions de ces manches ---------- */
function extras(L){
  const pris=(k,liste,n)=>tirer(k,liste.map((x,i)=>({id:k+i,x})),n).map(o=>o.x);
  const photos=['L','M'].flatMap(r=>melange([...Array(S.nbPhotos[r]||0).keys()]).slice(0,L.ph/2).map(n=>({type:'photo',de:r,n,x:20+Math.random()*60|0,y:20+Math.random()*60|0})));
  return [
    pris('emoji',EMOJIS,L.emo).map(([e,...ok])=>({type:'emoji',e,ok})),
    pris('vf',VF,L.vf).map(([q,v,expl])=>({type:'vraifaux',q,bon:v?'vrai':'faux',expl})),
    melange(photos)
  ];
}

/* ---------- Bilan de couple ---------- */
function noter(){
  const q=S.q,R=S.rep,b=S.bilan; const ajoute=(ok,sur)=>{ b.ok+=ok; b.sur+=sur };
  if((q.type==='qui'||q.type==='pref'||q.type==='jamais')&&R.L&&R.M){ const pareil=R.L.v===R.M.v; ajoute(pareil?1:0,1);
    if(pareil&&q.type!=='jamais') b.accords.push(q.type==='pref'?'Vous préférez tous les deux : '+R.L.v:NOMS[R.L.v]+' '+q.q) }
  else if(q.type==='couple'&&q.o) for(const r of ['L','M']){ if(R[r]) ajoute(R[r].v===S.secrets[autre(r)][q.id]?1:0,1) }
  else if(q.type==='classe'&&R.L&&R.M) ajoute(R.L.v.filter((x,i)=>R.M.v[i]===x).length,4);
  else if(q.type==='jauge'&&R[autre(q.de)]) ajoute(Math.abs(R[autre(q.de)].v-q.cible)<=22?1:0,1);
}
function ecranBilan(){
  const b=S.bilan; if(!b||!b.sur) return '';
  const p=Math.round(100*b.ok/b.sur), mot=p>=75?'Vous vous connaissez par cœur ♥':p>=50?'Belle complicité !':p>=25?'Encore des choses à découvrir':'Il va falloir refaire une partie…';
  return `<div class="reveal"><p class="etiquette">Votre complicité</p><p class="vraie">${p} %</p><p>${mot}</p></div>${b.accords.length?`<div class="carte"><p class="centre"><b>Vos plus beaux accords</b></p>${melange(b.accords).slice(0,5).map(a=>`<p>♥ ${esc(a)}</p>`).join('')}</div>`:''}`;
}

/* ---------- Avant ou après ? ---------- */
const DATES=[["Le sacre de Charlemagne",800],["La conquête de l’Angleterre par Guillaume le Conquérant",1066],["La découverte de l’Amérique par Christophe Colomb",1492],["La bataille de Marignan",1515],["La mort de Louis XIV",1715],["La prise de la Bastille",1789],["Le sacre de Napoléon",1804],["L’inauguration de la tour Eiffel",1889],["Le premier vol des frères Wright",1903],["La traversée de la Manche en avion par Blériot",1909],["Le naufrage du Titanic",1912],["Le début de la Première Guerre mondiale",1914],["Les Jeux olympiques de Paris d’avant 2024",1924],["La traversée de l’Atlantique par Lindbergh",1927],["Le droit de vote des femmes en France",1944],["Le lancement de Spoutnik",1957],["Le premier pas sur la Lune",1969],["Les premiers vols commerciaux du Concorde",1976],["Le premier film Star Wars",1977],["L’abolition de la peine de mort en France",1981],["La chute du mur de Berlin",1989],["Le premier SMS",1992],["L’ouverture du tunnel sous la Manche",1994],["La sortie du film Titanic",1997],["La France championne du monde de football pour la première fois",1998],["Les premiers billets en euros",2002],["La création de Facebook",2004],["La création de YouTube",2005],["La présentation du premier iPhone",2007],["La sortie de La Reine des neiges",2013],["La sortie de la Nintendo Switch",2017]];
MANCHES.ordre='Avant ou après ?';
FORMATS.ordre={ titre:() => 'Avant ou après ?', texte:() => S.etape==='resultat' ? 'Le bon ordre' : 'Du plus ancien au plus récent',
  saisie(q){ const c=saisie['or'+S.i]||[];
    return q.o.map((e,k)=>bouton((c.includes(k)?`<i class="rang">${c.indexOf(k)+1}</i> `:'')+esc(e[0]),'f',c.includes(k)?'choisi':'',`data-f="rang" data-v="${k}"`)).join('') + `<div class="deux">${bouton('Recommencer','f','','data-f="raz"')}${bouton('Valider','f','fort',`data-f="ok"${c.length<4?' disabled':''}`)}</div>` },
  clic(f,v){ const k='or'+S.i, c=saisie[k]||[]; if(f==='rang'){ if(!c.includes(+v)) saisie[k]=[...c,+v] } else if(f==='raz') saisie[k]=[]; else if(c.length===4) envoi(c) },
  bon:q => q.o.map((_,k)=>k).sort((a,b)=>q.o[a][1]-q.o[b][1]),
  corriger(q,R,pts){ const bon=FORMATS.ordre.bon(q); for(const r of ['L','M']) if(R[r]) pts[r]=25*R[r].v.filter((x,i)=>bon[i]===x).length },
  resultat(q,v){ const bon=FORMATS.ordre.bon(q);
    return `<div class="carte">${bon.map(k=>`<p><b>${q.o[k][1]}</b> · ${esc(q.o[k][0])}</p>`).join('')}</div><div class="duo">${['L','M'].map(r=>`<div class="joueur ${r}"><span>${NOMS[r]}</span><b>${v(r)?v(r).filter((x,i)=>bon[i]===x).length:0} sur 4 bien placés</b></div>`).join('')}</div>` } };
function ordres(n){
  return Array.from({length:n},()=>{ const o=[]; for(const e of melange([...DATES])){ if(!o.some(x=>x[1]===e[1])) o.push(e); if(o.length===4) break } return {type:'ordre',o} });
}

/* ---------- Historique des soirées (gardé sur chaque téléphone) ---------- */
const histo = () => lire('histo',[]);
function noterSoiree(){
  if(!S.pid||histo().some(h=>h.id===S.pid)) return;
  ecrire('histo',[...histo(),{id:S.pid,L:S.scores.L,M:S.scores.M}]);
}
let razDemande=false;
function ecranHisto(){
  const h=histo(), n=f=>h.filter(f).length;
  return `<h2>Nos soirées</h2><div class="duo"><div class="joueur L"><span>Victoires de Lucas</span><b>${n(x=>x.L>x.M)}</b></div><div class="joueur M"><span>Victoires de Margaux</span><b>${n(x=>x.M>x.L)}</b></div></div>
  <p class="doux">${h.length} partie${h.length>1?'s':''} terminée${h.length>1?'s':''} · ${n(x=>x.L===x.M)} égalité(s)</p>
  ${h.slice(-10).reverse().map(x=>`<div class="carte"><p class="centre">${new Date(x.id).toLocaleDateString('fr-FR',{day:'numeric',month:'long'})}<br><b>Lucas ${x.L} · Margaux ${x.M}</b></p></div>`).join('')}
  ${bouton('Retour','accueil','fort')}${h.length?bouton(razDemande?'Touche encore pour tout effacer':'Remettre à zéro','histo-raz','mini'):''}`;
}

/* ---------- Sons et animations ---------- */
let audio=null, dejaFete='';
const sonActif = () => lire('son',true);
addEventListener('pointerdown',()=>{ try{ audio=audio||new (window.AudioContext||window.webkitAudioContext)(); if(audio.state!=='running') audio.resume() }catch{} });
function jouer(notes){
  if(!audio||!sonActif()) return;
  notes.forEach((f,k)=>{ const o=audio.createOscillator(), g=audio.createGain(), t=audio.currentTime+k*.11; o.type='triangle'; o.frequency.value=f; g.gain.setValueAtTime(.18,t); g.gain.exponentialRampToValueAtTime(.001,t+.25); o.connect(g).connect(audio.destination); o.start(t); o.stop(t+.26) });
}
function pluie(n){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  for(let k=0;k<n;k++){ const c=document.createElement('span'); c.className='chute'; c.textContent=['♥','💕','✨'][k%3];
    c.style.left=Math.random()*94+'vw'; c.style.animationDelay=Math.random()*.6+'s'; c.style.fontSize=18+Math.random()*18+'px'; document.body.appendChild(c); setTimeout(()=>c.remove(),3200) }
}
function feter(){
  if(!S) return;
  if(S.etape==='fin'){ noterSoiree(); if(dejaFete!=='fin'+S.pid){ dejaFete='fin'+S.pid; jouer([523,659,784,1047,784,1047]); pluie(40) } return }
  if(S.etape!=='resultat'||!S.res) return;
  const p=S.res.pts[moi]||0, cle=S.pid+':'+S.i+':'+p; if(dejaFete===cle) return; dejaFete=cle;
  const accord=['qui','pref','jamais'].includes(S.q.type)&&S.rep.L&&S.rep.M&&S.rep.L.v===S.rep.M.v;
  if(accord){ jouer([659,880,1047]); pluie(14) } else if(p>0) jouer([660,990]); else if(p<0) jouer([300,200]);
}

/* ---------- Tri demandé : droit et aéro seulement dans le duel, peu de science ---------- */
const retirer=(liste,dehors)=>{ for(let k=liste.length-1;k>=0;k--) if(dehors(liste[k],k)) liste.splice(k,1) };
const DROIT_AERO=/\bavion|a[ée]ro|pilote|a[ée]roport|h[ée]licopt|fus[ée]e|montgolfi|concorde|les Wright|Blériot|Lindbergh|Spoutnik|droit de vote|peine de mort|manche à air/i;
const SCIENCE=['Sciences','Corps humain','Inventions et tech','Nature','Animaux','Divers'];
retirer(CULTURE,q=>SCIENCE.includes(q[1])||DROIT_AERO.test(q.join(' ')));
const ESTIM_HORS=[3,10,16,17,18,21,25,31,40,42,45]; retirer(ESTIM,(e,k)=>ESTIM_HORS.includes(k));
retirer(MOTS,m=>DROIT_AERO.test(m)||m==='avocat'||m==='juge');
retirer(QUI,q=>DROIT_AERO.test(q));
retirer(FAMILLE,f=>DROIT_AERO.test(f[0]));
retirer(DATES,d=>DROIT_AERO.test(d[0]));

// Vrai ou faux : histoire, musique, cinéma, géographie, gastronomie…
VF.splice(0,VF.length,
["La France partage sa plus longue frontière terrestre avec le Brésil.",true,"Grâce à la Guyane."],
["La capitale de l’Australie est Sydney.",false,"C’est Canberra."],
["Le drapeau de la Suisse est carré.",true,"Comme celui du Vatican."],
["Napoléon était exceptionnellement petit pour son époque.",false,"Il était dans la moyenne."],
["Il existe plus de pyramides au Soudan qu’en Égypte.",true,"Elles sont plus petites."],
["Cléopâtre a vécu plus près de nos premiers pas sur la Lune que de la construction de la grande pyramide.",true,"Environ 2 000 ans contre 2 500."],
["Le Nutella a été inventé en Italie.",true,"Par la société Ferrero."],
["La Vendée Globe se court en équipage.",false,"En solitaire, sans escale et sans assistance."],
["Le croissant est né en France.",false,"Il descend du kipferl autrichien."],
["Les frites ont été inventées en Belgique, c’est prouvé.",false,"La France et la Belgique se les disputent encore."],
["La tomate vient d’Amérique.",true,"Elle n’arrive en Europe qu’au XVIe siècle."],
["Mozart a commencé à composer vers l’âge de 5 ans.",true,"Ses premières petites pièces datent de cette époque."],
["Beethoven a composé sa 9e symphonie alors qu’il était sourd.",true,"Il ne l’entendait pas à la création."],
["Les Beatles venaient de Londres.",false,"Ils venaient de Liverpool."],
["Freddie Mercury est né à Zanzibar.",true,"En 1946."],
["Daft Punk est un duo français.",true,"Thomas Bangalter et Guy-Manuel de Homem-Christo."],
["ABBA a gagné l’Eurovision avec « Waterloo ».",true,"En 1974, pour la Suède."],
["Céline Dion a gagné l’Eurovision pour la France.",false,"Pour la Suisse, en 1988."],
["La Joconde est peinte sur une toile.",false,"Sur un panneau de bois de peuplier."],
["Van Gogh a coupé une partie de son oreille.",true,"À Arles, en 1888."],
["Victor Hugo a écrit « Les Trois Mousquetaires ».",false,"C’est Alexandre Dumas."],
["Walt Disney a lui-même prêté sa voix à Mickey.",true,"Pendant les premières années."],
["Dans « Star Wars », Dark Vador dit « Luke, je suis ton père ».",false,"La réplique est « Non, je suis ton père »."],
["Le film « Titanic » a remporté 11 Oscars.",true,"Un record partagé."],
["Le château de la Belle au bois dormant de Disney est inspiré d’un château allemand.",true,"Neuschwanstein, en Bavière."],
["Venise est construite sur plus d’une centaine de petites îles.",true,"Reliées par des centaines de ponts."],
["Rome a été fondée, selon la légende, en 753 avant J.-C.",true,"Par Romulus."],
["Les Vikings portaient des casques à cornes.",false,"C’est une image du XIXe siècle."],
["Louis XIV a régné plus de 70 ans.",true,"72 ans, de 1643 à 1715."],
["La tour Eiffel devait être démontée au bout de vingt ans.",true,"La radio l’a sauvée."],
["La statue de la Liberté a été offerte par la France aux États-Unis.",true,"Inaugurée en 1886."],
["Marseille est plus ancienne que Paris.",true,"Fondée par des Grecs vers 600 avant J.-C."],
["La guerre de Cent Ans a duré exactement cent ans.",false,"116 ans."],
["Les Jeux olympiques antiques se tenaient à Athènes.",false,"À Olympie."]);

// Plus de culture générale
const AJOUT={
'Musique':['1|Qui chante « Alors on danse » ?|Stromae|Orelsan|Angèle|Vianney','1|Quelle chanteuse est surnommée « Queen B » ?|Beyoncé|Rihanna|Shakira|Adele','1|Quel chanteur est surnommé « le Taulier » ?|Johnny Hallyday|Eddy Mitchell|Michel Sardou|Florent Pagny','2|Qui chante « La Bohème » ?|Charles Aznavour|Jacques Brel|Yves Montand|Serge Gainsbourg','2|Quel groupe chante « Bohemian Rhapsody » ?|Queen|Pink Floyd|U2|Les Rolling Stones','2|De quel pays vient Bob Marley ?|Jamaïque|Cuba|Brésil|Nigeria','2|Qui chante « Ne me quitte pas » ?|Jacques Brel|Georges Brassens|Léo Ferré|Claude Nougaro','1|Qui chante « Shape of You » ?|Ed Sheeran|Harry Styles|Justin Bieber|Bruno Mars','3|Quel chanteur a écrit « La Mauvaise Réputation » ?|Georges Brassens|Jacques Dutronc|Renaud|Barbara','2|Quelle chanteuse a sorti l’album « Brol » ?|Angèle|Clara Luciani|Louane|Juliette Armanet'],
'Histoire':['1|Quel événement a lieu le 14 juillet 1789 ?|La prise de la Bastille|Le sacre de Napoléon|La mort de Louis XIV|La bataille de Valmy','1|Qui était surnommé le Roi-Soleil ?|Louis XIV|Louis XV|Henri IV|François Ier','2|En quelle année la Seconde Guerre mondiale se termine-t-elle ?|1945|1944|1946|1943','2|Qui a été la première femme à recevoir un prix Nobel ?|Marie Curie|Simone Veil|George Sand|Mère Teresa','2|Quelle reine d’Égypte s’est alliée à Marc Antoine ?|Cléopâtre|Néfertiti|Hatchepsout|Isis','2|En quelle année le mur de Berlin tombe-t-il ?|1989|1991|1985|1979','1|Quelle jeune femme a libéré Orléans en 1429 ?|Jeanne d’Arc|Aliénor d’Aquitaine|Anne de Bretagne|Blanche de Castille','3|Quel roi de France fut surnommé « le Bien-Aimé » ?|Louis XV|Louis XIII|Charles V|Henri II','3|Quelle civilisation a construit le Machu Picchu ?|Les Incas|Les Aztèques|Les Mayas|Les Olmèques','2|Qui a dirigé la France libre depuis Londres ?|Charles de Gaulle|Jean Moulin|Philippe Leclerc|Winston Churchill'],
'Cinéma':['1|Qui joue Jack dans « Titanic » ?|Leonardo DiCaprio|Brad Pitt|Matt Damon|Tom Cruise','1|Dans quel film entend-on « Libérée, délivrée » ?|La Reine des neiges|Raiponce|Vaiana|Encanto','2|Qui a réalisé « Le Fabuleux Destin d’Amélie Poulain » ?|Jean-Pierre Jeunet|Luc Besson|Michel Gondry|Cédric Klapisch','2|Quel acteur français joue dans « La Grande Vadrouille » avec Bourvil ?|Louis de Funès|Fernandel|Jean Gabin|Lino Ventura']};
for(const [t,l] of Object.entries(AJOUT)) for(const s of l){ const [n,...r]=s.split('|'); CULTURE.push([+n,t,...r]) }
