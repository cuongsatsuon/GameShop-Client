import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Blossom } from "@/components/ui/tet-decor";

interface SectionHeaderProps {
  /** Kept for API compatibility; the Tết theme always shows a blossom mark. */
  icon?: LucideIcon;
  title: string;
  /** Second part of the title, rendered in gold gradient. */
  highlight?: string;
  subtitle?: string;
  /** Optional "see all" link on the right. */
  action?: { label: string; href: string };
  className?: string;
}

/** Section heading: apricot-blossom mark + warm red title + "Xem tất cả →". */
export function SectionHeader({ title, highlight, subtitle, action, className }: SectionHeaderProps) {
  return (
    <div className={cn("flex items-end justify-between gap-4", className)}>
      <div>
        <h2 className="flex items-center gap-2.5 text-[1.35rem] font-extrabold leading-tight text-heading sm:text-[1.6rem]">
          <Blossom className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" />
          <span>
            {title}
            {highlight && <span className="text-gradient-brand"> {highlight}</span>}
          </span>
        </h2>
        {subtitle && <p className="mt-1 pl-9 text-sm text-muted-foreground sm:pl-10">{subtitle}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group hidden shrink-0 items-center gap-1 text-sm font-bold text-heading transition-colors hover:text-primary sm:flex"
        >
          {action.label}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
