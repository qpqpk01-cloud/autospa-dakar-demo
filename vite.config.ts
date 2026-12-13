import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const STAMP =
  "/* Hallmark · v2.0.0 · theme: custom (by request) · genre: editorial · shape: editorial · hero: stage · nav: wordmark and phone · footer: mast with phone · surface: absolute · posture: committed · job: book */";

export default defineConfig({
  base: "/",
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "hallmark-stamp",
      generateBundle(_options, bundle) {
        for (const item of Object.values(bundle)) {
          if (item.type !== "asset" || !item.fileName.endsWith(".css")) continue;
          const source = typeof item.source === "string" ? item.source : "";
          if (!source.trimStart().startsWith("/* Hallmark")) {
            item.source = `${STAMP}\n${source}`;
          }
        }
      },
    },
  ],
  server: { host: "0.0.0.0" },
  preview: { host: "0.0.0.0", port: 4173 },
});
