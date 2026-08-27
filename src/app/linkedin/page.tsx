import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { linkedinSteps, shareSteps } from "@/content/linkedin";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Share this URL",
  description: `How to share ${profile.name}'s portfolio URL on LinkedIn, email, and anywhere else.`,
};

export default function LinkedInPage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-14 px-4 py-14 sm:px-6">
      <header className="space-y-4">
        <p className="text-sm tracking-[0.2em] text-primary uppercase">Share</p>
        <h1 className="font-heading text-5xl tracking-tight">
          One URL is the profile
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Drop the homepage link anywhere. People who open it get the CV, GitHub{" "}
          {profile.githubHandle}, QuizPatente Bilingue, and the rest of the work — without
          needing a file attached.
        </p>
      </header>

      <section className="space-y-5">
        <h2 className="font-heading text-3xl tracking-tight">How sharing works</h2>
        <ol className="space-y-5">
          {shareSteps.map((step, index) => (
            <li key={step.title} className="grid gap-2 sm:grid-cols-[3rem_1fr]">
              <span className="font-mono text-sm text-primary">0{index + 1}</span>
              <div>
                <h3 className="font-medium">{step.title}</h3>
                <p className="mt-1 leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-3xl tracking-tight">On LinkedIn</h2>
        <Accordion defaultValue={["0"]} className="glass rounded-2xl px-4">
          {linkedinSteps.map((step, index) => (
            <AccordionItem key={step.title} value={String(index)}>
              <AccordionTrigger className="text-base">{step.title}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{step.body}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="flex flex-wrap gap-3">
        <Link href="/" className={cn(buttonVariants())}>
          Back to profile
          <ArrowRight data-icon="inline-end" />
        </Link>
        <a href={profile.cvHref} className={cn(buttonVariants({ variant: "outline" }))}>
          Download CV
        </a>
      </section>
    </main>
  );
}
