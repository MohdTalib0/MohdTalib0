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

export const slugifyTag = (tag: string) =>
  tag.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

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

/** Markdown body without MDX import/export lines, for plain-text outputs. */
export const stripMdx = (body?: string) =>
  (body ?? "").replace(/^(import|export)\s.*$/gm, "").replace(/\n{3,}/g, "\n\n").trim();
