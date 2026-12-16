import { useFirestoreCollection } from "@/hooks/useFirestoreCollection";
import { jobConverter } from "@/lib/firestore";
import { formatDateRange } from "@/lib/format";
import { SurfaceCard } from "@/components/SurfaceCard";
import { TechBadges } from "@/components/TechBadges";
import { SectionError } from "./SectionError";

export function Work() {
  const { data: jobs, error } = useFirestoreCollection("work", jobConverter, "start_date");

  return (
    <section id="work" aria-label="Work experience" className="mb-16">
      {error && <SectionError what="work experience" />}
      <ul className="space-y-6">
        {jobs.map((job) => (
          <li key={job.id}>
            <SurfaceCard>
              <div className="grid grid-cols-1 items-baseline gap-5 lg:grid-cols-[auto_1fr]">
                <p className="text-gray-400 text-base sm:text-lg lg:text-sm">
                  {formatDateRange(job.startDate, job.endDate)}
                </p>
                <div className="space-y-2 text-gray-400">
                  <h3 className="font-medium text-white text-lg sm:text-xl lg:text-base">
                    {job.role} · {job.company}
                  </h3>
                  <p className="text-base sm:text-lg lg:text-sm whitespace-pre-line">
                    {job.description}
                  </p>
                  <TechBadges items={job.languages} />
                </div>
              </div>
            </SurfaceCard>
          </li>
        ))}
      </ul>
    </section>
  );
}
