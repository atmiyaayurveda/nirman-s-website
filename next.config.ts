import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  agentRules: false,
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  async redirects() {
    return [
      { source: "/playbooks", destination: "/learning/value-lessons", permanent: true },
      { source: "/playbooks/:path*", destination: "/learning/value-lessons", permanent: true },
      { source: "/game/:path*", destination: "/games", permanent: true },
      { source: "/play/:path*", destination: "/games", permanent: true },
      { source: "/builder", destination: "/games/make-your-own", permanent: true },
      { source: "/builder/:path*", destination: "/games/make-your-own", permanent: true },
      { source: "/demo/:path*", destination: "/games/make-your-own", permanent: true },
      { source: "/services", destination: "/", permanent: true },
      { source: "/services/:path*", destination: "/", permanent: true },
      { source: "/diy", destination: "/activities/make-and-do", permanent: true },
      { source: "/diy/:path*", destination: "/activities/make-and-do", permanent: true },
      { source: "/compare/:path*", destination: "/how-it-works", permanent: true },
      { source: "/learning-games", destination: "/games", permanent: true },
      { source: "/learning-games/:path*", destination: "/games", permanent: true },
      { source: "/storybook", destination: "/stories", permanent: true },
      { source: "/newsletter", destination: "/", permanent: true },
      { source: "/partners", destination: "/", permanent: true },
      { source: "/planner", destination: "/dashboard", permanent: true },
      { source: "/parent-account", destination: "/dashboard", permanent: true },
    ];
  },
};

export default nextConfig;
