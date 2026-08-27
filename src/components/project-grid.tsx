"use client";

import { useMemo, useState } from "react";
import { FolderOpen } from "lucide-react";

import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import type { Project, ProjectSource } from "@/content/projects";

const filters: { id: "all" | ProjectSource; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "product", label: "Product" },
  { id: "industry", label: "Industry" },
  { id: "research", label: "Research" },
  { id: "github", label: "GitHub" },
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
        <div className="glass flex flex-col items-center gap-3 rounded-xl px-6 py-16 text-center">
          <FolderOpen className="size-8 text-muted-foreground" />
          <p className="font-medium">Nothing in this filter yet</p>
          <p className="max-w-md text-sm text-muted-foreground">
            Try another filter, or go back to the full list.
          </p>
          <Button type="button" variant="outline" onClick={() => setFilter("all")}>
            Show all work
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {visible.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              wide={filter === "all" && index === 0}
              className={filter === "all" && index === 0 ? "md:col-span-2" : undefined}
              priority={index < 2}
            />
          ))}
        </div>
      )}
    </div>
  );
}
