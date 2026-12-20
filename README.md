# milk

personal Astro portfo and blog.

## build & run

```sh
npm install
npm run dev
```

open `http://localhost:4321`. Run `npm run build` for a static production build.

## editing
- add long-form design case studies to `src/content/projects/`. add the page URL as `caseStudy` in `src/data/projects.ts` to connect its project card.
- add Markdown posts to `src/content/blog/`. each post needs `title`, `description`, `date`, and `tags` in its frontmatter. set `draft: true` to hide one from the site and RSS feed.
- posts can use `.md` or `.mdx`. headings automatically become a sticky table of contents on article pages.
- write inline math as `$x^2$` and display math as `$$x^2$$`. KaTeX renders both during the build.
- fenced `mermaid` code blocks render to themed SVGs during the build. pass `title="..."` or `caption="..."` on the fence for a caption.
- blockquotes support Obsidian-style callouts: plain `> ...` for quotes, `> [!note]` / `[!aside]` / `[!remark]` for understated notes, and `> [!formal]` / `[!important]` / `[!tip]` / `[!warning]` / `[!caution]` (with optional custom title after the tag) for framed callouts.
- fenced code blocks use Expressive Code. they support language highlighting, line numbers, titles, marked lines, and collapsible sections.
- mdx posts can import `src/components/ChallengeCard.astro` for CTF challenge details and `src/components/SeriesLink.astro` for links back to a post series.

## deploying

this site is fully static. `npm run build` writes the site to `dist`; no server adapter or runtime environment variables are needed.

for fly.io, the Dockerfile builds Astro and serves `dist` with Nginx. `fly.toml` uses a single small Machine in Singapore and stops it while idle. after creating the app, deploy with `fly deploy --ha=false`. add `miilk.hse.tw` with `fly certs add miilk.hse.tw`, then follow `fly certs setup miilk.hse.tw` for the DNS records.

## license

the project is licensed under the MIT License; see LICENSE. posts, more explicitly, the `content` folder; however, is under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
