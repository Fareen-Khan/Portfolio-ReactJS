import { ArrowUpRight } from "lucide-react";
import { useFirestoreCollection } from "@/hooks/useFirestoreCollection";
import { projectConverter } from "@/lib/firestore";
import { SurfaceCard } from "@/components/SurfaceCard";
import { TechBadges } from "@/components/TechBadges";
import { SectionError } from "./SectionError";

export function Projects() {
  const { data: projects, error } = useFirestoreCollection("portfolio", projectConverter, "created_at");

  return (
    <section id="projects" aria-label="Projects" className="mb-16">
      {error && <SectionError what="projects" />}
      <ul className="space-y-6">
        {projects.map((p) => (
          <li key={p.id}>
            <SurfaceCard>
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-[auto_1fr]">
                {p.imageUrl && (
                  <img
                    src={p.imageUrl}
                    alt=""
                    loading="lazy"
                    className="order-2 lg:order-1 w-full h-auto lg:w-32 lg:h-32 rounded-lg object-cover"
                  />
                )}
                <div className="order-1 lg:order-2 text-gray-400">
                  <div className="flex items-end space-x-2">
                    <h3 className="font-medium text-white text-lg sm:text-xl lg:text-base">{p.title}</h3>
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.title}`}>
                        <ArrowUpRight className="w-4 h-4 text-gray-400 hover:text-white" />
                      </a>
                    )}
                  </div>
                  <p className="mt-1 text-base sm:text-lg lg:text-sm">{p.description}</p>
                  <TechBadges items={p.languages} />
                </div>
              </div>
            </SurfaceCard>
          </li>
        ))}
      </ul>
    </section>
  );
}
