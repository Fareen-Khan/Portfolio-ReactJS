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

## Writing and the admin editor

Blog posts live in `src/content/writing/<slug>/index.mdoc` (Markdoc, with an optional `cover` image beside it) and are edited in a [Keystatic](https://keystatic.com) admin UI, which also edits projects (`src/content/projects`) and work (`src/content/work`).

- **Local:** run `npm run dev` and open http://localhost:4321/keystatic. Edits write straight to the files; commit them as usual.
- **Production:** `/keystatic` on the live site. Saving commits to the `master` branch of `Fareen-Khan/Portfolio-ReactJS`, which triggers a Vercel redeploy. One-time setup:
  1. Locally, run `$env:PUBLIC_KEYSTATIC_STORAGE="github"; npm run dev` (PowerShell) and open http://127.0.0.1:4321/keystatic (use 127.0.0.1, not localhost).
  2. Follow Keystatic's prompt to create the GitHub App on your account and install it on this repo. Keystatic writes the four keys to `.env` (git-ignored).
  3. In the GitHub App's settings, add the callback URL `https://fareenkhan.vercel.app/api/keystatic/github/oauth/callback`.
  4. Copy the four values from `.env` into the Vercel project's environment variables (see `.env.example`): `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`. Then redeploy.
- Posts with `draft` ticked are hidden in production (shown with a "draft" label in dev). `/rss.xml` lists published posts.
- Only `/keystatic` and `/api/keystatic` run as serverless functions (Vercel adapter); everything else is prerendered.
- The first save of an existing project or work file in Keystatic reformats its frontmatter (unquoted strings, block-style `tech` lists, unquoted dates). The values are unchanged.
- Case studies (`src/content/notes/*.mdx`) are not in the editor because they use imports and custom components; edit them as files.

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
  components/   Astro components (ParticleName is the landing visual) plus the React island NowPlaying
  content/      work, projects, notes (Markdown/MDX), writing (Markdoc)
  hooks/        useNowPlaying (stats.fm polling, pauses when the tab is hidden)
  layouts/      Base.astro (head, SEO, theme init)
  lib/          types, date formatting, résumé lookup
  scripts/      reveal.ts (scroll-reveal observer)
  styles/       global.css (theme tokens, fonts)
```
