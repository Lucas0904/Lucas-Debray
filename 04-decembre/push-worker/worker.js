const ORIGIN = "https://lucas0904.github.io";
const SUBJECT = "https://lucas0904.github.io/Lucas-Debray/04-decembre/";
const enc = new TextEncoder();

function b64u(buf){
  let s = "";
  new Uint8Array(buf).forEach(b => { s += String.fromCharCode(b); });
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function unb64u(s){
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  return Uint8Array.from(atob(s), c => c.charCodeAt(0));
}

async function vapid(env){
  let raw = await env.SUBS.get("vapid");
  let jwk;
  if (!raw) {
    const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    jwk = await crypto.subtle.exportKey("jwk", kp.privateKey);
    await env.SUBS.put("vapid", JSON.stringify(jwk));
  } else {
    jwk = JSON.parse(raw);
  }
  const pub = new Uint8Array(65);
  pub[0] = 4;
  pub.set(unb64u(jwk.x), 1);
  pub.set(unb64u(jwk.y), 33);
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  return { key: key, publicKey: b64u(pub) };
}

async function authHeader(env, endpoint){
  const v = await vapid(env);
  const head = b64u(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const body = b64u(enc.encode(JSON.stringify({
    aud: new URL(endpoint).origin,
    exp: Math.floor(Date.now() / 1000) + 12 * 3600,
    sub: SUBJECT
  })));
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, v.key, enc.encode(head + "." + body));
  return "vapid t=" + head + "." + body + "." + b64u(sig) + ", k=" + v.publicKey;
}

async function pushAll(env, role){
  const list = await env.SUBS.list({ prefix: "sub:" + role + ":" });
  let sent = 0;
  await Promise.all(list.keys.map(async k => {
    const raw = await env.SUBS.get(k.name);
    if (!raw) return;
    const sub = JSON.parse(raw);
    try {
      const r = await fetch(sub.endpoint, {
        method: "POST",
        headers: { Authorization: await authHeader(env, sub.endpoint), TTL: "86400", Urgency: "high" }
      });
      if (r.status === 404 || r.status === 410) await env.SUBS.delete(k.name);
      else if (r.ok) sent++;
    } catch (e) {}
  }));
  return sent;
}

async function hash(s){
  const d = await crypto.subtle.digest("SHA-256", enc.encode(s));
  return b64u(d).slice(0, 20);
}

const clip = (s, n) => String(s == null ? "" : s).slice(0, n);

export default {
  async fetch(req, env){
    const cors = {
      "Access-Control-Allow-Origin": ORIGIN,
      "Access-Control-Allow-Headers": "Content-Type, X-Admin",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Vary": "Origin"
    };
    const json = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: Object.assign({ "Content-Type": "application/json", "Cache-Control": "no-store" }, cors) });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    const url = new URL(req.url);
    const admin = !!env.ADMIN_KEY && req.headers.get("X-Admin") === env.ADMIN_KEY;

    try {
      if (url.pathname === "/config") {
        const v = await vapid(env);
        return json({ publicKey: v.publicKey });
      }

      if (url.pathname === "/last") {
        const role = url.searchParams.get("role") === "lucas" ? "lucas" : "margaux";
        const raw = await env.SUBS.get("last:" + role);
        return json(raw ? JSON.parse(raw) : { title: "Gratte-moi", body: "Du nouveau ♥" });
      }

      if (url.pathname === "/subscribe" && req.method === "POST") {
        const b = await req.json();
        const role = b.role === "lucas" ? "lucas" : "margaux";
        if (role === "lucas" && !admin) return json({ error: "admin" }, 403);
        const sub = b.subscription;
        if (!sub || typeof sub.endpoint !== "string" || sub.endpoint.indexOf("https://") !== 0) return json({ error: "subscription" }, 400);
        const list = await env.SUBS.list({ prefix: "sub:" + role + ":" });
        if (list.keys.length >= 10) return json({ error: "limit" }, 429);
        await env.SUBS.put("sub:" + role + ":" + await hash(sub.endpoint), JSON.stringify({ endpoint: sub.endpoint }));
        return json({ ok: true });
      }

      if (url.pathname === "/event" && req.method === "POST") {
        const b = await req.json();
        const msg = { title: clip(b.title, 60) || "Gratte-moi", body: clip(b.body, 140) };
        await env.SUBS.put("last:lucas", JSON.stringify(msg));
        const sent = await pushAll(env, "lucas");
        return json({ ok: true, sent: sent });
      }

      if (url.pathname === "/send" && req.method === "POST") {
        if (!admin) return json({ error: "admin" }, 403);
        const b = await req.json();
        const role = b.role === "lucas" ? "lucas" : "margaux";
        const msg = { title: clip(b.title, 60) || "Gratte-moi", body: clip(b.body, 140) };
        await env.SUBS.put("last:" + role, JSON.stringify(msg));
        const sent = await pushAll(env, role);
        return json({ ok: true, sent: sent });
      }

      return json({ error: "not found" }, 404);
    } catch (e) {
      return json({ error: "server" }, 500);
    }
  }
};
