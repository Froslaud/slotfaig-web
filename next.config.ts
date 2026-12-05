import type { NextConfig } from "next";

/**
 * Sitio 100 % estático (GitHub Pages).
 * NEXT_PUBLIC_BASE_PATH lo define el workflow de Pages ("/slotfaig-web").
 * Con un dominio propio se deja vacío.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
