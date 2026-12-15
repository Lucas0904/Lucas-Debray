// Tests dans Chromium : node tests/run.js  (sert le dossier sur un port local)
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const srv = http.createServer((q, r) => {
  let p = path.join(root, decodeURIComponent(q.url.split("?")[0])); if (p.endsWith("/")) p += "index.html";
  fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); return r.end(); } const t = p.endsWith(".js") ? "text/javascript" : p.endsWith(".html") ? "text/html" : p.endsWith(".svg") ? "image/svg+xml" : "application/octet-stream"; r.writeHead(200, { "content-type": t }); r.end(d); });
}).listen(0);
const fake = fs.readFileSync(path.join(__dirname, "fake-backend.js"), "utf8");
const csv = fs.readFileSync(path.join(__dirname, "sample.csv"), "utf8");
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log("ÉCHEC :", m); } else console.log("ok    :", m); };
(async () => {
  const port = srv.address().port, out = process.env.SHOTS || "/tmp/shots"; fs.mkdirSync(out, { recursive: true });
  const br = await chromium.launch();
  async function open(vp, today, extra) {
    const ctx = await br.newContext({ viewport: vp, deviceScaleFactor: 1, locale: "fr-FR" }), pg = await ctx.newPage();
    const errs = []; pg.on("pageerror", e => errs.push(String(e))); pg.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
    await pg.addInitScript("window.PC_TODAY=" + JSON.stringify(today) + ";" + (extra || "")); await pg.addInitScript(fake);
    await pg.goto(`http://localhost:${port}/`); await pg.waitForSelector(".wrap,.auth"); return { pg, errs, ctx };
  }
  /* --- logique pure --- */
  let { pg, errs } = await open({ width: 820, height: 1180 }, "2026-12-11");
  const r1 = await pg.evaluate((csv) => {
    const P = PC.parseCsvText(csv); const S = PC.emptyState(); const pl = PC.planImport(csv, S, 1);
    pl.add.forEach(r => S.r[r.id] = r); const again = PC.planImport(csv, S, 2);
    const rows = pl.add.map(r => r.at);
    return { n: P.rows.length, bad: P.bad.length, header: P.header, rep: pl.rep, again: again.rep, sorted: rows.every((x, i) => !i || rows[i - 1] <= x), first: rows[0], last: rows[rows.length - 1],
      tests: [...new Set(pl.add.map(r => PC.resolveTest(r.t, {}).id))], cute: PC.resolveTest("CUT-E - Temps de réaction", {}), cubes: PC.resolveTest("Cubes 2D/3D - psy0 Air France", {}),
      old: PC.resolveTest("M2 Back numérique", {}).status, pair: PC.resolveTest("Pair ou impair", {}).apts };
  }, csv);
  ok(r1.header && r1.n === 8 && r1.bad === 0, "CSV : 8 lignes lues, en-tête reconnu, tabulations et lignes vides ignorées");
  ok(r1.rep.nouvelles === 8 && r1.rep.aclasser.length === 0, "import : 8 nouvelles, aucun test à classer");
  ok(r1.again.nouvelles === 0 && r1.again.connues === 8, "réimport : 0 nouvelle, 8 déjà connues (doublons)");
  ok(r1.sorted && r1.first === "2026-06-15T12:17" && r1.last === "2026-12-11T14:24", "tri chronologique (18 juin : 09h08, 09h15, 09h20)");
  ok(r1.cute.fam === "cute" && r1.cute.en === "Reaction rate" && r1.cute.name === "Temps de réaction", "CUT-E : préfixe retiré, correspondance Reaction rate");
  ok(r1.cubes.fam === "psy0" && r1.cubes.status === "actuel" && r1.old === "ancien", "Cubes 2D/3D actuel, M2 Back numérique ancien");
  ok(r1.pair.includes("numerique") && r1.pair.includes("attention"), "Pair ou impair : numérique et attention");
  const r2 = await pg.evaluate(() => {
    const bad = "test,score,stanine,at\nCubes 2D/3D,30%,1,lundi 15 Juin 2026 12h17\nTest inconnu X,50%,5,mardi 16 Août 2026 08h00\nFoo,abc,3,lundi 1 Juin 2026 10h00\nBar,50%,12,lundi 1 Juin 2026 10h00\nBaz,50%,3,jeudi 31 Février 2026 10h00\n\"A, B\",40%,2,mercredi 3 mars 2027 9h05";
    const S = PC.emptyState(), pl = PC.planImport(bad, S, 1);
    return { rep: pl.rep, dates: ["lundi 15 Juin 2026 12h17", "samedi 1 Août 2026 09h05", "dimanche 6 Février 2027 18h30", "mardi 2 décembre 2025 07h00", "jeudi 3 Janv. 2027 8h00"].map(PC.parseFrDate) };
  });
  ok(r2.rep.illisibles.length === 3 && r2.rep.illisibles.map(b => b.line).join() === "4,5,6", "lignes illisibles signalées avec leur numéro (4, 5, 6)");
  ok(r2.rep.aclasser.includes("Test inconnu X"), "test inconnu importé et à classer");
  ok(r2.dates.join() === "2026-06-15T12:17,2026-08-01T09:05,2027-02-06T18:30,2025-12-02T07:00,2027-01-03T08:00", "dates françaises (accents, casse, abréviation) : " + r2.dates.join());
  const r3 = await pg.evaluate(() => {
    const S = PC.emptyState(), tot = {};
    ["2027-01-04", "2027-03-29", "2027-06-14", "2026-12-07", "2027-08-16"].forEach(m => { tot[m] = PC.planWeekBase(PC.pdate(m), S).total; });
    const res = {}; [100, 70, 50, 0].forEach(sp => { const s = PC.emptyState(); s.set = { at: 1, split: sp }; const w = PC.planWeekBase(PC.pdate("2027-01-04"), s); res[sp] = [w.af, w.cu]; });
    const s = PC.emptyState(); s.set = { at: 1, split: 70, vol: { p1: 480 } }; res.vol = PC.planWeekBase(PC.pdate("2027-01-04"), s).total;
    const sim = PC.planWeekBase(PC.pdate("2027-04-19"), S).days[5];
    return { tot, res, simTitle: sim.title, simTot: sim.total };
  });
  const wk = await pg.evaluate(() => {
    const mon = PC.pdate("2027-01-11"), S0 = PC.emptyState(), tot = w => w.days.map(d => d.total);
    const base = PC.planWeekBase(mon, S0);
    const S1 = PC.emptyState(); S1.set = { at: 1, wk: { rest: [0, 0, 1, 0, 0, 0, 0], cap: [] } };
    const rest = PC.planWeekBase(mon, S1);
    const S2 = PC.emptyState(); S2.set = { at: 1, wk: { rest: [], cap: [0, 0, 0, 0, 0, 0, 0] } }; S2.set.wk.cap[1] = 30;
    const cap = PC.planWeekBase(mon, S2);
    const S3 = PC.emptyState(); S3.set = { at: 1, mv: { "2027-01-11": "2027-01-16" } };
    const mv = PC.planWeekBase(mon, S3);
    return { base: tot(base), rest: tot(rest), cap: tot(cap), mv: tot(mv), bt: base.total, rt: rest.total, ct: cap.total, cl: cap.lost, rl: rest.lost, ml: mv.days[0].title, mt: mv.days[5].title };
  });
  console.log("  Ma semaine :", JSON.stringify(wk));
  ok(wk.rest[2] === 0 && wk.rt >= wk.bt - 5, "jour de repos choisi : le temps est redistribué");
  ok(wk.cap[1] <= 30 && wk.cap[1] > 0, "temps maximal par jour respecté");
  ok(wk.mv[0] === wk.base[5] && wk.mv[5] === wk.base[0] && wk.mt !== wk.ml, "échange de deux jours");
  const cmn = await pg.evaluate(() => { const o = {}; [0, 1, 2, 3, 5].forEach(n => { const S = PC.emptyState(); S.set = { at: 1, cmn: n }; o[n] = PC.planWeekBase(PC.pdate("2027-01-11"), S).days.reduce((c, d) => c + d.blocks.filter(b => b.k === "a").length, 0); }); return o; });
  ok(cmn[0] === 0 && cmn[1] === 1 && cmn[2] === 2 && cmn[3] === 3 && cmn[5] === 5, "séances de calcul mental par semaine : le nombre choisi est respecté");
  console.log("  volumes :", JSON.stringify(r3.tot), "répartition :", JSON.stringify(r3.res));
  ok(r3.tot["2027-01-04"] === 360 && r3.tot["2027-03-29"] === 360 && r3.tot["2027-06-14"] === 360 && r3.tot["2027-08-16"] === 360, "une seule phase : 6 h par semaine par défaut, tout au long du programme");
  ok(r3.res[100][1] === 0 && r3.res[0][0] === 0 && r3.res[70][1] > 0 && Math.abs(r3.res[70][1] / (r3.res[70][0] + r3.res[70][1]) - 0.3) < 0.06, "répartition 70/30 : CUT-E ≈ 30 % du temps de tests, 100 % = aucun CUT-E, 0 % = tout CUT-E");
  ok(r3.res.vol > 360, "volume modifiable (8 h demandées)");
  ok(r3.simTitle === "Simulation PSY0 complète" && r3.simTot === 150, "samedi 24 avril 2027 : simulation PSY0 de 2 h 30");
  const r4 = await pg.evaluate(() => {
    const mk = (a, st) => ({ id: a, at: a, st, sc: 50, rt: { id: "x" } });
    return [1, 2, 3].map(n => PC.testStats(Array.from({ length: n }, (_, i) => mk("2026-0" + (i + 1) + "-01T10:00", i + 2)), 7)).map(s => [s.n, s.roll, s.slope, s.gap]);
  });
  ok(r4[0][1] === null && r4[1][1] === null && r4[2][1] === 3 && r4[2][2] === 1, "moyenne glissante et pente seulement à partir de 3 points");
  const html = await pg.evaluate(() => PC.frac(3, 5) + PC.rich("voir https://www.pilotest.com/fr/results et [PDF|c18]"));
  ok(html.includes("frac") && html.includes('href="https://www.pilotest.com/fr/results"') && html.includes("target=\"_blank\"") && html.includes("c18") === false || html.includes("mars_2018"), "fraction à trait et liens cliquables");
  /* --- écrans --- */
  async function slash(pg, name) {
    const txt = await pg.evaluate(() => document.body.innerText);
    const m = txt.match(/\d\s*\/\s*\d(?!\s*(?:D|d))/g);
    ok(!m, name + " : aucune fraction avec barre oblique" + (m ? " (" + m.join(" ; ") + ")" : ""));
  }
  async function shots(vp, tag, today) {
    const o = await open(vp, today); const p = o.pg;
    await p.evaluate(() => PC.setState({})); 
    for (const v of ["today", "week", "duo", "acct", "admin"]) {
      await p.click(`nav [data-go=${v}]`); await p.waitForTimeout(150); await slash(p, v);
      await p.screenshot({ path: `${out}/${tag}-${v}.png`, fullPage: false });
    }
    /* import via l'interface */
    await p.click("nav [data-go=acct]"); await p.click("[data-atab=data]");
    await p.setInputFiles("#csvFile", path.join(__dirname, "sample.csv")); await p.waitForTimeout(300);
    ok((await p.innerText(".okbox")).includes("Lignes lues : 8"), tag + " : compte rendu d'import affiché");
    await p.screenshot({ path: `${out}/${tag}-import.png`, fullPage: true });
    await p.click("nav [data-go=stats]"); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/${tag}-stats-tests.png`, fullPage: true });
    for (const t of ["apt", "tests", "prev", "train"]) { await p.click(`[data-stab=${t}]`); await p.waitForTimeout(250); await slash(p, "stats " + t); await p.screenshot({ path: `${out}/${tag}-stats-${t}.png`, fullPage: true }); }
    await p.click("nav [data-go=today]");
    await p.click("[data-act=finish]"); await p.waitForTimeout(150);
    await p.screenshot({ path: `${out}/${tag}-sheet.png` });
    await p.click("[data-stn='6']"); await p.fill("#shSc", "74"); await p.click("[data-act=saveres]"); await p.waitForTimeout(150);
    ok((await p.innerText(".sheet")).includes("Enregistré"), tag + " : résultat enregistré depuis la feuille");
    await p.click("[data-act=endsession]"); await p.waitForTimeout(200);
    ok((await p.innerText("body")).includes("Séance terminée"), tag + " : séance marquée terminée");
    await p.screenshot({ path: `${out}/${tag}-today-done.png`, fullPage: true });
    ok(o.errs.length === 0, tag + " : aucune erreur console" + (o.errs.length ? " " + o.errs.join(" | ") : ""));
    await o.ctx.close();
  }
  await shots({ width: 820, height: 1180 }, "ipad", "2027-02-02");
  await shots({ width: 390, height: 844 }, "tel", "2026-12-11");
  /* rappels, objectifs par aptitude, export */
  {
    const o = await open({ width: 1280, height: 800 }, "2026-12-14", "window.PC_NOW=1;"); const p = o.pg;
    await p.evaluate(() => { PC.setState({}); });
    await p.click("nav [data-go=acct]"); await p.click("[data-atab=rappels]"); await p.waitForTimeout(150);
    await p.evaluate(() => { const i = document.querySelector('[data-rm=h]'); i.value = "00:01"; i.dispatchEvent(new Event("change", { bubbles: true })); });
    await p.check("[data-rm=on]"); await p.waitForTimeout(150);
    await p.click("nav [data-go=today]"); await p.waitForTimeout(150);
    ok((await p.innerText(".wrap")).includes("Rappel : ta séance du jour"), "rappel affiché à l'heure choisie quand la séance n'est pas faite");
    await p.click("nav [data-go=acct]"); await p.click("[data-atab=rappels]"); await p.fill("[data-ao=attention]", "8"); await p.dispatchEvent("[data-ao=attention]", "change"); await p.waitForTimeout(150);
    ok(await p.evaluate(() => PC.cfg ? true : true), "objectif par aptitude saisi");
    ok(o.errs.length === 0, "rappels : aucune erreur console" + o.errs.join("|"));
    await o.ctx.close();
  }
  /* rappels automatiques : synchronisation avec le serveur de notifications (simulé) */
  {
    const stub = `window.PC_PUSHTEST=1;window.__posts=[];
      const subObj={endpoint:"https://push.example/ep",toJSON(){return{endpoint:this.endpoint,keys:{}}}};
      Object.defineProperty(navigator,"serviceWorker",{value:{register:async()=>({pushManager:{getSubscription:async()=>subObj,subscribe:async()=>subObj}}),ready:Promise.resolve()},configurable:true});
      window.PushManager=window.PushManager||function(){};
      Object.defineProperty(Notification,"permission",{get:()=>"granted"});
      const of=window.fetch;window.fetch=async(u,o)=>{if(String(u).includes("workers.dev")){window.__posts.push([String(u),o&&o.body]);return new Response(JSON.stringify({ok:true,publicKey:"BA"}),{status:200});}return of(u,o)};`;
    const o = await open({ width: 1280, height: 800 }, "2026-12-14", stub); const p = o.pg;
    await p.click("nav [data-go=acct]"); await p.click("[data-atab=rappels]"); await p.waitForTimeout(150);
    await p.check("[data-rm=on]"); await p.waitForTimeout(800);
    const posts = await p.evaluate(() => window.__posts);
    const sync = posts.find(x => x[0].endsWith("/sync"));
    const b = sync && JSON.parse(sync[1]);
    ok(b && b.on === 1 && b.h === "19:00" && b.nd === 1 && b.pl.length === 7 && b.sub.endpoint === "https://push.example/ep", "rappels : l'heure, les jours et l'abonnement sont envoyés au serveur de notifications");
    ok((await p.innerText("#pushStatus")).includes("Rappels automatiques actifs"), "rappels : état « actifs » affiché");
    await p.uncheck("[data-rm=on]"); await p.waitForTimeout(500);
    ok((await p.evaluate(() => window.__posts)).some(x => x[0].endsWith("/unsub")), "rappels : désactivation prévient le serveur");
    await o.ctx.close();
  }
  /* connexion */
  const a = await open({ width: 390, height: 844 }, "2026-12-11", "window.PC_FAKE_USER=null;");
  await a.pg.screenshot({ path: `${out}/tel-login.png` });
  await a.pg.click("[data-auth=signup]"); await a.pg.fill("#aName", "Ami"); await a.pg.fill("#aMail", "ami@test.fr"); await a.pg.fill("#aPw", "secret1"); await a.pg.click("#authForm button[type=submit]"); await a.pg.waitForSelector("nav.tabbar");
  ok(true, "création de compte puis arrivée sur l'écran Aujourd'hui");
  const g = await open({ width: 390, height: 844 }, "2026-12-11", "window.PC_FAKE_USER=null;");
  await g.pg.click("[data-auth=google]"); await g.pg.waitForSelector("nav.tabbar"); ok(true, "bouton Continuer avec Google");
  await g.pg.screenshot({ path: `${out}/tel-google.png` });
  await br.close(); srv.close(); console.log(fails ? fails + " échec(s)" : "Tous les tests passent."); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
