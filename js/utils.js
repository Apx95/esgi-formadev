/* Fonctions pures, sans accès au DOM : testables avec Node. */
(function (root) {
  const normaliser = (texte) => String(texte).normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

  const formaterPrix = (prix) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(prix);

  const formaterDuree = (heures) => `${String(heures).replace(".", ",")} h`;

  function filtrerFormations(liste, { categorie = "toutes", recherche = "", tri = "defaut" } = {}) {
    const q = normaliser(recherche);
    const resultat = liste.filter(
      (f) => (categorie === "toutes" || f.categorie === categorie) && normaliser(`${f.titre} ${f.resume}`).includes(q)
    );
    const tris = {
      "prix-asc": (a, b) => a.prix - b.prix,
      "prix-desc": (a, b) => b.prix - a.prix,
      duree: (a, b) => a.heures - b.heures
    };
    return tris[tri] ? resultat.sort(tris[tri]) : resultat;
  }

  const emailValide = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email).trim());

  // total du panier à partir des identifiants (les id inconnus comptent pour 0)
  const totalPanier = (ids, liste) =>
    ids.reduce((total, id) => total + (liste.find((f) => f.id === id)?.prix ?? 0), 0);

  // renvoie un objet { champ: message } ; vide si tout est bon
  function validerContact({ nom = "", email = "", message = "" } = {}) {
    const erreurs = {};
    if (nom.trim().length < 2) erreurs.nom = "Indiquez votre nom (2 caractères minimum).";
    if (!email.trim()) erreurs.email = "Indiquez votre adresse e-mail.";
    else if (!emailValide(email)) erreurs.email = "Adresse e-mail invalide, par exemple prenom@domaine.fr.";
    if (message.trim().length < 10) erreurs.message = "Votre message doit faire au moins 10 caractères.";
    return erreurs;
  }

  function validerConnexion({ email = "", motDePasse = "" } = {}) {
    const erreurs = {};
    if (!email.trim()) erreurs.email = "Indiquez votre adresse e-mail.";
    else if (!emailValide(email)) erreurs.email = "Adresse e-mail invalide.";
    if (!motDePasse) erreurs.motDePasse = "Indiquez votre mot de passe.";
    else if (motDePasse.length < 8) erreurs.motDePasse = "Le mot de passe fait au moins 8 caractères.";
    return erreurs;
  }

  root.Utils = { normaliser, formaterPrix, formaterDuree, filtrerFormations, emailValide, totalPanier, validerContact, validerConnexion };
  if (typeof module !== "undefined") module.exports = root.Utils;
})(typeof window !== "undefined" ? window : globalThis);
