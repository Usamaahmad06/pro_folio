import type { Metadata } from "next";
import { Download } from "lucide-react";

import { ExperienceList } from "@/components/experience-list";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { getFeaturedProjects, projects } from "@/content/projects";
import { awards, certifications, education } from "@/content/resume";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "CV",
  description: `Curriculum vitae for ${profile.name}, ${profile.title} in ${profile.location}.`,
};

export default function CvPage() {
  const featured = getFeaturedProjects();

  return (
    <main className="mx-auto w-full max-w-3xl space-y-12 px-4 py-14 sm:px-6">
      <header className="space-y-4">
        <p className="text-sm tracking-[0.2em] text-primary uppercase">{profile.title}</p>
        <h1 className="font-heading text-5xl tracking-tight">{profile.name}</h1>
        <p className="leading-relaxed text-muted-foreground">{profile.summary}</p>
        <p className="text-sm text-muted-foreground">
          {profile.location} · {profile.phone} · {profile.email} · github.com/{profile.githubHandle}
        </p>
        <a href={profile.cvHref} className={cn(buttonVariants({ size: "lg" }))}>
          <Download data-icon="inline-start" />
          {profile.cvLabel}
        </a>
      </header>

      <section className="space-y-3">
        <h2 className="font-heading text-3xl tracking-tight">Profile</h2>
        {profile.about.map((paragraph) => (
          <p key={paragraph} className="leading-relaxed text-muted-foreground">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-3xl tracking-tight">Experience</h2>
        <ExperienceList />
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-3xl tracking-tight">Selected projects</h2>
        <ul className="space-y-3">
          {featured.map((project) => (
            <li key={project.slug}>
              <p className="font-medium">{project.title}</p>
              <p className="text-sm text-muted-foreground">{project.summary}</p>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted-foreground">
          {projects.length} projects in total, including GitHub work under {profile.githubHandle}.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-3xl tracking-tight">Education</h2>
        <ul className="space-y-3">
          {education.map((item) => (
            <li key={item.title}>
              <p className="font-medium">{item.title}</p>
              <p className="text-sm text-muted-foreground">
                {item.school} · {item.dates}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-3xl tracking-tight">Core skills</h2>
        <div className="space-y-4">
          {profile.skills.map((skill) => (
            <div key={skill.group}>
              <h3 className="mb-2 text-sm tracking-wide text-primary uppercase">{skill.group}</h3>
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

      <section className="space-y-4">
        <h2 className="font-heading text-3xl tracking-tight">Certifications</h2>
        <ul className="space-y-3">
          {certifications.map((item) => (
            <li key={item.title}>
              <p className="font-medium">{item.title}</p>
              <p className="text-sm text-muted-foreground">
                {item.issuer}
                {"detail" in item && item.detail ? ` · ${item.detail}` : ""}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="font-heading mb-3 text-2xl tracking-tight">Languages</h2>
          <ul className="space-y-1 text-sm text-muted-foreground">
            {profile.spokenLanguages.map((item) => (
              <li key={item.name}>
                {item.name} — {item.level}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-heading mb-3 text-2xl tracking-tight">Awards</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {awards.map((item) => (
              <li key={item.title}>
                <span className="text-foreground">{item.title}.</span> {item.detail}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="space-y-2 text-sm text-muted-foreground">
        <p>Driving license: {profile.licenses.join(", ")}.</p>
        <p>Interests: {profile.interests.join(", ")}.</p>
      </section>
    </main>
  );
}
