/* Shared portfolio content for every theme. Facts checked on 2026-12-05 against git history,
   the public GitHub repos and the resume set. Edit here once; all 10 themes update. */
window.PORTFOLIO = {
  name: "Mohammed Fayaz Hussain",
  short: "Fayaz",
  initials: "MF",
  role: "Software Engineer",
  focus: ["Python", "Django", "React", "AI features"],
  tagline: "I build software people use every day: data pipelines, APIs, dashboards and AI features that turn messy data into clear next steps.",
  location: "Bengaluru, India",
  status: "Open to software engineering roles",
  email: "mdfayazh02@gmail.com",
  github: "https://github.com/muharib-0",
  linkedin: "https://www.linkedin.com/in/fayaz-hussain-63692325b",
  resume: "resume.pdf",

  about: [
    "I'm a software engineer in Bengaluru who likes building things people actually use. At TYCHR I build the marketing platform's products end to end: CRM lead analytics, ad-click-to-lead tracing, Google and Meta Ads performance tracking, competitor research and Script Studio, an AI ad-script generator, on Django, PostgreSQL, Celery and React + TypeScript.",
    "I care about whether the numbers are right. Much of my best work is in the unglamorous parts: knowing when a scraper silently failed, matching each lead to the ad that brought it, and making sure only the right people can see the data.",
    "I build with AI coding tools every day (Claude Code) and treat them as leverage, not a replacement for understanding what I ship."
  ],

  stats: [
    { value: 42, suffix: "%", label: "good-lead rate from Google Ads, vs 23% from Meta", note: "CRM lead analytics" },
    { value: 94, suffix: "%", label: "Google-click leads tied to an exact keyword", note: "ad click → CRM tracing" },
    { value: 22, suffix: "%", label: "of all commits on TYCHR's platform", note: "2nd-largest contributor" },
    { value: 74, suffix: "%", label: "of logged product decisions made or co-made by me", note: "decision logs" }
  ],

  experience: [
    {
      role: "Full Stack Developer",
      org: "TYCHR",
      period: "Sep 2026 – Present",
      where: "Bengaluru",
      points: [
        "Took over and rebuilt the CRM lead-analytics product used to judge marketing spend: one \"good lead\" rule across every tab, 5-minute Google-Sheet syncs and enrolments verified against student forms. Across all CRM leads it showed Google Ads leads were ~2x as likely to be good as Meta leads (42% vs 23%).",
        "Built lead tracing from ad click to CRM: first-touch gclid/UTM cookies on the Next.js sites, GTM/GA4 form-submit tracking per page, and a parser tying each lead to its campaign, keyword or Meta ad. Only 17% of Google-click leads had been labelled Google; now all are, and 94% join to an exact keyword.",
        "Built Script Studio, an AI ad-script generator for Meta that learns from our best-performing scripts, hooks and CTAs and from competitors' proven ads, and turns the team's approvals into rules for the next run.",
        "Built a Meta creative-intelligence pipeline that reads every own and competitor video ad and ranks every creative element by proof, plus Meta reporting with cost per good lead for every ad.",
        "Built the Google Ads performance tracking engine: every campaign across today, yesterday, 7 and 30 days, classified as working, slipping, no result or too early.",
        "Built a competitor and market-research engine on 7 data sources with city-level probes and OCR on image ads; 2nd-largest contributor to the platform (22% of all commits on main)."
      ]
    },
    {
      role: "Django Backend Intern",
      org: "Wyreflow Technologies",
      period: "Feb 2026 – May 2026",
      where: "Bengaluru",
      points: [
        "Built backend features for CRTD, a production mass-hiring platform; owned the Accounts module and the Pre-Application workflow.",
        "Designed 4-tier role-based access across 9 modules, with Redis-backed instant session invalidation.",
        "Built JWT + OTP auth, integrated Razorpay webhooks, fixed a production signature-verification bug and removed race conditions with database locking."
      ]
    }
  ],

  caseStudies: [
    {
      id: "crm",
      title: "CRM Lead Analytics",
      org: "TYCHR · private code",
      summary: "One honest answer to \"which marketing brings good students?\"",
      problem: "The CRM's lead tabs each counted a \"good lead\" differently, so channels could not be compared fairly.",
      approach: "Took over the product and rebuilt it: one good-lead rule shared by every tab, Google-Sheet syncs every 5 minutes that never fail as a whole, enrolments verified against student forms, and cost per good lead per channel.",
      result: "Across all CRM leads it showed Google Ads leads were ~2x as likely to be good as Meta leads (42% vs 23%).",
      stack: ["Django", "PostgreSQL", "Celery", "Google Sheets", "React"]
    },
    {
      id: "tracing",
      title: "Ad Click → CRM Lead Tracing",
      org: "TYCHR · private code",
      summary: "Every lead now knows which ad brought it.",
      problem: "Leads reached the CRM with no reliable link to the campaign, keyword or Meta ad that produced them; only 17% of Google-click leads were even labelled Google.",
      approach: "First-touch gclid/UTM cookies on the Next.js sites, GTM/GA4 form-submit tracking per landing page, and a parser that maps each lead to its campaign, ad group, keyword or Meta ad, with a data migration for old leads.",
      result: "All Google-click leads are labelled Google and 94% join to an exact keyword, so cost per good lead works down to keyword level.",
      stack: ["Next.js", "GTM / GA4", "Regex", "Django migrations"]
    },
    {
      id: "script-studio",
      title: "Script Studio",
      org: "TYCHR · private code",
      summary: "An AI ad-script generator that learns from what actually performs.",
      problem: "Generic AI ad copy ignores what has already worked for us and invents claims nobody can back up.",
      approach: "Feeds the model our best-performing scripts, hooks and CTAs plus competitors' proven ads; writes and scores two variations per brief; blocks any claim number not backed by an approved result; turns the team's approvals and reasons into rules for the next run.",
      result: "Scripts grounded in our own winners, with every number traceable to a real result.",
      stack: ["Django", "LLMs", "Prompt design", "React"]
    },
    {
      id: "creative",
      title: "Meta Creative Intelligence",
      org: "TYCHR · private code",
      summary: "What every ad says, and whether it worked.",
      problem: "The hooks, offers and CTAs that win were buried inside hundreds of video ads, ours and competitors'.",
      approach: "Reads every own and competitor video ad (speech + on-screen text), breaks it into hook, proof, offer and CTA, and ranks each element by proof: CRM lead quality for ours, ad longevity for rivals. Meta reporting adds cost per good lead for every ad.",
      result: "Every creative element ranked by proof, with 94% median agreement between the speech and on-screen readings.",
      stack: ["Python", "Speech-to-text", "Vision models", "Meta API"]
    },
    {
      id: "performance",
      title: "Performance Tracking Engine",
      org: "TYCHR · private code",
      summary: "How every Google Ads campaign is doing, on one screen.",
      problem: "Campaign performance was spread across many pages and date ranges.",
      approach: "One executive screen tracking spend, results and every campaign across today, yesterday, 7 and 30 days with same-weekday comparisons, classifying each as working, slipping, no result or too early, with every number drilling down to its rows.",
      result: "The general manager sees how Google Ads is doing, and where to act, on one screen.",
      stack: ["Django", "Google Ads API", "React", "TypeScript"]
    },
    {
      id: "competitors",
      title: "Competitor & Market Research Engine",
      org: "TYCHR · private code",
      summary: "Who bids on our keywords, what they promise, and in which city.",
      problem: "Google doesn't hand you competitors' ads, and a source that silently fails looks exactly like \"this keyword has no ads\".",
      approach: "7 data sources (Google Ads API, search scraping, Ads Transparency Center, SerpApi, DataForSEO, Apify Meta Ad Library, Google Trends) behind a router that uses free sources first and caps paid ones per day; city-level search probes; OCR on image ads; every read gets a verdict, so a broken source shows up as a failure, not as \"no ads\".",
      result: "One competitor and demand feed across Google and Meta, backed by an extensive unit-test suite.",
      stack: ["Python", "SerpApi", "DataForSEO", "Apify", "OCR", "Celery", "Django"]
    }
  ],

  projects: [
    {
      title: "Mediflow",
      kind: "Full stack",
      desc: "Hospital management system: Django REST API + React, JWT and role-based access for patients, doctors and admins, double-booking-safe appointments (row locks in atomic transactions), Google Calendar sync and AWS Lambda emails.",
      stack: ["Django", "DRF", "React", "PostgreSQL", "AWS Lambda"],
      link: "https://github.com/muharib-0/Mediflow"
    },
    {
      title: "AI Reply Assistant",
      kind: "AI",
      desc: "Reads Gmail through OAuth, uses Gemini to decide which emails need a reply, drafts replies with OpenAI (gpt-4o-mini) and sends them back through the Gmail API from a dashboard.",
      stack: ["Django", "Gmail API", "Gemini", "OpenAI"],
      link: "https://github.com/muharib-0/Ai_reply_assistant"
    },
    {
      title: "Interaction Ledger",
      kind: "Data",
      desc: "Messy-data ingestion pipeline: lead CSVs and event JSONL into SQLite with normalisation, schema validation, de-duplication, per-file idempotency (sha256), PII encryption and 94 tests.",
      stack: ["Python", "SQLite", "pytest"],
      link: "https://github.com/muharib-0/sde-assignment-junior-2026"
    },
    {
      title: "Unified ATS API",
      kind: "Integration",
      desc: "One clean API over Zoho Recruit (jobs, candidates, applications) using OAuth, deployed as AWS Lambda functions with the Serverless Framework.",
      stack: ["Python", "AWS Lambda", "Serverless", "OAuth"],
      link: "https://github.com/muharib-0/UNIFIED-ATS-INTEGRATION"
    },
    {
      title: "Finance Dashboard API",
      kind: "Backend",
      desc: "DRF backend for an internal finance dashboard: JWT auth, Viewer / Analyst / Admin access, financial records CRUD and dashboard analytics, containerised with Docker.",
      stack: ["Django", "DRF", "JWT", "Docker"],
      link: "https://github.com/muharib-0/company-finance-project"
    },
    {
      title: "Binance Futures Bot",
      kind: "Fintech",
      desc: "Command-line bot for MARKET, LIMIT and STOP_LIMIT orders on the Binance Futures Testnet, with full input validation, exact Decimal rounding, structured logging and 98 tests.",
      stack: ["Python", "Binance API", "pytest"],
      link: "https://github.com/muharib-0/Binance-trade-bot"
    },
    {
      title: "Jarnox Stock Analyzer",
      kind: "Data",
      desc: "NSE stock analysis: FastAPI + pandas (yfinance) backend with moving averages, daily returns and volatility, and a Chart.js frontend.",
      stack: ["FastAPI", "pandas", "Chart.js"],
      link: "https://github.com/muharib-0/jarnox-stock-analyzer"
    },
    {
      title: "Ads Data Pipeline",
      kind: "Data",
      desc: "Learning project in data engineering: DuckDB + dbt, raw → staging → marts, 12 SQL models and 26 data tests (grain, relationships, de-duplication).",
      stack: ["DuckDB", "dbt", "SQL"],
      link: ""
    }
  ],

  skills: [
    { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL"] },
    { group: "Backend", items: ["Django", "DRF", "FastAPI", "Celery", "Redis", "PostgreSQL", "REST APIs", "JWT / OTP auth"] },
    { group: "Frontend", items: ["React 19", "Next.js", "TanStack Query", "Tailwind CSS"] },
    { group: "AI", items: ["Claude", "Gemini", "OpenAI", "Prompt engineering", "Structured output", "Vision models", "Speech-to-text"] },
    { group: "Data & marketing", items: ["Google Ads API", "Meta Marketing API", "GA4 / GTM", "Apify", "DataForSEO", "DuckDB", "dbt", "pandas"] },
    { group: "Infra & tools", items: ["Docker", "AWS (EC2, Lambda)", "NGINX", "GitHub Actions", "Linux", "Git", "Claude Code"] }
  ],

  education: {
    degree: "B.E., Electronics and Communication Engineering",
    school: "Dr. Ambedkar Institute of Technology, Bengaluru",
    year: "2026",
    grade: "CGPA 8.14 / 10"
  },

  /* Who I am as an engineer. */
  identity: [
    { title: "Builder", line: "I ship end to end: data pipelines, APIs, dashboards and AI features that real people use." },
    { title: "Product thinker", line: "I decide with evidence and write down why, ask whether anyone uses what we built, and cut what they don't." }
  ],

  /* How I work with AI. Every proof line is counted from my own records (feature docs, decision logs,
     production log, git history) on 2026-12-05. */
  howIWork: {
    intro: "I build with AI every day, openly. The AI writes a lot of the code; my job is the part that decides whether the software is right: the decisions, the context, the checks and the product call. Since November, 89% of my commits carry a \"Co-Authored-By: Claude\" line, because I'd rather show how I work than hide it.",
    principles: [
      { icon: "◆", title: "I make the calls, and write them down",
        text: "Every decision gets one line: what was decided, who decided it, why, and what was rejected. Changing my mind means a new line that names the old one, never an edit.",
        proof: "Every feature has a decision log: 47% of decisions are mine, 27% made together with Claude, 21% Claude's." },
      { icon: "▤", title: "Context is a system, not memory",
        text: "Each feature keeps a short CONTEXT.md (the current state, under 80 lines) and an append-only DECISIONS.md, so any AI session or teammate starts with full context. I run several AI sessions in parallel, each on its own feature.",
        proof: "Every feature I work on is documented this way, plus a running log of production pitfalls written as symptom → cause → fix." },
      { icon: "➜", title: "I direct the AI with rules",
        text: "I write the rules my AI agents follow: analysis before building, check every claim with a tool before answering, show \"N of M\" next to every percentage, touch only what the task needs, never delete a feature (switch it off behind a flag).",
        proof: "Written as hard rules into the project's CLAUDE.md and my AI assistant's long-term memory, so every session follows them." },
      { icon: "✓", title: "Trust, then verify",
        text: "Tests, type checks and numbers recomputed by hand before I call something done. When the AI's answer and the data disagree, I re-measure instead of arguing.",
        proof: "Unit tests across every module I work in, run before anything is called done." },
      { icon: "⛨", title: "Careful with production",
        text: "Production is read-only unless a change is approved. Every visit, even a read-only one, is logged in plain English so a non-technical CEO can follow what was done, why, and how to undo it.",
        proof: "100% of production visits logged, each with why, what changed and how to roll back." },
      { icon: "⌕", title: "Read the code, find what's missing",
        text: "I read code I didn't write to find the gap, not just the bug.",
        proof: "Found only 17% of Google-click leads were labelled Google, found the CRM tabs used different definitions of a good lead and unified them, and ran a full backend reliability audit." },
      { icon: "◎", title: "Product thinking over feature count",
        text: "An alert system had a backlog where 83% of open alerts were marked critical, and nobody was acting on them. Instead of adding more alerts, I switched it off behind a flag, kept the code and data, and kept the uptime and budget checks people did rely on.",
        proof: "Decisions D05 and D09, 18 Nov 2026." },
      { icon: "✎", title: "Always learning",
        text: "I use AI as a coach as well as a coder. I'm learning data engineering with DuckDB and dbt through exercises where the tests come first and I write the SQL.",
        proof: "Ads Data Pipeline: 12 SQL models, 26 data tests." }
    ],
    loop: [
      { step: "Understand", text: "Read the code and the real data first; write down what exists and what's missing." },
      { step: "Decide", text: "Choose with the user in mind; log who decided, why, and what was rejected." },
      { step: "Direct", text: "Brief the AI with context, rules and a narrow scope." },
      { step: "Verify", text: "Tests, type checks and numbers recomputed; nothing is done on the AI's word." },
      { step: "Ship", text: "Small commits, risky changes behind a flag, always a way to roll back." },
      { step: "Record", text: "Update CONTEXT.md and DECISIONS.md so the next session starts with full context." }
    ]
  }
};

/* Contribution snapshot, measured 2026-12-05: GitHub public calendar + TYCHR git history. */
window.PORTFOLIO.contributions = {"snapshot": "2026-12-05", "note": "GitHub and TYCHR's company GitLab are counted separately and not added together, because some work is mirrored to both.", "github": {"user": "muharib-0", "url": "https://github.com/muharib-0", "total": 434, "from": "2025-11-30", "to": "2026-12-05", "activeDays": 65, "longestStreak": 6, "busiest": {"date": "2026-10-05", "count": 22}, "publicRepos": 12, "days": [0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 17, 0, 0, 0, 0, 0, 7, 0, 0, 0, 0, 0, 0, 2, 1, 0, 0, 0, 0, 9, 18, 3, 0, 0, 0, 0, 0, 0, 14, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 8, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 5, 0, 7, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 9, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 14, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 2, 1, 0, 2, 0, 4, 4, 3, 6, 12, 11, 0, 22, 14, 0, 15, 0, 0, 0, 18, 1, 0, 9, 0, 0, 6, 0, 17, 19, 8, 0, 7, 19, 7, 4, 0, 5, 0, 0, 0, 3, 7, 0, 7, 4, 0, 2, 16, 5, 8, 0, 3, 0, 0, 1, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]}, "tychr": {"since": "2026-09-21", "rank": "2nd-largest contributor", "commitShare": 22, "activeDayPct": 64, "aiPctSinceNov": 89, "featuresDocumentedPct": 100, "decisionsMinePct": 74}};
