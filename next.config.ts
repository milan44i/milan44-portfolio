import type { NextConfig } from "next";

// Static export for Cloudflare Pages: security headers and redirects live in
// public/_headers and public/_redirects, which next.config cannot emit here.
const nextConfig: NextConfig = {
  output: "export",
  experimental: {
    // two root layouts (en, sr): the 404 has to be a whole document of its own
    globalNotFound: true,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
