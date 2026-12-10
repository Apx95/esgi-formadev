/* Page panier : liste des formations ajoutées, total et suppression. */
(function () {
  const { FORMATIONS } = window.CATALOGUE;
  const { formaterPrix, formaterDuree, totalPanier } = window.Utils;
  const Panier = window.Panier;
  const $ = (s) => document.querySelector(s);

  function afficher() {
    // on ignore les id qui ne sont plus dans le catalogue
    const ids = Panier.lire().filter((id) => FORMATIONS.some((f) => f.id === id));
    const formations = ids.map((id) => FORMATIONS.find((f) => f.id === id));

    $("#panier").hidden = formations.length === 0;
    $("#panier-vide").hidden = formations.length > 0;

    $("#lignes").innerHTML = formations.map((f) => `
      <li class="cart__item" data-testid="ligne-panier">
        <div class="cover cover--${f.couleur}" aria-hidden="true">${f.sigle.replace(/</g, "&lt;")}</div>
        <div class="cart__info">
          <h2 class="cart__title"><a href="formation.html?id=${f.id}">${f.titre}</a></h2>
          <p>${f.niveau} · ${formaterDuree(f.heures)}</p>
        </div>
        <span class="price">${formaterPrix(f.prix)}</span>
        <button class="btn btn--plain btn--sm" type="button" data-retirer="${f.id}">Retirer<span class="sr-only"> ${f.titre}</span></button>
      </li>`).join("");

    $("[data-nb]").textContent = formations.length;
    $("[data-total]").textContent = formaterPrix(totalPanier(ids, FORMATIONS));
  }

  $("#lignes").addEventListener("click", (e) => {
    const bouton = e.target.closest("[data-retirer]");
    if (!bouton) return;
    const id = bouton.dataset.retirer;
    const f = FORMATIONS.find((x) => x.id === id);
    Panier.ecrire(Panier.lire().filter((x) => x !== id));
    Panier.majCompteur();
    afficher();
    Panier.notifier(`« ${f ? f.titre : id} » retirée du panier.`);
    $("h1").focus(); // sinon le focus est perdu avec le bouton supprimé
  });

  $("#commander").addEventListener("click", () => {
    Panier.notifier("Commande fictive : le paiement n'est pas branché sur ce site.");
  });

  // si le panier change dans un autre onglet
  window.addEventListener("storage", afficher);
  afficher();
})();
