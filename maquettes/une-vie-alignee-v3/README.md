# Une Vie Alignée : site (v3, charte d'Emma)

Site codé à partir de la maquette Claude Design « Une vie alignée · maquette », elle-même construite sur le brief et la charte envoyés par Emma (mail « Projet _ Une vie alignée »). HTML, CSS et JS purs, polices Google Fonts (Lato, Noto Serif en repli de DejaVu Serif), aucune autre dépendance.

## Les pages

| Espace | Fichier |
|---|---|
| Accueil | `index.html` : manifeste, 3 piliers, Qui est Emma, ressources, derniers articles, univers social, Cercle |
| Blog | `blog.html` (rubriques + recherche) · `article.html?a=<slug>` |
| Boutique | `boutique.html` · `produit.html?id=guide` / `carnet` / `finances` |
| Réseaux & médiathèque | `reseaux.html` (séries, filtres format + thème, recherche) |
| Le Cercle Aligné | `cercle.html` · `connexion.html` · `espace.html` (espace membre, 6 onglets) |

## Modifier le contenu

Tout est dans **`js/data.js`** : réseaux, phrases du manifeste, articles (texte complet dans `body`), produits (prix, lien de paiement dans `href`, sommaire, caractéristiques), contenus de la médiathèque (`lien` vers la publication d'origine).

Les textes fixes (manifeste, piliers, présentation d'Emma, Cercle, espace membre) sont dans les fichiers HTML. Couleurs et polices : début de `css/style.css`.

Après chaque modification, changer le `?v=` des liens CSS/JS dans les pages (cache mobile).

## Provisoire

- Prix « XX € », biographie d'Emma entre crochets, dates des rendez-vous
- Articles, contenus réseaux, séries et membres : exemples
- Photos : emplacements étiquetés (pas de photos de stock ni de portraits générés, selon la charte)
- Couverture de Finances Alignées : visuel provisoire

## Ce qui est en démo

- **Connexion et espace membre** : aucune vraie authentification. La charte d'Emma l'exige (« ne jamais considérer une page masquée comme privée ») : en production, brancher Memberstack ou Outseta sur ce site, ou héberger le Cercle sur une plateforme dédiée (Circle, Skool, Podia, Systeme.io).
- **Achat** : coller un lien Stripe Payment Link ou Lemon Squeezy dans `href` de chaque produit.
- **Newsletter** : message de confirmation uniquement, à brancher sur Brevo ou MailerLite.
- **Blog administrable** (demandé par Emma) : pour qu'elle publie seule, prévoir un CMS (Decap CMS sur ce site statique, ou WordPress/Ghost).
