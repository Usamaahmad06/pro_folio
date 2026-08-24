"use client";

import { useEffect } from "react";
import Link from "next/link";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col items-center gap-4 px-4 py-24 text-center sm:px-6">
      <p className="text-sm tracking-[0.2em] text-primary uppercase">Error</p>
      <h1 className="font-heading text-4xl tracking-tight">The page failed to load</h1>
      <p className="text-muted-foreground">
        Something went wrong while rendering. Try again, or go back to the work index.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button type="button" onClick={reset}>
          Try again
        </Button>
        <Link href="/work" className={cn(buttonVariants({ variant: "outline" }))}>
          Work
        </Link>
      </div>
    </main>
  );
}
