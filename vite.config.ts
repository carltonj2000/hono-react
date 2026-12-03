import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import devServer from "@hono/vite-dev-server";
import nodeAdapter from "@hono/vite-dev-server/node";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    devServer({
      entry: "src/server/index.ts",
      adapter: nodeAdapter,
      exclude: [/^(?!\/api(?:\/|$)).*/],
    }),
  ],
});
