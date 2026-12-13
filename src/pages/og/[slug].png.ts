import fs from "node:fs";
import path from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import type { APIContext } from "astro";
import { getPosts, formatDate, readingMinutes, TYPE_LABEL, type Post } from "../../lib/posts";

/** One 1200×630 social card per post, generated at build time. */
export async function getStaticPaths() {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

const font = (weight: number) =>
  fs.readFileSync(path.resolve(`node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff`));
const fonts = [
  { name: "Inter", data: font(400), weight: 400 as const, style: "normal" as const },
  { name: "Inter", data: font(600), weight: 600 as const, style: "normal" as const },
  { name: "Inter", data: font(700), weight: 700 as const, style: "normal" as const },
];

type Node = { type: string; props: { style?: Record<string, unknown>; children?: unknown } };
const el = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

export async function GET({ props }: APIContext<{ post: Post }>) {
  const { data } = props.post;
  const title = data.title;
  const titleSize = title.length > 70 ? 54 : title.length > 45 ? 62 : 72;
  const tree = el(
    "div",
    {
      width: "1200px", height: "630px", display: "flex", flexDirection: "column",
      position: "relative", padding: "0 80px", background: "#fbf8f1",
      backgroundImage: "radial-gradient(circle at 88% 12%, rgba(158,79,29,0.16), transparent 45%)",
      fontFamily: "Inter", color: "#1a1815",
    },
    [
      el("div", { display: "flex", alignItems: "center", gap: "16px", fontSize: "24px", color: "#6c685f", position: "absolute", top: "64px", left: "80px" }, [
        el("div", { display: "flex", padding: "8px 16px", borderRadius: "999px", background: "rgba(158,79,29,0.1)", color: "#9e4f1d", fontWeight: 600 }, TYPE_LABEL[data.type]),
        el("div", { display: "flex" }, `${formatDate(data.date)} · ${readingMinutes(props.post)} min read`),
      ]),
      el("div", { display: "flex", position: "absolute", top: "150px", left: "80px", width: "1040px", height: "300px", alignItems: "center", fontSize: `${titleSize}px`, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.08 }, title),
      el("div", { display: "flex", position: "absolute", left: "80px", bottom: "56px", width: "1040px", justifyContent: "space-between", alignItems: "flex-end", borderTop: "2px solid #e6decf", paddingTop: "26px" }, [
        el("div", { display: "flex", flexDirection: "column", gap: "6px" }, [
          el("div", { display: "flex", fontSize: "30px", fontWeight: 600 }, "Mohd Talib"),
          el("div", { display: "flex", fontSize: "22px", color: "#6c685f" }, "Engineering Lead · AI Platforms, Security & Reliability"),
        ]),
        el("div", { display: "flex", fontSize: "26px", fontWeight: 600, color: "#9e4f1d" }, "MT /"),
      ]),
    ],
  );
  // satori's types expect React elements; this plain object tree is the same shape.
  const svg = await satori(tree as unknown as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
