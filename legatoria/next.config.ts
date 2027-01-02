import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  images: {
    // Asset recuperati localmente; evita ottimizzatore remoto in Fase 1.
    unoptimized: true,
  },
};

export default nextConfig;
