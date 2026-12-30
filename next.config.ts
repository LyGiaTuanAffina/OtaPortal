import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.5.11"],
  experimental: {
    agentFeedback: true,
  },
  // Không in tham số server action (mật khẩu, env) ra terminal khi chạy dev
  logging: { serverFunctions: false },
  cacheComponents: false,
  partialPrefetching: false,
};

export default nextConfig;
