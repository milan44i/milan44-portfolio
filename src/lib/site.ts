// Single source of truth for identity + outbound links.

export const site = {
  name: "Milan Stanković",
  handle: "milan44",
  role: "Frontend engineer building multi-agent workflows",
  tagline: "Agent workflows · generative pipelines · Vue · React · TypeScript",
  location: "Belgrade, Serbia",
  city: "Belgrade",
  timezone: "CET",
  availability: "Open to remote",
  email: "mln6stankovic@gmail.com",
  url: "https://milan44.dev",
  description:
    "Frontend engineer at LotusFlare in Belgrade, with 4+ years across Vue, React and TypeScript. On my own time I run a supervised fleet of coding agents that builds bespoke websites: 210 generated in the first version, then 45 built on request, each independently reviewed.",
  links: {
    github: "https://github.com/milan44i",
    linkedin: "https://www.linkedin.com/in/milan44/",
    medium: "https://medium.com/@milan44",
    fieldGuide:
      "https://medium.com/@milan44/claude-code-the-complete-field-guide-to-using-it-without-burning-your-token-budget-a68ad7e490a2",
    claudeSetup: "https://github.com/milan44i/claude-setup",
    gamescore: "https://gamescore.cards",
    email: "mailto:mln6stankovic@gmail.com",
  },
} as const;

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Work", href: "/#work" },
  { label: "How I work", href: "/#ai" },
  { label: "About", href: "/#about" },
];
