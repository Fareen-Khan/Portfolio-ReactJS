# Fareen Khan – Portfolio

A single-page portfolio: a full-screen landing with a particle-rendered name (canvas, vanilla TS), then intro, work, selected projects and a closing footer, with scroll-reveal animations and CSS cross-document page transitions. Built with **Astro 5**, React islands (theme toggle and a small fixed "now playing" pill from the stats.fm API) and **Tailwind CSS v4**. Dark by default, light theme opt-in. No database and no `.env` needed.

## Running locally

```bash
npm install
npm run dev
```

Scripts: `npm run build` (type-checks with `astro check`, then builds to `dist/`), `npm run preview`, `npm run lint`.

Node note: this uses Astro 5 because local Node is 20. Upgrade Node to move to Astro 6+.

## Editing content

- `src/data/profile.ts` – name, tagline, intro, social links, stats.fm username.
- `src/content/work/*.md` – one file per job. Frontmatter: `company`, `role`, `startDate`, optional `endDate` (omit for the current job), `tech`. The Markdown body is the description.
- `src/content/projects/*.md` – one file per project. Frontmatter: `title`, `summary`, `date`, `tech`, optional `url`, `image`, `cover`, `caseStudy`.
- A résumé link appears automatically if a `public/*resume*.pdf` file exists.

## Writing a case study

1. Create `src/content/notes/<slug>.mdx`. The slug becomes the URL: `/notes/<slug>`.
2. Frontmatter: `title`, `summary`, `date`, optional `draft` (default `false`; drafts only show in dev), `project` (a slug from `src/content/projects`), `work` (a slug from `src/content/work`), `role`, `stack`, `links` (`- label` / `href`) and `cover`.
3. Write the body in Markdown. Two components are available without imports:
   - `<MarginNote>short aside</MarginNote>` renders a handwritten note in the right margin on large screens, inline on mobile.
   - `<Todo>what to fill in</Todo>` renders a dashed "to fill in" box in `npm run dev` only. It renders nothing in production builds, so you can leave prompts in while drafting. Search for `<Todo>` before publishing.
4. For a project, set `caseStudy: true` in its Markdown so its card shows "case study →". A work entry links to its note automatically when the note sets `work`.

## Structure

```
src/
  components/   Astro components (ParticleName is the landing visual) plus the React islands (NowPlaying, ThemeToggle)
  content/      work, projects, notes (Markdown)
  hooks/        useNowPlaying (stats.fm polling, pauses when the tab is hidden)
  layouts/      Base.astro (head, SEO, theme init)
  lib/          types, date formatting, résumé lookup
  scripts/      reveal.ts (scroll-reveal observer)
  styles/       global.css (theme tokens, fonts)
```
