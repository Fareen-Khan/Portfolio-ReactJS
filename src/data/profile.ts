// Everything personal shown on the site lives here, so content edits
// never require touching component code.

export const profile = {
  name: "Fareen Khan",
  title: "Software Engineer",
  tagline: "full-stack and iOS engineer",
  intro:
    "I build apps where mobile meets web: SwiftUI, React and TypeScript. Currently shipping at MethodCRM. Usually with something playing.",
  socials: [
    { label: "GitHub", href: "https://github.com/fareen-khan" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/fareenkhan/" },
  ],
  statsFmUser: "mcstar123",
  /** Used by /writing, its share image and the RSS feed. */
  writingDescription: "Notes and posts on building software.",
} as const;
