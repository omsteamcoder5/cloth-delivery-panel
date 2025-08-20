import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const backend = env.VITE_BACKEND_URL || "http://localhost:5005";

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
    server: {
      watch: { usePolling: true },
      hmr: { overlay: false },
      proxy: {
        "/api": {
          target: backend,
          changeOrigin: true,
          secure: false,
        },
        "/uploads": {
          target: backend,
          changeOrigin: true,
          secure: false,
        },
      },
    },
  };
});
