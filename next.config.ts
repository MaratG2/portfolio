import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    localPatterns: [
      { pathname: "/**", search: "" },
      { pathname: "/assets/retro-kitchen/*.webp", search: "?v=20261107-model-fix" },
    ],
  },
};

export default nextConfig;
