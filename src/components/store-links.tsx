import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function StoreLinks({
  appStore,
  playStore,
  size = "sm",
}: {
  appStore?: string;
  playStore?: string;
  size?: "sm" | "lg";
}) {
  if (!appStore && !playStore) return null;

  return (
    <>
      {appStore ? (
        <a
          href={appStore}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "outline", size }))}
        >
          App Store
        </a>
      ) : null}
      {playStore ? (
        <a
          href={playStore}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "outline", size }))}
        >
          Google Play
        </a>
      ) : null}
    </>
  );
}
