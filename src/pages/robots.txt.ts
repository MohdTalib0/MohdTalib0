import type { APIContext } from "astro";

/**
 * Search and AI crawlers are welcome: the goal is for this work to be
 * found, quoted and cited. Each AI crawler is named so the intent is
 * explicit (several vendors only honour rules addressed to them).
 */
const AI_CRAWLERS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended", "Bingbot",
  "CCBot", "Meta-ExternalAgent", "DuckAssistBot", "MistralAI-User", "cohere-ai",
];

export function GET({ site }: APIContext) {
  const origin = new URL(site!).origin;
  const body = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /404/",
    "",
    ...AI_CRAWLERS.flatMap((bot) => [`User-agent: ${bot}`, "Allow: /", ""]),
    `Sitemap: ${origin}/sitemap-index.xml`,
    "",
    `# Plain-text guide for language models: ${origin}/llms.txt`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
