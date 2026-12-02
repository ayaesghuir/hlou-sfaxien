// Couche de données unique pour le site et le dashboard.
// - Firebase (Firestore + Auth) quand config.js est rempli
// - Mode démo (localStorage) sinon, pour montrer le projet au client
import { CONFIG } from "./config.js";
import { SEED_SETTINGS, SEED_CATEGORIES, SEED_PRODUCTS } from "./seed.js";

export const DEMO = !CONFIG.firebase.apiKey || CONFIG.firebase.apiKey.startsWith("VOTRE");
const V = "10.14.1";
const strip = ({ id, ...rest }) => rest;

/* ---------------- Compression / upload d'images ---------------- */
export async function compressImage(file, max = 1200, q = 0.82) {
  const bmp = await createImageBitmap(file);
  const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise(r => c.toBlob(b => r(b), "image/webp", q));
}
const blobToDataURL = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); });

async function uploadImage(file) {
  const cl = CONFIG.cloudinary;
  if (cl.cloudName && cl.uploadPreset) {
    const blob = await compressImage(file, 1400, 0.85);
    const fd = new FormData();
    fd.append("file", blob, "photo.webp");
    fd.append("upload_preset", cl.uploadPreset);
    if (cl.folder) fd.append("folder", cl.folder);
    const r = await fetch(`https://api.cloudinary.com/v1_1/${cl.cloudName}/image/upload`, { method: "POST", body: fd });
    if (!r.ok) throw new Error("Échec de l'upload Cloudinary");
    return (await r.json()).secure_url;
  }
  // Sans Cloudinary : image compressée stockée directement dans le document
  const blob = await compressImage(file, 900, 0.75);
  if (blob.size > 500000) throw new Error("Image trop lourde, choisissez une photo plus petite.");
  return blobToDataURL(blob);
}

/* ---------------- Implémentation DÉMO ---------------- */
function demoStore() {
  const K = n => "hs_demo_" + n;
  const read = (n, d) => { try { return JSON.parse(localStorage.getItem(K(n))) ?? d; } catch { return d; } };
  const listeners = {};
  const emit = n => (listeners[n] || []).forEach(cb => cb(get(n)));
  const write = (n, v) => { try { localStorage.setItem(K(n), JSON.stringify(v)); } catch (e) { console.warn(e); } emit(n); };
  if (!read("seeded")) {
    write("settings", SEED_SETTINGS); write("categories", SEED_CATEGORIES); write("products", SEED_PRODUCTS);
    write("orders", []); write("seeded", true);
  }
  addEventListener("storage", e => { if (e.key?.startsWith("hs_demo_")) emit(e.key.slice(8)); });
  const get = n => read(n, n === "settings" ? {} : []);
  const uid = () => Math.random().toString(36).slice(2, 10);
  let authCb = () => {}, user = read("user", null);
  return {
    mode: "demo",
    watch(n, cb) { (listeners[n] ||= []).push(cb); cb(get(n)); return () => listeners[n] = listeners[n].filter(f => f !== cb); },
    watchSettings(cb) { return this.watch("settings", cb); },
    async add(n, data) { const id = uid(); write(n, [...get(n), { ...data, id, createdAt: Date.now() }]); return id; },
    async set(n, id, data) { const l = get(n); const i = l.findIndex(x => x.id === id); i < 0 ? l.push({ ...data, id, createdAt: Date.now() }) : (l[i] = { ...l[i], ...data, updatedAt: Date.now() }); write(n, l); },
    async update(n, id, data) { return this.set(n, id, data); },
    async remove(n, id) { write(n, get(n).filter(x => x.id !== id)); },
    async saveSettings(data) { write("settings", { ...get("settings"), ...data }); },
    async seed() { write("categories", SEED_CATEGORIES); write("products", SEED_PRODUCTS); write("settings", { ...SEED_SETTINGS, ...get("settings") }); },
    async resetDemo() { ["settings", "categories", "products", "orders", "seeded"].forEach(n => localStorage.removeItem(K(n))); location.reload(); },
    onAuth(cb) { authCb = cb; cb(user); },
    async login(email) { user = { uid: "demo", email: email || "admin@demo.tn" }; write("user", user); authCb(user); return user; },
    async logout() { user = null; localStorage.removeItem(K("user")); authCb(null); },
    async isAdmin() { return true; },
    uploadImage
  };
}

/* ---------------- Implémentation FIREBASE ---------------- */
async function firebaseStore() {
  const base = `https://www.gstatic.com/firebasejs/${V}/`;
  const [{ initializeApp }, fs, au] = await Promise.all([
    import(base + "firebase-app.js"), import(base + "firebase-firestore.js"), import(base + "firebase-auth.js")
  ]);
  const app = initializeApp(CONFIG.firebase);
  const db = fs.getFirestore(app);
  const auth = au.getAuth(app);
  const ts = v => (v && v.toMillis ? v.toMillis() : v ?? null);
  const map = d => { const x = d.data(); return { ...x, id: d.id, createdAt: ts(x.createdAt), updatedAt: ts(x.updatedAt) }; };
  let admin = false;

  function q(n, opts = {}) {
    const col = fs.collection(db, n);
    if (n === "products" && !opts.all) return fs.query(col, fs.where("active", "==", true));
    if (n === "orders") return fs.query(col, fs.orderBy("createdAt", "desc"), fs.limit(opts.limit || 500));
    return col;
  }
  return {
    mode: "firebase",
    watch(n, cb, opts = {}) {
      return fs.onSnapshot(q(n, opts), s => cb(s.docs.map(map)), e => { console.error(n, e); opts.onError?.(e); });
    },
    watchSettings(cb) {
      return fs.onSnapshot(fs.doc(db, "settings", "site"), d => cb(d.exists() ? d.data() : {}), e => console.error(e));
    },
    async add(n, data) {
      const ref = await fs.addDoc(fs.collection(db, n), { ...data, createdAt: fs.serverTimestamp() });
      return ref.id;
    },
    async set(n, id, data) { await fs.setDoc(fs.doc(db, n, id), { ...strip(data), updatedAt: fs.serverTimestamp() }, { merge: true }); },
    async update(n, id, data) { await fs.updateDoc(fs.doc(db, n, id), { ...strip(data), updatedAt: fs.serverTimestamp() }); },
    async remove(n, id) { await fs.deleteDoc(fs.doc(db, n, id)); },
    async saveSettings(data) { await fs.setDoc(fs.doc(db, "settings", "site"), { ...data, updatedAt: fs.serverTimestamp() }, { merge: true }); },
    async seed() {
      const b = fs.writeBatch(db);
      SEED_CATEGORIES.forEach(c => b.set(fs.doc(db, "categories", c.id), strip(c)));
      SEED_PRODUCTS.forEach(p => b.set(fs.doc(db, "products", p.id), { ...strip(p), createdAt: fs.serverTimestamp() }));
      b.set(fs.doc(db, "settings", "site"), SEED_SETTINGS, { merge: true });
      await b.commit();
    },
    onAuth(cb) { au.onAuthStateChanged(auth, async u => { admin = u ? await this.isAdmin(u) : false; cb(u && admin ? u : u ? { ...u, notAdmin: true } : null); }); },
    async login(email, pw) { return (await au.signInWithEmailAndPassword(auth, email, pw)).user; },
    async logout() { await au.signOut(auth); },
    async resetPassword(email) { await au.sendPasswordResetEmail(auth, email); },
    async isAdmin(u) { try { return (await fs.getDoc(fs.doc(db, "admins", u.uid))).exists(); } catch { return false; } },
    uploadImage
  };
}

export const store = DEMO ? demoStore() : await firebaseStore().catch(e => { console.error("Firebase indisponible, mode démo", e); return demoStore(); });

// Résout un chemin d'image relatif au site depuis n'importe quelle page
export const imgUrl = (u, prefix = "") => !u ? "" : /^(https?:|data:|blob:)/.test(u) ? u : prefix + u;
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
