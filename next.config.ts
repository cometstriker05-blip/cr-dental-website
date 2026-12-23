import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  turbopack: { root: __dirname },
  devIndicators: false,
  // No generated AGENTS.md in the project
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
