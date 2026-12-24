import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Gera HTML estático em out/ para publicar no GitHub Pages.
  output: "export",
  // A otimização de imagens do next/image precisa de servidor; no export estático fica desligada.
  images: { unoptimized: true },
};

export default nextConfig;
