// @ts-check
import fs from "node:fs";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { unified } from "@astrojs/markdown-remark";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

/**
 * The public origin of the site. It feeds canonical URLs, the sitemap,
 * RSS, Open Graph images, JSON-LD and llms.txt. When the custom domain is
 * live, set SITE_URL in Netlify (Site settings → Environment variables),
 * or change the fallback below. Nothing else needs editing.
 */
/** True once at least one non-draft post exists; empty /writing/ stays out of the sitemap. */
const hasPublishedWriting = fs
  .readdirSync(new URL("./src/content/writing/", import.meta.url))
  .filter((f) => /\.mdx?$/.test(f))
  .some((f) => !/^draft:\s*true\b/m.test(fs.readFileSync(new URL(`./src/content/writing/${f}`, import.meta.url), "utf8")));

const SITE_URL = (process.env.SITE_URL || "https://mohdtalib.netlify.app").replace(/\/$/, "");

export default defineConfig({
  site: SITE_URL,
  trailingSlash: "always",
  build: { format: "directory" },
  integrations: [
    react(),
    mdx(),
    sitemap({
      // Tag pages are thin until they hold several posts; keep them out of the sitemap.
      filter: (page) =>
        !page.includes("/404") &&
        !page.includes("/writing/tags/") &&
        (hasPublishedWriting || !page.endsWith("/writing/")),
    }),
  ],
  markdown: {
    // remark/rehype pipeline: math ($…$, $$…$$) rendered to HTML with KaTeX at build time.
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark-dimmed" },
      defaultColor: false,
      wrap: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
