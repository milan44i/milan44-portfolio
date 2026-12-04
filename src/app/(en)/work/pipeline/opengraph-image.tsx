import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const alt = "The site-generation pipeline - case study";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    eyebrow: "case study",
    title: "The site-generation pipeline",
    subtitle: "A supervised fleet of coding agents builds each site, and independent agents review it",
    facts: ["210 generated in the first version", "45 bespoke sites built on request", "each independently reviewed"],
  });
}
