// Single source of truth for identity + outbound links.

export const site = {
  name: "Milan Stanković",
  handle: "milan44",
  role: "AI builder & product engineer",
  tagline: "Agent workflows · generative pipelines · Vue · React · TypeScript",
  location: "Belgrade, Serbia",
  city: "Belgrade",
  timezone: "CET",
  availability: "Open to remote",
  email: "mln6stankovic@gmail.com",
  url: "https://milan44.dev",
  description:
    "AI builder and product engineer in Belgrade with 4+ years across Vue, React and TypeScript, now a frontend engineer at LotusFlare. On my own time I build products from zero to one and run a supervised fleet of coding agents that builds bespoke websites: 46 built on request, each independently reviewed.",
  links: {
    github: "https://github.com/milan44i",
    linkedin: "https://www.linkedin.com/in/milan44/",
    medium: "https://medium.com/@milan44",
    fieldGuide:
      "https://medium.com/@milan44/claude-code-the-complete-field-guide-to-using-it-without-burning-your-token-budget-a68ad7e490a2",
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
