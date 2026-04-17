import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // standalone output required for the production Dockerfile
  output: "standalone",
};

export default nextConfig;
