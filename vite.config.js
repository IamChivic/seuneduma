import { defineConfig } from "vite";

// Dev-only: allow this workspace's preview hostname for the running process.
const devHost = process.env.VITE_DEV_HOST;

export default defineConfig({
  base: "./",
  server: {
    host: "0.0.0.0",
    port: 3001,
    strictPort: true,
    allowedHosts: devHost ? [devHost] : [],
  },
});
