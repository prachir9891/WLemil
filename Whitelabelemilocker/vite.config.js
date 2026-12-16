import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(async ({ command }) => {
  const plugins = [react(), tailwindcss()];
  if (command === "build") return { plugins };

  const backend = new URL("../Backend/vite-backend.js", import.meta.url);
  const { autoStartBackend, backendProxy } = await import(backend.href);

  return {
    plugins: [...plugins, autoStartBackend()],
    server: {
      host: true,
      port: Number(process.env.PORT || 5188),
      strictPort: false,
      proxy: backendProxy,
    },
    preview: {
      host: true,
      port: Number(process.env.PREVIEW_PORT || 5189),
      strictPort: false,
      proxy: backendProxy,
    },
  };
});
