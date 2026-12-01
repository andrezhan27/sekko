import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";

const config: NextConfig = {
  agentRules: false,
  turbopack: { root: fileURLToPath(new URL(".", import.meta.url)) },
  images: {
    qualities: [75, 85, 90],
  },
};

export default config;
