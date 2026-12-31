import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// En local, "npm run dev" n'exécute pas les fonctions Vercel : ce petit plugin
// branche api/contact.js sur /api/contact pour pouvoir tester le formulaire.
const contactApiDev = () => ({
  name: "contact-api-dev",
  configureServer(server) {
    const env = loadEnv(server.config.mode, process.cwd(), "");
    for (const [key, value] of Object.entries(env)) process.env[key] ??= value;
    server.middlewares.use("/api/contact", async (req, res) => {
      let raw = "";
      for await (const chunk of req) raw += chunk;
      try {
        req.body = JSON.parse(raw);
      } catch {
        req.body = {};
      }
      res.status = (code) => {
        res.statusCode = code;
        return res;
      };
      res.json = (data) => {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(data));
      };
      const { default: handler } = await import("./api/contact.js");
      await handler(req, res);
    });
  },
});

// Si tu déploies sur https://TON_PSEUDO.github.io/NOM_DU_REPO/
// remplace "./" par "/NOM_DU_REPO/" ci-dessous.
export default defineConfig({
  base: "./",
  plugins: [react(), contactApiDev()],
});
