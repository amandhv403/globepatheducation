import type { NextConfig } from "next";
import guides from "./src/lib/guides.json";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: guides.map(({ slug }) => ({ source: `/blog/${slug}`, destination: `/blog/${slug}/index.html` })),
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
