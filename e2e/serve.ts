// Serves the static export the way GitHub Pages does, for the browser tests.
import { fileURLToPath } from "node:url";
const base = process.env.PAGES_BASE_PATH ?? "";
const root = fileURLToPath(new URL("../out", import.meta.url));

Bun.serve({
  port: Number(process.env.PORT ?? 4173),
  hostname: "127.0.0.1",
  async fetch(req) {
    const path = decodeURIComponent(new URL(req.url).pathname);
    if (!path.startsWith(base) || path.includes("..")) return new Response("not found", { status: 404 });
    const rest = path.slice(base.length) || "/";
    const file = Bun.file(root + (rest.endsWith("/") ? `${rest}index.html` : rest));
    return (await file.exists()) ? new Response(file) : new Response("not found", { status: 404 });
  },
});
