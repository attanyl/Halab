import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-[1.1rem] border-b-[3px] border px-4 text-sm font-extrabold tracking-[0.01em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 active:translate-y-[1px] active:border-b-2",
  {
    variants: {
      variant: {
        default:
          "border-[#0f6a61] bg-primary text-primary-foreground shadow-[0_8px_20px_rgba(15,106,97,0.22)] hover:-translate-y-0.5 hover:brightness-105",
        outline:
          "border-[rgba(122,98,70,0.18)] bg-white/96 text-foreground shadow-[0_10px_18px_rgba(148,119,83,0.08)] hover:bg-secondary",
        ghost: "border-transparent bg-transparent text-foreground hover:bg-secondary",
        secondary:
          "border-[rgba(204,122,52,0.25)] bg-[#f4b565] text-[#5e3819] shadow-[0_8px_18px_rgba(204,122,52,0.16)] hover:-translate-y-0.5",
        destructive: "border-[#bf3b3b] bg-destructive text-destructive-foreground hover:brightness-105",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-10 px-4",
        lg: "h-12 px-7",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return <button className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
