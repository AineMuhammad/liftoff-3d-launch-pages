import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` writes a plain HTML/JS site to ./out that any static host can serve.
  output: "export",
  // E2E tests build into their own folder so test-only env values never end up in ./out.
  distDir: process.env.NEXT_DIST_DIR || undefined,
  // Folder-style URLs (/hardware/index.html) work on every static host without rewrite rules.
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  // Keeps the dev-mode badge out of `npm run renders` screenshots.
  devIndicators: false,
  // `page.dev.tsx` routes (the render-capture harness) exist only in `next dev`.
  pageExtensions: process.env.NODE_ENV === "development" ? ["dev.tsx", "tsx", "ts"] : ["tsx", "ts"],
  // This kit may sit inside a folder with other lockfiles; pin the workspace root to this project.
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
