import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { loadEnv } from "vite";

const env = loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), "");
const site = process.env.PUBLIC_SITE_URL || env.PUBLIC_SITE_URL || "https://conflictprotocol.com";

export default defineConfig({
  site,
  output: "static",
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes("/play-2/") && !page.includes("/404/")
    })
  ]
});
