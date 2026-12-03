import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import app from "./index";

// Serve static Vite assets from dist/
app.use("/*", serveStatic({ root: "./dist" }));

// SPA fallback for client-side routing (React Router, TanStack Router, etc.)
app.get("*", serveStatic({ path: "./dist/index.html" }));

const port = Number(process.env.PORT) || 3000;
console.log(`Server running on http://localhost:${port}`);

serve({ fetch: app.fetch, port });
