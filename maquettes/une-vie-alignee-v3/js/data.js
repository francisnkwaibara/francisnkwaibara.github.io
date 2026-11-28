/* =============================================================================
   Une Vie Alignée : tout le contenu modifiable du site.
   Les articles, contenus réseaux et séries sont des EXEMPLES à remplacer.
   Prix : « XX € » tant qu'Emma ne les a pas fixés.
   ============================================================================= */

window.SITE = {
  name: 'Une vie alignée',
  signature: 'Se connaître · S’assumer · Révéler son plein potentiel',
  handle: '@emma_uneviealignee',
  email: 'contact@exemple.fr',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/emma_uneviealignee/' },
    { label: 'TikTok', href: '' },
    { label: 'YouTube', href: '' }
  ],
  nav: [
    { id: 'accueil', label: 'Accueil', href: 'index.html' },
    { id: 'blog', label: 'Blog', href: 'blog.html' },
    { id: 'boutique', label: 'Boutique', href: 'boutique.html' },
    { id: 'reseaux', label: 'Réseaux', href: 'reseaux.html' },
    { id: 'cercle', label: 'Le Cercle Aligné', href: 'cercle.html' }
  ],

  // Accueil : phrases du manifeste qui défilent
  phrases: [
    'Et si tu prenais enfin le temps de te rencontrer ?',
    'Une vie alignée ne se construit pas en un jour.',
    'Fais le premier pas vers ton alignement.'
  ],

  /* --- Blog ---------------------------------------------------------------- */
  rubriques: ['Connaissance de soi', 'Confiance en soi', 'Résilience', 'Discipline et organisation', 'Finances et autonomie', 'Philosophie de vie'],
  articles: [
    {
      slug: 'te-rencontrer', rubrique: 'Connaissance de soi', temps: '8 min', date: '[date]', featured: true,
      titre: 'Et si tu prenais enfin le temps de te rencontrer ?',
      extrait: 'Le premier pas vers une vie alignée n’est pas de tout changer, mais de te poser les bonnes questions.',
      produit: 'guide',
      body: `
        <p>[Texte d’exemple] On attend souvent d’avoir tout compris avant d’oser changer. Pourtant, une vie alignée commence rarement par une grande décision. Elle commence par une question sincère, posée au bon moment.</p>
        <h2>1. Ralentir pour t’entendre</h2>
        <p>Prends dix minutes, sans écran. Écris ce qui t’a donné de l’énergie cette semaine, et ce qui t’en a pris. Les réponses sont souvent plus claires qu’on ne le pense.</p>
        <blockquote>« Une vie alignée ne se construit pas en un jour. »</blockquote>
        <h2>2. Nommer tes valeurs</h2>
        <p>Repense à trois moments où tu t’es sentie pleinement toi-même. Qu’avaient-ils en commun ? Liberté, lien, création, sécurité… Les mots qui reviennent sont tes valeurs.</p>
        <div class="video-ph" role="img" aria-label="Emplacement vidéo"><span class="play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span><span class="ph-label">Vidéo intégrée · YouTube ou Instagram</span></div>
        <h2>3. Faire un premier pas</h2>
        <p>Choisis une seule action cohérente avec ces valeurs, pour cette semaine. Petite, concrète, réaliste. Le processus compte autant que la destination.</p>`
    },
    { slug: 'valeurs', rubrique: 'Connaissance de soi', temps: '6 min', titre: 'Identifier tes valeurs : l’exercice pour commencer', extrait: 'Savoir ce qui compte vraiment avant de changer quoi que ce soit.', produit: 'guide' },
    { slug: 'croyances-limitantes', rubrique: 'Confiance en soi', temps: '8 min', titre: 'Croyances limitantes : les reconnaître pour t’en libérer', extrait: 'Ces phrases qui te freinent sans que tu t’en rendes compte.', produit: 'guide' },
    { slug: 'echec', rubrique: 'Résilience', temps: '7 min', titre: 'Ce que l’échec m’a appris sur moi', extrait: 'Se reconstruire, ce n’est pas revenir en arrière : c’est grandir autrement.', produit: 'carnet' },
    { slug: 'habitudes', rubrique: 'Discipline et organisation', temps: '5 min', titre: 'Des habitudes qui te ressemblent', extrait: 'Passer à l’action sans t’épuiser ni te comparer.', produit: 'carnet' },
    { slug: 'argent', rubrique: 'Finances et autonomie', temps: '6 min', titre: 'Ton rapport à l’argent dit beaucoup de toi', extrait: 'Premier pas vers une organisation financière plus sereine.', produit: 'finances' },
    { slug: 'processus', rubrique: 'Philosophie de vie', temps: '4 min', titre: 'Le processus compte autant que la destination', extrait: 'Pourquoi je n’attends plus d’être « arrivée » pour me sentir alignée.', produit: 'guide' },
    { slug: 'prendre-sa-place', rubrique: 'Confiance en soi', temps: '7 min', titre: 'Prendre ta place sans t’excuser', extrait: 'S’affirmer avec douceur, au travail comme dans tes relations.', produit: 'guide' },
    { slug: 'ecrire', rubrique: 'Connaissance de soi', temps: '5 min', titre: 'Écrire pour te comprendre : 5 questions du soir', extrait: 'L’introspection devient plus simple quand elle a un cadre.', produit: 'carnet' },
    { slug: 'budget', rubrique: 'Finances et autonomie', temps: '9 min', titre: 'Construire un budget aligné avec tes projets', extrait: 'Tes dépenses peuvent raconter la vie que tu veux vraiment.', produit: 'finances' }
  ],

  /* --- Boutique ------------------------------------------------------------
     href : lien de paiement (Stripe Payment Link, Lemon Squeezy…) à coller.  */
  produits: [
    {
      id: 'guide', type: 'E-book', format: 'PDF', titre: 'Une Vie Alignée, le Guide', titreCourt: 'Le Guide',
      accroche: 'Comprendre et explorer ton identité.',
      promesse: 'Le guide de transformation profonde pour toi, femme puissante qui s’ignore encore.',
      desc: 'Un e-book consacré à la connaissance de soi, à l’exploration de tes valeurs personnelles, à tes croyances limitantes et à la découverte de ton potentiel.',
      points: ['Explorer tes valeurs personnelles', 'Repérer tes croyances limitantes', 'Découvrir ton potentiel'],
      objectif: 'Comprendre qui tu es, ce qui compte pour toi et ce qui te retient, pour avancer avec intention.',
      pourQui: 'Tu sens que ta vie ne te ressemble pas tout à fait, et tu veux comprendre pourquoi avant de changer quoi que ce soit.',
      fonctionnement: 'Tu lis, tu fais les exercices, tu reviens aux chapitres quand tu en as besoin. Le guide se marie avec le Carnet.',
      sommaire: ['La connaissance de soi', 'Explorer tes valeurs personnelles', 'Tes croyances limitantes', 'La découverte de ton potentiel'],
      specs: [['Format', 'PDF, lisible sur téléphone et ordinateur'], ['Pages', '[XX pages]'], ['Langue', 'Français'], ['Accès', 'Immédiat, à vie']],
      prix: 'XX €', href: '', cta: 'Découvrir le guide'
    },
    {
      id: 'carnet', type: 'Carnet', format: 'PDF à imprimer', titre: 'Mon Carnet de Vie Alignée', titreCourt: 'Le Carnet',
      accroche: 'Écrire et pratiquer au quotidien.',
      promesse: 'Le carnet de travail personnel pour aller au-delà de l’e-book.',
      desc: 'Un carnet d’introspection et de travail personnel, avec des exercices pratiques, des espaces de réflexion et un parcours de 30 jours.',
      points: ['Un parcours de 30 jours', 'Des exercices d’introspection', 'Des espaces pour écrire'],
      objectif: 'Passer de la réflexion à la pratique, un jour après l’autre, avec un cadre simple.',
      pourQui: 'Tu as besoin d’écrire pour y voir clair, et d’un parcours guidé pour tenir dans la durée.',
      fonctionnement: 'Chaque jour, un exercice court et un espace pour écrire. Tu avances à ton rythme pendant 30 jours.',
      sommaire: ['Faire le point', 'Mes valeurs', 'Mes croyances', 'Mes forces', 'Mon intention'],
      specs: [['Format', 'PDF à imprimer ou à remplir'], ['Durée', 'Parcours de 30 jours'], ['Langue', 'Français'], ['Accès', 'Immédiat, à vie']],
      prix: 'XX €', href: '', cta: 'Découvrir le carnet'
    },
    {
      id: 'finances', type: 'Outil Excel', format: 'Fichier Excel', titre: 'Finances Alignées', titreCourt: 'Finances Alignées',
      accroche: 'Voir clair dans ton argent.',
      promesse: 'L’outil pour organiser tes finances et anticiper tes décisions.',
      desc: 'Un outil de gestion budgétaire pour organiser tes finances, suivre tes revenus et tes dépenses et mieux anticiper tes décisions financières.',
      points: ['Budget mensuel', 'Suivi des revenus et dépenses', 'Projets et anticipation'],
      objectif: 'Avoir une vision claire de ton argent pour décider sereinement.',
      pourQui: 'Tu veux reprendre la main sur ton budget sans te perdre dans des outils compliqués.',
      fonctionnement: 'Tu remplis tes revenus et tes dépenses, l’outil calcule et te montre où tu en es chaque mois.',
      sommaire: ['Budget mensuel', 'Suivi des dépenses', 'Épargne et projets', 'Bilan annuel'],
      specs: [['Format', 'Fichier Excel'], ['Compatible', 'Excel, Google Sheets, Numbers'], ['Langue', 'Français'], ['Accès', 'Immédiat, à vie']],
      prix: 'XX €', href: '', cta: 'Découvrir Finances Alignées'
    }
  ],

  /* --- Médiathèque --------------------------------------------------------- */
  formats: ['Reel', 'TikTok', 'YouTube', 'Carrousel', 'Citation', 'Story', 'Podcast'],
  themes: ['Connaissance de soi', 'Affirmation', 'Résilience', 'Discipline', 'Finances', 'Philosophie'],
  medias: [
    { format: 'Reel', titre: 'Se connaître : par où commencer ?', tags: ['Connaissance de soi'], duree: '0:45', bg: '#895303', lien: '' },
    { format: 'TikTok', titre: '3 croyances qui te freinent', tags: ['Connaissance de soi', 'Affirmation'], duree: '0:38', bg: '#25243F', lien: '' },
    { format: 'YouTube', titre: 'Ma routine d’introspection du dimanche', tags: ['Discipline'], duree: '14:20', bg: '#E4D3B8', lien: '' },
    { format: 'Carrousel', titre: 'Poser tes limites en 5 étapes', tags: ['Affirmation'], duree: '8 slides', bg: '#CDAF62', lien: '' },
    { format: 'Citation', titre: '« Le processus compte autant que la destination. »', tags: ['Philosophie'], duree: 'Citation', bg: '#25243F', lien: '' },
    { format: 'Reel', titre: 'Le budget aligné en 3 questions', tags: ['Finances'], duree: '0:52', bg: '#EADFCF', lien: '' },
    { format: 'Story', titre: 'Questions de la communauté', tags: ['Affirmation', 'Philosophie'], duree: 'Archive', bg: '#895303', lien: '' },
    { format: 'YouTube', titre: 'Se relever après un échec', tags: ['Résilience'], duree: '18:05', bg: '#25243F', lien: '' },
    { format: 'Podcast', titre: 'Épisode 1 : choisir sa vie', tags: ['Philosophie'], duree: '32 min', bg: '#E4D3B8', lien: '' },
    { format: 'TikTok', titre: 'Pourquoi tu repousses tout à demain', tags: ['Discipline'], duree: '0:41', bg: '#CDAF62', lien: '' },
    { format: 'Carrousel', titre: 'Identifier tes valeurs', tags: ['Connaissance de soi'], duree: '10 slides', bg: '#EADFCF', lien: '' },
    { format: 'Reel', titre: 'Oser dire non sans culpabiliser', tags: ['Affirmation', 'Résilience'], duree: '0:33', bg: '#25243F', lien: '' }
  ]
};
