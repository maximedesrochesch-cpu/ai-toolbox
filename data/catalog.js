/* Fichier généré par scripts/build_catalog.py : ne pas modifier à la main. */
window.TOOLBOX = {
 "tools": [
  {
   "id": "project-brain",
   "type": "skill",
   "topics": [
    "business",
    "productivity",
    "project-management"
   ],
   "repo": "",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex"
   ],
   "cmd": "",
   "url": "",
   "fr": {
    "desc": "Transforme une idée en plan visuel, une question à la fois.",
    "when": "Au démarrage d'un projet encore flou.",
    "setup": "Tape /project-brain et décris ton idée.",
    "lic": "",
    "name": "Project Brain"
   },
   "en": {
    "desc": "Turns an idea into a visual plan, one question at a time.",
    "when": "When a project is still blurry.",
    "setup": "Type /project-brain and describe your idea.",
    "lic": "",
    "name": "Project Brain"
   },
   "mine": true,
   "pin": 3,
   "soon": true
  },
  {
   "id": "i-have-adhd",
   "type": "skill",
   "topics": [
    "learning",
    "business",
    "writing",
    "productivity",
    "project-management"
   ],
   "repo": "ayghri/i-have-adhd",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex"
   ],
   "cmd": "claude plugin marketplace add ayghri/i-have-adhd\nclaude plugin install i-have-adhd@i-have-adhd",
   "url": "https://github.com/ayghri/i-have-adhd",
   "fr": {
    "desc": "Rend les réponses de l'IA courtes, avec l'action en premier.",
    "when": "Quand les longs textes te bloquent.",
    "setup": "Tape /i-have-adhd pour l'activer.",
    "lic": "MIT",
    "name": "i-have-adhd"
   },
   "en": {
    "desc": "Makes AI answers short, action first.",
    "when": "When long answers block you.",
    "setup": "Type /i-have-adhd to turn it on.",
    "lic": "MIT",
    "name": "i-have-adhd"
   },
   "pin": 2,
   "stars": 68154
  },
  {
   "id": "matt-skills",
   "type": "skill",
   "topics": [
    "learning",
    "business",
    "project-management",
    "coding"
   ],
   "repo": "mattpocock/skills",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex"
   ],
   "cmd": "npx skills@latest add mattpocock/skills",
   "url": "https://github.com/mattpocock/skills",
   "fr": {
    "desc": "Recettes pour cadrer, tester, corriger et transmettre ton travail.",
    "when": "Quand tu veux une méthode, pas seulement du code.",
    "setup": "Choisis tes recettes à l'installation. Commence par grill-me.",
    "lic": "MIT",
    "name": "Skills de Matt Pocock"
   },
   "en": {
    "desc": "Recipes to frame, test, fix and hand over your work.",
    "when": "When you want a method, not just code.",
    "setup": "Pick your skills during install. Start with grill-me.",
    "lic": "MIT",
    "name": "Matt Pocock's Skills"
   },
   "inc": "grill-me · tdd · handoff · research · teach · prototype · code-review",
   "stars": 360679,
   "trend": 13,
   "gain": 5273,
   "top": true
  },
  {
   "id": "anthropic-skills",
   "type": "skill",
   "topics": [
    "web-design",
    "marketing",
    "sales",
    "finance",
    "learning",
    "business",
    "graphic-design",
    "writing",
    "productivity",
    "data-analysis",
    "project-management",
    "automation",
    "ai-agents"
   ],
   "repo": "anthropics/skills",
   "llms": [
    "Claude"
   ],
   "cmd": "/plugin marketplace add anthropics/skills\n/plugin install document-skills@anthropic-agent-skills",
   "url": "https://github.com/anthropics/skills",
   "fr": {
    "desc": "Recettes officielles pour créer des documents et de belles interfaces.",
    "when": "Quand tu dois livrer un vrai fichier Word, PDF, Excel ou une page.",
    "setup": "Aucune clé requise. Demande simplement le fichier voulu.",
    "lic": "Apache-2.0 en majorité",
    "name": "Skills d'Anthropic"
   },
   "en": {
    "desc": "Official recipes to create documents and polished interfaces.",
    "when": "When you must deliver a real Word, PDF, Excel file or page.",
    "setup": "No key needed. Just ask for the file.",
    "lic": "Mostly Apache-2.0",
    "name": "Anthropic Skills"
   },
   "inc": "docx · pdf · pptx · xlsx · frontend-design",
   "stars": 213495,
   "trend": 32,
   "gain": 2596,
   "top": true
  },
  {
   "id": "taste",
   "type": "skill",
   "topics": [
    "web-design",
    "graphic-design"
   ],
   "repo": "senlindesign/taste-skill",
   "llms": [
    "Claude"
   ],
   "cmd": "git clone https://github.com/senlindesign/taste-skill ~/.claude/skills/taste",
   "url": "https://github.com/senlindesign/taste-skill",
   "fr": {
    "desc": "Analyse le design d'un site et explique pourquoi il fonctionne.",
    "when": "Avant de t'inspirer d'un site que tu aimes.",
    "setup": "Ajoute aussi Playwright MCP, puis tape /taste et l'adresse du site.",
    "lic": "MIT",
    "name": "Taste"
   },
   "en": {
    "desc": "Analyzes a site's design and explains why it works.",
    "when": "Before drawing inspiration from a site you like.",
    "setup": "Also add Playwright MCP, then type /taste and the site address.",
    "lic": "MIT",
    "name": "Taste"
   },
   "stars": 620
  },
  {
   "id": "karpathy",
   "type": "skill",
   "topics": [
    "coding"
   ],
   "repo": "multica-ai/andrej-karpathy-skills",
   "llms": [
    "Claude"
   ],
   "cmd": "curl -o CLAUDE.md https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md",
   "url": "https://github.com/multica-ai/andrej-karpathy-skills",
   "fr": {
    "desc": "Un seul fichier de 4 principes pour que l'IA code plus prudemment.",
    "when": "Quand l'IA complique tout ou devine trop.",
    "setup": "Attention : la commande remplace un CLAUDE.md existant. Ajoute ensuite tes règles.",
    "lic": "MIT",
    "name": "Karpathy Skills"
   },
   "en": {
    "desc": "One file with 4 principles so the AI codes more carefully.",
    "when": "When the AI overcomplicates or guesses.",
    "setup": "Careful: the command replaces an existing CLAUDE.md. Then add your own rules.",
    "lic": "MIT",
    "name": "Karpathy Skills"
   },
   "stars": 243918,
   "top": true
  },
  {
   "id": "ui-ux",
   "type": "skill",
   "topics": [
    "web-design",
    "graphic-design",
    "coding"
   ],
   "repo": "nextlevelbuilder/ui-ux-pro-max-skill",
   "llms": [
    "Claude",
    "Gemini",
    "Codex"
   ],
   "cmd": "npm install -g ui-ux-pro-max-cli",
   "url": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
   "fr": {
    "desc": "Guide l'IA sur les styles, les couleurs et les polices.",
    "when": "Quand tes pages se ressemblent toutes.",
    "setup": "Dans ton projet, lance uipro init --ai claude. Python 3 est requis.",
    "lic": "MIT",
    "name": "UI UX Pro Max"
   },
   "en": {
    "desc": "Guides the AI on styles, colors and fonts.",
    "when": "When all your pages look alike.",
    "setup": "In your project, run uipro init --ai claude. Needs Python 3.",
    "lic": "MIT",
    "name": "UI UX Pro Max"
   },
   "stars": 175738,
   "trend": 3,
   "gain": 8507,
   "top": true
  },
  {
   "id": "graphify",
   "type": "skill",
   "topics": [
    "learning",
    "coding"
   ],
   "repo": "Graphify-Labs/graphify",
   "llms": [
    "Claude",
    "Gemini",
    "Codex"
   ],
   "cmd": "uv tool install graphifyy",
   "url": "https://github.com/Graphify-Labs/graphify",
   "fr": {
    "desc": "Transforme un dossier de code et de documents en carte de connaissances.",
    "when": "Quand un projet est trop gros pour être relu à chaque fois.",
    "setup": "Lance graphify install, puis tape /graphify . dans ton assistant.",
    "lic": "Apache-2.0",
    "name": "Graphify"
   },
   "en": {
    "desc": "Turns a folder of code and docs into a knowledge map.",
    "when": "When a project is too big to reread every time.",
    "setup": "Run graphify install, then type /graphify . in your assistant.",
    "lic": "Apache-2.0",
    "name": "Graphify"
   },
   "stars": 166461,
   "trend": 35,
   "gain": 2477,
   "top": true
  },
  {
   "id": "find-skills",
   "type": "skill",
   "topics": [
    "coding",
    "ai-agents"
   ],
   "repo": "vercel-labs/skills",
   "llms": [
    "Claude",
    "Gemini",
    "Codex"
   ],
   "cmd": "npx skills add vercel-labs/skills@find-skills",
   "url": "https://github.com/vercel-labs/skills",
   "fr": {
    "desc": "Cherche un skill existant et l'installe pour toi.",
    "when": "Avant d'écrire ta propre recette.",
    "setup": "Demande : « trouve un skill pour… ».",
    "lic": "MIT",
    "name": "Find Skills"
   },
   "en": {
    "desc": "Finds an existing skill and installs it.",
    "when": "Before writing your own recipe.",
    "setup": "Ask: \"find a skill for…\".",
    "lic": "MIT",
    "name": "Find Skills"
   },
   "stars": 45687
  },
  {
   "id": "devtools",
   "type": "plugin",
   "topics": [
    "web-design",
    "seo",
    "coding"
   ],
   "repo": "ChromeDevTools/chrome-devtools-mcp",
   "llms": [
    "Claude",
    "Gemini",
    "Codex"
   ],
   "cmd": "/plugin marketplace add ChromeDevTools/chrome-devtools-mcp\n/plugin install chrome-devtools-mcp@chrome-devtools-plugins",
   "url": "https://github.com/ChromeDevTools/chrome-devtools-mcp",
   "fr": {
    "desc": "Laisse l'IA ouvrir ton site dans Chrome et repérer les erreurs.",
    "when": "Quand l'IA doit vérifier au lieu de deviner.",
    "setup": "Redémarre Claude Code, puis donne l'adresse de ta page.",
    "lic": "Apache-2.0",
    "name": "Chrome DevTools"
   },
   "en": {
    "desc": "Lets the AI open your site in Chrome and spot errors.",
    "when": "When the AI should check instead of guess.",
    "setup": "Restart Claude Code, then give your page address.",
    "lic": "Apache-2.0",
    "name": "Chrome DevTools"
   },
   "stars": 64961
  },
  {
   "id": "figma",
   "type": "plugin",
   "topics": [
    "web-design",
    "graphic-design"
   ],
   "repo": "figma/mcp-server-guide",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "claude plugin install figma@claude-plugins-official",
   "url": "https://github.com/figma/mcp-server-guide",
   "fr": {
    "desc": "Relie tes maquettes Figma à ton agent.",
    "when": "Quand tu veux passer d'une maquette au code.",
    "setup": "Connecte ton compte Figma quand on te le demande.",
    "lic": "Voir le site",
    "name": "Figma"
   },
   "en": {
    "desc": "Connects your Figma designs to your agent.",
    "when": "When you want to go from design to code.",
    "setup": "Sign in to Figma when prompted.",
    "lic": "See website",
    "name": "Figma"
   },
   "stars": 2679
  },
  {
   "id": "firebase",
   "type": "plugin",
   "topics": [
    "coding"
   ],
   "repo": "firebase/agent-skills",
   "llms": [
    "Claude",
    "Gemini"
   ],
   "cmd": "claude plugin marketplace add firebase/agent-skills\nclaude plugin install firebase@firebase",
   "url": "https://github.com/firebase/agent-skills",
   "fr": {
    "desc": "Aide l'IA à gérer connexion, base de données et mise en ligne.",
    "when": "Quand ton app a besoin de comptes ou de données.",
    "setup": "Connecte ton compte Google, puis choisis ton projet Firebase.",
    "lic": "Apache-2.0",
    "name": "Firebase"
   },
   "en": {
    "desc": "Helps the AI handle sign-in, database and hosting.",
    "when": "When your app needs accounts or data.",
    "setup": "Sign in with Google, then pick your Firebase project.",
    "lic": "Apache-2.0",
    "name": "Firebase"
   },
   "stars": 571
  },
  {
   "id": "commit-commands",
   "type": "plugin",
   "topics": [
    "coding"
   ],
   "repo": "anthropics/claude-plugins-official",
   "llms": [
    "Claude"
   ],
   "cmd": "/plugin install commit-commands@claude-plugins-official",
   "url": "https://github.com/anthropics/claude-plugins-official",
   "fr": {
    "desc": "Enregistre et publie ton travail Git avec des commandes prêtes.",
    "when": "Quand Git te ralentit.",
    "setup": "Aucune configuration. Relis toujours avant de publier.",
    "lic": "Apache-2.0",
    "name": "Commit Commands"
   },
   "en": {
    "desc": "Saves and publishes your Git work with ready-made commands.",
    "when": "When Git slows you down.",
    "setup": "No setup. Always review before publishing.",
    "lic": "Apache-2.0",
    "name": "Commit Commands"
   },
   "stars": 50916
  },
  {
   "id": "ponytail",
   "type": "plugin",
   "topics": [
    "coding"
   ],
   "repo": "DietrichGebert/ponytail",
   "llms": [
    "Claude",
    "Gemini",
    "Codex"
   ],
   "cmd": "/plugin marketplace add DietrichGebert/ponytail\n/plugin install ponytail@ponytail",
   "url": "https://github.com/DietrichGebert/ponytail",
   "fr": {
    "desc": "Pousse l'IA à écrire le moins de code possible.",
    "when": "Quand l'IA construit plus que demandé.",
    "setup": "Choisis l'intensité avec /ponytail lite ou /ponytail full.",
    "lic": "MIT",
    "name": "Ponytail"
   },
   "en": {
    "desc": "Pushes the AI to write as little code as possible.",
    "when": "When the AI builds more than you asked.",
    "setup": "Pick a level with /ponytail lite or /ponytail full.",
    "lic": "MIT",
    "name": "Ponytail"
   },
   "stars": 221831,
   "trend": 23,
   "gain": 3528,
   "top": true
  },
  {
   "id": "agency-agents",
   "type": "subagent",
   "topics": [
    "web-design",
    "marketing",
    "sales",
    "finance",
    "learning",
    "business",
    "seo",
    "graphic-design",
    "video",
    "writing",
    "productivity",
    "data-analysis",
    "project-management",
    "automation",
    "coding",
    "ai-agents"
   ],
   "repo": "msitarzewski/agency-agents",
   "llms": [
    "Claude",
    "Gemini",
    "Codex"
   ],
   "cmd": "git clone https://github.com/msitarzewski/agency-agents\ncd agency-agents\n./scripts/install.sh --tool claude-code",
   "url": "https://github.com/msitarzewski/agency-agents",
   "fr": {
    "desc": "Des spécialistes prêts à l'emploi : design, marketing, code, sécurité.",
    "when": "Quand tu veux déléguer à un expert déjà défini.",
    "setup": "Dans une session, demande d'activer un rôle, par exemple Frontend Developer.",
    "lic": "MIT",
    "name": "Agency Agents"
   },
   "en": {
    "desc": "Ready-made specialists: design, marketing, code, security.",
    "when": "When you want to delegate to a defined expert.",
    "setup": "In a session, ask to activate a role, such as Frontend Developer.",
    "lic": "MIT",
    "name": "Agency Agents"
   },
   "stars": 178955,
   "top": true
  },
  {
   "id": "wshobson",
   "type": "subagent",
   "topics": [
    "coding",
    "ai-agents"
   ],
   "repo": "wshobson/agents",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "/plugin marketplace add wshobson/agents\n/plugin install python-development@claude-code-workflows",
   "url": "https://github.com/wshobson/agents",
   "fr": {
    "desc": "Grande collection de sous-agents, rangés en petits paquets.",
    "when": "Quand tu veux seulement les agents d'un domaine.",
    "setup": "Remplace python-development par le paquet qui te convient.",
    "lic": "MIT",
    "name": "Agents de wshobson"
   },
   "en": {
    "desc": "Large collection of subagents in small bundles.",
    "when": "When you want agents for one domain only.",
    "setup": "Replace python-development with the bundle you need.",
    "lic": "MIT",
    "name": "wshobson Agents"
   },
   "stars": 44258
  },
  {
   "id": "bmad",
   "type": "team",
   "topics": [
    "project-management",
    "coding"
   ],
   "repo": "bmad-code-org/BMAD-METHOD",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex"
   ],
   "cmd": "npx bmad-method install",
   "url": "https://github.com/bmad-code-org/BMAD-METHOD",
   "fr": {
    "desc": "Une équipe complète : analyste, chef de produit, architecte, développeur.",
    "when": "Quand un projet est trop gros pour un seul agent.",
    "setup": "Réponds à l'installateur, puis commence par l'analyste.",
    "lic": "MIT",
    "name": "BMAD-METHOD"
   },
   "en": {
    "desc": "A full team: analyst, product manager, architect, developer.",
    "when": "When a project is too big for one agent.",
    "setup": "Answer the installer, then start with the analyst.",
    "lic": "MIT",
    "name": "BMAD-METHOD"
   },
   "stars": 57511
  },
  {
   "id": "superpowers",
   "type": "workflow",
   "topics": [
    "web-design",
    "coding",
    "ai-agents"
   ],
   "repo": "obra/superpowers",
   "llms": [
    "Claude",
    "Gemini",
    "Codex"
   ],
   "cmd": "/plugin install superpowers@claude-plugins-official",
   "url": "https://github.com/obra/superpowers",
   "fr": {
    "desc": "Impose des étapes : réfléchir, planifier, tester, relire.",
    "when": "Quand l'IA fonce sans plan.",
    "setup": "Aucune configuration. Décris ton projet et laisse-toi guider.",
    "lic": "MIT",
    "name": "Superpowers"
   },
   "en": {
    "desc": "Enforces steps: think, plan, test, review.",
    "when": "When the AI rushes without a plan.",
    "setup": "No setup. Describe your project and follow along.",
    "lic": "MIT",
    "name": "Superpowers"
   },
   "stars": 345562,
   "trend": 26,
   "gain": 3224,
   "top": true
  },
  {
   "id": "spec-kit",
   "type": "workflow",
   "topics": [
    "project-management",
    "coding"
   ],
   "repo": "github/spec-kit",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex"
   ],
   "cmd": "uv tool install specify-cli",
   "url": "https://github.com/github/spec-kit",
   "fr": {
    "desc": "Écris ce que tu veux, valide le plan, puis l'agent construit.",
    "when": "Quand l'IA passe à côté de ton besoin.",
    "setup": "Lance specify init mon-projet --integration claude.",
    "lic": "MIT",
    "name": "Spec Kit"
   },
   "en": {
    "desc": "Write what you want, approve the plan, then the agent builds.",
    "when": "When the AI misses your actual need.",
    "setup": "Run specify init my-project --integration claude.",
    "lic": "MIT",
    "name": "Spec Kit"
   },
   "stars": 157553,
   "top": true
  },
  {
   "id": "hooks-mastery",
   "type": "hook",
   "topics": [
    "coding",
    "ai-agents"
   ],
   "repo": "disler/claude-code-hooks-mastery",
   "llms": [
    "Claude"
   ],
   "cmd": "git clone https://github.com/disler/claude-code-hooks-mastery.git",
   "url": "https://github.com/disler/claude-code-hooks-mastery",
   "fr": {
    "desc": "Exemples pour bloquer une erreur ou lancer un contrôle automatique.",
    "when": "Quand une règle ne doit jamais être oubliée.",
    "setup": "Installe uv, puis copie un seul hook dans ton projet pour commencer.",
    "lic": "Voir le dépôt",
    "name": "Hooks Mastery"
   },
   "en": {
    "desc": "Examples that block a mistake or run an automatic check.",
    "when": "When a rule must never be skipped.",
    "setup": "Install uv, then copy a single hook to your project to start.",
    "lic": "See repo",
    "name": "Hooks Mastery"
   },
   "stars": 4022
  },
  {
   "id": "n8n",
   "type": "automation",
   "topics": [
    "marketing",
    "sales",
    "finance",
    "business",
    "seo",
    "productivity",
    "automation",
    "ai-agents"
   ],
   "repo": "n8n-io/n8n",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex",
    "Local"
   ],
   "cmd": "curl -fsSL https://get.n8n.io | sh",
   "url": "https://github.com/n8n-io/n8n",
   "fr": {
    "desc": "Relie tes apps par des étapes visuelles, avec ou sans IA.",
    "when": "Quand tu refais la même tâche chaque semaine.",
    "setup": "Docker est requis. Crée ton compte local, puis pars d'un modèle.",
    "lic": "Fair-code, gratuit chez toi",
    "name": "n8n"
   },
   "en": {
    "desc": "Connects your apps with visual steps, with or without AI.",
    "when": "When you repeat the same task every week.",
    "setup": "Needs Docker. Create your local account, then start from a template.",
    "lic": "Fair-code, free self-hosted",
    "name": "n8n"
   },
   "stars": 215966,
   "top": true
  },
  {
   "id": "activepieces",
   "type": "automation",
   "topics": [
    "marketing",
    "sales",
    "business",
    "productivity",
    "project-management",
    "automation"
   ],
   "repo": "activepieces/activepieces",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini"
   ],
   "cmd": "curl -fsSL https://get.activepieces.com | sh",
   "url": "https://github.com/activepieces/activepieces",
   "fr": {
    "desc": "Alternative à Zapier que tu peux héberger toi-même.",
    "when": "Quand tu débutes en automatisation.",
    "setup": "Crée ton compte, puis choisis un déclencheur et une action.",
    "lic": "MIT, version communautaire",
    "name": "Activepieces"
   },
   "en": {
    "desc": "A Zapier alternative you can host yourself.",
    "when": "When you are new to automation.",
    "setup": "Create your account, then pick a trigger and an action.",
    "lic": "MIT, community edition",
    "name": "Activepieces"
   },
   "stars": 26378
  },
  {
   "id": "firecrawl",
   "type": "mcp",
   "topics": [
    "marketing",
    "sales",
    "learning",
    "business",
    "seo",
    "data-analysis"
   ],
   "repo": "firecrawl/firecrawl",
   "llms": [
    "Claude",
    "Gemini",
    "Codex"
   ],
   "cmd": "npx -y firecrawl-cli@latest init --all --browser",
   "url": "https://github.com/firecrawl/firecrawl",
   "fr": {
    "desc": "Permet à l'IA de chercher et de lire des pages web.",
    "when": "Quand l'IA doit travailler avec du contenu récent.",
    "setup": "Redémarre ton agent. Une clé n'est requise qu'au-delà de 1 000 crédits par mois.",
    "lic": "AGPL-3.0",
    "name": "Firecrawl"
   },
   "en": {
    "desc": "Lets the AI search and read web pages.",
    "when": "When the AI needs fresh content.",
    "setup": "Restart your agent. A key is only needed beyond 1,000 credits a month.",
    "lic": "AGPL-3.0",
    "name": "Firecrawl"
   },
   "stars": 225502,
   "trend": 36,
   "gain": 2403,
   "top": true
  },
  {
   "id": "context7",
   "type": "mcp",
   "topics": [
    "web-design",
    "coding"
   ],
   "repo": "upstash/context7",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex",
    "Local"
   ],
   "cmd": "npx ctx7 setup --claude",
   "url": "https://github.com/upstash/context7",
   "fr": {
    "desc": "Donne à l'IA la documentation à jour de tes outils.",
    "when": "Quand l'IA propose du code périmé.",
    "setup": "Suis l'installateur, puis ajoute « use context7 » à ta demande.",
    "lic": "MIT",
    "name": "Context7"
   },
   "en": {
    "desc": "Gives the AI current docs for your tools.",
    "when": "When the AI suggests outdated code.",
    "setup": "Follow the installer, then add \"use context7\" to your request.",
    "lic": "MIT",
    "name": "Context7"
   },
   "stars": 67132
  },
  {
   "id": "playwright",
   "type": "mcp",
   "topics": [
    "web-design",
    "coding"
   ],
   "repo": "microsoft/playwright-mcp",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex"
   ],
   "cmd": "claude mcp add playwright npx @playwright/mcp@latest",
   "url": "https://github.com/microsoft/playwright-mcp",
   "fr": {
    "desc": "Donne à l'IA un navigateur pour cliquer et remplir des formulaires.",
    "when": "Quand l'IA doit tester un parcours complet.",
    "setup": "Aucune clé. Demande à l'IA d'ouvrir une page.",
    "lic": "Apache-2.0",
    "name": "Playwright"
   },
   "en": {
    "desc": "Gives the AI a browser to click and fill forms.",
    "when": "When the AI should test a full journey.",
    "setup": "No key. Ask the AI to open a page.",
    "lic": "Apache-2.0",
    "name": "Playwright"
   },
   "stars": 41653
  },
  {
   "id": "mcp-servers",
   "type": "mcp",
   "topics": [
    "coding",
    "ai-agents"
   ],
   "repo": "modelcontextprotocol/servers",
   "llms": [
    "Claude",
    "Codex",
    "Local"
   ],
   "cmd": "claude mcp add memory -- npx -y @modelcontextprotocol/server-memory",
   "url": "https://github.com/modelcontextprotocol/servers",
   "fr": {
    "desc": "Serveurs de référence : fichiers, Git, mémoire, pages web.",
    "when": "Quand tu veux comprendre MCP avec un exemple simple.",
    "setup": "Commence par un seul serveur, comme memory.",
    "lic": "MIT / Apache-2.0",
    "name": "Serveurs MCP officiels"
   },
   "en": {
    "desc": "Reference servers: files, Git, memory, web pages.",
    "when": "When you want to learn MCP with a simple example.",
    "setup": "Start with one server, such as memory.",
    "lic": "MIT / Apache-2.0",
    "name": "Official MCP Servers"
   },
   "stars": 93290
  },
  {
   "id": "basic-memory",
   "type": "mcp",
   "topics": [
    "learning",
    "writing",
    "productivity"
   ],
   "repo": "basicmachines-co/basic-memory",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "claude mcp add basic-memory -- uvx basic-memory mcp",
   "url": "https://github.com/basicmachines-co/basic-memory",
   "fr": {
    "desc": "Garde la mémoire de l'IA dans des notes Markdown.",
    "when": "Quand tu répètes ton contexte à chaque conversation.",
    "setup": "Installe uv d'abord. Demande ensuite : « note ceci ».",
    "lic": "AGPL-3.0",
    "name": "Basic Memory"
   },
   "en": {
    "desc": "Keeps the AI's memory in Markdown notes.",
    "when": "When you repeat your context every time.",
    "setup": "Install uv first. Then ask: \"write this down\".",
    "lic": "AGPL-3.0",
    "name": "Basic Memory"
   },
   "stars": 5147
  },
  {
   "id": "rea",
   "type": "mcp",
   "topics": [
    "coding"
   ],
   "repo": "morluto/rea",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "npx rea-agents setup",
   "url": "https://github.com/morluto/rea",
   "fr": {
    "desc": "Aide un agent à inspecter le fonctionnement d'une app.",
    "when": "Pour analyser tes propres apps. Niveau avancé.",
    "setup": "Choisis ton agent, relis le plan proposé, puis redémarre.",
    "lic": "MIT",
    "name": "REA"
   },
   "en": {
    "desc": "Helps an agent inspect how an app works.",
    "when": "To analyze your own apps. Advanced.",
    "setup": "Pick your agent, review the plan, then restart.",
    "lic": "MIT",
    "name": "REA"
   },
   "stars": 515543,
   "trend": 6,
   "gain": 7711,
   "top": true
  },
  {
   "id": "notion",
   "type": "app",
   "topics": [
    "web-design",
    "marketing",
    "sales",
    "learning",
    "business",
    "graphic-design",
    "writing",
    "productivity",
    "project-management",
    "automation"
   ],
   "repo": null,
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex"
   ],
   "cmd": "claude mcp add --transport http notion https://mcp.notion.com/mcp",
   "url": "https://www.notion.com",
   "fr": {
    "desc": "Range tes notes, tes projets et tes bases de données.",
    "when": "Quand tu veux un seul endroit pour t'organiser.",
    "setup": "Dans Claude Code, tape /mcp et connecte ton compte Notion.",
    "lic": "Plan gratuit",
    "name": "Notion"
   },
   "en": {
    "desc": "Holds your notes, projects and databases.",
    "when": "When you want one place to stay organized.",
    "setup": "In Claude Code, type /mcp and connect your Notion account.",
    "lic": "Free plan",
    "name": "Notion"
   },
   "pin": 3
  },
  {
   "id": "apify",
   "type": "app",
   "topics": [
    "marketing",
    "sales",
    "learning",
    "seo",
    "data-analysis"
   ],
   "repo": null,
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex"
   ],
   "cmd": "https://mcp.apify.com",
   "url": "https://apify.com",
   "fr": {
    "desc": "Récupère des données de sites web avec des robots prêts à l'emploi.",
    "when": "Quand tu dois collecter beaucoup de pages ou de profils publics.",
    "setup": "Ajoute cette adresse comme connecteur MCP, puis connecte ton compte.",
    "lic": "5 $ gratuits par mois",
    "name": "Apify"
   },
   "en": {
    "desc": "Collects data from websites with ready-made robots.",
    "when": "When you must gather many pages or listings.",
    "setup": "Add this address as an MCP connector, then sign in.",
    "lic": "$5 free per month",
    "name": "Apify"
   },
   "pin": 2
  },
  {
   "id": "obsidian",
   "type": "app",
   "topics": [
    "learning",
    "writing",
    "productivity"
   ],
   "repo": null,
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex",
    "Local"
   ],
   "cmd": "",
   "url": "https://obsidian.md",
   "fr": {
    "desc": "Garde tes notes en fichiers sur ton ordinateur.",
    "when": "Quand tu veux posséder tes notes, même sans internet.",
    "setup": "Crée un coffre, puis ouvre ce dossier avec ton agent.",
    "lic": "Gratuit",
    "name": "Obsidian"
   },
   "en": {
    "desc": "Keeps your notes as files on your computer.",
    "when": "When you want to own your notes, even offline.",
    "setup": "Create a vault, then open that folder with your agent.",
    "lic": "Free",
    "name": "Obsidian"
   }
  },
  {
   "id": "gemini-notebook",
   "type": "app",
   "topics": [
    "learning",
    "writing",
    "productivity"
   ],
   "repo": null,
   "llms": [
    "Gemini"
   ],
   "cmd": "",
   "url": "https://notebook.google/",
   "fr": {
    "desc": "Répond à partir de tes documents. Nouveau nom de NotebookLM.",
    "when": "Quand tu veux comprendre un sujet à partir de tes sources.",
    "setup": "Crée un carnet et ajoute 2 ou 3 documents.",
    "lic": "Voir le site",
    "name": "Gemini Notebook"
   },
   "en": {
    "desc": "Answers from your own documents. New name of NotebookLM.",
    "when": "When you want to understand a topic from your sources.",
    "setup": "Create a notebook and add 2 or 3 documents.",
    "lic": "See website",
    "name": "Gemini Notebook"
   }
  },
  {
   "id": "claude-code",
   "type": "app",
   "topics": [
    "web-design",
    "marketing",
    "sales",
    "finance",
    "learning",
    "business",
    "seo",
    "graphic-design",
    "video",
    "writing",
    "productivity",
    "data-analysis",
    "project-management",
    "automation",
    "coding",
    "ai-agents"
   ],
   "repo": "anthropics/claude-code",
   "llms": [
    "Claude"
   ],
   "cmd": "curl -fsSL https://claude.ai/install.sh | bash",
   "url": "https://github.com/anthropics/claude-code",
   "fr": {
    "desc": "Un agent qui lit tes fichiers et travaille dans ton terminal.",
    "when": "Quand tu veux que l'IA fasse, pas seulement réponde.",
    "setup": "Ouvre ton dossier de projet et tape claude.",
    "lic": "Compte Claude payant ou API",
    "name": "Claude Code"
   },
   "en": {
    "desc": "An agent that reads your files and works in your terminal.",
    "when": "When you want the AI to do, not just answer.",
    "setup": "Open your project folder and type claude.",
    "lic": "Paid Claude account or API",
    "name": "Claude Code"
   },
   "stars": 160912,
   "top": true
  },
  {
   "id": "opencode",
   "type": "app",
   "topics": [
    "coding"
   ],
   "repo": "anomalyco/opencode",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex",
    "Local"
   ],
   "cmd": "npm i -g @opencode/cli@latest",
   "url": "https://github.com/anomalyco/opencode",
   "fr": {
    "desc": "Un agent de code libre qui accepte plusieurs modèles.",
    "when": "Quand tu ne veux pas dépendre d'une seule IA.",
    "setup": "Connecte un modèle. La touche Tab passe du plan à la construction.",
    "lic": "MIT",
    "name": "OpenCode"
   },
   "en": {
    "desc": "An open coding agent that accepts several models.",
    "when": "When you don't want to depend on one AI.",
    "setup": "Connect a model. Tab switches between plan and build.",
    "lic": "MIT",
    "name": "OpenCode"
   },
   "stars": 237616,
   "trend": 41,
   "gain": 2262,
   "top": true
  },
  {
   "id": "ollama",
   "type": "app",
   "topics": [
    "data-analysis",
    "ai-agents"
   ],
   "repo": "ollama/ollama",
   "llms": [
    "Local"
   ],
   "cmd": "curl -fsSL https://ollama.com/install.sh | sh",
   "url": "https://github.com/ollama/ollama",
   "fr": {
    "desc": "Fait tourner des modèles d'IA sur ton ordinateur.",
    "when": "Quand tu veux une IA gratuite et privée.",
    "setup": "Tape ollama, puis choisis un petit modèle pour commencer.",
    "lic": "MIT",
    "name": "Ollama"
   },
   "en": {
    "desc": "Runs AI models on your computer.",
    "when": "When you want free, private AI.",
    "setup": "Type ollama, then pick a small model to start.",
    "lic": "MIT",
    "name": "Ollama"
   },
   "stars": 191865,
   "top": true
  },
  {
   "id": "open-webui",
   "type": "app",
   "topics": [
    "ai-agents"
   ],
   "repo": "open-webui/open-webui",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex",
    "Local"
   ],
   "cmd": "pip install open-webui\nopen-webui serve",
   "url": "https://github.com/open-webui/open-webui",
   "fr": {
    "desc": "Une fenêtre de discussion pour tes modèles locaux.",
    "when": "Quand Ollama te convient, mais pas le terminal.",
    "setup": "Ouvre localhost:8080, crée ton compte et choisis un modèle.",
    "lic": "Licence propre, gratuit",
    "name": "Open WebUI"
   },
   "en": {
    "desc": "A chat window for your local models.",
    "when": "When you like Ollama but not the terminal.",
    "setup": "Open localhost:8080, create your account and pick a model.",
    "lic": "Own license, free",
    "name": "Open WebUI"
   },
   "stars": 162463,
   "top": true
  },
  {
   "id": "anything-llm",
   "type": "app",
   "topics": [
    "finance",
    "learning",
    "data-analysis"
   ],
   "repo": "Mintplex-Labs/anything-llm",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex",
    "Local"
   ],
   "cmd": "",
   "url": "https://github.com/Mintplex-Labs/anything-llm",
   "fr": {
    "desc": "Discute avec tes PDF sans les envoyer en ligne.",
    "when": "Quand tes documents doivent rester chez toi.",
    "setup": "Télécharge l'app, choisis un modèle local, puis ajoute un document.",
    "lic": "MIT",
    "name": "AnythingLLM"
   },
   "en": {
    "desc": "Chat with your PDFs without uploading them.",
    "when": "When your documents must stay with you.",
    "setup": "Download the app, pick a local model, then add a document.",
    "lic": "MIT",
    "name": "AnythingLLM"
   },
   "stars": 69778
  },
  {
   "id": "orca",
   "type": "app",
   "topics": [
    "coding"
   ],
   "repo": "stablyai/orca",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "brew install --cask stablyai/orca/orca",
   "url": "https://github.com/stablyai/orca",
   "fr": {
    "desc": "Lance plusieurs agents en parallèle, chacun dans sa copie du projet.",
    "when": "Quand tu mènes 2 ou 3 tâches en même temps.",
    "setup": "Ouvre ton projet, puis lance un premier agent.",
    "lic": "MIT",
    "name": "Orca"
   },
   "en": {
    "desc": "Runs several agents in parallel, each in its own copy.",
    "when": "When you run 2 or 3 tasks at once.",
    "setup": "Open your project, then start one agent.",
    "lic": "MIT",
    "name": "Orca"
   },
   "stars": 222851,
   "trend": 1,
   "gain": 18071,
   "top": true
  },
  {
   "id": "claude-squad",
   "type": "app",
   "topics": [
    "coding"
   ],
   "repo": "smtg-ai/claude-squad",
   "llms": [
    "Claude",
    "Gemini",
    "Codex"
   ],
   "cmd": "brew install claude-squad",
   "url": "https://github.com/smtg-ai/claude-squad",
   "fr": {
    "desc": "La même idée qu'Orca, mais dans le terminal.",
    "when": "Quand tu préfères le terminal à une app.",
    "setup": "Installe tmux et gh, puis lance claude-squad.",
    "lic": "AGPL-3.0",
    "name": "Claude Squad"
   },
   "en": {
    "desc": "Same idea as Orca, inside the terminal.",
    "when": "When you prefer the terminal to an app.",
    "setup": "Install tmux and gh, then run claude-squad.",
    "lic": "AGPL-3.0",
    "name": "Claude Squad"
   },
   "stars": 9032
  },
  {
   "id": "cc-switch",
   "type": "app",
   "topics": [
    "coding"
   ],
   "repo": "farion1231/cc-switch",
   "llms": [
    "Claude",
    "Gemini",
    "Codex"
   ],
   "cmd": "",
   "url": "https://github.com/farion1231/cc-switch",
   "fr": {
    "desc": "Change de fournisseur d'IA sans modifier tes fichiers.",
    "when": "Quand tu utilises plusieurs outils de code.",
    "setup": "Ajoute un fournisseur avec le bouton +. Tes réglages sont importés.",
    "lic": "MIT",
    "name": "CC Switch"
   },
   "en": {
    "desc": "Switches AI providers without editing files.",
    "when": "When you use several coding tools.",
    "setup": "Add a provider with the + button. Your settings are imported.",
    "lic": "MIT",
    "name": "CC Switch"
   },
   "stars": 165010,
   "top": true
  },
  {
   "id": "prompts-chat",
   "type": "app",
   "topics": [
    "marketing",
    "learning",
    "writing"
   ],
   "repo": "f/prompts.chat",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex",
    "Local"
   ],
   "cmd": "npx prompts.chat",
   "url": "https://github.com/f/prompts.chat",
   "fr": {
    "desc": "Une bibliothèque de prompts à copier.",
    "when": "Quand tu ne sais pas comment formuler ta demande.",
    "setup": "Aucune configuration. Cherche un sujet et copie.",
    "lic": "MIT",
    "name": "prompts.chat"
   },
   "en": {
    "desc": "A library of prompts to copy.",
    "when": "When you don't know how to phrase a request.",
    "setup": "No setup. Search a topic and copy.",
    "lic": "MIT",
    "name": "prompts.chat"
   },
   "stars": 181791,
   "top": true
  },
  {
   "id": "markitdown",
   "type": "app",
   "topics": [
    "finance",
    "learning",
    "data-analysis",
    "automation"
   ],
   "repo": "microsoft/markitdown",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex",
    "Local"
   ],
   "cmd": "pip install 'markitdown[all]'",
   "url": "https://github.com/microsoft/markitdown",
   "fr": {
    "desc": "Convertit PDF, Word et Excel en texte lisible par l'IA.",
    "when": "Avant de donner un gros document à l'IA.",
    "setup": "Lance markitdown fichier.pdf > fichier.md.",
    "lic": "MIT",
    "name": "MarkItDown"
   },
   "en": {
    "desc": "Converts PDF, Word and Excel to AI-readable text.",
    "when": "Before giving the AI a large document.",
    "setup": "Run markitdown file.pdf > file.md.",
    "lic": "MIT",
    "name": "MarkItDown"
   },
   "stars": 205361,
   "top": true
  },
  {
   "id": "comfyui",
   "type": "app",
   "topics": [
    "graphic-design",
    "video"
   ],
   "repo": "Comfy-Org/ComfyUI",
   "llms": [
    "Local"
   ],
   "cmd": "pip install comfy-cli\ncomfy install",
   "url": "https://github.com/Comfy-Org/ComfyUI",
   "fr": {
    "desc": "Crée images et vidéos en reliant des blocs.",
    "when": "Quand tu veux contrôler chaque étape d'une image.",
    "setup": "Ajoute un modèle dans models/checkpoints. Carte graphique conseillée.",
    "lic": "GPL-3.0",
    "name": "ComfyUI"
   },
   "en": {
    "desc": "Creates images and videos by connecting blocks.",
    "when": "When you want control over each step.",
    "setup": "Add a model in models/checkpoints. A graphics card is advised.",
    "lic": "GPL-3.0",
    "name": "ComfyUI"
   },
   "stars": 153804,
   "top": true
  },
  {
   "id": "sd-webui",
   "type": "app",
   "topics": [
    "graphic-design"
   ],
   "repo": "AUTOMATIC1111/stable-diffusion-webui",
   "llms": [
    "Local"
   ],
   "cmd": "git clone https://github.com/AUTOMATIC1111/stable-diffusion-webui\ncd stable-diffusion-webui\n./webui.sh",
   "url": "https://github.com/AUTOMATIC1111/stable-diffusion-webui",
   "fr": {
    "desc": "Crée des images avec un formulaire simple.",
    "when": "Quand ComfyUI te semble trop complexe.",
    "setup": "Ajoute un modèle, puis écris ton prompt.",
    "lic": "AGPL-3.0",
    "name": "Stable Diffusion WebUI"
   },
   "en": {
    "desc": "Creates images from a simple form.",
    "when": "When ComfyUI feels too complex.",
    "setup": "Add a model, then write your prompt.",
    "lic": "AGPL-3.0",
    "name": "Stable Diffusion WebUI"
   },
   "stars": 165534,
   "top": true
  },
  {
   "id": "moneyprinter",
   "type": "app",
   "topics": [
    "marketing",
    "video"
   ],
   "repo": "harry0703/MoneyPrinterTurbo",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex",
    "Local"
   ],
   "cmd": "python -m pip install mpt",
   "url": "https://github.com/harry0703/MoneyPrinterTurbo",
   "fr": {
    "desc": "Génère une courte vidéo à partir d'un sujet.",
    "when": "Quand tu veux tester une idée de vidéo.",
    "setup": "Ajoute tes clés dans les réglages de l'interface.",
    "lic": "MIT",
    "name": "MoneyPrinterTurbo"
   },
   "en": {
    "desc": "Generates a short video from a topic.",
    "when": "When you want to test a video idea.",
    "setup": "Add your keys in the interface settings.",
    "lic": "MIT",
    "name": "MoneyPrinterTurbo"
   },
   "stars": 151320,
   "top": true
  },
  {
   "id": "openclaw",
   "type": "system",
   "topics": [
    "business",
    "productivity",
    "automation"
   ],
   "repo": "openclaw/openclaw",
   "llms": [
    "Claude",
    "ChatGPT",
    "Codex",
    "Local"
   ],
   "cmd": "curl -fsSL https://openclaw.ai/install.sh | bash",
   "url": "https://github.com/openclaw/openclaw",
   "fr": {
    "desc": "Un assistant personnel qui te répond par messagerie.",
    "when": "Quand tu veux un assistant toujours allumé.",
    "setup": "Suis l'assistant de départ. Commence avec des comptes de test.",
    "lic": "MIT",
    "name": "OpenClaw"
   },
   "en": {
    "desc": "A personal assistant that replies in your messaging apps.",
    "when": "When you want an always-on assistant.",
    "setup": "Follow the setup wizard. Start with test accounts.",
    "lic": "MIT",
    "name": "OpenClaw"
   },
   "stars": 397044,
   "top": true
  },
  {
   "id": "hermes",
   "type": "system",
   "topics": [
    "business",
    "productivity",
    "ai-agents"
   ],
   "repo": "NousResearch/hermes-agent",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex",
    "Local"
   ],
   "cmd": "curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash",
   "url": "https://github.com/NousResearch/hermes-agent",
   "fr": {
    "desc": "Un agent qui garde sa mémoire et crée ses propres skills.",
    "when": "Quand tu veux un agent qui apprend de ton travail.",
    "setup": "Lance hermes setup, puis choisis ton modèle.",
    "lic": "MIT",
    "name": "Hermes Agent"
   },
   "en": {
    "desc": "An agent that keeps memory and creates its own skills.",
    "when": "When you want an agent that learns from your work.",
    "setup": "Run hermes setup, then choose your model.",
    "lic": "MIT",
    "name": "Hermes Agent"
   },
   "stars": 277458,
   "top": true
  },
  {
   "id": "ecc",
   "type": "system",
   "topics": [
    "coding"
   ],
   "repo": "affaan-m/ECC",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "npx ecc-universal@latest setup",
   "url": "https://github.com/affaan-m/ECC",
   "fr": {
    "desc": "Un ensemble complet pour Claude Code : agents, skills, hooks, mémoire.",
    "when": "Quand tu connais déjà les briques et veux tout équiper.",
    "setup": "Choisis Global user et les hooks Standard.",
    "lic": "MIT",
    "name": "ECC"
   },
   "en": {
    "desc": "A full kit for Claude Code: agents, skills, hooks, memory.",
    "when": "When you know the building blocks and want them all.",
    "setup": "Choose Global user and Standard hooks.",
    "lic": "MIT",
    "name": "ECC"
   },
   "stars": 331697,
   "trend": 15,
   "gain": 4885,
   "top": true
  },
  {
   "id": "deepseek-harness",
   "type": "system",
   "topics": [
    "ai-agents"
   ],
   "repo": "deepseek-ai/deepseek-harness",
   "llms": [],
   "cmd": "npx @deepseek-ai/dsh web",
   "url": "https://github.com/deepseek-ai/deepseek-harness",
   "fr": {
    "desc": "Un environnement d'agent où tout s'ajoute en plugin.",
    "when": "Pour expérimenter. Version encore instable.",
    "setup": "Lis SAFETY.md, puis ouvre localhost:3080.",
    "lic": "MIT",
    "name": "DeepSeek Harness"
   },
   "en": {
    "desc": "An agent environment where everything is a plugin.",
    "when": "For experiments. Still unstable.",
    "setup": "Read SAFETY.md, then open localhost:3080.",
    "lic": "MIT",
    "name": "DeepSeek Harness"
   },
   "stars": 302308,
   "trend": 24,
   "gain": 3490,
   "top": true
  },
  {
   "id": "autogpt",
   "type": "system",
   "topics": [
    "automation",
    "ai-agents"
   ],
   "repo": "Significant-Gravitas/AutoGPT",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex",
    "Local"
   ],
   "cmd": "",
   "url": "https://github.com/Significant-Gravitas/AutoGPT",
   "fr": {
    "desc": "Des agents experts et un éditeur visuel pour les relier.",
    "when": "Quand tu veux confier un processus complet.",
    "setup": "Suis le guide Docker du dépôt, puis crée ton compte.",
    "lic": "Licence mixte, gratuit chez toi",
    "name": "AutoGPT"
   },
   "en": {
    "desc": "Expert agents and a visual editor to connect them.",
    "when": "When you want to delegate a full process.",
    "setup": "Follow the repo's Docker guide, then create your account.",
    "lic": "Mixed license, free self-hosted",
    "name": "AutoGPT"
   },
   "stars": 188821,
   "top": true
  },
  {
   "id": "dify",
   "type": "system",
   "topics": [
    "ai-agents"
   ],
   "repo": "langgenius/dify",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex",
    "Local"
   ],
   "cmd": "git clone https://github.com/langgenius/dify\ncd dify/docker\ncp .env.example .env\ndocker compose up -d",
   "url": "https://github.com/langgenius/dify",
   "fr": {
    "desc": "Construis une app IA avec tes documents et tes règles.",
    "when": "Quand tu veux offrir un assistant à d'autres.",
    "setup": "Ouvre localhost/install, crée le compte, puis ajoute un modèle.",
    "lic": "Licence propre, gratuit chez toi",
    "name": "Dify"
   },
   "en": {
    "desc": "Build an AI app with your documents and rules.",
    "when": "When you want to offer an assistant to others.",
    "setup": "Open localhost/install, create the account, then add a model.",
    "lic": "Own license, free self-hosted",
    "name": "Dify"
   },
   "stars": 163945,
   "top": true
  },
  {
   "id": "langflow",
   "type": "system",
   "topics": [
    "ai-agents"
   ],
   "repo": "langflow-ai/langflow",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex",
    "Local"
   ],
   "cmd": "uv pip install langflow -U",
   "url": "https://github.com/langflow-ai/langflow",
   "fr": {
    "desc": "Dessine un agent en reliant des blocs.",
    "when": "Quand tu veux voir le trajet de l'information.",
    "setup": "Définis LANGFLOW_SUPERUSER_PASSWORD, puis lance uv run langflow run.",
    "lic": "MIT",
    "name": "Langflow"
   },
   "en": {
    "desc": "Draw an agent by connecting blocks.",
    "when": "When you want to see how information flows.",
    "setup": "Set LANGFLOW_SUPERUSER_PASSWORD, then run uv run langflow run.",
    "lic": "MIT",
    "name": "Langflow"
   },
   "stars": 157582,
   "top": true
  },
  {
   "id": "freefall",
   "type": "app",
   "topics": [
    "business",
    "productivity",
    "automation"
   ],
   "repo": "walidboulanouar/freefall",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex",
    "Local"
   ],
   "cmd": "curl -fsSL https://freefall.run/install.sh | sh",
   "url": "https://freefall.run/",
   "fr": {
    "desc": "Clique, écrit et défile dans tes apps Mac à ta place.",
    "when": "Quand tu veux dicter une tâche au lieu de la faire à la main.",
    "setup": "Commence avec le modèle Demo, sans clé. Accorde ensuite les permissions, puis choisis ton modèle. macOS 14 ou plus récent.",
    "lic": "MIT, gratuit",
    "name": "Freefall"
   },
   "en": {
    "desc": "Clicks, types and scrolls in your Mac apps for you.",
    "when": "When you want to say a task instead of doing it by hand.",
    "setup": "Start with the Demo model, no key needed. Then grant permissions and choose your model. Needs macOS 14 or later.",
    "lic": "MIT, free",
    "name": "Freefall"
   },
   "pin": 1,
   "stars": 46990,
   "trend": 9,
   "gain": 6873
  },
  {
   "id": "gstack",
   "type": "skill",
   "topics": [
    "web-design",
    "coding"
   ],
   "repo": "garrytan/gstack",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack\ncd ~/.claude/skills/gstack && ./setup",
   "url": "https://github.com/garrytan/gstack",
   "fr": {
    "desc": "Ajoute relecture de code, tests dans le navigateur et mise en ligne.",
    "when": "Quand tu veux que l'IA vérifie avant de publier.",
    "setup": "Rien d'autre à régler. Redémarre Claude Code pour voir les nouvelles commandes.",
    "lic": "MIT",
    "name": "gstack"
   },
   "en": {
    "desc": "Adds code review, browser testing and shipping.",
    "when": "When you want the AI to check before publishing.",
    "setup": "Nothing else to set. Restart Claude Code to see the new commands.",
    "lic": "MIT",
    "name": "gstack"
   },
   "stars": 146401,
   "top": true
  },
  {
   "id": "addy-skills",
   "type": "skill",
   "topics": [
    "coding"
   ],
   "repo": "addyosmani/agent-skills",
   "llms": [
    "Claude",
    "Gemini",
    "Codex"
   ],
   "cmd": "npx skills add addyosmani/agent-skills",
   "url": "https://github.com/addyosmani/agent-skills",
   "fr": {
    "desc": "26 recettes pour cadrer, construire, tester et livrer du code.",
    "when": "Quand tu veux des habitudes de développeur expérimenté.",
    "setup": "Aucun réglage. Choisis les recettes utiles pendant l'installation.",
    "lic": "MIT",
    "name": "Skills d'Addy Osmani"
   },
   "en": {
    "desc": "26 recipes to scope, build, test and ship code.",
    "when": "When you want an experienced developer's habits.",
    "setup": "No settings. Pick the useful recipes during install.",
    "lic": "MIT",
    "name": "Addy Osmani's Skills"
   },
   "stars": 127413,
   "top": true
  },
  {
   "id": "taste-frontend",
   "type": "skill",
   "topics": [
    "web-design",
    "business"
   ],
   "repo": "Leonxlnx/taste-skill",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "npx skills add https://github.com/Leonxlnx/taste-skill --skill \"design-taste-frontend\"",
   "url": "https://github.com/Leonxlnx/taste-skill",
   "fr": {
    "desc": "Aide l'IA à créer un site d'entreprise avec un vrai style.",
    "when": "Quand tes pages générées se ressemblent.",
    "setup": "Aucune clé requise. Il faut Node 22 et Chrome, Edge ou Chromium.",
    "lic": "MIT",
    "name": "Taste Frontend"
   },
   "en": {
    "desc": "Helps the AI build a company site with real style.",
    "when": "When your generated pages all look alike.",
    "setup": "No key needed. Requires Node 22 and Chrome, Edge or Chromium.",
    "lic": "MIT",
    "name": "Taste Frontend"
   },
   "stars": 135008,
   "trend": 33,
   "gain": 2573,
   "top": true
  },
  {
   "id": "impeccable",
   "type": "skill",
   "topics": [
    "web-design",
    "graphic-design"
   ],
   "repo": "pbakaus/impeccable",
   "llms": [
    "Claude",
    "Gemini",
    "Codex"
   ],
   "cmd": "npx impeccable install",
   "url": "https://github.com/pbakaus/impeccable",
   "fr": {
    "desc": "Donne à l'IA un vocabulaire de design et repère les défauts typiques.",
    "when": "Quand tu veux critiquer ou polir une interface.",
    "setup": "Redémarre ton outil, puis tape /impeccable init.",
    "lic": "Apache-2.0",
    "name": "Impeccable"
   },
   "en": {
    "desc": "Gives the AI a design vocabulary and spots typical flaws.",
    "when": "When you want to critique or polish an interface.",
    "setup": "Restart your tool, then type /impeccable init.",
    "lic": "Apache-2.0",
    "name": "Impeccable"
   },
   "stars": 132943,
   "trend": 27,
   "gain": 3218,
   "top": true
  },
  {
   "id": "agent-reach",
   "type": "skill",
   "topics": [
    "marketing",
    "learning",
    "video",
    "writing"
   ],
   "repo": "Panniantong/Agent-Reach",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "帮我安装 Agent Reach：https://raw.githubusercontent.com/Panniantong/Agent-Reach/main/docs/install.md",
   "url": "https://github.com/Panniantong/Agent-Reach",
   "fr": {
    "desc": "Permet à l'IA de lire Reddit, YouTube, X et d'autres réseaux.",
    "when": "Quand ta recherche se trouve sur les réseaux sociaux.",
    "setup": "Le message en chinois dit « Installe Agent Reach pour moi ». Autorise ensuite ton agent à lancer des commandes.",
    "lic": "MIT",
    "name": "Agent Reach"
   },
   "en": {
    "desc": "Lets the AI read Reddit, YouTube, X and other networks.",
    "when": "When your research lives on social networks.",
    "setup": "The Chinese message says \"Install Agent Reach for me\". Then allow your agent to run commands.",
    "lic": "MIT",
    "name": "Agent Reach"
   },
   "ask": true,
   "stars": 130162,
   "trend": 8,
   "gain": 7190,
   "top": true
  },
  {
   "id": "archify",
   "type": "skill",
   "topics": [
    "learning",
    "project-management",
    "automation",
    "coding"
   ],
   "repo": "tt-a1i/archify",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "Install Archify for me by reading https://raw.githubusercontent.com/tt-a1i/archify/main/llms.txt",
   "url": "https://github.com/tt-a1i/archify",
   "fr": {
    "desc": "Transforme une idée ou du code en schéma interactif.",
    "when": "Quand un dessin serait plus clair qu'un texte.",
    "setup": "Aucun réglage. Demande : « Utilise Archify pour dessiner… ».",
    "lic": "Apache-2.0",
    "name": "Archify"
   },
   "en": {
    "desc": "Turns an idea or code into an interactive diagram.",
    "when": "When a drawing is clearer than text.",
    "setup": "No settings. Ask: \"Use Archify to diagram…\".",
    "lic": "Apache-2.0",
    "name": "Archify"
   },
   "ask": true,
   "stars": 115390,
   "trend": 50,
   "gain": 2002,
   "top": true
  },
  {
   "id": "claude-mem",
   "type": "plugin",
   "topics": [
    "project-management",
    "coding"
   ],
   "repo": "thedotmack/claude-mem",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "npx claude-mem install",
   "url": "https://github.com/thedotmack/claude-mem",
   "fr": {
    "desc": "Garde la mémoire de tes sessions et la rappelle à l'IA.",
    "when": "Quand tu réexpliques le même projet chaque jour.",
    "setup": "Pendant l'installation, connecte-toi et choisis le fournisseur de mémoire.",
    "lic": "Apache-2.0",
    "name": "Claude-Mem"
   },
   "en": {
    "desc": "Remembers your sessions and reminds the AI.",
    "when": "When you re-explain the same project every day.",
    "setup": "During install, sign in and choose the memory provider.",
    "lic": "Apache-2.0",
    "name": "Claude-Mem"
   },
   "stars": 124551,
   "top": true
  },
  {
   "id": "caveman",
   "type": "plugin",
   "topics": [
    "coding"
   ],
   "repo": "JuliusBrussee/caveman",
   "llms": [
    "Claude",
    "Gemini",
    "Codex"
   ],
   "cmd": "npx @caveman-ai/cli@latest",
   "url": "https://github.com/JuliusBrussee/caveman",
   "fr": {
    "desc": "Raccourcit ce que l'IA lit et écrit pour dépenser moins.",
    "when": "Quand tu atteins trop vite ta limite d'utilisation.",
    "setup": "L'installateur trouve tes agents et montre ses changements. Appuie sur Entrée pour accepter.",
    "lic": "Apache-2.0",
    "name": "Caveman"
   },
   "en": {
    "desc": "Shortens what the AI reads and writes to spend less.",
    "when": "When you hit your usage limit too fast.",
    "setup": "The installer finds your agents and shows its changes. Press Enter to accept.",
    "lic": "Apache-2.0",
    "name": "Caveman"
   },
   "stars": 129445,
   "top": true
  },
  {
   "id": "trading-agents",
   "type": "team",
   "topics": [
    "finance",
    "data-analysis"
   ],
   "repo": "TauricResearch/TradingAgents",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex",
    "Local"
   ],
   "cmd": "git clone https://github.com/TauricResearch/TradingAgents.git\ncd TradingAgents\npip install .",
   "url": "https://github.com/TauricResearch/TradingAgents",
   "fr": {
    "desc": "Des agents analystes débattent d'une action en bourse.",
    "when": "Pour étudier une équipe d'agents. Ce n'est pas un conseil financier.",
    "setup": "Ajoute la clé de ton fournisseur, par exemple OPENAI_API_KEY. Python 3.11 est requis.",
    "lic": "Apache-2.0",
    "name": "TradingAgents"
   },
   "en": {
    "desc": "Analyst agents debate a stock.",
    "when": "To study a team of agents. This is not financial advice.",
    "setup": "Add your provider's key, for example OPENAI_API_KEY. Needs Python 3.11.",
    "lic": "Apache-2.0",
    "name": "TradingAgents"
   },
   "stars": 127853,
   "top": true
  },
  {
   "id": "codex",
   "type": "app",
   "topics": [
    "coding"
   ],
   "repo": "openai/codex",
   "llms": [
    "ChatGPT",
    "Codex"
   ],
   "cmd": "npm install -g @openai/codex",
   "url": "https://github.com/openai/codex",
   "fr": {
    "desc": "L'agent de code d'OpenAI, dans ton terminal.",
    "when": "Quand tu as déjà un forfait ChatGPT.",
    "setup": "Lance codex, puis choisis Sign in with ChatGPT.",
    "lic": "Apache-2.0",
    "name": "Codex"
   },
   "en": {
    "desc": "OpenAI's coding agent, in your terminal.",
    "when": "When you already have a ChatGPT plan.",
    "setup": "Run codex, then choose Sign in with ChatGPT.",
    "lic": "Apache-2.0",
    "name": "Codex"
   },
   "stars": 140585,
   "top": true
  },
  {
   "id": "gemini-cli",
   "type": "app",
   "topics": [
    "coding"
   ],
   "repo": "google-gemini/gemini-cli",
   "llms": [
    "Gemini"
   ],
   "cmd": "npm install -g @google/gemini-cli",
   "url": "https://github.com/google-gemini/gemini-cli",
   "fr": {
    "desc": "L'agent de Google, dans ton terminal.",
    "when": "Quand ton équipe utilise Gemini Code Assist.",
    "setup": "Ajoute ta clé GEMINI_API_KEY, puis lance gemini. L'accès gratuit des particuliers est passé à Antigravity CLI.",
    "lic": "Apache-2.0",
    "name": "Gemini CLI"
   },
   "en": {
    "desc": "Google's agent, in your terminal.",
    "when": "When your team uses Gemini Code Assist.",
    "setup": "Add your GEMINI_API_KEY, then run gemini. Free individual access has moved to Antigravity CLI.",
    "lic": "Apache-2.0",
    "name": "Gemini CLI"
   },
   "stars": 110389
  },
  {
   "id": "pi",
   "type": "app",
   "topics": [
    "coding",
    "ai-agents"
   ],
   "repo": "earendil-works/pi",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex"
   ],
   "cmd": "npm install -g --ignore-scripts @earendil-works/pi-coding-agent",
   "url": "https://github.com/earendil-works/pi",
   "fr": {
    "desc": "Un agent de code minimal que tu personnalises.",
    "when": "Quand tu veux construire ton propre agent.",
    "setup": "Ouvre ton projet, lance pi, puis tape /login.",
    "lic": "MIT",
    "name": "Pi"
   },
   "en": {
    "desc": "A minimal coding agent you customize.",
    "when": "When you want to build your own agent.",
    "setup": "Open your project, run pi, then type /login.",
    "lic": "MIT",
    "name": "Pi"
   },
   "stars": 130506,
   "trend": 49,
   "gain": 2016,
   "top": true
  },
  {
   "id": "llama-cpp",
   "type": "app",
   "topics": [
    "ai-agents"
   ],
   "repo": "ggml-org/llama.cpp",
   "llms": [
    "Local"
   ],
   "cmd": "curl -LsSf https://llama.app/install.sh | sh",
   "url": "https://github.com/ggml-org/llama.cpp",
   "fr": {
    "desc": "Le moteur qui fait tourner des modèles d'IA chez toi.",
    "when": "Quand Ollama ne te donne pas assez de contrôle.",
    "setup": "Essaie un petit modèle : llama cli -hf ggml-org/Qwen3.5-0.8B-GGUF",
    "lic": "MIT",
    "name": "llama.cpp"
   },
   "en": {
    "desc": "The engine that runs AI models at home.",
    "when": "When Ollama does not give you enough control.",
    "setup": "Try a small model: llama cli -hf ggml-org/Qwen3.5-0.8B-GGUF",
    "lic": "MIT",
    "name": "llama.cpp"
   },
   "stars": 141208,
   "top": true
  },
  {
   "id": "whisper",
   "type": "app",
   "topics": [
    "learning",
    "video",
    "writing",
    "productivity"
   ],
   "repo": "openai/whisper",
   "llms": [
    "Local"
   ],
   "cmd": "pip install -U openai-whisper",
   "url": "https://github.com/openai/whisper",
   "fr": {
    "desc": "Transcrit un enregistrement audio en texte.",
    "when": "Quand tu préfères parler plutôt qu'écrire.",
    "setup": "Installe aussi ffmpeg, puis lance whisper audio.mp3 --model turbo",
    "lic": "MIT",
    "name": "Whisper"
   },
   "en": {
    "desc": "Turns an audio recording into text.",
    "when": "When you prefer talking to typing.",
    "setup": "Also install ffmpeg, then run whisper audio.mp3 --model turbo",
    "lic": "MIT",
    "name": "Whisper"
   },
   "stars": 116853,
   "top": true
  },
  {
   "id": "voicestudio",
   "type": "app",
   "topics": [
    "learning",
    "video"
   ],
   "repo": "debpalash/VoiceStudio",
   "llms": [
    "Local"
   ],
   "cmd": "curl -fsSL https://voicestudio.sh/install | sh",
   "url": "https://github.com/debpalash/VoiceStudio",
   "fr": {
    "desc": "Crée des voix, double et transcrit sur ton ordinateur.",
    "when": "Quand tu veux une narration sans service en ligne.",
    "setup": "Ouvre Voice cloning et choisis une voix. N'imite une vraie voix qu'avec l'accord de la personne.",
    "lic": "AGPL-3.0",
    "name": "VoiceStudio"
   },
   "en": {
    "desc": "Creates voices, dubs and transcribes on your computer.",
    "when": "When you want narration without an online service.",
    "setup": "Open Voice cloning and choose a voice. Only copy a real voice with that person's consent.",
    "lic": "AGPL-3.0",
    "name": "VoiceStudio"
   },
   "stars": 137771,
   "trend": 20,
   "gain": 3629,
   "top": true
  },
  {
   "id": "open-design",
   "type": "app",
   "topics": [
    "web-design",
    "marketing",
    "sales",
    "graphic-design",
    "data-analysis"
   ],
   "repo": "nexu-io/open-design",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "",
   "url": "https://open-design.ai/",
   "fr": {
    "desc": "Ton agent y crée prototypes, présentations et images.",
    "when": "Quand tu veux voir le résultat plutôt que du code.",
    "setup": "L'app trouve seule tes agents installés. Décris ensuite ce que tu veux. Mac et Windows.",
    "lic": "Apache-2.0",
    "name": "OpenDesign"
   },
   "en": {
    "desc": "Your agent creates prototypes, decks and images in it.",
    "when": "When you want to see results rather than code.",
    "setup": "The app finds your installed agents. Then describe what you want. Mac and Windows.",
    "lic": "Apache-2.0",
    "name": "OpenDesign"
   },
   "stars": 114022,
   "top": true
  },
  {
   "id": "browser-use",
   "type": "app",
   "topics": [
    "sales",
    "data-analysis",
    "automation"
   ],
   "repo": "browser-use/browser-use",
   "llms": [
    "Claude",
    "ChatGPT",
    "Gemini",
    "Codex"
   ],
   "cmd": "pip install browser-use",
   "url": "https://github.com/browser-use/browser-use",
   "fr": {
    "desc": "Laisse une IA naviguer et agir sur des sites web.",
    "when": "Quand une tâche web se répète souvent.",
    "setup": "Lance browser-use login pour enregistrer ta clé.",
    "lic": "MIT",
    "name": "Browser Use"
   },
   "en": {
    "desc": "Lets an AI browse and act on websites.",
    "when": "When a web task repeats often.",
    "setup": "Run browser-use login to save your key.",
    "lic": "MIT",
    "name": "Browser Use"
   },
   "stars": 124654,
   "top": true
  },
  {
   "id": "hyperframes",
   "type": "app",
   "topics": [
    "marketing",
    "learning",
    "video"
   ],
   "repo": "heygen-com/hyperframes",
   "llms": [
    "Claude",
    "Gemini",
    "Codex"
   ],
   "cmd": "npx skills add heygen-com/hyperframes",
   "url": "https://github.com/heygen-com/hyperframes",
   "fr": {
    "desc": "Fabrique une vidéo MP4 à partir d'une page web.",
    "when": "Quand tu veux une vidéo animée sans logiciel de montage.",
    "setup": "Choisis Core Skills, puis décris ta vidéo à ton agent.",
    "lic": "Apache-2.0",
    "name": "HyperFrames"
   },
   "en": {
    "desc": "Makes an MP4 video from a web page.",
    "when": "When you want an animated video without editing software.",
    "setup": "Pick Core Skills, then describe your video to your agent.",
    "lic": "Apache-2.0",
    "name": "HyperFrames"
   },
   "stars": 116320,
   "trend": 17,
   "gain": 4179,
   "top": true
  },
  {
   "id": "scrapling",
   "type": "app",
   "topics": [
    "data-analysis"
   ],
   "repo": "D4Vinci/Scrapling",
   "llms": [
    "Claude"
   ],
   "cmd": "pip install \"scrapling[ai]\"",
   "url": "https://github.com/D4Vinci/Scrapling",
   "fr": {
    "desc": "Récupère le contenu de sites web avec Python.",
    "when": "Quand tu sais lancer un script et veux éviter un service payant.",
    "setup": "Lance scrapling install pour ajouter les navigateurs.",
    "lic": "BSD-3-Clause",
    "name": "Scrapling"
   },
   "en": {
    "desc": "Collects website content with Python.",
    "when": "When you can run a script and want to avoid a paid service.",
    "setup": "Run scrapling install to add the browsers.",
    "lic": "BSD-3-Clause",
    "name": "Scrapling"
   },
   "stars": 111001,
   "top": true
  },
  {
   "id": "paperclip",
   "type": "system",
   "topics": [
    "business",
    "ai-agents"
   ],
   "repo": "paperclipai/paperclip",
   "llms": [
    "Claude",
    "Gemini",
    "Codex"
   ],
   "cmd": "npx paperclipai@latest onboard --yes",
   "url": "https://github.com/paperclipai/paperclip",
   "fr": {
    "desc": "Dirige une équipe d'agents avec des tâches et des budgets.",
    "when": "Quand tu gères déjà plusieurs agents.",
    "setup": "Crée un projet, ajoute un agent, puis donne-lui un objectif. Node 24 est requis.",
    "lic": "MIT",
    "name": "Paperclip"
   },
   "en": {
    "desc": "Runs a team of agents with tasks and budgets.",
    "when": "When you already manage several agents.",
    "setup": "Create a project, add an agent, then give it a goal. Needs Node 24.",
    "lic": "MIT",
    "name": "Paperclip"
   },
   "stars": 125254,
   "top": true
  },
  {
   "id": "obsidian-skills",
   "type": "skill",
   "topics": [
    "learning",
    "writing",
    "productivity"
   ],
   "repo": "obsidianmd/obsidian-skills",
   "llms": [
    "Claude",
    "Gemini",
    "Codex"
   ],
   "cmd": "/plugin marketplace add obsidianmd/obsidian-skills\n/plugin install obsidian@obsidian-skills",
   "url": "https://github.com/obsidianmd/obsidian-skills",
   "fr": {
    "desc": "Apprend à l'IA à écrire de bonnes notes Obsidian.",
    "when": "Quand tes notes vivent déjà dans Obsidian.",
    "setup": "Ouvre ton coffre avec ton agent, puis demande une note.",
    "lic": "MIT",
    "name": "Obsidian Skills"
   },
   "en": {
    "desc": "Teaches the AI to write proper Obsidian notes.",
    "when": "When your notes already live in Obsidian.",
    "setup": "Open your vault with your agent, then ask for a note.",
    "lic": "MIT",
    "name": "Obsidian Skills"
   },
   "stars": 60246
  },
  {
   "id": "marketing-skills",
   "type": "skill",
   "topics": [
    "web-design",
    "marketing",
    "sales",
    "business",
    "seo",
    "video",
    "writing"
   ],
   "repo": "coreyhaines31/marketingskills",
   "url": "https://github.com/coreyhaines31/marketingskills",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "npx skills add coreyhaines31/marketingskills",
   "fr": {
    "name": "Skills de marketing",
    "desc": "Recettes pour vendre mieux : textes, SEO, conversion, analyse.",
    "when": "Quand tes pages attirent peu de clients.",
    "setup": "Choisis deux ou trois recettes à l'installation, comme cro et copywriting.",
    "lic": "MIT"
   },
   "en": {
    "name": "Marketing Skills",
    "desc": "Recipes to sell better: copy, SEO, conversion, analytics.",
    "when": "When your pages bring in few clients.",
    "setup": "Pick two or three recipes during install, such as cro and copywriting.",
    "lic": "MIT"
   },
   "stars": 69845
  },
  {
   "id": "claude-seo",
   "type": "plugin",
   "topics": [
    "marketing",
    "seo"
   ],
   "repo": "AgriciDaniel/claude-seo",
   "url": "https://github.com/AgriciDaniel/claude-seo",
   "llms": [
    "Claude"
   ],
   "cmd": "/plugin marketplace add AgriciDaniel/claude-seo\n/plugin install claude-seo@agricidaniel-claude-seo\n/seo setup",
   "fr": {
    "name": "Claude SEO",
    "desc": "Analyse un site et dit quoi corriger pour Google.",
    "when": "Quand ton site est difficile à trouver.",
    "setup": "Tape /seo audit avec ton adresse. Si ça bloque, tape /seo doctor.",
    "lic": "MIT"
   },
   "en": {
    "name": "Claude SEO",
    "desc": "Audits a site and says what to fix for Google.",
    "when": "When your site is hard to find.",
    "setup": "Type /seo audit with your address. If it gets stuck, type /seo doctor.",
    "lic": "MIT"
   },
   "stars": 37340
  },
  {
   "id": "sales-plugin",
   "type": "plugin",
   "topics": [
    "sales",
    "business"
   ],
   "repo": "anthropics/knowledge-work-plugins",
   "url": "https://github.com/anthropics/knowledge-work-plugins/tree/main/sales",
   "llms": [
    "Claude"
   ],
   "cmd": "claude plugin marketplace add anthropics/knowledge-work-plugins\nclaude plugin install sales@knowledge-work-plugins",
   "fr": {
    "name": "Sales d'Anthropic",
    "desc": "Prépare tes appels, tes messages et le suivi de tes ventes.",
    "when": "Quand tu perds du temps avant et après chaque appel.",
    "setup": "Tape /sales:setup. Sans CRM, donne-lui simplement un fichier.",
    "lic": "Apache-2.0"
   },
   "en": {
    "name": "Anthropic Sales",
    "desc": "Prepares your calls, messages and sales follow-up.",
    "when": "When you lose time before and after each call.",
    "setup": "Type /sales:setup. No CRM? Just give it a file.",
    "lic": "Apache-2.0"
   },
   "stars": 38805
  },
  {
   "id": "finance-plugin",
   "type": "plugin",
   "topics": [
    "finance"
   ],
   "repo": "anthropics/knowledge-work-plugins",
   "url": "https://github.com/anthropics/knowledge-work-plugins/tree/main/finance",
   "llms": [
    "Claude"
   ],
   "cmd": "claude plugin marketplace add anthropics/knowledge-work-plugins\nclaude plugin install finance@knowledge-work-plugins",
   "fr": {
    "name": "Finance d'Anthropic",
    "desc": "Compare les comptes et prépare les états financiers.",
    "when": "Quand la fin du mois te prend des heures.",
    "setup": "Commence par une copie d'un relevé. Fais valider les résultats par un professionnel.",
    "lic": "Apache-2.0"
   },
   "en": {
    "name": "Anthropic Finance",
    "desc": "Compares accounts and prepares financial statements.",
    "when": "When month-end takes you hours.",
    "setup": "Start with a copy of one statement. Have a professional check the results.",
    "lic": "Apache-2.0"
   },
   "stars": 38805
  },
  {
   "id": "data-plugin",
   "type": "plugin",
   "topics": [
    "data-analysis"
   ],
   "repo": "anthropics/knowledge-work-plugins",
   "url": "https://github.com/anthropics/knowledge-work-plugins/tree/main/data",
   "llms": [
    "Claude"
   ],
   "cmd": "claude plugin marketplace add anthropics/knowledge-work-plugins\nclaude plugin install data@knowledge-work-plugins",
   "fr": {
    "name": "Data d'Anthropic",
    "desc": "Explore tes données, fait des graphiques et vérifie les calculs.",
    "when": "Quand tu as un fichier et une question.",
    "setup": "Donne-lui un fichier, puis pose ta question en mots simples.",
    "lic": "Apache-2.0"
   },
   "en": {
    "name": "Anthropic Data",
    "desc": "Explores your data, makes charts and checks the math.",
    "when": "When you have a file and a question.",
    "setup": "Give it a file, then ask your question in plain words.",
    "lic": "Apache-2.0"
   },
   "stars": 38805
  },
  {
   "id": "productivity-plugin",
   "type": "plugin",
   "topics": [
    "learning",
    "productivity"
   ],
   "repo": "anthropics/knowledge-work-plugins",
   "url": "https://github.com/anthropics/knowledge-work-plugins/tree/main/productivity",
   "llms": [
    "Claude"
   ],
   "cmd": "claude plugin marketplace add anthropics/knowledge-work-plugins\nclaude plugin install productivity@knowledge-work-plugins",
   "fr": {
    "name": "Productivity d'Anthropic",
    "desc": "Garde tes tâches et ton contexte dans des fichiers simples.",
    "when": "Quand tu réexpliques tout à chaque conversation.",
    "setup": "Tape /productivity:start et réponds aux questions.",
    "lic": "Apache-2.0"
   },
   "en": {
    "name": "Anthropic Productivity",
    "desc": "Keeps your tasks and context in simple files.",
    "when": "When you explain everything again in each chat.",
    "setup": "Type /productivity:start and answer the questions.",
    "lic": "Apache-2.0"
   },
   "stars": 38805
  },
  {
   "id": "operations-plugin",
   "type": "plugin",
   "topics": [
    "project-management",
    "automation"
   ],
   "repo": "anthropics/knowledge-work-plugins",
   "url": "https://github.com/anthropics/knowledge-work-plugins/tree/main/operations",
   "llms": [
    "Claude"
   ],
   "cmd": "claude plugin marketplace add anthropics/knowledge-work-plugins\nclaude plugin install operations@knowledge-work-plugins",
   "fr": {
    "name": "Operations d'Anthropic",
    "desc": "Documente et améliore tes façons de travailler.",
    "when": "Quand une procédure existe seulement dans ta tête.",
    "setup": "Décris une tâche que tu répètes. Il en fait une procédure.",
    "lic": "Apache-2.0"
   },
   "en": {
    "name": "Anthropic Operations",
    "desc": "Documents and improves the way you work.",
    "when": "When a procedure only exists in your head.",
    "setup": "Describe a task you repeat. It turns it into a procedure.",
    "lic": "Apache-2.0"
   },
   "stars": 38805
  },
  {
   "id": "design-plugin",
   "type": "plugin",
   "topics": [
    "web-design",
    "graphic-design",
    "writing"
   ],
   "repo": "anthropics/knowledge-work-plugins",
   "url": "https://github.com/anthropics/knowledge-work-plugins/tree/main/design",
   "llms": [
    "Claude"
   ],
   "cmd": "claude plugin marketplace add anthropics/knowledge-work-plugins\nclaude plugin install design@knowledge-work-plugins",
   "fr": {
    "name": "Design d'Anthropic",
    "desc": "Critique tes maquettes et vérifie leur accessibilité.",
    "when": "Quand tu veux un avis avant de montrer ton travail.",
    "setup": "Donne-lui une image de ta maquette et demande une critique.",
    "lic": "Apache-2.0"
   },
   "en": {
    "name": "Anthropic Design",
    "desc": "Critiques your mockups and checks accessibility.",
    "when": "When you want feedback before showing your work.",
    "setup": "Give it an image of your mockup and ask for a critique.",
    "lic": "Apache-2.0"
   },
   "stars": 38805
  },
  {
   "id": "t-dsh-go",
   "type": "app",
   "topics": [
    "coding"
   ],
   "repo": "ccch1mneyyy/dsh-Go",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "",
   "url": "https://github.com/ccch1mneyyy/dsh-Go",
   "fr": {
    "desc": "Utilise tes agents de code depuis ton téléphone.",
    "when": "",
    "setup": "",
    "lic": "AGPL-3.0",
    "name": "dsh-Go"
   },
   "en": {
    "desc": "Use your coding agents from your phone.",
    "when": "",
    "setup": "",
    "lic": "AGPL-3.0",
    "name": "dsh-Go"
   },
   "stars": 84693,
   "trendOnly": true,
   "trend": 2,
   "gain": 14364
  },
  {
   "id": "t-t3code",
   "type": "app",
   "topics": [
    "coding"
   ],
   "repo": "pingdotgg/t3code",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "",
   "url": "https://github.com/pingdotgg/t3code",
   "fr": {
    "desc": "Pilote Claude Code et Codex depuis un ordinateur ou un téléphone.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "T3 Code"
   },
   "en": {
    "desc": "Runs Claude Code and Codex from a computer or phone.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "T3 Code"
   },
   "stars": 116992,
   "trendOnly": true,
   "trend": 4,
   "gain": 8238,
   "top": true
  },
  {
   "id": "t-alma",
   "type": "app",
   "topics": [
    "coding"
   ],
   "repo": "yetone/alma",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "",
   "url": "https://github.com/yetone/alma",
   "fr": {
    "desc": "Réunit tes agents de code dans une app, sur ordinateur et téléphone.",
    "name": "Alma"
   },
   "en": {
    "desc": "Brings your coding agents into one app, on computer and phone.",
    "name": "Alma"
   },
   "stars": 8028,
   "trendOnly": true,
   "trend": 5,
   "gain": 8028
  },
  {
   "id": "t-reverse-api-engineer",
   "type": "app",
   "topics": [
    "coding"
   ],
   "repo": "kalil0321/reverse-api-engineer",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "",
   "url": "https://github.com/kalil0321/reverse-api-engineer",
   "fr": {
    "desc": "Observe un site sans API et écrit le code pour s'y connecter.",
    "name": "Reverse API Engineer"
   },
   "en": {
    "desc": "Watches a site that has no API and writes the code to connect to it.",
    "name": "Reverse API Engineer"
   },
   "stars": 15357,
   "trendOnly": true,
   "trend": 7,
   "gain": 7676
  },
  {
   "id": "t-noca",
   "type": "app",
   "topics": [
    "automation"
   ],
   "repo": "NVIDIA/NOCA",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/NVIDIA/NOCA",
   "fr": {
    "desc": "Un agent qui utilise l'écran, le navigateur et le terminal.",
    "when": "",
    "setup": "",
    "lic": "Apache-2.0",
    "name": "NVIDIA NOCA"
   },
   "en": {
    "desc": "An agent that uses the desktop, browser and terminal.",
    "when": "",
    "setup": "",
    "lic": "Apache-2.0",
    "name": "NVIDIA NOCA"
   },
   "stars": 14487,
   "trendOnly": true,
   "trend": 10,
   "gain": 5972
  },
  {
   "id": "t-sculta",
   "type": "mcp",
   "topics": [
    "graphic-design"
   ],
   "repo": "wrong-nebula/sculta",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/wrong-nebula/sculta",
   "fr": {
    "desc": "Donne à l'IA un petit moteur pour modéliser en 3D.",
    "when": "",
    "setup": "",
    "lic": "GPL-3.0",
    "name": "Sculta"
   },
   "en": {
    "desc": "Gives the AI a small engine for 3D modeling.",
    "when": "",
    "setup": "",
    "lic": "GPL-3.0",
    "name": "Sculta"
   },
   "stars": 41859,
   "trendOnly": true,
   "trend": 11,
   "gain": 5815
  },
  {
   "id": "t-cinetic",
   "type": "skill",
   "topics": [
    "marketing",
    "video"
   ],
   "repo": "Leonxlnx/cinetic",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/Leonxlnx/cinetic",
   "fr": {
    "desc": "Aide ton agent à créer des vidéos de lancement avec du code.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "Cinetic"
   },
   "en": {
    "desc": "Helps your agent make launch films with code.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "Cinetic"
   },
   "stars": 15745,
   "trendOnly": true,
   "trend": 12,
   "gain": 5385
  },
  {
   "id": "t-omega",
   "type": "system",
   "topics": [
    "ai-agents"
   ],
   "repo": "future-agi/omega",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/future-agi/omega",
   "fr": {
    "desc": "Une base pour créer des équipes d'agents qui travaillent longtemps.",
    "name": "Omega"
   },
   "en": {
    "desc": "A base for building agent teams that run for a long time.",
    "name": "Omega"
   },
   "stars": 7774,
   "trendOnly": true,
   "trend": 14,
   "gain": 4950
  },
  {
   "id": "t-popost",
   "type": "app",
   "topics": [
    "marketing",
    "video"
   ],
   "repo": "PopostAI/popost",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/PopostAI/popost",
   "fr": {
    "desc": "Refait des vidéos et des publications virales avec des agents.",
    "when": "",
    "setup": "",
    "lic": "Voir le dépôt",
    "name": "Popost"
   },
   "en": {
    "desc": "Remakes viral videos and posts with agents.",
    "when": "",
    "setup": "",
    "lic": "See repo",
    "name": "Popost"
   },
   "stars": 13225,
   "trendOnly": true,
   "trend": 16,
   "gain": 4402
  },
  {
   "id": "t-future-agi",
   "type": "system",
   "topics": [
    "ai-agents"
   ],
   "repo": "future-agi/future-agi",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/future-agi/future-agi",
   "fr": {
    "desc": "Teste, surveille et améliore tes agents IA au même endroit.",
    "name": "Future AGI"
   },
   "en": {
    "desc": "Tests, monitors and improves your AI agents in one place.",
    "name": "Future AGI"
   },
   "stars": 7875,
   "trendOnly": true,
   "trend": 18,
   "gain": 4045
  },
  {
   "id": "t-obscura",
   "type": "app",
   "topics": [
    "coding",
    "ai-agents"
   ],
   "repo": "h4ckf0r0day/obscura",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/h4ckf0r0day/obscura",
   "fr": {
    "desc": "Un navigateur léger et sans fenêtre, fait pour les agents IA.",
    "name": "Obscura"
   },
   "en": {
    "desc": "A light browser with no window, made for AI agents.",
    "name": "Obscura"
   },
   "stars": 46314,
   "trendOnly": true,
   "trend": 19,
   "gain": 3723
  },
  {
   "id": "t-strata",
   "type": "app",
   "topics": [
    "ai-agents"
   ],
   "repo": "Niko1221/Strata",
   "llms": [
    "Local"
   ],
   "cmd": "",
   "url": "https://github.com/Niko1221/Strata",
   "fr": {
    "desc": "Installe de gros modèles d'IA chez toi en un clic.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "Strata"
   },
   "en": {
    "desc": "Installs big AI models at home in one click.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "Strata"
   },
   "stars": 71459,
   "trendOnly": true,
   "trend": 21,
   "gain": 3591
  },
  {
   "id": "t-openui",
   "type": "system",
   "topics": [
    "coding",
    "ai-agents"
   ],
   "repo": "thesysdev/openui",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/thesysdev/openui",
   "fr": {
    "desc": "Permet à l'IA de répondre avec une vraie interface, pas seulement du texte.",
    "name": "OpenUI"
   },
   "en": {
    "desc": "Lets the AI answer with a real interface, not only text.",
    "name": "OpenUI"
   },
   "stars": 28431,
   "trendOnly": true,
   "trend": 22,
   "gain": 3567
  },
  {
   "id": "t-mineru",
   "type": "app",
   "topics": [
    "finance",
    "learning",
    "data-analysis"
   ],
   "repo": "opendatalab/MinerU",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/opendatalab/MinerU",
   "fr": {
    "desc": "Transforme PDF et documents Office en texte que l'IA lit bien.",
    "name": "MinerU"
   },
   "en": {
    "desc": "Turns PDFs and Office files into text the AI reads well.",
    "name": "MinerU"
   },
   "stars": 89024,
   "trendOnly": true,
   "trend": 25,
   "gain": 3463
  },
  {
   "id": "t-openultron",
   "type": "app",
   "topics": [
    "business"
   ],
   "repo": "codeWithNitish01/OpenUltron",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/codeWithNitish01/OpenUltron",
   "fr": {
    "desc": "Un assistant vocal pour Windows et Android.",
    "when": "",
    "setup": "",
    "lic": "Apache-2.0",
    "name": "OpenUltron"
   },
   "en": {
    "desc": "A voice assistant for Windows and Android.",
    "when": "",
    "setup": "",
    "lic": "Apache-2.0",
    "name": "OpenUltron"
   },
   "stars": 6157,
   "trendOnly": true,
   "trend": 28,
   "gain": 3081
  },
  {
   "id": "t-100x",
   "type": "skill",
   "topics": [
    "coding"
   ],
   "repo": "DeadInternetStudios/100x-engineer-skill",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "",
   "url": "https://github.com/DeadInternetStudios/100x-engineer-skill",
   "fr": {
    "desc": "Force ton agent de code à prouver que son travail fonctionne.",
    "name": "100x"
   },
   "en": {
    "desc": "Makes your coding agent prove that its work runs.",
    "name": "100x"
   },
   "stars": 12107,
   "trendOnly": true,
   "trend": 29,
   "gain": 3068
  },
  {
   "id": "t-cursor-plugins",
   "type": "plugin",
   "topics": [
    "coding"
   ],
   "repo": "cursor/plugins",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/cursor/plugins",
   "fr": {
    "desc": "Les plugins officiels de l'éditeur Cursor.",
    "name": "Cursor Plugins"
   },
   "en": {
    "desc": "The official plugins for the Cursor editor.",
    "name": "Cursor Plugins"
   },
   "stars": 30220,
   "trendOnly": true,
   "trend": 30,
   "gain": 3062
  },
  {
   "id": "t-skyfall",
   "type": "app",
   "topics": [
    "productivity",
    "automation"
   ],
   "repo": "PycKamil/skyfall",
   "llms": [
    "Local"
   ],
   "cmd": "",
   "url": "https://github.com/PycKamil/skyfall",
   "fr": {
    "desc": "Dis à ton Mac quoi faire : l'IA locale lit l'écran et propose l'action.",
    "name": "Skyfall"
   },
   "en": {
    "desc": "Tell your Mac what to do: local AI reads the screen and suggests the action.",
    "name": "Skyfall"
   },
   "stars": 3332,
   "trendOnly": true,
   "trend": 31,
   "gain": 2997
  },
  {
   "id": "t-vibe-trading",
   "type": "system",
   "topics": [
    "finance",
    "data-analysis"
   ],
   "repo": "HKUDS/Vibe-Trading",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/HKUDS/Vibe-Trading",
   "fr": {
    "desc": "Un agent personnel pour étudier les marchés. Ce n'est pas un conseil financier.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "Vibe-Trading"
   },
   "en": {
    "desc": "A personal agent to study markets. Not financial advice.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "Vibe-Trading"
   },
   "stars": 44843,
   "trendOnly": true,
   "trend": 34,
   "gain": 2478
  },
  {
   "id": "t-open-code-review",
   "type": "app",
   "topics": [
    "coding"
   ],
   "repo": "alibaba/open-code-review",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/alibaba/open-code-review",
   "fr": {
    "desc": "Relit ton code avec l'IA et commente ligne par ligne.",
    "name": "Open Code Review"
   },
   "en": {
    "desc": "Reviews your code with AI and comments line by line.",
    "name": "Open Code Review"
   },
   "stars": 62336,
   "trendOnly": true,
   "trend": 37,
   "gain": 2376
  },
  {
   "id": "t-lemo-opuscar",
   "type": "skill",
   "topics": [
    "video"
   ],
   "repo": "lemomo-ai/lemo-opuscar",
   "llms": [
    "Claude"
   ],
   "cmd": "",
   "url": "https://github.com/lemomo-ai/lemo-opuscar",
   "fr": {
    "desc": "99 styles de film prêts à utiliser dans Claude Code.",
    "when": "",
    "setup": "",
    "lic": "Voir le dépôt",
    "name": "Lemo Opuscar"
   },
   "en": {
    "desc": "99 film styles ready to use in Claude Code.",
    "when": "",
    "setup": "",
    "lic": "See repo",
    "name": "Lemo Opuscar"
   },
   "stars": 34439,
   "trendOnly": true,
   "trend": 38,
   "gain": 2360
  },
  {
   "id": "t-explainer-video",
   "type": "skill",
   "topics": [
    "learning",
    "video"
   ],
   "repo": "doorlessai/explainer-video",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/doorlessai/explainer-video",
   "fr": {
    "desc": "Recrée des styles de vidéos explicatives connues.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "Explainer Video"
   },
   "en": {
    "desc": "Recreates well-known explainer video styles.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "Explainer Video"
   },
   "stars": 7737,
   "trendOnly": true,
   "trend": 39,
   "gain": 2355
  },
  {
   "id": "t-opensky",
   "type": "app",
   "topics": [
    "productivity",
    "automation"
   ],
   "repo": "saadkamal/opensky",
   "llms": [
    "ChatGPT"
   ],
   "cmd": "",
   "url": "https://github.com/saadkamal/opensky",
   "fr": {
    "desc": "Contrôle ton ordinateur à la voix ou par écrit.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "OpenSky"
   },
   "en": {
    "desc": "Controls your desktop by voice or text.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "OpenSky"
   },
   "stars": 9712,
   "trendOnly": true,
   "trend": 40,
   "gain": 2292
  },
  {
   "id": "t-stickman-video-director",
   "type": "skill",
   "topics": [
    "learning",
    "video"
   ],
   "repo": "doorlessai/stickman-video-director",
   "llms": [
    "Claude",
    "Codex"
   ],
   "cmd": "",
   "url": "https://github.com/doorlessai/stickman-video-director",
   "fr": {
    "desc": "Transforme un texte en vidéo animée de bonshommes allumettes.",
    "name": "Stickman Video Director"
   },
   "en": {
    "desc": "Turns a script into an animated stickman video.",
    "name": "Stickman Video Director"
   },
   "stars": 15449,
   "trendOnly": true,
   "trend": 42,
   "gain": 2244
  },
  {
   "id": "t-unslop",
   "type": "skill",
   "topics": [
    "web-design"
   ],
   "repo": "heydamir/unslop",
   "llms": [
    "Claude"
   ],
   "cmd": "",
   "url": "https://github.com/heydamir/unslop",
   "fr": {
    "desc": "Redonne du style à une interface trop générique.",
    "when": "",
    "setup": "",
    "lic": "CC-BY-4.0",
    "name": "Unslop"
   },
   "en": {
    "desc": "Gives style back to an interface that looks generic.",
    "when": "",
    "setup": "",
    "lic": "CC-BY-4.0",
    "name": "Unslop"
   },
   "stars": 35204,
   "trendOnly": true,
   "trend": 43,
   "gain": 2230
  },
  {
   "id": "t-craft-anything",
   "type": "skill",
   "topics": [
    "coding"
   ],
   "repo": "storytold/craft-anything",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/storytold/craft-anything",
   "fr": {
    "desc": "Explique comment un logiciel marche, puis aide à créer le tien.",
    "when": "",
    "setup": "",
    "lic": "Apache-2.0",
    "name": "Craft Anything"
   },
   "en": {
    "desc": "Explains how software works, then helps you craft your own.",
    "when": "",
    "setup": "",
    "lic": "Apache-2.0",
    "name": "Craft Anything"
   },
   "stars": 57169,
   "trendOnly": true,
   "trend": 44,
   "gain": 2189
  },
  {
   "id": "t-humanizer",
   "type": "skill",
   "topics": [
    "marketing",
    "sales",
    "writing"
   ],
   "repo": "blader/humanizer",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/blader/humanizer",
   "fr": {
    "desc": "Retire d'un texte les tournures typiques de l'IA.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "Humanizer"
   },
   "en": {
    "desc": "Removes typical AI phrasing from text.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "Humanizer"
   },
   "stars": 85726,
   "trendOnly": true,
   "trend": 45,
   "gain": 2157
  },
  {
   "id": "t-anarlog",
   "type": "app",
   "topics": [
    "sales",
    "productivity",
    "project-management"
   ],
   "repo": "fastrepl/anarlog",
   "llms": [
    "Local"
   ],
   "cmd": "",
   "url": "https://github.com/fastrepl/anarlog",
   "fr": {
    "desc": "Prend des notes de réunion, sans robot dans l'appel.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "Anarlog"
   },
   "en": {
    "desc": "Takes meeting notes, with no bot in the call.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "Anarlog"
   },
   "stars": 15335,
   "trendOnly": true,
   "trend": 46,
   "gain": 2130
  },
  {
   "id": "t-zword",
   "type": "app",
   "topics": [
    "coding"
   ],
   "repo": "sai2fast/zword",
   "llms": [],
   "cmd": "",
   "url": "https://github.com/sai2fast/zword",
   "fr": {
    "desc": "Aide l'IA à comprendre un programme sans son code source.",
    "name": "zword"
   },
   "en": {
    "desc": "Helps the AI understand a program without its source code.",
    "name": "zword"
   },
   "stars": 7238,
   "trendOnly": true,
   "trend": 47,
   "gain": 2061
  },
  {
   "id": "t-magpie",
   "type": "app",
   "topics": [
    "coding"
   ],
   "repo": "yetone/magpie",
   "llms": [
    "Claude",
    "ChatGPT"
   ],
   "cmd": "",
   "url": "https://github.com/yetone/magpie",
   "fr": {
    "desc": "Regroupe tes abonnements IA et les relie à tes agents.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "Magpie"
   },
   "en": {
    "desc": "Pools your AI plans and links them to your agents.",
    "when": "",
    "setup": "",
    "lic": "MIT",
    "name": "Magpie"
   },
   "stars": 53354,
   "trendOnly": true,
   "trend": 48,
   "gain": 2028
  }
 ],
 "concepts": [
  {
   "id": "skill",
   "brick": 1,
   "fr": {
    "one": "Skill",
    "many": "Skills",
    "what": "Une recette que l'IA suit.",
    "when": "Tu répètes la même méthode plus de deux fois.",
    "avoid": "La règle ne doit jamais être oubliée : prends un Hook.",
    "ex": "Project Brain pose une question à la fois, puis dessine ton plan.",
    "who": "L'IA, avec ta recette",
    "memory": "La conversation",
    "repeat": "Les instructions",
    "scale": "Une tâche",
    "need": "Réutiliser ma méthode",
    "page": "skill-claude/"
   },
   "en": {
    "one": "Skill",
    "many": "Skills",
    "what": "A recipe the AI follows.",
    "when": "You repeat the same method more than twice.",
    "avoid": "The rule must never be skipped: use a Hook.",
    "ex": "Project Brain asks one question at a time, then draws your plan.",
    "who": "The AI, with your recipe",
    "memory": "The conversation",
    "repeat": "The instructions",
    "scale": "One task",
    "need": "Reuse my method",
    "page": "en/what-is-a-claude-skill/"
   }
  },
  {
   "id": "plugin",
   "brick": 1,
   "fr": {
    "one": "Plugin",
    "many": "Plugins",
    "what": "Un paquet qui installe plusieurs briques d'un coup.",
    "when": "Tu veux équiper l'IA pour un domaine complet.",
    "avoid": "Une seule recette suffit : prends un Skill.",
    "ex": "Figma ajoute la connexion et les recettes en une commande.",
    "who": "Toi, en l'activant",
    "memory": "Celle de ses briques",
    "repeat": "Tout le paquet",
    "scale": "Un domaine",
    "need": "Équiper l'IA pour un domaine",
    "page": "plugin-claude/"
   },
   "en": {
    "one": "Plugin",
    "many": "Plugins",
    "what": "A bundle that installs several blocks at once.",
    "when": "You want to equip the AI for a whole domain.",
    "avoid": "One recipe is enough: use a Skill.",
    "ex": "Figma adds the connection and the recipes in one command.",
    "who": "You, by enabling it",
    "memory": "That of its blocks",
    "repeat": "The whole bundle",
    "scale": "One domain",
    "need": "Equip the AI for a field",
    "page": "en/claude-plugins/"
   }
  },
  {
   "id": "subagent",
   "brick": 1,
   "fr": {
    "one": "Subagent",
    "many": "Subagents",
    "what": "Un assistant à qui l'IA délègue une petite tâche.",
    "when": "Une recherche longue encombrerait ta conversation.",
    "avoid": "L'ordre des étapes doit être garanti : prends un Workflow.",
    "ex": "Un chercheur lit la documentation pendant que l'agent principal code.",
    "who": "L'IA principale",
    "memory": "À part ; seul un résumé revient",
    "repeat": "Le rôle",
    "scale": "Quelques tâches",
    "need": "Déléguer une recherche longue",
    "page": "subagent-claude/"
   },
   "en": {
    "one": "Subagent",
    "many": "Subagents",
    "what": "A helper the AI delegates a small task to.",
    "when": "A long search would clutter your conversation.",
    "avoid": "Step order must be guaranteed: use a Workflow.",
    "ex": "A researcher reads the docs while the main agent codes.",
    "who": "The main AI",
    "memory": "Separate; only a summary returns",
    "repeat": "The role",
    "scale": "A few tasks",
    "need": "Hand off a long search",
    "page": "en/claude-subagents/"
   }
  },
  {
   "id": "team",
   "brick": 1,
   "fr": {
    "one": "Agent Team",
    "many": "Agent Teams",
    "what": "Plusieurs agents qui se partagent un gros projet.",
    "when": "Le projet demande plusieurs métiers en même temps.",
    "avoid": "Tu modifies un petit fichier : un Skill va plus vite.",
    "ex": "Un agent vérifie le style, un autre le cahier des charges.",
    "who": "L'agent chef",
    "memory": "Une liste de tâches partagée",
    "repeat": "Les rôles de l'équipe",
    "scale": "Un gros projet",
    "need": "Mener un gros projet à plusieurs",
    "page": "agent-team-claude/"
   },
   "en": {
    "one": "Agent Team",
    "many": "Agent Teams",
    "what": "Several agents sharing a big project.",
    "when": "The project needs several roles at once.",
    "avoid": "You edit one small file: a Skill is faster.",
    "ex": "One agent checks style, another checks the spec.",
    "who": "The lead agent",
    "memory": "A shared task list",
    "repeat": "The team roles",
    "scale": "A big project",
    "need": "Run a big project with a team",
    "page": "en/claude-agent-teams/"
   }
  },
  {
   "id": "workflow",
   "brick": 1,
   "fr": {
    "one": "Workflow",
    "many": "Workflows",
    "what": "Une suite d'étapes dans un ordre fixe.",
    "when": "Tu traites beaucoup d'éléments de la même façon.",
    "avoid": "Ton idée est encore floue : commence par un Skill.",
    "ex": "Un script lit 40 fiches, les vérifie et écrit un seul rapport.",
    "who": "Le script",
    "memory": "Les variables du script",
    "repeat": "Toute la suite d'étapes",
    "scale": "Jusqu'à des centaines d'agents",
    "need": "Traiter beaucoup d'éléments pareils",
    "page": "workflow-ia/"
   },
   "en": {
    "one": "Workflow",
    "many": "Workflows",
    "what": "A series of steps in a fixed order.",
    "when": "You process many items the same way.",
    "avoid": "Your idea is still blurry: start with a Skill.",
    "ex": "A script reads 40 files, checks them and writes one report.",
    "who": "The script",
    "memory": "Script variables",
    "repeat": "The whole sequence",
    "scale": "Up to hundreds of agents",
    "need": "Process many similar items",
    "page": "en/claude-workflows/"
   }
  },
  {
   "id": "hook",
   "brick": 1,
   "fr": {
    "one": "Hook",
    "many": "Hooks",
    "what": "Un contrôle automatique que l'IA ne peut pas sauter.",
    "when": "Tu veux bloquer une erreur à chaque fois.",
    "avoid": "Tu veux guider un style : prends un Skill.",
    "ex": "Un hook refuse d'enregistrer si un test échoue.",
    "who": "Le système",
    "memory": "Hors de la conversation",
    "repeat": "La règle",
    "scale": "Chaque geste",
    "need": "Bloquer une erreur à chaque fois",
    "page": "claude-code-hooks/"
   },
   "en": {
    "one": "Hook",
    "many": "Hooks",
    "what": "An automatic check the AI cannot skip.",
    "when": "You want to block a mistake every time.",
    "avoid": "You want to guide a style: use a Skill.",
    "ex": "A hook refuses to save if a test fails.",
    "who": "The system",
    "memory": "Outside the conversation",
    "repeat": "The rule",
    "scale": "Every action",
    "need": "Block a mistake every time",
    "page": "en/claude-code-hooks/"
   }
  },
  {
   "id": "automation",
   "brick": 1,
   "fr": {
    "one": "Automation",
    "many": "Automations",
    "what": "Une tâche qui démarre toute seule.",
    "when": "Tu fais la même chose chaque jour ou chaque semaine.",
    "avoid": "Tu ne l'as pas encore réussie à la main.",
    "ex": "Chaque matin à 7 h, un résumé de tes dossiers t'attend.",
    "who": "L'horloge ou un événement",
    "memory": "Un rapport enregistré",
    "repeat": "La consigne et l'horaire",
    "scale": "Chaque jour ou semaine",
    "need": "Lancer une tâche toute seule",
    "page": "automatisation-ia/"
   },
   "en": {
    "one": "Automation",
    "many": "Automations",
    "what": "A task that starts on its own.",
    "when": "You do the same thing every day or week.",
    "avoid": "You haven't done it by hand yet.",
    "ex": "Every morning at 7, a summary of your files is waiting.",
    "who": "The clock or an event",
    "memory": "A saved report",
    "repeat": "The prompt and schedule",
    "scale": "Every day or week",
    "need": "Run a task on its own",
    "page": "en/ai-automation/"
   }
  },
  {
   "id": "mcp",
   "brick": 1,
   "fr": {
    "one": "MCP",
    "many": "MCP",
    "what": "Une prise qui branche l'IA à une app.",
    "when": "L'IA doit lire ou modifier de vraies données.",
    "avoid": "Une simple commande fait déjà le travail.",
    "ex": "Avec la prise Notion, l'IA écrit directement dans tes pages.",
    "who": "L'IA, au besoin",
    "memory": "La réponse de l'app",
    "repeat": "La connexion",
    "scale": "Pendant ton travail",
    "need": "Brancher l'IA à mes apps",
    "page": "mcp-ia/"
   },
   "en": {
    "one": "MCP",
    "many": "MCP",
    "what": "A plug that connects the AI to an app.",
    "when": "The AI must read or change real data.",
    "avoid": "A simple command already does the job.",
    "ex": "With the Notion plug, the AI writes straight into your pages.",
    "who": "The AI, on demand",
    "memory": "The app's answer",
    "repeat": "The connection",
    "scale": "While you work",
    "need": "Connect the AI to my apps",
    "page": "en/what-is-an-mcp-server/"
   }
  },
  {
   "id": "app",
   "brick": 0,
   "fr": {
    "one": "App",
    "many": "Apps",
    "what": "Un programme que tu ouvres et utilises toi-même.",
    "when": "Tu veux un outil prêt, avec ou sans IA.",
    "avoid": "Tu veux que plusieurs briques travaillent ensemble : prends un Système.",
    "ex": "Notion range tes projets. Apify récupère des données du web.",
    "need": "Utiliser un outil déjà prêt",
    "page": "applications-ia/"
   },
   "en": {
    "one": "App",
    "many": "Apps",
    "what": "A program you open and use yourself.",
    "when": "You want a ready tool, with or without AI.",
    "avoid": "You want several blocks working together: use a System.",
    "ex": "Notion holds your projects. Apify collects web data.",
    "need": "Use a ready-made tool",
    "page": "en/ai-apps/"
   }
  },
  {
   "id": "system",
   "brick": 0,
   "fr": {
    "one": "Système",
    "many": "Systèmes",
    "what": "Plusieurs briques déjà assemblées qui travaillent ensemble.",
    "when": "Tu veux confier un processus complet à l'IA.",
    "avoid": "Tu débutes : essaie d'abord une seule brique.",
    "ex": "Hermes réunit un agent, sa mémoire et ses recettes.",
    "need": "Confier un processus complet",
    "page": "agents-ia/"
   },
   "en": {
    "one": "System",
    "many": "Systems",
    "what": "Several blocks already assembled to work together.",
    "when": "You want to hand a full process to the AI.",
    "avoid": "You are starting out: try one block first.",
    "ex": "Hermes combines an agent, its memory and its recipes.",
    "need": "Hand over a full process",
    "page": "en/ai-agent-systems/"
   }
  },
  {
   "id": "artifact",
   "brick": 0,
   "fr": {
    "one": "Artifact",
    "many": "Artifacts",
    "what": "Le résultat que l'IA fabrique pour toi.",
    "when": "Tu veux garder, montrer ou réutiliser une réponse.",
    "avoid": "Une réponse courte dans le chat suffit.",
    "ex": "Une page web, un plan visuel ou un tableau.",
    "need": "Garder ou montrer un résultat",
    "page": "artifact-claude/"
   },
   "en": {
    "one": "Artifact",
    "many": "Artifacts",
    "what": "The result the AI makes for you.",
    "when": "You want to keep, show or reuse an answer.",
    "avoid": "A short chat answer is enough.",
    "ex": "A web page, a visual plan or a table.",
    "need": "Keep or show a result",
    "page": "en/claude-artifacts/"
   }
  }
 ],
 "artifacts": [
  {
   "id": "art-brain",
   "skill": "project-brain",
   "open": "previews/vitrine-claude-skills_build_brain.html",
   "img": "previews/art-brain.webp",
   "fr": {
    "name": "Plan visuel de ce site",
    "desc": "Objectif, étapes et risques sur une page.",
    "prompt": "Crée un plan détaillé du projet avec project-brain (type build, 3 livrables)."
   },
   "en": {
    "name": "Visual plan of this site",
    "desc": "Goal, steps and risks on one page.",
    "prompt": "Create a detailed project plan with project-brain (build type, 3 deliverables)."
   }
  },
  {
   "id": "art-mvp",
   "skill": "anthropic-skills",
   "open": "previews/mockup-mvp.html",
   "img": "previews/art-mvp.webp",
   "fr": {
    "name": "Première maquette",
    "desc": "La version 1 du catalogue.",
    "prompt": "Conçois une maquette statique claire inspirée de someclaudeskills.com sans le thème Win3.1."
   },
   "en": {
    "name": "First mockup",
    "desc": "Version 1 of the catalogue.",
    "prompt": "Design a clear static mockup inspired by someclaudeskills.com without the Win3.1 theme."
   }
  }
 ],
 "topics": [
  {
   "id": "web-design",
   "base": "claude-code",
   "duties": [
    {
     "id": "fix-problems-on-the-site",
     "fr": "Régler les problèmes du site",
     "en": "Fix problems on the site",
     "needs": [
      {
       "score": 83,
       "fr": "Corriger ce que les tests ou les clients signalent",
       "en": "Fix what tests or customers report"
      },
      {
       "score": 77,
       "fr": "Tester le site après chaque changement",
       "en": "Test the site after each change"
      }
     ],
     "parts": [
      {
       "tool": "devtools",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Evidence Collector",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/testing/testing-evidence-collector.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "superpowers",
       "kind": "process",
       "name": "Systematic Debugging",
       "url": "https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Frontend Developer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-frontend-developer.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "playwright",
       "need": 1,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Test Automation Engineer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/testing/testing-test-automation-engineer.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "gstack",
       "need": 1,
       "fit": 3
      }
     ]
    },
    {
     "id": "build-and-code-the-pages",
     "fr": "Bâtir et programmer les pages",
     "en": "Build and code the pages",
     "needs": [
      {
       "score": 78,
       "fr": "Construire et entretenir le site",
       "en": "Build and maintain the site"
      },
      {
       "score": 70,
       "fr": "Mettre le site à jour",
       "en": "Update the site"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Frontend Developer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-frontend-developer.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "taste-frontend",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "context7",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "CMS Developer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-cms-developer.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "anthropic-skills",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Minimal Change Engineer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-minimal-change-engineer.md",
       "need": 1,
       "fit": 3
      }
     ]
    },
    {
     "id": "design-the-interface",
     "fr": "Concevoir l'interface",
     "en": "Design the interface",
     "needs": [
      {
       "score": 75,
       "fr": "Créer et retoucher les visuels du site",
       "en": "Create and revise the site's visuals"
      },
      {
       "score": 72,
       "fr": "Faire un prototype",
       "en": "Make a prototype"
      },
      {
       "score": 64,
       "fr": "Écrire les règles de style",
       "en": "Write the style rules"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "UI Designer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/design/design-ui-designer.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "impeccable",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "ui-ux",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "taste",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "design-plugin",
       "kind": "process",
       "name": "Design Critique",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/design/skills/design-critique/SKILL.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "open-design",
       "need": 1,
       "fit": 5
      },
      {
       "tool": "figma",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "design-plugin",
       "kind": "process",
       "name": "Design System",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/design/skills/design-system/SKILL.md",
       "need": 2,
       "fit": 5
      }
     ]
    },
    {
     "id": "understand-visitors",
     "fr": "Comprendre les visiteurs",
     "en": "Understand visitors",
     "needs": [
      {
       "score": 70,
       "fr": "Étudier les besoins et les avis des utilisateurs",
       "en": "Study users' needs and feedback"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "UX Researcher",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/design/design-ux-researcher.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "design-plugin",
       "kind": "process",
       "name": "User Research",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/design/skills/user-research/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "design-plugin",
       "kind": "process",
       "name": "Research Synthesis",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/design/skills/research-synthesis/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Persona Walkthrough Specialist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/design/design-persona-walkthrough.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Feedback Synthesizer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/product/product-feedback-synthesizer.md",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "plan-the-site",
     "fr": "Planifier le site",
     "en": "Plan the site",
     "needs": [
      {
       "score": 66,
       "fr": "Préparer la direction et l'échéancier",
       "en": "Prepare the direction and timeline"
      },
      {
       "score": 55,
       "fr": "Dessiner le plan du site et les gabarits",
       "en": "Draw the site map and templates"
      },
      {
       "score": 54,
       "fr": "Prévoir l'accessibilité, le budget et la performance",
       "en": "Plan for accessibility, budget and speed"
      }
     ],
     "parts": [
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Site Architecture",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/site-architecture/SKILL.md",
       "need": 1,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "UX Architect",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/design/design-ux-architect.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "figma",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "notion",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "design-plugin",
       "kind": "process",
       "name": "Accessibility Review",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/design/skills/accessibility-review/SKILL.md",
       "need": 2,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Accessibility Auditor",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/testing/testing-accessibility-auditor.md",
       "need": 2,
       "fit": 4
      }
     ]
    }
   ],
   "fr": {
    "name": "Web design",
    "phrase": "le web design",
    "slug": "outils-ia-web-design",
    "lead": "D'un site qui t'inspire à une page bien finie.",
    "page": "outils-ia-web-design/"
   },
   "en": {
    "name": "Web design",
    "phrase": "web design",
    "slug": "ai-tools-for-web-design",
    "lead": "From a site that inspires you to a polished page.",
    "page": "en/ai-tools-for-web-design/"
   },
   "job": {
    "code": "15-1255.00",
    "en": "Web and Digital Interface Designers",
    "fr": "designer web et d'interfaces",
    "software": [
     {
      "fr": "Figma",
      "en": "Figma",
      "share": 40
     },
     {
      "fr": "CSS",
      "en": "CSS",
      "share": 19
     },
     {
      "fr": "JavaScript",
      "en": "JavaScript",
      "share": 17
     },
     {
      "fr": "HTML",
      "en": "HTML",
      "share": 16
     }
    ]
   },
   "icon": {
    "hue": 255,
    "svg": "<path d=\"M224,56V96H32V56a8,8,0,0,1,8-8H216A8,8,0,0,1,224,56Z\" opacity=\"0.2\"/><path d=\"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V88H40V56Zm0,144H40V104H216v96Z\"/>"
   }
  },
  {
   "id": "marketing",
   "base": "claude-code",
   "duties": [
    {
     "id": "show-where-the-company-stands",
     "fr": "Montrer où en est l'entreprise",
     "en": "Show where the company stands",
     "needs": [
      {
       "score": 77,
       "fr": "Résumer les résultats en graphiques et en mots simples",
       "en": "Sum up results in charts and plain words"
      },
      {
       "score": 77,
       "fr": "Situer l'entreprise dans son marché",
       "en": "Place the company in its market"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Analytics Reporter",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/support/support-analytics-reporter.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "open-design",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "anthropic-skills",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Product Marketing",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/product-marketing/SKILL.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Marketing Plan",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/marketing-plan/SKILL.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Trend Researcher",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/product/product-trend-researcher.md",
       "need": 1,
       "fit": 3
      }
     ]
    },
    {
     "id": "understand-customers",
     "fr": "Comprendre les clients",
     "en": "Understand customers",
     "needs": [
      {
       "score": 74,
       "fr": "Étudier les opinions des consommateurs",
       "en": "Study what consumers think"
      },
      {
       "score": 72,
       "fr": "Analyser les habitudes d'achat et la demande",
       "en": "Analyze buying habits and demand"
      },
      {
       "score": 71,
       "fr": "Préparer un sondage ou trouver des données",
       "en": "Prepare a survey or find data"
      }
     ],
     "parts": [
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Customer Research",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/customer-research/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Feedback Synthesizer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/product/product-feedback-synthesizer.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agent-reach",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Marketing Psychology",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/marketing-psychology/SKILL.md",
       "need": 1,
       "fit": 3
      },
      {
       "tool": "apify",
       "need": 2,
       "fit": 3
      },
      {
       "tool": "firecrawl",
       "need": 2,
       "fit": 3
      }
     ]
    },
    {
     "id": "study-competitors",
     "fr": "Étudier les concurrents",
     "en": "Study competitors",
     "needs": [
      {
       "score": 66,
       "fr": "Comparer leurs prix, leurs ventes et leur marketing",
       "en": "Compare their prices, sales and marketing"
      }
     ],
     "parts": [
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Competitor Profiling",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/competitor-profiling/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Reverse Engineer Marketing",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/reverse-engineer-marketing/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "firecrawl",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "apify",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Trend Researcher",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/product/product-trend-researcher.md",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "advise-on-promotion-and-pricing",
     "fr": "Conseiller la promotion et les prix",
     "en": "Advise on promotion and pricing",
     "needs": [
      {
       "score": 61,
       "fr": "Conseiller la direction sur la promotion et les prix",
       "en": "Advise managers on promotion and pricing"
      }
     ],
     "parts": [
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Marketing Plan",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/marketing-plan/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Social Media Strategist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-social-media-strategist.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Pricing",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/pricing/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Content Creator",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-content-creator.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Launch",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/launch/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Growth Hacker",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-growth-hacker.md",
       "need": 0,
       "fit": 4
      }
     ]
    },
    {
     "id": "measure-what-works",
     "fr": "Mesurer ce qui fonctionne",
     "en": "Measure what works",
     "needs": [
      {
       "score": 59,
       "fr": "Mesurer l'effet des campagnes",
       "en": "Measure how well campaigns work"
      },
      {
       "score": 53,
       "fr": "Prévoir et suivre les tendances de vente",
       "en": "Forecast and track sales trends"
      }
     ],
     "parts": [
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Analytics",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/analytics/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Attribution",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/attribution/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Tracking & Measurement Specialist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/paid-media/paid-media-tracking-specialist.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "A/B Testing",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/ab-testing/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Paid Media Auditor",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/paid-media/paid-media-auditor.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Pipeline Analyst",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/sales/sales-pipeline-analyst.md",
       "need": 1,
       "fit": 3
      }
     ]
    }
   ],
   "fr": {
    "name": "Marketing",
    "phrase": "le marketing",
    "slug": "outils-ia-marketing",
    "lead": "De l'étude des concurrents à un calendrier rempli.",
    "page": "outils-ia-marketing/"
   },
   "en": {
    "name": "Marketing",
    "phrase": "marketing",
    "slug": "ai-tools-for-marketing",
    "lead": "From studying competitors to a full calendar.",
    "page": "en/ai-tools-for-marketing/"
   },
   "job": {
    "code": "13-1161.00",
    "en": "Market Research Analysts and Marketing Specialists",
    "fr": "spécialiste en marketing et études de marché",
    "software": [
     {
      "fr": "Excel",
      "en": "Excel",
      "share": 15
     },
     {
      "fr": "PowerPoint",
      "en": "PowerPoint",
      "share": 12
     },
     {
      "fr": "Salesforce",
      "en": "Salesforce",
      "share": 10
     },
     {
      "fr": "Canva",
      "en": "Canva",
      "share": 7
     }
    ]
   },
   "icon": {
    "hue": 25,
    "svg": "<path d=\"M240,120a40,40,0,0,1-40,40H160V80h40A40,40,0,0,1,240,120Z\" opacity=\"0.2\"/><path d=\"M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z\"/>"
   }
  },
  {
   "id": "sales",
   "base": "claude-code",
   "duties": [
    {
     "id": "follow-up-with-clients",
     "fr": "Suivre et aider les clients",
     "en": "Follow up with clients",
     "needs": [
      {
       "score": 85,
       "fr": "Aider le client après la vente",
       "en": "Help the client after the sale"
      },
      {
       "score": 84,
       "fr": "Répondre aux questions des clients",
       "en": "Answer customers' questions"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Account Strategist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/sales/sales-account-strategist.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "sales-plugin",
       "kind": "process",
       "name": "Customer Health",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/sales/skills/customer-health/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "sales-plugin",
       "kind": "process",
       "name": "Call Summary",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/sales/skills/call-summary/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "sales-plugin",
       "kind": "process",
       "name": "Inbox Sweep",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/sales/skills/inbox-sweep/SKILL.md",
       "need": 1,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Support Responder",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/support/support-support-responder.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "sales-plugin",
       "kind": "process",
       "name": "Call Prep",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/sales/skills/call-prep/SKILL.md",
       "need": 1,
       "fit": 3
      }
     ]
    },
    {
     "id": "write-the-proposal",
     "fr": "Rédiger la proposition",
     "en": "Write the proposal",
     "needs": [
      {
       "score": 84,
       "fr": "Monter une présentation ou une proposition de vente",
       "en": "Build a sales pitch or proposal"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Proposal Strategist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/sales/sales-proposal-strategist.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "sales-plugin",
       "kind": "process",
       "name": "Create An Asset",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/sales/skills/create-an-asset/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Sales Enablement",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/sales-enablement/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "open-design",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "anthropic-skills",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "find-clients",
     "fr": "Trouver des clients",
     "en": "Find clients",
     "needs": [
      {
       "score": 81,
       "fr": "Écrire ou parler à des clients potentiels",
       "en": "Contact potential clients"
      },
      {
       "score": 75,
       "fr": "Trouver des clients potentiels",
       "en": "Find potential clients"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Outbound Strategist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/sales/sales-outbound-strategist.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "sales-plugin",
       "kind": "process",
       "name": "Draft Outreach",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/sales/skills/draft-outreach/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Cold Email",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/cold-email/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Sales Outreach",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/sales-outreach.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Prospecting",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/prospecting/SKILL.md",
       "need": 1,
       "fit": 5
      },
      {
       "tool": "sales-plugin",
       "kind": "process",
       "name": "Account Research",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/sales/skills/account-research/SKILL.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "apify",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "sales-plugin",
       "kind": "process",
       "name": "Lead Triage",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/sales/skills/lead-triage/SKILL.md",
       "need": 1,
       "fit": 3
      },
      {
       "tool": "firecrawl",
       "need": 1,
       "fit": 2
      }
     ]
    },
    {
     "id": "negotiate-and-close",
     "fr": "Négocier et conclure",
     "en": "Negotiate and close",
     "needs": [
      {
       "score": 81,
       "fr": "Préparer l'entente qui conclut la vente",
       "en": "Prepare the agreement that closes the sale"
      },
      {
       "score": 80,
       "fr": "Négocier le prix et les conditions",
       "en": "Negotiate price and terms"
      }
     ],
     "parts": [
      {
       "tool": "sales-plugin",
       "kind": "process",
       "name": "Close Plan",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/sales/skills/close-plan/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Deal Strategist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/sales/sales-deal-strategist.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "sales-plugin",
       "kind": "process",
       "name": "Handle Objection",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/sales/skills/handle-objection/SKILL.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "sales-plugin",
       "kind": "process",
       "name": "Deal Advance Gap",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/sales/skills/deal-advance-gap/SKILL.md",
       "need": 1,
       "fit": 3
      },
      {
       "tool": "sales-plugin",
       "kind": "process",
       "name": "Deal Review",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/sales/skills/deal-review/SKILL.md",
       "need": 1,
       "fit": 3
      }
     ]
    },
    {
     "id": "keep-records-up-to-date",
     "fr": "Tenir les dossiers à jour",
     "en": "Keep records up to date",
     "needs": [
      {
       "score": 76,
       "fr": "Tenir les dossiers clients dans un logiciel",
       "en": "Keep customer records in a system"
      }
     ],
     "parts": [
      {
       "tool": "sales-plugin",
       "kind": "process",
       "name": "Log Activity",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/sales/skills/log-activity/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "sales-plugin",
       "kind": "process",
       "name": "Update Opportunity",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/sales/skills/update-opportunity/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "sales-plugin",
       "kind": "process",
       "name": "CRM Hygiene Check",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/sales/skills/crm-hygiene-check/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "notion",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "n8n",
       "need": 0,
       "fit": 3
      }
     ]
    }
   ],
   "fr": {
    "name": "Vente",
    "phrase": "la vente",
    "slug": "outils-ia-vente",
    "lead": "D'une liste de clients possibles à une offre envoyée.",
    "page": "outils-ia-vente/"
   },
   "en": {
    "name": "Sales",
    "phrase": "sales",
    "slug": "ai-tools-for-sales",
    "lead": "From a list of possible clients to an offer sent.",
    "page": "en/ai-tools-for-sales/"
   },
   "job": {
    "code": "41-3091.00",
    "en": "Sales Representatives of Services",
    "fr": "représentant aux ventes de services",
    "software": [
     {
      "fr": "Microsoft Office",
      "en": "Microsoft Office",
      "share": 9
     },
     {
      "fr": "Excel",
      "en": "Excel",
      "share": 7
     },
     {
      "fr": "Salesforce",
      "en": "Salesforce",
      "share": 7
     }
    ]
   },
   "icon": {
    "hue": 145,
    "svg": "<path d=\"M200,152l-40,40L96,176,40,136,72.68,70.63,128,56l55.32,14.63L183.6,72H144L98.34,116.29a8,8,0,0,0,1.38,12.42C117.23,139.9,141,139.13,160,120Z\" opacity=\"0.2\"/><path d=\"M254.3,107.91,228.78,56.85a16,16,0,0,0-21.47-7.15L182.44,62.13,130.05,48.27a8.14,8.14,0,0,0-4.1,0L73.56,62.13,48.69,49.7a16,16,0,0,0-21.47,7.15L1.7,107.9a16,16,0,0,0,7.15,21.47l27,13.51,55.49,39.63a8.06,8.06,0,0,0,2.71,1.25l64,16a8,8,0,0,0,7.6-2.1l55.07-55.08,26.42-13.21a16,16,0,0,0,7.15-21.46Zm-54.89,33.37L165,113.72a8,8,0,0,0-10.68.61C136.51,132.27,116.66,130,104,122L147.24,80h31.81l27.21,54.41ZM41.53,64,62,74.22,36.43,125.27,16,115.06Zm116,119.13L99.42,168.61l-49.2-35.14,28-56L128,64.28l9.8,2.59-45,43.68-.08.09a16,16,0,0,0,2.72,24.81c20.56,13.13,45.37,11,64.91-5L188,152.66Zm62-57.87-25.52-51L214.47,64,240,115.06Zm-87.75,92.67a8,8,0,0,1-7.75,6.06,8.13,8.13,0,0,1-1.95-.24L80.41,213.33a7.89,7.89,0,0,1-2.71-1.25L51.35,193.26a8,8,0,0,1,9.3-13l25.11,17.94L126,208.24A8,8,0,0,1,131.82,217.94Z\"/>"
   }
  },
  {
   "id": "finance",
   "base": "claude-code",
   "duties": [
    {
     "id": "check-and-pay",
     "fr": "Vérifier et payer",
     "en": "Check and pay",
     "needs": [
      {
       "score": 90,
       "fr": "Vérifier que les registres sont exacts",
       "en": "Check that records are accurate"
      },
      {
       "score": 89,
       "fr": "Traiter les factures à payer",
       "en": "Process invoices for payment"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Bookkeeper & Controller",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/finance/finance-bookkeeper-controller.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "finance-plugin",
       "kind": "process",
       "name": "Audit Support",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/finance/skills/audit-support/SKILL.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Accounts Payable Agent",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/accounts-payable-agent.md",
       "need": 1,
       "fit": 5
      },
      {
       "tool": "markitdown",
       "need": 1,
       "fit": 2
      },
      {
       "tool": "n8n",
       "need": 1,
       "fit": 3
      }
     ]
    },
    {
     "id": "reconcile-the-accounts",
     "fr": "Rapprocher les comptes",
     "en": "Reconcile the accounts",
     "needs": [
      {
       "score": 87,
       "fr": "Trouver et corriger les écarts entre les comptes",
       "en": "Find and fix differences between accounts"
      },
      {
       "score": 82,
       "fr": "Préparer les écritures de régularisation",
       "en": "Prepare adjusting entries"
      }
     ],
     "parts": [
      {
       "tool": "finance-plugin",
       "kind": "process",
       "name": "Reconciliation",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/finance/skills/reconciliation/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Bookkeeper & Controller",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/finance/finance-bookkeeper-controller.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "finance-plugin",
       "kind": "process",
       "name": "Journal Entry",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/finance/skills/journal-entry/SKILL.md",
       "need": 1,
       "fit": 5
      },
      {
       "tool": "finance-plugin",
       "kind": "process",
       "name": "Close Management",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/finance/skills/close-management/SKILL.md",
       "need": 1,
       "fit": 3
      }
     ]
    },
    {
     "id": "prepare-taxes",
     "fr": "Préparer les impôts",
     "en": "Prepare taxes",
     "needs": [
      {
       "score": 82,
       "fr": "Calculer les impôts et préparer les déclarations",
       "en": "Calculate taxes and prepare returns"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Tax Strategist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/finance/finance-tax-strategist.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Bookkeeper & Controller",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/finance/finance-bookkeeper-controller.md",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "markitdown",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "anything-llm",
       "need": 0,
       "fit": 2
      }
     ]
    },
    {
     "id": "prepare-financial-statements",
     "fr": "Préparer les états financiers",
     "en": "Prepare financial statements",
     "needs": [
      {
       "score": 77,
       "fr": "Préparer et analyser les états financiers",
       "en": "Prepare and analyze financial statements"
      },
      {
       "score": 73,
       "fr": "Présenter les finances à la direction",
       "en": "Report the finances to management"
      }
     ],
     "parts": [
      {
       "tool": "finance-plugin",
       "kind": "process",
       "name": "Financial Statements",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/finance/skills/financial-statements/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Financial Analyst",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/finance/finance-financial-analyst.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "anthropic-skills",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Executive Summary Generator",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/support/support-executive-summary-generator.md",
       "need": 1,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Chief Financial Officer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/chief-financial-officer.md",
       "need": 1,
       "fit": 4
      }
     ]
    },
    {
     "id": "budget-and-forecast",
     "fr": "Faire le budget et les prévisions",
     "en": "Budget and forecast",
     "needs": [
      {
       "score": 66,
       "fr": "Comparer le budget aux coûts réels",
       "en": "Compare the budget with actual costs"
      },
      {
       "score": 66,
       "fr": "Prévoir les revenus et les dépenses",
       "en": "Forecast revenue and expenses"
      }
     ],
     "parts": [
      {
       "tool": "finance-plugin",
       "kind": "process",
       "name": "Variance Analysis",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/finance/skills/variance-analysis/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Finance Tracker",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/support/support-finance-tracker.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "FP&A Analyst",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/finance/finance-fpa-analyst.md",
       "need": 1,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Financial Analyst",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/finance/finance-financial-analyst.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "anthropic-skills",
       "need": 1,
       "fit": 2
      }
     ]
    }
   ],
   "fr": {
    "name": "Finance",
    "phrase": "la finance",
    "slug": "outils-ia-finance",
    "lead": "De relevés en vrac à un budget clair. Fais valider les chiffres importants par un professionnel.",
    "page": "outils-ia-finance/"
   },
   "en": {
    "name": "Finance",
    "phrase": "finance",
    "slug": "ai-tools-for-finance",
    "lead": "From messy statements to a clear budget. Have a professional check the numbers that matter.",
    "page": "en/ai-tools-for-finance/"
   },
   "job": {
    "code": "13-2011.00",
    "en": "Accountants and Auditors",
    "fr": "comptable ou auditeur",
    "software": [
     {
      "fr": "Excel",
      "en": "Excel",
      "share": 29
     },
     {
      "fr": "Microsoft Office",
      "en": "Microsoft Office",
      "share": 16
     },
     {
      "fr": "logiciel comptable",
      "en": "accounting software",
      "share": 13
     },
     {
      "fr": "QuickBooks",
      "en": "QuickBooks",
      "share": 8
     }
    ]
   },
   "icon": {
    "hue": 95,
    "svg": "<path d=\"M240,132c0,19.88-35.82,36-80,36-19.6,0-37.56-3.17-51.47-8.44h0C146.76,156.85,176,142,176,124V96.72h0C212.52,100.06,240,114.58,240,132ZM176,84c0-19.88-35.82-36-80-36S16,64.12,16,84s35.82,36,80,36S176,103.88,176,84Z\" opacity=\"0.2\"/><path d=\"M184,89.57V84c0-25.08-37.83-44-88-44S8,58.92,8,84v40c0,20.89,26.25,37.49,64,42.46V172c0,25.08,37.83,44,88,44s88-18.92,88-44V132C248,111.3,222.58,94.68,184,89.57ZM232,132c0,13.22-30.79,28-72,28-3.73,0-7.43-.13-11.08-.37C170.49,151.77,184,139,184,124V105.74C213.87,110.19,232,122.27,232,132ZM72,150.25V126.46A183.74,183.74,0,0,0,96,128a183.74,183.74,0,0,0,24-1.54v23.79A163,163,0,0,1,96,152,163,163,0,0,1,72,150.25Zm96-40.32V124c0,8.39-12.41,17.4-32,22.87V123.5C148.91,120.37,159.84,115.71,168,109.93ZM96,56c41.21,0,72,14.78,72,28s-30.79,28-72,28S24,97.22,24,84,54.79,56,96,56ZM24,124V109.93c8.16,5.78,19.09,10.44,32,13.57v23.37C36.41,141.4,24,132.39,24,124Zm64,48v-4.17c2.63.1,5.29.17,8,.17,3.88,0,7.67-.13,11.39-.35A121.92,121.92,0,0,0,120,171.41v23.46C100.41,189.4,88,180.39,88,172Zm48,26.25V174.4a179.48,179.48,0,0,0,24,1.6,183.74,183.74,0,0,0,24-1.54v23.79a165.45,165.45,0,0,1-48,0Zm64-3.38V171.5c12.91-3.13,23.84-7.79,32-13.57V172C232,180.39,219.59,189.4,200,194.87Z\"/>"
   }
  },
  {
   "id": "learning",
   "base": "claude-code",
   "duties": [
    {
     "id": "explain-in-several-ways",
     "fr": "Expliquer de plusieurs façons",
     "en": "Explain in several ways",
     "needs": [
      {
       "score": 91,
       "fr": "Présenter la matière de façons variées",
       "en": "Present the material in varied ways"
      }
     ],
     "parts": [
      {
       "tool": "gemini-notebook",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "hyperframes",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "voicestudio",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "archify",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "i-have-adhd",
       "need": 0,
       "fit": 2
      }
     ]
    },
    {
     "id": "create-the-course-material",
     "fr": "Créer le matériel de cours",
     "en": "Create the course material",
     "needs": [
      {
       "score": 91,
       "fr": "Créer des guides et du matériel de cours",
       "en": "Create guides and course material"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Corporate Training Designer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/corporate-training-designer.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Technical Writer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-technical-writer.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "anthropic-skills",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "gemini-notebook",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "obsidian",
       "need": 0,
       "fit": 2
      }
     ]
    },
    {
     "id": "find-what-to-learn",
     "fr": "Trouver quoi apprendre",
     "en": "Find what to learn",
     "needs": [
      {
       "score": 86,
       "fr": "Évaluer les besoins de formation",
       "en": "Assess learning needs"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Corporate Training Designer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/corporate-training-designer.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Personal Growth Mentor",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/personal-growth-mentor.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "matt-skills",
       "need": 0,
       "fit": 2
      }
     ]
    },
    {
     "id": "track-progress",
     "fr": "Suivre les progrès",
     "en": "Track progress",
     "needs": [
      {
       "score": 85,
       "fr": "Suivre et évaluer l'apprentissage",
       "en": "Track and evaluate learning"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Personal Growth Mentor",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/personal-growth-mentor.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "productivity-plugin",
       "kind": "process",
       "name": "Memory Management",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/productivity/skills/memory-management/SKILL.md",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "basic-memory",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "notion",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "obsidian",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "keep-up-to-date",
     "fr": "Rester à jour",
     "en": "Keep up to date",
     "needs": [
      {
       "score": 68,
       "fr": "Lire pour suivre son domaine",
       "en": "Read to keep up with your field"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Research Synthesist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/research/research-synthesist.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agent-reach",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "firecrawl",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "gemini-notebook",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "ZK Steward",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/zk-steward.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "whisper",
       "need": 0,
       "fit": 2
      }
     ]
    }
   ],
   "fr": {
    "name": "Apprentissage",
    "phrase": "apprendre",
    "slug": "outils-ia-apprendre",
    "lead": "D'une question à une idée que tu retiens.",
    "page": "outils-ia-apprendre/"
   },
   "en": {
    "name": "Learning",
    "phrase": "learning",
    "slug": "ai-tools-for-learning",
    "lead": "From a question to an idea you remember.",
    "page": "en/ai-tools-for-learning/"
   },
   "job": {
    "code": "13-1151.00",
    "en": "Training and Development Specialists",
    "fr": "spécialiste en formation",
    "software": [
     {
      "fr": "Microsoft Office",
      "en": "Microsoft Office",
      "share": 19
     },
     {
      "fr": "Excel",
      "en": "Excel",
      "share": 16
     },
     {
      "fr": "LMS",
      "en": "LMS",
      "share": 16
     },
     {
      "fr": "PowerPoint",
      "en": "PowerPoint",
      "share": 16
     }
    ]
   },
   "icon": {
    "hue": 285,
    "svg": "<path d=\"M216,113.07v53.22a8,8,0,0,1-2,5.31c-11.3,12.59-38.9,36.4-86,36.4s-74.68-23.81-86-36.4a8,8,0,0,1-2-5.31V113.07L128,160Z\" opacity=\"0.2\"/><path d=\"M251.76,88.94l-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V240a8,8,0,0,0,16,0V199.51a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12ZM128,200c-43.27,0-68.72-21.14-80-33.71V126.4l76.24,40.66a8,8,0,0,0,7.52,0L176,143.47v46.34C163.4,195.69,147.52,200,128,200Zm80-33.75a97.83,97.83,0,0,1-16,14.25V134.93l16-8.53ZM188,118.94l-.22-.13-56-29.87a8,8,0,0,0-7.52,14.12L171,128l-43,22.93L25,96,128,41.07,231,96Z\"/>"
   }
  },
  {
   "id": "business",
   "base": "claude-code",
   "duties": [
    {
     "id": "track-results",
     "fr": "Suivre les résultats",
     "en": "Track results",
     "needs": [
      {
       "score": 80,
       "fr": "Lire les chiffres pour mesurer les progrès",
       "en": "Read the numbers to measure progress"
      },
      {
       "score": 73,
       "fr": "Gérer le budget",
       "en": "Manage the budget"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Analytics Reporter",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/support/support-analytics-reporter.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Chief Financial Officer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/chief-financial-officer.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Operations Manager",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/operations-manager.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "anthropic-skills",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Finance Tracker",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/support/support-finance-tracker.md",
       "need": 1,
       "fit": 5
      }
     ]
    },
    {
     "id": "run-the-daily-work",
     "fr": "Organiser les activités",
     "en": "Run the daily work",
     "needs": [
      {
       "score": 79,
       "fr": "Coordonner la production, les prix et les ventes",
       "en": "Coordinate production, pricing and sales"
      },
      {
       "score": 75,
       "fr": "Répartir les tâches et les horaires",
       "en": "Assign tasks and schedules"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Operations Manager",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/operations-manager.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Chief of Staff",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/specialized-chief-of-staff.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Studio Operations",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/project-management/project-management-studio-operations.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "activepieces",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "notion",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "paperclip",
       "need": 1,
       "fit": 3
      }
     ]
    },
    {
     "id": "set-the-prices",
     "fr": "Fixer les prix",
     "en": "Set the prices",
     "needs": [
      {
       "score": 75,
       "fr": "Fixer les prix selon la demande",
       "en": "Set prices based on demand"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Pricing Analyst",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/specialized-pricing-analyst.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Pricing",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/pricing/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Offers",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/offers/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "firecrawl",
       "need": 0,
       "fit": 2
      }
     ]
    },
    {
     "id": "set-the-strategy",
     "fr": "Définir la stratégie",
     "en": "Set the strategy",
     "needs": [
      {
       "score": 69,
       "fr": "Fixer les objectifs et les façons de faire",
       "en": "Set goals and ways of working"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Business Strategist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/business-strategist.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Executive Summary Generator",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/support/support-executive-summary-generator.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "matt-skills",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Chief of Staff",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/specialized-chief-of-staff.md",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "launch-and-promote",
     "fr": "Lancer et promouvoir",
     "en": "Launch and promote",
     "needs": [
      {
       "score": 64,
       "fr": "Préparer la publicité et les promotions",
       "en": "Prepare advertising and promotions"
      }
     ],
     "parts": [
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Launch",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/launch/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Marketing Plan",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/marketing-plan/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Offers",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/offers/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Growth Hacker",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-growth-hacker.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "taste-frontend",
       "need": 0,
       "fit": 2
      }
     ]
    }
   ],
   "fr": {
    "name": "Business",
    "phrase": "le business",
    "slug": "outils-ia-business",
    "lead": "D'une idée d'offre à tes premiers contacts.",
    "page": "outils-ia-business/"
   },
   "en": {
    "name": "Business",
    "phrase": "business",
    "slug": "ai-tools-for-business",
    "lead": "From an idea for an offer to your first contacts.",
    "page": "en/ai-tools-for-business/"
   },
   "job": {
    "code": "11-1021.00",
    "en": "General and Operations Managers",
    "fr": "directeur général ou des opérations",
    "software": [
     {
      "fr": "Microsoft Office",
      "en": "Microsoft Office",
      "share": 11
     },
     {
      "fr": "Excel",
      "en": "Excel",
      "share": 11
     },
     {
      "fr": "PowerPoint",
      "en": "PowerPoint",
      "share": 6
     }
    ]
   },
   "icon": {
    "hue": 235,
    "svg": "<path d=\"M224,118.31V200a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V118.31h0A191.14,191.14,0,0,0,128,144,191.08,191.08,0,0,0,224,118.31Z\" opacity=\"0.2\"/><path d=\"M104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112ZM232,72V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V72A16,16,0,0,1,40,56H80V48a24,24,0,0,1,24-24h48a24,24,0,0,1,24,24v8h40A16,16,0,0,1,232,72ZM96,56h64V48a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8ZM40,72v41.62A184.07,184.07,0,0,0,128,136a184,184,0,0,0,88-22.39V72ZM216,200V131.63A200.25,200.25,0,0,1,128,152a200.19,200.19,0,0,1-88-20.36V200H216Z\"/>"
   }
  },
  {
   "id": "seo",
   "base": "claude-code",
   "duties": [
    {
     "id": "optimize-the-pages",
     "fr": "Optimiser les pages",
     "en": "Optimize the pages",
     "needs": [
      {
       "score": 88,
       "fr": "Adapter les textes et les images pour bien se classer",
       "en": "Adapt text and images to rank well"
      },
      {
       "score": 82,
       "fr": "Structurer le site pour les moteurs de recherche",
       "en": "Structure the site for search engines"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "SEO Specialist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-seo-specialist.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "claude-seo",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "SEO Audit",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/seo-audit/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "AI SEO",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/ai-seo/SKILL.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "AI Citation Strategist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-ai-citation-strategist.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Schema",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/schema/SKILL.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Site Architecture",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/site-architecture/SKILL.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "devtools",
       "need": 1,
       "fit": 2
      }
     ]
    },
    {
     "id": "measure-traffic",
     "fr": "Mesurer le trafic",
     "en": "Measure traffic",
     "needs": [
      {
       "score": 88,
       "fr": "Analyser le trafic, les ventes et les coûts",
       "en": "Analyze traffic, sales and costs"
      },
      {
       "score": 79,
       "fr": "Installer ou améliorer le suivi des visiteurs",
       "en": "Set up or improve visitor tracking"
      }
     ],
     "parts": [
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Analytics",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/analytics/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Analytics Reporter",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/support/support-analytics-reporter.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Attribution",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/attribution/SKILL.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Conversion Tracking",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/conversion-tracking/SKILL.md",
       "need": 1,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Tracking & Measurement Specialist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/paid-media/paid-media-tracking-specialist.md",
       "need": 1,
       "fit": 5
      }
     ]
    },
    {
     "id": "choose-the-keywords",
     "fr": "Choisir les mots-clés",
     "en": "Choose the keywords",
     "needs": [
      {
       "score": 82,
       "fr": "Décider où placer les mots-clés et le contenu",
       "en": "Decide where keywords and content go"
      },
      {
       "score": 77,
       "fr": "Comprendre ce que les gens cherchent",
       "en": "Understand what people search for"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "SEO Specialist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-seo-specialist.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "claude-seo",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Search Query Analyst",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/paid-media/paid-media-search-query-analyst.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "apify",
       "need": 1,
       "fit": 3
      },
      {
       "tool": "firecrawl",
       "need": 1,
       "fit": 2
      }
     ]
    },
    {
     "id": "plan-the-content",
     "fr": "Planifier le contenu",
     "en": "Plan the content",
     "needs": [
      {
       "score": 79,
       "fr": "Créer une stratégie de contenu",
       "en": "Create a content strategy"
      }
     ],
     "parts": [
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Content Strategy",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/content-strategy/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Content Creator",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-content-creator.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Programmatic SEO",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/programmatic-seo/SKILL.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "claude-seo",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "earn-links",
     "fr": "Obtenir des liens",
     "en": "Earn links",
     "needs": [
      {
       "score": 62,
       "fr": "Placer des liens avec des sites partenaires",
       "en": "Place links with partner sites"
      }
     ],
     "parts": [
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Link Building",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/link-building/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Public Relations",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/public-relations/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Directory Submissions",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/directory-submissions/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "PR & Communications Manager",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-pr-communications-manager.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "SEO Specialist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-seo-specialist.md",
       "need": 0,
       "fit": 3
      }
     ]
    }
   ],
   "fr": {
    "name": "SEO",
    "phrase": "le SEO",
    "slug": "outils-ia-seo",
    "lead": "D'une recherche Google à une page plus facile à trouver.",
    "page": "outils-ia-seo/"
   },
   "en": {
    "name": "SEO",
    "phrase": "SEO",
    "slug": "ai-tools-for-seo",
    "lead": "From a Google search to a page that is easier to find.",
    "page": "en/ai-tools-for-seo/"
   },
   "job": {
    "code": "13-1161.01",
    "en": "Search Marketing Strategists",
    "fr": "stratège en marketing de recherche",
    "software": [
     {
      "fr": "Google Analytics",
      "en": "Google Analytics",
      "share": 34
     },
     {
      "fr": "Semrush",
      "en": "Semrush",
      "share": 25
     },
     {
      "fr": "Ahrefs",
      "en": "Ahrefs",
      "share": 16
     },
     {
      "fr": "HTML",
      "en": "HTML",
      "share": 16
     }
    ]
   },
   "icon": {
    "hue": 205,
    "svg": "<path d=\"M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z\" opacity=\"0.2\"/><path d=\"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z\"/>"
   }
  },
  {
   "id": "graphic-design",
   "base": "claude-code",
   "duties": [
    {
     "id": "build-the-layout",
     "fr": "Monter la mise en page",
     "en": "Build the layout",
     "needs": [
      {
       "score": 93,
       "fr": "Créer des mises en page à l'ordinateur",
       "en": "Create layouts on the computer"
      },
      {
       "score": 90,
       "fr": "Placer les images, les textes et choisir les polices",
       "en": "Arrange images and text, and choose fonts"
      }
     ],
     "parts": [
      {
       "tool": "open-design",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "figma",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "anthropic-skills",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "ui-ux",
       "need": 1,
       "fit": 3
      },
      {
       "tool": "impeccable",
       "need": 1,
       "fit": 3
      }
     ]
    },
    {
     "id": "review-before-delivery",
     "fr": "Réviser avant de livrer",
     "en": "Review before delivery",
     "needs": [
      {
       "score": 91,
       "fr": "Réviser la version finale et proposer des améliorations",
       "en": "Review the final version and suggest improvements"
      }
     ],
     "parts": [
      {
       "tool": "design-plugin",
       "kind": "process",
       "name": "Design Critique",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/design/skills/design-critique/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "UI Finish-Gate Reviewer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/design/design-ui-finish-gate-reviewer.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Brand Guardian",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/design/design-brand-guardian.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "impeccable",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "taste",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "create-a-logo-and-brand",
     "fr": "Créer un logo et une image de marque",
     "en": "Create a logo and brand",
     "needs": [
      {
       "score": 89,
       "fr": "Créer des logos, des sites et des illustrations de produits",
       "en": "Create logos, sites and product illustrations"
      },
      {
       "score": 88,
       "fr": "Trouver des concepts et faire des esquisses",
       "en": "Find concepts and make sample layouts"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Brand Guardian",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/design/design-brand-guardian.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "design-plugin",
       "kind": "process",
       "name": "Design System",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/design/skills/design-system/SKILL.md",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Visual Storyteller",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/design/design-visual-storyteller.md",
       "need": 1,
       "fit": 3
      },
      {
       "tool": "open-design",
       "need": 1,
       "fit": 3
      },
      {
       "tool": "anthropic-skills",
       "need": 1,
       "fit": 3
      }
     ]
    },
    {
     "id": "create-images",
     "fr": "Créer des images",
     "en": "Create images",
     "needs": [
      {
       "score": 87,
       "fr": "Produire de nouvelles images à l'ordinateur",
       "en": "Produce new images on the computer"
      }
     ],
     "parts": [
      {
       "tool": "comfyui",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "sd-webui",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Image Prompt Engineer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/design/design-image-prompt-engineer.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Inclusive Visuals Specialist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/design/design-inclusive-visuals-specialist.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "open-design",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "understand-the-client-and-audience",
     "fr": "Comprendre le client et le public",
     "en": "Understand the client and audience",
     "needs": [
      {
       "score": 82,
       "fr": "Discuter de la mise en page avec le client",
       "en": "Discuss the layout with the client"
      },
      {
       "score": 81,
       "fr": "Étudier le public visé",
       "en": "Study the target audience"
      }
     ],
     "parts": [
      {
       "tool": "notion",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "UX Researcher",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/design/design-ux-researcher.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "design-plugin",
       "kind": "process",
       "name": "User Research",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/design/skills/user-research/SKILL.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "design-plugin",
       "kind": "process",
       "name": "Research Synthesis",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/design/skills/research-synthesis/SKILL.md",
       "need": 1,
       "fit": 3
      }
     ]
    }
   ],
   "fr": {
    "name": "Design graphique",
    "phrase": "le design graphique",
    "slug": "outils-ia-design-graphique",
    "lead": "Du brief du client jusqu'à la présentation finale.",
    "page": "outils-ia-design-graphique/"
   },
   "en": {
    "name": "Graphic design",
    "phrase": "graphic design",
    "slug": "ai-tools-for-graphic-design",
    "lead": "From the client's brief to the final presentation.",
    "page": "en/ai-tools-for-graphic-design/"
   },
   "job": {
    "code": "27-1024.00",
    "en": "Graphic Designers",
    "fr": "graphiste",
    "software": [
     {
      "fr": "Illustrator",
      "en": "Illustrator",
      "share": 64
     },
     {
      "fr": "Photoshop",
      "en": "Photoshop",
      "share": 62
     },
     {
      "fr": "InDesign",
      "en": "InDesign",
      "share": 49
     },
     {
      "fr": "Creative Cloud",
      "en": "Creative Cloud",
      "share": 47
     }
    ]
   },
   "icon": {
    "hue": 340,
    "svg": "<path d=\"M224,127.17a96.48,96.48,0,0,1-2.39,22.18A24,24,0,0,1,198.21,168H152a24,24,0,0,0-24,24,24,24,0,0,1-32,22.61C58.73,201.44,32,169.81,32,128a96,96,0,0,1,95-96C179.84,31.47,223.55,74.35,224,127.17Z\" opacity=\"0.2\"/><path d=\"M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89Zm13,93.71A15.89,15.89,0,0,1,198.21,160H152a32,32,0,0,0-32,32,16,16,0,0,1-21.31,15.07C62.49,194.3,40,164,40,128a88,88,0,0,1,87.09-88h.9a88.35,88.35,0,0,1,88,87.25A88.86,88.86,0,0,1,213.81,147.6ZM140,76a12,12,0,1,1-12-12A12,12,0,0,1,140,76ZM96,100A12,12,0,1,1,84,88,12,12,0,0,1,96,100Zm0,56a12,12,0,1,1-12-12A12,12,0,0,1,96,156Zm88-56a12,12,0,1,1-12-12A12,12,0,0,1,184,100Z\"/>"
   }
  },
  {
   "id": "video",
   "base": "claude-code",
   "duties": [
    {
     "id": "edit-the-story",
     "fr": "Monter l'histoire",
     "en": "Edit the story",
     "needs": [
      {
       "score": 92,
       "fr": "Assembler les images en une histoire continue",
       "en": "Assemble footage into a continuous story"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Short-Video Editing Coach",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-short-video-editing-coach.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "hyperframes",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Visual Storyteller",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/design/design-visual-storyteller.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "moneyprinter",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "add-sound-and-voice",
     "fr": "Ajouter le son et la voix",
     "en": "Add sound and voice",
     "needs": [
      {
       "score": 90,
       "fr": "Ajouter la musique, les dialogues et les effets",
       "en": "Add music, dialogue and sound effects"
      }
     ],
     "parts": [
      {
       "tool": "voicestudio",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Short-Video Editing Coach",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-short-video-editing-coach.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "moneyprinter",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "whisper",
       "need": 0,
       "fit": 1
      }
     ]
    },
    {
     "id": "add-titles-and-effects",
     "fr": "Ajouter les titres et les effets",
     "en": "Add titles and effects",
     "needs": [
      {
       "score": 88,
       "fr": "Faire les titres, les transitions et les effets",
       "en": "Make titles, transitions and effects"
      }
     ],
     "parts": [
      {
       "tool": "hyperframes",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "comfyui",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Short-Video Editing Coach",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-short-video-editing-coach.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "whisper",
       "need": 0,
       "fit": 2
      }
     ]
    },
    {
     "id": "review-the-edit",
     "fr": "Réviser le montage",
     "en": "Review the edit",
     "needs": [
      {
       "score": 84,
       "fr": "Regarder le montage et décider quoi corriger",
       "en": "Watch the edit and decide what to fix"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Short-Video Editing Coach",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-short-video-editing-coach.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Video Optimization Specialist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-video-optimization-specialist.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Video",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/video/SKILL.md",
       "need": 0,
       "fit": 2
      }
     ]
    },
    {
     "id": "prepare-the-script",
     "fr": "Préparer le scénario",
     "en": "Prepare the script",
     "needs": [
      {
       "score": 74,
       "fr": "Étudier le scénario et le concept",
       "en": "Study the script and concept"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Visual Storyteller",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/design/design-visual-storyteller.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Video",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/video/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Video Optimization Specialist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-video-optimization-specialist.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agent-reach",
       "need": 0,
       "fit": 2
      }
     ]
    }
   ],
   "fr": {
    "name": "Vidéo",
    "phrase": "la vidéo",
    "slug": "outils-ia-video",
    "lead": "D'un sujet qui intéresse les gens à une vidéo sous-titrée.",
    "page": "outils-ia-video/"
   },
   "en": {
    "name": "Video",
    "phrase": "video",
    "slug": "ai-tools-for-video",
    "lead": "From a topic people care about to a captioned video.",
    "page": "en/ai-tools-for-video/"
   },
   "job": {
    "code": "27-4032.00",
    "en": "Film and Video Editors",
    "fr": "monteur de films et de vidéos",
    "software": [
     {
      "fr": "Premiere Pro",
      "en": "Premiere Pro",
      "share": 49
     },
     {
      "fr": "After Effects",
      "en": "After Effects",
      "share": 39
     },
     {
      "fr": "Photoshop",
      "en": "Photoshop",
      "share": 25
     },
     {
      "fr": "Final Cut Pro",
      "en": "Final Cut Pro",
      "share": 13
     }
    ]
   },
   "icon": {
    "hue": 10,
    "svg": "<path d=\"M67.71,64.59l47.79,27.6L40.43,112,32.27,82a7.76,7.76,0,0,1,5.58-9.52ZM199.84,37.76a7.9,7.9,0,0,0-9.66-5.49L126.61,49.05,174.4,76.64,208,67.77Z\" opacity=\"0.2\"/><path d=\"M216,104H102.09L210,75.51a8,8,0,0,0,5.68-9.84l-8.16-30a15.93,15.93,0,0,0-19.42-11.13L35.81,64.74a15.75,15.75,0,0,0-9.7,7.4,15.51,15.51,0,0,0-1.55,12L32,111.56c0,.14,0,.29,0,.44v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V112A8,8,0,0,0,216,104ZM192.16,40l6,22.07-22.62,6L147.42,51.83Zm-66.69,17.6,28.12,16.24-36.94,9.75L88.53,67.37Zm-79.4,44.62-6-22.08,26.5-7L94.69,89.4ZM208,200H48V120H208v80Z\"/>"
   }
  },
  {
   "id": "writing",
   "base": "claude-code",
   "duties": [
    {
     "id": "write-a-long-text",
     "fr": "Écrire un texte long",
     "en": "Write a long text",
     "needs": [
      {
       "score": 93,
       "fr": "Écrire des histoires, des livres ou des essais",
       "en": "Write stories, books or essays"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Book Co-Author",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-book-co-author.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "obsidian",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "anthropic-skills",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "whisper",
       "need": 0,
       "fit": 2
      }
     ]
    },
    {
     "id": "revise-and-edit",
     "fr": "Réviser et corriger",
     "en": "Revise and edit",
     "needs": [
      {
       "score": 93,
       "fr": "Réviser le texte selon les besoins du client",
       "en": "Revise the text to the client's needs"
      },
      {
       "score": 88,
       "fr": "Adapter le ton au format",
       "en": "Fit the tone to the format"
      }
     ],
     "parts": [
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Copy Editing",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/copy-editing/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "i-have-adhd",
       "need": 0,
       "fit": 1
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Brand Guardian",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/design/design-brand-guardian.md",
       "need": 1,
       "fit": 2
      },
      {
       "tool": "design-plugin",
       "kind": "process",
       "name": "UX Copy",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/design/skills/ux-copy/SKILL.md",
       "need": 1,
       "fit": 3
      }
     ]
    },
    {
     "id": "do-the-research",
     "fr": "Faire la recherche",
     "en": "Do the research",
     "needs": [
      {
       "score": 91,
       "fr": "Trouver des faits et des détails exacts",
       "en": "Find facts and accurate details"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Research Synthesist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/research/research-synthesist.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "gemini-notebook",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agent-reach",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "obsidian",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "basic-memory",
       "need": 0,
       "fit": 1
      }
     ]
    },
    {
     "id": "write-to-sell",
     "fr": "Écrire pour vendre",
     "en": "Write to sell",
     "needs": [
      {
       "score": 88,
       "fr": "Écrire des articles, des lettres de vente et des promotions",
       "en": "Write articles, sales letters and promotions"
      },
      {
       "score": 85,
       "fr": "Écrire des publicités",
       "en": "Write ads"
      }
     ],
     "parts": [
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Copywriting",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/copywriting/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Content Creator",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-content-creator.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Emails",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/emails/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Ad Creative",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/ad-creative/SKILL.md",
       "need": 1,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Ad Creative Strategist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/paid-media/paid-media-creative-strategist.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "prompts-chat",
       "need": 1,
       "fit": 1
      }
     ]
    },
    {
     "id": "plan-the-text",
     "fr": "Planifier le texte",
     "en": "Plan the text",
     "needs": [
      {
       "score": 78,
       "fr": "Faire le plan et organiser la matière",
       "en": "Make the outline and organize the material"
      }
     ],
     "parts": [
      {
       "tool": "marketing-skills",
       "kind": "process",
       "name": "Content Strategy",
       "url": "https://github.com/coreyhaines31/marketingskills/blob/main/skills/content-strategy/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "obsidian",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "notion",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "ZK Steward",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/zk-steward.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "obsidian-skills",
       "need": 0,
       "fit": 2
      }
     ]
    }
   ],
   "fr": {
    "name": "Rédaction",
    "phrase": "la rédaction",
    "slug": "outils-ia-redaction",
    "lead": "D'une idée dite à voix haute à un document propre.",
    "page": "outils-ia-redaction/"
   },
   "en": {
    "name": "Writing",
    "phrase": "writing",
    "slug": "ai-tools-for-writing",
    "lead": "From an idea said out loud to a clean document.",
    "page": "en/ai-tools-for-writing/"
   },
   "job": {
    "code": "27-3043.00",
    "en": "Writers and Authors",
    "fr": "rédacteur ou auteur",
    "software": [
     {
      "fr": "TikTok",
      "en": "TikTok",
      "share": 18
     },
     {
      "fr": "Microsoft Office",
      "en": "Microsoft Office",
      "share": 9
     },
     {
      "fr": "Canva",
      "en": "Canva",
      "share": 9
     },
     {
      "fr": "Photoshop",
      "en": "Photoshop",
      "share": 9
     }
    ]
   },
   "icon": {
    "hue": 310,
    "svg": "<path d=\"M128,48,68.32,70.38a8,8,0,0,0-5.08,6.17L40,216l139.45-23.24a8,8,0,0,0,6.17-5.08L208,128Zm-4,104a20,20,0,1,1,20-20A20,20,0,0,1,124,152Z\" opacity=\"0.2\"/><path d=\"M248,92.68a15.86,15.86,0,0,0-4.69-11.31L174.63,12.68a16,16,0,0,0-22.63,0L123.57,41.11l-58,21.77A16.06,16.06,0,0,0,55.35,75.23L32.11,214.68A8,8,0,0,0,40,224a8.4,8.4,0,0,0,1.32-.11l139.44-23.24a16,16,0,0,0,12.35-10.17l21.77-58L243.31,104A15.87,15.87,0,0,0,248,92.68Zm-69.87,92.19L63.32,204l47.37-47.37a28,28,0,1,0-11.32-11.32L52,192.7,71.13,77.86,126,57.29,198.7,130ZM112,132a12,12,0,1,1,12,12A12,12,0,0,1,112,132Zm96-15.32L139.31,48l24-24L232,92.68Z\"/>"
   }
  },
  {
   "id": "productivity",
   "base": "claude-code",
   "duties": [
    {
     "id": "manage-the-calendar",
     "fr": "Gérer l'agenda",
     "en": "Manage the calendar",
     "needs": [
      {
       "score": 85,
       "fr": "Tenir l'agenda à jour",
       "en": "Keep the calendar up to date"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Chief of Staff",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/specialized-chief-of-staff.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "productivity-plugin",
       "kind": "process",
       "name": "Task Management",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/productivity/skills/task-management/SKILL.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "openclaw",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "activepieces",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "notion",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "productivity-plugin",
       "kind": "process",
       "name": "Update",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/productivity/skills/update/SKILL.md",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "prepare-documents",
     "fr": "Préparer les documents",
     "en": "Prepare documents",
     "needs": [
      {
       "score": 79,
       "fr": "Préparer des documents et des tableaux",
       "en": "Prepare documents and spreadsheets"
      },
      {
       "score": 72,
       "fr": "Rassembler l'information pour la direction",
       "en": "Gather information for managers"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Document Generator",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/specialized-document-generator.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "anthropic-skills",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Executive Summary Generator",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/support/support-executive-summary-generator.md",
       "need": 1,
       "fit": 5
      },
      {
       "tool": "gemini-notebook",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Research Synthesist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/research/research-synthesist.md",
       "need": 1,
       "fit": 4
      }
     ]
    },
    {
     "id": "handle-messages",
     "fr": "Traiter les messages",
     "en": "Handle messages",
     "needs": [
      {
       "score": 76,
       "fr": "Répondre aux demandes courantes",
       "en": "Reply to routine requests"
      },
      {
       "score": 75,
       "fr": "Trier le courrier et les courriels",
       "en": "Sort mail and email"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Support Responder",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/support/support-support-responder.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "openclaw",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Chief of Staff",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/specialized-chief-of-staff.md",
       "need": 1,
       "fit": 3
      },
      {
       "tool": "activepieces",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "n8n",
       "need": 1,
       "fit": 4
      }
     ]
    },
    {
     "id": "prepare-and-sum-up-meetings",
     "fr": "Préparer et résumer les réunions",
     "en": "Prepare and sum up meetings",
     "needs": [
      {
       "score": 73,
       "fr": "Préparer l'ordre du jour et la logistique",
       "en": "Prepare the agenda and logistics"
      },
      {
       "score": 65,
       "fr": "Rédiger et partager le compte rendu",
       "en": "Write and share the minutes"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Meeting Notes Specialist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/project-management/project-management-meeting-notes-specialist.md",
       "need": 1,
       "fit": 5
      },
      {
       "tool": "whisper",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "notion",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Chief of Staff",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/specialized-chief-of-staff.md",
       "need": 0,
       "fit": 2
      }
     ]
    },
    {
     "id": "file-and-find",
     "fr": "Classer et retrouver",
     "en": "File and find",
     "needs": [
      {
       "score": 70,
       "fr": "Classer et retrouver les documents",
       "en": "File and find documents"
      }
     ],
     "parts": [
      {
       "tool": "notion",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "obsidian",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "basic-memory",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "productivity-plugin",
       "kind": "process",
       "name": "Memory Management",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/productivity/skills/memory-management/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "ZK Steward",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/zk-steward.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "obsidian-skills",
       "need": 0,
       "fit": 3
      }
     ]
    }
   ],
   "fr": {
    "name": "Productivité",
    "phrase": "la productivité",
    "slug": "outils-ia-productivite",
    "lead": "D'une tête pleine à une seule prochaine action.",
    "page": "outils-ia-productivite/"
   },
   "en": {
    "name": "Productivity",
    "phrase": "productivity",
    "slug": "ai-tools-for-productivity",
    "lead": "From a full head to one next action.",
    "page": "en/ai-tools-for-productivity/"
   },
   "job": {
    "code": "43-6011.00",
    "en": "Executive Secretaries and Executive Administrative Assistants",
    "fr": "adjoint de direction",
    "software": [
     {
      "fr": "Microsoft Office",
      "en": "Microsoft Office",
      "share": 43
     },
     {
      "fr": "Excel",
      "en": "Excel",
      "share": 37
     },
     {
      "fr": "PowerPoint",
      "en": "PowerPoint",
      "share": 35
     },
     {
      "fr": "Outlook",
      "en": "Outlook",
      "share": 32
     }
    ]
   },
   "icon": {
    "hue": 165,
    "svg": "<path d=\"M216,64V192H128V64Z\" opacity=\"0.2\"/><path d=\"M224,128a8,8,0,0,1-8,8H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128ZM128,72h88a8,8,0,0,0,0-16H128a8,8,0,0,0,0,16Zm88,112H128a8,8,0,0,0,0,16h88a8,8,0,0,0,0-16ZM82.34,42.34,56,68.69,45.66,58.34A8,8,0,0,0,34.34,69.66l16,16a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,82.34,42.34Zm0,64L56,132.69,45.66,122.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm0,64L56,196.69,45.66,186.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Z\"/>"
   }
  },
  {
   "id": "data-analysis",
   "base": "claude-code",
   "duties": [
    {
     "id": "sum-up-the-numbers",
     "fr": "Résumer les chiffres",
     "en": "Sum up the numbers",
     "needs": [
      {
       "score": 91,
       "fr": "Produire des rapports clairs pour les décideurs",
       "en": "Produce clear reports for decision makers"
      }
     ],
     "parts": [
      {
       "tool": "data-plugin",
       "kind": "process",
       "name": "Analyze",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/data/skills/analyze/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Analytics Reporter",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/support/support-analytics-reporter.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "data-plugin",
       "kind": "process",
       "name": "Create Viz",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/data/skills/create-viz/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "data-plugin",
       "kind": "process",
       "name": "Data Visualization",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/data/skills/data-visualization/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Executive Summary Generator",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/support/support-executive-summary-generator.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "anthropic-skills",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "build-a-dashboard",
     "fr": "Bâtir un tableau de bord",
     "en": "Build a dashboard",
     "needs": [
      {
       "score": 84,
       "fr": "Entretenir les tableaux de bord et les bases de données",
       "en": "Maintain dashboards and databases"
      },
      {
       "score": 68,
       "fr": "Créer de nouveaux tableaux de bord",
       "en": "Create new dashboards"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Analytics Reporter",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/support/support-analytics-reporter.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Data Engineer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-data-engineer.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "data-plugin",
       "kind": "process",
       "name": "Write Query",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/data/skills/write-query/SKILL.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "data-plugin",
       "kind": "process",
       "name": "Build Dashboard",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/data/skills/build-dashboard/SKILL.md",
       "need": 1,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Data Visualization Engineer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-data-visualization-engineer.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "open-design",
       "need": 1,
       "fit": 2
      }
     ]
    },
    {
     "id": "spot-trends",
     "fr": "Repérer les tendances",
     "en": "Spot trends",
     "needs": [
      {
       "score": 72,
       "fr": "Repérer les tendances et ce qu'elles changent",
       "en": "Spot trends and what they change"
      }
     ],
     "parts": [
      {
       "tool": "data-plugin",
       "kind": "process",
       "name": "Statistical Analysis",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/data/skills/statistical-analysis/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "data-plugin",
       "kind": "process",
       "name": "Explore Data",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/data/skills/explore-data/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Trend Researcher",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/product/product-trend-researcher.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "data-plugin",
       "kind": "process",
       "name": "Analyze",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/data/skills/analyze/SKILL.md",
       "need": 0,
       "fit": 4
      }
     ]
    },
    {
     "id": "find-the-data",
     "fr": "Trouver les données",
     "en": "Find the data",
     "needs": [
      {
       "score": 67,
       "fr": "Rassembler les données de sources publiques ou achetées",
       "en": "Gather data from public or paid sources"
      }
     ],
     "parts": [
      {
       "tool": "apify",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "firecrawl",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "scrapling",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "browser-use",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "markitdown",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "check-the-analysis",
     "fr": "Vérifier l'analyse",
     "en": "Check the analysis",
     "needs": [
      {
       "score": 66,
       "fr": "Tester que les résultats répondent au besoin",
       "en": "Test that results meet the need"
      }
     ],
     "parts": [
      {
       "tool": "data-plugin",
       "kind": "process",
       "name": "Validate Data",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/data/skills/validate-data/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Model QA Specialist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/specialized-model-qa.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Test Results Analyzer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/testing/testing-test-results-analyzer.md",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "data-plugin",
       "kind": "process",
       "name": "Statistical Analysis",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/data/skills/statistical-analysis/SKILL.md",
       "need": 0,
       "fit": 3
      }
     ]
    }
   ],
   "fr": {
    "name": "Analyse de données",
    "phrase": "l'analyse de données",
    "slug": "outils-ia-analyse-de-donnees",
    "lead": "Des données éparpillées à un portrait clair.",
    "page": "outils-ia-analyse-de-donnees/"
   },
   "en": {
    "name": "Data analysis",
    "phrase": "data analysis",
    "slug": "ai-tools-for-data-analysis",
    "lead": "From scattered data to a clear picture.",
    "page": "en/ai-tools-for-data-analysis/"
   },
   "job": {
    "code": "15-2051.01",
    "en": "Business Intelligence Analysts",
    "fr": "analyste en informatique décisionnelle",
    "software": [
     {
      "fr": "SQL",
      "en": "SQL",
      "share": 35
     },
     {
      "fr": "Power BI",
      "en": "Power BI",
      "share": 22
     },
     {
      "fr": "Python",
      "en": "Python",
      "share": 20
     },
     {
      "fr": "Tableau",
      "en": "Tableau",
      "share": 18
     }
    ]
   },
   "icon": {
    "hue": 220,
    "svg": "<path d=\"M208,40V208H152V40Z\" opacity=\"0.2\"/><path d=\"M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z\"/>"
   }
  },
  {
   "id": "project-management",
   "base": "claude-code",
   "duties": [
    {
     "id": "define-the-project",
     "fr": "Définir le projet",
     "en": "Define the project",
     "needs": [
      {
       "score": 89,
       "fr": "Préciser les besoins et les objectifs avec les gens concernés",
       "en": "Settle needs and goals with the people involved"
      },
      {
       "score": 88,
       "fr": "Trouver les ressources nécessaires",
       "en": "Find the resources needed"
      }
     ],
     "parts": [
      {
       "tool": "matt-skills",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "spec-kit",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Project Shepherd",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/project-management/project-management-project-shepherd.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "operations-plugin",
       "kind": "process",
       "name": "Capacity Plan",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/operations/skills/capacity-plan/SKILL.md",
       "need": 1,
       "fit": 5
      }
     ]
    },
    {
     "id": "plan-the-work",
     "fr": "Planifier le travail",
     "en": "Plan the work",
     "needs": [
      {
       "score": 83,
       "fr": "Planifier et coordonner les activités",
       "en": "Plan and coordinate activities"
      },
      {
       "score": 77,
       "fr": "Répartir les responsabilités",
       "en": "Assign responsibilities"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Project Shepherd",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/project-management/project-management-project-shepherd.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "notion",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "archify",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Senior Project Manager",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/project-management/project-manager-senior.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Sprint Prioritizer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/product/product-sprint-prioritizer.md",
       "need": 1,
       "fit": 4
      }
     ]
    },
    {
     "id": "solve-problems-and-risks",
     "fr": "Régler les problèmes et les risques",
     "en": "Solve problems and risks",
     "needs": [
      {
       "score": 83,
       "fr": "Trouver et régler les problèmes avec l'équipe",
       "en": "Find and solve problems with the team"
      }
     ],
     "parts": [
      {
       "tool": "operations-plugin",
       "kind": "process",
       "name": "Risk Assessment",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/operations/skills/risk-assessment/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Project Shepherd",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/project-management/project-management-project-shepherd.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "operations-plugin",
       "kind": "process",
       "name": "Change Request",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/operations/skills/change-request/SKILL.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "matt-skills",
       "need": 0,
       "fit": 2
      }
     ]
    },
    {
     "id": "track-progress",
     "fr": "Suivre l'avancement",
     "en": "Track progress",
     "needs": [
      {
       "score": 82,
       "fr": "Demander des nouvelles et surveiller les échéances",
       "en": "Ask for updates and watch deadlines"
      },
      {
       "score": 72,
       "fr": "Présenter l'état du projet",
       "en": "Present the project status"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Project Shepherd",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/project-management/project-management-project-shepherd.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "notion",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "activepieces",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Jira Workflow Steward",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/project-management/project-management-jira-workflow-steward.md",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "operations-plugin",
       "kind": "process",
       "name": "Status Report",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/operations/skills/status-report/SKILL.md",
       "need": 1,
       "fit": 5
      }
     ]
    },
    {
     "id": "run-meetings",
     "fr": "Animer les réunions",
     "en": "Run meetings",
     "needs": [
      {
       "score": 66,
       "fr": "Planifier et animer les réunions",
       "en": "Schedule and run meetings"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Meeting Notes Specialist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/project-management/project-management-meeting-notes-specialist.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "notion",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Project Shepherd",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/project-management/project-management-project-shepherd.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "i-have-adhd",
       "need": 0,
       "fit": 1
      }
     ]
    }
   ],
   "fr": {
    "name": "Gestion de projet",
    "phrase": "la gestion de projet",
    "slug": "outils-ia-gestion-de-projet",
    "lead": "D'une demande floue à un projet suivi sans effort.",
    "page": "outils-ia-gestion-de-projet/"
   },
   "en": {
    "name": "Project management",
    "phrase": "project management",
    "slug": "ai-tools-for-project-management",
    "lead": "From a vague request to a project that is easy to follow.",
    "page": "en/ai-tools-for-project-management/"
   },
   "job": {
    "code": "13-1082.00",
    "en": "Project Management Specialists",
    "fr": "gestionnaire de projet",
    "software": [
     {
      "fr": "Microsoft Office",
      "en": "Microsoft Office",
      "share": 21
     },
     {
      "fr": "Excel",
      "en": "Excel",
      "share": 19
     },
     {
      "fr": "PowerPoint",
      "en": "PowerPoint",
      "share": 12
     },
     {
      "fr": "Microsoft Project",
      "en": "Microsoft Project",
      "share": 9
     }
    ]
   },
   "icon": {
    "hue": 70,
    "svg": "<path d=\"M216,56v64H160V56ZM40,208a8,8,0,0,0,8,8H88a8,8,0,0,0,8-8V120H40Z\" opacity=\"0.2\"/><path d=\"M216,48H40a8,8,0,0,0-8,8V208a16,16,0,0,0,16,16H88a16,16,0,0,0,16-16V160h48v16a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V56A8,8,0,0,0,216,48Zm-8,64H168V64h40ZM88,64v48H48V64Zm0,144H48V128H88Zm16-64V64h48v80Zm64,32V128h40v48Z\"/>"
   }
  },
  {
   "id": "automation",
   "base": "claude-code",
   "duties": [
    {
     "id": "understand-the-current-process",
     "fr": "Comprendre le processus actuel",
     "en": "Understand the current process",
     "needs": [
      {
       "score": 87,
       "fr": "Rassembler l'information sur la procédure",
       "en": "Gather information about the procedure"
      },
      {
       "score": 78,
       "fr": "Observer comment les gens travaillent",
       "en": "Observe how people work"
      }
     ],
     "parts": [
      {
       "tool": "operations-plugin",
       "kind": "process",
       "name": "Process Doc",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/operations/skills/process-doc/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Workflow Architect",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/specialized-workflow-architect.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "archify",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Operations Manager",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/operations-manager.md",
       "need": 1,
       "fit": 3
      },
      {
       "tool": "notion",
       "need": 1,
       "fit": 2
      }
     ]
    },
    {
     "id": "put-the-automation-in-place",
     "fr": "Mettre l'automatisation en place",
     "en": "Put the automation in place",
     "needs": [
      {
       "score": 87,
       "fr": "Vérifier que le nouveau système fonctionne bien",
       "en": "Make sure the new system works well"
      }
     ],
     "parts": [
      {
       "tool": "n8n",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "activepieces",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Workflow Optimizer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/testing/testing-workflow-optimizer.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "browser-use",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "openclaw",
       "need": 0,
       "fit": 2
      }
     ]
    },
    {
     "id": "find-a-better-way",
     "fr": "Trouver une meilleure façon",
     "en": "Find a better way",
     "needs": [
      {
       "score": 86,
       "fr": "Analyser les données et proposer des solutions",
       "en": "Analyze the data and propose solutions"
      }
     ],
     "parts": [
      {
       "tool": "operations-plugin",
       "kind": "process",
       "name": "Process Optimization",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/operations/skills/process-optimization/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Workflow Optimizer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/testing/testing-workflow-optimizer.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Operations Manager",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/operations-manager.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "archify",
       "need": 0,
       "fit": 2
      }
     ]
    },
    {
     "id": "decide-what-to-automate",
     "fr": "Décider quoi automatiser",
     "en": "Decide what to automate",
     "needs": [
      {
       "score": 81,
       "fr": "Recommander un nouveau système ou un changement",
       "en": "Recommend a new system or a change"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Automation Governance Architect",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/automation-governance-architect.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "operations-plugin",
       "kind": "process",
       "name": "Change Request",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/operations/skills/change-request/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Tool Evaluator",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/testing/testing-tool-evaluator.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "operations-plugin",
       "kind": "process",
       "name": "Vendor Review",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/operations/skills/vendor-review/SKILL.md",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "write-the-manual",
     "fr": "Écrire le mode d'emploi",
     "en": "Write the manual",
     "needs": [
      {
       "score": 71,
       "fr": "Écrire le manuel et former les gens",
       "en": "Write the manual and train people"
      }
     ],
     "parts": [
      {
       "tool": "operations-plugin",
       "kind": "process",
       "name": "Runbook",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/operations/skills/runbook/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "operations-plugin",
       "kind": "process",
       "name": "Process Doc",
       "url": "https://github.com/anthropics/knowledge-work-plugins/blob/main/operations/skills/process-doc/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Technical Writer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-technical-writer.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Change Management Consultant",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/change-management-consultant.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "anthropic-skills",
       "need": 0,
       "fit": 2
      }
     ]
    }
   ],
   "fr": {
    "name": "Automatisation",
    "phrase": "l'automatisation",
    "slug": "outils-ia-automatisation",
    "lead": "D'une tâche répétitive à un processus qui roule seul.",
    "page": "outils-ia-automatisation/"
   },
   "en": {
    "name": "Automation",
    "phrase": "automation",
    "slug": "ai-tools-for-automation",
    "lead": "From a repetitive task to a process that runs itself.",
    "page": "en/ai-tools-for-automation/"
   },
   "job": {
    "code": "13-1111.00",
    "en": "Management Analysts",
    "fr": "analyste en gestion",
    "software": [
     {
      "fr": "Excel",
      "en": "Excel",
      "share": 20
     },
     {
      "fr": "SQL",
      "en": "SQL",
      "share": 19
     },
     {
      "fr": "PowerPoint",
      "en": "PowerPoint",
      "share": 13
     },
     {
      "fr": "Power BI",
      "en": "Power BI",
      "share": 12
     }
    ]
   },
   "icon": {
    "hue": 45,
    "svg": "<path d=\"M230.1,108.76,198.25,90.62c-.64-1.16-1.31-2.29-2-3.41l-.12-36A104.61,104.61,0,0,0,162,32L130,49.89c-1.34,0-2.69,0-4,0L94,32A104.58,104.58,0,0,0,59.89,51.25l-.16,36c-.7,1.12-1.37,2.26-2,3.41l-31.84,18.1a99.15,99.15,0,0,0,0,38.46l31.85,18.14c.64,1.16,1.31,2.29,2,3.41l.12,36A104.61,104.61,0,0,0,94,224l32-17.87c1.34,0,2.69,0,4,0L162,224a104.58,104.58,0,0,0,34.08-19.25l.16-36c.7-1.12,1.37-2.26,2-3.41l31.84-18.1A99.15,99.15,0,0,0,230.1,108.76ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z\" opacity=\"0.2\"/><path d=\"M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A111.92,111.92,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.63a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.1,8.1,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8,8,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z\"/>"
   }
  },
  {
   "id": "coding",
   "base": "claude-code",
   "duties": [
    {
     "id": "understand-the-need",
     "fr": "Comprendre le besoin",
     "en": "Understand the need",
     "needs": [
      {
       "score": 77,
       "fr": "Vérifier que le besoin est réaliste",
       "en": "Check that the need is realistic"
      }
     ],
     "parts": [
      {
       "tool": "superpowers",
       "kind": "process",
       "name": "Brainstorming",
       "url": "https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "spec-kit",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "superpowers",
       "kind": "process",
       "name": "Writing Plans",
       "url": "https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "matt-skills",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "bmad",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Rapid Prototyper",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-rapid-prototyper.md",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "test-and-review-the-code",
     "fr": "Tester et réviser le code",
     "en": "Test and review the code",
     "needs": [
      {
       "score": 73,
       "fr": "Diriger les tests et la validation",
       "en": "Lead testing and validation"
      }
     ],
     "parts": [
      {
       "tool": "superpowers",
       "kind": "process",
       "name": "Test-Driven Development",
       "url": "https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Test Automation Engineer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/testing/testing-test-automation-engineer.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "playwright",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Code Reviewer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-code-reviewer.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "superpowers",
       "kind": "process",
       "name": "Verification Before Completion",
       "url": "https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "gstack",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "design-the-architecture",
     "fr": "Concevoir l'architecture",
     "en": "Design the architecture",
     "needs": [
      {
       "score": 69,
       "fr": "Concevoir le système et ses limites",
       "en": "Design the system and its limits"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Software Architect",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-software-architect.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Backend Architect",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-backend-architect.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "archify",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "bmad",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "context7",
       "need": 0,
       "fit": 2
      }
     ]
    },
    {
     "id": "fix-and-improve",
     "fr": "Corriger et améliorer",
     "en": "Fix and improve",
     "needs": [
      {
       "score": 69,
       "fr": "Corriger les erreurs et améliorer la performance",
       "en": "Fix errors and improve speed"
      }
     ],
     "parts": [
      {
       "tool": "superpowers",
       "kind": "process",
       "name": "Systematic Debugging",
       "url": "https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Minimal Change Engineer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-minimal-change-engineer.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "devtools",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "context7",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Performance Benchmarker",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/testing/testing-performance-benchmarker.md",
       "need": 0,
       "fit": 4
      }
     ]
    },
    {
     "id": "document-the-project",
     "fr": "Documenter le projet",
     "en": "Document the project",
     "needs": [
      {
       "score": 67,
       "fr": "Écrire l'état et les détails du projet",
       "en": "Write up the project's status and details"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Technical Writer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-technical-writer.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Codebase Onboarding Engineer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-codebase-onboarding-engineer.md",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "graphify",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "commit-commands",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "claude-mem",
       "need": 0,
       "fit": 2
      }
     ]
    }
   ],
   "fr": {
    "name": "Programmation",
    "phrase": "la programmation",
    "slug": "outils-ia-programmation",
    "lead": "D'une idée de fonction à du code testé et enregistré.",
    "page": "outils-ia-programmation/"
   },
   "en": {
    "name": "Coding",
    "phrase": "coding",
    "slug": "ai-tools-for-coding",
    "lead": "From a feature idea to tested, saved code.",
    "page": "en/ai-tools-for-coding/"
   },
   "job": {
    "code": "15-1252.00",
    "en": "Software Developers",
    "fr": "développeur de logiciels",
    "software": [
     {
      "fr": "Python",
      "en": "Python",
      "share": 31
     },
     {
      "fr": "AWS",
      "en": "AWS",
      "share": 26
     },
     {
      "fr": "Java",
      "en": "Java",
      "share": 24
     },
     {
      "fr": "SQL",
      "en": "SQL",
      "share": 23
     }
    ]
   },
   "icon": {
    "hue": 265,
    "svg": "<path d=\"M240,128l-48,40H64L16,128,64,88H192Z\" opacity=\"0.2\"/><path d=\"M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z\"/>"
   }
  },
  {
   "id": "ai-agents",
   "base": "claude-code",
   "duties": [
    {
     "id": "test-and-monitor-the-agent",
     "fr": "Tester et surveiller l'agent",
     "en": "Test and monitor the agent",
     "needs": [
      {
       "score": 78,
       "fr": "Vérifier que le système fait ce qui est prévu",
       "en": "Check that the system does what was planned"
      },
      {
       "score": 73,
       "fr": "Diriger les tests et la validation",
       "en": "Lead testing and validation"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Reality Checker",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/testing/testing-reality-checker.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "hooks-mastery",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "superpowers",
       "kind": "process",
       "name": "Verification Before Completion",
       "url": "https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md",
       "need": 1,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Evidence Collector",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/testing/testing-evidence-collector.md",
       "need": 1,
       "fit": 4
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Model QA Specialist",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/specialized-model-qa.md",
       "need": 1,
       "fit": 3
      }
     ]
    },
    {
     "id": "define-what-the-agent-must-do",
     "fr": "Définir ce que l'agent doit faire",
     "en": "Define what the agent must do",
     "needs": [
      {
       "score": 77,
       "fr": "Vérifier que le besoin est réaliste",
       "en": "Check that the need is realistic"
      }
     ],
     "parts": [
      {
       "tool": "superpowers",
       "kind": "process",
       "name": "Brainstorming",
       "url": "https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Prompt Engineer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-prompt-engineer.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Tool Evaluator",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/testing/testing-tool-evaluator.md",
       "need": 0,
       "fit": 2
      }
     ]
    },
    {
     "id": "design-the-agent-team",
     "fr": "Concevoir l'équipe d'agents",
     "en": "Design the agent team",
     "needs": [
      {
       "score": 69,
       "fr": "Concevoir le système et ses limites",
       "en": "Design the system and its limits"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Multi-Agent Systems Architect",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-multi-agent-systems-architect.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Agents Orchestrator",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/agents-orchestrator.md",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "dify",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "langflow",
       "need": 0,
       "fit": 4
      },
      {
       "tool": "wshobson",
       "need": 0,
       "fit": 3
      },
      {
       "tool": "paperclip",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "improve-the-instructions",
     "fr": "Améliorer les consignes",
     "en": "Improve the instructions",
     "needs": [
      {
       "score": 69,
       "fr": "Corriger les erreurs et améliorer la performance",
       "en": "Fix errors and improve performance"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "Prompt Engineer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-prompt-engineer.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "superpowers",
       "kind": "process",
       "name": "Writing Skills",
       "url": "https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "find-skills",
       "need": 0,
       "fit": 2
      },
      {
       "tool": "anthropic-skills",
       "need": 0,
       "fit": 3
      }
     ]
    },
    {
     "id": "connect-data-and-tools",
     "fr": "Brancher les données et les outils",
     "en": "Connect data and tools",
     "needs": [
      {
       "score": 65,
       "fr": "Stocker, retrouver et traiter les données",
       "en": "Store, retrieve and process data"
      }
     ],
     "parts": [
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "MCP Builder",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/specialized/specialized-mcp-builder.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "mcp-servers",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "agency-agents",
       "kind": "agent",
       "name": "RAG Pipeline Engineer",
       "url": "https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-rag-pipeline-engineer.md",
       "need": 0,
       "fit": 5
      },
      {
       "tool": "n8n",
       "need": 0,
       "fit": 3
      }
     ]
    }
   ],
   "fr": {
    "name": "Agents IA",
    "phrase": "créer des agents IA",
    "slug": "outils-ia-creer-agent",
    "lead": "D'un besoin à un assistant que d'autres peuvent utiliser.",
    "page": "outils-ia-creer-agent/"
   },
   "en": {
    "name": "AI agents",
    "phrase": "building AI agents",
    "slug": "ai-tools-for-building-agents",
    "lead": "From a need to an assistant others can use.",
    "page": "en/ai-tools-for-building-agents/"
   },
   "job": {
    "code": "15-1252.00",
    "en": "Software Developers",
    "fr": "développeur de logiciels",
    "software": [
     {
      "fr": "Python",
      "en": "Python",
      "share": 31
     },
     {
      "fr": "AWS",
      "en": "AWS",
      "share": 26
     },
     {
      "fr": "Java",
      "en": "Java",
      "share": 24
     },
     {
      "fr": "SQL",
      "en": "SQL",
      "share": 23
     }
    ]
   },
   "icon": {
    "hue": 190,
    "svg": "<path d=\"M200,56H56A24,24,0,0,0,32,80V192a24,24,0,0,0,24,24H200a24,24,0,0,0,24-24V80A24,24,0,0,0,200,56ZM164,184H92a20,20,0,0,1,0-40h72a20,20,0,0,1,0,40Z\" opacity=\"0.2\"/><path d=\"M200,48H136V16a8,8,0,0,0-16,0V48H56A32,32,0,0,0,24,80V192a32,32,0,0,0,32,32H200a32,32,0,0,0,32-32V80A32,32,0,0,0,200,48Zm16,144a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V80A16,16,0,0,1,56,64H200a16,16,0,0,1,16,16ZM72,108a12,12,0,1,1,12,12A12,12,0,0,1,72,108Zm88,0a12,12,0,1,1,12,12A12,12,0,0,1,160,108Zm4,28H92a28,28,0,0,0,0,56h72a28,28,0,0,0,0-56Zm-24,16v24H116V152ZM80,164a12,12,0,0,1,12-12h8v24H92A12,12,0,0,1,80,164Zm84,12h-8V152h8a12,12,0,0,1,0,24Z\"/>"
   }
  }
 ],
 "learn": {
  "checked": {
   "fr": "30 décembre 2026",
   "en": "December 30, 2026"
  },
  "courses": [
   {
    "id": "openai-foundations",
    "url": "https://academy.openai.com/pages/courses",
    "by": "OpenAI",
    "proof": "certificate",
    "level": "beginner",
    "langs": [
     "en"
    ],
    "topics": [
     "productivity",
     "automation",
     "ai-agents"
    ],
    "time": {
     "fr": "4 h",
     "en": "4 h"
    },
    "fr": {
     "name": "AI Foundations",
     "why": "Trois cours pour passer des premiers prompts aux agents. Le certificat vient quand tu as fini les trois."
    },
    "en": {
     "name": "AI Foundations",
     "why": "Three courses that take you from first prompts to agents. You get the certificate after all three."
    }
   },
   {
    "id": "google-educators",
    "url": "https://grow.google/ai-for-educators/",
    "by": "Google",
    "proof": "certificate",
    "level": "beginner",
    "langs": [
     "en"
    ],
    "topics": [
     "learning"
    ],
    "time": {
     "fr": "2 h",
     "en": "2 h"
    },
    "fr": {
     "name": "Generative AI for Educators",
     "why": "Apprends à préparer des leçons et du matériel avec Gemini. Conçu pour les personnes qui enseignent."
    },
    "en": {
     "name": "Generative AI for Educators",
     "why": "Learn to prepare lessons and materials with Gemini. Made for people who teach."
    }
   },
   {
    "id": "elements-of-ai",
    "url": "https://www.elementsofai.com/",
    "by": "University of Helsinki",
    "proof": "certificate",
    "level": "beginner",
    "langs": [
     "fr",
     "en"
    ],
    "topics": [
     "learning",
     "business"
    ],
    "fr": {
     "name": "Elements of AI",
     "why": "Comprends ce que l'IA peut faire et ses limites, sans coder. Seule la première partie a un certificat gratuit."
    },
    "en": {
     "name": "Elements of AI",
     "why": "Understand what AI can and can't do, without coding. Only the first part has a free certificate."
    }
   },
   {
    "id": "semrush-ai-visibility",
    "url": "https://academy.semrush.com/ai-seo-course",
    "by": "Semrush",
    "proof": "certificate",
    "level": "beginner",
    "langs": [
     "en"
    ],
    "topics": [
     "seo",
     "marketing"
    ],
    "fr": {
     "name": "AI Visibility Essentials",
     "why": "Fais apparaître une marque dans les réponses de ChatGPT et de Google. L'examen est gratuit aussi."
    },
    "en": {
     "name": "AI Visibility Essentials",
     "why": "Get a brand to show up in ChatGPT and Google answers. The exam is free too."
    }
   },
   {
    "id": "n8n-first-workflows",
    "url": "https://learn.n8n.io/courses/course-v1:n8n+N8N101+2026H2/about",
    "by": "n8n",
    "proof": "certificate",
    "level": "beginner",
    "langs": [
     "en"
    ],
    "topics": [
     "automation",
     "ai-agents"
    ],
    "time": {
     "fr": "2 à 4 h",
     "en": "2 to 4 h"
    },
    "fr": {
     "name": "Essentials: Your First Workflows",
     "why": "Construis tes premières automatisations dans n8n. Il te faut un essai gratuit ou ta propre installation."
    },
    "en": {
     "name": "Essentials: Your First Workflows",
     "why": "Build your first automations in n8n. You need a free trial or your own install."
    }
   },
   {
    "id": "oracle-ai-foundations",
    "url": "https://mylearn.oracle.com/ou/learning-path/become-an-oci-ai-foundations-associate-2026/163544",
    "by": "Oracle",
    "proof": "certificate",
    "level": "beginner",
    "langs": [
     "en"
    ],
    "topics": [
     "business",
     "data-analysis"
    ],
    "fr": {
     "name": "OCI AI Foundations Associate",
     "why": "Prépare un examen officiel sur les bases de l'IA et les services d'Oracle. Le cours et l'examen sont gratuits."
    },
    "en": {
     "name": "OCI AI Foundations Associate",
     "why": "Prepare for an official exam on AI basics and Oracle's services. Both the course and the exam are free."
    }
   },
   {
    "id": "kaggle-intro-ml",
    "url": "https://www.kaggle.com/learn/intro-to-machine-learning",
    "by": "Kaggle (Google)",
    "proof": "certificate",
    "level": "python",
    "langs": [
     "en"
    ],
    "topics": [
     "data-analysis",
     "coding"
    ],
    "time": {
     "fr": "3 h",
     "en": "3 h"
    },
    "fr": {
     "name": "Intro to Machine Learning",
     "why": "Entraîne tes premiers modèles sur de vraies données, directement dans le navigateur."
    },
    "en": {
     "name": "Intro to Machine Learning",
     "why": "Train your first models on real data, right in the browser."
    }
   },
   {
    "id": "huggingface-agents",
    "url": "https://huggingface.co/learn/agents-course/unit0/introduction",
    "by": "Hugging Face",
    "proof": "certificate",
    "level": "python",
    "langs": [
     "fr",
     "en"
    ],
    "topics": [
     "ai-agents",
     "coding"
    ],
    "time": {
     "fr": "3 à 4 h par semaine",
     "en": "3 to 4 h a week"
    },
    "fr": {
     "name": "AI Agents Course",
     "why": "Crée et teste tes propres agents. Un premier certificat arrive dès la fin de l'unité 1."
    },
    "en": {
     "name": "AI Agents Course",
     "why": "Build and test your own agents. A first certificate comes at the end of unit 1."
    }
   },
   {
    "id": "cs50-ai",
    "url": "https://cs50.harvard.edu/ai/",
    "by": "Harvard",
    "proof": "certificate",
    "level": "python",
    "langs": [
     "en"
    ],
    "topics": [
     "coding"
    ],
    "time": {
     "fr": "7 semaines",
     "en": "7 weeks"
    },
    "fr": {
     "name": "CS50's Introduction to AI with Python",
     "why": "Le plus exigeant de la liste : un projet par semaine. Le certificat de CS50 est gratuit, celui d'edX est payant."
    },
    "en": {
     "name": "CS50's Introduction to AI with Python",
     "why": "The most demanding one here: a project each week. The CS50 certificate is free, the edX one is paid."
    }
   },
   {
    "id": "anthropic-fluency",
    "url": "https://academy.claude.com/courses/ai-fluency-framework-foundations",
    "by": "Anthropic",
    "proof": "badge",
    "level": "beginner",
    "langs": [
     "fr",
     "en"
    ],
    "topics": [
     "productivity",
     "learning"
    ],
    "time": {
     "fr": "4 h",
     "en": "4 h"
    },
    "fr": {
     "name": "AI Fluency: Framework & Foundations",
     "why": "Une méthode pour bien déléguer à l'IA et vérifier ce qu'elle répond."
    },
    "en": {
     "name": "AI Fluency: Framework & Foundations",
     "why": "A method to delegate well to AI and check what it answers."
    }
   },
   {
    "id": "claude-101",
    "url": "https://academy.claude.com/courses/claude-101",
    "by": "Anthropic",
    "proof": "badge",
    "level": "beginner",
    "langs": [
     "fr",
     "en"
    ],
    "topics": [
     "writing",
     "productivity"
    ],
    "time": {
     "fr": "2 h 30",
     "en": "2.5 h"
    },
    "fr": {
     "name": "Claude 101",
     "why": "Prends Claude en main pour le travail de tous les jours."
    },
    "en": {
     "name": "Claude 101",
     "why": "Get started with Claude for everyday work."
    }
   },
   {
    "id": "anthropic-small-business",
    "url": "https://academy.claude.com/courses/ai-fluency-for-small-businesses",
    "by": "Anthropic",
    "proof": "badge",
    "level": "beginner",
    "langs": [
     "en"
    ],
    "topics": [
     "business"
    ],
    "time": {
     "fr": "3 h 30",
     "en": "3.5 h"
    },
    "fr": {
     "name": "AI Fluency for small businesses",
     "why": "Trouve où l'IA peut aider une petite entreprise."
    },
    "en": {
     "name": "AI Fluency for small businesses",
     "why": "Find where AI can help a small business."
    }
   },
   {
    "id": "claude-code-action",
    "url": "https://academy.claude.com/courses/claude-code-in-action",
    "by": "Anthropic",
    "proof": "badge",
    "level": "code",
    "langs": [
     "en"
    ],
    "topics": [
     "coding",
     "web-design"
    ],
    "time": {
     "fr": "1 h",
     "en": "1 h"
    },
    "fr": {
     "name": "Claude Code in Action",
     "why": "Apprends à construire un projet avec Claude Code."
    },
    "en": {
     "name": "Claude Code in Action",
     "why": "Learn to build a project with Claude Code."
    }
   },
   {
    "id": "google-genai-intro",
    "url": "https://www.skills.google/course_templates/536",
    "by": "Google",
    "proof": "badge",
    "level": "beginner",
    "langs": [
     "en"
    ],
    "topics": [
     "learning",
     "productivity"
    ],
    "time": {
     "fr": "45 min",
     "en": "45 min"
    },
    "fr": {
     "name": "Introduction to Generative AI",
     "why": "Le plus court : ce qu'est l'IA générative et comment elle fonctionne."
    },
    "en": {
     "name": "Introduction to Generative AI",
     "why": "The shortest one: what generative AI is and how it works."
    }
   },
   {
    "id": "make-foundation",
    "url": "https://academy.make.com/bundles/foundation",
    "by": "Make",
    "proof": "badge",
    "level": "beginner",
    "langs": [
     "en"
    ],
    "topics": [
     "automation"
    ],
    "time": {
     "fr": "3 h 30",
     "en": "3.5 h"
    },
    "fr": {
     "name": "Make Foundation",
     "why": "Relie tes applications entre elles, sans coder."
    },
    "en": {
     "name": "Make Foundation",
     "why": "Connect your apps to each other, without coding."
    }
   },
   {
    "id": "ibm-ai-fundamentals",
    "url": "https://skillsbuild.org/college-students/course-catalog/artificial-intelligence-fundamentals",
    "by": "IBM SkillsBuild",
    "proof": "badge",
    "level": "beginner",
    "langs": [
     "fr",
     "en"
    ],
    "topics": [
     "learning",
     "business"
    ],
    "time": {
     "fr": "10 h et plus",
     "en": "10 h or more"
    },
    "fr": {
     "name": "Artificial Intelligence Fundamentals",
     "why": "Un tour complet des bases de l'IA, avec des exercices et des quiz notés."
    },
    "en": {
     "name": "Artificial Intelligence Fundamentals",
     "why": "A full tour of AI basics, with exercises and graded quizzes."
    }
   }
  ],
  "creators": [
   {
    "id": "nick-saraev",
    "name": "Nick Saraev",
    "url": "https://www.youtube.com/@nicksaraev",
    "platform": "YouTube",
    "followers": 697000,
    "lang": "en",
    "topics": [
     "automation",
     "ai-agents",
     "business",
     "coding"
    ],
    "fr": {
     "why": "Des cours complets et gratuits sur Claude Code et n8n, et comment en vivre."
    },
    "en": {
     "why": "Full free courses on Claude Code and n8n, and how to make a living from them."
    },
    "pick": true
   },
   {
    "id": "charlie-hills",
    "name": "Charlie Hills",
    "url": "https://charliehills.substack.com",
    "platform": "Substack",
    "followers": 81000,
    "lang": "en",
    "topics": [
     "marketing",
     "writing"
    ],
    "fr": {
     "why": "L'IA pour créer du contenu, surtout sur LinkedIn."
    },
    "en": {
     "why": "AI for creating content, mostly on LinkedIn."
    },
    "pick": true
   },
   {
    "id": "kem-glitch",
    "name": "Kem (@kem_glitch)",
    "url": "https://www.instagram.com/kem_glitch/",
    "platform": "Instagram",
    "followers": 32000,
    "lang": "en",
    "topics": [
     "graphic-design",
     "web-design",
     "data-analysis"
    ],
    "fr": {
     "why": "Code créatif, algorithmes de design et organisation des données."
    },
    "en": {
     "why": "Creative code, design algorithms and data organization."
    },
    "pick": true
   },
   {
    "id": "kaizn-soze",
    "name": "@kaizn_soze",
    "url": "https://www.instagram.com/kaizn_soze/",
    "platform": "Instagram",
    "followers": 12000,
    "lang": "fr",
    "topics": [
     "graphic-design",
     "web-design"
    ],
    "fr": {
     "why": "Technologie créative, avec un point de vue assumé."
    },
    "en": {
     "why": "Creative technology, with a point of view."
    },
    "pick": true
   },
   {
    "id": "kevin-stratvert",
    "name": "Kevin Stratvert",
    "url": "https://www.youtube.com/@kevinstratvert",
    "platform": "YouTube",
    "followers": 4540000,
    "lang": "en",
    "topics": [
     "productivity"
    ],
    "fr": {
     "why": "Des tutoriels simples pour débuter avec les outils de tous les jours."
    },
    "en": {
     "why": "Simple beginner tutorials for everyday tools."
    }
   },
   {
    "id": "andrej-karpathy",
    "name": "Andrej Karpathy",
    "url": "https://www.youtube.com/@AndrejKarpathy",
    "platform": "YouTube",
    "followers": 1840000,
    "lang": "en",
    "topics": [
     "coding",
     "ai-agents"
    ],
    "fr": {
     "why": "Comment les modèles fonctionnent à l'intérieur, expliqué en profondeur."
    },
    "en": {
     "why": "How models work on the inside, explained in depth."
    }
   },
   {
    "id": "tina-huang",
    "name": "Tina Huang",
    "url": "https://www.youtube.com/@TinaHuang1",
    "platform": "YouTube",
    "followers": 1410000,
    "lang": "en",
    "topics": [
     "data-analysis",
     "learning",
     "coding"
    ],
    "fr": {
     "why": "Apprendre l'IA, le code et les données, étape par étape."
    },
    "en": {
     "why": "Learning AI, code and data, step by step."
    }
   },
   {
    "id": "nate-herk",
    "name": "Nate Herk",
    "url": "https://www.youtube.com/@nateherk",
    "platform": "YouTube",
    "followers": 1200000,
    "lang": "en",
    "topics": [
     "automation",
     "ai-agents"
    ],
    "fr": {
     "why": "Des automatisations et des agents construits à l'écran."
    },
    "en": {
     "why": "Automations and agents built on screen."
    }
   },
   {
    "id": "matt-wolfe",
    "name": "Matt Wolfe",
    "url": "https://www.youtube.com/@mreflow",
    "platform": "YouTube",
    "followers": 1050000,
    "lang": "en",
    "topics": [
     "productivity"
    ],
    "fr": {
     "why": "L'actualité de l'IA et les nouveaux outils."
    },
    "en": {
     "why": "AI news and new tools."
    }
   },
   {
    "id": "liam-ottley",
    "name": "Liam Ottley",
    "url": "https://www.youtube.com/@LiamOttley",
    "platform": "YouTube",
    "followers": 881000,
    "lang": "en",
    "topics": [
     "business"
    ],
    "fr": {
     "why": "Lancer une entreprise qui vend des services d'IA."
    },
    "en": {
     "why": "Starting a business that sells AI services."
    }
   },
   {
    "id": "sabrina-ramonov",
    "name": "Sabrina Ramonov",
    "url": "https://www.youtube.com/@sabrina_ramonov",
    "platform": "YouTube",
    "followers": 495000,
    "lang": "en",
    "topics": [
     "marketing",
     "business"
    ],
    "fr": {
     "why": "L'IA pour les réseaux sociaux et les entreprises d'une seule personne."
    },
    "en": {
     "why": "AI for social media and one-person businesses."
    }
   },
   {
    "id": "shubham-sharma",
    "name": "Shubham Sharma",
    "url": "https://www.youtube.com/@shubham_sharma",
    "platform": "YouTube",
    "followers": 335000,
    "lang": "fr",
    "topics": [
     "productivity",
     "automation"
    ],
    "fr": {
     "why": "Les outils d'IA et l'automatisation, en français."
    },
    "en": {
     "why": "AI tools and automation, in French."
    }
   },
   {
    "id": "ludo-salenne",
    "name": "Ludo Salenne",
    "url": "https://www.youtube.com/@LudovicSalenne",
    "platform": "YouTube",
    "followers": 277000,
    "lang": "fr",
    "topics": [
     "marketing",
     "productivity"
    ],
    "fr": {
     "why": "Des tutoriels d'IA pour le marketing, en français."
    },
    "en": {
     "why": "AI tutorials for marketing, in French."
    }
   }
  ],
  "page": {
   "fr": "formation-ia-gratuite-certificat/",
   "en": "en/free-ai-courses-with-certificates/"
  }
 },
 "period": {
  "fr": "du 22 au 29 décembre 2026",
  "en": "December 22 to 29, 2026"
 },
 "starsDate": {
  "fr": "29 décembre 2026",
  "en": "December 29, 2026"
 }
};
