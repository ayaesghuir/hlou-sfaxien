// Données de départ (importées par le dashboard au premier lancement,
// et utilisées par le site si Firebase ne répond pas).
export const SEED_SETTINGS = {
  phone: "28240737",
  whatsapp: "21628240737",
  instagram: "https://www.instagram.com/hlou_sfaxien_amira_kh/",
  instagramHandle: "@hlou_sfaxien_amira_kh",
  facebook: "https://www.facebook.com/share/1Cpxd5XJYU/",
  zone: "Sfax, Tunisie",
  orderMode: "whatsapp",          // whatsapp | site | both
  minLeadDays: 1,                 // délai minimum avant la date souhaitée
  acceptOrders: true,
  closedMsgFr: "Les commandes sont fermées pour le moment. Revenez très vite !",
  closedMsgAr: "الطلبات مسكّرة توّا. ارجعولنا قريب!",
  bannerOn: false,
  bannerFr: "",
  bannerAr: ""
};

export const SEED_CATEGORIES = [
  { id: "traditionnel", fr: "Hlou 3arbi", ar: "حلو عربي", order: 1, active: true },
  { id: "chocolat", fr: "Chocolat", ar: "شوكولا", order: 2, active: true },
  { id: "sables", fr: "Sablés", ar: "صابلي", order: 3, active: true },
  { id: "gateaux", fr: "Gâteaux", ar: "قاطو", order: 4, active: true },
  { id: "occasions", fr: "Coffrets", ar: "علب المناسبات", order: 5, active: true }
];

const P = (id, cat, img, fr, ar, extra = {}) => ({
  id, cat, image: `img/${img}.webp`, fr, ar, price: null, unitFr: "", unitAr: "",
  descFr: "", descAr: "", active: true, featured: false, pos: "center", ...extra
});

export const SEED_PRODUCTS = [
  P("mlabes", "traditionnel", "mlabes-sfax", "Mlabbes de Sfax", "ملبّس صفاقسي", { featured: true }),
  P("pistache-rose", "traditionnel", "coffret-pistache-rose", "Bouchées pistache & rose", "حلو عربي بالفستق والورد", { featured: true }),
  P("carres-pistache", "traditionnel", "carres-pistache", "Carrés pistache & amande", "مربعات الفستق واللوز", { featured: true }),
  P("halwa-aid", "traditionnel", "halwa-aid", "Bouchées glacées de l'Aïd", "حلو العيد"),
  P("rocher", "chocolat", "rocher-chocolat-framboise", "Rocher chocolat & framboise", "حمصية روشي شوكولا وفرامبواز", { price: 12, unitFr: "la boîte", unitAr: "العلبة", featured: true, pos: "center 75%" }),
  P("coffret-choco", "chocolat", "coffret-chocolat-noisettes", "Coffret chocolat noisette", "علبة شوكولا بالبندق"),
  P("bouchees-choco", "chocolat", "carres-chocolat-noisettes", "Bouchées chocolat noisette", "قطع شوكولا بالبندق"),
  P("pack-sable", "sables", "pack-sable-12", "Pack sablés · 12 pièces", "باك صابلي 12 قطعة", { price: 4, unitFr: "le pack", unitAr: "الباك" }),
  P("sable-couronne", "sables", "sables-chocolat", "Sablés couronne chocolat", "صابلي بالشوكولا"),
  P("gateau-pistache", "gateaux", "gateau-pistache", "Gâteau pistache", "قاطو بالفستق", { featured: true }),
  P("sweet-table", "gateaux", "table-anniversaire", "Sweet table anniversaire", "طاولة عيد ميلاد"),
  P("coffret-omra", "occasions", "coffret-omra", "Coffret Omra", "علبة عمرة مقبولة")
].map((p, i) => ({ ...p, order: i + 1 }));

export const STATUSES = [
  { id: "nouvelle", fr: "Nouvelle", color: "#C96F86" },
  { id: "confirmee", fr: "Confirmée", color: "#B8893B" },
  { id: "preparation", fr: "En préparation", color: "#7C6CC4" },
  { id: "prete", fr: "Prête", color: "#2F8F9D" },
  { id: "livree", fr: "Livrée", color: "#5E6E2C" },
  { id: "annulee", fr: "Annulée", color: "#9A8F88" }
];
