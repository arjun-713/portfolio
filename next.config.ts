import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.iconify.design",
      },
      {
        protocol: "https",
        hostname: "img.icons8.com",
      },
    ],
  },
  reactStrictMode: true,
  devIndicators: false,
};

export default nextConfig;
