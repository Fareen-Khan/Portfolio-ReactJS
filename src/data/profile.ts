// Everything personal shown on the site lives here, so content edits
// never require touching component code.

export const profile = {
  name: "Fareen Khan",
  title: "Software Engineer",
  socials: [
    { label: "GitHub", href: "https://github.com/fareen-khan", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/fareenkhan/", icon: "linkedin" },
  ],
  bio: [
    "I am a Software Engineer passionate about building user-centric applications. My favorite work lies at the intersection of mobile and web development, where I can leverage my skills in Swift/SwiftUI, React/Next.js, TypeScript, and cloud platforms like Firebase and Vercel. I thrive on creating pixel-perfect interfaces in Figma and automating CI/CD pipelines in Docker, always with a focus on performance, maintainability, and delightful user experiences.",
    "In my free time I love activities like hiking, volleyball, playing piano, listening to music, and most of all travelling. My latest adventure involves Portugal. I visited Lisbon, Algarve and the Azores. Sao Miguel is one of the most beautiful places on earth. Fun fact: I blacked out in the middle of the Atlantic due to heat stroke while whale watching 😋.",
  ],
  statsFmUser: "mcstar123",
} as const;

export type SocialIcon = (typeof profile.socials)[number]["icon"];
