import { store, DEMO, imgUrl as _img, esc } from "./store.js";
import { STATUSES, SEED_PRODUCTS, SEED_SETTINGS } from "./seed.js";

{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const img = u => _img(u, "../");
const D = { orders: [], products: [], categories: [], settings: {} };
let route = "dashboard", unsubs = [], ready = { orders: false };
const ui = { ordStatus: "all", ordQ: "", prodCat: "all", prodQ: "", cliQ: "" };

/* ---------------- icônes ---------------- */
const I = {
  dash: '<path d="M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z"/>',
  ord: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"/>',
  prod: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 12h18M12 8v13M7.5 8C5 8 5 4 7.5 4 10 4 12 8 12 8s2-4 4.5-4C19 4 19 8 16.5 8"/>',
  cat: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
  cli: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  set: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>', del: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  star: '<path d="M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.8 5.5 21l2-7.5L2 9h7z"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  wa: '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.5A8.4 8.4 0 1 1 21 11.5z"/>',
  print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>', bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
  dl: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>', money: '<path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', box: '<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/>'
};
const ic = (n, w = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;

/* ---------------- helpers ---------------- */
const ST = Object.fromEntries(STATUSES.map(s => [s.id, s]));
const chip = id => { const s = ST[id] || ST.nouvelle; return `<span class="chip" style="color:${s.color};background:${s.color}1A"><i></i>${s.fr}</span>`; };
const pad = n => String(n).padStart(2, "0");
const dKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => dKey(new Date());
const fDate = s => s ? s.split("-").reverse().join("/") : "—";
const fTime = ms => { if (!ms) return "—"; const d = new Date(ms); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const money = n => (n == null || n === "" || isNaN(n)) ? "—" : `${(+n).toLocaleString("fr-FR", { maximumFractionDigits: 3 })} DT`;
const amount = o => o.finalPrice != null && o.finalPrice !== "" ? +o.finalPrice : (+o.total || 0);
const isLive = o => o.status !== "annulee";
const fPhone = p => String(p || "").replace(/^\+?216/, "").replace(/(\d{2})(\d{3})(\d{3})/, "$1 $2 $3");
const waNum = p => { const d = String(p || "").replace(/\D/g, ""); return d.length === 8 ? "216" + d : d; };
const itemsTxt = o => (o.items || []).map(i => `${i.name} ×${i.qty}`).join(", ");
const catName = id => D.categories.find(c => c.id === id)?.fr || "—";
const slug = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "cat-" + Date.now().toString(36);
let tT; function toast(m, err) { const t = $("#toast"); t.textContent = m; t.className = "toast on" + (err ? " err" : ""); clearTimeout(tT); tT = setTimeout(() => t.className = "toast", 2600); }
const run = async (fn, okMsg) => { try { await fn(); if (okMsg) toast(okMsg); return true; } catch (e) { console.error(e); toast(e.code === "permission-denied" ? "Accès refusé : ce compte n'est pas administrateur." : (e.message || "Erreur"), true); return false; } };
const confirmBox = (title, text, okLabel = "Supprimer") => new Promise(res => {
  modal(`<div class="mh"><h3>${esc(title)}</h3></div><div class="mb"><p>${esc(text)}</p></div>
  <div class="mf"><button class="btn b-sec" data-r="0">Annuler</button><button class="btn b-dan" data-r="1">${esc(okLabel)}</button></div>`, { narrow: true });
  $$("[data-r]", $("#mc")).forEach(b => b.onclick = () => { closeModal(); res(b.dataset.r === "1"); });
});
function modal(html, o = {}) { const mc = $("#mc"); mc.style.width = o.narrow ? "min(440px,100%)" : ""; mc.innerHTML = html; $("#md").classList.add("on"); setTimeout(() => $("input,select,textarea", mc)?.focus(), 60); }
function closeModal() { $("#md").classList.remove("on"); }
$("#md").addEventListener("mousedown", e => { if (e.target.id === "md") closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ---------------- navigation ---------------- */
const ROUTES = [
  { id: "dashboard", t: "Tableau de bord", i: "dash" }, { id: "commandes", t: "Commandes", i: "ord" },
  { id: "produits", t: "Produits", i: "prod" }, { id: "categories", t: "Catégories", i: "cat" },
  { id: "clients", t: "Clients", i: "cli" }, { id: "parametres", t: "Paramètres", i: "set" }
];
function renderNav() {
  const n = D.orders.filter(o => o.status === "nouvelle").length;
  $("#nav").innerHTML = ROUTES.map(r => `<a href="#${r.id}" class="${r.id === route ? "on" : ""}">${ic(r.i)}${r.t}${r.id === "commandes" && n ? `<span class="badge">${n}</span>` : ""}</a>`).join("");
  document.title = (n ? `(${n}) ` : "") + "Dashboard — Hlou Sfaxien";
}
function go() {
  route = (location.hash.slice(1) || "dashboard"); if (!ROUTES.some(r => r.id === route)) route = "dashboard";
  document.body.classList.remove("menu"); renderNav(); render(); scrollTo(0, 0);
}
addEventListener("hashchange", go);
$("#menuBtn").onclick = () => document.body.classList.toggle("menu");
document.addEventListener("click", e => { if (document.body.classList.contains("menu") && !e.target.closest(".sb,#menuBtn")) document.body.classList.remove("menu"); });

const demoBar = () => DEMO || store.mode === "demo" ? `<div class="demo-bar"><span>Mode démo : les données restent dans ce navigateur. Ajoutez la config Firebase dans js/config.js pour passer en production.</span><button id="resetDemo">Réinitialiser la démo</button></div>` : "";
const head = (t, p, acts = "") => `${demoBar()}<div class="top"><div><h1>${t}</h1>${p ? `<p>${p}</p>` : ""}</div><div class="acts">${acts}</div></div>`;

function render() {
  const v = $("#view");
  const f = { dashboard: vDash, commandes: vOrders, produits: vProducts, categories: vCats, clients: vClients, parametres: vSettings }[route];
  v.innerHTML = f();
  $("#resetDemo", v)?.addEventListener("click", async () => { if (await confirmBox("Réinitialiser la démo ?", "Toutes les données de démo de ce navigateur seront remises à zéro.", "Réinitialiser")) store.resetDemo(); });
  afterRender[route]?.();
}
const afterRender = {};

/* ================= DASHBOARD ================= */
function vDash() {
  const t = today(), now = new Date(), mKey = t.slice(0, 7);
  const oDay = D.orders.filter(o => o.createdAt && dKey(new Date(o.createdAt)) === t);
  const pending = D.orders.filter(o => o.status === "nouvelle");
  const month = D.orders.filter(o => o.createdAt && dKey(new Date(o.createdAt)).startsWith(mKey) && ["confirmee", "preparation", "prete", "livree"].includes(o.status));
  const ca = month.reduce((a, o) => a + amount(o), 0);
  const act = D.products.filter(p => p.active !== false).length;
  const upcoming = D.orders.filter(o => o.date && o.date >= t && !["livree", "annulee"].includes(o.status)).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6);
  const qty = {}; D.orders.filter(isLive).forEach(o => (o.items || []).forEach(i => qty[i.id] = (qty[i.id] || 0) + (+i.qty || 0)));
  const top = Object.entries(qty).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const max = top[0]?.[1] || 1;
  const greet = now.getHours() < 12 ? "Bonjour" : now.getHours() < 18 ? "Bon après-midi" : "Bonsoir";
  const notifBtn = "Notification" in window && Notification.permission === "default" ? `<button class="btn b-sec" id="notif">${ic("bell")}Activer les alertes</button>` : "";
  const kpi = (ico, col, label, val, sub) => `<div class="panel kpi"><small><i style="background:${col}1F;color:${col}">${ic(ico, 2)}</i>${label}</small><b>${val}</b><span>${sub}</span></div>`;
  return head(`${greet} Amira`, now.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }), `${notifBtn}<a class="btn b-pri" href="#commandes" id="goNew">${ic("plus", 2)}Commande téléphone</a>`) + `
  <div class="kpis">
    ${kpi("ord", "#C96F86", "Commandes aujourd'hui", oDay.length, `${D.orders.length} au total`)}
    ${kpi("clock", "#B8893B", "À confirmer", pending.length, pending.length ? "à traiter en priorité" : "tout est à jour")}
    ${kpi("money", "#5E6E2C", "Chiffre du mois", money(ca), `${month.length} commandes confirmées`)}
    ${kpi("box", "#7C6CC4", "Produits en ligne", act, `${D.products.length - act} masqués`)}
  </div>
  <div class="dash">
    <div style="display:grid;gap:20px;align-content:start">
      <div class="panel"><div class="ph"><h2>Commandes des 14 derniers jours</h2><small>par jour de réception</small></div><div class="pb"><div class="chart" id="chart"></div></div></div>
      <div class="panel"><div class="ph"><h2>Dernières commandes</h2><a href="#commandes" style="color:var(--gold);font-weight:700;font-size:.88rem">Tout voir →</a></div>
        <div class="list">${D.orders.slice(0, 5).map(o => `<div class="it" data-ord="${esc(o.id)}" style="cursor:pointer"><div class="t"><b>${esc(o.name)} <small class="ltr" style="font-weight:500">· ${esc(o.number || "")}</small></b><small>${esc(itemsTxt(o)).slice(0, 90)}</small></div>${chip(o.status)}</div>`).join("") || `<div class="empty">Aucune commande pour le moment.</div>`}</div></div>
    </div>
    <div style="display:grid;gap:20px;align-content:start">
      <div class="panel"><div class="ph"><h2>À préparer bientôt</h2><small>par date souhaitée</small></div>
        <div class="list">${upcoming.map(o => { const d = new Date(o.date + "T12:00"); return `<div class="it" data-ord="${esc(o.id)}" style="cursor:pointer"><div class="when">${d.toLocaleDateString("fr-FR", { weekday: "short" })}<small>${pad(d.getDate())}/${pad(d.getMonth() + 1)}</small></div><div class="t"><b>${esc(o.name)}</b><small>${esc(o.occasion || itemsTxt(o)).slice(0, 60)}</small></div>${chip(o.status)}</div>`; }).join("") || `<div class="empty" style="padding:30px">Rien de prévu pour les prochains jours.</div>`}</div></div>
      <div class="panel"><div class="ph"><h2>Produits les plus demandés</h2></div>
        <div class="list">${top.map(([id, q]) => { const p = D.products.find(x => x.id === id); return `<div class="it">${p ? `<img src="${esc(img(p.image))}" alt="">` : ""}<div class="t"><b>${esc(p?.fr || id)}</b><div class="bar"><i style="width:${q / max * 100}%"></i></div></div><b class="num">${q}</b></div>`; }).join("") || `<div class="empty" style="padding:30px">Les statistiques apparaîtront avec les premières commandes.</div>`}</div></div>
    </div>
  </div>`;
}
afterRender.dashboard = () => {
  $("#notif")?.addEventListener("click", async () => { await Notification.requestPermission(); render(); });
  $("#goNew").onclick = e => { e.preventDefault(); location.hash = "commandes"; setTimeout(orderForm, 50); };
  const box = $("#chart"); if (!box) return;
  const days = [...Array(14)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return d; });
  const counts = days.map(d => D.orders.filter(o => o.createdAt && dKey(new Date(o.createdAt)) === dKey(d)).length);
  const draw = () => {
    const W = box.clientWidth, H = box.clientHeight, pb = 26, pt = 18, max = Math.max(4, ...counts);
    const bw = W / 14, sm = W < 480;
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}">
      ${[0, .5, 1].map(f => `<line x1="0" x2="${W}" y1="${pt + (H - pb - pt) * (1 - f)}" y2="${pt + (H - pb - pt) * (1 - f)}" stroke="#E9DFD1" stroke-dasharray="${f ? "3 4" : ""}"/>`).join("")}
      ${counts.map((c, i) => { const h = (H - pb - pt) * c / max, x = i * bw + bw * .2, w = bw * .6, y = H - pb - h, isT = i === 13;
        return `<rect x="${x}" y="${y}" width="${w}" height="${Math.max(h, c ? 3 : 0)}" rx="${Math.min(6, w / 3)}" fill="${isT ? "#C96F86" : "#B8893B"}" opacity="${isT ? 1 : .8}"><title>${days[i].toLocaleDateString("fr-FR")} : ${c} commande(s)</title></rect>
        ${c ? `<text x="${x + w / 2}" y="${y - 6}" text-anchor="middle" font-size="11" font-weight="700" fill="#2B1B14">${c}</text>` : ""}
        ${!sm || i % 2 === 1 ? `<text x="${x + w / 2}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#A89688">${days[i].getDate()}</text>` : ""}`; }).join("")}
    </svg>`;
  };
  const ro = new ResizeObserver(draw); ro.observe(box);
};

/* ================= COMMANDES ================= */
function vOrders() {
  const q = ui.ordQ.toLowerCase();
  const list = D.orders.filter(o => (ui.ordStatus === "all" || o.status === ui.ordStatus) && (!q || [o.name, o.phone, o.number, itemsTxt(o)].join(" ").toLowerCase().includes(q)));
  const cnt = id => D.orders.filter(o => id === "all" || o.status === id).length;
  return head("Commandes", "Toutes les commandes du site, de WhatsApp et du téléphone.", `<button class="btn b-pri" id="newOrd">${ic("plus", 2)}Nouvelle commande</button>`) + `
  <div class="panel">
    <div class="ph">
      <div class="seg">${[{ id: "all", fr: "Toutes" }, ...STATUSES].map(s => `<button data-st="${s.id}" class="${ui.ordStatus === s.id ? "on" : ""}">${s.fr}<span>${cnt(s.id)}</span></button>`).join("")}</div>
      <div class="search" style="width:min(280px,100%)">${ic("search")}<input class="in" id="ordQ" placeholder="Nom, téléphone, n°…" value="${esc(ui.ordQ)}"></div>
    </div>
    ${list.length ? `<table class="tbl"><thead><tr><th>Commande</th><th>Client</th><th class="t-hide">Articles</th><th>Pour le</th><th class="num">Montant</th><th>Statut</th><th></th></tr></thead><tbody>
    ${list.map(o => `<tr class="${o.status === "nouvelle" ? "new" : ""}">
      <td><b class="ltr">${esc(o.number || "—")}</b><br><small style="color:var(--mute)">${fTime(o.createdAt)} · ${o.channel === "site" ? "Site" : o.channel === "manuel" ? "Téléphone" : "WhatsApp"}</small></td>
      <td class="who"><b>${esc(o.name)}</b><small class="ltr">${esc(fPhone(o.phone))}</small></td>
      <td class="c-items t-hide"><div class="items-s">${esc(itemsTxt(o))}</div></td>
      <td>${fDate(o.date)}</td>
      <td class="num"><b>${money(amount(o))}</b>${o.finalPrice == null || o.finalPrice === "" ? `<br><small style="color:var(--mute)">indicatif</small>` : ""}</td>
      <td><select class="st" data-set-st="${esc(o.id)}" style="color:${(ST[o.status] || ST.nouvelle).color}">${STATUSES.map(s => `<option value="${s.id}" ${s.id === o.status ? "selected" : ""}>${s.fr}</option>`).join("")}</select></td>
      <td class="c-acts"><div class="acts"><button class="ib" data-ord="${esc(o.id)}" title="Détails">${ic("eye")}</button><a class="ib" href="https://wa.me/${waNum(o.phone)}" target="_blank" rel="noopener" title="WhatsApp">${ic("wa")}</a><a class="ib" href="tel:${esc(o.phone)}" title="Appeler">${ic("phone")}</a><button class="ib dan" data-del-ord="${esc(o.id)}" title="Supprimer">${ic("del")}</button></div></td>
    </tr>`).join("")}</tbody></table>` : `<div class="empty">${ic("ord", 1.2)}${D.orders.length ? "Aucune commande ne correspond à ce filtre." : "Aucune commande pour le moment. Elles apparaîtront ici en direct."}</div>`}
  </div>`;
}
afterRender.commandes = () => {
  $("#newOrd").onclick = () => orderForm();
  $$("[data-st]").forEach(b => b.onclick = () => { ui.ordStatus = b.dataset.st; render(); });
  const q = $("#ordQ"); q.oninput = () => { ui.ordQ = q.value; render(); const n = $("#ordQ"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
};
document.addEventListener("change", e => {
  const s = e.target.closest("[data-set-st]"); if (!s) return;
  run(() => store.update("orders", s.dataset.setSt, { status: s.value }), `Statut : ${ST[s.value].fr}`);
});
document.addEventListener("click", async e => {
  const v = e.target.closest("[data-ord]"); if (v) { orderDetail(v.dataset.ord); return; }
  const d = e.target.closest("[data-del-ord]");
  if (d && await confirmBox("Supprimer la commande ?", "Cette action est définitive.")) run(() => store.remove("orders", d.dataset.delOrd), "Commande supprimée");
});

function waMsg(o) {
  const ar = o.lang === "ar", n = o.number || "", m = amount(o);
  const T = {
    nouvelle: ar ? `السلام عليكم ${o.name} 🌸 وصلتني طلبيتك ${n}. نأكدلك السوم والتوصيل توّا.` : `Bonjour ${o.name} 🌸 J'ai bien reçu votre commande ${n}. Je vous confirme le prix et la livraison très vite.`,
    confirmee: ar ? `السلام عليكم ${o.name} 🌸 طلبيتك ${n} مأكدة${m ? ` — السوم: ${m} د` : ""}${o.date ? ` — نهار ${fDate(o.date)}` : ""}. يعيشك!` : `Bonjour ${o.name} 🌸 Votre commande ${n} est confirmée${m ? ` — total : ${m} DT` : ""}${o.date ? ` — pour le ${fDate(o.date)}` : ""}. Merci !`,
    preparation: ar ? `${o.name}، طلبيتك ${n} قاعدة تتحضر بكل حب 🍰` : `${o.name}, votre commande ${n} est en préparation avec amour 🍰`,
    prete: ar ? `${o.name}، طلبيتك ${n} جاهزة ✨` : `${o.name}, votre commande ${n} est prête ✨`,
    livree: ar ? `شكراً ${o.name} على ثقتك ❤️ بالصحة والهناء! يعجبنا رأيك.` : `Merci ${o.name} pour votre confiance ❤️ Bonne dégustation ! Votre avis nous fait plaisir.`,
    annulee: ar ? `${o.name}، طلبيتك ${n} تلغات. نتمناو نشوفوك قريب.` : `${o.name}, votre commande ${n} a été annulée. À très bientôt.`
  };
  return T[o.status] || T.nouvelle;
}
function orderDetail(id) {
  const o = D.orders.find(x => x.id === id); if (!o) return;
  modal(`<div class="mh"><div><h3>Commande <span class="ltr">${esc(o.number || "")}</span></h3><small style="color:var(--ink2)">Reçue le ${fTime(o.createdAt)} · ${o.channel === "site" ? "via le site" : o.channel === "manuel" ? "par téléphone" : "via WhatsApp"}</small></div><button class="ib" data-close>${ic("x", 2)}</button></div>
  <div class="mb">
    <dl class="kv"><dt>Client</dt><dd>${esc(o.name)}</dd><dt>Téléphone</dt><dd class="ltr">${esc(fPhone(o.phone))}</dd><dt>Pour le</dt><dd>${fDate(o.date)}</dd><dt>Occasion</dt><dd>${esc(o.occasion || "—")}</dd><dt>Note client</dt><dd style="font-weight:500;white-space:pre-wrap">${esc(o.note || "—")}</dd></dl>
    <div class="panel" style="box-shadow:none"><div class="pb ord-items">${(o.items || []).map(i => `<div class="r"><span><b>${esc(i.name)}</b>${i.nameAr ? ` <small style="color:var(--rose)">${esc(i.nameAr)}</small>` : ""}</span><span class="num">× ${+i.qty}${i.price != null ? ` · ${money(i.price * i.qty)}` : ""}</span></div>`).join("")}
      <div class="r"><span style="color:var(--ink2)">Total indicatif (site)</span><b class="num">${money(o.total)}</b></div></div></div>
    <div class="grid2">
      <label class="f"><span>Prix final (DT) <em>— fixé par vous</em></span><input class="in" id="oPrice" type="number" min="0" step="0.5" inputmode="decimal" value="${o.finalPrice ?? ""}" placeholder="${o.total || ""}"></label>
      <label class="f">Statut<select class="in" id="oSt">${STATUSES.map(s => `<option value="${s.id}" ${s.id === o.status ? "selected" : ""}>${s.fr}</option>`).join("")}</select></label>
    </div>
    <label class="f"><span>Note interne <em>— visible seulement ici</em></span><textarea class="in" id="oNote" placeholder="Acompte reçu, couleur du gâteau…">${esc(o.adminNote || "")}</textarea></label>
  </div>
  <div class="mf" style="justify-content:space-between">
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn b-dan" id="oDel">${ic("del")}Supprimer</button><button class="btn b-sec" id="oPrint">${ic("print")}Imprimer</button></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn b-wa" id="oWa">${ic("wa")}Message WhatsApp</button><button class="btn b-pri" id="oSave">Enregistrer</button></div>
  </div>`);
  const vals = () => ({ finalPrice: $("#oPrice").value === "" ? null : +$("#oPrice").value, status: $("#oSt").value, adminNote: $("#oNote").value.trim() });
  $("[data-close]").onclick = closeModal;
  $("#oSave").onclick = async () => { if (await run(() => store.update("orders", o.id, vals()), "Commande enregistrée")) closeModal(); };
  $("#oWa").onclick = async () => { const v = vals(); await run(() => store.update("orders", o.id, v)); window.open(`https://wa.me/${waNum(o.phone)}?text=${encodeURIComponent(waMsg({ ...o, ...v }))}`, "_blank"); };
  $("#oDel").onclick = async () => { closeModal(); if (await confirmBox("Supprimer la commande ?", "Cette action est définitive.")) run(() => store.remove("orders", o.id), "Commande supprimée"); };
  $("#oPrint").onclick = () => {
    const v = { ...o, ...vals() };
    $("#print").innerHTML = `<h1>حلو صفاقسي — Hlou Sfaxien</h1><p>Tél : ${esc(fPhone(D.settings.phone))}</p><hr><h2>Bon de commande ${esc(v.number || "")}</h2>
    <p><b>Client :</b> ${esc(v.name)} — ${esc(fPhone(v.phone))}<br><b>Pour le :</b> ${fDate(v.date)} ${v.occasion ? "— " + esc(v.occasion) : ""}</p>
    <table><tr><th>Article</th><th>Qté</th><th>Prix</th></tr>${(v.items || []).map(i => `<tr><td>${esc(i.name)}</td><td>${+i.qty}</td><td>${i.price != null ? money(i.price * i.qty) : "—"}</td></tr>`).join("")}</table>
    <p><b>Total : ${money(amount(v))}</b></p>${v.note ? `<p><b>Note :</b> ${esc(v.note)}</p>` : ""}`;
    window.print();
  };
}

function orderForm() {
  const prods = D.products.slice().sort((a, b) => a.fr.localeCompare(b.fr));
  const row = () => `<div class="grid2 ir" style="grid-template-columns:1fr 90px 36px;align-items:end"><label class="f">Produit<select class="in ip">${prods.map(p => `<option value="${esc(p.id)}">${esc(p.fr)}${p.price != null && p.price !== "" ? ` — ${p.price} DT` : ""}</option>`).join("")}</select></label><label class="f">Qté<input class="in iq" type="number" min="1" value="1"></label><button class="ib dan" data-rm title="Retirer">${ic("x", 2)}</button></div>`;
  modal(`<div class="mh"><h3>Nouvelle commande</h3><button class="ib" data-close>${ic("x", 2)}</button></div>
  <div class="mb">
    <div class="grid2"><label class="f">Nom du client<input class="in" id="nName"></label><label class="f">Téléphone<input class="in" id="nPhone" type="tel" inputmode="tel"></label></div>
    <div class="grid3"><label class="f">Pour le<input class="in" id="nDate" type="date"></label><label class="f">Occasion<input class="in" id="nOcc" placeholder="Anniversaire…"></label><label class="f">Prix final (DT)<input class="in" id="nPrice" type="number" min="0" step="0.5" inputmode="decimal"></label></div>
    <div id="nItems" style="display:grid;gap:10px">${row()}</div>
    <button class="btn b-sec" id="nAdd" style="justify-self:start">${ic("plus", 2)}Ajouter un article</button>
    <label class="f">Note<textarea class="in" id="nNote"></textarea></label>
    <div id="nErr" style="color:#b3261e;font-weight:700"></div>
  </div>
  <div class="mf"><button class="btn b-sec" data-close>Annuler</button><button class="btn b-pri" id="nSave">Créer la commande</button></div>`);
  $$("[data-close]").forEach(b => b.onclick = closeModal);
  $("#nAdd").onclick = () => $("#nItems").insertAdjacentHTML("beforeend", row());
  $("#nItems").onclick = e => { const r = e.target.closest("[data-rm]"); if (r && $$(".ir").length > 1) r.closest(".ir").remove(); };
  $("#nSave").onclick = async () => {
    const name = $("#nName").value.trim(), phone = $("#nPhone").value.replace(/[^\d+]/g, "");
    if (!name || phone.length < 8) { $("#nErr").textContent = "Nom et téléphone (8 chiffres) obligatoires."; return; }
    const items = $$(".ir").map(r => { const p = D.products.find(x => x.id === $(".ip", r).value); return { id: p.id, name: p.fr, nameAr: p.ar || "", qty: Math.max(1, +$(".iq", r).value || 1), price: p.price != null && p.price !== "" ? +p.price : null }; });
    const total = items.reduce((a, i) => a + (i.price || 0) * i.qty, 0), d = new Date();
    const o = { number: `HS-${pad(d.getDate())}${pad(d.getMonth() + 1)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`, items, name, phone, date: $("#nDate").value, occasion: $("#nOcc").value.trim(), note: $("#nNote").value.trim(), total, finalPrice: $("#nPrice").value === "" ? null : +$("#nPrice").value, status: "confirmee", channel: "manuel", lang: "fr" };
    if (await run(() => store.add("orders", o), "Commande créée")) closeModal();
  };
}

/* ================= PRODUITS ================= */
function vProducts() {
  const q = ui.prodQ.toLowerCase();
  const list = D.products.filter(p => (ui.prodCat === "all" || p.cat === ui.prodCat) && (!q || `${p.fr} ${p.ar}`.toLowerCase().includes(q))).sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  return head("Produits", `${D.products.length} produits · ${D.products.filter(p => p.active !== false).length} visibles sur le site`, `${D.products.length ? "" : `<button class="btn b-gold" id="seed">Importer les produits de départ</button>`}<button class="btn b-pri" id="newProd">${ic("plus", 2)}Nouveau produit</button>`) + `
  <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px">
    <div class="seg">${[{ id: "all", fr: "Tous" }, ...D.categories].map(c => `<button data-pc="${esc(c.id)}" class="${ui.prodCat === c.id ? "on" : ""}">${esc(c.fr)}</button>`).join("")}</div>
    <div class="search" style="width:min(260px,100%)">${ic("search")}<input class="in" id="prodQ" placeholder="Rechercher…" value="${esc(ui.prodQ)}"></div>
  </div>
  ${list.length ? `<div class="pgrid">${list.map(p => `<article class="panel pc">
    <div class="im"><img src="${esc(img(p.image))}" alt="" loading="lazy" style="object-position:${esc(p.pos || "center")}">
      <div class="flags">${p.featured ? `<span class="chip" style="background:#fff;color:var(--gold)">★ Accueil</span>` : ""}<span class="chip" style="background:#fff;color:var(--ink2)">${esc(catName(p.cat))}</span></div>
      ${p.active === false ? `<div class="off">Masqué du site</div>` : ""}</div>
    <div class="bd"><h3>${esc(p.fr)}</h3><div class="ar" dir="rtl">${esc(p.ar || "")}</div></div>
    <div class="ft"><span class="price ${p.price != null && p.price !== "" ? "" : "q"}">${p.price != null && p.price !== "" ? `${money(p.price)}${p.unitFr ? ` <small style="font-weight:500;color:var(--ink2)">/ ${esc(p.unitFr)}</small>` : ""}` : "Prix sur demande"}</span>
      <span style="display:flex;align-items:center;gap:2px"><label class="sw" title="Visible sur le site"><input type="checkbox" data-act="${esc(p.id)}" ${p.active !== false ? "checked" : ""}><span></span></label>
      <button class="ib" data-feat="${esc(p.id)}" title="Mettre en avant sur l'accueil" style="${p.featured ? "color:var(--gold)" : ""}">${ic("star")}</button>
      <button class="ib" data-edit="${esc(p.id)}" title="Modifier">${ic("edit")}</button>
      <button class="ib" data-dup="${esc(p.id)}" title="Dupliquer">${ic("copy")}</button>
      <button class="ib dan" data-delp="${esc(p.id)}" title="Supprimer">${ic("del")}</button></span></div>
  </article>`).join("")}</div>` : `<div class="panel empty">${ic("prod", 1.2)}${D.products.length ? "Aucun produit ne correspond." : "Aucun produit. Importez les produits de départ ou créez le premier."}</div>`}`;
}
afterRender.produits = () => {
  $("#newProd").onclick = () => productForm();
  $("#seed")?.addEventListener("click", () => run(() => store.seed(), "Produits importés"));
  $$("[data-pc]").forEach(b => b.onclick = () => { ui.prodCat = b.dataset.pc; render(); });
  const q = $("#prodQ"); q.oninput = () => { ui.prodQ = q.value; render(); const n = $("#prodQ"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
  $$("[data-act]").forEach(c => c.onchange = () => run(() => store.update("products", c.dataset.act, { active: c.checked }), c.checked ? "Produit visible" : "Produit masqué"));
  $$("[data-feat]").forEach(b => b.onclick = () => { const p = D.products.find(x => x.id === b.dataset.feat); run(() => store.update("products", p.id, { featured: !p.featured }), p.featured ? "Retiré de l'accueil" : "Mis en avant sur l'accueil"); });
  $$("[data-edit]").forEach(b => b.onclick = () => productForm(D.products.find(x => x.id === b.dataset.edit)));
  $$("[data-dup]").forEach(b => b.onclick = () => { const p = D.products.find(x => x.id === b.dataset.dup); const { id, createdAt, updatedAt, ...rest } = p; run(() => store.add("products", { ...rest, fr: p.fr + " (copie)", active: false, order: D.products.length + 1 }), "Produit dupliqué (masqué)"); });
  $$("[data-delp]").forEach(b => b.onclick = async () => { const p = D.products.find(x => x.id === b.dataset.delp); if (await confirmBox(`Supprimer « ${p.fr} » ?`, "Le produit disparaîtra du site. Les anciennes commandes restent intactes.")) run(() => store.remove("products", p.id), "Produit supprimé"); });
};

function productForm(p) {
  const e = p || { fr: "", ar: "", cat: D.categories[0]?.id || "", price: null, unitFr: "", unitAr: "", descFr: "", descAr: "", image: "", active: true, featured: false, pos: "center", order: D.products.length + 1 };
  let image = e.image;
  const lib = [...new Set(SEED_PRODUCTS.map(x => x.image).concat(["img/sable-chocolat-zoom.webp"]))];
  modal(`<div class="mh"><h3>${p ? "Modifier le produit" : "Nouveau produit"}</h3><button class="ib" data-close>${ic("x", 2)}</button></div>
  <div class="mb">
    <div class="imgpick">
      <div class="pv" id="pv">Aucune photo</div>
      <div style="display:grid;gap:10px">
        <label class="btn b-sec" style="justify-self:start;cursor:pointer">${ic("dl")}Choisir une photo<input type="file" id="pFile" accept="image/*" hidden></label>
        <small style="color:var(--ink2)">Ou une photo déjà sur le site :</small>
        <div class="lib">${lib.map(u => `<img src="${esc(img(u))}" data-u="${esc(u)}" alt="">`).join("")}</div>
        <label class="f">Cadrage de la photo<select class="in" id="pPos">${[["center", "Centre"], ["center 25%", "Haut"], ["center 75%", "Bas"]].map(([v, l]) => `<option value="${v}" ${e.pos === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
      </div>
    </div>
    <div class="grid2"><label class="f">Nom (français)<input class="in" id="pFr" value="${esc(e.fr)}" maxlength="80"></label><label class="f">الاسم (عربي)<input class="in" id="pAr" dir="rtl" value="${esc(e.ar)}" maxlength="80"></label></div>
    <div class="grid3">
      <label class="f">Catégorie<select class="in" id="pCat">${D.categories.map(c => `<option value="${esc(c.id)}" ${c.id === e.cat ? "selected" : ""}>${esc(c.fr)}</option>`).join("")}</select></label>
      <label class="f"><span>Prix (DT) <em>— vide = sur demande</em></span><input class="in" id="pPrice" type="number" min="0" step="0.5" inputmode="decimal" value="${e.price ?? ""}"></label>
      <label class="f">Ordre d'affichage<input class="in" id="pOrd" type="number" min="1" value="${e.order ?? ""}"></label>
    </div>
    <div class="grid2"><label class="f"><span>Unité <em>— ex. la boîte, le kg</em></span><input class="in" id="pUf" value="${esc(e.unitFr)}"></label><label class="f">الوحدة<input class="in" id="pUa" dir="rtl" value="${esc(e.unitAr)}" placeholder="العلبة، الكيلو"></label></div>
    <div class="grid2"><label class="f"><span>Description <em>(optionnel)</em></span><textarea class="in" id="pDf" maxlength="300">${esc(e.descFr)}</textarea></label><label class="f">الوصف<textarea class="in" id="pDa" dir="rtl" maxlength="300">${esc(e.descAr)}</textarea></label></div>
    <div class="swl"><div><b>Visible sur le site</b><small>Décochez pour masquer sans supprimer</small></div><label class="sw"><input type="checkbox" id="pAct" ${e.active !== false ? "checked" : ""}><span></span></label></div>
    <div class="swl" style="padding-top:0"><div><b>Mettre en avant sur l'accueil</b><small>Apparaît dans l'arche animée en haut du site</small></div><label class="sw"><input type="checkbox" id="pFeat" ${e.featured ? "checked" : ""}><span></span></label></div>
    <div id="pErr" style="color:#b3261e;font-weight:700"></div>
  </div>
  <div class="mf"><button class="btn b-sec" data-close>Annuler</button><button class="btn b-pri" id="pSave">${p ? "Enregistrer" : "Créer le produit"}</button></div>`);
  const show = () => { const pv = $("#pv"); pv.style.backgroundImage = image ? `url("${img(image)}")` : ""; pv.style.backgroundPosition = $("#pPos").value; pv.textContent = image ? "" : "Aucune photo"; $$(".lib img").forEach(i => i.classList.toggle("on", i.dataset.u === image)); };
  show();
  $$("[data-close]").forEach(b => b.onclick = closeModal);
  $("#pPos").onchange = show;
  $$(".lib img").forEach(i => i.onclick = () => { image = i.dataset.u; show(); });
  $("#pFile").onchange = async ev => {
    const f = ev.target.files[0]; if (!f) return;
    $("#pv").textContent = "Envoi…"; $("#pSave").disabled = true;
    try { image = await store.uploadImage(f); show(); toast("Photo prête"); } catch (er) { toast(er.message, true); show(); }
    $("#pSave").disabled = false;
  };
  $("#pSave").onclick = async () => {
    const fr = $("#pFr").value.trim();
    if (!fr) { $("#pErr").textContent = "Le nom en français est obligatoire."; return; }
    if (!image) { $("#pErr").textContent = "Ajoutez une photo."; return; }
    const data = { fr, ar: $("#pAr").value.trim(), cat: $("#pCat").value, price: $("#pPrice").value === "" ? null : +$("#pPrice").value, unitFr: $("#pUf").value.trim(), unitAr: $("#pUa").value.trim(), descFr: $("#pDf").value.trim(), descAr: $("#pDa").value.trim(), image, pos: $("#pPos").value, order: +$("#pOrd").value || D.products.length + 1, active: $("#pAct").checked, featured: $("#pFeat").checked };
    $("#pSave").disabled = true;
    if (await run(() => p ? store.update("products", p.id, data) : store.add("products", data), p ? "Produit enregistré" : "Produit créé")) closeModal();
    else $("#pSave").disabled = false;
  };
}

/* ================= CATÉGORIES ================= */
function vCats() {
  const list = D.categories.slice().sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  return head("Catégories", "Les filtres de la collection sur le site.", `<button class="btn b-pri" id="newCat">${ic("plus", 2)}Nouvelle catégorie</button>`) + `
  <div class="panel">${list.length ? `<table class="tbl"><thead><tr><th>Nom</th><th>عربي</th><th class="num">Produits</th><th class="num">Ordre</th><th>Visible</th><th></th></tr></thead><tbody>
  ${list.map(c => `<tr><td><b>${esc(c.fr)}</b></td><td dir="rtl" style="text-align:left">${esc(c.ar || "")}</td><td class="num">${D.products.filter(p => p.cat === c.id).length}</td><td class="num">${c.order ?? ""}</td>
  <td><label class="sw"><input type="checkbox" data-cact="${esc(c.id)}" ${c.active !== false ? "checked" : ""}><span></span></label></td>
  <td class="c-acts"><div class="acts"><button class="ib" data-cedit="${esc(c.id)}">${ic("edit")}</button><button class="ib dan" data-cdel="${esc(c.id)}">${ic("del")}</button></div></td></tr>`).join("")}</tbody></table>` : `<div class="empty">Aucune catégorie.</div>`}</div>`;
}
afterRender.categories = () => {
  $("#newCat").onclick = () => catForm();
  $$("[data-cedit]").forEach(b => b.onclick = () => catForm(D.categories.find(c => c.id === b.dataset.cedit)));
  $$("[data-cact]").forEach(c => c.onchange = () => run(() => store.update("categories", c.dataset.cact, { active: c.checked }), "Catégorie mise à jour"));
  $$("[data-cdel]").forEach(b => b.onclick = async () => {
    const c = D.categories.find(x => x.id === b.dataset.cdel), n = D.products.filter(p => p.cat === c.id).length;
    if (n) { toast(`Impossible : ${n} produit(s) utilisent « ${c.fr} ». Déplacez-les d'abord.`, true); return; }
    if (await confirmBox(`Supprimer « ${c.fr} » ?`, "La catégorie disparaîtra des filtres du site.")) run(() => store.remove("categories", c.id), "Catégorie supprimée");
  });
};
function catForm(c) {
  modal(`<div class="mh"><h3>${c ? "Modifier la catégorie" : "Nouvelle catégorie"}</h3><button class="ib" data-close>${ic("x", 2)}</button></div>
  <div class="mb"><div class="grid2"><label class="f">Nom (français)<input class="in" id="cFr" value="${esc(c?.fr || "")}"></label><label class="f">الاسم (عربي)<input class="in" id="cAr" dir="rtl" value="${esc(c?.ar || "")}"></label></div>
  <label class="f">Ordre<input class="in" id="cOrd" type="number" min="1" value="${c?.order ?? D.categories.length + 1}"></label><div id="cErr" style="color:#b3261e;font-weight:700"></div></div>
  <div class="mf"><button class="btn b-sec" data-close>Annuler</button><button class="btn b-pri" id="cSave">Enregistrer</button></div>`, { narrow: true });
  $$("[data-close]").forEach(b => b.onclick = closeModal);
  $("#cSave").onclick = async () => {
    const fr = $("#cFr").value.trim(); if (!fr) { $("#cErr").textContent = "Nom obligatoire."; return; }
    const data = { fr, ar: $("#cAr").value.trim(), order: +$("#cOrd").value || 99, active: c?.active ?? true };
    let id = c?.id || slug(fr); while (!c && D.categories.some(x => x.id === id)) id += "-2";
    if (await run(() => store.set("categories", id, data), "Catégorie enregistrée")) closeModal();
  };
}

/* ================= CLIENTS ================= */
function clients() {
  const m = new Map();
  D.orders.forEach(o => {
    const k = String(o.phone || "").replace(/\D/g, "").slice(-8) || o.name;
    const c = m.get(k) || { name: o.name, phone: o.phone, n: 0, spent: 0, last: 0, occ: new Set() };
    c.n++; if (isLive(o)) c.spent += amount(o); if ((o.createdAt || 0) > c.last) { c.last = o.createdAt || 0; c.name = o.name; }
    if (o.occasion) c.occ.add(o.occasion); m.set(k, c);
  });
  return [...m.values()].sort((a, b) => b.last - a.last);
}
function vClients() {
  const q = ui.cliQ.toLowerCase(), all = clients();
  const list = all.filter(c => !q || `${c.name} ${c.phone}`.toLowerCase().includes(q));
  return head("Clients", `${all.length} clients · ${all.filter(c => c.n > 1).length} fidèles (2 commandes ou plus)`, `<button class="btn b-sec" id="csv">${ic("dl")}Exporter (CSV)</button>`) + `
  <div class="panel"><div class="ph"><h2>Carnet clients</h2><div class="search" style="width:min(280px,100%)">${ic("search")}<input class="in" id="cliQ" placeholder="Nom ou téléphone…" value="${esc(ui.cliQ)}"></div></div>
  ${list.length ? `<table class="tbl"><thead><tr><th>Client</th><th class="num">Commandes</th><th class="num">Total</th><th class="t-hide">Occasions</th><th>Dernière</th><th></th></tr></thead><tbody>
  ${list.map(c => `<tr><td class="who"><b>${esc(c.name)} ${c.n > 1 ? `<span class="chip" style="color:var(--gold);background:#B8893B1A">fidèle</span>` : ""}</b><small class="ltr">${esc(fPhone(c.phone))}</small></td><td class="num">${c.n}</td><td class="num"><b>${money(c.spent)}</b></td><td class="t-hide" style="color:var(--ink2)">${esc([...c.occ].join(", ") || "—")}</td><td>${fTime(c.last).split(" ")[0]}</td>
  <td class="c-acts"><div class="acts"><a class="ib" href="https://wa.me/${waNum(c.phone)}" target="_blank" rel="noopener">${ic("wa")}</a><a class="ib" href="tel:${esc(c.phone)}">${ic("phone")}</a></div></td></tr>`).join("")}</tbody></table>` : `<div class="empty">${ic("cli", 1.2)}Les clients apparaissent automatiquement avec leurs commandes.</div>`}</div>`;
}
afterRender.clients = () => {
  const q = $("#cliQ"); q.oninput = () => { ui.cliQ = q.value; render(); const n = $("#cliQ"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
  $("#csv").onclick = () => {
    const rows = [["Nom", "Téléphone", "Commandes", "Total DT", "Dernière commande"], ...clients().map(c => [c.name, c.phone, c.n, c.spent, fTime(c.last)])];
    const csv = "﻿" + rows.map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(";")).join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = `clients-hlou-sfaxien-${today()}.csv`; a.click();
  };
};

/* ================= PARAMÈTRES ================= */
function vSettings() {
  const s = { ...SEED_SETTINGS, ...D.settings }, v = k => esc(s[k] ?? "");
  const mode = s.orderMode || "whatsapp";
  return head("Paramètres", "Tout ce qui s'affiche sur le site se règle ici.", `<button class="btn b-pri" id="sSave">Enregistrer</button>`) + `
  <div style="display:grid;gap:20px;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));align-items:start">
    <div class="panel"><div class="ph"><h2>Commandes</h2></div><div class="pb" style="display:grid;gap:14px">
      <div class="swl" style="padding:0"><div><b>Accepter les commandes</b><small>Désactivez pendant les congés ou quand le carnet est plein</small></div><label class="sw"><input type="checkbox" id="sAcc" ${s.acceptOrders !== false ? "checked" : ""}><span></span></label></div>
      <label class="f">Comment les clients commandent</label>
      <div class="seg" id="sMode">${[["whatsapp", "WhatsApp"], ["site", "Sur le site"], ["both", "Les deux"]].map(([k, l]) => `<button type="button" data-m="${k}" class="${mode === k ? "on" : ""}">${l}</button>`).join("")}</div>
      <small style="color:var(--ink2);margin-top:-6px">Dans tous les cas, chaque commande est enregistrée ici dans le dashboard.</small>
      <label class="f">Délai minimum avant livraison (jours)<input class="in" id="sLead" type="number" min="0" max="30" value="${v("minLeadDays")}"></label>
      <div class="grid2"><label class="f">Message si fermé<textarea class="in" id="sCf">${v("closedMsgFr")}</textarea></label><label class="f">الرسالة بالعربي<textarea class="in" id="sCa" dir="rtl">${v("closedMsgAr")}</textarea></label></div>
    </div></div>
    <div class="panel"><div class="ph"><h2>Contact & réseaux</h2></div><div class="pb" style="display:grid;gap:14px">
      <div class="grid2"><label class="f">Téléphone<input class="in" id="sPh" value="${v("phone")}" inputmode="tel"></label><label class="f"><span>WhatsApp <em>(avec 216)</em></span><input class="in" id="sWa" value="${v("whatsapp")}" inputmode="tel"></label></div>
      <label class="f">Lien Instagram<input class="in" id="sIg" value="${v("instagram")}"></label>
      <label class="f">Nom Instagram affiché<input class="in" id="sIgh" value="${v("instagramHandle")}"></label>
      <label class="f">Lien Facebook<input class="in" id="sFb" value="${v("facebook")}"></label>
      <label class="f">Zone / adresse<input class="in" id="sZone" value="${v("zone")}"></label>
    </div></div>
    <div class="panel"><div class="ph"><h2>Bandeau d'annonce</h2><small>en haut du site</small></div><div class="pb" style="display:grid;gap:14px">
      <div class="swl" style="padding:0"><div><b>Afficher le bandeau</b><small>Ex. « Commandes de l'Aïd ouvertes jusqu'au 20 »</small></div><label class="sw"><input type="checkbox" id="sBan" ${s.bannerOn ? "checked" : ""}><span></span></label></div>
      <label class="f">Texte (français)<input class="in" id="sBf" value="${v("bannerFr")}" maxlength="140"></label>
      <label class="f">النص بالعربي<input class="in" id="sBa" dir="rtl" value="${v("bannerAr")}" maxlength="140"></label>
    </div></div>
    <div class="panel"><div class="ph"><h2>Compte</h2></div><div class="pb" style="display:grid;gap:12px">
      <p>Connectée en tant que <b>${esc(window.__user?.email || "")}</b></p>
      ${store.resetPassword ? `<button class="btn b-sec" id="sPw" style="justify-self:start">Recevoir un lien pour changer le mot de passe</button>` : ""}
    </div></div>
  </div>`;
}
afterRender.parametres = () => {
  let mode = D.settings.orderMode || SEED_SETTINGS.orderMode;
  $$("#sMode button").forEach(b => b.onclick = () => { mode = b.dataset.m; $$("#sMode button").forEach(x => x.classList.toggle("on", x === b)); });
  $("#sPw")?.addEventListener("click", () => run(() => store.resetPassword(window.__user.email), "Email envoyé"));
  $("#sSave").onclick = () => {
    const val = id => $(id).value.trim();
    run(() => store.saveSettings({
      acceptOrders: $("#sAcc").checked, orderMode: mode, minLeadDays: Math.max(0, +$("#sLead").value || 0), closedMsgFr: val("#sCf"), closedMsgAr: val("#sCa"),
      phone: val("#sPh").replace(/\D/g, ""), whatsapp: val("#sWa").replace(/\D/g, ""), instagram: val("#sIg"), instagramHandle: val("#sIgh"), facebook: val("#sFb"), zone: val("#sZone"),
      bannerOn: $("#sBan").checked, bannerFr: val("#sBf"), bannerAr: val("#sBa")
    }), "Paramètres enregistrés");
  };
};

/* ================= ALERTES NOUVELLES COMMANDES ================= */
let known = null;
function beep() { try { const a = new AudioContext(), o = a.createOscillator(), g = a.createGain(); o.connect(g); g.connect(a.destination); o.frequency.value = 880; g.gain.setValueAtTime(.15, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + .6); o.start(); o.stop(a.currentTime + .6); } catch {} }
function checkNew(list) {
  const ids = new Set(list.map(o => o.id));
  if (known) {
    const fresh = list.filter(o => !known.has(o.id) && o.status === "nouvelle");
    fresh.forEach(o => {
      toast(`Nouvelle commande de ${o.name} !`); beep();
      if ("Notification" in window && Notification.permission === "granted") new Notification("Nouvelle commande — Hlou Sfaxien", { body: `${o.name} · ${itemsTxt(o)}`.slice(0, 120), icon: "../img/mlabes-sfax.webp" });
    });
  }
  known = ids;
}

/* ================= AUTH & DÉMARRAGE ================= */
function startData() {
  unsubs.forEach(u => u && u()); unsubs = [];
  const keepFocus = () => { const a = document.activeElement; return a && a.id && ["ordQ", "prodQ", "cliQ"].includes(a.id) ? null : true; };
  const refresh = () => { renderNav(); if (!$("#md").classList.contains("on") && keepFocus() && route !== "parametres") render(); };
  unsubs.push(store.watch("orders", l => { D.orders = l.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)); checkNew(D.orders); refresh(); }));
  unsubs.push(store.watch("products", l => { D.products = l; refresh(); }, { all: true }));
  unsubs.push(store.watch("categories", l => { D.categories = l.sort((a, b) => (a.order ?? 99) - (b.order ?? 99)); refresh(); }));
  unsubs.push(store.watchSettings(s => { const first = !Object.keys(D.settings).length; D.settings = s; if (first && route === "parametres") render(); }));
}
function showLogin(msg) {
  $("#app").hidden = true; $("#login").hidden = false;
  $("#lgDemo").hidden = !(DEMO || store.mode === "demo");
  $("#lgErr").textContent = msg || "";
}
store.onAuth(u => {
  if (!u) return showLogin();
  if (u.notAdmin) { store.logout(); return showLogin("Ce compte n'a pas les droits administrateur."); }
  window.__user = u;
  $("#login").hidden = true; $("#app").hidden = false;
  $("#me").textContent = u.email || "";
  startData(); go();
});
$("#lgForm").onsubmit = async e => {
  e.preventDefault();
  const b = $("#lgBtn"); b.disabled = true; $("#lgErr").textContent = "";
  try { await store.login($("#lgEmail").value.trim(), $("#lgPw").value); }
  catch (er) { $("#lgErr").textContent = /invalid|wrong|user-not-found|credential/.test(er.code || "") ? "Email ou mot de passe incorrect." : er.code === "auth/too-many-requests" ? "Trop de tentatives, réessayez plus tard." : (er.message || "Erreur de connexion"); }
  b.disabled = false;
};
$("#lgReset").onclick = async () => {
  const em = $("#lgEmail").value.trim(); if (!em) { $("#lgErr").textContent = "Entrez votre email d'abord."; return; }
  if (!store.resetPassword) { $("#lgErr").textContent = "Indisponible en mode démo."; return; }
  try { await store.resetPassword(em); $("#lgErr").style.color = "var(--pist)"; $("#lgErr").textContent = "Lien envoyé, vérifiez votre boîte mail."; } catch (er) { $("#lgErr").textContent = er.message; }
};
$("#logout").onclick = () => { unsubs.forEach(u => u && u()); unsubs = []; known = null; store.logout(); };
}
