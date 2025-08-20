/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // ✅ Ignore ESLint errors during builds
    ignoreDuringBuilds: true,
  },
  typescript: {
    // ✅ Ignore TS errors during builds
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
