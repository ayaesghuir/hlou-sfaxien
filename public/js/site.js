import { store, imgUrl, esc } from "./store.js";
import { SEED_SETTINGS, SEED_CATEGORIES, SEED_PRODUCTS } from "./seed.js";

{
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

let S = { ...SEED_SETTINGS };
let CATS = SEED_CATEGORIES.filter(c => c.active);
let P = SEED_PRODUCTS.filter(p => p.active);

const OCC = {
  fr: ["Sans occasion particulière", "Anniversaire", "Aïd", "Retour de Omra", "Fiançailles / mariage", "Fin d'année", "Autre"],
  ar: ["بدون مناسبة", "عيد ميلاد", "العيد", "عمرة", "خطوبة / عرس", "رأس العام", "أخرى"]
};
const T = {
  ar: { n1: 'حكايتنا', n2: 'المجموعة', n3: 'المناسبات', n4: 'كيفاش تطلب', cta1: 'كوّن علبتك', h_eye: 'مصنوع باليد في صفاقس', h_sub: 'Chaque pièce, un bonheur fait avec amour.', h_lead: 'حلويات صفاقسية تقليدية بلمسة عصرية: ملبّس، صابلي، شوكولا، قاطو وعلب لكل المناسبات.', f1: 'صنع دار', f2: 'أصناف مختلفة', f3: 'توصيل سريع', s_eye: 'حكايتنا', s_p1: 'حلو صفاقسي هو مطبخ أميرة: وصفات بلادنا اللي نلقاوها على طاولة العيد والأفراح في صفاقس، محضّرة باليد وبمكونات مختارة.', s_p2: 'فستق، لوز، شوكولا، ماء ورد… نحافظو على المذاق الأصلي ونعطيوه تقديم عصري، باش كل علبة تفرّح قبل ما تتحل.', v1: 'مصنوع بحب', v1s: 'محضّر باليد وبكميات صغيرة', v2: 'وصفات صفاقسية', v2s: 'الطعم الحقيقي للحلو الصفاقسي', v3: 'جاهز للهدية', v3s: 'علب أنيقة لكل مناسبة', c_alt: 'La collection', c_t: 'مجموعتنا', c_p: 'زيد الحلو اللي يعجبك بـ <b>+</b> باش تكوّن علبتك، ومن بعد ابعث الطلب.', o_alt: 'Pour chaque occasion', o_t: 'لكل مناسبة حلوها', o_p: 'عيد ميلاد، العيد، عمرة ولا رأس العام: نحضرولك الطاولة والعلب والقاطو.', o1: 'Anniversaires', o2: 'Retour de Omra', o3: 'Aïd', o4: "Fin d'année", st_alt: 'Commander', st_t: 'كيفاش تطلب؟', st1: 'كوّن علبتك', st1p: 'اختار الحلو والكميات من المجموعة.', st2: 'اختار النهار', st2p: 'قول المناسبة والنهار اللي تحب فيه الطلب.', st3: 'ابعث الطلب', st3p: 'الطلب يوصل لأميرة جاهز، وهي تأكدلك السوم والتوصيل.', g_t: 'من مطبخ أميرة', cta_p: 'اطلب بالتليفون ولا على واتساب. توصيل سريع في صفاقس.', cta_b: 'حلّ علبتي', k1: 'تليفون', k2: 'المنطقة', ft: 'مصنوع بحب في صفاقس', fab: 'علبتي', bx_t: 'Ma boîte gourmande', fm1: 'الاسم', fm2: 'النهار', fm3: 'المناسبة', fm4: 'ملاحظة (اسم على القاطو، الألوان، العنوان…)', fm5: 'التليفون', tot: 'المجموع التقريبي', tot_s: 'السوم تأكدهولك أميرة', send: 'ابعث على واتساب', send2: 'أكّد الطلب', ok_t: 'الطلب وصل!', ok_p: 'نومرو الطلب:', ok_p2: 'أميرة تكلمك قريب باش تأكدلك السوم والتوصيل.', ok_b: 'باهي', quote: 'السوم عند الطلب', added: 'تزادت للعلبة ✓', empty: 'علبتك فارغة. زيد حلو من المجموعة بالـ +', all: 'الكل', e_name: 'اكتب اسمك من فضلك', e_phone: 'اكتب نومرو تليفون صحيح', e_date: 'اختار نهار من بعد ', e_net: 'صار مشكل، عاود جرّب ولا ابعث على واتساب', mq: ['ملبّس', 'صابلي', 'بقلاوة', 'حمصية شوكولا', 'قاطو عيد ميلاد', 'علب عمرة', 'حلو العيد', 'كنافة'] },
  fr: { mq: ['Mlabbes', 'Sablés', 'Hlou 3arbi', 'Rocher chocolat', "Gâteaux d'anniversaire", 'Coffrets Omra', "Hlou de l'Aïd", 'Kounafa'], quote: 'Prix sur demande', added: 'Ajouté à la boîte ✓', empty: 'Votre boîte est vide. Ajoutez des douceurs avec le + dans la collection.', all: 'Tout', e_name: 'Indiquez votre nom', e_phone: 'Indiquez un numéro de téléphone valide', e_date: 'Choisissez une date à partir du ', e_net: "Erreur d'envoi. Réessayez ou envoyez sur WhatsApp.", tot_s2: 'Prix confirmé par Amira' }
};
$$('[data-i]').forEach(e => { T.fr[e.dataset.i] ??= e.innerHTML; });

let L = 'fr', cat = 'all', box = {};
try { box = JSON.parse(localStorage.getItem('hlou_box') || '{}'); } catch {}
const t = k => T[L][k] ?? T.fr[k];
const pname = p => (L === 'ar' ? p.ar : p.fr) || p.fr || p.ar;
const palt = p => (L === 'ar' ? p.fr : p.ar) || '';
const unit = p => (L === 'ar' ? p.unitAr : p.unitFr) || p.unitFr || '';
const priceTxt = p => p.price != null && p.price !== '' ? `${p.price} DT${unit(p) ? ' <small style="font-weight:400;color:var(--ink-2)">/ ' + esc(unit(p)) + '</small>' : ''}` : esc(t('quote'));

function renderFilters() {
  const list = [{ id: 'all', fr: t('all'), ar: T.ar.all }, ...CATS];
  $('#filters').innerHTML = list.map(c => `<button class="${c.id === cat ? 'on' : ''}" data-c="${esc(c.id)}">${esc(L === 'ar' ? c.ar : c.fr)}</button>`).join('');
}
function renderGrid() {
  const list = P.filter(p => cat === 'all' || p.cat === cat);
  $('#grid').innerHTML = list.map(p => {
    const c = CATS.find(x => x.id === p.cat);
    const d = L === 'ar' ? p.descAr : p.descFr;
    return `<article class="card rv in">
   <div class="ph" data-z="${esc(imgUrl(p.image))}"><img src="${esc(imgUrl(p.image))}" alt="${esc(p.fr)}" loading="lazy" style="object-position:${esc(p.pos || 'center')}">${c ? `<span class="tag">${esc(L === 'ar' ? c.ar : c.fr)}</span>` : ''}</div>
   <div class="bd"><h4>${esc(pname(p))}</h4><div class="alt">${esc(palt(p))}</div>${d ? `<div class="desc">${esc(d)}</div>` : ''}
   <div class="ft"><span class="price ${p.price != null && p.price !== '' ? '' : 'q'}">${priceTxt(p)}</span>
   <button class="add" data-a="${esc(p.id)}" aria-label="Ajouter">+</button></div></div></article>`;
  }).join('') || `<p style="color:var(--ink-2)">—</p>`;
}
const renderMarquee = () => { const w = t('mq').map(x => `<span>${esc(x)}</span>`).join(''); $('#mq').innerHTML = w + w; };
const renderOcc = () => { $('#fOcc').innerHTML = OCC[L].map(o => `<option>${esc(o)}</option>`).join(''); };
const save = () => { try { localStorage.setItem('hlou_box', JSON.stringify(box)); } catch {} };
const ids = () => Object.keys(box).filter(k => box[k] > 0 && P.some(p => p.id === k));
const count = () => ids().reduce((a, k) => a + box[k], 0);

function calcTotal() {
  let sum = 0, unknown = false;
  ids().forEach(id => { const p = P.find(x => x.id === id); if (p.price != null && p.price !== '') sum += +p.price * box[id]; else unknown = true; });
  return { sum, unknown };
}
function renderBox() {
  const list = ids();
  $('#fabN').textContent = count();
  $('#fab').classList.toggle('show', count() > 0);
  const closed = S.acceptOrders === false;
  $('#send').disabled = !list.length || closed;
  $('#sendSite').disabled = !list.length || closed;
  $('#closed').hidden = !closed;
  $('#closed').textContent = L === 'ar' ? S.closedMsgAr || S.closedMsgFr : S.closedMsgFr;
  const mode = S.orderMode || 'whatsapp';
  $('#send').hidden = mode === 'site';
  $('#sendSite').hidden = mode === 'whatsapp';
  $('[data-i="tot_s"]').textContent = mode === 'whatsapp' ? t('tot_s') : (L === 'ar' ? T.ar.tot_s : T.fr.tot_s2);
  if (!list.length) {
    $('#lines').innerHTML = `<div class="empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 12h18M12 8v13M7.5 8C5 8 5 4 7.5 4 10 4 12 8 12 8s2-4 4.5-4C19 4 19 8 16.5 8"/></svg>${esc(t('empty'))}</div>`;
    $('#tot').textContent = '—'; return;
  }
  $('#lines').innerHTML = list.map(id => {
    const p = P.find(x => x.id === id);
    return `<div class="line"><img src="${esc(imgUrl(p.image))}" alt=""><div><b>${esc(pname(p))}</b><small>${priceTxt(p)}</small></div>
    <div class="qty"><button data-q="${esc(id)}" data-d="-1">−</button><span>${box[id]}</span><button data-q="${esc(id)}" data-d="1">+</button></div></div>`;
  }).join('');
  const { sum, unknown } = calcTotal();
  $('#tot').textContent = sum ? (sum + ' DT' + (unknown ? ' +' : '')) : '—';
}
let tt; function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 1600); }
function add(id, btn) { box[id] = (box[id] || 0) + 1; save(); renderBox(); if (btn) { btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop'); } toast(t('added')); }
const openBox = () => { renderBox(); document.body.classList.add('box-open'); };
const closeBox = () => document.body.classList.remove('box-open');

/* ---------- commande ---------- */
const minDate = () => { const d = new Date(); d.setDate(d.getDate() + (+S.minLeadDays || 0)); return d.toISOString().slice(0, 10); };
function collect() {
  const name = $('#fName').value.trim(), phone = $('#fPhone').value.replace(/[^\d+]/g, ''), date = $('#fDate').value;
  const occ = $('#fOcc').value, note = $('#fNote').value.trim();
  const err = m => { $('#err').textContent = m; return null; };
  $('#err').textContent = '';
  if (!name) return err(t('e_name'));
  if (phone.replace('+', '').length < 8) return err(t('e_phone'));
  if (date && date < minDate()) return err(t('e_date') + minDate().split('-').reverse().join('/'));
  const items = ids().map(id => { const p = P.find(x => x.id === id); return { id, name: p.fr, nameAr: p.ar || '', qty: box[id], price: p.price != null && p.price !== '' ? +p.price : null }; });
  const { sum } = calcTotal();
  const d = new Date(), pad = n => String(n).padStart(2, '0');
  const number = `HS-${pad(d.getDate())}${pad(d.getMonth() + 1)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  return { number, items, name, phone, date: date || '', occasion: occ === OCC[L][0] ? '' : occ, note, total: sum, status: 'nouvelle', lang: L };
}
function waText(o) {
  const ar = L === 'ar';
  let m = ar ? 'السلام عليكم أميرة 🌸\nنحب نطلب:\n' : 'Bonjour Amira 🌸\nJe voudrais commander :\n';
  o.items.forEach(i => { m += `• ${ar ? i.nameAr || i.name : i.name} × ${i.qty}\n`; });
  m += (ar ? '\nالاسم: ' : '\nNom : ') + o.name + (ar ? '\nالتليفون: ' : '\nTél : ') + o.phone;
  if (o.date) m += (ar ? '\nالنهار: ' : '\nDate : ') + o.date.split('-').reverse().join('/');
  if (o.occasion) m += (ar ? '\nالمناسبة: ' : '\nOccasion : ') + o.occasion;
  if (o.note) m += (ar ? '\nملاحظة: ' : '\nNote : ') + o.note;
  m += (ar ? '\nرقم الطلب: ' : '\nN° : ') + o.number + (ar ? '\n\nشكراً!' : '\n\nMerci !');
  return m;
}
function clearBox() { box = {}; save(); ['#fNote'].forEach(s => $(s).value = ''); renderBox(); }
function sendWhatsApp() {
  const o = collect(); if (!o) return;
  window.open('https://wa.me/' + (S.whatsapp || '21628240737') + '?text=' + encodeURIComponent(waText(o)), '_blank');
  store.add('orders', { ...o, channel: 'whatsapp' }).catch(e => console.warn('Commande non enregistrée', e));
  clearBox(); closeBox();
}
async function sendSite() {
  const o = collect(); if (!o) return;
  const b = $('#sendSite'); b.disabled = true;
  try {
    await store.add('orders', { ...o, channel: 'site' });
    $('#okN').textContent = o.number; $('#okm').classList.add('on');
    clearBox(); closeBox();
  } catch (e) { console.error(e); $('#err').textContent = t('e_net'); }
  b.disabled = false;
}

/* ---------- paramètres ---------- */
function applySettings() {
  const ph = S.phone || '', fmt = ph.replace(/(\d{2})(\d{3})(\d{3})/, '$1 $2 $3');
  $$('.js-tel').forEach(a => a.href = 'tel:+216' + ph);
  $$('.js-phone').forEach(e => e.textContent = fmt);
  $$('.js-wa').forEach(a => a.href = 'https://wa.me/' + (S.whatsapp || ''));
  $$('.js-ig').forEach(a => { a.href = S.instagram || '#'; a.hidden = !S.instagram; });
  $$('.js-igh').forEach(e => e.textContent = S.instagramHandle || 'Instagram');
  $$('.js-fb').forEach(a => { a.href = S.facebook || '#'; a.hidden = !S.facebook; });
  $('#zoneTxt').textContent = S.zone || '';
  const ann = L === 'ar' ? S.bannerAr || S.bannerFr : S.bannerFr || S.bannerAr;
  $('#ann').hidden = !(S.bannerOn && ann); $('#ann').textContent = ann || '';
  $('#fDate').min = minDate();
  renderBox();
}

/* ---------- langue ---------- */
function setLang(l) {
  L = l; document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i]').forEach(e => { const v = t(e.dataset.i); if (typeof v === 'string') e.innerHTML = v; });
  $('#langBtn').textContent = l === 'ar' ? 'FR' : 'عربي';
  renderFilters(); renderGrid(); renderMarquee(); renderOcc(); applySettings(); renderHero();
  try { localStorage.setItem('hlou_lang', l); } catch {}
}

/* ---------- hero ---------- */
let H = [], hi = 0, heroKey = '';
function renderHero() {
  const list = P.filter(p => p.featured);
  H = list.length ? list : P.slice(0, 4);
  const key = H.map(p => p.id + p.image).join('|');
  if (key !== heroKey) {
    heroKey = key; hi = 0;
    $('#arch').innerHTML = H.map((p, i) => `<img src="${esc(imgUrl(p.image))}" alt="${esc(p.fr)}" class="${i ? '' : 'on'}">`).join('');
  }
  setCaption();
}
function setCaption() { const p = H[hi]; if (!p) return; $('#archName').textContent = pname(p); $('#archAr').textContent = palt(p); }
setInterval(() => {
  const im = $('#arch').children; if (im.length < 2) return;
  im[hi]?.classList.remove('on'); hi = (hi + 1) % im.length; im[hi].classList.add('on'); setCaption();
}, 4200);

/* ---------- galerie (photos fixes + produits ajoutés) ---------- */
const G = ['gateau-pistache', 'mlabes-sfax', 'sable-chocolat-zoom', 'coffret-omra', 'carres-pistache', 'table-anniversaire', 'coffret-chocolat-noisettes', 'rocher-chocolat-framboise', 'halwa-aid', 'carres-chocolat-noisettes', 'sables-chocolat', 'coffret-pistache-rose'].map(n => `img/${n}.webp`);
$('#gal').innerHTML = G.map(g => `<img src="${g}" data-z="${g}" alt="" loading="lazy">`).join('');

/* ---------- événements ---------- */
document.addEventListener('click', e => {
  const a = e.target.closest('[data-a]'); if (a) { add(a.dataset.a, a); return; }
  const q = e.target.closest('[data-q]'); if (q) { const id = q.dataset.q; box[id] = Math.max(0, (box[id] || 0) + +q.dataset.d); if (!box[id]) delete box[id]; save(); renderBox(); return; }
  const c = e.target.closest('[data-c]'); if (c) { cat = c.dataset.c; renderFilters(); renderGrid(); return; }
  const z = e.target.closest('[data-z]'); if (z) { $('#lbImg').src = z.dataset.z; $('#lb').classList.add('on'); return; }
  const tl = e.target.closest('.tile'); if (tl) { if (CATS.some(x => x.id === tl.dataset.f)) cat = tl.dataset.f; renderFilters(); renderGrid(); $('#collection').scrollIntoView(); return; }
  if (e.target.closest('[data-open-box]')) { openBox(); return; }
  if (e.target.closest('[data-close-box]')) { closeBox(); return; }
  if (e.target.closest('#nav a')) $('#nav').classList.remove('open');
});
$('#send').onclick = sendWhatsApp;
$('#sendSite').onclick = sendSite;
$('#okBtn').onclick = () => $('#okm').classList.remove('on');
$('#langBtn').onclick = () => setLang(L === 'fr' ? 'ar' : 'fr');
$('#burger').onclick = () => $('#nav').classList.toggle('open');
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeBox(); $('#lb').classList.remove('on'); $('#okm').classList.remove('on'); } });
addEventListener('scroll', () => $('#hd').classList.toggle('scrolled', scrollY > 30), { passive: true });
$('#yr').textContent = new Date().getFullYear();

const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12 });
$$('.rv').forEach(el => io.observe(el));

let sl = 'fr'; try { sl = localStorage.getItem('hlou_lang') || 'fr'; } catch {}
setLang(sl);

/* ---------- données en direct ---------- */
const byOrder = (a, b) => (a.order ?? 999) - (b.order ?? 999);
store.watchSettings(d => { S = { ...SEED_SETTINGS, ...d }; applySettings(); });
store.watch('categories', l => { if (!l.length) return; CATS = l.filter(c => c.active !== false).sort(byOrder); if (cat !== 'all' && !CATS.some(c => c.id === cat)) cat = 'all'; renderFilters(); renderGrid(); });
store.watch('products', l => { if (!l.length) return; P = l.filter(p => p.active !== false).sort(byOrder); renderGrid(); renderHero(); renderBox(); });

const hideLoader = () => $('#loader').classList.add('done');
if (document.readyState === 'complete') setTimeout(hideLoader, 1200); else addEventListener('load', () => setTimeout(hideLoader, 1500));
setTimeout(hideLoader, 4000);
}
