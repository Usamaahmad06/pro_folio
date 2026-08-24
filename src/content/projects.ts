export type ProjectSource = "cursor" | "github" | "collaboration";

export type Project = {
  slug: string;
  title: string;
  year: string;
  source: ProjectSource;
  sourceLabel: string;
  featured: boolean;
  live?: string;
  repo?: string;
  stack: string[];
  summary: string;
  problem: string;
  outcome: string;
  highlights: string[];
};

export const projects: Project[] = [
  {
    slug: "linkedin-portfolio",
    title: "LinkedIn profile portfolio",
    year: "2026",
    source: "cursor",
    sourceLabel: "Built in Cursor",
    featured: true,
    repo: "https://github.com/Usama06",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    summary:
      "This site. A public profile you can pin on LinkedIn: who I am, what I have shipped, and a clear path to contact me.",
    problem:
      "A LinkedIn headline and a GitHub username are not enough. Recruiters need a single, readable page that shows shipped work without asking them to clone a repo.",
    outcome:
      "A dark, mobile-ready portfolio with real projects, empty and error states, and a LinkedIn playbook so the site can actually get used.",
    highlights: [
      "Built end-to-end in a Cursor Cloud Agent session on this repository",
      "Projects, copy, and LinkedIn steps live in typed content files so new work is easy to add",
      "Includes the how-to: Featured section, website field, and a post you can share",
    ],
  },
  {
    slug: "pdf-generator",
    title: "Enterprise PDF Generator",
    year: "2025",
    source: "github",
    sourceLabel: "GitHub",
    featured: true,
    live: "https://pdf-generator-one-xi.vercel.app",
    repo: "https://github.com/Usama06/pdf-generator",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "@react-pdf/renderer"],
    summary:
      "A type-safe React app that generates invoices, rate confirmations, and purchase orders with live preview and one-click download.",
    problem:
      "Business documents still get assembled by hand. The goal was a browser tool that produces consistent, print-ready PDFs without a backend.",
    outcome:
      "Shipped on Vercel with templates for invoices, freight rate confirmations, and purchase orders, plus live preview before download.",
    highlights: [
      "Multiple document types with professional templates",
      "Live PDF preview and one-click download",
      "Typed forms, calculated totals, and Tailwind UI",
    ],
  },
  {
    slug: "voice-mapper",
    title: "Voice Mapper",
    year: "2025",
    source: "github",
    sourceLabel: "GitHub",
    featured: true,
    repo: "https://github.com/Usama06/voice-mapper",
    stack: ["Node.js", "Express", "FFmpeg", "Whisper", "Multer"],
    summary:
      "A local pipeline that maps images to voiceover, generates subtitles, and serves the workflow over Express.",
    problem:
      "Pairing stills with spoken audio and timed captions is slow if you do it by hand. The pipeline needed to sit on a machine, accept uploads, and produce aligned output.",
    outcome:
      "An Express service with FFmpeg, Whisper, and SRT parsing — a practical media pipeline rather than a demo CRUD API.",
    highlights: [
      "Upload and processing pipeline with Multer",
      "FFmpeg for media work, Whisper for transcription",
      "Subtitle generation with srt-parser-2",
    ],
  },
  {
    slug: "forkero",
    title: "Forkero",
    year: "2026",
    source: "collaboration",
    sourceLabel: "Collaboration",
    featured: true,
    repo: "https://github.com/castanedazen/forkero",
    stack: ["React", "TypeScript", "HTML"],
    summary:
      "Ongoing contributions to a meal-planning product that turns recipes and weekly plans into shoppable Instacart lists.",
    problem:
      "Meal plans fall apart at the grocery step. Forkero connects recipes to ingredient lists and sends people to Instacart to actually buy the food.",
    outcome:
      "Active contributor on the public repository — recent work includes app rendering fixes, session handling, and keeping the product moving on main.",
    highlights: [
      "Recipe-to-shopping-list flow aimed at Instacart fulfillment",
      "Recent commits on main and product branches",
      "Real product work, not a weekend clone",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getCursorProjects() {
  return projects.filter((project) => project.source === "cursor");
}
