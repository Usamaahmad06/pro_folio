"use client";

import { useMemo, useState } from "react";
import { FolderOpen } from "lucide-react";

import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import type { Project, ProjectSource } from "@/content/projects";

const filters: { id: "all" | ProjectSource; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "cursor", label: "Cursor" },
  { id: "github", label: "GitHub" },
  { id: "collaboration", label: "Collaborations" },
];

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");

  const visible = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((project) => project.source === filter);
  }, [filter, projects]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {filters.map((item) => (
          <Button
            key={item.id}
            type="button"
            size="sm"
            variant={filter === item.id ? "default" : "outline"}
            onClick={() => setFilter(item.id)}
            aria-pressed={filter === item.id}
          >
            {item.label}
          </Button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border px-6 py-16 text-center">
          <FolderOpen className="size-8 text-muted-foreground" />
          <p className="font-medium">Nothing in this filter yet</p>
          <p className="max-w-md text-sm text-muted-foreground">
            New Cursor agent projects land here after they are added to{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-foreground">src/content/projects.ts</code>.
          </p>
          <Button type="button" variant="outline" onClick={() => setFilter("all")}>
            Show all work
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {visible.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
