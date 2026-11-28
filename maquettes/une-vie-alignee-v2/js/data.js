/* =============================================================================
   Une vie alignée : tout le contenu modifiable du site est ici.
   Images : mettre le fichier dans assets/img/ puis image: 'assets/img/nom.jpg'.
   Laisser image: '' affiche un emplacement photo provisoire.
   ============================================================================= */

window.SITE = {
  name: 'Une vie alignée',
  owner: 'Emma',
  maquette: true, // false = retire le bandeau « Maquette » en haut des pages
  email: 'contact@exemple.fr',
  instagram: 'https://www.instagram.com/emma_uneviealignee/',
  handle: '@emma_uneviealignee',

  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/emma_uneviealignee/' },
    { label: 'TikTok', href: '' },
    { label: 'YouTube', href: '' },
    { label: 'Pinterest', href: '' }
  ],

  // Accueil : phrases qui défilent dans le bloc « Tu le sens »
  feel: [
    { title: 'Tu sens que quelque chose cloche.', text: 'Tout va bien sur le papier, et pourtant tu ne te sens pas tout à fait à ta place.' },
    { title: 'Tu as envie de plus de sens.', text: 'Tu veux que tes journées, tes choix et tes relations reflètent vraiment ce qui compte pour toi.' },
    { title: 'Tu veux une vie qui te ressemble.', text: 'Pas une vie parfaite. Une vie alignée, construite à ton rythme, un pas après l’autre.' }
  ],

  nav: [
    { id: 'accueil', label: 'Accueil', href: 'index.html' },
    { id: 'journal', label: 'Le journal', href: 'blog.html' },
    { id: 'offres', label: 'Offres', href: 'boutique.html' },
    { id: 'contact', label: 'À propos', href: 'contact.html' },
    { id: 'vip', label: 'Espace VIP', href: 'vip.html' }
  ],

  /* --- Journal : articles du site + contenus publiés sur les réseaux -------
     type : article | reel | carrousel | live | podcast
     article  → s'ouvre sur le site (article.html), texte dans body
     les autres → link vers la publication Instagram, TikTok, YouTube…     */
  posts: [
    {
      slug: 'routine-matinale-alignee',
      type: 'article',
      theme: 'Routines',
      date: '2026-11-20',
      read: '6 min',
      featured: true,
      title: 'Ma routine matinale pour commencer la journée alignée',
      excerpt: 'Pas besoin de se lever à 5 h. Trois gestes simples, dix minutes, et une journée qui démarre avec intention.',
      image: '',
      body: `
        <p>On croit souvent qu’une bonne routine du matin demande une heure, un journal, du yoga et un jus vert. En réalité, ce qui compte, c’est l’intention qu’on y met.</p>
        <h2>1. Ne pas commencer par son téléphone</h2>
        <p>Les dix premières minutes de la journée donnent le ton. Laisse le téléphone en mode avion, ouvre la fenêtre, bois un grand verre d’eau.</p>
        <h2>2. Poser une intention</h2>
        <p>Une seule phrase, écrite à la main : « Aujourd’hui, je choisis… ». Elle sert de boussole quand la journée s’accélère.</p>
        <blockquote>Une vie alignée, ce n’est pas une vie parfaite. C’est une vie où tes choix ressemblent à tes valeurs.</blockquote>
        <h2>3. Bouger, même un peu</h2>
        <p>Cinq minutes d’étirements suffisent à réveiller le corps et à calmer le mental. L’important est la régularité, pas la performance.</p>
        <p>Tu veux aller plus loin ? Le programme « 21 jours pour s’aligner » reprend cette routine pas à pas.</p>`
    },
    {
      slug: 'reel-3-signes',
      type: 'reel',
      theme: 'Mindset',
      date: '2026-11-17',
      title: '3 signes que tu n’es pas alignée avec ta vie actuelle',
      excerpt: 'Le reel qui a fait réagir la communauté cette semaine.',
      image: '',
      link: 'https://www.instagram.com/emma_uneviealignee/'
    },
    {
      slug: 'carrousel-dire-non',
      type: 'carrousel',
      theme: 'Confiance en soi',
      date: '2026-11-12',
      title: 'Apprendre à dire non sans culpabiliser',
      excerpt: '7 slides pour poser tes limites avec douceur.',
      image: '',
      link: 'https://www.instagram.com/emma_uneviealignee/'
    },
    {
      slug: 'valeurs-boussole',
      type: 'article',
      theme: 'Mindset',
      date: '2026-11-05',
      read: '8 min',
      title: 'Trouver ses valeurs : l’exercice qui a tout changé pour moi',
      excerpt: 'Avant de changer de vie, il faut savoir ce qui compte vraiment. Voici l’exercice que je fais chaque année.',
      image: '',
      body: `
        <p>Pendant longtemps, j’ai suivi des objectifs qui n’étaient pas les miens. Le jour où j’ai pris le temps de lister mes valeurs, beaucoup de choses sont devenues claires.</p>
        <h2>L’exercice</h2>
        <p>Écris dix moments où tu t’es sentie pleinement toi-même. Pour chacun, note ce qui était présent : liberté, créativité, lien, sécurité… Les mots qui reviennent sont tes valeurs.</p>
        <h2>Et ensuite ?</h2>
        <p>Garde tes trois valeurs principales sous les yeux. Avant chaque décision importante, demande-toi : est-ce que ce choix les respecte ?</p>`
    },
    {
      slug: 'live-hiver',
      type: 'live',
      theme: 'Bien-être',
      date: '2026-10-29',
      title: 'Live : prendre soin de soi quand les journées raccourcissent',
      excerpt: 'Le replay de notre live d’une heure, questions de la communauté incluses.',
      image: '',
      link: 'https://www.instagram.com/emma_uneviealignee/'
    },
    {
      slug: 'podcast-ep1',
      type: 'podcast',
      theme: 'Relations',
      date: '2026-10-22',
      title: 'Épisode 1 : s’entourer des bonnes personnes',
      excerpt: 'Pourquoi ton entourage influence autant ton alignement.',
      image: '',
      link: ''
    },
    {
      slug: 'reel-journaling',
      type: 'reel',
      theme: 'Routines',
      date: '2026-10-15',
      title: 'Journaling : 5 questions à se poser chaque soir',
      excerpt: 'À enregistrer pour ce soir.',
      image: '',
      link: 'https://www.instagram.com/emma_uneviealignee/'
    },
    {
      slug: 'slow-life',
      type: 'article',
      theme: 'Bien-être',
      date: '2026-10-08',
      read: '5 min',
      title: 'Ralentir sans culpabiliser : mon guide de la slow life',
      excerpt: 'Ralentir n’est pas être paresseuse. C’est choisir où va ton énergie.',
      image: '',
      body: `
        <p>Ralentir fait peur, parce qu’on associe la valeur d’une journée à tout ce qu’on y a coché. Pourtant, c’est souvent en ralentissant qu’on avance dans la bonne direction.</p>
        <h2>Commencer petit</h2>
        <p>Choisis un moment de ta journée et vis-le sans écran ni multitâche : le café du matin, le trajet, le repas du soir.</p>`
    }
  ],

  /* --- Offres : accompagnements (service) et produits (produit) -----------
     href : lien de paiement (Stripe, Lemon Squeezy…) ou de réservation
     (Calendly, Cal.com). Vide = renvoie vers la page contact.
     home: true = affiché sur l'accueil                                     */
  offers: [
    {
      kind: 'service',
      title: 'Séance découverte',
      desc: 'Un premier échange pour faire le point sur ta situation et voir si on est faites pour travailler ensemble.',
      price: 'Offerte',
      unit: '30 min · visio',
      features: ['Bilan de ta situation', 'Tes 3 priorités du moment', 'Sans engagement'],
      cta: 'Réserver',
      href: '',
      home: true
    },
    {
      kind: 'service',
      title: 'Accompagnement Alignement',
      desc: 'Trois mois pour clarifier ce que tu veux, poser de nouvelles habitudes et passer à l’action.',
      price: '390 €',
      unit: '3 mois · 6 séances',
      features: ['6 séances individuelles de 1 h', 'Exercices entre les séances', 'Suivi par message', 'Accès au Cercle VIP offert'],
      cta: 'Je me lance',
      href: '',
      badge: 'Le plus choisi',
      featured: true,
      home: true
    },
    {
      kind: 'service',
      title: 'Séance ponctuelle',
      desc: 'Une heure pour débloquer une situation précise : décision, changement, période de doute.',
      price: '70 €',
      unit: '1 h · visio',
      features: ['Préparation en amont', 'Plan d’action écrit', 'Replay audio'],
      cta: 'Réserver',
      href: ''
    },
    {
      kind: 'produit',
      title: '21 jours pour s’aligner',
      desc: 'Le programme vidéo pour construire une routine qui te ressemble, une étape par jour.',
      price: '47 €',
      unit: 'Accès à vie',
      features: ['21 vidéos courtes', 'Cahier d’exercices PDF', 'Méditations audio'],
      cta: 'Acheter',
      href: '',
      home: true
    },
    {
      kind: 'produit',
      title: 'Journal « Une vie alignée »',
      desc: '90 jours de pages guidées pour écrire, clarifier et suivre tes intentions.',
      price: '19 €',
      unit: 'PDF à imprimer',
      features: ['90 pages guidées', 'Bilans mensuels', 'Version imprimable A5'],
      cta: 'Acheter',
      href: ''
    },
    {
      kind: 'produit',
      title: 'Guide des valeurs',
      desc: 'L’exercice complet pour identifier tes valeurs et prendre des décisions plus sereines.',
      price: '9 €',
      unit: 'E-book',
      features: ['25 pages', 'Exercices pas à pas', 'Fiche récap'],
      cta: 'Acheter',
      href: ''
    }
  ],

  /* --- Espace VIP : « Le Cercle » ----------------------------------------- */
  vip: {
    name: 'Le Cercle',
    plans: [
      {
        title: 'Mensuel',
        price: '19 €',
        unit: '/ mois',
        note: 'Sans engagement, résiliable à tout moment',
        features: ['Tous les contenus exclusifs', '1 live privé par mois + replays', 'Communauté privée', '-15 % sur les offres'],
        cta: 'Rejoindre le Cercle',
        href: ''
      },
      {
        title: 'Annuel',
        price: '190 €',
        unit: '/ an',
        note: '2 mois offerts',
        features: ['Tout le mensuel', 'Le programme « 21 jours » offert', 'Une séance individuelle par an', 'Accès anticipé aux nouveautés'],
        cta: 'Rejoindre pour un an',
        href: '',
        featured: true
      }
    ],
    perks: [
      { icon: 'live', title: 'Lives privés', text: 'Chaque mois, un live réservé aux membres pour approfondir un thème et répondre à tes questions.' },
      { icon: 'play', title: 'Bibliothèque de replays', text: 'Tous les lives, ateliers et contenus exclusifs rangés par thème, à revoir quand tu veux.' },
      { icon: 'chat', title: 'Communauté bienveillante', text: 'Un espace d’échange entre membres, loin du bruit des réseaux et des commentaires.' },
      { icon: 'gift', title: 'Avantages membres', text: 'Réductions sur les accompagnements et produits, accès en avant-première.' }
    ],
    nextLive: { title: 'Atelier : tes intentions pour 2027', date: 'Jeudi 11 décembre · 19 h' },
    replays: [
      { title: 'Sortir du pilote automatique', duration: '52 min', theme: 'Mindset' },
      { title: 'Atelier vision board', duration: '1 h 10', theme: 'Routines' },
      { title: 'Poser ses limites au travail', duration: '45 min', theme: 'Confiance en soi' },
      { title: 'Méditation guidée : ancrage', duration: '15 min', theme: 'Bien-être' },
      { title: 'Q&A : changer de vie à 30 ans', duration: '1 h', theme: 'Mindset' },
      { title: 'Rituel de pleine lune', duration: '25 min', theme: 'Bien-être' }
    ],
    program: {
      title: 'Programme du mois : se recentrer',
      steps: [
        { title: 'Faire le bilan de son année', done: true },
        { title: 'Identifier ce qu’on laisse partir', done: true },
        { title: 'Choisir ses 3 valeurs de l’année', done: false },
        { title: 'Écrire sa lettre d’intention', done: false }
      ]
    },
    feed: [
      { name: 'Emma', role: 'Fondatrice', time: 'il y a 2 h', text: 'Bienvenue aux nouvelles membres ! Présentez-vous en commentaire : prénom, ville, et ce qui vous a amenées ici.', likes: 24 },
      { name: 'Membre', role: 'Membre', time: 'il y a 5 h', text: 'J’ai tenu ma routine du matin 10 jours d’affilée, petit cap mais grande fierté.', likes: 18 },
      { name: 'Membre', role: 'Membre', time: 'hier', text: 'Le replay sur les limites au travail m’a beaucoup aidée cette semaine, merci.', likes: 31 }
    ],
    faq: [
      { q: 'Comment j’accède au Cercle après mon inscription ?', a: 'Tu reçois un email avec tes identifiants. Tu te connectes ensuite depuis la page Espace VIP, sur ordinateur ou téléphone.' },
      { q: 'Je peux arrêter quand je veux ?', a: 'Oui, la formule mensuelle est sans engagement. Tu résilies en un clic depuis ton compte.' },
      { q: 'Je ne suis pas dispo pendant les lives, c’est grave ?', a: 'Pas du tout, chaque live est enregistré et disponible en replay dès le lendemain.' },
      { q: 'Le Cercle remplace un accompagnement individuel ?', a: 'Non, c’est complémentaire. Le Cercle t’apporte un cadre et une communauté, l’accompagnement va plus en profondeur sur ta situation.' }
    ]
  }
};
