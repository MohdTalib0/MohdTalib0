import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

/**
 * One collection for everything published under /writing/.
 * `type` decides the label, the schema.org type and which extra blocks
 * (key findings, citation, PDF) the article page shows.
 * The schema runs at build time, so a post with a missing or overlong
 * field fails the build instead of going live with weak SEO.
 */
const writing = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/writing" }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(10).max(90),
      /** Meta description and card summary. Search engines show ~155 characters. */
      description: z.string().min(70).max(170),
      type: z.enum(["article", "research", "report"]),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      /** Two or three sentences that answer the post's question up front. */
      tldr: z.string().max(400).optional(),
      /** Bullet findings shown above the article (research and reports). */
      keyFindings: z.array(z.string()).optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Path under /public, e.g. /reports/2027-agent-reliability.pdf */
      pdf: z.string().optional(),
      doi: z.string().optional(),
      /** Set when the piece was first published elsewhere. */
      canonical: z.url().optional(),
    }),
});

export const collections = { writing };
