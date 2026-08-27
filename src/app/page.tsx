import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { ExperienceList } from "@/components/experience-list";
import { ProjectCard } from "@/components/project-card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { shareSteps } from "@/content/linkedin";
import { profile } from "@/content/profile";
import { getFeaturedProjects } from "@/content/projects";
import { awards, certifications, education } from "@/content/resume";
import { cn } from "@/lib/utils";

export default function Home() {
  const featured = getFeaturedProjects();

  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.35fr_0.65fr] lg:py-20">
        <div className="space-y-6">
          <p className="text-sm tracking-[0.2em] text-primary uppercase">{profile.title}</p>
          <h1 className="font-heading max-w-3xl text-5xl leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {profile.headline}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-primary" />
              {profile.location}
            </span>
            <a className="inline-flex items-center gap-1.5 hover:text-foreground" href={profile.phoneHref}>
              <Phone className="size-3.5 text-primary" />
              {profile.phone}
            </a>
            <a className="inline-flex items-center gap-1.5 hover:text-foreground" href={`mailto:${profile.email}`}>
              <Mail className="size-3.5 text-primary" />
              {profile.email}
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/work" className={cn(buttonVariants({ size: "lg" }))}>
              See the work
              <ArrowRight data-icon="inline-end" />
            </Link>
            <a href={profile.cvHref} className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
              <Download data-icon="inline-start" />
              Download CV
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "ghost", size: "lg" }))}
            >
              github.com/{profile.githubHandle}
            </a>
          </div>
          <p className="text-sm text-muted-foreground">{profile.availability}</p>
        </div>
        <aside className="glass flex flex-col justify-between gap-6 rounded-2xl p-6">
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
              <a className="text-sm text-muted-foreground hover:text-foreground" href={profile.github}>
                github.com/{profile.githubHandle}
              </a>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{profile.summary}</p>
          <a href={profile.cvHref} className="text-sm text-primary hover:underline">
            Full CV as Word document →
          </a>
        </aside>
      </section>

      <section className="relative">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:px-6 md:grid-cols-3">
          {shareSteps.map((step, index) => (
            <article key={step.title} className="glass space-y-2 rounded-2xl p-5">
              <p className="font-mono text-xs tracking-widest text-primary">0{index + 1}</p>
              <h2 className="font-heading text-2xl tracking-tight">{step.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-heading text-4xl tracking-tight">Selected work</h2>
            <p className="text-muted-foreground">
              QuizPatente Bilingue, industrial LLM work, and research on GitHub.
            </p>
          </div>
          <Link href="/work" className={cn(buttonVariants({ variant: "ghost" }))}>
            Full index
            <ArrowRight data-icon="inline-end" />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              wide={index === 0}
              className={index === 0 ? "md:col-span-2" : undefined}
              priority={index === 0}
            />
          ))}
        </div>
      </section>

      <section id="experience" className="border-t border-white/10">
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-heading text-4xl tracking-tight">Experience</h2>
            <p className="text-muted-foreground">From the CV, newest first.</p>
          </div>
          <ExperienceList />
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <h2 className="font-heading text-4xl tracking-tight">About</h2>
          {profile.about.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
          <div className="grid gap-4 pt-2 sm:grid-cols-2">
            <div>
              <h3 className="mb-2 text-sm tracking-wide text-primary uppercase">Education</h3>
              <ul className="space-y-3 text-sm">
                {education.map((item) => (
                  <li key={item.title}>
                    <p className="font-medium text-foreground">{item.title}</p>
                    <p className="text-muted-foreground">{item.school}</p>
                    <p className="text-muted-foreground">{item.dates}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-2 text-sm tracking-wide text-primary uppercase">Languages</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {profile.spokenLanguages.map((item) => (
                  <li key={item.name}>
                    {item.name} — {item.level}
                  </li>
                ))}
              </ul>
              <h3 className="mt-4 mb-2 text-sm tracking-wide text-primary uppercase">License</h3>
              <p className="text-sm text-muted-foreground">{profile.licenses.join(", ")}</p>
            </div>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {profile.skills.map((skill) => (
            <div key={skill.group} className="glass rounded-xl p-5">
              <h3 className="mb-3 text-sm tracking-wide text-primary uppercase">{skill.group}</h3>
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

      <section id="credentials" className="border-t border-white/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-heading mb-6 text-3xl tracking-tight">Certifications</h2>
            <ul className="space-y-4">
              {certifications.map((item) => (
                <li key={item.title} className="border-b border-white/10 pb-4 last:border-0">
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.issuer}
                    {"detail" in item && item.detail ? ` · ${item.detail}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-heading mb-6 text-3xl tracking-tight">Awards & interests</h2>
            <ul className="space-y-4">
              {awards.map((item) => (
                <li key={item.title}>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.detail}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">
              Interests: {profile.interests.join(", ")}.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-white/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div className="space-y-3">
            <h2 className="font-heading text-4xl tracking-tight">Contact</h2>
            <p className="max-w-md text-muted-foreground">
              Share this page as the profile URL. For a role or a collaboration, write here or
              use the details from the CV.
            </p>
            <ul className="space-y-1 text-sm">
              <li>
                <a className="text-primary hover:underline" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </li>
              <li>
                <a className="hover:underline" href={profile.phoneHref}>
                  {profile.phone}
                </a>
              </li>
              <li>
                <a className="hover:underline" href={profile.github}>
                  github.com/{profile.githubHandle}
                </a>
              </li>
            </ul>
          </div>
          <div className="glass rounded-2xl p-5 sm:p-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
