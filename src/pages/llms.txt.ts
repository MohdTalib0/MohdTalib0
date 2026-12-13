import type { APIContext } from "astro";
import { getPosts, postUrl, TYPE_LABEL } from "../lib/posts";
import { header } from "../lib/llms";
import { projects } from "../data";

export async function GET({ site }: APIContext) {
  const origin = new URL(site!).origin;
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  const md = (p: (typeof posts)[number]) => `${origin}${postUrl(p).replace(/\/$/, "")}.md`;
  const body = `${header(origin)}
## Profile

- [Portfolio](${origin}/): selected work, experience, metrics and expertise
- [Full profile as plain text](${origin}/llms-full.txt): experience, projects and every published piece in one file
- [Résumé (PDF)](${origin}/resume.pdf)
- [Detailed CV (PDF)](${origin}/Mohd_Talib_CV.pdf)

## Writing and research
${posts.length ? posts.map((p) => `- [${p.data.title}](${md(p)}): ${TYPE_LABEL[p.data.type]}, ${p.data.date.toISOString().slice(0, 10)}. ${p.data.description}`).join("\n") : "\nNothing published yet. New pieces appear here and in the RSS feed: " + origin + "/rss.xml"}

## Open-source projects
${projects.filter((p) => p.github).map((p) => `- [${p.name}](${p.github}): ${p.description.trim().replace(/\.+$/, "")}.`).join("\n")}

## Optional

- [RSS feed](${origin}/rss.xml)
- [Sitemap](${origin}/sitemap-index.xml)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
