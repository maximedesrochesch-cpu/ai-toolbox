(function () {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); };
  var on = function (root, sel, fn) { root.querySelectorAll(sel).forEach(function (n) { n.onclick = function (e) { fn(n, e); }; }); };

  /* Données écrites par scripts/build_catalog.py. Pour les modifier : catalog/ et artifacts/. */
  var DATA = window.TOOLBOX;
  var ITEMS = DATA.tools;
  var CONCEPTS = DATA.concepts;
  var ARTIFACTS = DATA.artifacts;
  var TOPICS = DATA.topics;
  var LEARN = DATA.learn;
  var TREND = DATA.period;
  /* Chaque langue a sa propre adresse, pour que Google montre la bonne. Sans adresse voisine, on change la langue sur place. */
  var ROOT = document.documentElement.dataset.root || '', ALT = document.documentElement.dataset.alt || '';

  var TX = {
    fr: {
      by: ["Créé par Maxime", "Créé par Maxime, voir son profil GitHub"], subtitle: "Construis avec l'IA, une brique à la fois.",
      nav: { comprendre: "Comprendre", sujets: "Compétences", catalogue: "Toolbox", apprendre: "Apprendre", artifacts: "Artifacts" },
      learn: { h: "Apprends l'IA gratuitement", lead: "Des cours gratuits, et des créateurs à suivre. Ouvre une compétence pour voir les outils qui vont avec.", first: "Tu débutes ? Commence par les mots de base", certificate: "Cours avec certificat", badge: "Cours avec badge", badgeD: "Un badge prouve que tu as fini le cours, mais ce n'est pas un certificat. Les cours d'Anthropic donnent un badge.", creators: "Créateurs à suivre", pick: "Choix de Maxime", level: { beginner: "Débutant", code: "Bases de code", python: "Bases de Python" }, lang: { fr: "En français", en: "En anglais" }, subs: function (n) { return n + " abonnés"; }, note: function (d) { return "Vérifié le " + d + ". Une offre gratuite peut changer : regarde la page du cours avant de commencer."; }, tab: "s'ouvre dans un nouvel onglet", all: "Voir tous les cours et créateurs", page: "Page à partager", topic: "Apprendre" },
      topics: { h: "Quelle compétence veux-tu équiper ?", lead: "Choisis-en une pour voir ses responsabilités et ce qu'il faut utiliser pour chacune.", of: "Outils IA pour ", back: "‹ Toutes les compétences", duties: "Responsabilités", dutiesD: "Ouvre-en une pour voir quoi utiliser. La plus importante est en premier.", see: function (n) { return "Voir les " + n + " choix"; }, imp: "Importance", needs: "Ce que le métier demande", rank: "Quoi utiliser", rankD: "La note sur 100 combine l'importance de la tâche dans le métier et ce que le composant en fait. Ce deuxième point est notre avis, sans essai.", ads: "Les plus demandés dans les offres d'emploi : ", src: function (j) { return "Importance des tâches et offres d'emploi : O*NET (États-Unis), métier « " + j + " »."; }, srcL: "Voir la source ↗", lic: "Données du département américain du Travail, traduites et résumées, licence CC BY 4.0.", skills: "Skills", tools: "Outils à maîtriser", kind: { agent: "Agent", process: "Processus" }, get: "Installer", more: function (n) { return "Voir les " + n + " outils dans la toolbox"; }, prop: "Compétences", every: "Toutes les compétences", page: "Page à partager" },
      hero: ["Quel outil IA te faut-il ?", "Skill, MCP, hook, agent : ces mots se ressemblent. Pars de ton besoin."], steps: ["Choisis ce que tu veux faire", "Vois la brique qui le fait", "Copie la commande d'un outil"], start: "Choisir mon besoin", browseAll: "Voir tous les outils", page: "Lire le guide", list: "Par besoin", compare: "Comparer", bricks: "Que veux-tu faire ?", around: "Ce qui les entoure",
      when: "Choisis-le si", avoid: "Évite-le si", ex: "Exemple", see: "Voir : ", crit: "Critère",
      rows: [["who", "Qui décide"], ["memory", "Où va la mémoire"], ["repeat", "Ce qui se réutilise"], ["scale", "Pour quelle taille"]],
      all: "Tous les types", whatIs: "C'est quoi ?",
      views: { all: "Tout", trend: "Trending", top: "Top 50", favs: "★ Favoris" }, disp: { list: "Afficher en liste", grid: "Afficher en grille" }, dispL: "Affichage",
      filter: "Filtrer", search: "Chercher un outil", clear: "Tout effacer", remove: "Retirer le filtre", back: "‹ Retour",
      groupBy: "Grouper par", group: { type: "Type", topic: "Compétence" }, openAll: "Tout ouvrir", shutAll: "Tout fermer", fields: { topic: "Compétence", llm: "Compatible avec", src: "Source", mine: "Origine" }, src: { gh: "Sur GitHub", web: "Hors GitHub" }, mine: "Créé par moi",
      name: "Nom", type: "Type", what: "À quoi ça sert", stars: "Étoiles", gain: "Gain",
      topNote: "Les 50 repos utiles en IA les plus étoilés, au " + DATA.starsDate.fr + ". Les listes, les cours et le code général sont exclus.",
      trendNote: function (n, d) { return "Les " + n + " outils IA qui ont gagné le plus d'étoiles sur GitHub, " + d + ". Les listes, les cours, le piratage et le contenu adulte sont exclus."; }, soon: "Bientôt disponible.", spotted: "Repéré dans Trending. Il n'est pas encore dans la toolbox : suis les instructions sur GitHub.", ask: "1. Envoie ce message à ton IA", install: "1. Installe", address: "1. Ajoute cette adresse", download: "1. Télécharge", getIt: "Va sur le site ou le dépôt pour l'obtenir.", setup: "2. Configure", connect: "1. Relie-le à Claude Code",
      cat: "Catégorie", works: "Fonctionne avec", price: "Licence ou prix", inc: "Contient", result: "Exemple créé avec",
      gh: "Ouvrir sur GitHub ↗", web: "Ouvrir le site ↗", work: "Ouvrir l'artifact ↗", prompt: "Le prompt utilisé", made: "Fait avec",
      copy: "Copier", copied: "Copié ✓", copyFail: "Copie bloquée",
      none: "Aucun outil trouvé", noneD: "Essaie un autre mot ou retire un filtre.",
      noFav: "Aucun favori pour l'instant", noFavD: "Clique sur ★ à côté d'un outil pour le retrouver ici.", browse: "Voir tous les outils",
      favAdd: "Ajouter aux favoris", favDel: "Retirer des favoris", close: "Fermer", theme: "Changer le thème clair ou sombre", types: "Type d'outil", found: " outils", local: "Modèle local"
    },
    en: {
      by: ["Made by Maxime", "Made by Maxime, see their GitHub profile"], subtitle: "Build with AI, one brick at a time.",
      nav: { comprendre: "Understand", sujets: "Topics", catalogue: "Toolbox", apprendre: "Learn", artifacts: "Artifacts" },
      learn: { h: "Learn AI for free", lead: "Free courses, and creators to follow. Open a topic to see the tools that go with it.", first: "New to this? Start with the basic words", certificate: "Courses with a certificate", badge: "Courses with a badge", badgeD: "A badge proves you finished the course, but it is not a certificate. Anthropic's courses give a badge.", creators: "Creators to follow", pick: "Maxime's pick", level: { beginner: "Beginner", code: "Some coding", python: "Some Python" }, lang: { fr: "In French", en: "In English" }, subs: function (n) { return n + " followers"; }, note: function (d) { return "Checked on " + d + ". A free offer can change: look at the course page before you start."; }, tab: "opens in a new tab", all: "See all courses and creators", page: "Page to share", topic: "Learn" },
      topics: { h: "What do you want to get better at?", lead: "Pick a topic to see its responsibilities and what to use for each one.", of: "AI tools for ", back: "‹ All topics", duties: "Responsibilities", dutiesD: "Open one to see what to use. The most important comes first.", see: function (n) { return "See the " + n + " options"; }, imp: "Importance", needs: "What the field demands", rank: "What to use", rankD: "The score out of 100 combines how important the task is in the field and how much of it the component does. That second part is our opinion, not a test.", ads: "Most requested in job ads: ", src: function (j) { return "Task importance and job ads: O*NET (United States), occupation “" + j + "”."; }, srcL: "See the source ↗", lic: "Data from the U.S. Department of Labor, summarized, CC BY 4.0 license.", skills: "Skills", tools: "Tools to master", kind: { agent: "Agent", process: "Process" }, get: "Install", more: function (n) { return "See all " + n + " tools in the toolbox"; }, prop: "Topics", every: "All topics", page: "Page to share" },
      hero: ["Which AI tool do you need?", "Skill, MCP, hook, agent: the words sound alike. Start from what you need."], steps: ["Pick what you want to do", "See the block that does it", "Copy a tool's command"], start: "Pick what I need", browseAll: "See all tools", page: "Read the guide", list: "By need", compare: "Compare", bricks: "What do you want to do?", around: "What surrounds them",
      when: "Pick it if", avoid: "Skip it if", ex: "Example", see: "See: ", crit: "Criterion",
      rows: [["who", "Who decides"], ["memory", "Where memory goes"], ["repeat", "What is reusable"], ["scale", "For what size"]],
      all: "All types", whatIs: "What is it?",
      views: { all: "All", trend: "Trending", top: "Top 50", favs: "★ Saved" }, disp: { list: "Show as list", grid: "Show as grid" }, dispL: "Display",
      filter: "Filter", search: "Search a tool", clear: "Clear all", remove: "Remove filter", back: "‹ Back",
      groupBy: "Group by", group: { type: "Type", topic: "Topic" }, openAll: "Expand all", shutAll: "Collapse all", fields: { topic: "Topic", llm: "Works with", src: "Source", mine: "Origin" }, src: { gh: "On GitHub", web: "Not on GitHub" }, mine: "Created by me",
      name: "Name", type: "Type", what: "What it does", stars: "Stars", gain: "Gain",
      topNote: "The 50 most starred repos useful for AI, as of " + DATA.starsDate.en + ". Lists, courses and general code are excluded.",
      trendNote: function (n, d) { return "The " + n + " AI tools that gained the most stars on GitHub, " + d + ". Lists, courses, hacking and adult content are excluded."; }, soon: "Coming soon.", spotted: "Spotted in Trending. Not in the toolbox yet: follow the instructions on GitHub.", ask: "1. Send this message to your AI", install: "1. Install", address: "1. Add this address", download: "1. Download", getIt: "Get it from the website or repo.", setup: "2. Set up", connect: "1. Connect it to Claude Code",
      cat: "Category", works: "Works with", price: "License or price", inc: "Includes", result: "Example made with it",
      gh: "Open on GitHub ↗", web: "Open website ↗", work: "Open the artifact ↗", prompt: "Prompt used", made: "Made with",
      copy: "Copy", copied: "Copied ✓", copyFail: "Copy blocked",
      none: "No tool found", noneD: "Try another word or remove a filter.",
      noFav: "Nothing saved yet", noFavD: "Click ★ next to a tool to find it here.", browse: "See all tools",
      favAdd: "Add to saved", favDel: "Remove from saved", close: "Close", theme: "Switch light or dark theme", types: "Tool type", found: " tools", local: "Local model"
    }
  };
  /* ===== Illustrations (SVG dessinés ici, aucune image externe) ===== */
  var hash = function (s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

  /* Briques : petites boîtes en relief, assemblées selon le rôle de chaque brique */
  var EX = [0.94, 0.23], EY = [-0.62, 0.36], U = 20;
  function P(x, y, z) { return [(x * EX[0] + y * EY[0]) * U, (x * EX[1] + y * EY[1] - z) * U]; }
  function poly(c, pts) { return '<path class="' + c + '" d="M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z"/>'; }
  function box(b) {
    var x = b[0], y = b[1], z = b[2], w = b[3], d = b[4], h = b[5], t = b[6], o = b[7] || {}, X = x + w, Y = y + d, Z = z + h, s = '';
    s += poly('fl', [P(x, Y, z), P(X, Y, z), P(X, Y, Z), P(x, Y, Z)]) + poly('fr', [P(X, y, z), P(X, Y, z), P(X, Y, Z), P(X, y, Z)]) + poly('ft', [P(x, y, Z), P(X, y, Z), P(X, Y, Z), P(x, Y, Z)]);
    if (!o.flat) for (var j = 0; j < d; j++) for (var i = 0; i < w; i++) {
      var c = P(x + i + Math.min(0.5, w / 2), y + j + Math.min(0.5, d / 2), Z), rx = 0.31 * U, ry = 0.15 * U, k = 0.17 * U;
      s += '<path class="fs" d="M' + (c[0] - rx) + ' ' + (c[1] - k) + 'v' + k + 'a' + rx + ' ' + ry + ' 0 0 0 ' + 2 * rx + ' 0v-' + k + 'z"/><ellipse class="ft2" cx="' + c[0] + '" cy="' + (c[1] - k) + '" rx="' + rx + '" ry="' + ry + '"/>';
    }
    if (o.screen) { var q = function (a, e) { return P(x + w * a, Y, z + h * e); }; s += poly('scr', [q(0.1, 0.12), q(0.9, 0.12), q(0.9, 0.74), q(0.1, 0.74)]) + poly('ln', [q(0.2, 0.52), q(0.7, 0.52), q(0.7, 0.6), q(0.2, 0.6)]) + poly('ln', [q(0.2, 0.32), q(0.5, 0.32), q(0.5, 0.4), q(0.2, 0.4)]); }
    if (o.clock) { var m = P(x + w / 2, y + d / 2, Z), r = 0.8 * U; s += '<path class="fs" d="M' + (m[0] - r) + ' ' + (m[1] - 9) + 'v9a' + r + ' ' + r * 0.5 + ' 0 0 0 ' + 2 * r + ' 0v-9z"/><ellipse class="scr" cx="' + m[0] + '" cy="' + (m[1] - 9) + '" rx="' + r + '" ry="' + r * 0.5 + '"/><path class="hand" d="M' + m[0] + ' ' + (m[1] - 9) + 'l-1 -6M' + m[0] + ' ' + (m[1] - 9) + 'l9 2"/>'; }
    if (o.label) { var a = P(x + w / 2, Y, z + h * 0.32); s += '<text class="blab" text-anchor="middle" transform="matrix(' + EX[0] + ' ' + EX[1] + ' 0 1 ' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ')">' + esc(o.label) + '</text>'; }
    return '<g class="bx t-' + t + '">' + s + '</g>';
  }
  var BUILD = {
    skill: [[0, 0, 0, 2, 2, 1.3, 'skill']],
    plugin: [[0, 0, 0, 2, 2, 0.8, 'plugin', { flat: 1 }], [0, 0, 0.8, 2, 2, 0.5, 'skill', { flat: 1 }], [0, 0, 1.3, 2, 2, 0.5, 'mcp']],
    subagent: [[0, 0, 0, 2, 2, 1.5, 'subagent'], [3, 1, 0, 1, 1, 0.7, 'subagent']],
    team: [[0, 0, 0, 4, 2, 0.3, 'app', { flat: 1 }], [0, 0, 0.3, 1, 1, 1.4, 'team'], [1.5, 0.5, 0.3, 1, 1, 0.8, 'workflow'], [3, 1, 0.3, 1, 1, 1.1, 'subagent']],
    workflow: [[0, 0, 0, 1, 2, 0.5, 'workflow'], [1, 0, 0, 1, 2, 1.1, 'workflow'], [2, 0, 0, 1, 2, 1.7, 'workflow']],
    hook: [[0, 0, 0, 1, 1, 1.2, 'hook', { flat: 1 }], [3, 0, 0, 1, 1, 1.2, 'hook', { flat: 1 }], [0, 0, 1.2, 4, 1, 0.6, 'hook']],
    automation: [[0, 0, 0, 2, 2, 1, 'automation', { flat: 1, clock: 1 }]],
    mcp: [[0, 0, 0, 2, 1, 1.1, 'mcp'], [2, 0.3, 0.4, 0.7, 0.3, 0.3, 'app', { flat: 1 }], [2.7, 0, 0, 2, 1, 1.1, 'mcp']],
    app: [[0, 0, 0, 3, 0.8, 2, 'app', { flat: 1, screen: 1 }]],
    system: [[0, 0, 0, 4, 3, 0.35, 'system', { flat: 1 }], [0, 0, 0.35, 2, 2, 1.7, 'skill'], [2, 0, 0.35, 2, 1, 1, 'mcp'], [2, 1, 0.35, 1, 2, 0.6, 'automation'], [3, 2, 0.35, 1, 1, 1.1, 'hook']],
    artifact: [[0, 0, 0, 3, 2, 0.3, 'artifact'], [0.4, 0.8, 0.3, 2.2, 0.3, 1.9, 'artifact', { flat: 1, screen: 1 }]]
  };
  function svgOf(boxes, cls, wrap) {
    var xs = [], ys = [];
    boxes.forEach(function (b) { [0, b[3]].forEach(function (i) { [0, b[4]].forEach(function (j) { [0, b[5] + 0.45].forEach(function (k) { var p = P(b[0] + i, b[1] + j, b[2] + k); xs.push(p[0]); ys.push(p[1]); }); }); }); });
    var x0 = Math.min.apply(0, xs) - 2, y0 = Math.min.apply(0, ys) - 2, w = Math.max.apply(0, xs) + 2 - x0, h = Math.max.apply(0, ys) + 2 - y0;
    return '<svg class="' + cls + '" viewBox="' + [x0, y0, w, h].map(function (n) { return n.toFixed(1); }).join(' ') + '"' + (wrap ? '' : ' aria-hidden="true"') + '>' + boxes.map(function (b, i) { return wrap ? wrap(box(b), b, i) : box(b); }).join('') + '</svg>';
  }
  /* Chaque outil a son propre assemblage, dans la couleur de son type */
  function brick(t, id) {
    if (!id) return svgOf(BUILD[t], 'brick');
    var h = hash(id), r = function (k) { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; h = (h ^ (h >>> 13)) >>> 0; return h % k; }, z = [[0, 0], [0, 0], [0, 0], [0, 0]], out = [];
    var sz = [[4, 2], [2, 2], [2, 1], [1, 2], [1, 1], [3, 1], [1, 1]], n = 3 + r(3), tone = ['', ' lite', '', ' deep'];
    for (var i = 0; i < n; i++) {
      var s = i ? sz[1 + r(6)] : sz[r(2)], x = r(5 - s[0]), y = r(3 - s[1]), top = 0;
      for (var p = x; p < x + s[0]; p++) for (var q = y; q < y + s[1]; q++) top = Math.max(top, z[p][q]);
      if (top > 1.9) continue;
      var hh = [0.45, 0.8, 1.1][r(3)];
      out.push([x, y, top, s[0], s[1], hh, t + tone[(i + r(2)) % 4]]);
      for (p = x; p < x + s[0]; p++) for (q = y; q < y + s[1]; q++) z[p][q] = top + hh;
    }
    out.sort(function (u, v) { return v[0] >= u[0] + u[3] || v[1] >= u[1] + u[4] || v[2] >= u[2] + u[5] ? -1 : u[0] >= v[0] + v[3] || u[1] >= v[1] + v[4] || u[2] >= v[2] + v[5] ? 1 : 0; });
    return svgOf(out, 'brick');
  }

  /* Scènes : un petit dessin qui montre comment la brique travaille */
  var SC = {
    skill: '<path class="pg" d="M72 14h96v112H72z"/><path d="M106 40h46M106 70h46M106 100h34"/><path d="M84 33h13v13H84zM84 63h13v13H84zM84 93h13v13H84z"/><path class="ac draw d1" pathLength="1" d="M86 39l5 6 11-15"/><path class="ac draw d2" pathLength="1" d="M86 69l5 6 11-15"/><path class="ac draw d3" pathLength="1" d="M86 99l5 6 11-15"/>',
    plugin: '<g class="drop d1"><circle cx="92" cy="56" r="13" class="fa"/></g><g class="drop d2"><path class="pg" d="M108 40h26v26h-26z"/></g><g class="drop d3"><path class="fa" d="M150 68l14-26 14 26z"/></g><path class="pg" d="M66 72h108v52H66z"/><path d="M66 72L50 56M174 72l16-16M104 92h32"/>',
    subagent: '<circle cx="58" cy="70" r="28" class="pg"/><path d="M48 66v4M68 66v4M50 80q8 6 16 0"/><path class="dash" d="M92 70h66"/><path class="pg" d="M168 38h40v54h-40zM174 32h40v54"/><path d="M176 52h24M176 62h24M176 72h16"/><g class="trip"><circle cx="104" cy="70" r="12" class="fa"/><path d="M100 68v3M108 68v3"/></g>',
    team: '<path class="pg" d="M74 24h92v70H74zM105 24v70M136 24v70"/><path class="fa hopx" d="M80 34h19v12H80z"/><path d="M111 34h19v12h-19zM111 54h19v12h-19zM142 34h19v12h-19z"/><circle cx="60" cy="112" r="13" class="pg"/><circle cx="120" cy="116" r="13" class="fa"/><circle cx="180" cy="112" r="13" class="pg"/><path d="M56 110v3M64 110v3M116 114v3M124 114v3M176 110v3M184 110v3"/>',
    workflow: '<path class="dash" d="M54 70h132"/><rect class="pg" x="26" y="48" width="44" height="44"/><rect class="pg" x="98" y="48" width="44" height="44"/><rect class="pg" x="170" y="48" width="44" height="44"/><path d="M44 62l6-4v24M112 62q8-8 14 0q2 6-14 20h16M184 60h14l-8 9q12 4 4 12q-6 4-12-1"/><path class="ac kpop d1" d="M26 104h44"/><path class="ac kpop d2" d="M98 104h44"/><path class="ac kpop d3" d="M170 104h44"/>',
    hook: '<path class="dash" d="M14 104h200"/><path class="pg" d="M128 14h34v16h-34z"/><g class="gate"><path class="fa" d="M136 30h18v92h-18z"/><path d="M136 52l18-12M136 74l18-12M136 96l18-12M136 118l18-12"/></g><g class="stop"><circle cx="116" cy="102" r="15" class="pg"/><path d="M109 98l4 4M113 98l-4 4M119 98l4 4M123 98l-4 4M112 109h8"/></g><path class="ac kpop d3" d="M178 42l24 24M202 42l-24 24"/>',
    automation: '<circle cx="84" cy="70" r="42" class="pg"/><path d="M84 34v7M84 99v7M48 70h7M113 70h7"/><path d="M84 70v-24"/><path class="ac spin" d="M84 70h22"/><g class="slide d3"><path class="pg" d="M152 42h48v60h-48z"/><path d="M160 56h32M160 68h32M160 80h20"/></g>',
    mcp: '<path d="M14 70h42"/><g class="plug"><path class="fa" d="M56 48h34q14 0 14 22t-14 22H56z"/><path d="M104 60h16M104 80h16"/></g><path class="pg" d="M124 44h34v52h-34z"/><path d="M158 70h20"/><rect class="pg" x="178" y="46" width="46" height="48"/><path d="M178 58h46"/><path class="ac kpop d3" d="M112 34l-6-12M124 32v-14M136 34l6-12"/>',
    app: '<rect class="pg" x="46" y="18" width="148" height="104"/><path d="M46 38h148M56 28h.1M66 28h.1M76 28h.1M60 54h60M60 68h44"/><rect class="fa press" x="126" y="82" width="52" height="24"/><path class="cur pg" d="M156 96l4 24 7-8 11-1z"/>',
    system: '<path class="dash" d="M120 70L56 34M120 70l64-36M120 70l-64 38M120 70l64 38"/><circle cx="120" cy="70" r="25" class="fa beat"/><path d="M112 67v4M128 67v4M113 79q7 5 14 0"/><rect class="pg kpop d1" x="30" y="16" width="42" height="32"/><rect class="pg kpop d2" x="168" y="16" width="42" height="32"/><rect class="pg kpop d3" x="168" y="92" width="42" height="32"/><rect class="pg kpop d4" x="30" y="92" width="42" height="32"/>',
    artifact: '<path class="pg" d="M66 16h108v108H66z"/><path class="fa kpop d1" d="M78 28h84v34H78z"/><path class="draw d2" pathLength="1" d="M78 78h84"/><path class="draw d3" pathLength="1" d="M78 92h84"/><path class="draw d4" pathLength="1" d="M78 106h52"/><path class="ac kpop d4" d="M194 20v18M185 29h18M46 88v14M39 95h14"/>'
  };
  function scene(t) { return '<svg class="scene" viewBox="0 0 240 140" aria-hidden="true">' + SC[t] + '</svg>'; }

  function artOf(t, id) { return '<span class="art" aria-hidden="true">' + brick(t, id) + '</span>'; }
  /* Mur des 8 briques : chaque brique ouvre sa définition */
  var WALL = [['workflow', 0, 0], ['hook', 4, 0], ['automation', 8, 0], ['subagent', 1.5, 1], ['team', 5.5, 1], ['mcp', 9.5, 1], ['skill', 3, 2], ['plugin', 7, 2]];
  function hero() {
    var el = $('hero-comprendre'), h = T().hero;
    el.classList.toggle('drop-in', !hero.done && S.tab === 'comprendre'); if (S.tab === 'comprendre') hero.done = true; /* les briques tombent une seule fois */
  el.innerHTML = '<div class="hero-tx"><h1>' + h[0] + '</h1><p>' + h[1] + '</p><ol class="steps">' + T().steps.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol><div class="hero-cta"><button type="button" class="btn btn-primary" id="heroStart">' + T().start + '</button><button type="button" class="txt-btn" id="heroAll">' + T().browseAll + '</button></div></div>' + svgOf(WALL.map(function (w) { return [w[1], 0, w[2] * 1.45, 3.9, 2, 1.4, w[0], { label: L(concept(w[0])).one }]; }), 'wall', function (g, b, i) { return '<g class="wb" tabindex="0" role="button" aria-label="' + esc(b[7].label) + '" data-concept="' + b[6] + '" style="--i:' + i + '">' + g.replace('class="bx ', 'aria-hidden="true" class="hit ') + g + '</g>'; });
  $('heroStart').onclick = function () { S.mode = 'list'; renderComprendre(); var f = document.querySelector('.cx summary'); $('needs').scrollIntoView({ block: 'start' }); f.focus({ preventScroll: true }); };
  $('heroAll').onclick = function () { goType('all'); };
  on(el, '[data-concept]', function (n) { goConcept(n.dataset.concept); });
  el.querySelectorAll('.wb').forEach(function (n) { n.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goConcept(n.dataset.concept); } }; });
  }

  var TYPES = ['skill', 'plugin', 'subagent', 'team', 'workflow', 'hook', 'automation', 'mcp', 'app', 'system'];
  var S = { lang: 'fr', theme: 'light', tab: 'comprendre', mode: 'list', open: null, topic: null, duty: null, type: 'all', view: 'all', group: { all: 'type', trend: '', top: '', favs: '' }, shut: {}, disp: { all: 'grid', trend: 'list', top: 'list', favs: 'grid' }, q: '', filters: {}, favs: {}, peek: null, from: null, anc: null };
  if (TX[document.documentElement.lang]) S.lang = document.documentElement.lang;
  var T = function () { return TX[S.lang]; };
  var L = function (x) { return x[S.lang]; };
  var concept = function (id) { return CONCEPTS.find(function (c) { return c.id === id; }); };
  var many = function (id) { return L(concept(id)).many; };
  var inView = function (i) { return S.view === 'top' ? i.top : S.view === 'trend' ? !!i.trend : S.view === 'favs' ? !!S.favs[i.id] : !i.trendOnly; };
  var count = function (id) { return ITEMS.filter(function (i) { return i.type === id && !i.trendOnly; }).length; };
  var item = function (id) { return ITEMS.find(function (i) { return i.id === id; }) || ARTIFACTS.find(function (a) { return a.id === id; }); };
  var gain = function (n) { return '+' + n.toLocaleString(S.lang === 'fr' ? 'fr-CA' : 'en-CA'); };
  var kstars = function (n) { return n >= 1000 ? Math.round(n / 1000) + ' k' : String(n); };

  /* Favoris, langue et thème restent dans ce navigateur (aucun serveur) */
  var KEY = 'ai-toolbox-v2';
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ favs: S.favs, lang: S.lang, theme: S.theme, disp: S.disp })); } catch (e) { /* stockage bloqué */ } }
  try {
    var m = JSON.parse(localStorage.getItem(KEY) || '{}');
    ITEMS.forEach(function (i) { if (m.favs && m.favs[i.id]) S.favs[i.id] = true; });
    if (!ALT && TX[m.lang]) S.lang = m.lang;
    Object.keys(S.disp).forEach(function (v) { if (m.disp && /^(list|grid)$/.test(m.disp[v])) S.disp[v] = m.disp[v]; });
    if (m.theme === 'dark') S.theme = 'dark';
  } catch (e) { /* données illisibles : valeurs par défaut */ }

  function copy(btn, txt) {
    if (btn.dataset.busy) return;
    var done = function (msg) {
      btn.dataset.busy = '1'; btn.textContent = msg; $('live').textContent = msg;
      setTimeout(function () { btn.textContent = T().copy; delete btn.dataset.busy; }, 1300);
    };
    if (!navigator.clipboard) { done(T().copyFail); return; }
    navigator.clipboard.writeText(txt).then(function () { done(T().copied); }, function () { done(T().copyFail); });
  }
  function go(tab) {
    S.tab = tab; closePop();
    var h = '#' + tab + (tab === 'sujets' && S.topic ? '-' + S.topic + (S.duty ? '/' + S.duty : '') : '');
    if (location.hash !== h) history.replaceState(null, '', h);
    window.scrollTo(0, 0); render();
  }
  function goType(t) { S.type = t; S.view = 'all'; S.q = ''; S.filters = {}; go('catalogue'); }
  function goConcept(id) { closePeek(); S.open = id; S.mode = 'list'; go('comprendre'); var d = $('cx-' + id); d.scrollIntoView({ block: 'center' }); d.querySelector('summary').focus(); }

  /* ---- 1. Comprendre : une ligne par terme, le détail au clic ---- */
  function renderComprendre() {
    var t = T();
    var seg = '<div class="seg" role="group"><button type="button" class="seg-btn" data-mode="list" aria-pressed="' + (S.mode === 'list') + '">' + t.list + '</button><button type="button" class="seg-btn" data-mode="compare" aria-pressed="' + (S.mode === 'compare') + '">' + t.compare + '</button></div>';
    var h = '<div class="hero hero-a" id="hero-comprendre"></div><div id="needs">' + seg + '</div><div class="frame">';
    if (S.mode === 'list') {
      [1, 0].forEach(function (b) {
        h += '<h2 class="cx-sep">' + (b ? t.bricks : t.around) + '</h2>' + CONCEPTS.filter(function (c) { return c.brick === b; }).map(function (c) {
          var d = L(c), art = c.id === 'artifact';
          return '<details class="cx t-' + c.id + '" name="cx" id="cx-' + c.id + '"' + (S.open === c.id ? ' open' : '') + '><summary>' + artOf(c.id) + '<span class="cx-name">' + esc(d.need || d.one) + '</span><span class="cx-what"><b>' + esc(d.one) + '</b> ' + esc(d.what) + '</span><span class="chev" aria-hidden="true">▾</span></summary>' +
            '<div class="cx-body"><div class="cx-scene">' + scene(c.id) + '</div><dl><dt>' + t.when + '</dt><dd>' + esc(d.when) + '</dd><dt>' + t.avoid + '</dt><dd>' + esc(d.avoid) + '</dd><dt>' + t.ex + '</dt><dd>' + esc(d.ex) + '</dd></dl>' +
            '<div><button type="button" class="btn btn-sm" data-see="' + c.id + '">' + esc(t.see + d.many) + ' (' + (art ? ARTIFACTS.length : count(c.id)) + ')</button>' + (d.page && ALT ? ' <a class="txt-btn" href="' + ROOT + d.page + '">' + t.page + '</a>' : '') + '</div></div></details>';
        }).join('');
      });
    } else {
      var cs = CONCEPTS.filter(function (c) { return c.brick; });
      h += '<div class="tbl-scroll" tabindex="0" role="region" aria-label="' + t.compare + '"><table class="db-table"><thead><tr><th>' + t.crit + '</th>' + t.rows.map(function (r) { return '<th>' + r[1] + '</th>'; }).join('') + '</tr></thead><tbody>' +
        cs.map(function (c) { return '<tr><th scope="row" class="t-' + c.id + '">' + artOf(c.id) + '<button type="button" class="open-btn" data-concept="' + c.id + '">' + esc(L(c).one) + '</button></th>' + t.rows.map(function (r) { return '<td>' + esc(L(c)[r[0]]) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    }
    $('p-comprendre').innerHTML = h + '</div>'; hero();
    on($('p-comprendre'), '[data-mode]', function (b) { S.mode = b.dataset.mode; renderComprendre(); });
    on($('p-comprendre'), '[data-see]', function (b) { if (b.dataset.see === 'artifact') go('artifacts'); else goType(b.dataset.see); });
    on($('p-comprendre'), '[data-concept]', function (b) { goConcept(b.dataset.concept); });
    $('p-comprendre').querySelectorAll('details').forEach(function (d) { d.ontoggle = function () { if (d.open) { S.open = d.id.slice(3); d.querySelector('.cx-scene').innerHTML = scene(S.open); /* rejoue le dessin */ } else if (S.open === d.id.slice(3)) S.open = null; }; });
  }

  /* ---- 2. Catalogue unique ---- */
  function rows() {
    var q = S.q.trim().toLowerCase(), f = S.filters;
    var r = ITEMS.filter(function (i) {
      var d = L(i);
      return (S.type === 'all' || i.type === S.type) && inView(i) &&
        (!q || [d.name, d.desc, d.when, i.inc, i.repo, L(concept(i.type)).one].join(' ').toLowerCase().indexOf(q) >= 0) &&
        (!f.topic || f.topic.some(function (v) { return i.topics.indexOf(v) >= 0; })) &&
        (!f.llm || f.llm.some(function (v) { return i.llms.indexOf(v) >= 0; })) &&
        (!f.src || !i.soon && f.src.indexOf(i.repo ? 'gh' : 'web') >= 0) && (!f.mine || i.mine);
    });
    return r.sort(S.view === 'trend' ? function (a, b) { return a.trend - b.trend; } : S.view === 'top' ? function (a, b) { return b.stars - a.stars; } : S.disp[S.view] === 'grid' ? function (a, b) { return (b.pin || 0) - (a.pin || 0) || (b.stars || 0) - (a.stars || 0); } : function (a, b) { return L(a).name.localeCompare(L(b).name, S.lang); });
  }
  function star(i) {
    var fav = !!S.favs[i.id];
    return '<button type="button" class="fav-star' + (fav ? ' is-on' : '') + '" data-fav="' + i.id + '" aria-pressed="' + fav + '" aria-label="' + esc((fav ? T().favDel : T().favAdd) + ' : ' + L(i).name) + '">★</button>';
  }
  function metric(i) { return S.view === 'trend' ? gain(i.gain) + ' ★' : S.view === 'top' ? kstars(i.stars) + ' ★' : ''; }
  /* Le rang vient du classement complet, même quand un filtre cache des outils */
  function ranks() {
    var m = {};
    if (S.view === 'trend') ITEMS.forEach(function (i) { if (i.trend) m[i.id] = i.trend; });
    if (S.view === 'top') ITEMS.filter(inView).sort(function (a, b) { return b.stars - a.stars; }).forEach(function (i, n) { m[i.id] = n + 1; });
    return m;
  }
  function cards(list, showType) {
    var rk = ranks();
    return '<div class="gal-grid">' + list.map(function (i) {
      var d = L(i);
      return '<article class="card t-' + i.type + '" data-open="' + i.id + '">' + artOf(i.type, i.id) + '<h3>' + (rk[i.id] ? '<span class="rank">' + rk[i.id] + '</span>' : '') + '<button type="button" class="open-btn">' + esc(d.name) + '</button></h3><p>' + esc(d.desc) + '</p>' + (showType ? '<span class="sub">' + esc([L(concept(i.type)).one, metric(i)].filter(Boolean).join(' · ')) + '</span>' : '') + star(i) + '</article>';
    }).join('') + '</div>';
  }
  var svg = function (d) { return '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var ICO = { list: svg('<path d="M5.5 4h8M5.5 8h8M5.5 12h8M2.5 4h.01M2.5 8h.01M2.5 12h.01"/>'), grid: svg('<rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1"/><rect x="9" y="9" width="4.5" height="4.5" rx="1"/>'), filter: svg('<path d="M2 3h12L9.5 8.5v4L6.5 14V8.5z"/>') };
  function optLabel(k, v) { var t = T(); return k === 'topic' ? esc(L(topic(v)).name) : k === 'src' ? t.src[v] : k === 'mine' ? t.mine : v === 'Local' ? t.local : v; }
  /* Regroupe la liste par catégorie ou par compétence. Un outil utile partout va dans « Toutes », pas dans chaque groupe. */
  function groups(list, by) {
    if (by === 'type') return TYPES.map(function (k) { return { key: k, name: many(k), list: list.filter(function (i) { return i.type === k; }) }; }).filter(function (g) { return g.list.length; });
    if (by !== 'topic') return [{ list: list }];
    var every = function (i) { return i.topics.length === TOPICS.length; }, only = S.filters.topic;
    return TOPICS.filter(function (x) { return !only || only.indexOf(x.id) >= 0; }).map(function (x) { return { key: x.id, name: L(x).name, topic: x.id, list: list.filter(function (i) { return !every(i) && i.topics.indexOf(x.id) >= 0; }) }; })
      .concat({ key: 'every', name: T().topics.every, list: list.filter(every) }).filter(function (g) { return g.list.length; });
  }
  function renderCatalogue() {
    var t = T(), list = rows(), keys = Object.keys(S.filters);
    $('types').setAttribute('aria-label', t.types);
    $('types').innerHTML = ['all'].concat(TYPES).filter(function (k) { return k === 'all' || k === S.type || ITEMS.some(function (i) { return inView(i) && i.type === k; }); }).map(function (k) {
      return '<button type="button" class="type-btn t-' + k + '" data-type="' + k + '" aria-pressed="' + (S.type === k) + '">' + (k === 'all' ? '' : artOf(k)) + esc(k === 'all' ? t.all : many(k)) + ' <span class="mono">' + ITEMS.filter(function (i) { return inView(i) && (k === 'all' || i.type === k); }).length + '</span></button>';
    }).join('');
    on($('types'), '[data-type]', function (b) { S.type = b.dataset.type; renderCatalogue(); });
    $('views').innerHTML = Object.keys(t.views).map(function (v) {
      var sel = S.view === v;
      return '<span class="tab-wrap' + (sel ? ' is-on' : '') + '"><button type="button" class="tab-btn" data-view="' + v + '" aria-pressed="' + sel + '" aria-selected="' + sel + '">' + esc(t.views[v]) + '</button></span>';
    }).join('');
    on($('views'), '[data-view]', function (b) { S.view = b.dataset.view; S.type = 'all'; closePop(); renderCatalogue(); $('views').querySelector('[data-view="' + S.view + '"]').focus(); });
    $('group').setAttribute('aria-label', t.groupBy);
    $('group').innerHTML = '<span class="seg-lbl">' + t.groupBy + '</span>' + ['type', 'topic'].map(function (g) { return '<button type="button" class="seg-btn" data-grp="' + g + '" aria-pressed="' + (S.group[S.view] === g) + '">' + t.group[g] + '</button>'; }).join('');
    on($('group'), '[data-grp]', function (b) { var g = b.dataset.grp; S.group[S.view] = S.group[S.view] === g ? '' : g; renderCatalogue(); $('group').querySelector('[data-grp="' + g + '"]').focus(); });
    $('disp').setAttribute('aria-label', t.dispL);
    $('disp').innerHTML = ['list', 'grid'].map(function (d) { return '<button type="button" class="seg-btn" data-disp="' + d + '" aria-pressed="' + (S.disp[S.view] === d) + '" aria-label="' + t.disp[d] + '" title="' + t.disp[d] + '">' + ICO[d] + '</button>'; }).join('');
    on($('disp'), '[data-disp]', function (b) { S.disp[S.view] = b.dataset.disp; save(); renderCatalogue(); $('disp').querySelector('[aria-pressed="true"]').focus(); });
    $('btnFilter').setAttribute('aria-label', t.filter + (keys.length ? ' (' + keys.length + ')' : '')); $('btnFilter').title = t.filter;
    $('btnFilter').innerHTML = ICO.filter + (keys.length ? '<span class="cnt-badge">' + keys.length + '</span>' : '');
    $('btnFilter').classList.toggle('btn-active', !!keys.length);
    $('q').placeholder = t.search; $('q').setAttribute('aria-label', t.search);
    if ($('q').value !== S.q) $('q').value = S.q;
    $('chips').hidden = !keys.length;
    $('chips').innerHTML = keys.map(function (k) {
      return '<span class="fchip"><span>' + S.filters[k].map(function (v) { return optLabel(k, v); }).join(', ') + '</span><button type="button" data-del="' + k + '" aria-label="' + t.remove + '">×</button></span>';
    }).join('') + '<button type="button" class="btn btn-sm btn-ghost" id="clr">' + t.clear + '</button>';
    on($('chips'), '[data-del]', function (b) { delete S.filters[b.dataset.del]; renderCatalogue(); });
    $('clr').onclick = function () { S.filters = {}; renderCatalogue(); };

    var h, ranked = S.view === 'top' || S.view === 'trend', rk = ranks();
    var note = S.view === 'top' ? t.topNote : S.view === 'trend' ? t.trendNote(ITEMS.filter(inView).length, TREND[S.lang]) : '';
    note = note ? '<div class="chips-bar"><p class="note">' + esc(note) + '</p></div>' : '';
    if (!list.length) {
      var nf = S.view === 'favs' && !Object.keys(S.favs).length;
      h = '<div class="state-box"><h2>' + (nf ? t.noFav : t.none) + '</h2><p>' + (nf ? t.noFavD : t.noneD) + '</p><button type="button" class="btn btn-primary" id="reset">' + t.browse + '</button></div>';
    } else {
      var isList = S.disp[S.view] === 'list', by = S.group[S.view], sets = groups(list, by);
      /* Chaque groupe s'ouvre et se ferme. Un groupe fermé garde son titre et son nombre d'outils. */
      var shut = function (g) { return !!g.name && !!S.shut[by + ':' + g.key]; };
      var tog = function (g) { return '<button type="button" class="grp-tog" data-tog="' + by + ':' + g.key + '" aria-expanded="' + !shut(g) + '"><span class="chev" aria-hidden="true">▾</span>' + (g.topic ? icon(topic(g.topic)) : '') + esc(g.name) + ' <span class="mono">' + g.list.length + '</span></button>'; };
      if (by) note += '<div class="grp-all"><button type="button" class="txt-btn" data-all="open">' + t.openAll + '</button><button type="button" class="txt-btn" data-all="shut">' + t.shutAll + '</button></div>';
      if (isList) {
        var cols = ranked ? 6 : 4;
        h = note + '<div class="tbl-scroll" tabindex="0" role="region" aria-label="' + esc(t.views[S.view]) + '"><table class="db-table"><thead><tr>' + (ranked ? '<th class="rk">#</th>' : '') + '<th>' + t.name + '</th><th>' + t.type + '</th><th class="wide">' + t.what + '</th>' + (ranked ? '<th class="num">' + (S.view === 'trend' ? t.gain : t.stars) + '</th>' : '') + '<th class="fv" aria-label="' + t.views.favs.slice(2) + '"></th></tr></thead>' + sets.map(function (g) {
          return '<tbody>' + (g.name ? '<tr class="grp-row"><th colspan="' + cols + '" scope="rowgroup">' + tog(g) + '</th></tr>' : '') +
            (shut(g) ? [] : g.list).map(function (i) { return '<tr data-open="' + i.id + '">' + (ranked ? '<td class="rk"><span class="rank">' + rk[i.id] + '</span></td>' : '') + '<td><button type="button" class="open-btn row-title-txt">' + esc(L(i).name) + '</button></td><td><span class="ty t-' + i.type + '">' + artOf(i.type) + esc(L(concept(i.type)).one) + '</span></td><td class="wide">' + esc(L(i).desc) + '</td>' + (ranked ? '<td class="num">' + metric(i).slice(0, -2) + '</td>' : '') + '<td class="fv">' + star(i) + '</td></tr>'; }).join('') + '</tbody>';
        }).join('') + '</table></div>';
      } else {
        h = note + '<div class="gal-wrap">' + sets.map(function (g) {
          return '<section class="grp">' + (g.name ? '<div class="grp-hd"><h2>' + tog(g) + '</h2>' + (S.type !== 'all' && by === 'type' ? '<button type="button" class="txt-btn" data-concept="' + S.type + '">' + t.whatIs + '</button>' : '') + (g.topic ? '<button type="button" class="txt-btn" data-topic="' + g.topic + '">' + t.topics.duties + ' ›</button>' : '') + '</div>' : '') + (shut(g) ? '' : cards(g.list, by !== 'type' || ranked)) + '</section>';
        }).join('') + '</div>';
      }
    }
    $('region').innerHTML = h;
    $('live').textContent = list.length + t.found;
    if ($('reset')) $('reset').onclick = function () { goType('all'); };
    on($('region'), '[data-tog]', function (b) { var k = b.dataset.tog; S.shut[k] = !S.shut[k]; renderCatalogue(); $('region').querySelector('[data-tog="' + k + '"]').focus({ preventScroll: true }); });
    on($('region'), '[data-all]', function (b) { var a = b.dataset.all; S.shut = {}; if (a === 'shut') sets.forEach(function (g) { S.shut[by + ':' + g.key] = true; }); renderCatalogue(); $('region').querySelector('[data-all="' + a + '"]').focus({ preventScroll: true }); });
    on($('region'), '[data-topic]', function (b) { goTopic(b.dataset.topic); });
    on($('region'), '[data-concept]', function (b) { goConcept(b.dataset.concept); });
    on($('region'), '[data-open]', function (n) { openPeek(n.dataset.open); });
    on($('region'), '[data-fav]', function (b, e) {
      e.stopPropagation();
      /* Un outil peut être dans plusieurs groupes : on garde le focus sur l'étoile touchée */
      var same = function () { return Array.from($('region').querySelectorAll('[data-fav="' + b.dataset.fav + '"]')); }, at = same().indexOf(b);
      toggleFav(b.dataset.fav);
      var again = same()[at]; if (again) again.focus({ preventScroll: true });
    });
  }
  function toggleFav(id) { if (S.favs[id]) delete S.favs[id]; else S.favs[id] = true; save(); renderCatalogue(); renderTopics(); }

  /* ---- 3. Artifacts ---- */
  function renderArtifacts() {
    $('p-artifacts').innerHTML = '<div class="gal-grid">' + ARTIFACTS.map(function (a) {
      return '<article class="card t-artifact" data-open="' + a.id + '"><img class="gal-img" src="' + ROOT + a.img + '" alt="" width="560" height="315" /><h3><button type="button" class="open-btn">' + esc(L(a).name) + '</button></h3><p>' + esc(L(a).desc) + '</p></article>';
    }).join('') + '</div>';
    on($('p-artifacts'), '[data-open]', function (n) { openPeek(n.dataset.open); });
  }

  /* ---- 4. Sujets : responsabilités, puis une page notée par responsabilité ---- */
  var topic = function (id) { return TOPICS.find(function (j) { return j.id === id; }); };
  function goTopic(id, duty) { closePeek(); S.topic = id; S.duty = duty || null; go('sujets'); }
  /* Note d'un composant : importance de la tâche dans le métier × part que le composant en fait (1 à 5) */
  var score = function (d, p) { return Math.round(d.needs[p.need].score * (5 + p.fit) / 10); };
  function ranked(d) { return d.parts.slice().sort(function (a, b) { return score(d, b) - score(d, a) || b.fit - a.fit; }); }
  var weight = function (d) { return Math.max.apply(null, d.needs.map(function (n) { return n.score; })); };
  var partType = function (p) { return p.kind === 'agent' ? 'subagent' : p.kind === 'process' ? 'skill' : item(p.tool).type; };
  var bar = function (n) { return '<span class="bar" aria-hidden="true"><i style="width:' + n + '%"></i></span>'; };
  function source(j) { var t = T().topics; return '<p class="topic-src">' + esc(t.src(j.job[S.lang])) + ' <a href="https://www.onetonline.org/link/summary/' + j.job.code + '" target="_blank" rel="noopener">' + t.srcL + '</a><br>' + esc(t.lic) + '</p>'; }
  /* L'icône dit de quel sujet il s'agit. Les briques restent réservées aux types d'outils.
     Icônes : Phosphor Icons (github.com/phosphor-icons/core), licence MIT, © 2023 Phosphor Icons. */
  function icon(j) { return '<span class="ticon" style="--h:' + j.icon.hue + '" aria-hidden="true"><svg viewBox="0 0 256 256" fill="currentColor">' + j.icon.svg + '</svg></span>'; }
  /* ---- Apprendre : cours gratuits et créateurs, reliés aux compétences ---- */
  function followers(n) {
    if (n < 1e6) return Math.floor(n / 1000) + (S.lang === 'fr' ? ' k' : 'k');
    var s = (Math.floor(n / 1e5) / 10).toFixed(1).replace('.0', '');
    return S.lang === 'fr' ? s.replace('.', ',') + ' M' : s + 'M';
  }
  function lesson(x, tags) {
    var t = T().learn, course = !!x.proof;
    var meta = course ? [x.by, x.time && L(x.time), t.level[x.level], t.lang[x.langs.indexOf(S.lang) >= 0 ? S.lang : x.langs[0]]] : [x.platform, t.subs(followers(x.followers)), t.lang[x.lang]];
    return '<li>' + icon(topic(x.topics[0])) + '<div class="learn-b"><h3><a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.name || L(x).name) + '&nbsp;<span aria-hidden="true">↗</span><span class="sr-only"> (' + t.tab + ')</span></a>' + (x.pick ? '<span class="learn-pick">' + t.pick + '</span>' : '') + '</h3><p>' + esc(L(x).why) + '</p><p class="learn-m">' + meta.filter(Boolean).map(esc).join(' · ') + '</p>' +
      (tags ? '<div class="learn-t">' + x.topics.slice(0, 3).map(function (id) { return '<button type="button" class="learn-tag" data-topic="' + id + '">' + esc(L(topic(id)).name) + '</button>'; }).join('') + '</div>' : '') + '</div></li>';
  }
  function lessons(list, tags) { return '<ul class="learn-list" role="list">' + list.map(function (x) { return lesson(x, tags); }).join('') + '</ul>'; }
  /* Au plus 4 ressources par compétence : 2 cours et 2 créateurs, les plus proches du sujet d'abord */
  function learnFor(id) {
    var near = function (xs) { return xs.filter(function (x) { return x.topics.indexOf(id) >= 0; }).sort(function (a, b) { return a.topics.indexOf(id) - b.topics.indexOf(id); }).slice(0, 2); };
    var list = near(LEARN.courses).concat(near(LEARN.creators)), t = T().learn;
    return list.length ? '<section><h2 class="topic-h2">' + t.topic + '</h2>' + lessons(list) + '<button type="button" class="txt-btn topic-all" id="learnAll">' + t.all + ' ›</button></section>' : '';
  }
  function renderLearn() {
    var t = T().learn, el = $('p-apprendre'), of = function (p) { return LEARN.courses.filter(function (x) { return x.proof === p; }); };
    el.innerHTML = '<div class="topic-hd"><h1>' + t.h + '</h1><p>' + t.lead + '</p><button type="button" class="txt-btn topic-all" id="learnFirst">' + t.first + ' ›</button></div>' +
      '<section><h2 class="topic-h2">' + t.certificate + '</h2>' + lessons(of('certificate'), true) + '</section>' +
      '<section><h2 class="topic-h2">' + t.badge + '</h2><p class="topic-note">' + t.badgeD + '</p>' + lessons(of('badge'), true) + '</section>' +
      '<section><h2 class="topic-h2">' + t.creators + '</h2>' + lessons(LEARN.creators, true) + '</section>' +
      '<p class="topic-src">' + esc(t.note(L(LEARN.checked))) + '</p>' + (LEARN.page && ALT ? '<a class="txt-btn topic-share" href="' + ROOT + L(LEARN.page) + '">' + t.page + '</a>' : '');
    on(el, '[data-topic]', function (b) { goTopic(b.dataset.topic); $('topicBack').focus({ preventScroll: true }); });
    $('learnFirst').onclick = function () { go('comprendre'); };
  }
  function renderTopics() {
    var t = T().topics, j = topic(S.topic), el = $('p-sujets'), h;
    if (!j) {
      h = '<div class="topic-hd"><h1>' + t.h + '</h1><p>' + t.lead + '</p></div><div class="topic-grid">' + TOPICS.map(function (x) { return '<button type="button" class="topic-btn" data-topic="' + x.id + '">' + icon(x) + '<span>' + esc(L(x).name) + '</span></button>'; }).join('') + '</div>';
    } else if (S.duty) {
      var d = j.duties.find(function (x) { return x.id === S.duty; });
      h = '<button type="button" class="txt-btn topic-back" id="topicBack">‹ ' + esc(L(j).name) + '</button><div class="topic-top">' + icon(j) + '<div class="topic-hd"><h1>' + esc(L(d)) + '</h1></div></div>' +
        '<section><h2 class="topic-h2">' + t.needs + '</h2><ul class="needs">' + d.needs.slice().sort(function (a, b) { return b.score - a.score; }).map(function (n) { return '<li><span>' + esc(L(n)) + '</span>' + bar(n.score) + '<b>' + n.score + '</b></li>'; }).join('') + '</ul></section>' +
        '<section><h2 class="topic-h2">' + t.rank + '</h2><p class="topic-note">' + t.rankD + '</p><ol class="picks frame">' + ranked(d).map(function (p, k) {
          var i = item(p.tool), ty = partType(p), sc = score(d, p);
          return '<li class="t-' + ty + '"><span class="topic-n" aria-hidden="true">' + (k + 1) + '</span><span class="rank-b">' +
            (p.url ? '<a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.name) + ' ↗</a>' : '<button type="button" class="open-btn" data-open="' + p.tool + '">' + esc(L(i).name) + '</button>') +
            '<span class="rank-m"><span class="kind">' + esc(p.kind ? t.kind[p.kind] : L(concept(i.type)).one) + '</span>' + esc(L(d.needs[p.need])) + '</span></span><span class="rank-s">' + bar(sc) + '<b>' + sc + '</b></span><button type="button" class="btn btn-sm" data-open="' + p.tool + '" aria-label="' + esc(t.get + ' : ' + (p.name || L(i).name)) + '">' + t.get + '</button></li>';
        }).join('') + '</ol></section>' + source(j);
    } else {
      var base = item(j.base), best = {};
      j.duties.forEach(function (d) { d.parts.forEach(function (p) { best[p.tool] = Math.max(best[p.tool] || 0, score(d, p)); }); });
      var more = ITEMS.filter(function (i) { return i.topics.indexOf(j.id) >= 0 && i.id !== j.base; }).sort(function (a, b) { return (best[b.id] || 0) - (best[a.id] || 0) || !!a.trendOnly - !!b.trendOnly || (b.pin || 0) - (a.pin || 0) || (b.stars || 0) - (a.stars || 0); });
      var isSkill = function (i) { return i.type === 'skill' || i.type === 'plugin'; };
      var group = function (key, list) {
        var shown = list.slice(0, 6);
        return list.length ? '<section class="topic-col"><h2 class="topic-h2">' + t[key] + '</h2>' + '<ul class="topic-list" data-group="' + key + '">' + shown.map(function (i) {
          return '<li class="t-' + i.type + '" data-open="' + i.id + '">' + artOf(i.type, i.id) + '<span><button type="button" class="open-btn">' + esc(L(i).name) + '</button><span class="topic-d">' + esc(L(i).desc) + '</span></span>' + star(i) + '</li>';
        }).join('') + '</ul>' + (key === 'tools' ? '<p class="topic-note">' + esc(t.ads + j.job.software.map(function (x) { return x[S.lang] + ' ' + x.share + (S.lang === 'fr' ? ' %' : '%'); }).join(', ')) + '.</p>' : '') + '</section>' : '';
      };
      h = '<button type="button" class="txt-btn topic-back" id="topicBack">' + t.back + '</button><div class="topic-top">' + icon(j) + '<div class="topic-hd"><h1>' + esc(t.of + L(j).phrase) + '</h1><p>' + esc(L(j).lead) + '</p>' +
        '</div></div>' +
        '<section><h2 class="topic-h2">' + t.duties + '</h2><p class="topic-note">' + t.dutiesD + '</p><ol class="topic-steps">' + j.duties.map(function (d, k) {
          var w = weight(d);
          return '<li class="t-' + partType(ranked(d)[0]) + '" data-duty="' + d.id + '"><span class="topic-n" aria-hidden="true">' + (k + 1) + '</span><h3>' + esc(L(d)) + '</h3><p>' + esc(L(d.needs.find(function (n) { return n.score === w; }))) + '</p><span class="topic-imp">' + t.imp + ' ' + bar(w) + '<b>' + w + '</b></span><button type="button" class="txt-btn open-btn2">' + t.see(d.parts.length) + ' ›</button></li>';
        }).join('') + '</ol></section><div class="topic-cols">' + group('skills', more.filter(isSkill)) + group('tools', more.filter(function (i) { return !isSkill(i); })) + '</div>' +
        '<button type="button" class="txt-btn topic-all" id="topicAll">' + t.more(ITEMS.filter(function (i) { return !i.trendOnly && i.topics.indexOf(j.id) >= 0; }).length) + ' ›</button>' +
        learnFor(j.id) + source(j) +
        (L(j).page && ALT ? '<a class="txt-btn topic-share" href="' + ROOT + L(j).page + '">' + t.page + '</a>' : '');
    }
    el.innerHTML = h;
    on(el, '[data-duty]', function (b) { goTopic(S.topic, b.dataset.duty); $('topicBack').focus({ preventScroll: true }); });
    on(el, '[data-topic]', function (b) { goTopic(b.dataset.topic); $('topicBack').focus({ preventScroll: true }); });
    on(el, '[data-open]', function (n) { openPeek(n.dataset.open); });
    on(el, '[data-fav]', function (b, e) { e.stopPropagation(); toggleFav(b.dataset.fav); var again = el.querySelector('[data-fav="' + b.dataset.fav + '"]'); if (again) again.focus(); });
    if ($('topicBack')) $('topicBack').onclick = function () { var was = S.topic, wd = S.duty; goTopic(wd ? was : null); el.querySelector(wd ? '[data-duty="' + wd + '"] button' : '[data-topic="' + was + '"]').focus({ preventScroll: !wd }); };
    if ($('learnAll')) $('learnAll').onclick = function () { go('apprendre'); };
    if ($('topicAll')) $('topicAll').onclick = function () { S.filters = { topic: [S.topic] }; S.type = 'all'; S.view = 'all'; S.q = ''; S.shut = {}; go('catalogue'); };
  }

  /* ---- Filtre flottant ---- */
  function closePop(refocus) {
    if ($('pop').hidden) return;
    $('pop').hidden = true; $('btnFilter').setAttribute('aria-expanded', 'false');
    if (refocus) $('btnFilter').focus();
  }
  $('btnFilter').onclick = function () {
    if (!$('pop').hidden) { closePop(true); return; }
    var t = T(), pop = $('pop');
    var defs = { topic: TOPICS.map(function (x) { return x.id; }), llm: ['Claude', 'ChatGPT', 'Gemini', 'Codex', 'Local'], src: ['gh', 'web'], mine: ['me'] };
    var draw = function (keep) {
      pop.innerHTML = Object.keys(defs).map(function (k) {
        return '<div class="pop-title">' + t.fields[k] + '</div>' + defs[k].map(function (v) {
          var chk = !!S.filters[k] && S.filters[k].indexOf(v) >= 0;
          return '<button type="button" class="pop-opt" role="checkbox" data-k="' + k + '" data-v="' + v + '" aria-checked="' + chk + '"><span>' + optLabel(k, v) + '</span><span aria-hidden="true">' + (chk ? '✓' : '') + '</span></button>';
        }).join('');
      }).join('<div class="pop-sep"></div>');
      on(pop, '[data-k]', function (b) {
        var k = b.dataset.k, v = b.dataset.v, cur = S.filters[k] || [], at = cur.indexOf(v);
        cur = at >= 0 ? cur.filter(function (x) { return x !== v; }) : cur.concat(v);
        if (cur.length) S.filters[k] = cur; else delete S.filters[k];
        S.shut = {};
        draw(k + '|' + v); renderCatalogue();
      });
      if (keep) { var p = keep.split('|'); pop.querySelector('[data-k="' + p[0] + '"][data-v="' + p[1] + '"]').focus(); }
    };
    pop.hidden = false; draw();
    pop.setAttribute('aria-label', t.filter);
    $('btnFilter').setAttribute('aria-expanded', 'true');
    var r = $('btnFilter').getBoundingClientRect();
    pop.style.left = Math.max(8, Math.min(r.left, window.innerWidth - pop.offsetWidth - 8)) + 'px';
    pop.style.top = Math.max(8, Math.min(r.bottom + 4, window.innerHeight - pop.offsetHeight - 8)) + 'px';
    pop.querySelector('button').focus();
  };
  document.addEventListener('pointerdown', function (e) { if (!$('pop').hidden && !$('pop').contains(e.target) && !$('btnFilter').contains(e.target)) closePop(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!$('pop').hidden) closePop(true); else closePeek(); } });
  $('q').oninput = function () { S.q = this.value; S.shut = {}; renderCatalogue(); };

  /* ---- Fiche latérale ---- */
  function codeBar(txt) { return '<div class="code-bar"><code class="mono">' + esc(txt) + '</code><button type="button" class="btn btn-sm" id="pkCopy">' + T().copy + '</button></div>'; }
  function renderPeek() {
    var i = item(S.peek), t = T(), d = L(i), art = !!i.img, h;
    $('peekFav').hidden = art;
    if (art) {
      h = '<img class="gal-img" src="' + ROOT + i.img + '" alt="" width="560" height="315" /><h2 class="peek-title" id="pkTitle">' + esc(d.name) + '</h2>' +
        '<div class="peek-cta"><a class="btn btn-primary" target="_blank" rel="noopener" href="' + esc(ROOT + i.open) + '">' + t.work + '</a></div>' +
        '<div><h3 class="step-lbl">' + t.prompt + '</h3>' + codeBar(d.prompt) + '</div>' +
        '<div><h3 class="step-lbl">' + t.made + '</h3><button type="button" class="link-row" data-goto="' + i.skill + '"><span>' + esc(L(item(i.skill)).name) + '</span><span aria-hidden="true">›</span></button></div>';
    } else {
      var fav = !!S.favs[i.id], proof = ARTIFACTS.find(function (a) { return a.skill === i.id; });
      $('peekFav').classList.toggle('is-on', fav); $('peekFav').setAttribute('aria-pressed', fav); $('peekFav').setAttribute('aria-label', fav ? t.favDel : t.favAdd);
      var one = i.ask ? t.ask : !i.cmd ? t.download : /^https/.test(i.cmd) ? t.address : i.id === 'notion' ? t.connect : t.install;
      h = '<div class="pk-art t-' + i.type + '">' + artOf(i.type, i.id).replace('class="art"', 'class="art" style="height:100%"') + '</div><div class="peek-hd"><h2 class="peek-title" id="pkTitle">' + esc(d.name) + '</h2>' +
        (i.soon ? '' : '<div class="peek-cta"><a class="btn btn-primary" target="_blank" rel="noopener" href="' + esc(i.url) + '">' + (/github\.com/.test(i.url) ? t.gh : t.web) + '</a></div>') + '</div>' +
        (i.trendOnly ? '<p>' + esc(d.desc) + '</p><p class="note">' + t.spotted + '</p>' : '<p>' + esc(d.when) + '</p>' + (i.soon ? '<p class="note">' + t.soon + '</p>' :
        '<div><h3 class="step-lbl">' + one + '</h3>' + (i.cmd ? codeBar(i.cmd) : '<p>' + t.getIt + '</p>') + '</div>' +
        '<div><h3 class="step-lbl">' + t.setup + '</h3><p>' + esc(d.setup) + '</p></div>')) +
        (proof ? '<div><h3 class="step-lbl">' + t.result + '</h3><button type="button" class="link-row" data-goto="' + proof.id + '"><span>' + esc(L(proof).name) + '</span><span aria-hidden="true">›</span></button></div>' : '') +
        '<dl class="facts"><dt>' + t.cat + '</dt><dd><button type="button" class="txt-btn" data-concept="' + i.type + '">' + esc(L(concept(i.type)).one) + '</button></dd><dt>' + t.topics.prop + '</dt><dd class="topic-links">' + (i.topics.length === TOPICS.length ? [] : i.topics).map(function (x) { return '<button type="button" class="txt-btn" data-topic="' + x + '">' + esc(L(topic(x)).name) + '</button>'; }).join('') + (i.topics.length === TOPICS.length ? t.topics.every : '') + '</dd>' + (i.inc ? '<dt>' + t.inc + '</dt><dd>' + esc(i.inc) + '</dd>' : '') + (i.llms.length ? '<dt>' + t.works + '</dt><dd>' + i.llms.map(function (v) { return optLabel('llm', v); }).join(', ') + '</dd>' : '') + (d.lic ? '<dt>' + t.price + '</dt><dd>' + esc(d.lic) + '</dd>' : '') + (i.stars ? '<dt>' + t.stars + '</dt><dd>' + kstars(i.stars) + '</dd>' : '') + (i.gain ? '<dt>' + t.gain + '</dt><dd>' + esc(gain(i.gain) + ', ' + TREND[S.lang]) + '</dd>' : '') + '</dl>';
    }
    $('peekBody').innerHTML = h;
    $('peekClose').setAttribute('aria-label', t.close);
    if ($('pkCopy')) $('pkCopy').onclick = function () { copy($('pkCopy'), art ? d.prompt : i.cmd); };
    on($('peekBody'), '[data-goto]', function (b) { S.peek = b.dataset.goto; renderPeek(); $('peekBody').scrollTop = 0; $('peekClose').focus(); });
    on($('peekBody'), '[data-topic]', function (b) { goTopic(b.dataset.topic); });
    on($('peekBody'), '[data-concept]', function (b) { goConcept(b.dataset.concept); });
  }
  function setInert(v) { document.querySelector('header.topbar').inert = v; document.querySelector('main').inert = v; }
  function openPeek(id) { S.peek = S.from = id; renderPeek(); $('peek').hidden = $('peekBg').hidden = false; setInert(true); $('peekClose').focus(); }
  function closePeek() {
    if ($('peek').hidden) return;
    $('peek').hidden = $('peekBg').hidden = true; setInert(false); S.peek = null;
    var b = document.querySelector('.panel:not([hidden]) [data-open="' + S.from + '"] .open-btn'); if (b) b.focus();
  }
  $('peekClose').onclick = $('peekBg').onclick = closePeek;
  $('peekFav').onclick = function () { toggleFav(S.peek); renderPeek(); };

  /* ---- Page ---- */
  function render() {
    var t = T();
    document.documentElement.lang = S.lang; document.documentElement.setAttribute('data-theme', S.theme);
    $('subtitle').textContent = t.subtitle; $('by').lastElementChild.textContent = t.by[0]; $('by').setAttribute('aria-label', t.by[1]);
    $('themeBtn').setAttribute('aria-label', t.theme); $('themeBtn').title = t.theme;
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === S.lang)); });
    $('nav').innerHTML = Object.keys(t.nav).map(function (k) { return '<button type="button" class="sec-tab" data-tab="' + k + '" aria-selected="' + (S.tab === k) + '"' + (S.tab === k ? ' aria-current="page"' : '') + '>' + t.nav[k] + '</button>'; }).join('');
    on($('nav'), '[data-tab]', function (b) { if (b.dataset.tab === 'sujets') S.topic = S.duty = null; go(b.dataset.tab); $('nav').querySelector('[data-tab="' + S.tab + '"]').focus(); });
    Object.keys(t.nav).forEach(function (k) { $('p-' + k).hidden = k !== S.tab; });
    renderComprendre(); renderTopics(); renderCatalogue(); renderLearn(); renderArtifacts();
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) { b.onclick = function () { if (ALT && b.dataset.lang !== S.lang) { location.href = ALT + location.hash; return; } S.lang = b.dataset.lang; save(); closePop(); render(); }; });
  $('themeBtn').onclick = function () { S.theme = S.theme === 'light' ? 'dark' : 'light'; save(); render(); };
  function fromHash() { var h = location.hash.slice(1), one = h.replace(/^sujets-?/, ''); if (/^sujets/.test(h)) { one = one.split('/'); var j = topic(one[0]); S.topic = j ? j.id : null; S.duty = j && j.duties.some(function (d) { return d.id === one[1]; }) ? one[1] : null; h = 'sujets'; } h = { skills: 'catalogue', github: 'catalogue', saved: 'catalogue' }[h] || h; go(TX.fr.nav[h] ? h : 'comprendre'); }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
