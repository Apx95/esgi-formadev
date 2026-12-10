/* Page contact : validation du formulaire (nom, e-mail, message). */
(function () {
  const { validerContact } = window.Utils;
  const form = document.querySelector("#form-contact");
  const statut = document.querySelector("#contact-msg");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const valeurs = Object.fromEntries(new FormData(form));
    const erreurs = validerContact(valeurs);

    for (const champ of ["nom", "email", "message"]) {
      const input = form.elements[champ];
      input.setAttribute("aria-invalid", String(Boolean(erreurs[champ])));
      document.querySelector(`#${champ}-erreur`).textContent = erreurs[champ] || "";
    }

    const premier = Object.keys(erreurs)[0];
    if (premier) {
      statut.className = "form-msg is-error";
      statut.textContent = "Le formulaire contient des erreurs.";
      form.elements[premier].focus();
      return;
    }

    statut.className = "form-msg is-ok";
    statut.textContent = `Merci ${valeurs.nom.trim()}, votre message a bien été pris en compte.`;
    form.reset();
  });

  // on retire l'erreur dès que l'utilisateur corrige le champ
  form.addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid") !== "true") return;
    const erreur = validerContact(Object.fromEntries(new FormData(form)))[e.target.name];
    if (!erreur) {
      e.target.setAttribute("aria-invalid", "false");
      document.querySelector(`#${e.target.name}-erreur`).textContent = "";
    }
  });
})();
