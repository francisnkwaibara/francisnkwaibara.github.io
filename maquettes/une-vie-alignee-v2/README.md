# Une vie alignée (Emma) : maquette v2 « Maison »

Deuxième direction, dans l'esprit du site de référence envoyé par Emma (maisonofkind.com) : bordeaux profond, rose poudré, crème et ocre, gros titres sans-serif très gras avec un mot en italique, bandes en damier, boutons pilule en italique, cartes numérotées « 01 / 05 ». Inspirée, pas copiée : textes, structure et polices sont propres au projet.

Polices : Manrope (titres et texte) et Instrument Serif italique (accents), via Google Fonts. HTML, CSS et JS purs, aucune autre dépendance. La v1 (plus douce, beige et terracotta) reste dans `../une-vie-alignee/`.

Astuce photo : le hero rend le mieux avec une photo d'Emma détourée (PNG à fond transparent) ou un portrait sur fond uni rose ou bordeaux.

## Les pages

| Page | Fichier | Contenu |
|---|---|---|
| Accueil | `index.html` | Présentation, 4 piliers, derniers contenus, offres, teaser VIP, newsletter, bande Instagram |
| Le journal | `blog.html` | Articles du blog **et** publications réseaux (reels, carrousels, lives, podcasts), filtres + recherche |
| Article | `article.html?slug=…` | Modèle d'article, généré depuis `data.js` |
| Offres | `boutique.html` | Accompagnements et produits digitaux (onglets), déroulé, témoignages |
| Espace VIP | `vip.html` | « Le Cercle » : avantages, **démo de l'espace membre** (lives, replays, programme, communauté), formules, FAQ |
| À propos | `contact.html` | Histoire, valeurs, formulaire de contact |

## Modifier le contenu

Tout est dans **`js/data.js`** : nom, réseaux, menu, articles et publications (`posts`), offres et prix (`offers`), contenu du Cercle (`vip`).

- Ajouter une publication Instagram : copier un bloc dans `posts`, `type: 'reel'` et `link` vers la publication
- Ajouter un article : `type: 'article'`, un `slug` unique et le texte dans `body`
- Photos : fichier dans `assets/img/`, puis `image: 'assets/img/nom.jpg'` (sinon un emplacement provisoire s'affiche)
- Retirer le bandeau « Maquette » : `maquette: false`
- Couleurs et polices : début de `css/style.css`
- Phrases qui défilent sur l'accueil (« Tu le sens ») : `feel`
- Les 5 cartes « Choisis ton chemin » de l'accueil : directement dans `index.html`

Après chaque modification, changer le `?v=` des liens CSS/JS dans les pages (cache mobile).

## Ce qui est factice dans la maquette

- **Espace VIP** : la connexion est une démo. Un site statique ne peut pas protéger du contenu.
- **Paiements et réservations** : les boutons renvoient vers le contact tant que `href` est vide.
- **Newsletter** : affiche un message de confirmation, rien n'est enregistré.
- **Formulaire de contact** : fonctionne avec Netlify Forms (hébergement Netlify), sinon ouvre la messagerie.

## Pour la vraie version

- **Le Cercle (VIP)** : héberger l'espace membre sur une plateforme dédiée (Skool, Circle, Podia, Systeme.io…) et la relier depuis `vip.html`. Paiement, accès sécurisé et communauté sont alors gérés pour elle. Si elle tient à ce que tout reste dans le site : Memberstack ou Outseta s'ajoutent à un site statique.
- **Produits digitaux** : Stripe Payment Links ou Lemon Squeezy (gère la TVA européenne), un lien par produit dans `href`.
- **Séances** : Calendly ou Cal.com dans `href`.
- **Newsletter** : Brevo ou MailerLite (formulaire intégré).
- **Légal** : mentions légales, CGV, politique de confidentialité, bandeau cookies si suivi statistique.

## Infos à demander à Emma

- [ ] Logo, couleurs et polices si elle en a déjà (sinon valider la direction proposée)
- [ ] Photos : portrait principal, photo « À propos », visuels pour les articles
- [ ] Son histoire et son activité exacte (coach, créatrice de contenu, thérapeute…)
- [ ] Tutoiement ou vouvoiement
- [ ] Liste des services et produits, prix et devise
- [ ] Le contenu réel du VIP : fréquence des lives, prix, ce qui est exclusif
- [ ] Ses autres réseaux (TikTok, YouTube, Pinterest, podcast)
- [ ] 2 ou 3 témoignages clients
- [ ] Email de contact, nom de domaine souhaité
- [ ] Une sélection de publications Instagram à mettre dans le journal
