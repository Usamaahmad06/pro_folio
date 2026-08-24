import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built in Cursor.
        </p>
        <div className="flex flex-wrap gap-4">
          <a className="hover:text-foreground" href={profile.github}>
            GitHub
          </a>
          <a className="hover:text-foreground" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="hover:text-foreground" href="/linkedin">
            Add this to LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
