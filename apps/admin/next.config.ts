import type { NextConfig } from "next";

const WEBSITE_API_ORIGIN = process.env.WEBSITE_API_ORIGIN || "http://127.0.0.1:3000";

const nextConfig: NextConfig = {
  transpilePackages: ["@school-os/shared-types"],
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${WEBSITE_API_ORIGIN}/api/:path*`,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};

export default nextConfig;
