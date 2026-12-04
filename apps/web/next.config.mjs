import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const securityHeaders = require("./lib/security-headers.json");

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: Object.entries(securityHeaders).map(([key, value]) => ({
          key,
          value: String(value),
        })),
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://obligon.onrender.com/api/:path*',
      },
    ];
  },
};

export default nextConfig;
