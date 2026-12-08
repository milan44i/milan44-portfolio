// All portfolio content lives here. Edit copy in one place; pages render from it.

export type Metric = { value: string; label: string; note?: string };
export type MetricGroup = { label: string; metrics: Metric[] };

// Two halves, four each: the strip has to prove both identities at a glance.
export const metricGroups = (liveClients: number): MetricGroup[] => [
  {
    label: "AI & automation",
    metrics: [
      { value: "45", label: "bespoke sites built on request", note: "each reviewed by agents that did not build it" },
      { value: String(liveClients), label: "live paying clients", note: "a web studio taken from idea to paying product" },
      { value: "8", label: "countries the outreach reaches", note: "9 mailboxes · up to 800 businesses screened a night" },
      { value: "0", label: "sign-ups or servers needed to score a game", note: "GameScore · offline-first PWA · paid Pro" },
    ],
  },
  {
    label: "Frontend",
    metrics: [
      { value: "80%", label: "faster portal load", note: "1.2 min → 14 s" },
      { value: "53%", label: "smaller main bundle", note: "1,834 → 858 kB" },
      { value: "40%", label: "faster builds", note: "18.8 → 11.4 s" },
      { value: "45%", label: "less complexity in a 2,000-line editor", note: "zero regressions" },
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  kind: string;
  blurb: string;
  stack: string[];
  href?: string;
  caseStudy?: string;
  featured?: boolean;
  year: string;
};

export const projects: Project[] = [
  {
    slug: "site-pipeline",
    name: "Potpis Studio",
    kind: "potpisstudio.com · Founder · Jul 2026 - Present",
    blurb:
      "A web studio for small businesses that I took from idea to live paying clients, owning every part: product, engineering, design, pricing, sales, marketing, billing and legal. Scheduled jobs screen up to 800 businesses a night in 8 countries and email the qualified ones from 9 mailboxes. Agents do the building: a supervising agent hands each site to a build worker with a written brief, and agents that did not build it review it before anyone sees it. 45 bespoke sites so far.",
    stack: ["Astro", "Node", "TypeScript", "Cloudflare Pages / Workers / D1 / R2", "Playwright", "Claude Code agents"],
    year: "2026",
  },
  {
    slug: "gamescore",
    name: "GameScore",
    kind: "gamescore.cards",
    blurb:
      "A production PWA for board-game score-tracking - offline-first, no account and no server, about 100 game templates, and a paid Pro tier with shareable Victory Cards. Designed, built and shipped solo with Claude Code.",
    stack: ["Nuxt 4", "TypeScript", "Pinia", "Dexie / IndexedDB", "Tailwind", "Lemon Squeezy", "Vercel"],
    href: "https://gamescore.cards",
    caseStudy: "/work/gamescore",
    featured: true,
    year: "2026",
  },
  {
    slug: "sitescore",
    name: "SiteScore",
    kind: "sitescore.pages.dev",
    blurb:
      "An on-page SEO auditor running entirely on Cloudflare's edge: 25+ checks across 7 analyzers plus PageSpeed Insights, shareable reports and an embeddable widget.",
    stack: ["Nuxt", "Cloudflare Workers", "D1", "KV", "R2"],
    href: "https://sitescore.pages.dev",
    year: "2026",
  },
];

export type Role = {
  company: string;
  team?: string;
  title: string;
  period: string;
  summary?: string;
  stack: string[];
  highlights: string[];
  caseStudy?: string;
  featured?: boolean;
};

export const experience: Role[] = [
  {
    company: "LotusFlare",
    team: "DNO Cloud Portal",
    title: "Frontend Engineer",
    period: "Jun 2025 - Present",
    summary:
      "Own the UIs that let business analysts configure data pipelines, reporting and real-time event processing for carrier-grade telecom operators serving millions of subscribers.",
    stack: ["Vue 3", "TypeScript", "Pinia", "Vite", "Tailwind", "Scala", "Docker", "Kubernetes"],
    caseStudy: "/work/lotusflare",
    featured: true,
    highlights: [
      "Architected the team's AI engineering stack: a canonical AGENTS.md as the single source of truth, CLAUDE.md context docs with ADRs, and custom skills, now the workflow the team develops with.",
      "Cut portal initial load time by 80% (1.2 min to 14 s) via dynamic imports, route-level splitting and Vite optimizations.",
      "Led the Vue 3 Composition API and Pinia migration; authored reusable composables adopted team-wide.",
      "Refactored a 2,000-line SinkConfigEditor into a modular, step-based flow: 45% less complexity, zero regressions.",
      "Shipped analyst-facing features end-to-end: multi-file S3 upload with DLQ recovery, RBAC for Reports, and an Application Management UI with cluster-level actions.",
      "Led the Dataflows migration across frontend and Scala backend: five draw.io SVGs became interactive Vue Flow diagrams as backend-owned content, behind a per-operator flag with a contract test and an ADR. Legacy path deleted.",
      "Upgraded the portal toolchain to Vite 8 and Vitest 4, and added an oxlint + ESLint pipeline that cut lint CI time.",
    ],
  },
  {
    company: "DEVersity",
    title: "Frontend Engineer",
    period: "Apr 2024 - Jun 2025",
    summary: "PointOne, a data-analysis platform; Aktivizam, a social platform; Romotioncam, blade inspection.",
    stack: ["React", "Next.js", "TypeScript", "Nx", "TanStack Query", "TanStack Table", "Tailwind"],
    highlights: [
      "PointOne: built the analytics dashboard and a DataTable with filtering, sorting, inline editing and row selection.",
      "Drove the Redux Toolkit to TanStack Query migration.",
      "Cut build time 40% (18.8 to 11.4 s) and the main bundle 53% (1,834 to 858 kB) via build optimizations and route-based code splitting.",
      "Aktivizam: built the core UI end to end (feed, filters, forms, tags, event calendar) and admin tools (analytics, settings), and led the i18n rollout.",
    ],
  },
  {
    company: "Connect The Dots",
    title: "Junior Frontend Engineer",
    period: "Apr 2023 - Mar 2024",
    summary: "AI relationship-intelligence platform.",
    stack: ["Vue 3", "TypeScript", "Pinia", "TanStack Query", "Storybook", "Vitest"],
    highlights: [
      "Refactored a legacy Vue UI and modernized the frontend architecture.",
      "Built a reusable component library (Table, Input, Accordion, Checkbox) pixel-matched to Figma, with unit and integration tests.",
    ],
  },
];

// The title line on the résumé and the printed CV.
export const resumeTitle = "AI Builder & Product Engineer · Vue · React · TypeScript · Multi-agent workflows";

export type AICapability = { title: string; body: string };

export const aiEdge = {
  lede:
    "The interesting question is not how I get a model to write code. It is what I do on the day it is confidently wrong.",
  // Six things I actually do daily, one measured sentence each.
  capabilities: [
    {
      title: "I run a fleet, not a chat",
      body: "A supervising agent and many workers, each with a written brief and its own copy of the repo. About 180 task records since late August 2026, typically 4 to 8 workers alive at once.",
    },
    {
      title: "Skills are my unit of work",
      body: "Reusable skills instead of prompts: implement-ticket into create-pr into fix-pr-checks into resolve-conflicts, chained across a whole sprint. Each one carries its own rules, checks and definition of done.",
    },
    {
      title: "Gates, not vibes",
      body: "Engine changes pass independent review, tests, docs, lint, PR and CI before they land. On one change the review ran five fix rounds before the tests were allowed to start.",
    },
    {
      title: "I review on a board, not in a chat",
      body: "Plans and diffs become annotatable pages. I draw on a screenshot and the marks go back to the worker as instructions: one logo round was 12 annotations, 12 fixes, one redeploy.",
    },
    {
      title: "Schedules do the routine",
      body: "Scheduled jobs scout new businesses every night, send the morning's mail up to a daily cap and read the replies six times a day. The first version also built sites overnight: 80+ over 15 nightly runs.",
    },
    {
      title: "I assume it is wrong, then check",
      body: "A claim about someone else's business renders only with a dated, sourced check behind it, and a negative verdict needs two independent measurements. The unchecked version was wrong in 78 of 161 messages.",
    },
  ] as AICapability[],
};

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  { label: "AI & automation", items: ["AI agents", "LLM tooling", "Agentic workflows", "Web scraping", "Web crawling", "Technical SEO", "Schema.org / JSON-LD"] },
  { label: "Languages", items: ["TypeScript", "JavaScript", "HTML5", "CSS3", "SQL"] },
  { label: "Frameworks & UI", items: ["Vue 3", "React", "Next.js", "Nuxt", "Astro", "Node.js", "Tailwind", "shadcn/ui"] },
  { label: "State & Data", items: ["Pinia", "Vuex", "TanStack Query", "Redux Toolkit"] },
  { label: "Tooling & Infra", items: ["Cloudflare Workers / Pages / D1 / R2", "Vite", "Playwright", "Vitest", "Storybook", "Docker", "Vercel", "Git"] },
];

export const education = [
  { school: "University of Belgrade, ETF", detail: "B.Sc. Systems Engineering · GPA 8.75 / 10", period: "2018 - 2022" },
  { school: "Mathematical Grammar School, Belgrade", detail: "GPA 4.7 / 5", period: "2014 - 2018" },
];

// The resume and the printed CV share one profile paragraph; the landing page
// About section keeps its own two, so this is deliberately not about.paragraphs[0].
export const resumeProfile =
  "AI builder and product engineer with 4+ years in Vue, React and TypeScript, building clean, scalable, high-performance web applications on component-based architecture and UI/UX best practices. On my own time I build products from zero to one, end to end, and own the business side too: Potpis Studio, an agent-run web studio taken from idea to 6 paying clients, and GameScore, a PWA with a paid Pro tier.";

export const about = {
  paragraphs: [
    "I'm a frontend engineer based in Belgrade, with 4+ years across Vue, React and TypeScript. I care about component architecture, measurable performance, and interfaces that hold up under real-world complexity - like the analyst-facing tooling I own at LotusFlare for carrier-grade telecom operators.",
    "For the past year, on my own time, I have been building AI systems end to end. A supervised fleet of coding agents builds each website on request, and agents that did not build it review it. 45 so far. I design the system and write the rules, and the agents do the volume.",
  ],
};
