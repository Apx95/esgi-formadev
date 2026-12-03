# FormaDev

Site e-commerce **fictif** de formations au développement, support du module « Automatisation et agents / workflows IA » (ESGI Reims, Bachelor 3, 2026-2027).

HTML, CSS et JavaScript sans framework ni étape de build.

## Lancer le site

Ouvrir `index.html` dans le navigateur, ou lancer un serveur local :

```bash
npx serve .
```

## Structure

| Chemin | Rôle |
|---|---|
| `index.html` | Accueil : héro, catalogue filtrable, méthode, lettre d'information |
| `formation.html?id=…` | Page produit |
| `css/tokens.css` | Couleurs, polices et espacements du design system |
| `css/styles.css` | Composants et mise en page (mobile d'abord) |
| `js/data.js` | Catalogue de 9 formations |
| `js/utils.js` | Fonctions pures (filtre, tri, formats, e-mail), testables avec Node |
| `js/main.js` | Menu, panier (`localStorage`), notifications |
| `js/home.js`, `js/formation.js` | Logique propre à chaque page |

## Pages à créer pendant le cours

Les liens portant l'attribut `data-todo` affichent un message tant que la page n'existe pas. Après création de la page, remplacer `href="#" data-todo="x.html"` par `href="x.html"`.

`panier.html`, `contact.html`, `connexion.html`, `a-propos.html`, `faq.html`, `mentions-legales.html`, `cgv.html`, `accessibilite.html`

Le panier est déjà enregistré dans `localStorage`, sous la clé `formadev-panier` (liste d'identifiants de formations).

## Travailler avec Git

Dépôt : <https://github.com/EricReflop/formadev>

- `main` : version de référence
- `develop` : branche de travail

```bash
git clone https://github.com/EricReflop/formadev.git
cd formadev
git switch develop
```

## Crédits

Polices Bricolage Grotesque et Archivo, sous licence SIL Open Font License.
