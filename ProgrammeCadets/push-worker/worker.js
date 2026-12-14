// Rappels automatiques de Programme Cadets (Cloudflare Worker + espace KV nommé SUBS + déclencheur cron toutes les 15 minutes).
// Rien de personnel n'est stocké : un identifiant d'appareil aléatoire, l'adresse d'envoi du navigateur, l'heure choisie,
// les jours de séance, les jours déjà faits et les aptitudes qui stagnent.
const ORIGIN = "https://lucas0904.github.io";
const SUBJECT = "https://lucas0904.github.io/Lucas-Debray/ProgrammeCadets/";
const MAX_SUBS = 300;
const enc = new TextEncoder();

function b64u(buf) { let s = ""; new Uint8Array(buf).forEach((b) => { s += String.fromCharCode(b); }); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
function unb64u(s) { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return Uint8Array.from(atob(s), (c) => c.charCodeAt(0)); }

async function vapid(env) {
  let raw = await env.SUBS.get("vapid"), jwk;
  if (!raw) {
    const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    jwk = await crypto.subtle.exportKey("jwk", kp.privateKey);
    await env.SUBS.put("vapid", JSON.stringify(jwk));
  } else jwk = JSON.parse(raw);
  const pub = new Uint8Array(65); pub[0] = 4; pub.set(unb64u(jwk.x), 1); pub.set(unb64u(jwk.y), 33);
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  return { key: key, publicKey: b64u(pub) };
}
async function authHeader(env, endpoint) {
  const v = await vapid(env);
  const head = b64u(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const body = b64u(enc.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: SUBJECT })));
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, v.key, enc.encode(head + "." + body));
  return "vapid t=" + head + "." + body + "." + b64u(sig) + ", k=" + v.publicKey;
}
async function hash(s) { return b64u(await crypto.subtle.digest("SHA-256", enc.encode(s))).slice(0, 20); }
const clip = (s, n) => String(s == null ? "" : s).slice(0, n);
const ID_RE = /^[A-Za-z0-9_-]{12,40}$/, TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/, DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/* Heure locale d'un abonné : date, minutes depuis minuit et jour de la semaine (lundi = 0) */
function localParts(now, tz) {
  let f; try { f = new Intl.DateTimeFormat("en-GB", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23" }); }
  catch (e) { f = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23" }); }
  const o = {}; f.formatToParts(now).forEach((p) => { o[p.type] = p.value; });
  return { date: o.year + "-" + o.month + "-" + o.day, min: +o.hour * 60 + +o.minute, wd: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(o.weekday) };
}
/* Faut-il prévenir cet abonné maintenant ? Renvoie le message, ou null. */
export function decide(sub, now) {
  if (!sub || !sub.on || !sub.endpoint) return null;
  const lp = localParts(now, sub.tz), hh = String(sub.h || "19:00").split(":");
  if (sub.n === lp.date) return null;                         // déjà prévenu aujourd'hui
  if (lp.min < (+hh[0]) * 60 + (+hh[1])) return null;       // pas encore l'heure
  if (lp.min > (+hh[0]) * 60 + (+hh[1]) + 180) return null; // trop tard : on ne prévient pas plus de 3 h après
  if (!sub.pl || sub.pl[lp.wd] !== 1) return null;           // jour sans séance
  if (sub.nd && (sub.done || []).indexOf(lp.date) >= 0) return null; // déjà faite
  let body = "Ouvre Programme Cadets pour ta séance du jour.";
  if (lp.wd === 6 && sub.stag && sub.stag.length && sub.sg !== lp.date) body = "Stagnation : " + sub.stag.join(", ") + ". " + body;
  return { title: "Ta séance du jour t'attend", body: body, date: lp.date, stag: lp.wd === 6 && sub.stag && sub.stag.length };
}
async function push(env, sub) {
  const r = await fetch(sub.endpoint, { method: "POST", headers: { Authorization: await authHeader(env, sub.endpoint), TTL: "21600", Urgency: "normal" } });
  return r.status;
}
export async function runCron(env, now) {
  let cursor, sent = 0;
  do {
    const l = await env.SUBS.list({ prefix: "sub:", cursor: cursor });
    for (const k of l.keys) {
      const raw = await env.SUBS.get(k.name); if (!raw) continue;
      let sub; try { sub = JSON.parse(raw); } catch (e) { continue; }
      const m = decide(sub, now); if (!m) continue;
      const id = k.name.slice(4);
      await env.SUBS.put("last:" + id, JSON.stringify({ title: m.title, body: m.body }), { expirationTtl: 172800 });
      let st = 0; try { st = await push(env, sub); } catch (e) {}
      if (st === 404 || st === 410) { await env.SUBS.delete(k.name); await env.SUBS.delete("last:" + id); continue; }
      sub.n = m.date; if (m.stag) sub.sg = m.date;
      await env.SUBS.put(k.name, JSON.stringify(sub)); sent++;
    }
    cursor = l.list_complete ? undefined : l.cursor;
  } while (cursor);
  return sent;
}

export default {
  async fetch(req, env) {
    const cors = { "Access-Control-Allow-Origin": ORIGIN, "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Vary": "Origin" };
    const json = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: Object.assign({ "Content-Type": "application/json", "Cache-Control": "no-store" }, cors) });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    const url = new URL(req.url);
    try {
      if (url.pathname === "/config") return json({ publicKey: (await vapid(env)).publicKey });
      if (url.pathname === "/last") {
        const id = url.searchParams.get("id") || "";
        const raw = ID_RE.test(id) ? await env.SUBS.get("last:" + id) : null;
        return json(raw ? JSON.parse(raw) : { title: "Programme Cadets", body: "Ouvre l'appli pour ta séance du jour." });
      }
      if (url.pathname === "/sync" && req.method === "POST") {
        const raw = await req.text(); if (raw.length > 6000) return json({ error: "size" }, 413);
        const b = JSON.parse(raw), id = String(b.id || "");
        if (!ID_RE.test(id)) return json({ error: "id" }, 400);
        const key = "sub:" + id, prevRaw = await env.SUBS.get(key), prev = prevRaw ? JSON.parse(prevRaw) : null;
        const ep = b.sub && typeof b.sub.endpoint === "string" && b.sub.endpoint.indexOf("https://") === 0 ? b.sub.endpoint : (prev && prev.endpoint);
        if (!ep) return json({ error: "subscription" }, 400);
        if (!prev) { const l = await env.SUBS.list({ prefix: "sub:", limit: MAX_SUBS + 1 }); if (l.keys.length >= MAX_SUBS) return json({ error: "limit" }, 429); }
        const rec = {
          endpoint: ep, on: b.on ? 1 : 0, h: TIME_RE.test(b.h) ? b.h : "19:00", nd: b.nd ? 1 : 0,
          tz: clip(b.tz, 40) || "Europe/Paris",
          pl: Array.isArray(b.pl) && b.pl.length === 7 ? b.pl.map((x) => (x ? 1 : 0)) : [1, 1, 1, 1, 1, 1, 0],
          done: (Array.isArray(b.done) ? b.done : []).filter((d) => DATE_RE.test(d)).slice(-10),
          stag: (Array.isArray(b.stag) ? b.stag : []).map((x) => clip(x, 30)).slice(0, 6),
          n: prev ? prev.n : "", sg: prev ? prev.sg : ""
        };
        await env.SUBS.put(key, JSON.stringify(rec));
        return json({ ok: true });
      }
      if (url.pathname === "/test" && req.method === "POST") {
        const id = String((await req.json()).id || ""); if (!ID_RE.test(id)) return json({ error: "id" }, 400);
        const raw = await env.SUBS.get("sub:" + id); if (!raw) return json({ error: "inconnu" }, 404);
        if (await env.SUBS.get("t:" + id)) return json({ error: "trop vite" }, 429);
        await env.SUBS.put("t:" + id, "1", { expirationTtl: 60 });
        await env.SUBS.put("last:" + id, JSON.stringify({ title: "Notification de test", body: "Ça marche : les rappels arriveront ici." }), { expirationTtl: 3600 });
        let st = 0; try { st = await push(env, JSON.parse(raw)); } catch (e) { st = -1; }
        return json({ ok: st >= 200 && st < 300, status: st });
      }
      if (url.pathname === "/unsub" && req.method === "POST") {
        const id = String((await req.json()).id || ""); if (!ID_RE.test(id)) return json({ error: "id" }, 400);
        await env.SUBS.delete("sub:" + id); await env.SUBS.delete("last:" + id); return json({ ok: true });
      }
      return json({ error: "not found" }, 404);
    } catch (e) { return json({ error: "server" }, 500); }
  },
  async scheduled(event, env) { await runCron(env, new Date()); }
};
