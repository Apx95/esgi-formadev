/* Catalogue des formations (données fictives).
   Fichier chargé par une balise <script> : le site fonctionne sans serveur. */
(function (root) {
  const CATEGORIES = { front: "Front-end", back: "Back-end", ops: "DevOps & qualité" };

  const f = (id, titre, sigle, couleur, categorie, niveau, heures, prix, resume, objectifs, prerequis, programme) =>
    ({ id, titre, sigle, couleur, categorie, niveau, heures, prix, resume, objectifs, prerequis, programme });
  const m = (titre, heures, points) => ({ titre, heures, points });

  const FORMATIONS = [
    f("javascript-moderne", "JavaScript moderne", "JS", "yellow", "front", "Débutant", 21, 690,
      "Les bases solides du langage : ES2015+, asynchrone, DOM et modules.",
      ["Écrire un code lisible avec la syntaxe moderne", "Manipuler le DOM et gérer les événements", "Consommer une API avec fetch et async/await", "Structurer un projet en modules"],
      ["Connaître les bases du HTML et du CSS"],
      [m("Fondamentaux du langage", 7, ["Variables, types et fonctions", "Tableaux et objets"]), m("Interactivité", 7, ["DOM et événements", "Formulaires et validation"]), m("Asynchrone et modules", 7, ["Promesses et async/await", "Appels d'API et gestion d'erreurs"])]),
    f("react", "React : créer des interfaces", "</>", "ink", "front", "Intermédiaire", 28, 990,
      "Composants, état, hooks et routage pour construire une application complète.",
      ["Découper une interface en composants", "Gérer l'état avec les hooks", "Mettre en place le routage", "Tester les composants clés"],
      ["Maîtriser JavaScript ES2015+"],
      [m("Composants et JSX", 7, ["Props et rendu conditionnel", "Listes et clés"]), m("État et effets", 7, ["useState et useEffect", "Hooks personnalisés"]), m("Application", 14, ["Routage et formulaires", "Projet final"])]),
    f("typescript", "TypeScript en pratique", "TS", "red", "front", "Intermédiaire", 14, 590,
      "Typer un projet JavaScript existant sans ralentir l'équipe.",
      ["Typer fonctions, objets et réponses d'API", "Utiliser les génériques", "Configurer le compilateur", "Migrer un projet progressivement"],
      ["Pratiquer JavaScript régulièrement"],
      [m("Les types essentiels", 7, ["Types, interfaces et unions", "Affinage de types"]), m("Aller plus loin", 7, ["Génériques et types utilitaires", "Stratégie de migration"])]),
    f("nodejs-api", "API REST avec Node.js", "API", "green", "back", "Intermédiaire", 21, 850,
      "Concevoir, sécuriser et documenter une API avec Node.js et Express.",
      ["Concevoir des routes REST cohérentes", "Valider les données entrantes", "Authentifier les utilisateurs", "Documenter avec OpenAPI"],
      ["Maîtriser les bases de JavaScript"],
      [m("Serveur et routes", 7, ["Express et middlewares", "Codes HTTP"]), m("Données et sécurité", 7, ["Validation", "Authentification par jeton"]), m("Mise en production", 7, ["Journalisation", "Documentation OpenAPI"])]),
    f("python-dev", "Python pour le développement", "Py", "ink", "back", "Débutant", 21, 650,
      "Apprendre Python par la pratique : scripts, fichiers, API et tests.",
      ["Écrire des scripts fiables", "Lire et produire des fichiers CSV et JSON", "Appeler une API", "Écrire ses premiers tests"],
      ["Aucun prérequis en Python"],
      [m("Les bases", 7, ["Syntaxe et structures de données", "Fonctions"]), m("Automatiser", 7, ["Fichiers et formats", "Requêtes HTTP"]), m("Fiabiliser", 7, ["Exceptions", "Tests avec pytest"])]),
    f("sql", "SQL et modélisation", "SQL", "red", "back", "Débutant", 14, 490,
      "Modéliser une base relationnelle et écrire des requêtes efficaces.",
      ["Modéliser un schéma relationnel", "Écrire des jointures et agrégations", "Poser des index pertinents", "Éviter les injections SQL"],
      ["Aucun"],
      [m("Modéliser", 7, ["Tables, clés et relations", "Normalisation"]), m("Interroger", 7, ["Jointures et agrégats", "Index et requêtes préparées"])]),
    f("git-github", "Git et GitHub en équipe", "git", "green", "ops", "Débutant", 7, 290,
      "Branches, pull requests et revues de code pour collaborer sereinement.",
      ["Travailler avec des branches", "Résoudre un conflit", "Ouvrir et relire une pull request", "Organiser le suivi avec les issues"],
      ["Savoir utiliser un terminal"],
      [m("Git au quotidien", 3.5, ["Commits et branches", "Fusion et conflits"]), m("Collaborer sur GitHub", 3.5, ["Pull requests", "Issues et tableaux de projet"])]),
    f("tests-js", "Tests automatisés en JavaScript", "✓", "yellow", "ops", "Intermédiaire", 14, 620,
      "Tests unitaires avec Vitest et parcours de bout en bout avec Playwright.",
      ["Choisir quoi tester", "Écrire des tests unitaires", "Automatiser un parcours utilisateur", "Lancer les tests à chaque push"],
      ["Maîtriser les bases de JavaScript"],
      [m("Tests unitaires", 7, ["Vitest et assertions", "Doublures de test"]), m("Bout en bout", 7, ["Playwright", "Intégration continue"])]),
    f("docker-cicd", "Docker et CI/CD", "CI", "ink", "ops", "Avancé", 21, 890,
      "Conteneuriser une application et automatiser sa livraison.",
      ["Écrire un Dockerfile propre", "Composer plusieurs services", "Construire un pipeline GitHub Actions", "Déployer et surveiller"],
      ["Connaître Git et la ligne de commande"],
      [m("Conteneurs", 7, ["Images et volumes", "Docker Compose"]), m("Intégration continue", 7, ["GitHub Actions", "Secrets"]), m("Livraison", 7, ["Déploiement", "Supervision"])])
  ];

  root.CATALOGUE = { CATEGORIES, FORMATIONS };
  if (typeof module !== "undefined") module.exports = root.CATALOGUE;
})(typeof window !== "undefined" ? window : globalThis);
