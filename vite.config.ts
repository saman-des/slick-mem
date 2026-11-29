import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { type Plugin, defineConfig } from "vite";

/**
 * Lets the design board save which screens are hidden into the project
 * (src/data/hidden.json), so the hosted site hides the same ones.
 * Only exists while running on your own computer; it is not part of the built site.
 */
function boardHidden(): Plugin {
  const file = fileURLToPath(new URL("./src/data/hidden.json", import.meta.url));

  return {
    name: "board-hidden",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/__board/hidden", (req, res) => {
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
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), boardHidden()],
  server: { port: 5173, strictPort: true },
});
