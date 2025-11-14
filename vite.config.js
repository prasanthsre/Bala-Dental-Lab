import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // 👇 This ensures that refreshing a route like /about works
    historyApiFallback: true,
  },
  build: {
    outDir: "dist",
  },
});
