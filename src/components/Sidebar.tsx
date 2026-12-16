import { Github, Linkedin, type LucideIcon } from "lucide-react";
import { profile, type SocialIcon } from "@/data/profile";
import { NowPlaying } from "./NowPlaying";

const icons: Record<SocialIcon, LucideIcon> = { github: Github, linkedin: Linkedin };

export function Sidebar() {
  return (
    <aside className="w-full md:w-1/3 p-8 md:sticky md:top-0 flex flex-col md:h-screen">
      <h1 className="text-5xl font-bold text-white">{profile.name}</h1>
      <p className="mt-2 text-2xl text-gray-400">{profile.title}</p>

      <nav aria-label="Social links" className="flex flex-row space-x-2 mt-4">
        {profile.socials.map(({ label, href, icon }) => {
          const Icon = icons[icon];
          return (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="rounded-lg p-1 text-gray-400 hover:bg-zinc-800"
            >
              <Icon className="w-6 h-6" aria-hidden />
            </a>
          );
        })}
      </nav>

      <div className="mt-auto pt-8">
        <NowPlaying />
      </div>
    </aside>
  );
}
