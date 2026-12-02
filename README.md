# Hlou Sfaxien — site + dashboard (Firebase)

- **Site public** : `public/index.html` (FR/عربي, boîte à composer, commande WhatsApp ou sur le site)
- **Dashboard admin** : `public/admin/` → `https://VOTRE-SITE.web.app/admin`
- **Données** : Firestore (produits, catégories, paramètres, commandes). Connexion : Firebase Auth (email + mot de passe)

Tant que `public/js/config.js` contient `VOTRE_API_KEY`, tout fonctionne en **mode démo** (données gardées dans le navigateur). C'est pratique pour montrer le dashboard à la cliente avant de brancher Firebase.

---

## 1. Créer le projet Firebase (5 min)

1. https://console.firebase.google.com → **Ajouter un projet** → nom : `hlou-sfaxien` (Google Analytics inutile).
2. **Build > Firestore Database** → Créer → mode **production** → région `europe-west1` (ou eur3).
3. **Build > Authentication** → Commencer → activer **E-mail/Mot de passe**.
4. **Authentication > Users > Add user** → email + mot de passe de la cliente (Amira). Copiez son **UID**.
5. **Firestore > Données** → créer la collection `admins` → document dont l'**ID = l'UID** copié → un champ `email` (string) avec son email.
   ➜ Seuls les comptes présents dans `admins` peuvent ouvrir le dashboard.
6. **Paramètres du projet (⚙) > Vos applications > Web (</>)** → enregistrer l'app → copier l'objet `firebaseConfig`.
7. Collez-le dans `public/js/config.js` (bloc `firebase`).
8. Si l'ID du projet n'est pas `hlou-sfaxien`, changez-le aussi dans `.firebaserc`.

## 2. Déployer

```bash
npm install -g firebase-tools     # une seule fois
firebase login
cd hlou-sfaxien-firebase
firebase deploy                    # déploie le site + les règles Firestore
```

Le site est en ligne sur `https://<projet>.web.app`, le dashboard sur `https://<projet>.web.app/admin`.

## 3. Premier lancement du dashboard

1. Connectez-vous sur `/admin` avec le compte créé à l'étape 4.
2. **Produits → « Importer les produits de départ »** : importe les 12 produits, les 5 catégories et les paramètres (téléphone, réseaux…).
3. **Paramètres** : vérifiez le numéro WhatsApp et choisissez le mode de commande.

## 4. Ce que la cliente peut faire

| Page | Fonctions |
|---|---|
| Tableau de bord | commandes du jour, à confirmer, chiffre du mois, graphique 14 jours, commandes à préparer par date, produits les plus demandés, alertes sonores + notifications navigateur |
| Commandes | filtres par statut, recherche, changement de statut, prix final, note interne, message WhatsApp prêt selon le statut, impression du bon, commande téléphone manuelle |
| Produits | ajout/modif/suppression, photo (upload ou bibliothèque), prix ou « sur demande », unité, description FR/AR, masquer, mettre en avant sur l'accueil, dupliquer, ordre |
| Catégories | filtres du site, FR/AR, ordre, visible ou non |
| Clients | carnet construit automatiquement depuis les commandes, clients fidèles, export CSV |
| Paramètres | ouvrir/fermer les commandes, mode WhatsApp / site / les deux, délai minimum, contacts & réseaux, bandeau d'annonce FR/AR, changement de mot de passe |

## 5. Photos des produits

- **Sans configuration** : la photo est compressée (WebP, 900 px) et enregistrée dans le produit. Suffisant pour une vingtaine de produits.
- **Recommandé si beaucoup de produits** : Cloudinary (gratuit). Créez un *upload preset* **non signé**, limité au dossier `hlou-sfaxien`, formats jpg/png/webp, 5 Mo max, puis remplissez `cloudName` et `uploadPreset` dans `config.js`. Ne mettez **jamais** l'API secret dans le code.
- Firebase Storage n'est pas utilisé : il demande maintenant le plan payant Blaze.

## 6. Sécurité (firestore.rules)

- Public : lecture des paramètres, catégories et produits **visibles** uniquement.
- Public : création d'une commande seulement, avec statut `nouvelle`, champs et tailles vérifiés. Le public ne peut ni lire ni modifier les commandes.
- Admins (collection `admins`) : tout le reste.
- La clé `apiKey` de `config.js` n'est pas secrète (c'est normal pour Firebase Web) : la sécurité vient des règles.

## 7. Domaine personnalisé

Hosting → **Ajouter un domaine personnalisé** → suivre les enregistrements DNS (A / TXT) chez le registrar.
"# hlou-sfaxien" 
