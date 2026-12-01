const ADVENT_URL = (
  process.env.ADVENT_URL ?? "https://vaishy-advent.vercel.app"
).replace(/\/+$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/advent",
        destination: `${ADVENT_URL}/advent`,
      },
      {
        source: "/advent/:path+",
        destination: `${ADVENT_URL}/advent/:path+`,
      },
    ];
  },
};

export default nextConfig;
