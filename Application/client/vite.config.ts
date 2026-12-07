import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig, loadEnv } from "vite";
import path from "node:path";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react(), babel({ presets: [reactCompilerPreset()] })],

    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "source"),
      },
    },

    server: {
      host: "0.0.0.0",
      port: Number(env.VITE_SERVICE_CLIENT_PORT) || 5173,
      watch: {
        usePolling: true,
        interval: 1000,
      },
    },
  };
});
