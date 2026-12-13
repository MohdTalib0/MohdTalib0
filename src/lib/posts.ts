import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"writing">;
export type PostType = Post["data"]["type"];

export const TYPE_LABEL: Record<PostType, string> = {
  article: "Article",
  research: "Research",
  report: "Report",
};

/** schema.org type for each kind of post. */
export const TYPE_SCHEMA: Record<PostType, string> = {
  article: "BlogPosting",
  research: "ScholarlyArticle",
  report: "Report",
};

/** Drafts are visible in `npm run dev` only; production never builds them. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection(
    "writing",
    ({ data }) => import.meta.env.DEV || !data.draft,
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const postUrl = (post: Post) => `/writing/${post.id}/`;

/** URL-safe tag slug; tags in other scripts keep their own letters. */
export const slugifyTag = (tag: string) => {
  const ascii = tag.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return ascii || tag.trim().toLowerCase().replace(/[\s/?#]+/g, "-");
};

export const tagUrl = (tag: string) => `/writing/tags/${slugifyTag(tag)}/`;

export function wordCount(post: Post) {
  const text = (post.body ?? "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`[\]()!-]/g, " ");
  return text.split(/\s+/).filter(Boolean).length;
}

export const readingMinutes = (post: Post) => Math.max(1, Math.round(wordCount(post) / 230));

export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Lightweight shape handed to React islands (dates as strings). */
export const toCard = (post: Post) => ({
  title: post.data.title,
  description: post.data.description,
  url: postUrl(post),
  type: TYPE_LABEL[post.data.type],
  date: formatDate(post.data.date),
  minutes: readingMinutes(post),
});
export type PostCard = ReturnType<typeof toCard>;

/**
 * Markdown body without MDX import/export statements, for plain-text
 * outputs. Lines inside fenced code blocks are kept as written.
 */
export function stripMdx(body?: string) {
  let inFence = false;
  return (body ?? "")
    .split("\n")
    .filter((line) => {
      if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
      return inFence || !/^(import|export)\s/.test(line);
    })
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
