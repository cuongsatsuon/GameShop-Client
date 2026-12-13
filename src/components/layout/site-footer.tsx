import Link from "next/link";
import { Facebook, MessageCircle, Send, Youtube } from "lucide-react";
import { footerProducts, footerSupport, siteConfig } from "@/config/site";
import { Blossom, BlossomBranch } from "@/components/ui/tet-decor";

const socials = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Send, href: "#", label: "Telegram" },
  { icon: Youtube, href: "#", label: "Youtube" },
  { icon: MessageCircle, href: "#", label: "Zalo" },
];

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-bold text-[#ffe9a8]">{title}</h3>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-[#ffe3c2]/90 transition-colors hover:text-[#ffd24a]">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="on-red relative mt-16 overflow-hidden border-t-2 border-[#ffd24a]/60 bg-[#5e0b10]">
      <BlossomBranch className="absolute -right-4 top-4 hidden w-56 opacity-90 md:block" />
      <div className="container-page relative py-10">
        <div className="grid gap-8 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-2 text-base font-extrabold uppercase tracking-wide text-[#fff8ec]">
              <Blossom className="h-5 w-5" /> {siteConfig.name}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#ffe3c2]/85">{siteConfig.description}</p>
            <div className="mt-4 flex gap-2">
              {socials.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="btn-ghost grid h-9 w-9 place-items-center rounded-lg transition-colors hover:border-[#ffd24a] hover:text-[#ffd24a]"
                >
                  <s.icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
          <FooterColumn title="Cửa hàng" links={footerProducts} />
          <FooterColumn title="Hỗ trợ" links={footerSupport} />
        </div>
      </div>
      <div className="relative border-t border-[#ffd24a]/20 py-4 text-center text-xs text-[#ffe3c2]/75">
        <p>{siteConfig.legal.copyright}</p>
        <p className="mt-0.5">{siteConfig.legal.license}</p>
      </div>
    </footer>
  );
}
