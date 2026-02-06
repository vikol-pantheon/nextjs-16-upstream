import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  cacheHandler: path.resolve('./cacheHandler.ts'),
  cacheMaxMemorySize: 0, // Disable in-memory caching to use custom handler
};

export default nextConfig;
