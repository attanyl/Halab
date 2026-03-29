import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const variants: Record<string, string> = {
  default:
    "border-[rgba(122,98,70,0.12)] bg-secondary text-secondary-foreground",
  outline:
    "border-[rgba(122,98,70,0.2)] bg-transparent text-muted-foreground",
  destructive:
    "border-destructive/20 bg-destructive/10 text-destructive",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "destructive";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-extrabold uppercase tracking-[0.06em]",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
