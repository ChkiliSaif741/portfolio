import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 2678400 }, // 31 days
  // A stray package-lock.json in the home directory confuses root detection.
  turbopack: { root: process.cwd() },
};

export default nextConfig;
