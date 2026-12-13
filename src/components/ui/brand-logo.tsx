import Link from "next/link";
import { Gamepad2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  className?: string;
  /** Show the small brand tagline under the wordmark. */
  withTagline?: boolean;
  href?: string;
}

/** VUAROLOX wordmark: gold lacquer tile + cream/gold two-tone text. */
export function BrandLogo({ className, withTagline = true, href = "/" }: BrandLogoProps) {
  return (
    <Link href={href} className={cn("group flex shrink-0 items-center gap-2", className)} aria-label={`Trang chủ ${siteConfig.name}`}>
      <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#ffd24a]/70 bg-gradient-brand shadow-glow transition-transform group-hover:scale-105">
        <Gamepad2 className="h-5 w-5 text-[#6b0a10]" />
      </span>
      <span className="leading-none">
        <span className="text-lg font-extrabold tracking-tight">
          <span className="text-foreground">{siteConfig.wordmark.first}</span>
          <span className="text-gradient-brand">{siteConfig.wordmark.second}</span>
        </span>
        {withTagline && (
          <span className="mt-1 block text-[10px] font-semibold tracking-[0.2em] text-muted-foreground">
            {siteConfig.tagline}
          </span>
        )}
      </span>
    </Link>
  );
}
