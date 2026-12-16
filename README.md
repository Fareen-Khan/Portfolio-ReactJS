# Fareen Khan – Portfolio

A single-page "liner notes" portfolio: a journal with a soundtrack. Built with **Astro 5**, React islands (theme toggle and the live "now playing" card from the stats.fm API) and **Tailwind CSS v4**. Dark by default, light theme opt-in. No database and no `.env` needed.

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

## Structure

```
src/
  components/   Astro components plus the React islands (NowPlaying, ThemeToggle)
  content/      work, projects, notes (Markdown)
  hooks/        useNowPlaying (stats.fm polling, pauses when the tab is hidden)
  layouts/      Base.astro (head, SEO, theme init)
  lib/          types and date formatting
  styles/       global.css (theme tokens, fonts)
```
