import Link from "next/link";
import { Headset } from "lucide-react";

/** Floating "Hỗ trợ 24/7" pill, bottom-right on every storefront page. */
export function SupportFab() {
  return (
    <Link
      href="/contact"
      aria-label="Mở hỗ trợ 24/7"
      className="surface fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-sm font-bold text-foreground transition-transform hover:-translate-y-0.5"
    >
      <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-brand text-[#6b0a10]">
        <Headset className="h-4 w-4" />
      </span>
      Hỗ trợ 24/7
    </Link>
  );
}
