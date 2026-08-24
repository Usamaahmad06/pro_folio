import type { Metadata } from "next";

import { ProjectGrid } from "@/components/project-grid";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Projects Usama Ahmad has shipped — Cursor Cloud Agent work, public GitHub repositories, and collaborations.",
};

export default function WorkPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-14 sm:px-6">
      <div className="max-w-2xl space-y-3">
        <p className="text-sm tracking-[0.2em] text-primary uppercase">Index</p>
        <h1 className="font-heading text-5xl tracking-tight">Work</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Everything listed here is public and inspectable. Filter by Cursor if
          you only want the agent-built work from this workspace.
        </p>
      </div>
      <ProjectGrid projects={projects} />
    </main>
  );
}
