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
        title: "A web studio run by AI agents",
        kicker: "case 01 · 45 bespoke sites",
        problem:
          "Many small businesses have no website, or one that is broken, missing from Google or twelve years old. Most of them never go looking for someone to fix it.",
        built:
          "A web studio for small businesses that I run on my own time. A business asks for a site and gets one made only for it: researched from its public information, designed around its own story, built, checked and put online. I also run the business around it: pricing, sales, invoicing and legal.",
        ai: "AI coding agents do the building and I supervise. One agent hands each site to a builder agent with a written brief. Other agents, which did not build the site, then check it twice: a quick check before anyone sees it, then a longer one covering every link, the layout on phones, the facts, the text and how it looks in Safari.",
        result:
          "45 bespoke sites built on request so far, each checked by agents that did not build it. The studio went from an idea to live paying clients.",
        href: "/work/pipeline",
        hrefLabel: "Read the case study",
      },
      {
        id: "anti-convergence",
        title: "Keeping every design different",
        kicker: "case 02 · no two sites alike",
        problem:
          "Ask an AI model for two hundred website designs and you get two hundred versions of the same one. The studio promises every business its own look, so look-alike sites would break that promise.",
        built:
          "A written record of every design. Each new site had to describe itself on eight points: page layout, opening section, fonts, colours, texture, photo style, price list and motion.",
        ai: "The model proposed a design and an automatic check compared it with every earlier one. A design that matched an existing site on more than one of the eight points was rejected, and a site with a missing or false description could not be built.",
        result:
          "No two sites built under this check match on more than one of the eight points. The check also caught two bugs that were showing one site in another site's colours.",
      },
      {
        id: "schedule",
        title: "Finding customers on a schedule",
        kicker: "case 03 · 3,000+ businesses contacted",
        problem:
          "A site built on request needs a request first. Finding businesses and writing to them is daily work, and it has to happen without me.",
        built:
          "Programs that run on a timer. Every night they look through up to 800 businesses in 8 countries and keep the ones with no website, a public email and a phone number. Each morning those businesses get one offer by email and one reminder a week later. Another program reads the replies six times a day and records each answer.",
        ai: "AI agents do the searching and the research. The final check, whether a business really has no website, is ordinary code with no AI in it, and a business the check cannot settle gets no email.",
        result:
          "More than 3,000 businesses contacted by December 2026 in Serbia, the UK, Ireland and the US. France, Australia, Canada and New Zealand were added that month. Nine mailboxes send the offers, each capped at 50 emails a day.",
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
