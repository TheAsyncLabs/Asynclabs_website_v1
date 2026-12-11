import type { NextConfig } from "next";

// Example concept sites live as self-contained HTML in public/examples/
// and are served at clean top-level URLs (e.g. /resort).
const exampleSites = ["resort", "store", "shop", "pharmacy", "preschool", "tiffin", "airbnb"];

const nextConfig: NextConfig = {
  // Allow dev resources (HMR) when the site is opened via the LAN IP instead of localhost.
  allowedDevOrigins: ["192.168.137.30"],
  async rewrites() {
    return exampleSites.map((slug) => ({
      source: `/${slug}`,
      destination: `/examples/${slug}.html`,
    }));
  },
};

export default nextConfig;
