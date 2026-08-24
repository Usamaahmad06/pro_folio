import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col items-center gap-4 px-4 py-24 text-center sm:px-6">
      <p className="text-sm tracking-[0.2em] text-primary uppercase">404</p>
      <h1 className="font-heading text-4xl tracking-tight">That page is not in the portfolio</h1>
      <p className="text-muted-foreground">
        The route does not match a project or a playbook page. Head back to work or start from the home page.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Link href="/" className={cn(buttonVariants())}>
          Home
        </Link>
        <Link href="/work" className={cn(buttonVariants({ variant: "outline" }))}>
          Work
        </Link>
      </div>
    </main>
  );
}
