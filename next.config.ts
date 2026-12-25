import path from "node:path";
import type { NextConfig } from "next";

// Static export for GitHub Pages. PAGES_BASE_PATH is "/<repo>" there and empty locally.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  env: { PAGES_BASE_PATH_PUBLIC: process.env.PAGES_BASE_PATH || "" },
  basePath: process.env.PAGES_BASE_PATH || "",
  turbopack: { root: path.resolve(import.meta.dirname) },
};

export default nextConfig;
