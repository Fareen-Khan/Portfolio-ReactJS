import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPublishedPosts } from "@/lib/writing";
import { profile } from "@/data/profile";

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: `${profile.name} — Writing`,
    description: profile.writingDescription,
    customData: "<language>en</language>",
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.summary,
      pubDate: p.data.date,
      link: `/writing/${p.id}/`,
    })),
  });
}
