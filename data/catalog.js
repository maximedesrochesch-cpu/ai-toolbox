/* Fichier généré par scripts/build_catalog.py : ne pas modifier à la main. */
window.TOOLBOX = {
 "tools": [
  {
   "id": "project-brain",
   "type": "skill",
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
   "id": "t-dsh-go",
   "type": "app",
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
 "period": {
  "fr": "du 22 au 29 décembre 2026",
  "en": "December 22 to 29, 2026"
 },
 "starsDate": {
  "fr": "29 décembre 2026",
  "en": "December 29, 2026"
 }
};
