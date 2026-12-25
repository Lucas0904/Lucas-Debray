'use strict';
// Le téléphone qui crée la partie arbitre ; l'autre envoie ses réponses. Messages chiffrés avec le code.
const SERVEURS = window.SERVEURS_TEST || ['wss://mqtt.eclipseprojects.io:443/mqtt','wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const NOMS = {L:'Lucas', M:'Margaux'};
const autre = r => r==='L' ? 'M' : 'L';
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lire = (k,d) => { try { return JSON.parse(localStorage.getItem('lr_'+k)) ?? d } catch { return d } };
const ecrire = (k,v) => { try { localStorage.setItem('lr_'+k, JSON.stringify(v)) } catch {} };
const melange = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]} return a };

let clients=[], deja=new Set(), moi=null, hote=false, code='', client=null, cle=null, sujet='', S=null, vue='accueil', enLigne=false, debutLocal={}, saisie={}, erreur='';

/* ---------- Réseau ---------- */
async function connecter(){
  const enc=new TextEncoder();
  const base=await crypto.subtle.importKey('raw',enc.encode(code),'PBKDF2',false,['deriveKey']);
  cle=await crypto.subtle.deriveKey({name:'PBKDF2',salt:enc.encode('jeu-la-roche'),iterations:150000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  const h=await crypto.subtle.digest('SHA-256',enc.encode('sujet-'+code));
  sujet='jlr/'+[...new Uint8Array(h)].slice(0,12).map(b=>b.toString(16).padStart(2,'0')).join('');
  couper();
  // Trois relais en parallèle : il suffit qu'un seul réponde.
  clients=SERVEURS.map(url=>{
    const c=mqtt.connect(url,{reconnectPeriod:2000,connectTimeout:8000});
    c.on('connect',()=>{ enLigne=true; c.subscribe(sujet+(hote?'/h':'/i'),()=>{ hote?diffuser():bonjour() }); rendre() });
    c.on('close',()=>{ enLigne=clients.some(x=>x.connected); rendre() });
    c.on('error',()=>{});
    c.on('message',async(_,m)=>{
      const id=[...m.slice(0,12)].join(); if(deja.has(id)) return; deja.add(id); if(deja.size>500) deja.delete(deja.values().next().value);
      try{ const d=await crypto.subtle.decrypt({name:'AES-GCM',iv:m.slice(0,12)},cle,m.slice(12));
        const msg=JSON.parse(new TextDecoder().decode(d)); hote?recuHote(msg):recuInvite(msg) }catch(e){console.warn(e)}
    });
    return c;
  });
  client=clients[0];
}
function couper(){ clients.forEach(c=>c.end(true)); clients=[]; client=null; enLigne=false }
async function envoyer(vers,obj){
  if(!client||!enLigne) return;
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const d=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},cle,new TextEncoder().encode(JSON.stringify(obj))));
  const m=new Uint8Array(12+d.length); m.set(iv); m.set(d,12);
  for(const c of clients) if(c.connected) c.publish(sujet+vers, window.Buffer?Buffer.from(m):m);
}
const bonjour = () => envoyer('/h',{a:'bonjour',r:moi,photos:mesPhotos().length});
const leger = () => ({a:'etat',S:{...S,liste:undefined}});
function diffuser(){ ecrire('partie',{code,moi,S}); envoyer('/i',leger()) }
function agir(action){ action.r=moi; if(hote) recuHote(action); else envoyer('/h',action) }
setInterval(()=>{ if(!client||!S&&hote) return; if(hote){ verifierChrono(); envoyer('/i',leger()) } else if(!S||!enLigne) bonjour(); else bonjour() },2500);

function recuInvite(m){
  if(m.a==='dessin') return recevoirDessin(m);
  if(m.a==='photo') return recevoirPhoto(m);
  if(m.a!=='etat'||!m.S) return;
  if(m.S.hoteRole===moi){ erreur='L’autre téléphone a déjà choisi '+NOMS[moi]+'. Reviens en arrière.'; return rendre() }
  const change=JSON.stringify(S)!==JSON.stringify(m.S);
  S=m.S; erreur=''; ecrire('partie',{code,moi,invite:true});
  if(change) rendre();
}

/* ---------- Arbitre ---------- */
const LONGUEURS={normal:{t:'Normale · environ 25 min',ord:2,emo:3,vf:3,ph:2,p:3,c:5,n:[5,7,4],w:4,e:3,d:3,jnj:3,pb:1,fam:1,qod:1,des:2,jau:2,cla:2},
  long:{t:'Longue · environ 45 min',ord:4,emo:6,vf:6,ph:4,p:8,c:10,n:[9,12,7],w:9,e:6,d:6,jnj:8,pb:2,fam:3,qod:2,des:4,jau:4,cla:4},
  enorme:{t:'Marathon · 1 h 30 et plus',ord:7,emo:12,vf:12,ph:6,p:16,c:18,n:[10,12,10],w:18,e:12,d:9,jnj:16,pb:4,fam:6,qod:4,des:6,jau:6,cla:6}};
const pref = L => tirer('pref',PREF.map((o,i)=>({id:'t'+i,o})),L.p).map(x=>({type:'pref',o:x.o}));
function nouvellePartie(){
  const o=lire('options',{tons:['drole','romantique','souvenirs','coquin']});
  S={pid:Date.now(), hoteRole:moi, etape:'attente', la:false, secrets:{L:null,M:null}, i:-1, q:null, rep:{}, res:null, scores:{L:0,M:0}, complicite:0, tons:o.tons, longueur:lire('longueur','normal'), sans:sans(), nbPhotos:{L:0,M:0}, bilan:{ok:0,sur:0,accords:[]}};
  S.nbPhotos[moi]=mesPhotos().length;
}
function tirer(cleMem, liste, n){
  let vus=lire('vus_'+cleMem,[]);
  let libres=liste.filter(x=>!vus.includes(x.id));
  if(libres.length<n){ vus=[]; libres=liste }
  const t=melange(libres).slice(0,n);
  ecrire('vus_'+cleMem,[...vus,...t.map(x=>x.id)]); return t;
}
function banques(){
  const p=lire('perso',[]);
  const c=CULTURE.map((q,i)=>({id:'c'+i,n:q[0],th:q[1],q:q[2],o:q.slice(3)}))
    .concat(p.filter(x=>x.type==='culture').map(x=>({id:x.id,n:2,th:'Question maison',q:x.q,o:x.o})));
  const k=COUPLE.map((x,i)=>({id:'k'+i,...x})).concat(p.filter(x=>x.type==='couple').map(x=>({id:x.id,t:'perso',q:x.q,g:'Qu’a répondu {n} à : « '+x.q+' » ?',o:x.o.length?x.o:undefined})));
  const w=QUI.map((q,i)=>({id:'w'+i,q})).concat(p.filter(x=>x.type==='qui').map(x=>({id:x.id,q:x.q})));
  return {c,k,w};
}
function preparer(){
  if(S.test){ S.couple=[]; S.liste=questionsTest(); S.nbQui=0; S.corr=[]; suivante(); return }
  const {k}=banques();
  const dispo=k.filter(x=>x.t==='perso'||S.tons.includes(x.t));
  const nb=LONGUEURS[S.longueur||'normal'].c, maison=melange(dispo.filter(x=>x.t==='perso')).slice(0,Math.ceil(nb/3));
  S.couple=melange([...maison,...tirer('couple',dispo.filter(x=>x.t!=='perso'),nb-maison.length)]);
  S.etape='secret';
  if(S.sans.includes('couple')){ S.couple=[]; construire(); suivante() }
}
function construire(){
  const {c,w}=banques(), L=LONGUEURS[S.longueur||'normal'];
  const cult=[1,2,3].flatMap(n=>tirer('cult'+n,c.filter(x=>x.n===n),L.n[n-1]));
  const est=tirer('est',ESTIM.map((e,i)=>({id:'e'+i,q:e[0],v:e[1],u:e[2]})),L.e);
  const duel=[];
  for(const n of [1,2,3]){ const f=(B,p)=>tirer(p+n,B.map((q,i)=>({id:p+i,n:q[0],q:q[1],o:q.slice(2)})).filter(x=>x.n===n),L.d/3);
    const d=f(DROIT,'d'),a=f(AERO,'a');
    d.forEach((x,i)=>duel.push({type:'duel',n,pour:{L:{q:x.q,o:melange(x.o),bon:x.o[0],th:'Droit'},M:{q:a[i].q,o:melange(a[i].o),bon:a[i].o[0],th:'Aéro'}}})) }
  const qcm=x=>({type:'culture',n:x.n,th:x.th,q:x.q,o:melange(x.o),bon:x.o[0]});
  // Manches alternées : chaque catégorie est répartie sur toute la partie
  const groupes=[S.couple.map(x=>({type:'couple',...x})), melange(cult).map(qcm), tirer('qui',w,L.w).map(x=>({type:'qui',q:x.q})), est.map(x=>({type:'estim',q:x.q,v:x.v,u:x.u})), duel, pref(L), ...manches(L,S.tons), ...extras(L), ordres(L.ord)];
  S.liste=groupes.flatMap(g=>g.map((q,i)=>({q,p:(i+Math.random()*.9)/g.length}))).sort((x,y)=>x.p-y.p).map(x=>x.q);
  { const garde=S.liste.filter(x=>!S.sans.includes(x.type)); if(garde.length) S.liste=garde; } // rien de jouable : tout est gardé
  S.nbQui=S.liste.filter(x=>x.type==='qui').length;
}
const chrono = q => (q.type==='culture'||q.type==='duel'||q.type==='estim'||q.type==='quitte') ? 20000 : (FORMATS[q.type]||{}).duree||0;
function lancer(){ S.phase=''; S.reste=chrono(S.q); S.fin=S.reste?Date.now()+S.reste:0 }
function suivante(){
  S.i++; S.rep={}; S.res=null; S.passe=null; S.proposes={}; S.mises={}; S.essais=[]; S.indice=''; S.non={}; S.valide={}; S.trouve=false; S.gagnant=null; S.rates={}; S.juge=null; S.legende='';
  if(S.i>=S.liste.length){ S.etape='fin'; S.q=null; return }
  S.q=S.liste[S.i]; S.total=S.liste.length; S.etape='question';
  lancer();
  const ph=(FORMATS[S.q.type]||{}).phase; if(ph){ S.phase=ph; S.fin=0 }
}
function corriger(){
  const q=S.q, R=S.rep, pts={L:0,M:0};
  const vitesse=r=>S.fin&&R[r]?Math.round(20*Math.max(0,R[r].reste||0)/20000):0;
  const F=FORMATS[q.type];
  if(F){ S.res={pts,juge:{}}; if(F.corriger) F.corriger(q,R,pts) }
  else if(q.type==='culture'||q.type==='duel'){
    for(const r of ['L','M']){ const bon=q.type==='duel'?q.pour[r].bon:q.bon; if(R[r]&&R[r].v===bon) pts[r]=[0,60,80,100][q.n]+vitesse(r) }
  } else if(q.type==='estim'){
    const e=r=>R[r]?Math.abs(R[r].v-q.v):Infinity, m=Math.min(e('L'),e('M'));
    for(const r of ['L','M']) if(R[r]&&e(r)===m) pts[r]=80+vitesse(r);
  } else if(q.type==='qui'){
    if(R.L&&R.M&&R.L.v===R.M.v) S.complicite++; // sans point
  } else if(q.type==='couple'){
    for(const r of ['L','M']){ const secret=S.secrets[autre(r)][q.id]; if(q.o&&R[r]&&R[r].v===secret) pts[r]=100 }
  }
  S.res={pts,juge:{}}; noter(); if(q.test) S.corr=[...S.corr,{t:q.th,q:q.q,bon:q.bon,L:!!R.L&&R.L.v===q.bon,M:!!R.M&&R.M.v===q.bon}]; S.scores.L+=pts.L; S.scores.M+=pts.M; S.etape='resultat';
}
function verifierChrono(){ if(S&&S.etape==='question'&&S.fin&&Date.now()>S.fin+2000){ corriger(); diffuser(); rendre() } }
function recuHote(m){
  if(!S) return;
  if(m.a==='dessin'){ recevoirDessin(m); return }
  if(m.a==='photo'){ recevoirPhoto(m); return }
  if(m.r!==S.hoteRole && m.r!==autre(S.hoteRole)) return;
  if(m.a==='bonjour'){ if(m.r===S.hoteRole) return; if(S.nbPhotos) S.nbPhotos[m.r]=m.photos||0; if(!S.la){S.la=true; if(S.etape==='attente') preparer(); diffuser(); rendre()} else envoyer('/i',leger()); return }
  if(m.a==='secrets'&&S.etape==='secret'){ S.secrets[m.r]=m.v; if(S.secrets.L&&S.secrets.M){ construire(); suivante() } }
  else if(m.a==='rep'&&S.etape==='question'&&!S.passe&&!S.phase&&S.q.type!=='dessin'&&m.i===S.i&&!S.rep[m.r]&&!((FORMATS[S.q.type]||{}).seul&&m.r===S.q.de)){ S.rep[m.r]={v:m.v,reste:S.fin?S.fin-Date.now():0}; if((FORMATS[S.q.type]||{}).seul||S.rep.L&&S.rep.M) corriger() }
  else if(m.a==='f'&&m.i===S.i&&!S.passe&&(FORMATS[S.q&&S.q.type]||{}).message) FORMATS[S.q.type].message(m)
  // Passer : l'un propose, l'autre accepte ou refuse (comme au rami). Le chrono attend la réponse.
  else if(m.a==='passer'&&S.etape==='question'&&m.i===S.i&&!S.passe&&!S.proposes[m.r]){ S.passe={by:m.r}; S.proposes[m.r]=true; if(S.fin){ S.reste=Math.max(0,S.fin-Date.now()); S.fin=0 } }
  else if(m.a==='retirer'&&S.etape==='question'&&m.i===S.i&&S.passe&&S.passe.by===m.r){ S.passe=null; if(chrono(S.q)&&!S.phase) S.fin=Date.now()+S.reste }
  else if(m.a==='avis'&&S.etape==='question'&&m.i===S.i&&S.passe&&S.passe.by!==m.r){
    if(m.ok){ if(S.q.type==='qui') S.nbQui--; suivante() } else { S.passe=null; if(chrono(S.q)&&!S.phase) S.fin=Date.now()+S.reste } }
  else if(m.a==='juge'&&S.etape==='resultat'&&m.i===S.i&&S.q.type==='couple'&&!S.q.o){
    const devineur=autre(m.r); if(S.res.juge[devineur]!==undefined) return;
    S.res.juge[devineur]=!!m.ok; S.bilan.sur++; if(m.ok) S.bilan.ok++; if(m.ok){S.res.pts[devineur]=100; S.scores[devineur]+=100}
  }
  else if(m.a==='legende'&&S.etape==='resultat'&&m.i===S.i&&S.q.type==='photo'&&m.r===S.q.de) S.legende=m.v;
  else if(m.a==='suite'&&S.etape==='resultat'&&m.i===S.i) suivante();
  else if(m.a==='rejouer'&&S.etape==='fin'){ const t=S.tons, l=S.longueur, x=S.sans, n=S.nbPhotos, test=S.test; nouvellePartie(); S.test=test; S.tons=t; S.longueur=l; S.sans=x; S.nbPhotos=n; S.la=true; preparer() }
  else return;
  diffuser(); rendre();
}

/* ---------- Écrans ---------- */
// Barème : autour de 100 points par question, quelle que soit la manche
const maxi = q => q.type==='vraifaux' ? 80 : q.type==='pref'||q.type==='jamais' ? 0 : q.type==='culture'||q.type==='duel' ? [0,80,100,120][q.n] : q.type==='qui' ? 0 : q.type==='quitte' ? 150 : 100;
const nombre = (n,u) => u ? n.toLocaleString('fr-FR') : String(n); // sans unité = une année
function pave(u){
  const v=saisie['num'+S.i]||'';
  return `<div class="afficheur"><b class="${v?'':'vide'}">${v?nombre(+v,u):'?'}</b><span>${esc(u||'année')}</span></div>
  <div class="pave">${['1','2','3','4','5','6','7','8','9','eff','0','ok'].map(t=>bouton(t==='eff'?'⌫':t==='ok'?'✓':t,'touche',t==='ok'?'ok':'',`data-v="${t}" aria-label="${t==='eff'?'Effacer':t==='ok'?'Valider':t}"${t==='ok'&&!v?' disabled':''}`)).join('')}</div>`;
}
function revelation(q){
  const g={L:S.rep.L?S.rep.L.v:null, M:S.rep.M?S.rep.M.v:null};
  const tous=[q.v,g.L,g.M].filter(x=>x!==null), min=Math.min(...tous), max=Math.max(...tous), m=(max-min)||1;
  const pos=x=>(8+84*(x-min)/m).toFixed(1);
  const ecart=r=>g[r]===null?Infinity:Math.abs(g[r]-q.v), best=Math.min(ecart('L'),ecart('M'));
  return `<div class="reveal"><p class="etiquette">La bonne réponse</p><p class="vraie">${nombre(q.v,q.u)} <small>${esc(q.u)}</small></p>
  <div class="regle"><i class="cible" style="left:${pos(q.v)}%">🎯</i>${['L','M'].map(r=>g[r]===null?'':`<i class="pion ${r}" style="left:${pos(g[r])}%">${NOMS[r][0]==='L'?'Lu':'Ma'}</i>`).join('')}</div></div>
  <div class="duo">${['L','M'].map(r=>{const e=ecart(r), gagne=g[r]!==null&&e===best; return `<div class="joueur ${r} ${gagne?'gagne':''}"><span>${gagne?'👑 ':''}${NOMS[r]}</span><b>${g[r]===null?'—':nombre(g[r],q.u)}</b><small>${g[r]===null?'pas de réponse':e===0?'Pile dessus !':'à '+nombre(e,q.u||' ')+' près'}</small></div>`}).join('')}</div>`;
}
function rendre(){
  const e=$('#ecran'); const garde=document.activeElement&&document.activeElement.id;
  let h='';
  if(vue==='accueil') h=accueil();
  else if(vue==='rejoindre') h=rejoindre();
  else if(vue==='admin') h=admin();
  else if(vue==='photos') h=ecranPhotos();
  else if(vue==='manches') h=ecranManches();
  else if(vue==='histo') h=ecranHisto();
  else h=jeu();
  if(vue==='jeu') feter();
  if(e.dataset.h===h) return;
  e.dataset.h=h; e.innerHTML=h; poserToile(); jauge(); poserPhoto(); e.classList.toggle('estim',!!(vue==='jeu'&&S&&S.q&&S.q.type==='estim'&&S.etape!=='fin'));
  e.querySelectorAll('[data-s]').forEach(c=>{ if(saisie[c.dataset.s]!==undefined) c.value=saisie[c.dataset.s]; c.oninput=()=>{ saisie[c.dataset.s]=c.value; const k=$('#curseur'); if(c.type==='range'&&k) k.style.left=c.value+'%' } });
  if(garde&&document.getElementById(garde)) document.getElementById(garde).focus();
}
const bouton=(t,a,c='',plus='')=>`<button class="${c}" data-a="${a}" ${plus}>${t}</button>`;
function accueil(){
  const p=lire('partie',null);
  return `<h1>Jeu<br>La Roche-sur-Yon</h1><p class="doux">Deux téléphones, un duel, beaucoup d’amour ♥</p>
  <div class="carte"><p class="centre">Qui tient ce téléphone ?</p>${bouton('Lucas','qui',moi==='L'?'choisi':'','data-v="L"')}${bouton('Margaux','qui',moi==='M'?'choisi':'','data-v="M"')}</div>
  <div class="carte"><p class="centre">Durée de la partie (celui qui crée choisit)</p>${Object.entries(LONGUEURS).map(([k,x])=>bouton(x.t,'longueur',lire('longueur','normal')===k?'choisi':'',`data-v="${k}"`)).join('')}</div>
  ${bouton('Test de culture générale à 2 (30 questions)','creer-test','fort',moi?'':'disabled')}
  ${bouton('Nos soirées','vers-histo')}${bouton(sonActif()?'Sons : activés':'Sons : coupés','son','mini')}
  ${bouton('Choisir les manches','vers-manches')}${moi?bouton('Mes photos souvenirs ('+mesPhotos().length+')','vers-photos'):''}
  ${bouton('Créer une partie','creer','fort',moi?'':'disabled')}${bouton('Rejoindre avec un code','vers-rejoindre','',moi?'':'disabled')}
  ${p&&p.moi===moi?bouton('Reprendre la partie '+esc(p.code),'reprendre'):''}
  ${moi==='L'?bouton('Administration','vers-admin'):''}
  ${bouton('Mettre à jour le jeu','maj','mini')}<p class="doux">Version ${VERSION}</p>`;
}
function rejoindre(){
  return `<h2>Rejoindre la partie</h2><input id="c" data-s="code" maxlength="5" autocapitalize="characters" autocomplete="off" placeholder="Code à 5 lettres">
  ${bouton('Entrer','entrer','fort')}${bouton('Retour','accueil')}`;
}
function scores(){ return `<div class="scores carte">${['L','M'].map(r=>`<div>${NOMS[r]}<b>${S.scores[r]}</b></div>`).join('')}</div>` }
function jeu(){
  const bandeau=(enLigne?'':'<p class="doux">Connexion en cours… gardez internet activé.</p>')+(erreur?`<p class="doux">${esc(erreur)}</p>`:'');
  const quit=bouton('Quitter','accueil');
  if(!S) return `<h2>Recherche de la partie ${esc(code)}…</h2>${bandeau}<p class="doux">L’autre téléphone doit rester ouvert sur le jeu.</p>${quit}`;
  if(S.etape==='attente') return `<h2>Ton code</h2><div class="code">${esc(code)}</div><p class="doux">${NOMS[autre(moi)]} ouvre le jeu, choisit son prénom puis « Rejoindre ». Laisse cet écran ouvert.</p>${bandeau}${quit}`;
  if(S.etape==='secret'){
    if(S.secrets[moi]) return `<h2>C’est dans la boîte ♥</h2><p class="doux">En attente de ${NOMS[autre(moi)]}…</p>${bandeau}`;
    saisie.sec=saisie.sec||{n:0,v:{}};
    if(saisie.sec.id!==S.couple.map(x=>x.id).join()) saisie.sec={n:0,v:{},id:S.couple.map(x=>x.id).join()};
    const n=saisie.sec.n,q=S.couple[n];
    return `<div class="haut"><span>En secret, ne montre pas !</span><span>${n+1} sur ${S.couple.length}</span></div><h2>${esc(q.q)}</h2>
    ${q.o?q.o.map(o=>bouton(esc(o),'secret','',`data-v="${esc(o)}"`)).join(''):`<input id="t" data-s="libre" maxlength="120" placeholder="Ta réponse">${bouton('Valider','secret-libre','fort')}`}${bandeau}`;
  }
  if(S.etape==='fin'){
    const {L,M}=S.scores, g=L===M?'Égalité parfaite ♥':(L>M?'Lucas':'Margaux')+' gagne !';
    if(S.test) return `<h1>${g}</h1>${scores()}${ecranResultatTest()}${bouton('Refaire un test','rejouer','fort')}${quit}`;
    return `<h1>${g}</h1>${scores()}${ecranBilan()}${S.nbQui?`<p class="doux">« Qui de nous deux » : d’accord ${S.complicite} fois sur ${S.nbQui}</p>`:''}${bouton('Rejouer (nouvelles questions)','rejouer','fort')}${quit}`;
  }
  const q=S.q, ma=q.type==='duel'?q.pour[moi]:q, mienne=S.rep[moi], F=FORMATS[q.type];
  const titres={couple:'Tu connais '+NOMS[autre(moi)]+' ?',qui:'Qui de nous deux ? · sans point',culture:'Culture générale · '+(q.th||''),duel:'Duel droit contre aéro · '+(ma.th||''),pref:'Tu préfères ? · sans point',estim:'Au plus proche'};
  const texte=F?F.texte(q):q.type==='couple'?q.g.replaceAll('{n}',NOMS[autre(moi)]):q.type==='qui'?'Qui de nous deux '+q.q+' ?':q.type==='pref'?'Tu préfères…':ma.q;
  let h=`<div class="haut"><span>${S.i+1} sur ${S.total}</span><span>Lucas ${S.scores.L} · Margaux ${S.scores.M}</span></div>
  <p class="centre"><span class="badge">${esc(F?F.titre(q):titres[q.type])}${q.n?' · '+['','facile','moyen','difficile'][q.n]:''}${maxi(q)?' · '+maxi(q)+' pts max':''}</span></p><h2>${esc(texte)}</h2>`;
  const res=S.etape==='resultat';
  if(!res){
    if(S.passe){
      return h+(S.passe.by===moi
        ? `<div class="carte"><p class="centre">Tu proposes de passer. ${NOMS[autre(moi)]} doit accepter…</p>${bouton('Retirer ma proposition','retirer')}</div>`
        : `<div class="carte"><p class="centre"><b>${NOMS[autre(moi)]} propose de passer cette question.</b></p>${bouton('Accepter','avis','fort','data-v="1"')}${bouton('Refuser','avis','','data-v="0"')}</div>`)+bandeau;
    }
    if(S.fin){ const cle=S.i+':'+S.reste; if(debutLocal.cle!==cle) debutLocal={cle,t:Date.now()-(chrono(q)-S.reste),d:chrono(q),auto:false}; h+=`<div class="barre"><i id="temps"></i></div>` }
    const passer=(S.proposes||{})[moi]?'':bouton('Passer (si vous êtes d’accord)','passer');
    if(S.phase) return h+F.avant(q)+passer+bandeau;
    if(mienne) return h+`<p class="doux">Réponse envoyée. ${NOMS[autre(moi)]} réfléchit…</p>${passer}${bandeau}`;
    if(F) h+=F.saisie(q);
    else if(q.type==='qui') h+=['L','M'].map(r=>bouton(NOMS[r],'rep','',`data-v="${r}"`)).join('');
    else if(q.type==='estim') h+=pave(q.u);
    else if(ma.o) h+=ma.o.map(o=>bouton(esc(o),'rep','',`data-v="${esc(o)}"`)).join('');
    else h+=`<input id="t" data-s="rep${S.i}" maxlength="120" placeholder="Devine sa réponse">${bouton('Valider','rep-libre','fort')}`;
    return h+passer+bandeau;
  }
  const P=S.res.pts, v=r=>S.rep[r]?S.rep[r].v:null, dit=x=>x===null?'pas de réponse':esc(x);
  let pret=true;
  if(F){ h+=F.resultat(q,v); if(F.attend&&F.attend()) pret=false }
  else if(q.type==='couple'){
    for(const r of [autre(moi),moi]){ const s=autre(r), vrai=S.secrets[s][q.id], j=S.res.juge[r];
      const ok=q.o?v(r)===vrai:j;
      h+=`<div class="carte"><p><b>${NOMS[s]} a répondu :</b> ${esc(vrai)}</p><p>${NOMS[r]} a deviné : ${dit(v(r))} ${ok===true?'✅':ok===false?'❌':''}</p>`;
      if(!q.o&&j===undefined){ pret=false; h+= s===moi?bouton('C’est juste','juge','bon','data-v="1"')+bouton('Raté','juge','faux','data-v="0"'):`<p class="doux">${NOMS[s]} décide si c’est juste…</p>` }
      h+='</div>';
    }
  } else if(q.type==='qui'){
    h+=`<div class="carte">${['L','M'].map(r=>`<p>${NOMS[r]} a voté : <b>${v(r)?NOMS[v(r)]:'rien'}</b></p>`).join('')}<p class="centre">${v('L')&&v('L')===v('M')?'Vous êtes d’accord ♥':'Débat ouvert !'}</p></div>`;
  } else if(q.type==='pref'){
    h+=`<div class="carte">${['L','M'].map(r=>`<p>${NOMS[r]} préfère : <b>${dit(v(r))}</b></p>`).join('')}<p class="centre">${v('L')===v('M')?'Même choix ♥':'Expliquez-vous !'}</p></div>`;
  } else if(q.type==='estim'){
    h+=revelation(q);
  } else {
    h+=ma.o.map(o=>bouton(esc(o),'rien',o===ma.bon?'bon':o===v(moi)?'faux':'','disabled')).join('');
    const o=autre(moi), lui=q.type==='duel'?q.pour[o]:q;
    h+=`<div class="carte">${q.type==='duel'?`<p class="doux">${esc(lui.q)}<br>Bonne réponse : ${esc(lui.bon)}</p>`:''}<p class="centre">${NOMS[o]} : ${dit(v(o))} ${v(o)===lui.bon?'✅':'❌'}</p></div>`;
  }
  if(q.type!=='pref'&&q.type!=='qui'&&!(F&&F.sansPoint)) h+=`<p class="centre">${P[moi]<0?'':'+'}${P[moi]} pour toi, ${P[autre(moi)]<0?'':'+'}${P[autre(moi)]} pour ${NOMS[autre(moi)]}</p>`;
  if(pret) h+=bouton('Question suivante','suite','fort');
  return h+bandeau;
}
function admin(){
  const pin=lire('pin',null);
  if(!saisie.ouvert) return `<h2>Administration</h2><input id="p" data-s="pin" type="password" inputmode="numeric" placeholder="${pin?'Ton code admin':'Choisis un code admin'}">${bouton('Ouvrir','pin','fort')}<p class="doux">${esc(erreur)}</p>${bouton('Retour','accueil')}`;
  const o=lire('options',{tons:['drole','romantique','souvenirs','coquin']}), p=lire('perso',[]);
  const tons={drole:'Drôle',romantique:'Romantique',souvenirs:'Souvenirs',coquin:'Un peu coquin'};
  return `<h2>Administration</h2><div class="carte"><p><b>Tons des questions de couple</b></p>${Object.entries(tons).map(([k,t])=>bouton((o.tons.includes(k)?'✓ ':'')+t,'ton',o.tons.includes(k)?'choisi':'',`data-v="${k}"`)).join('')}</div>
  <div class="carte"><p><b>Ajouter une question</b></p><select id="ty" data-s="type"><option value="couple">Couple</option><option value="qui">Qui de nous deux…</option><option value="culture">Culture générale</option></select>
  <input id="q" data-s="q" placeholder="La question (ou la fin de « Qui de nous deux… »)">
  <textarea id="o" data-s="o" rows="4" placeholder="Choix, un par ligne. Culture : la bonne réponse en premier (4 lignes). Couple : vide = réponse libre."></textarea>${bouton('Ajouter','ajouter','fort')}<p class="doux">${esc(erreur)}</p></div>
  <div class="carte"><p><b>Tes questions (${p.length})</b></p>${p.map(x=>`<p>${esc(x.q)}</p>${bouton('Supprimer','suppr','',`data-v="${x.id}"`)}`).join('')||'<p class="doux">Aucune pour l’instant.</p>'}</div>
  <p class="doux">Tes questions servent quand c’est toi qui crées la partie.</p>${bouton('Effacer l’historique des questions vues','oubli')}${bouton('Retour','accueil')}`;
}

/* ---------- Touches ---------- */
document.addEventListener('click',async ev=>{
  const b=ev.target.closest('[data-a]'); if(!b||b.disabled) return;
  const a=b.dataset.a, v=b.dataset.v; erreur='';
  if(a==='qui'){ moi=v; ecrire('moi',v) }
  else if(a==='longueur') ecrire('longueur',v);
  else if(a==='accueil'){ couper(); S=null; saisie={}; vue='accueil' }
  else if(a==='creer'||a==='creer-test'){ hote=true; const A='ABCDEFGHJKLMNPQRSTUVWXYZ'; code=[...crypto.getRandomValues(new Uint32Array(5))].map(n=>A[n%A.length]).join(''); saisie={}; nouvellePartie(); S.test=a==='creer-test'; vue='jeu'; ecrire('partie',{code,moi,S}); connecter() }
  else if(a==='vers-rejoindre') vue='rejoindre';
  else if(a==='vers-photos') vue='photos';
  else if(a==='vers-manches') vue='manches';
  else if(a==='maj') location.replace('?maj='+Date.now());
  else if(a==='vers-histo'){ vue='histo'; razDemande=false }
  else if(a==='son') ecrire('son',!sonActif());
  else if(a==='histo-raz'){ if(razDemande){ ecrire('histo',[]); razDemande=false } else razDemande=true }
  else if(a==='manche'){ const x=sans(), y=x.includes(v)?x.filter(k=>k!==v):[...x,v]; if(y.length<Object.keys(MANCHES).length) ecrire('sans',y); else erreur='Garde au moins une manche.' }
  else if(a==='photo-ajout'){ const f=$('#fichier').files[0], l=(saisie.leg||'').trim(); if(!f||!l) erreur='Choisis une photo et écris la légende.'; else { ajouterPhoto(f,l,msg=>{ erreur=msg; if(!msg) saisie.leg=''; $('#ecran').dataset.h=''; rendre() }); return } }
  else if(a==='photo-suppr') ecrire('photos',mesPhotos().filter((_,k)=>k!==+v));
  else if(a==='entrer'){ const c=(saisie.code||'').toUpperCase().trim(); if(c.length!==5) return; code=c; hote=false; S=null; saisie={}; vue='jeu'; connecter() }
  else if(a==='reprendre'){ const p=lire('partie'); code=p.code; hote=!p.invite; S=hote?p.S:null; vue='jeu'; connecter() }
  else if(a==='secret'||a==='secret-libre'){ const s=saisie.sec, q=S.couple[s.n], val=a==='secret'?v:(saisie.libre||'').trim(); if(!val) return; s.v[q.id]=val; saisie.libre=''; s.n++;
    if(s.n>=S.couple.length){ const rep=s.v; s.n=0; saisie.envoi=rep; if(!hote) S.secrets[moi]=rep; agir({a:'secrets',v:rep}) } }
  else if(a==='rep') agir({a:'rep',i:S.i,v});
  else if(a==='rep-libre'){ const t=(saisie['rep'+S.i]||'').trim(); if(!t) return; agir({a:'rep',i:S.i,v:t}) }
  else if(a==='touche'){ const k='num'+S.i, t=saisie[k]||'';
    if(v==='eff') saisie[k]=t.slice(0,-1); else if(v==='ok'){ if(!t) return; agir({a:'rep',i:S.i,v:+t}) } else if(t.length<7) saisie[k]=(t==='0'?'':t)+v }
  else if(a==='f'){ const F=FORMATS[S.q.type], f=b.dataset.f; S.etape==='resultat'?F.clicRes(f,v):F.clic(f,v) }
  else if(a==='passer'||a==='retirer') agir({a,i:S.i});
  else if(a==='avis') agir({a:'avis',i:S.i,ok:v==='1'});
  else if(a==='juge') agir({a:'juge',i:S.i,ok:v==='1'});
  else if(a==='suite') agir({a:'suite',i:S.i});
  else if(a==='rejouer'){ saisie={}; agir({a:'rejouer'}) }
  else if(a==='vers-admin'){ vue='admin'; saisie={} }
  else if(a==='pin'){ const p=(saisie.pin||'').trim(), ref=lire('pin',null); if(p.length<4) erreur='Au moins 4 chiffres.'; else if(!ref){ecrire('pin',p); saisie.ouvert=true} else if(p===ref) saisie.ouvert=true; else erreur='Code incorrect.' }
  else if(a==='ton'){ const o=lire('options',{tons:['drole','romantique','souvenirs','coquin']}); o.tons=o.tons.includes(v)?o.tons.filter(t=>t!==v):[...o.tons,v]; if(o.tons.length) ecrire('options',o) }
  else if(a==='ajouter'){ const type=saisie.type||'couple', q=(saisie.q||'').trim(), o=(saisie.o||'').split('\n').map(x=>x.trim()).filter(Boolean);
    if(!q) erreur='Écris la question.'; else if(type==='culture'&&o.length!==4) erreur='Il faut 4 réponses, la bonne en premier.'; else if(type==='couple'&&o.length===1) erreur='Au moins 2 choix, ou aucun.';
    else { ecrire('perso',[...lire('perso',[]),{id:'p'+Date.now(),type,q,o}]); saisie.q=''; saisie.o='' } }
  else if(a==='suppr') ecrire('perso',lire('perso',[]).filter(x=>x.id!==v));
  else if(a==='oubli'){ Object.keys(localStorage).filter(k=>k.startsWith('lr_vus_')).forEach(k=>localStorage.removeItem(k)); erreur='Historique effacé.' }
  rendre();
});
// Renvoi des réponses secrètes tant que l'arbitre ne les a pas reçues
setInterval(()=>{ if(!hote&&S&&S.etape==='secret'&&saisie.envoi&&enLigne) agir({a:'secrets',v:saisie.envoi}); if(S&&S.etape!=='secret') delete saisie.envoi },3000);
function jauge(){ const t=$('#temps'); if(!t||!S||!S.q) return; const p=Date.now()-debutLocal.t; t.style.width=Math.max(0,100-100*p/debutLocal.d)+'%';
  // temps écoulé : on envoie ce qui a été écrit
  const F=FORMATS[S.q.type]; if(F&&F.envoyer&&p>=debutLocal.d&&!debutLocal.auto&&!S.rep[moi]){ debutLocal.auto=true; F.envoyer() } }
setInterval(jauge,200);
document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&client){ clients.forEach(c=>{ if(!c.connected) c.reconnect() }); if(enLigne) hote?diffuser():bonjour() } });
moi=lire('moi',null); rendre();
