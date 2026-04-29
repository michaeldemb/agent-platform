/** @type {import('next').NextConfig} */
const nextConfig = {
  // Workspace packages are imported as TS source; transpile them through Next.
  transpilePackages: [
    "@agent-platform/core",
    "@agent-platform/db",
    "@agent-platform/policy",
  ],
  experimental: {
    serverActions: { allowedOrigins: ["localhost:3000"] },
  },
};
export default nextConfig;
