import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // turbopack CSS rule removed to avoid double extension issue
};

export default nextConfig;
