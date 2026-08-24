import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Project } from "@/content/projects";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ProjectCard({ project, index }: { project: Project; index?: number }) {
  return (
    <Card className="flex h-full flex-col border-border/80 bg-card/60">
      <CardHeader className="gap-3">
        <div className="flex items-center justify-between gap-3 text-xs tracking-wide text-muted-foreground uppercase">
          <span>{index !== undefined ? String(index + 1).padStart(2, "0") : project.year}</span>
          <Badge variant="secondary">{project.sourceLabel}</Badge>
        </div>
        <CardTitle className="font-heading text-2xl font-normal tracking-tight">
          <Link href={`/work/${project.slug}`} className="hover:text-primary">
            {project.title}
          </Link>
        </CardTitle>
        <CardDescription className="text-base leading-relaxed text-muted-foreground">
          {project.summary}
        </CardDescription>
      </CardHeader>
      <CardContent className="mt-auto">
        <ul className="flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <li key={item}>
              <Badge variant="outline">{item}</Badge>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2">
        <Link href={`/work/${project.slug}`} className={cn(buttonVariants({ size: "sm" }))}>
          Case notes
        </Link>
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            Live
            <ArrowUpRight data-icon="inline-end" />
          </a>
        ) : null}
        {project.repo ? (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
          >
            Code
          </a>
        ) : null}
      </CardFooter>
    </Card>
  );
}
