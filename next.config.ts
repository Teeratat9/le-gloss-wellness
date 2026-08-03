import type { NextConfig } from "next";

// GitHub Pages serves a project site under /<repo>/. The deploy workflow sets
// NEXT_PUBLIC_BASE_PATH to "/<repo>". Leave it empty for a custom domain or a
// <user>.github.io root site. Local dev leaves it unset (served at "/").
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export", // emit a fully static site into ./out
  images: { unoptimized: true },
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
};

export default nextConfig;
