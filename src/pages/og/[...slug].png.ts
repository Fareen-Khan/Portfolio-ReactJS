import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { profile } from "@/data/profile";
import { getPublishedPosts } from "@/lib/writing";

// satori reads TTF/OTF/WOFF (not WOFF2), so use the static Fontsource files.
const font = (pkg: string, file: string) => readFileSync(join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file));
const fonts = [
  { name: "Fraunces", data: font("fraunces", "fraunces-latin-500-normal.woff"), weight: 500, style: "normal" },
  { name: "Inter", data: font("inter", "inter-latin-400-normal.woff"), weight: 400, style: "normal" },
  { name: "JetBrains Mono", data: font("jetbrains-mono", "jetbrains-mono-latin-400-normal.woff"), weight: 400, style: "normal" },
] as const;

const BG = "#141311";
const INK = "#efe9dd";
const SOFT = "#9c968b";
const ACCENT = "#ec6a4f";

type Card = { label: string; title: string; subtitle: string };

export const getStaticPaths = (async () => {
  const notes = await getCollection("notes", ({ data }) => !data.draft);
  const posts = await getPublishedPosts();
  const cards: [string, Card][] = [
    ["index", { label: "fareen khan", title: profile.name, subtitle: profile.tagline }],
    ["notes", { label: "liner notes", title: "Liner notes", subtitle: "Case studies on the work and projects behind the tracklist." }],
    ["writing", { label: "writing", title: "Writing", subtitle: "Notes and posts on building software." }],
    ...notes.map((n): [string, Card] => [`notes/${n.id}`, { label: "liner notes", title: n.data.title, subtitle: n.data.summary }]),
    ...posts.map((p): [string, Card] => [`writing/${p.id}`, { label: "writing", title: p.data.title, subtitle: p.data.summary }]),
  ];
  return cards.map(([slug, card]) => ({ params: { slug }, props: card }));
}) satisfies GetStaticPaths;

const el = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });

export const GET: APIRoute = async ({ props }) => {
  const { label, title, subtitle } = props as Card;
  // Shrink long titles so they stay within three lines.
  const titleSize = title.length > 36 ? 64 : title.length > 20 ? 88 : 120;

  const tree = el(
    "div",
    {
      width: 1200,
      height: 630,
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "64px 80px",
      background: BG,
      backgroundImage: "radial-gradient(#2c2925 2px, transparent 2px)",
      backgroundSize: "36px 36px",
      color: INK,
    },
    [
      el("div", { display: "flex", alignItems: "center", gap: 14, fontFamily: "JetBrains Mono", fontSize: 28, color: SOFT }, [
        el("div", { width: 14, height: 14, borderRadius: 7, background: ACCENT }),
        el("div", {}, label),
      ]),
      el("div", { display: "flex", flexDirection: "column", width: 1040 }, [
        el("div", { fontFamily: "Fraunces", fontWeight: 500, fontSize: titleSize, lineHeight: 1.1, letterSpacing: -2, width: 1040 }, title),
        el("div", { width: 120, height: 8, background: ACCENT, marginTop: 32, marginBottom: 24 }),
        el(
          "div",
          { fontFamily: "Inter", fontSize: 28, lineHeight: 1.4, color: SOFT, width: 960 },
          subtitle.length > 130 ? `${subtitle.slice(0, 127)}...` : subtitle,
        ),
      ]),
    ],
  );

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const svg = await satori(tree as any, { width: 1200, height: 630, fonts: [...fonts] });
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
