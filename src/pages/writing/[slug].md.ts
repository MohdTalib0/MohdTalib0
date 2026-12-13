import type { APIContext } from "astro";
import { getPosts, postUrl, stripMdx, TYPE_LABEL, type Post } from "../../lib/posts";
import { SITE } from "../../lib/site";

/** A clean Markdown twin of each post, for AI tools and readers. */
export async function getStaticPaths() {
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export function GET({ props, site }: APIContext<{ post: Post }>) {
  const { post } = props;
  const d = post.data;
  const url = new URL(postUrl(post), site).href;
  const body = `---
title: ${JSON.stringify(d.title)}
author: ${SITE.author}
type: ${TYPE_LABEL[d.type]}
published: ${d.date.toISOString().slice(0, 10)}
${d.updated ? `updated: ${d.updated.toISOString().slice(0, 10)}\n` : ""}canonical: ${url}
tags: [${d.tags.join(", ")}]
---

# ${d.title}

${d.description}

${d.tldr ? `**TL;DR:** ${d.tldr}\n\n` : ""}${d.keyFindings?.length ? "**Key findings**\n\n" + d.keyFindings.map((f) => `- ${f}`).join("\n") + "\n\n" : ""}${stripMdx(post.body)}
`;
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
