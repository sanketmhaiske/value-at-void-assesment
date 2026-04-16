import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    API_URL: process.env.API_URL,
    MDB: process.env.MDB,
    TINY_EDITOR_KEY: process.env.TINY_EDITOR_KEY,
  },
  devIndicators: false
};

export default nextConfig;
