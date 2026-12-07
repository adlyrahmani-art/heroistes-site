import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Styles intégrés dans la page : plus de requête CSS qui bloque le premier affichage
    inlineCss: true,
  },
};

export default nextConfig;
