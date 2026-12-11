import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  agentRules: false,
  experimental: {
    agentFeedback: false,
    agentUpgrade: false
  },
  output: "export",
  trailingSlash: true,
};

export default nextConfig;