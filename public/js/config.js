// ============================================================
//  CONFIGURATION — Hlou Sfaxien
//  1) Collez ici la config de votre projet Firebase
//     (Console Firebase > Paramètres du projet > Vos applications > Web)
//  2) Tant que apiKey commence par "VOTRE", le site et le dashboard
//     tournent en MODE DÉMO (données dans le navigateur).
// ============================================================
export const CONFIG = {
  firebase: {
    apiKey: "AIzaSyALIXvuDR7tBRqmBuvwkOqUpJn3tyUrb14",
    authDomain: "hlou-sfaxien.firebaseapp.com",
    projectId: "hlou-sfaxien",
    storageBucket: "hlou-sfaxien.firebasestorage.app",
    messagingSenderId: "1029315619422",
    appId: "1:1029315619422:web:e53ddf2e16b7c7d29662cf"
  },
  // Optionnel : upload des photos produits sur Cloudinary (gratuit).
  // Créez un "upload preset" NON SIGNÉ limité au dossier ci-dessous.
  // Laissez vide : les photos sont compressées et gardées dans Firestore.
  cloudinary: {
    cloudName: "",
    uploadPreset: "",
    folder: "hlou-sfaxien"
  }
};
