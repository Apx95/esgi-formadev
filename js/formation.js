/* Page produit : le contenu dépend du paramètre ?id= de l'adresse. */
(function () {
  const { FORMATIONS, CATEGORIES } = window.CATALOGUE;
  const { formaterPrix, formaterDuree } = window.Utils;
  const id = new URLSearchParams(location.search).get("id");
  const f = id ? FORMATIONS.find((x) => x.id === id) : FORMATIONS[0];
  const $ = (s) => document.querySelector(s);
  const texte = (s, v) => document.querySelectorAll(s).forEach((el) => (el.textContent = v));
  const echapper = (v) => v.replace(/</g, "&lt;");

  if (!f) {
    $("#fiche").hidden = true;
    $("#introuvable").hidden = false;
    $(".buybar").hidden = true;
    document.title = "Formation introuvable | FormaDev";
    return;
  }

  document.title = `${f.titre} | FormaDev`;
  $('meta[name="description"]').content = f.resume;
  texte("[data-titre]", f.titre);
  texte("[data-resume]", f.resume);
  texte("[data-prix]", formaterPrix(f.prix));
  texte("[data-duree]", formaterDuree(f.heures));
  texte("[data-niveau]", f.niveau);
  texte("[data-categorie]", CATEGORIES[f.categorie]);
  texte("[data-modules]", f.programme.length);
  const visuel = $("#visuel");
  visuel.className = `cover cover--${f.couleur}`;
  visuel.textContent = f.sigle;
  document.querySelectorAll("[data-add]").forEach((b) => (b.dataset.add = f.id));

  const coche = (t) => `<li><img src="assets/icons/check.svg" alt="" width="22" height="22"><span>${t}</span></li>`;
  $("#objectifs").innerHTML = f.objectifs.map(coche).join("");
  $("#prerequis").innerHTML = f.prerequis.map(coche).join("");
  $("#programme").innerHTML = f.programme.map((m, i) => `
    <details class="module"${i === 0 ? " open" : ""}>
      <summary><span>${i + 1}. ${m.titre}</span> <span>${formaterDuree(m.heures)}</span></summary>
      <ul>${m.points.map((p) => `<li>${p}</li>`).join("")}</ul>
    </details>`).join("");

  const proches = [...FORMATIONS.filter((x) => x.id !== f.id)]
    .sort((a, b) => (b.categorie === f.categorie) - (a.categorie === f.categorie))
    .slice(0, 3);
  $("#similaires").innerHTML = proches.map((x) => `
    <li><article class="card">
      <div class="cover cover--${x.couleur}" aria-hidden="true">${echapper(x.sigle)}</div>
      <div class="card__body">
        <h3><a class="card__link" href="formation.html?id=${x.id}">${x.titre}</a></h3>
        <p>${x.resume}</p>
        <div class="card__foot"><span class="price">${formaterPrix(x.prix)}</span><span class="tag tag--neutral">${formaterDuree(x.heures)}</span></div>
      </div>
    </article></li>`).join("");
})();
