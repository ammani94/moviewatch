import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/backend/:path*",
        destination: "http://moviewatch_backend:3001/:path*",
      },
    ];
  },
};

export default nextConfig;