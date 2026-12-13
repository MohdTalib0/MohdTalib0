# Publishing writing, research and reports

Everything under `/writing/` comes from MDX files in `src/content/writing/`.
Commit a file to the branch Netlify deploys and it goes live on the next build.

## Write a post

1. Copy `src/content/writing/template-research-note.mdx` to a new file.
   The file name is the URL: `agent-reliability.mdx` → `/writing/agent-reliability/`.
   Use short, lowercase, hyphenated names; don't rename after publishing.
2. Fill in the front matter (the block between `---` lines):

| Field | Required | What it does |
| --- | --- | --- |
| `title` | yes | 10–90 characters. Page title, social card and search result headline. |
| `description` | yes | 70–170 characters. The search snippet and card summary. Write it as one complete sentence. |
| `type` | yes | `article`, `research` or `report`. Sets the label, the schema.org type and the "Cite this" box. |
| `date` | yes | Publication date, `YYYY-MM-DD`. |
| `updated` | no | Set when you revise. Shown on the page; search engines and AI tools prefer fresh, dated content. |
| `tags` | no | 2–5 topics, e.g. `[evaluation, agents]`. Each gets a tag page. |
| `draft` | no | `true` shows the post in `npm run dev` only. Production never builds drafts. |
| `tldr` | no, recommended | 2–3 sentences answering the post's question. Shown first; most-quoted block. |
| `keyFindings` | no | Bullet results, ideally with numbers. Good for research and reports. |
| `cover` / `coverAlt` | no | An image next to the post, e.g. `./images/chart.png`. |
| `pdf` | no | For reports: put the file in `public/reports/` and set `/reports/name.pdf`. |
| `doi` | no | If the work is archived (Zenodo, arXiv), its DOI. |
| `canonical` | no | Only if the piece was first published elsewhere; points search engines there. |

The build fails if a required field is missing or too long. That's on purpose.

3. Preview locally:

```bash
npm run dev
```

Open http://localhost:4321/writing/. Drafts show a "Draft" badge.

4. Set `draft: false` (or delete the line), commit, push.

## What you can use inside a post

- Markdown: headings (`##` and `###` build the table of contents), lists, tables, links, images, blockquotes.
- Footnotes: `text[^1]` and `[^1]: note` at the end.
- Math: `$inline$` and `$$display$$` (KaTeX).
- Code blocks with a language: ```` ```python ````.
- `<Callout type="note|insight|warning" title="…">…</Callout>`. Import it at the top as in the template.
- `<Figure src={chart} alt="…" caption="…" />` with `import chart from "./images/chart.png";`.
  Put images next to the post in `src/content/writing/images/` so they get optimised.

## Writing so search engines and AI assistants pick it up

- Answer first. The `tldr` and opening paragraph should state the result plainly.
- Make headings match questions people search for ("How we cut inference costs by 50%").
- Give numbers with context and say what the result does *not* show.
- Link sources and your repositories.
- Set `updated` when you revise.

## What the site generates for you

For every published post: the page, a 1200×630 social image (`/og/<slug>.png`),
a Markdown copy (`/writing/<slug>.md`), JSON-LD (BlogPosting, ScholarlyArticle or Report,
plus breadcrumbs), a sitemap entry, an RSS item (`/rss.xml`), and entries in
`/llms.txt` and `/llms-full.txt`. `robots.txt` allows search and AI crawlers.

## Switching to the custom domain

1. Add the domain in Netlify (Domain management) and point DNS at Netlify.
2. In Netlify → Site configuration → Environment variables, set `SITE_URL` to `https://yourdomain.com`.
3. Uncomment the 301 redirect in `netlify.toml` (replace the domain) and push.
4. In Google Search Console and Bing Webmaster Tools, add the domain and submit `/sitemap-index.xml`.
5. Update the website link on LinkedIn and GitHub to the new domain.
