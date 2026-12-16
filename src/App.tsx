import { MouseFollower } from "./components/MouseFollower";
import { Sidebar } from "./components/Sidebar";
import { Bio } from "./components/sections/Bio";
import { Work } from "./components/sections/Work";
import { Projects } from "./components/sections/Projects";

export default function App() {
  return (
    <>
      <MouseFollower />
      <div className="min-h-screen text-gray-300">
        <div className="container mx-auto flex flex-col md:flex-row">
          <Sidebar />
          <main className="w-full md:flex-1 p-8 space-y-16 md:border-l md:border-gray-800">
            <Bio />
            <Work />
            <Projects />
          </main>
        </div>
      </div>
    </>
  );
}
