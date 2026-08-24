import { Badge } from "@/components/ui/badge";
import { experience } from "@/content/resume";

export function ExperienceList() {
  return (
    <ol className="space-y-6">
      {experience.map((job) => (
        <li
          key={`${job.role}-${job.company}`}
          className="rounded-xl border border-border/80 bg-card/40 p-5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-medium text-foreground">{job.role}</h3>
            <p className="text-sm text-muted-foreground">{job.dates}</p>
          </div>
          <p className="mt-1 text-sm text-primary">
            {job.company} · {job.location}
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
            {job.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          {job.tech ? (
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {job.tech.map((item) => (
                <li key={item}>
                  <Badge variant="outline">{item}</Badge>
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
