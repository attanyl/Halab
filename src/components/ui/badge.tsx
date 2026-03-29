import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-[rgba(122,98,70,0.12)] bg-secondary px-3 py-1 text-xs font-extrabold uppercase tracking-[0.06em] text-secondary-foreground",
        className,
      )}
      {...props}
    />
  );
}
