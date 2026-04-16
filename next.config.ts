import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    API_URL: process.env.API_URL,
    MDB: process.env.MDB,
    JWT_SECRETE: process.env.JWT_SECRETE,
    TINY_EDITOR_KEY: process.env.TINY_EDITOR_KEY,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  },
  devIndicators: false,
};

export default nextConfig;
