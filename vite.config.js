import { defineConfig } from "vite";

export default defineConfig({
  // GitHub Pages project sites are served from /<repository-name>/
  base: "/space-hopperspace-hopper/",
  server: {
    host: "0.0.0.0",
    proxy: {
      "/api": "http://localhost:3001",
      "/health": "http://localhost:3001"
    }
  }
});
