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
