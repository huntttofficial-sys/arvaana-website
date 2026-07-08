import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve AVIF where supported, fall back to WebP
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
