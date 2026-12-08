import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "../globals.css";
import { site } from "@/lib/site";
import { personId } from "@/lib/structured-data";
import { fontClassNames } from "@/lib/fonts";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Nav } from "@/components/Nav";
import { Statusline } from "@/components/Statusline";
import { Footer } from "@/components/Footer";

export const viewport: Viewport = {
  themeColor: "#08090b",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} - ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Milan Stanković",
    "Frontend Engineer",
    "AI agents",
    "Multi-agent workflows",
    "Web scraping",
    "Technical SEO",
    "Vue",
    "React",
    "TypeScript",
    "Nuxt",
    "Next.js",
    "AI-assisted development",
    "Claude Code",
    "Belgrade",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.name} - ${site.role}`,
    description: site.description,
    siteName: site.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} - ${site.role}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": personId,
  name: site.name,
  givenName: "Milan",
  familyName: "Stanković",
  jobTitle: "Frontend Engineer",
  email: site.email,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Belgrade", addressCountry: "RS" },
  sameAs: [site.links.github, site.links.linkedin, site.links.medium],
  // Mirrors the ranked skills list on the LinkedIn profile so the two agree.
  knowsAbout: [
    "AI Agents",
    "Claude Code",
    "Multi-agent Systems",
    "Context Engineering",
    "Agentic Workflows",
    "TypeScript",
    "Continuous Integration and Continuous Delivery (CI/CD)",
    "Playwright",
    "Vue.js",
    "Front-End Development",
    "Web Performance",
    "AI Automation",
    "Workflow Automation",
    "React.js",
    "AI Builder",
    "AI Pair Programming / AI-Assisted Programming",
    "JavaScript",
    "Tailwind CSS",
    "Nuxt.js",
    "Next.js",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Belgrade, School of Electrical Engineering",
    url: "https://www.etf.bg.ac.rs/",
  },
  worksFor: {
    "@type": "Organization",
    name: "LotusFlare",
    url: "https://lotusflare.com/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={fontClassNames}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
        <SmoothScroll />
        <Nav />
        {children}
        <Footer />
        <Statusline />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
