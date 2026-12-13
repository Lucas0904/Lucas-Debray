// Faux Firebase en mémoire, uniquement pour les tests dans le navigateur (jamais chargé par l'appli).
window.PC_BACKEND = (function () {
  const db = { users: {}, state: {}, results: {}, admins: { u1: true } };
  let cb = null, cur = window.PC_FAKE_USER === null ? null : { uid: "u1", email: "lucas@test.fr", name: "Lucas" };
  const B = {
    onAuth(f) { cb = f; setTimeout(() => f(cur), 0); return () => {}; },
    async signIn(e) { cur = { uid: "u1", email: e, name: "Lucas" }; cb(cur); },
    async signInGoogle() { cur = { uid: "u3", email: "g@test.fr", name: "Google Lucas" }; cb(cur); },
    async signUp(e, p, n) { cur = { uid: "u2", email: e, name: n }; cb(cur); },
    async reset() {}, async signOut() { cur = null; cb(null); },
    async isAdmin(uid) { return !!db.admins[uid]; },
    async loadAll(uid) { return { state: db.state[uid] || null, results: Object.values(db.results[uid] || {}) }; },
    async saveState(uid, s) { db.state[uid] = JSON.parse(JSON.stringify(s)); },
    async saveResults(uid, l) { db.results[uid] = db.results[uid] || {}; l.forEach(r => db.results[uid][r.id] = { ...r }); },
    async logLogin(uid, e) { const o = db.users[uid] || {}; db.users[uid] = { ...o, cx: [...(o.cx || []), e].slice(-50), n: (o.n || 0) + 1, first: o.first || e.t }; },
    async cmPublish(code, uid, o) { window.PC_CM_PLAN = { code, uid, ...o }; },
    async cmItems(code) { return (window.PC_CM_ITEMS || []).filter(x => !x._del); },
    async cmDelItem(code, id) { (window.PC_CM_ITEMS || []).forEach(x => { if (x.id === id) x._del = 1; }); },
    async cmUnlink() { window.PC_CM_PLAN = null; },
    async saveProfile(uid, o) { db.users[uid] = { ...(db.users[uid] || {}), ...o }; },
    async getProfile(uid) { return db.users[uid] || null; },
    async createInvite() {}, async getInvite() { return null; }, async removeInvite() {}, async acceptInvite() {},
    async listColl(uid, sub) { return window.PC_FAKE_FRIENDS && sub === "following" ? window.PC_FAKE_FRIENDS : []; },
    async addFollowing() {}, async removeFriend() {}, async saveShared() {},
    async getShared() { return window.PC_FAKE_SHARED || null; },
    async listUsers() { return Object.keys(db.users).map(id => ({ id, ...db.users[id] })); },
    async exportUser(uid) { return { v: 1, uid, profile: db.users[uid], state: db.state[uid], results: Object.values(db.results[uid] || {}) }; },
    async restoreUser() {}, async resetUser() {}, async deleteUser() {},
    _db: db
  };
  return B;
})();
