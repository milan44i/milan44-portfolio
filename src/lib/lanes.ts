// The two halves of what I build. Each case is the same four beats so the eye can
// compare them: problem, what I built, what the AI actually did, the result.
// Rendered by the "What I build" section and, for A1, by /work/pipeline.

export type LaneCase = {
  id: string;
  title: string;
  kicker: string;
  problem: string;
  built: string;
  ai: string;
  result: string;
  href?: string;
  hrefLabel?: string;
  tag?: string;
};

export type Lane = {
  id: string;
  label: string;
  blurb: string;
  cases: LaneCase[];
};

export const lanes: Lane[] = [
  {
    id: "ai",
    label: "AI & automation",
    blurb: "Systems that find the work, do it, and check their own output.",
    cases: [
      {
        id: "pipeline",
        title: "The site-generation pipeline",
        kicker: "case 01 · 45 bespoke sites",
        problem:
          "Thousands of small businesses have a website that is broken, invisible to search, or twelve years old. Nobody is going to tell them, and none of them are going to find me.",
        built:
          "The first version was a crawler that scored their existing site across about thirty checks, a generative engine and automated Cloudflare deploys. I then rebuilt it as a bespoke system: a site is built only when a business asks for one, as a standalone site designed from that business's own story.",
        ai: "A supervising agent hands each site to a build worker with a written brief. Agents that did not build it review it in two stages: a fast check before anyone sees the site, then a background review of clicks, layout, facts, copy, search terms and Safari.",
        result:
          "45 bespoke sites built on request, each reviewed by agents that did not build it.",
        href: "/work/pipeline",
        hrefLabel: "Read the case study",
      },
      {
        id: "anti-convergence",
        title: "The anti-convergence eval",
        kicker: "case 02 · first version · no two alike",
        problem:
          "Ask a model for two hundred bespoke designs and you get two hundred variations of the same one. Every site being unique is the entire product promise, so convergence is not a quality issue, it is a refund.",
        built:
          "A fingerprint registry. Every design declared eight axes: layout archetype, hero pattern, type pairing, palette family, texture, imagery treatment, price-list presentation, micro-motion.",
        ai: "The model proposed the design; the registry vetoed it. A new theme could share at most one axis with any single existing entry, and the build gate refused a theme whose entry was missing or dishonest.",
        result:
          "210 shipped sites and the veto still had room. It also caught two CSS prefix collisions that were silently rendering one design with another's colors.",
      },
      {
        id: "schedule",
        title: "The scheduled scout and outreach",
        kicker: "case 03 · 8 countries, 9 mailboxes",
        problem:
          "A site built on request needs a request first. Finding the businesses and writing to them is daily work, and it has to happen without me.",
        built:
          "Scheduled jobs. Nightly scouts screen up to 800 businesses in 8 countries and keep the ones with no website, an email and a phone. A morning job sends the day's mail up to a daily cap, with one follow-up seven days later. A reply job reads the mailboxes six times a day and records each answer.",
        ai: "Agents scout and research. The check that decides whether a business really has no site is deterministic, with no model in it, and a business whose site cannot be settled is not emailed.",
        result:
          "Outreach in 8 countries from 9 mailboxes, warming up to 450 emails a day. The first version also built unattended overnight: 80+ sites over 15 nightly runs, best night 9 of 9.",
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    blurb: "Interfaces that hold up under real complexity, and stay fast doing it.",
    cases: [
      {
        id: "lotusflare",
        title: "LotusFlare · DNO Cloud Portal",
        kicker: "case 01 · carrier-grade telecom",
        problem:
          "Business analysts at carrier-grade telecom operators need to configure data pipelines, reporting and real-time event processing without touching code, and the portal took 1.2 minutes to load.",
        built:
          "I own the Data Hub frontend on the DNO Cloud Portal: data-dense configuration UIs, a step-based editor flow, and a multi-file S3 upload with per-file progress and DLQ recovery.",
        ai: "The AI work here is the workflow, not the product: I architected the team's AI engineering stack - a canonical AGENTS.md as the single source of truth, CLAUDE.md context docs with ADRs, and custom skills - and the team develops with it.",
        result:
          "Load time down 80% to 14 seconds. A 2,000-line editor refactored to 45% less complexity with zero regressions. Led the Vue 3 + Pinia migration; composables adopted team-wide.",
        href: "/work/lotusflare",
        hrefLabel: "Read the case study",
      },
      {
        id: "gamescore",
        title: "GameScore",
        kicker: "case 02 · shipped solo",
        problem:
          "Board-game scoring is paper, phones die, and nobody keeps a group's history.",
        built:
          "An offline-first PWA that needs no account and no server: flexible scoring, about 100 game templates, shareable Victory Cards, play-group stats, and a paid Pro tier with licensing.",
        ai: "Designed, built and shipped solo with Claude Code as the force multiplier, including the payments and licensing path.",
        result: "Live at gamescore.cards, with a paid Pro tier. Design to deployment, one person.",
        href: "/work/gamescore",
        hrefLabel: "Read the case study",
        tag: "built with Claude Code",
      },
      {
        id: "pointone",
        title: "PointOne analytics platform",
        kicker: "case 03 · data-dense UI",
        problem:
          "An analytics product with a data table that had to filter, sort, edit inline and select rows, over charts that had to stay fast.",
        built:
          "The analytics dashboard and the DataTable, plus the migration from Redux Toolkit to TanStack Query.",
        ai: "None - this one predates the workflow, and it is here because the frontend half of the job is not all AI-assisted.",
        result:
          "Build time down 40% (18.8 → 11.4 s) and the main bundle down 53% (1,834 → 858 kB) via route-based code splitting.",
      },
    ],
  },
];

export const laneById = (id: string) => lanes.find((l) => l.id === id);
export const caseById = (id: string) =>
  lanes.flatMap((l) => l.cases).find((c) => c.id === id);
