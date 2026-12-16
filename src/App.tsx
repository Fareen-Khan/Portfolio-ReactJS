
import MouseFollower from "./components/MouseFollower";
import Spotify from "./components/Spotify";
import { Bio } from "./components/sections/Bio";
import { Work } from "./components/sections/Work";
import { Projects } from "./components/sections/Projects";
import { Github, Linkedin } from "lucide-react";

export default function App() {
  return (
    <>
      <MouseFollower />

      <div className="min-h-screen text-gray-300">
        <div className="container mx-auto flex flex-col md:flex-row">

          {/* ─── Sidebar ───────────────────────────── */}
          <aside className="w-full md:w-1/3 p-8 md:sticky md:top-0 flex flex-col md:h-screen">
            <h1 className="text-5xl font-bold text-white">Fareen Khan</h1>
            <p className="mt-2 text-2xl text-gray-400">
              Software Engineer
            </p>
            <div className="flex flex-row space-x-2 mt-4">
              <Github
                className="w-8 h-8 p-1 rounded-lg text-gray-400 hover:bg-zinc-800"
                onClick={() =>
                  window.open("https://github.com/fareen-khan")
                }
              />
              <Linkedin
                className="w-8 h-8 p-1 rounded-lg text-gray-400 hover:bg-zinc-800"
                onClick={() =>
                  window.open("https://www.linkedin.com/in/fareenkhan/")
                }
              />
            </div>
            <div className="mt-auto pt-8">
              <Spotify />
            </div>
          </aside>

          {/* ─── Main Content ─────────────────────── */}
          <main className="w-full md:flex-1 p-8 space-y-16 md:border-l md:border-gray-800">
            <Bio />

            {/* Work & Projects */}
            <Work />
            <Projects />
          </main>
        </div>
      </div>
    </>
  );
}
