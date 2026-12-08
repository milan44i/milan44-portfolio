export type CaseBlock = {
  heading: string;
  body?: string[];
  bullets?: string[];
};

export type CaseImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type CaseStudy = {
  slug: string;
  title: string;
  kind: string;
  period: string;
  role: string;
  intro: string;
  summary: string; // for metadata
  links: { label: string; href: string }[];
  stack: string[];
  metrics: { value: string; label: string }[];
  gallery?: CaseImage[];
  blocks: CaseBlock[];
};

export const caseStudies: Record<string, CaseStudy> = {
  gamescore: {
    slug: "gamescore",
    title: "GameScore",
    kind: "Solo product · gamescore.cards",
    period: "Shipped 2026 · actively maintained",
    role: "Design, engineering & infrastructure - solo",
    intro:
      "A production PWA for tracking board-game scores: offline-first, no account and no server, with BoardGameGeek search wired in and a paid Pro tier. Designed, built, shipped and operated solo, with Claude Code as the force multiplier.",
    summary:
      "How I designed, built and shipped GameScore solo - an offline-first board-game scoring PWA on Nuxt 4, Dexie and Vercel with a paid Pro tier.",
    links: [{ label: "Visit gamescore.cards", href: "https://gamescore.cards" }],
    stack: ["Nuxt 4", "TypeScript", "Pinia", "Dexie / IndexedDB", "Tailwind", "shadcn-vue", "PWA", "Lemon Squeezy", "Vercel", "Vercel KV"],
    metrics: [
      { value: "0", label: "accounts, servers or sign-ups" },
      { value: "Solo", label: "design → ship → operate" },
      { value: "Pro", label: "paid tier (€9.99, Lemon Squeezy)" },
      { value: "~100", label: "game templates" },
    ],
    gallery: [
      {
        src: "/work/gamescore/bgg-search.png",
        alt: "GameScore game search showing BoardGameGeek results for Wingspan with box art, year and rating",
        caption: "Game search - BoardGameGeek's XML API, proxied and parsed server-side.",
        width: 430,
        height: 932,
      },
      {
        src: "/work/gamescore/live-scoring.png",
        alt: "GameScore live match screen scoring Wingspan for three players, with a per-category breakdown for the leader",
        caption: "Live scoring - the Wingspan template tracks all six end-game categories per player.",
        width: 430,
        height: 932,
      },
       {
        src: "/work/gamescore/victory-card.png",
        alt: "A GameScore Victory Card for a Wingspan match, showing the winner and final standings over the game's box art",
        caption: "The Victory Card - rendered client-side at 1080×1920, ready to share.",
        width: 810,
        height: 1440,
      },
    ],
    blocks: [
      {
        heading: "The problem",
        body: [
          "Board-game groups keep score on scraps of paper and half-broken apps. The good ones assume you're always online; the offline ones can't find your game. I wanted something that loads instantly at a kitchen table with no signal, knows essentially every game in print, and turns a finished match into something worth sharing.",
        ],
      },
      {
        heading: "Constraints that shaped the build",
        bullets: [
          "Offline-first is non-negotiable - scoring happens where Wi-Fi isn't. All state lives on-device; there are no accounts and no cloud sync, with JSON export/import for backup.",
          "Adding a game pulls metadata from BoardGameGeek's API - that lookup must be fast and must never block scoring, so each game's details are snapshotted locally the moment it's added.",
          "It's a solo project with a real cost ceiling - the infrastructure had to be cheap to run and near-zero to operate.",
          "A paid Pro tier means real payments, license checks and a feature boundary that can't leak.",
        ],
      },
      {
        heading: "Key decisions",
        body: [
          "I built on Nuxt 4 for a single TypeScript codebase across rendering, routing and server endpoints, with Pinia for state. The core is local-first: Dexie over IndexedDB holds matches, players and snapshotted game data, so scoring never blocks on the network. BGG search runs through a small Nuxt server route that proxies and parses BoardGameGeek's XML API; the fields that matter are denormalized into the match, so a game's name and box art stay available offline once it's been added.",
          "The whole thing runs on Vercel - Nuxt server routes for BGG search and license verification, with Vercel KV holding Pro license keys (there is no user database). Payments are a one-time €9.99 through Lemon Squeezy, which also handles EU VAT. Pro features sit behind a server-verified license check so the boundary holds even though the app is otherwise offline-capable. Victory Cards are rendered client-side with html-to-image into shareable 1080×1920 images people actually post.",
        ],
      },
      {
        heading: "Architecture at a glance",
        bullets: [
          "Client: Nuxt 4 PWA (@vite-pwa/nuxt), installable, with a service worker caching the offline shell + assets.",
          "Local data: Dexie / IndexedDB as the source of truth for in-progress and historical games - no accounts, no server DB.",
          "Game search: BoardGameGeek XML API via a Nuxt server route (fast-xml-parser); results snapshotted locally on add.",
          "Backend: Vercel-hosted Nuxt server routes; Vercel KV stores Pro license keys.",
          "Monetization: one-time €9.99 via Lemon Squeezy; license verified server-side and fenced behind that check.",
          "Victory Cards: generated client-side with html-to-image (1080×1920); Sentry for monitoring, Umami for analytics.",
        ],
      },
      {
        heading: "Where the AI workflow earned its keep",
        body: [
          "GameScore is the clearest proof of the workflow I write about: a single engineer carrying design, frontend, edge backend, data modelling and ops. Claude Code, driven by my own Claude Code setup, is what made that scope tractable solo - planning loops for features, AI-assisted refactors with guardrails, and a typed memory system so the model kept the thread across long sessions.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "A live, production PWA with a paid tier, shipped and operated by one person. It answers the question every hiring manager eventually asks: can you take something from nothing to production, end to end? Here it is, and you can click it.",
        ],
      },
    ],
  },

  lotusflare: {
    slug: "lotusflare",
    title: "LotusFlare - DNO Cloud Portal",
    kind: "Frontend Engineer · carrier-grade telecom",
    period: "Jun 2025 - present",
    role: "Frontend Engineer - owning analyst-facing portal UIs",
    intro:
      "I own the UIs that let business analysts configure complex data pipelines, reporting and real-time event processing for carrier-grade telecom operators serving millions of subscribers. The work is about making genuinely hard configuration feel manageable - and keeping a large Vue codebase fast and consistent.",
    summary:
      "Owning analyst-facing portal UIs at LotusFlare: an 80% load-time cut, a Vue 3 + Pinia migration, and a 2,000-line editor refactored with zero regressions.",
    links: [{ label: "Company", href: "https://lotusflare.com" }],
    stack: ["Vue 3", "TypeScript", "Pinia", "Vuex", "Vite", "Tailwind", "Docker", "Kubernetes"],
    metrics: [
      { value: "80%", label: "faster initial load (1.2 min → 14 s)" },
      { value: "45%", label: "less complexity, zero regressions" },
      { value: "500+", label: "files brought to one standard" },
      { value: "5", label: "draw.io SVGs → interactive Vue Flow diagrams" },
    ],
    blocks: [
      {
        heading: "Context",
        body: [
          "The DNO Cloud Portal is how operators serving millions of subscribers configure data pipelines, reporting and real-time event processing. LotusFlare is Ericsson-backed, and the stakes match: the interfaces are dense and analysts drive carrier-grade systems through them. My remit is the frontend that makes that power usable.",
        ],
      },
      {
        heading: "Performance: 1.2 minutes → 14 seconds",
        body: [
          "Initial load had crept to roughly 1.2 minutes - unacceptable for a tool people live in all day. I cut it by ~80% to about 14 seconds through dynamic imports, route-level code splitting and Vite build optimizations, shrinking what the browser has to parse and execute before the portal is usable.",
        ],
      },
      {
        heading: "Modernizing the codebase",
        bullets: [
          "Led the Vue 3 Composition API + Pinia migration and authored reusable composables adopted across the team.",
          "Refactored a 2,000-line SinkConfigEditor into a modular, step-based flow - 45% less complexity, zero regressions.",
          "Established codebase standards and reorganized imports across 500+ files for long-term maintainability.",
          "Led the Dataflows migration across frontend and Scala backend: five draw.io SVGs became interactive Vue Flow diagrams as backend-owned content, behind a per-operator flag with a contract test and an ADR. Legacy path deleted.",
          "Upgraded the toolchain to Vite 8 and Vitest 4, and added an oxlint + ESLint pipeline that cut lint CI time.",
          "Architected the team's AI engineering stack: a canonical AGENTS.md as the single source of truth, CLAUDE.md context docs with ADRs, and custom skills.",
        ],
      },
      {
        heading: "Features that ship real capability",
        bullets: [
          "A multi-file S3 upload system with real-time progress, smart error handling and DLQ recovery.",
          "Role-based access control for Reports, with permission-driven UI rendering.",
          "An Application Management UI with cluster-level actions for data-pipeline orchestration.",
        ],
      },
      {
        heading: "The throughline",
        body: [
          "The 80% load-time cut and the zero-regression refactor are the measurable edges of the work, and the AI engineering stack I set up is how the whole team moves faster on it.",
        ],
      },
    ],
  },
};

export const caseStudyList = Object.values(caseStudies);
