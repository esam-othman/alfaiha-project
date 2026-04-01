import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const BACKEND_URL = env.VITE_API_URL || 'http://localhost:5001';

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        '/uploads': {
          target: BACKEND_URL,
          changeOrigin: true,
        },
      },
    },
  };
});
