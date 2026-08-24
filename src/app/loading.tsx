import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Loading",
};

export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-16 sm:px-6">
      <div className="h-10 w-48 animate-pulse rounded-md bg-muted" />
      <div className="h-24 w-full max-w-xl animate-pulse rounded-md bg-muted" />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-56 animate-pulse rounded-xl bg-muted" />
        <div className="h-56 animate-pulse rounded-xl bg-muted" />
      </div>
    </main>
  );
}
