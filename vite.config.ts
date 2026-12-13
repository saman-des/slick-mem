import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { type Plugin, type ViteDevServer, defineConfig } from "vite";

/**
 * Lets the design board save two lists into the project, so the hosted site agrees with them:
 * which screens are hidden (src/data/hidden.json) and which are marked Ready for dev
 * (src/data/ready.json).
 * Only exists while running on your own computer; it is not part of the built site.
 */
function boardLists(): Plugin {
  return {
    name: "board-lists",
    apply: "serve",
    configureServer(server) {
      for (const name of ["hidden", "ready"]) save(server, name);
    },
  };
}

function save(server: ViteDevServer, name: string) {
  const file = fileURLToPath(new URL(`./src/data/${name}.json`, import.meta.url));
  server.middlewares.use(`/__board/${name}`, (req, res) => {
    const origin = req.headers.origin;
    const local = !origin || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
    if (req.method !== "POST" || !local) {
      res.statusCode = 405;
      res.end();
      return;
    }
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 20_000) req.destroy();
    });
    req.on("end", () => {
      try {
        const ids: unknown = JSON.parse(body);
        const ok = Array.isArray(ids) && ids.every((v) => typeof v === "string" && /^[a-z0-9-]{1,60}$/.test(v));
        if (!ok) throw new Error("not a list of screen ids");
        const list = [...new Set(ids as string[])].sort();
        void writeFile(file, `${JSON.stringify(list, null, 2)}\n`).then(() => {
          res.statusCode = 204;
          res.end();
        });
      } catch {
        res.statusCode = 400;
        res.end();
      }
    });
  });
}

export default defineConfig({
  plugins: [react(), tailwindcss(), boardLists()],
  server: { port: 5173, strictPort: true },
});
