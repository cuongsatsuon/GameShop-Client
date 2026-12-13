import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide",
  {
    variants: {
      variant: {
        gradient: "bg-gradient-brand text-[#6b0a10] shadow-glow",
        primary: "bg-primary text-primary-foreground",
        accent: "bg-[#ffd24a] text-[#6b0a10]",
        destructive: "bg-destructive text-destructive-foreground",
        success: "bg-success text-success-foreground",
        hot: "bg-[#d62828] text-[#fff8ec]",
        muted: "bg-secondary text-secondary-foreground",
        outline: "border border-border text-muted-foreground",
      },
    },
    defaultVariants: { variant: "muted" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { badgeVariants };
