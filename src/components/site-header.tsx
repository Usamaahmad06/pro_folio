"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

const links = [
  { href: "/work", label: "Work" },
  { href: "/cv", label: "CV" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-background/45 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="font-heading text-lg tracking-tight text-foreground">
          {profile.name}
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-1 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:bg-white/8 hover:text-foreground",
                pathname.startsWith(link.href) && "bg-white/10 text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:bg-white/8 hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={profile.cvHref}
            className="hidden rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:bg-white/8 hover:text-foreground sm:inline"
          >
            Download CV
          </a>
        </nav>
      </div>
    </header>
  );
}
