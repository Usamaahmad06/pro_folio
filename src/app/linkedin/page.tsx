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
import { howThisWasMade, linkedinSteps } from "@/content/linkedin";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "How this works on LinkedIn",
  description:
    "How a developer portfolio works, how this site was made in Cursor, and how to pin it on a LinkedIn profile.",
};

export default function LinkedInPage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-14 px-4 py-14 sm:px-6">
      <header className="space-y-4">
        <p className="text-sm tracking-[0.2em] text-primary uppercase">Playbook</p>
        <h1 className="font-heading text-5xl tracking-tight">
          How this portfolio works, and how to put it on LinkedIn
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          LinkedIn is a directory. A portfolio is the proof. You host a site, paste
          the URL into your profile, and keep the projects honest. This page is the
          full loop for {profile.name}.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="font-heading text-3xl tracking-tight">What a portfolio is for</h2>
        <p className="leading-relaxed text-muted-foreground">
          When someone opens your LinkedIn profile they get a photo, a headline, and
          a wall of experience. They will not clone your repos. A portfolio is one
          URL that answers: who you are, what you have shipped, and how to reach
          you. Featured links, the website field, and a post are just ways to point
          people at that URL.
        </p>
      </section>

      <section className="space-y-5">
        <h2 className="font-heading text-3xl tracking-tight">How this site was made</h2>
        <ol className="space-y-5">
          {howThisWasMade.map((step, index) => (
            <li key={step.title} className="grid gap-2 sm:grid-cols-[3rem_1fr]">
              <span className="font-mono text-sm text-primary">0{index + 1}</span>
              <div>
                <h3 className="font-medium">{step.title}</h3>
                <p className="mt-1 leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="leading-relaxed text-muted-foreground">
          Cursor Cloud Agent listing for this workspace only returned this run —
          there were no earlier agent projects on the same repo. Public GitHub work
          is still included so the profile is not a single-page demo.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-3xl tracking-tight">Pin it on LinkedIn</h2>
        <Accordion defaultValue={["0"]}>
          {linkedinSteps.map((step, index) => (
            <AccordionItem key={step.title} value={String(index)}>
              <AccordionTrigger className="text-base">{step.title}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {step.body}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="space-y-3 rounded-2xl border border-border/80 bg-card/40 p-6">
        <h2 className="font-heading text-2xl tracking-tight">Add the next Cursor project</h2>
        <p className="leading-relaxed text-muted-foreground">
          Open <code className="rounded bg-muted px-1 py-0.5 text-foreground">src/content/projects.ts</code>,
          copy an existing entry, and set <code className="rounded bg-muted px-1 py-0.5 text-foreground">source: &quot;cursor&quot;</code>.
          It will show up on the home page, the work index, and the Cursor filter.
        </p>
        <Link href="/work" className={cn(buttonVariants())}>
          See current work
          <ArrowRight data-icon="inline-end" />
        </Link>
      </section>
    </main>
  );
}
