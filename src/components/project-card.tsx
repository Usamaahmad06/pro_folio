import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ProjectCover } from "@/components/project-cover";
import { StoreLinks } from "@/components/store-links";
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

export function ProjectCard({
  project,
  index,
  wide = false,
  className,
  priority = false,
}: {
  project: Project;
  index?: number;
  wide?: boolean;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Card
      className={cn(
        "glass flex h-full flex-col overflow-hidden border-0 bg-transparent py-0 ring-0",
        wide && "md:grid md:grid-cols-[1.15fr_0.85fr] md:items-stretch",
        className
      )}
    >
      <ProjectCover
        src={project.image}
        alt={`${project.title} preview`}
        priority={priority}
        sizes={wide ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 768px) 100vw, 50vw"}
        className={cn(
          "rounded-t-xl",
          wide
            ? "aspect-[4/5] sm:aspect-[16/10] md:aspect-auto md:h-full md:min-h-[28rem] md:rounded-l-xl md:rounded-tr-none"
            : "aspect-[16/10]"
        )}
      />
      <div className="flex h-full flex-col">
        <CardHeader className="gap-3 pt-5">
          <div className="flex items-center justify-between gap-3 text-xs tracking-wide text-muted-foreground uppercase">
            <span>{index !== undefined ? String(index + 1).padStart(2, "0") : project.year}</span>
            <Badge variant="secondary" className="bg-white/8">
              {project.sourceLabel}
            </Badge>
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
                <Badge variant="outline" className="border-white/15 bg-white/5">
                  {item}
                </Badge>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter className="mt-auto flex flex-wrap gap-2 border-t border-white/10 bg-transparent">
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
          <StoreLinks appStore={project.appStore} playStore={project.playStore} />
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
      </div>
    </Card>
  );
}
