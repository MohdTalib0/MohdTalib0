import type { APIContext } from "astro";
import { getPosts, postUrl, stripMdx, TYPE_LABEL } from "../lib/posts";
import { header, profileMarkdown } from "../lib/llms";

export async function GET({ site }: APIContext) {
  const origin = new URL(site!).origin;
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  const { metrics, roles, work, skillLines } = profileMarkdown(origin);
  const body = `${header(origin)}
## Headline results
${metrics}

## Experience
${roles}

## Projects
${work}

## Skills
${skillLines}

## Writing and research
${posts.length === 0 ? "Nothing published yet." : posts
    .map(
      (p) => `---

# ${p.data.title}

${TYPE_LABEL[p.data.type]} · Published ${p.data.date.toISOString().slice(0, 10)}${p.data.updated ? ` · Updated ${p.data.updated.toISOString().slice(0, 10)}` : ""}
URL: ${origin}${postUrl(p)}

${p.data.tldr ? `TL;DR: ${p.data.tldr}\n\n` : ""}${p.data.keyFindings?.length ? "Key findings:\n" + p.data.keyFindings.map((f) => `- ${f}`).join("\n") + "\n\n" : ""}${stripMdx(p.body)}`,
    )
    .join("\n\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
