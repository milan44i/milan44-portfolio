import { ogCard, ogContentType, ogSize } from "@/lib/og";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export const alt = `${site.name} - ${site.role}`;
export const size = ogSize;
export const contentType = ogContentType;

// Home card; routes below define their own.
export default function Image() {
  return ogCard({
    eyebrow: site.city,
    title: site.name,
    subtitle: site.role,
    facts: ["4+ years of Vue and React", "46 bespoke sites built by agents"],
  });
}
