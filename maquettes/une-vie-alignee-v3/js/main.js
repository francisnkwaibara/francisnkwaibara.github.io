/* =============================================================================
   Une Vie Alignée : affichage et interactions (contenu dans js/data.js)
   ============================================================================= */
(function () {
  'use strict';

  var S = window.SITE;
  var page = document.body.dataset.page;
  var params = new URLSearchParams(location.search);

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  /* --- Icônes ------------------------------------------------------------ */
  var P = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  var I = {
    lock: '<svg viewBox="0 0 24 24" ' + P + ' aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" ' + P + ' aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    Instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor"/></svg>',
    TikTok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M14 3.5v11a3.5 3.5 0 1 1-3.5-3.5M14 3.5c.4 2.6 2.2 4.4 5 4.6"/></svg>',
    YouTube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.5 9.5l4 2.5-4 2.5z" fill="currentColor"/></svg>'
  };
  var TONES = ['#EADFCF', '#E4D3B8', '#EFE5D6', '#DCCBAF'];
  var DARK = { '#895303': 1, '#25243F': 1 };

  /* --- Couvertures des produits (recréées d'après la charte) ------------- */
  function cover(id) {
    if (id === 'carnet') {
      return '<div class="cover cover--carnet" role="img" aria-label="Couverture de Mon Carnet de Vie Alignée">' +
        '<i style="left:7%;right:7%;top:6%;bottom:8%;border-left:2.4cqw solid #CDAF62;border-right:2.4cqw solid #CDAF62"></i>' +
        '<i style="left:9.4%;right:9.4%;top:6%;height:12%;background:#25243F"></i>' +
        '<i style="left:9.4%;right:9.4%;bottom:8%;height:12%;background:#25243F"></i>' +
        '<i class="c-round" style="width:26%;background:#25243F;right:14%;top:50%"></i>' +
        '<i class="c-round" style="width:12%;background:#25243F;left:16%;top:68%"></i>' +
        '<div class="c-txt" style="left:14%;right:14%;top:24%"><div class="c-kicker">Carnet d’éveil personnel</div>' +
        '<div class="c-title" style="font-size:7.4cqw;line-height:1.1">Mon carnet de vie alignée</div>' +
        '<div class="c-small">Le carnet de travail personnel pour aller au-delà de l’e-book.</div></div></div>';
    }
    if (id === 'finances') {
      return '<div class="cover cover--finances" role="img" aria-label="Visuel provisoire de Finances Alignées">' +
        '<i class="c-line" style="top:17%"></i>' +
        '<i class="c-round" style="width:42%;background:#895303;right:-10%;top:6%"></i>' +
        '<div class="c-txt" style="left:10%;right:10%;top:30%"><div class="c-kicker" style="font-size:3.6cqw">Outil de gestion budgétaire</div>' +
        '<div class="c-title" style="font-size:10cqw;line-height:1;margin-top:3cqw">Finances alignées</div>' +
        '<div class="c-small" style="font-size:4cqw">Organise. Suis. Anticipe.</div></div>' +
        '<div class="c-bars"><span style="height:38%;background:#895303"></span><span style="height:58%;background:#895303"></span><span style="height:46%;background:#CDAF62"></span><span style="height:80%;background:#CDAF62"></span><span style="height:100%;background:#FFFDF9"></span></div>' +
        '<div class="c-txt" style="bottom:4%;text-align:center;font-size:3cqw;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,253,249,.6)">Visuel provisoire · Excel</div></div>';
    }
    return '<div class="cover cover--guide" role="img" aria-label="Couverture du Guide Une Vie Alignée">' +
      '<i class="c-line" style="top:17%"></i><i class="c-line" style="bottom:8%"></i>' +
      '<i class="c-round" style="width:46%;background:#25243F;right:-10%;top:9%"></i>' +
      '<i class="c-round" style="width:32%;background:#25243F;left:-7%;bottom:14%"></i>' +
      '<div class="c-txt" style="top:31%"><div class="c-title">Une vie alignée</div>' +
      '<div class="c-sub">Se connaître · S’assumer · Révéler son plein potentiel</div>' +
      '<div class="c-small" style="margin-top:10cqw;font-size:4cqw">Le guide de transformation profonde pour toi, femme puissante qui s’ignore encore.</div>' +
      '<div class="c-kicker" style="margin-top:7cqw;font-size:4cqw;font-weight:900;letter-spacing:.14em">E-book</div></div></div>';
  }
  function fillCovers(root) {
    $$('[data-cover]', root).forEach(function (el) { el.innerHTML = cover(el.dataset.cover); });
  }

  /* --- En-tête, menu plein écran, pied de page --------------------------- */
  function renderChrome() {
    var socials = S.socials.filter(function (s) { return s.href; });
    var current = page === 'article' ? 'blog' : page === 'produit' ? 'boutique' : (page === 'connexion' || page === 'espace') ? 'cercle' : page;
    var head = $('#site-header');
    if (head) {
      head.outerHTML =
        '<header class="header"><div class="wrap header-in">' +
          '<a class="logo" href="index.html" aria-label="Une Vie Alignée, accueil"><span class="logo-dot" aria-hidden="true"></span>' +
            '<span class="logo-txt"><strong>Une vie alignée</strong><small>Se connaître · S’assumer · Révéler</small></span></a>' +
          '<nav class="nav" aria-label="Navigation principale">' +
            S.nav.slice(1).map(function (n) { return '<a href="' + n.href + '"' + (n.id === current ? ' aria-current="page"' : '') + '>' + esc(n.label) + '</a>'; }).join('') +
          '</nav>' +
          '<a class="btn btn-dore btn-sm btn-espace" href="connexion.html">' + I.lock + 'Mon espace</a>' +
          '<button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Ouvrir le menu"></button>' +
        '</div></header>' +
        '<div class="menu" id="menu">' +
          '<div class="shape oval" aria-hidden="true" style="width:280px;height:160px;background:#895303;right:-60px;top:40px"></div>' +
          '<div class="wrap"><nav aria-label="Menu">' +
            S.nav.map(function (n, i) { return '<a href="' + n.href + '"' + (n.id === current ? ' aria-current="page"' : '') + '><small>0' + (i + 1) + '</small>' + esc(n.label) + '</a>'; }).join('') +
          '</nav></div>' +
          '<div class="menu-foot"><div class="wrap"><span>' +
            socials.map(function (s) { return '<a href="' + esc(s.href) + '" target="_blank" rel="noopener">' + esc(s.label) + '</a>'; }).join('') +
            '</span><span class="it">Le processus compte autant que la destination.</span></div><div class="damier"></div></div>' +
        '</div>';

      var burger = $('.burger');
      var menu = $('#menu');
      var toggle = function (open) {
        burger.setAttribute('aria-expanded', open);
        burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
        menu.classList.toggle('is-open', open);
        document.body.classList.toggle('menu-open', open);
      };
      burger.addEventListener('click', function () { toggle(burger.getAttribute('aria-expanded') !== 'true'); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.classList.contains('is-open')) { toggle(false); burger.focus(); }
      });
    }

    var foot = $('#site-footer');
    if (foot) {
      foot.outerHTML =
        '<div class="damier damier--ocre" aria-hidden="true"></div>' +
        '<footer class="footer"><div class="wrap footer-in">' +
          '<div class="footer-top">' +
            '<div class="footer-brand"><a class="footer-logo" href="index.html" aria-label="Une Vie Alignée, accueil">Une vie<br>alignée</a>' +
              '<span class="it">' + esc(S.signature) + '</span>' +
              '<div class="socials">' + S.socials.map(function (s) {
                return '<a href="' + esc(s.href || '#') + '"' + (s.href ? ' target="_blank" rel="noopener"' : '') + ' aria-label="' + esc(s.label) + '">' + (I[s.label] || '') + '</a>';
              }).join('') + '</div></div>' +
            '<nav class="footer-nav" aria-label="Plan du site"><span class="eyebrow">Le site</span><ul>' +
              S.nav.map(function (n) { return '<li><a href="' + n.href + '">' + esc(n.label) + '</a></li>'; }).join('') +
              '<li><a class="gold" href="connexion.html">Accéder à mon espace</a></li></ul></nav>' +
            '<div class="news-card" id="newsletter"><p class="title">La lettre alignée</p>' +
              '<p>Les nouvelles publications et les ressources, directement dans ta boîte mail.</p>' +
              '<form class="form" data-newsletter novalidate>' +
                '<label class="field">E-mail<input type="email" name="email" autocomplete="email" required></label>' +
                '<label class="field">Prénom · facultatif<input type="text" name="prenom" autocomplete="given-name"></label>' +
                '<button class="btn btn-ocre" type="submit">M’informer</button>' +
              '</form><p class="form-msg" role="status"></p>' +
              '<p class="legal">En t’inscrivant, tu acceptes de recevoir la lettre d’Une Vie Alignée. Désinscription en un clic. <a href="#">Politique de confidentialité</a></p></div>' +
          '</div>' +
          '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + ' Une Vie Alignée. Tous droits réservés.</span>' +
            '<nav aria-label="Informations légales"><a href="#">Mentions légales</a><a href="#">CGV</a><a href="#">Politique de confidentialité</a></nav></div>' +
        '</div></footer>';
    }
  }

  /* --- Cartes réutilisées ------------------------------------------------ */
  function articleCard(a, i) {
    return '<a class="card reveal" href="article.html?a=' + encodeURIComponent(a.slug) + '">' +
      '<div class="card-media ph" style="background:' + TONES[i % TONES.length] + '"><span class="tag">' + esc(a.rubrique) + '</span><span class="ph-label">Image de l’article</span></div>' +
      '<span class="card-meta">' + esc(a.temps) + ' de lecture</span>' +
      '<span class="card-title">' + esc(a.titre) + '</span>' +
      '<span class="card-excerpt">' + esc(a.extrait) + '</span>' +
      '<span class="ulink">Lire l’article</span></a>';
  }
  function mediaCard(m) {
    var video = ['Reel', 'TikTok', 'YouTube', 'Story'].indexOf(m.format) !== -1;
    var ink = DARK[m.bg] ? 'rgba(255,253,249,.8)' : 'rgba(36,35,56,.65)';
    var cta = video ? 'Regarder la vidéo' : m.format === 'Podcast' ? 'Écouter l’épisode' : 'Voir la publication';
    return '<a class="media reveal" href="' + esc(m.lien || S.socials[0].href) + '" target="_blank" rel="noopener">' +
      '<div class="media-thumb" style="background:' + m.bg + '"><span class="tag">' + esc(m.format) + '</span>' +
        (video ? '<span class="play" aria-hidden="true">' + I.play + '</span>' : '') +
        '<span class="dur" style="color:' + ink + '">' + esc(m.duree) + '</span></div>' +
      '<span class="media-title">' + esc(m.titre) + '</span>' +
      '<span class="media-tags">' + m.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</span>' +
      '<span class="media-cta">' + cta + '</span></a>';
  }
  function chips(box, list, current, onPick) {
    box.innerHTML = list.map(function (l) {
      return '<button class="chip" type="button" data-v="' + esc(l) + '" aria-pressed="' + (l === current) + '">' + esc(l) + '</button>';
    }).join('');
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      $$('.chip', box).forEach(function (c) { c.setAttribute('aria-pressed', c === b); });
      onPick(b.dataset.v);
    });
  }
  function getProduit(id) {
    return S.produits.filter(function (p) { return p.id === id; })[0] || S.produits[0];
  }

  /* --- Accueil ------------------------------------------------------------ */
  function initHome() {
    var text = $('#rot-text');
    if (text) {
      var count = $('#rot-count'), bar = $('#rot-bar'), dots = $('#rot-dots'), idx = 0, timer;
      dots.innerHTML = S.phrases.map(function (p, i) { return '<button type="button" aria-label="Phrase ' + (i + 1) + '" aria-pressed="' + (i === 0) + '"></button>'; }).join('');
      var show = function (i) {
        idx = i;
        text.classList.add('is-out');
        setTimeout(function () {
          text.textContent = S.phrases[idx];
          count.textContent = '0' + (idx + 1) + ' / 0' + S.phrases.length;
          bar.style.width = Math.round((idx + 1) / S.phrases.length * 100) + '%';
          $$('button', dots).forEach(function (b, j) { b.setAttribute('aria-pressed', j === idx); });
          text.classList.remove('is-out');
        }, 250);
      };
      var loop = function () { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(function () { show((idx + 1) % S.phrases.length); }, 5000); };
      dots.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (b) { show($$('button', dots).indexOf(b)); loop(); }
      });
      text.textContent = S.phrases[0];
      loop();
    }
    var latest = $('#latest');
    if (latest) latest.innerHTML = S.articles.slice(0, 3).map(articleCard).join('');
    var social = $('#social');
    if (social) {
      social.innerHTML = S.medias.slice(0, 6).map(function (m) {
        var ink = DARK[m.bg] ? (m.format === 'Citation' ? '#CDAF62' : '#FFFDF9') : '#242338';
        return '<a class="social-tile" href="reseaux.html" style="background:' + m.bg + '"><span class="tag">' + esc(m.format) + '</span><strong style="color:' + ink + '">' + esc(m.titre) + '</strong></a>';
      }).join('');
    }
  }

  /* --- Blog --------------------------------------------------------------- */
  function initBlog() {
    var grid = $('#posts');
    if (!grid) return;
    var state = { r: params.get('rubrique') || 'Tout', q: '' };
    var featured = $('#featured'), empty = $('#empty');
    var feat = S.articles.filter(function (a) { return a.featured; })[0];
    if (feat) {
      featured.href = 'article.html?a=' + feat.slug;
      $('.featured-meta', featured).textContent = feat.rubrique + ' · ' + feat.temps;
      $('.featured-title', featured).textContent = feat.titre;
      $('.featured-body p', featured).textContent = feat.extrait;
    }
    function draw() {
      var q = norm(state.q.trim());
      var list = S.articles.filter(function (a) {
        return (state.r === 'Tout' || a.rubrique === state.r) && (!q || norm(a.titre + ' ' + a.extrait + ' ' + a.rubrique).indexOf(q) !== -1);
      });
      var showFeat = state.r === 'Tout' && !q && feat;
      featured.hidden = !showFeat;
      if (showFeat) list = list.filter(function (a) { return a !== feat; });
      grid.innerHTML = list.map(articleCard).join('');
      empty.hidden = list.length > 0 || showFeat;
      observe();
    }
    chips($('#chips'), ['Tout'].concat(S.rubriques), state.r, function (v) { state.r = v; draw(); });
    $('#q').addEventListener('input', function (e) { state.q = e.target.value; draw(); });
    draw();
  }

  /* --- Article ------------------------------------------------------------ */
  function initArticle() {
    var box = $('#article-body');
    if (!box) return;
    var a = S.articles.filter(function (x) { return x.slug === params.get('a'); })[0] || S.articles[0];
    document.title = a.titre + ' · Une vie alignée';
    $('#a-meta').textContent = a.rubrique + ' · ' + a.temps + ' de lecture' + (a.date ? ' · ' + a.date : '');
    $('#a-title').textContent = a.titre;
    $('#a-lead').textContent = a.extrait;
    var p = getProduit(a.produit);
    box.innerHTML = (a.body || '<p>[Texte de l’article à rédiger par Emma. Chaque article dispose de sa propre adresse web et peut intégrer images, vidéos et liens vers les ressources.]</p>') +
      '<div class="res-box"><div class="cover-wrap">' + cover(p.id) + '</div><div><span class="eyebrow">Pour aller plus loin</span>' +
      '<strong>' + esc(p.titre) + ' : ' + esc(p.accroche.toLowerCase()) + '</strong>' +
      '<a class="btn btn-ivoire" href="produit.html?id=' + p.id + '">Découvrir les ressources associées</a></div></div>';
    $('#a-theme').href = 'blog.html?rubrique=' + encodeURIComponent(a.rubrique);
    $('#related').innerHTML = S.articles.filter(function (x) { return x !== a; }).slice(0, 3).map(articleCard).join('');
    var copy = $('#copy');
    copy.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { copy.textContent = 'Lien copié'; });
    });
    $('#wa').href = 'https://wa.me/?text=' + encodeURIComponent(a.titre + ' ' + location.href);
  }

  /* --- Boutique ----------------------------------------------------------- */
  function initBoutique() {
    var grid = $('#products');
    if (!grid) return;
    grid.innerHTML = S.produits.map(function (p, i) {
      return '<article class="product reveal">' +
        '<div class="product-visual"><div class="cover-wrap">' + cover(p.id) + '</div></div>' +
        '<div class="product-body">' +
          '<div class="product-num"><span>0' + (i + 1) + ' / 0' + S.produits.length + '</span><span>' + esc(p.type) + '</span></div>' +
          '<h2>' + esc(p.titre) + '</h2><p class="it">' + esc(p.accroche) + '</p>' +
          '<p class="product-desc">' + esc(p.desc) + '</p>' +
          '<ul class="dots">' + p.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
          '<div class="price"><strong>' + esc(p.prix) + '</strong><span>' + esc(p.format) + ' · prix à confirmer</span></div>' +
          '<div class="actions"><a class="btn btn-nuit" href="produit.html?id=' + p.id + '">Découvrir le produit</a>' +
          '<a class="btn btn-line" href="produit.html?id=' + p.id + '#extrait">Voir un extrait</a></div>' +
        '</div></article>';
    }).join('');
  }

  /* --- Fiche produit ------------------------------------------------------ */
  function initProduit() {
    var buy = $('#buy');
    if (!buy) return;
    var p = getProduit(params.get('id'));
    document.title = p.titre + ' · Boutique · Une vie alignée';
    $('#crumb').textContent = p.titreCourt;
    $('#p-type').textContent = p.type + ' · ' + p.format;
    var parts = p.titre.split(', ');
    $('#p-title').innerHTML = parts.length > 1 ? esc(parts[0]) + ', <em>' + esc(parts[1]) + '</em>' : esc(p.titre);
    $('#p-promesse').textContent = p.promesse;
    $('#p-desc').textContent = p.desc;
    $('#p-prix').textContent = p.prix;
    $('#p-buy').href = p.href || '#';
    $('#p-objectif').textContent = p.objectif;
    $('#p-pourqui').textContent = p.pourQui;
    $('#p-fonctionnement').textContent = p.fonctionnement;
    $('#p-toc').innerHTML = p.sommaire.map(function (s, i) { return '<li><b>0' + (i + 1) + '</b>' + esc(s) + '</li>'; }).join('');
    $('#p-specs').innerHTML = p.specs.map(function (s) { return '<dt>' + esc(s[0]) + '</dt><dd>' + esc(s[1]) + '</dd>'; }).join('');

    var main = $('#gallery-main'), thumbs = $('#thumbs');
    var views = ['Couverture', 'Aperçu page 1', 'Aperçu page 2', 'Aperçu page 3'];
    thumbs.innerHTML = views.map(function (v, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" aria-label="' + v + '">' + (i === 0 ? 'Couv.' : 'p. ' + i) + '</button>'; }).join('');
    var show = function (i) {
      main.innerHTML = i === 0 ? '<div class="cover-wrap">' + cover(p.id) + '</div>' :
        '<div class="page-preview"><span style="font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#895303">' + views[i] + '</span>' +
        '<span style="height:14px;width:80%;background:#25243F"></span><span class="pl" style="width:100%"></span><span class="pl" style="width:92%"></span><span class="pl" style="width:96%"></span><span class="pl" style="width:70%"></span><em>Aperçu de page à fournir</em></div>';
      $$('button', thumbs).forEach(function (b, j) { b.setAttribute('aria-pressed', j === i); });
    };
    thumbs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show($$('button', thumbs).indexOf(b)); });
    show(0);

    $('#cross').innerHTML = S.produits.filter(function (x) { return x.id !== p.id; }).map(function (x) {
      return '<a class="cross" href="produit.html?id=' + x.id + '"><div class="cover-wrap">' + cover(x.id) + '</div><div>' +
        '<strong>' + esc(x.titre) + '</strong><span>' + esc(x.accroche) + '</span><em>' + esc(x.cta) + '</em></div></a>';
    }).join('');
  }

  /* --- Réseaux ------------------------------------------------------------ */
  function initReseaux() {
    var grid = $('#medias');
    if (!grid) return;
    var st = { f: 'Tout', t: 'Tous', q: '' };
    var empty = $('#empty');
    function draw() {
      var q = norm(st.q.trim());
      var list = S.medias.filter(function (m) {
        return (st.f === 'Tout' || m.format === st.f) && (st.t === 'Tous' || m.tags.indexOf(st.t) !== -1) && (!q || norm(m.titre + ' ' + m.tags.join(' ')).indexOf(q) !== -1);
      });
      grid.innerHTML = list.map(mediaCard).join('');
      empty.hidden = list.length > 0;
      observe();
    }
    chips($('#f-format'), ['Tout'].concat(S.formats), 'Tout', function (v) { st.f = v; draw(); });
    chips($('#f-theme'), ['Tous'].concat(S.themes), 'Tous', function (v) { st.t = v; draw(); });
    $('#q').addEventListener('input', function (e) { st.q = e.target.value; draw(); });
    draw();
  }

  /* --- Connexion (démo : aucune donnée n'est vérifiée ni enregistrée) ----- */
  function initConnexion() {
    var form = $('#auth-form');
    if (!form) return;
    var tabs = $$('.seg button');
    var set = function (mode) {
      var login = mode === 'login';
      tabs.forEach(function (t) { t.setAttribute('aria-selected', t.dataset.mode === mode); });
      $('#auth-title').textContent = login ? 'Accéder à mon espace' : 'Rejoindre le Cercle';
      $('#auth-sub').textContent = login ? 'Retrouve ta bibliothèque, tes parcours et la communauté.' : 'Crée ton compte pour rejoindre la communauté.';
      $('#f-prenom').hidden = login;
      $('#forgot').hidden = !login;
      $('#auth-submit').textContent = login ? 'Accéder à mon espace' : 'Créer mon compte';
    };
    tabs.forEach(function (t) { t.addEventListener('click', function () { set(t.dataset.mode); }); });
    if (params.get('mode') === 'signup') set('signup');
    form.addEventListener('submit', function (e) { e.preventDefault(); location.href = 'espace.html'; });
  }

  /* --- Espace membre ------------------------------------------------------ */
  function initEspace() {
    var nav = $('#app-nav');
    if (!nav) return;
    var show = function (id) {
      $$('button', nav).forEach(function (b) { if (b.dataset.panel === id) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
      $$('[data-panel-id]').forEach(function (p) { p.hidden = p.dataset.panelId !== id; });
      if (history.replaceState) history.replaceState(null, '', '#' + id);
    };
    nav.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show(b.dataset.panel); });
    $$('[data-goto]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); show(a.dataset.goto); scrollTo(0, 0); }); });
    var start = location.hash.slice(1);
    show($('[data-panel-id="' + start + '"]') ? start : 'accueil');

    var bf = $('#biblio-filtres');
    if (bf) {
      chips(bf, ['Tout', 'PDF', 'Carnet', 'Outil', 'Vidéo', 'Exercice'], 'Tout', function (v) {
        $$('#biblio .res').forEach(function (r) { r.hidden = v !== 'Tout' && r.dataset.type !== v; });
      });
    }
    $$('[data-like]').forEach(function (b) {
      b.addEventListener('click', function () {
        var on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', on);
        $('span', b).textContent = +b.dataset.like + (on ? 1 : 0);
      });
    });
  }

  /* --- Newsletter (démo : brancher Brevo ou MailerLite) ------------------ */
  function initForms() {
    $$('form[data-newsletter]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var msg = $('.form-msg', f.parentNode);
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim())) { msg.textContent = 'Cette adresse e-mail ne semble pas valide.'; f.email.focus(); return; }
        f.reset();
        msg.textContent = 'Merci ! Ton inscription est bien prise en compte.';
      });
    });
  }

  /* --- Apparition au défilement ------------------------------------------ */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  function observe() { $$('.reveal:not(.is-in)').forEach(function (el) { io ? io.observe(el) : el.classList.add('is-in'); }); }

  renderChrome();
  fillCovers();
  if (page === 'accueil') initHome();
  if (page === 'blog') initBlog();
  if (page === 'article') initArticle();
  if (page === 'boutique') initBoutique();
  if (page === 'produit') initProduit();
  if (page === 'reseaux') initReseaux();
  if (page === 'connexion') initConnexion();
  if (page === 'espace') initEspace();
  initForms();
  observe();
})();
