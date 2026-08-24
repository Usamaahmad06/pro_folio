import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getProject, projects } from "@/content/projects";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return { title: "Project" };
  }
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-3xl space-y-10 px-4 py-14 sm:px-6">
      <Link
        href="/work"
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "-ml-2")}
      >
        <ArrowLeft data-icon="inline-start" />
        All work
      </Link>
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>{project.year}</span>
          <Badge variant="secondary">{project.sourceLabel}</Badge>
        </div>
        <h1 className="font-heading text-5xl tracking-tight">{project.title}</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
        <div className="flex flex-wrap gap-2">
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ size: "lg" }))}
            >
              Open live site
              <ArrowUpRight data-icon="inline-end" />
            </a>
          ) : null}
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              View source
            </a>
          ) : null}
        </div>
      </header>
      <section className="grid gap-6 sm:grid-cols-2">
        <article className="rounded-xl border border-border/80 bg-card/40 p-5">
          <h2 className="mb-2 text-sm tracking-wide text-primary uppercase">Problem</h2>
          <p className="leading-relaxed text-muted-foreground">{project.problem}</p>
        </article>
        <article className="rounded-xl border border-border/80 bg-card/40 p-5">
          <h2 className="mb-2 text-sm tracking-wide text-primary uppercase">Outcome</h2>
          <p className="leading-relaxed text-muted-foreground">{project.outcome}</p>
        </article>
      </section>
      <section className="space-y-3">
        <h2 className="font-heading text-3xl tracking-tight">What shipped</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section className="space-y-3">
        <h2 className="text-sm tracking-wide text-primary uppercase">Stack</h2>
        <ul className="flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <li key={item}>
              <Badge variant="outline">{item}</Badge>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
