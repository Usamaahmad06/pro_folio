import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { ProjectCard } from "@/components/project-card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { howThisWasMade } from "@/content/linkedin";
import { profile } from "@/content/profile";
import { getCursorProjects, getFeaturedProjects } from "@/content/projects";
import { cn } from "@/lib/utils";

export default function Home() {
  const featured = getFeaturedProjects();
  const cursorWork = getCursorProjects();

  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_0.7fr] lg:py-20">
        <div className="space-y-6">
          <p className="text-sm tracking-[0.2em] text-primary uppercase">
            {profile.title}
          </p>
          <h1 className="font-heading max-w-3xl text-5xl leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {profile.headline}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/work" className={cn(buttonVariants({ size: "lg" }))}>
              See the work
              <ArrowRight data-icon="inline-end" />
            </Link>
            <Link
              href="/linkedin"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              How to use this on LinkedIn
            </Link>
          </div>
          <p className="text-sm text-muted-foreground">{profile.availability}</p>
        </div>
        <aside className="flex flex-col justify-between gap-6 rounded-2xl border border-border/80 bg-card/50 p-6">
          <div className="flex items-center gap-4">
            <Image
              src={profile.avatar}
              alt={`Portrait of ${profile.name}`}
              width={72}
              height={72}
              className="size-[72px] rounded-full ring-1 ring-border"
            />
            <div>
              <p className="font-medium">{profile.name}</p>
              <a
                className="text-sm text-muted-foreground hover:text-foreground"
                href={profile.github}
              >
                github.com/{profile.githubHandle}
              </a>
            </div>
          </div>
          <Separator />
          <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p className="flex items-start gap-2 text-foreground">
              <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />
              {cursorWork.length} Cursor Cloud Agent project in this workspace,
              plus public GitHub work.
            </p>
            <p>{profile.summary}</p>
          </div>
        </aside>
      </section>

      <section className="border-y border-border/70 bg-card/30">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
          {howThisWasMade.map((step, index) => (
            <article key={step.title} className="space-y-2">
              <p className="font-mono text-xs tracking-widest text-primary">
                0{index + 1}
              </p>
              <h2 className="font-heading text-2xl tracking-tight">{step.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-heading text-4xl tracking-tight">Selected work</h2>
            <p className="text-muted-foreground">
              Cursor-built work first, then public GitHub projects and collaborations.
            </p>
          </div>
          <Link href="/work" className={cn(buttonVariants({ variant: "ghost" }))}>
            Full index
            <ArrowRight data-icon="inline-end" />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <h2 className="font-heading text-4xl tracking-tight">About</h2>
          {profile.about.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {profile.skills.map((skill) => (
            <div key={skill.group} className="rounded-xl border border-border/80 bg-card/40 p-5">
              <h3 className="mb-3 text-sm tracking-wide text-primary uppercase">
                {skill.group}
              </h3>
              <ul className="flex flex-wrap gap-1.5">
                {skill.items.map((item) => (
                  <li key={item}>
                    <Badge variant="outline">{item}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="border-t border-border/70 bg-card/20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div className="space-y-3">
            <h2 className="font-heading text-4xl tracking-tight">Contact</h2>
            <p className="max-w-md text-muted-foreground">
              Roles, collaborations, and questions about the work. Email opens in
              your mail app — there is no backend on this site.
            </p>
            <a className="inline-block text-sm text-primary hover:underline" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
