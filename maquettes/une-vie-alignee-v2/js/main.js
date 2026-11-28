/* =============================================================================
   Une vie alignée · v2 : affichage des pages à partir de js/data.js
   ============================================================================= */
(function () {
  'use strict';

  var S = window.SITE;
  var page = document.body.dataset.page;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtDate(d) {
    return new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* --- Icônes ------------------------------------------------------------ */
  var P = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
  var ICONS = {
    arrow: '<svg viewBox="0 0 24 24" ' + P + '><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    out: '<svg viewBox="0 0 24 24" ' + P + '><path d="M7 17L17 7M8 7h9v9"/></svg>',
    back: '<svg viewBox="0 0 24 24" ' + P + '><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" ' + P + '><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 018 0v3"/></svg>',
    search: '<svg viewBox="0 0 24 24" ' + P + '><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    reel: '<svg viewBox="0 0 24 24" ' + P + '><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M10 9l5 3-5 3z"/></svg>',
    carrousel: '<svg viewBox="0 0 24 24" ' + P + '><rect x="6" y="4" width="12" height="16" rx="2.5"/><path d="M3 7v10M21 7v10"/></svg>',
    live: '<svg viewBox="0 0 24 24" ' + P + '><circle cx="12" cy="12" r="2.5"/><path d="M7.5 7.5a6.4 6.4 0 000 9M16.5 7.5a6.4 6.4 0 010 9M4.6 4.6a10.5 10.5 0 000 14.8M19.4 4.6a10.5 10.5 0 010 14.8"/></svg>',
    podcast: '<svg viewBox="0 0 24 24" ' + P + '><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21"/></svg>',
    article: '<svg viewBox="0 0 24 24" ' + P + '><path d="M6 3.5h8l4 4v13H6z"/><path d="M9.5 12h5M9.5 16h5"/></svg>',
    home: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4 10.5L12 4l8 6.5V20H4z"/><path d="M9.5 20v-5.5h5V20"/></svg>',
    book: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5z"/><path d="M4 20.5A2.5 2.5 0 006.5 23H20"/></svg>',
    chat: '<svg viewBox="0 0 24 24" ' + P + '><path d="M20 15a2 2 0 01-2 2H8l-4 4V5a2 2 0 012-2h12a2 2 0 012 2z"/></svg>',
    gift: '<svg viewBox="0 0 24 24" ' + P + '><rect x="3.5" y="8" width="17" height="4.5" rx="1"/><path d="M5 12.5V21h14v-8.5M12 8v13M12 8S10.5 3.5 8 4.5 9 8 12 8zM12 8s1.5-4.5 4-3.5S15 8 12 8z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" ' + P + '><path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0112 7a4.5 4.5 0 017.5 3c0 5.4-7.5 10-7.5 10z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };
  var SOCIAL_ICONS = {
    Instagram: '<svg viewBox="0 0 24 24" ' + P + '><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg>',
    TikTok: '<svg viewBox="0 0 24 24" ' + P + '><path d="M14 3.5v11a3.5 3.5 0 11-3.5-3.5M14 3.5c.4 2.6 2.2 4.4 5 4.6"/></svg>',
    YouTube: '<svg viewBox="0 0 24 24" ' + P + '><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.5 9.5l4 2.5-4 2.5z" fill="currentColor"/></svg>',
    Pinterest: '<svg viewBox="0 0 24 24" ' + P + '><circle cx="12" cy="12" r="8.5"/><path d="M11 9.5c2.5-1.2 5 .3 4.2 2.8-.6 2-3.2 2.3-4 .8M11.5 10.5l-2 9"/></svg>'
  };
  var TYPES = { article: 'Article', reel: 'Reel', carrousel: 'Carrousel', live: 'Live', podcast: 'Podcast' };
  var TONES = ['', 'ph--blush', 'ph--ochre', 'ph--cream'];

  function media(src, label, i) {
    if (src) return '<img class="media-img" src="' + esc(src) + '" alt="' + esc(label) + '" loading="lazy">';
    return '<div class="ph ' + TONES[(i || 0) % TONES.length] + '" role="img" aria-label="' + esc(label) + '"><span>' + esc(label) + '</span></div>';
  }

  // « Une vie alignée » → petit « UNE VIE » au-dessus, « alignée » en grand
  function logoHtml() {
    var w = S.name.split(' ');
    var last = w.pop();
    return '<small>' + esc(w.join(' ').toUpperCase()) + '</small><span><i>' + esc(last.charAt(0)) + '</i>' + esc(last.slice(1)) + '</span>';
  }

  /* --- En-tête, menu plein écran, pied de page --------------------------- */
  function renderChrome() {
    var socials = S.socials.filter(function (s) { return s.href; });
    var head = $('#site-header');
    if (head) {
      var current = page === 'article' ? 'journal' : page;
      head.innerHTML =
        (S.maquette ? '<div class="maquette">Maquette <em>·</em> textes, photos et prix provisoires</div>' : '') +
        '<header class="header"><div class="wrap header-in">' +
          '<a class="logo" href="index.html" aria-label="' + esc(S.name) + ', accueil">' + logoHtml() + '</a>' +
          '<div class="header-right">' +
            S.nav.filter(function (n) { return n.id !== 'accueil' && n.id !== 'vip'; }).map(function (n) {
              return '<a class="header-link" href="' + n.href + '"' + (n.id === current ? ' aria-current="page"' : '') + '>' + esc(n.label) + '</a>';
            }).join('') +
            '<a class="pill pill-pink pill-sm" href="vip.html">' + ICONS.lock + 'Espace VIP</a>' +
            '<button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Ouvrir le menu"></button>' +
          '</div>' +
        '</div></header>' +
        '<div class="menu" id="menu" aria-hidden="true">' +
          '<div class="wrap"><nav aria-label="Navigation principale">' +
            S.nav.map(function (n, i) {
              return '<a href="' + n.href + '"' + (n.id === current ? ' aria-current="page"' : '') + '><small>' + pad(i + 1) + '</small>' + esc(n.label) + '</a>';
            }).join('') +
          '</nav></div>' +
          '<div class="menu-foot"><div class="wrap"><span>' +
            socials.map(function (s) { return '<a href="' + esc(s.href) + '" target="_blank" rel="noopener">' + esc(s.label) + '</a>'; }).join('') +
            '</span><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a></div><div class="checker checker--plum"></div></div>' +
        '</div>';

      var burger = $('.burger', head);
      var menu = $('#menu', head);
      function toggle(open) {
        burger.setAttribute('aria-expanded', open);
        burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
        menu.classList.toggle('is-open', open);
        menu.setAttribute('aria-hidden', !open);
        document.body.classList.toggle('menu-open', open);
      }
      burger.addEventListener('click', function () { toggle(burger.getAttribute('aria-expanded') !== 'true'); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.classList.contains('is-open')) { toggle(false); burger.focus(); }
      });
    }

    var foot = $('#site-footer');
    if (foot) {
      foot.innerHTML =
        '<div class="checker"></div>' +
        '<footer class="footer"><div class="wrap">' +
          '<div class="footer-top">' +
            '<div>' +
              '<a class="logo" href="index.html" aria-label="' + esc(S.name) + ', accueil">' + logoHtml() + '</a>' +
              '<p class="footer-tag">Contenus · accompagnements · communauté</p>' +
              '<div class="socials">' + socials.map(function (s) {
                return '<a href="' + esc(s.href) + '" target="_blank" rel="noopener" aria-label="' + esc(s.label) + '">' + (SOCIAL_ICONS[s.label] || esc(s.label.charAt(0))) + '</a>';
              }).join('') + '</div>' +
            '</div>' +
            '<ul class="footer-nav">' + S.nav.map(function (n) { return '<li><a href="' + n.href + '">' + esc(n.label) + '</a></li>'; }).join('') + '</ul>' +
            '<div class="card-form">' +
              '<h3>La lettre alignée</h3>' +
              '<p>Chaque dimanche, une réflexion, un exercice et les nouveautés, directement dans ta boîte mail.</p>' +
              '<form class="form-grid" data-newsletter novalidate>' +
                '<div class="field field--full"><label for="nl-email">Email</label><input id="nl-email" type="email" name="email" autocomplete="email" required></div>' +
                '<div class="field field--full"><label for="nl-prenom">Prénom · facultatif</label><input id="nl-prenom" type="text" name="prenom" autocomplete="given-name"></div>' +
                '<div class="field--full"><button class="pill pill-pink" type="submit">Je m’inscris</button></div>' +
              '</form>' +
              '<p class="form-msg" role="status"></p>' +
              '<p class="form-legal">En t’inscrivant, tu acceptes de recevoir la newsletter. Désinscription en un clic.</p>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + ' ' + esc(S.name) + '. Tous droits réservés.</span>' +
            '<span><a href="#">Mentions légales</a><a href="#">CGV</a><a href="#">Confidentialité</a></span></div>' +
        '</div></footer>';
    }
  }

  /* --- Cartes du journal -------------------------------------------------- */
  function postHref(p) {
    if (p.type === 'article') return 'article.html?slug=' + encodeURIComponent(p.slug);
    return p.link || S.instagram;
  }

  function card(p, i, featured) {
    var internal = p.type === 'article';
    var label = TYPES[p.type] || p.type;
    return '<article class="card reveal' + (featured ? ' card--featured' : '') + '">' +
      '<a class="card-link" href="' + esc(postHref(p)) + '"' + (internal ? '' : ' target="_blank" rel="noopener"') + '>' +
        '<div class="card-media">' + media(p.image, 'Visuel ' + label.toLowerCase(), i) +
          '<span class="tag">' + (ICONS[p.type] || '') + esc(label) + '</span>' +
          (p.type === 'reel' || p.type === 'live' ? '<span class="play" aria-hidden="true">' + ICONS.play + '</span>' : '') +
        '</div>' +
        '<div class="card-body">' +
          '<p class="meta">' + esc(p.theme) + ' · ' + fmtDate(p.date) + '</p>' +
          '<h3>' + esc(p.title) + '</h3>' +
          '<p>' + esc(p.excerpt) + '</p>' +
          '<span class="ulink">' + (internal ? 'Lire l’article' + ICONS.arrow : 'Voir la publication' + ICONS.out) + '</span>' +
        '</div>' +
      '</a></article>';
  }

  function sortedPosts() {
    return S.posts.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  }

  /* --- Offres ------------------------------------------------------------- */
  function offer(o, i, total) {
    return '<article class="offer reveal k-' + o.kind + (o.featured ? ' offer--featured' : '') + '">' +
      '<p class="num"><span>' + pad(i + 1) + ' / ' + pad(total) + '</span>' + (o.badge ? '<span class="badge">' + esc(o.badge) + '</span>' : '') + '</p>' +
      '<h3>' + esc(o.title) + '</h3>' +
      (o.desc ? '<p>' + esc(o.desc) + '</p>' : '') +
      '<div class="price"><strong>' + esc(o.price) + '</strong><span>' + esc(o.unit) + '</span></div>' +
      (o.note ? '<p class="plan-note">' + esc(o.note) + '</p>' : '') +
      '<ul class="checks">' + o.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
      '<a class="pill ' + (o.featured ? 'pill-pink' : 'pill-plum') + ' pill-block" href="' + esc(o.href || 'contact.html?sujet=' + encodeURIComponent(o.title)) + '">' + esc(o.cta) + ICONS.arrow + '</a>' +
    '</article>';
  }
  function offerList(list) { return list.map(function (o, i) { return offer(o, i, list.length); }).join(''); }

  /* --- Accueil ------------------------------------------------------------ */
  function renderHome() {
    var latest = $('#latest');
    if (latest) latest.innerHTML = sortedPosts().slice(0, 3).map(function (p, i) { return card(p, i); }).join('');
    var insta = $('#insta');
    if (insta) {
      var html = '';
      for (var i = 0; i < 6; i++) html += '<a href="' + esc(S.instagram) + '" target="_blank" rel="noopener" aria-label="Publication Instagram ' + (i + 1) + '">' + media('', 'Post', i) + '</a>';
      insta.innerHTML = html;
    }

    // Bloc « Tu le sens » : les phrases défilent toutes les 5 secondes
    var rot = $('#rotator');
    if (rot && S.feel && S.feel.length) {
      var count = $('.counter', rot), body = $('.rot-body', rot), idx = 0;
      var draw = function () {
        var f = S.feel[idx];
        count.textContent = pad(idx + 1) + ' / ' + pad(S.feel.length);
        body.innerHTML = '<h3>' + esc(f.title) + '</h3><p>' + esc(f.text) + '</p>';
      };
      draw();
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setInterval(function () {
          body.classList.add('is-out');
          setTimeout(function () { idx = (idx + 1) % S.feel.length; draw(); body.classList.remove('is-out'); }, 400);
        }, 5000);
      }
    }
  }

  /* --- Journal ------------------------------------------------------------ */
  function renderBlog() {
    var grid = $('#posts');
    if (!grid) return;
    var chips = $('#chips'), input = $('#q'), empty = $('#empty');
    var posts = sortedPosts();
    var state = { type: new URLSearchParams(location.search).get('type') || 'all', q: '' };

    var counts = {};
    posts.forEach(function (p) { counts[p.type] = (counts[p.type] || 0) + 1; });
    var types = ['all'].concat(Object.keys(TYPES).filter(function (t) { return counts[t]; }));
    chips.innerHTML = types.map(function (t) {
      var lbl = t === 'all' ? 'Tout' : TYPES[t] + 's';
      return '<button class="chip" type="button" data-type="' + t + '" aria-pressed="' + (state.type === t) + '">' + lbl + ' <small>' + (t === 'all' ? posts.length : counts[t]) + '</small></button>';
    }).join('');

    function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
    function draw() {
      var q = norm(state.q.trim());
      var list = posts.filter(function (p) {
        return (state.type === 'all' || p.type === state.type) && (!q || norm(p.title + ' ' + p.excerpt + ' ' + p.theme).indexOf(q) !== -1);
      });
      var feat = state.type === 'all' && !q;
      grid.innerHTML = list.map(function (p, i) { return card(p, i, feat && i === 0 && p.featured); }).join('');
      empty.hidden = list.length > 0;
      observe();
    }
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      state.type = b.dataset.type;
      $$('.chip', chips).forEach(function (c) { c.setAttribute('aria-pressed', c === b); });
      draw();
    });
    input.addEventListener('input', function () { state.q = input.value; draw(); });
    draw();
  }

  /* --- Article ------------------------------------------------------------ */
  function renderArticle() {
    var box = $('#article');
    if (!box) return;
    var slug = new URLSearchParams(location.search).get('slug');
    var articles = sortedPosts().filter(function (p) { return p.type === 'article'; });
    var p = articles.filter(function (a) { return a.slug === slug; })[0] || articles[0];
    document.title = p.title + ' · ' + S.name;

    box.innerHTML =
      '<section class="s-plum article-band"><div class="wrap"><header class="article-head">' +
        '<a class="back" href="blog.html">' + ICONS.back + 'Retour au journal</a>' +
        '<p class="meta">' + esc(p.theme) + ' · ' + fmtDate(p.date) + (p.read ? ' · ' + esc(p.read) + ' de lecture' : '') + '</p>' +
        '<h1>' + esc(p.title) + '</h1><p class="lead">' + esc(p.excerpt) + '</p>' +
      '</header></div></section>' +
      '<div class="wrap">' +
        '<div class="article-cover">' + media(p.image, 'Image de l’article', 1) + '</div>' +
        '<div class="prose">' + (p.body || '') + '</div>' +
        '<div class="share">Partager <a class="pill pill-line pill-sm" href="https://wa.me/?text=' + encodeURIComponent(p.title + ' ' + location.href) + '" target="_blank" rel="noopener">WhatsApp</a>' +
          '<button class="pill pill-line pill-sm" type="button" data-copy>Copier le lien</button></div>' +
      '</div>';

    var copy = $('[data-copy]', box);
    copy.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { copy.textContent = 'Lien copié'; });
    });
    var related = $('#related');
    if (related) related.innerHTML = sortedPosts().filter(function (a) { return a.slug !== p.slug; }).slice(0, 3).map(function (a, i) { return card(a, i + 1); }).join('');
  }

  /* --- Offres (page) ------------------------------------------------------ */
  function renderShop() {
    var grid = $('#offers-grid');
    if (!grid) return;
    var tabs = $$('.tabs [role="tab"]');
    function draw(kind) {
      grid.innerHTML = offerList(S.offers.filter(function (o) { return kind === 'all' || o.kind === kind; }));
      tabs.forEach(function (t) { t.setAttribute('aria-selected', t.dataset.kind === kind); });
      observe();
    }
    tabs.forEach(function (t) { t.addEventListener('click', function () { draw(t.dataset.kind); }); });
    draw(location.hash === '#produits' ? 'produit' : location.hash === '#accompagnements' ? 'service' : 'all');
  }

  /* --- Espace VIP --------------------------------------------------------- */
  function renderVip() {
    var V = S.vip;
    var perks = $('#perks');
    if (!perks) return;
    perks.innerHTML = V.perks.map(function (p) {
      return '<div class="perk reveal"><div class="ico">' + (ICONS[p.icon] || '') + '</div><h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + '</p></div>';
    }).join('');
    $('#plans').innerHTML = offerList(V.plans.map(function (p) { return Object.assign({ kind: 'vip', desc: '' }, p); }));
    $('#faq').innerHTML = V.faq.map(function (f) { return '<details><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>'; }).join('');

    var login = $('#vip-login');
    var app = $('#vip-app');
    login.addEventListener('submit', function (e) {
      e.preventDefault();
      buildApp(app, login.prenom.value.trim() || 'toi');
      login.closest('.login').hidden = true;
      app.hidden = false;
      app.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function buildApp(app, name) {
    var V = S.vip;
    var initial = name.charAt(0).toUpperCase();
    var done = V.program.steps.filter(function (s) { return s.done; }).length;
    var pct = Math.round(done / V.program.steps.length * 100);

    function replays(list) {
      return '<div class="replays">' + list.map(function (r, i) {
        return '<button class="replay" type="button"><div class="thumb">' + media('', '', i) +
          '<span class="play" aria-hidden="true">' + ICONS.play + '</span><span class="dur">' + esc(r.duration) + '</span></div>' +
          '<strong>' + esc(r.title) + '</strong><small>' + esc(r.theme) + '</small></button>';
      }).join('') + '</div>';
    }
    var program = '<h3>' + esc(V.program.title) + '</h3><p class="app-sub" style="margin:0">' + done + ' étapes sur ' + V.program.steps.length + ' · ' + pct + ' %</p>' +
      '<div class="progress"><i style="width:' + pct + '%"></i></div>' +
      '<ul class="todo">' + V.program.steps.map(function (s) {
        return '<li class="' + (s.done ? 'done' : '') + '"><span class="box">' + (s.done ? ICONS.check : '') + '</span><span>' + esc(s.title) + '</span></li>';
      }).join('') + '</ul>';
    var feed = '<h3>Communauté</h3><div class="compose"><span class="avatar">' + esc(initial) + '</span><input type="text" placeholder="Partage quelque chose avec le Cercle…" aria-label="Nouveau message"><button class="pill pill-plum pill-sm" type="button">Publier</button></div>' +
      V.feed.map(function (f) {
        var emma = f.role === 'Fondatrice';
        return '<div class="post"><div class="post-head"><span class="avatar' + (emma ? '' : ' member-ico') + '">' + esc(f.name.charAt(0)) + '</span><div><strong>' + esc(f.name) + '</strong>' + (emma ? '<span class="role">' + esc(f.role) + '</span>' : '') + '<small>' + esc(f.time) + '</small></div></div>' +
          '<p>' + esc(f.text) + '</p><div class="post-actions"><button type="button" aria-pressed="false" data-like="' + f.likes + '">' + ICONS.heart + '<span>' + f.likes + '</span></button><span>Répondre</span></div></div>';
      }).join('');

    var panels = {
      accueil: '<p class="app-hello">Bonjour <em>' + esc(name) + '</em>,</p><p class="app-sub">Heureuse de te retrouver dans le Cercle.</p>' +
        '<div class="live-card"><div><small>Prochain live</small><strong>' + esc(V.nextLive.title) + '</strong><span>' + esc(V.nextLive.date) + '</span></div><button class="pill pill-pink pill-sm" type="button">Ajouter à mon agenda</button></div>' +
        '<h3>Derniers replays</h3>' + replays(V.replays.slice(0, 3)),
      replays: '<h3>Bibliothèque de replays</h3>' + replays(V.replays),
      programme: program,
      communaute: feed
    };
    var tabs = [
      { id: 'accueil', label: 'Accueil', icon: 'home' },
      { id: 'replays', label: 'Replays', icon: 'play' },
      { id: 'programme', label: 'Programme', icon: 'book' },
      { id: 'communaute', label: 'Communauté', icon: 'chat' }
    ];

    app.innerHTML =
      '<div class="app"><div class="app-bar"><span class="logo">' + logoHtml() + '</span><span class="demo-pill">Démo</span><span class="avatar">' + esc(initial) + '</span></div>' +
      '<div class="app-body"><div class="app-side" role="tablist" aria-label="Espace membre">' +
        tabs.map(function (t, i) { return '<button type="button" role="tab" data-panel="' + t.id + '" aria-selected="' + (i === 0) + '">' + ICONS[t.icon] + t.label + '</button>'; }).join('') +
      '</div><div class="app-main" role="tabpanel" id="app-main"></div></div></div>';

    var main = $('#app-main', app);
    function show(id) {
      main.innerHTML = panels[id];
      $$('[role="tab"]', app).forEach(function (b) { b.setAttribute('aria-selected', b.dataset.panel === id); });
    }
    $('.app-side', app).addEventListener('click', function (e) {
      var b = e.target.closest('[role="tab"]');
      if (b) show(b.dataset.panel);
    });
    main.addEventListener('click', function (e) {
      var like = e.target.closest('[data-like]');
      if (!like) return;
      var on = like.getAttribute('aria-pressed') !== 'true';
      like.setAttribute('aria-pressed', on);
      $('span', like).textContent = +like.dataset.like + (on ? 1 : 0);
    });
    show('accueil');
  }

  /* --- Formulaires -------------------------------------------------------- */
  function initForms() {
    $$('form[data-newsletter]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var email = f.email.value.trim();
        var msg = $('.form-msg', f.parentNode);
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = 'Cette adresse email ne semble pas valide.'; f.email.focus(); return; }
        f.reset();
        msg.textContent = 'Merci ! Ton inscription est bien prise en compte.';
      });
    });

    var form = $('#contact-form');
    if (!form) return;
    var note = $('.form-msg', form);
    var btn = $('button[type="submit"]', form);
    var sujet = new URLSearchParams(location.search).get('sujet');
    if (sujet) {
      var sel = form.sujet;
      if (!$$('option', sel).some(function (o) { return o.value === sujet; })) sel.insertAdjacentHTML('beforeend', '<option>' + esc(sujet) + '</option>');
      sel.value = sujet;
    }
    function openMail(nom, email, msg) {
      location.href = 'mailto:' + S.email + '?subject=' + encodeURIComponent(form.sujet.value + ' · ' + nom) + '&body=' + encodeURIComponent(msg + '\n\n' + nom + '\n' + email);
      note.textContent = 'Ta messagerie va s’ouvrir avec le message prêt à envoyer.';
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nom = form.nom.value.trim(), email = form.email.value.trim(), msg = form.message.value.trim();
      if (!nom || !email || !msg) { note.textContent = 'Merci de remplir ton prénom, ton email et ton message.'; (!nom ? form.nom : !email ? form.email : form.message).focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { note.textContent = 'Cette adresse email ne semble pas valide.'; form.email.focus(); return; }
      if (location.protocol === 'file:' || !window.fetch) { openMail(nom, email, msg); return; }
      btn.disabled = true;
      note.textContent = 'Envoi en cours…';
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.reset();
        note.textContent = 'Merci, ton message est bien envoyé. Je te réponds très vite.';
      }).catch(function () { openMail(nom, email, msg); })
        .then(function () { btn.disabled = false; });
    });
  }

  /* --- Apparition au défilement ------------------------------------------ */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  function observe() {
    $$('.reveal:not(.is-in)').forEach(function (el) { io ? io.observe(el) : el.classList.add('is-in'); });
  }

  function fillStatic() {
    $$('[data-icon]').forEach(function (el) { el.innerHTML = ICONS[el.dataset.icon] || ''; });
    $$('[data-insta]').forEach(function (a) { a.href = S.instagram; });
    $$('[data-handle]').forEach(function (el) { el.textContent = S.handle; });
    $$('[data-email]').forEach(function (a) { a.href = 'mailto:' + S.email; a.firstChild.textContent = S.email; });
  }

  renderChrome();
  fillStatic();
  if (page === 'accueil') renderHome();
  if (page === 'journal') renderBlog();
  if (page === 'article') renderArticle();
  if (page === 'offres') renderShop();
  if (page === 'vip') renderVip();
  initForms();
  observe();
})();
