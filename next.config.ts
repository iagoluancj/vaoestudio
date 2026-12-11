import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Fotografias licenciadas pela Unsplash (ver CREDITOS.md).
    // Ao trocar por arquivos próprios em /public, esta entrada pode sair.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/**" }],
    qualities: [70, 80],
  },
};

export default nextConfig;
