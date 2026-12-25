import type { NextConfig } from "next";

const staffOrigin = (
  process.env.STAFF_ORIGIN ||
  (process.env.NODE_ENV === "production"
    ? "https://cartridges-harper-scholarships-strength.trycloudflare.com"
    : "http://127.0.0.1:3100")
).replace(/\/$/, "");

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async rewrites() {
    if (!staffOrigin) return [];
    return {
      beforeFiles: [
        { source: "/back/busy-agent/:path*", destination: `${staffOrigin}/busy-agent/:path*` },
        { source: "/back", destination: `${staffOrigin}/back` },
        { source: "/back/:path*", destination: `${staffOrigin}/back/:path*` },
      ],
    };
  },
};

export default nextConfig;
