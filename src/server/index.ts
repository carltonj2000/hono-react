import { Hono } from "hono";

const app = new Hono();

// Chain routes to preserve full RPC type inference
const routes = app
  .basePath("/api")
  .get("/hello", (c) => {
    const name = c.req.query("name") || "World";
    return c.json({
      message: `Hello, ${name} from Hono + Node.js #1!`,
      timestamp: Date.now(),
    });
  })
  .post("/echo", async (c) => {
    const body = await c.req.json<{ text: string }>();
    return c.json({ echoed: body.text }, 201);
  });

export type AppType = typeof routes;
export default app;
