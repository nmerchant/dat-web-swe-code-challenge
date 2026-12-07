import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: lets a phone on the Tailscale network load the dev server's
  // JavaScript. Without it Next blocks those requests and the page never
  // becomes interactive there. Has no effect on production builds.
  allowedDevOrigins: ["phozee-desktop", "*.tailc4ccea.ts.net", "100.80.32.17"],
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
