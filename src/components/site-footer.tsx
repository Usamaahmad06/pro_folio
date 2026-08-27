import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-auto border-t border-white/10 bg-background/30 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {new Date().getFullYear()} {profile.name}. {profile.location}.
        </p>
        <div className="flex flex-wrap gap-4">
          <a className="hover:text-foreground" href={profile.github}>
            github.com/{profile.githubHandle}
          </a>
          <a className="hover:text-foreground" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="hover:text-foreground" href="/linkedin">
            Share this URL
          </a>
        </div>
      </div>
    </footer>
  );
}
