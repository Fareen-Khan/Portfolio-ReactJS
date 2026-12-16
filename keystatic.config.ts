import { config, collection, fields } from "@keystatic/core";

// Local files while developing; commits straight to GitHub in production.
// GitHub mode commits to the repo's default branch (master) unless you create
// a branch from the Keystatic UI, so no `branchPrefix` is needed.
// Set PUBLIC_KEYSTATIC_STORAGE=github locally to run Keystatic's one-time GitHub
// App setup, which writes the app's keys to .env (see README "Admin").
const storage =
  import.meta.env.PROD || import.meta.env.PUBLIC_KEYSTATIC_STORAGE === "github"
  ? ({ kind: "github", repo: "Fareen-Khan/Portfolio-ReactJS" } as const)
  : ({ kind: "local" } as const);

const tech = fields.array(fields.text({ label: "Tech" }), {
  label: "Tech",
  itemLabel: (props) => props.value,
});

export default config({
  storage,
  ui: { brand: { name: "Fareen Khan" } },
  collections: {
    writing: collection({
      label: "Writing",
      slugField: "title",
      path: "src/content/writing/*/",
      format: { contentField: "content" },
      entryLayout: "content",
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        summary: fields.text({
          label: "Summary",
          multiline: true,
          validation: { isRequired: true, length: { max: 200 } },
          description: "One or two sentences. Shown in lists, RSS and link previews.",
        }),
        date: fields.date({
          label: "Publish date",
          validation: { isRequired: true },
          defaultValue: { kind: "today" },
        }),
        updated: fields.date({ label: "Updated (optional)" }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          itemLabel: (props) => props.value,
        }),
        cover: fields.image({
          label: "Cover image (optional)",
          description: "Stored next to the post and optimised at build time.",
        }),
        coverAlt: fields.text({
          label: "Cover description (alt text)",
          description: "Describe the cover for screen readers. Leave empty if it's purely decorative.",
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Drafts are hidden on the live site.",
          defaultValue: false,
        }),
        content: fields.markdoc({
          label: "Body",
          options: { image: { publicPath: "./" } },
        }),
      },
    }),

    projects: collection({
      label: "Projects",
      slugField: "title",
      path: "src/content/projects/*",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({
          name: { label: "Title" },
          slug: { description: "Don't change the slug of a project that has a case study: the case study links to it by slug." },
        }),
        summary: fields.text({ label: "Summary", multiline: true, validation: { isRequired: true } }),
        url: fields.url({ label: "URL" }),
        image: fields.text({ label: "Image URL" }),
        tech,
        date: fields.date({ label: "Date", validation: { isRequired: true } }),
        caseStudy: fields.checkbox({
          label: "Has a case study",
          description: "Needs a matching file in src/content/notes (edited as a file).",
          defaultValue: false,
        }),
        featured: fields.checkbox({ label: "Featured", defaultValue: false }),
        cover: fields.text({ label: "Cover image URL" }),
        content: fields.emptyContent({ extension: "md" }),
      },
    }),

    work: collection({
      label: "Work",
      slugField: "company",
      path: "src/content/work/*",
      format: { contentField: "content" },
      schema: {
        company: fields.slug({
          name: { label: "Company" },
          slug: { description: "Don't change the slug of a job that has a case study: the case study links to it by slug." },
        }),
        role: fields.text({ label: "Role", validation: { isRequired: true } }),
        startDate: fields.date({ label: "Start date", validation: { isRequired: true } }),
        endDate: fields.date({ label: "End date (leave empty for current job)" }),
        tech,
        content: fields.markdoc({ label: "Description", extension: "md" }),
      },
    }),
  },
});
