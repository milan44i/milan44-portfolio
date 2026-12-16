import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "A web studio run by AI agents - case study";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    eyebrow: "case study",
    title: "A web studio run by AI agents",
    subtitle: "AI coding agents build each site, and other agents check it",
    facts: ["46 bespoke sites built on request", "3,000+ businesses contacted"],
  });
}
