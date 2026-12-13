import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPosts, postUrl, TYPE_LABEL } from "../lib/posts";
import { SITE } from "../lib/site";

export async function GET(context: APIContext) {
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  return rss({
    title: `${SITE.name} · ${SITE.writingTitle}`,
    description: SITE.writingDescription,
    site: context.site!,
    trailingSlash: true,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.tldr ?? post.data.description,
      pubDate: post.data.date,
      link: postUrl(post),
      categories: [TYPE_LABEL[post.data.type], ...post.data.tags],
      author: SITE.author,
    })),
    customData: `<language>en</language>`,
  });
}
