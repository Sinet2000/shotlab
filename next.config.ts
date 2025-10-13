import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build to ./out for static hosting
  output: "export",
  // Avoid next/image optimization since we're static
  images: { unoptimized: true },
};
export default nextConfig;
