import { useEffect, useState } from "react";
import { hc } from "hono/client";
import type { AppType } from "../server";

// Point hc to '/' because routes already include '/api' via .basePath('/api')
const client = hc<AppType>("/");

export default function App() {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const fetchHello = async () => {
      const res = await client.api.hello.$get({
        query: { name: "React" },
      });
      if (res.ok) {
        const data = await res.json(); // Automatically typed as { message: string; timestamp: number }
        setGreeting(data.message);
      }
    };
    fetchHello();
  }, []);

  return (
    <div>
      <h1>{greeting || "Loading..."}</h1>
      <p>New stuff added</p>
    </div>
  );
}
