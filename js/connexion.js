/* Page connexion : validation du formulaire. Pas de vrai compte, la connexion est simulée. */
(function () {
  const { validerConnexion } = window.Utils;
  const form = document.querySelector("#form-connexion");
  const statut = document.querySelector("#connexion-msg");
  const mdp = form.elements.motDePasse;
  const bascule = document.querySelector("#afficher-mdp");

  bascule.addEventListener("click", () => {
    const visible = mdp.type === "password";
    mdp.type = visible ? "text" : "password";
    bascule.textContent = visible ? "Masquer" : "Afficher";
    bascule.setAttribute("aria-pressed", String(visible));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const valeurs = { email: form.elements.email.value, motDePasse: mdp.value };
    const erreurs = validerConnexion(valeurs);

    for (const champ of ["email", "motDePasse"]) {
      form.elements[champ].setAttribute("aria-invalid", String(Boolean(erreurs[champ])));
      document.querySelector(`#${champ}-erreur`).textContent = erreurs[champ] || "";
    }

    const premier = Object.keys(erreurs)[0];
    if (premier) {
      statut.className = "form-msg is-error";
      statut.textContent = "Vérifiez les champs en rouge.";
      form.elements[premier].focus();
      return;
    }

    statut.className = "form-msg is-ok";
    statut.textContent = "Connexion simulée : les comptes ne sont pas encore branchés sur ce site.";
    mdp.value = "";
  });
})();
