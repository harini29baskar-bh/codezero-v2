import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Lets you call fetch("/api/...") from the frontend in dev without CORS
    // hassle; VITE_API_URL still works too if you prefer an absolute URL.
    proxy: {
      "/api": {
        target: "http://localhost:5001",
        changeOrigin: true,
      },
    },
  },
});
