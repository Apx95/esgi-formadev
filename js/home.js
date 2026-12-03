/* Page d'accueil : catalogue filtrable et inscription à la lettre d'information. */
(function () {
  const { FORMATIONS, CATEGORIES } = window.CATALOGUE;
  const { filtrerFormations, formaterPrix, formaterDuree, emailValide } = window.Utils;
  const grille = document.querySelector("#grille");
  const compteur = document.querySelector("#resultats");
  const vide = document.querySelector("#vide");
  const recherche = document.querySelector("#recherche");
  const tri = document.querySelector("#tri");
  const filtres = [...document.querySelectorAll("[data-filter]")];
  let categorie = "toutes";

  const carte = (f) => `
    <li>
      <article class="card" data-testid="carte-formation">
        <div class="cover cover--${f.couleur}" aria-hidden="true">${f.sigle.replace(/</g, "&lt;")}</div>
        <div class="card__body">
          <div class="card__meta">
            <span class="tag">${CATEGORIES[f.categorie]}</span>
            <span class="tag tag--neutral">${f.niveau}</span>
            <span class="tag tag--neutral">${formaterDuree(f.heures)}</span>
          </div>
          <h3><a class="card__link" href="formation.html?id=${f.id}">${f.titre}</a></h3>
          <p>${f.resume}</p>
          <div class="card__foot">
            <span class="price">${formaterPrix(f.prix)}</span>
            <button class="btn btn--sm" type="button" data-add="${f.id}">Ajouter<span class="sr-only"> ${f.titre} au panier</span></button>
          </div>
        </div>
      </article>
    </li>`;

  function afficher() {
    const liste = filtrerFormations(FORMATIONS, { categorie, recherche: recherche.value, tri: tri.value });
    grille.innerHTML = liste.map(carte).join("");
    compteur.textContent = `${liste.length} formation${liste.length > 1 ? "s" : ""}`;
    vide.hidden = liste.length > 0;
  }

  function choisir(valeur) {
    categorie = valeur;
    filtres.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === valeur)));
    afficher();
  }

  filtres.forEach((b) => b.addEventListener("click", () => choisir(b.dataset.filter)));
  recherche.addEventListener("input", afficher);
  tri.addEventListener("change", afficher);
  document.querySelector("#reinitialiser").addEventListener("click", () => {
    recherche.value = "";
    tri.value = "defaut";
    choisir("toutes");
    recherche.focus();
  });

  const form = document.querySelector("#newsletter");
  const email = form.querySelector("input");
  const message = form.querySelector(".form-msg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = emailValide(email.value);
    email.setAttribute("aria-invalid", String(!ok));
    message.className = `form-msg ${ok ? "is-ok" : "is-error"}`;
    message.textContent = ok
      ? "Adresse valide. L'envoi réel sera branché pendant le cours."
      : "Saisissez une adresse e-mail valide, par exemple prenom@domaine.fr.";
    if (ok) form.reset(); else email.focus();
  });

  afficher();
})();
