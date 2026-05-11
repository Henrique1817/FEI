import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fei-legacy.my.canva.site",
      },
      {
        protocol: "https",
        hostname: "feix1-historia.my.canva.site",
      },
    ],
  },
};

export default nextConfig;
