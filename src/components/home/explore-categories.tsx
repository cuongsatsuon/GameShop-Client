import Link from "next/link";
import { Gamepad2, Gem, Swords, Trophy, type LucideIcon } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Blossom } from "@/components/ui/tet-decor";

const entries: { title: string; desc: string; href: string; icon: LucideIcon; tone: string }[] = [
  { title: "Account Roblox", desc: "Account đã kiểm tra, thông tin rõ ràng, bàn giao tự động.", href: "/nick", icon: Gamepad2, tone: "from-[#6d5dfc] to-[#4338ca]" },
  { title: "Blox Fruits", desc: "Acc level cao, trái hiếm, Godhuman, CDK… chọn theo ngân sách.", href: "/nick?q=blox", icon: Swords, tone: "from-[#3b82f6] to-[#1d4ed8]" },
  { title: "Vật phẩm & Robux", desc: "Nạp Robux, gamepass, vật phẩm — nhập username là xong.", href: "/items", icon: Gem, tone: "from-[#fbbf24] to-[#d97706]" },
  { title: "Dịch vụ cày thuê", desc: "Cày level, rank, vật phẩm theo yêu cầu, theo dõi tiến độ.", href: "/service", icon: Trophy, tone: "from-[#f97316] to-[#c2410c]" },
];

/** "Danh mục" — four horizontal entry cards into the main shop areas. */
export function ExploreCategories() {
  return (
    <section className="container-page">
      <SectionHeader title="Danh mục" />
      <div className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {entries.map((e) => (
          <Link
            key={e.title}
            href={e.href}
            className="surface surface-hover group relative flex h-full items-start gap-4 overflow-hidden p-4"
          >
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${e.tone} text-white shadow-md`}>
              <e.icon className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block font-bold text-foreground group-hover:text-primary">{e.title}</span>
              <span className="mt-1 block text-[13px] leading-5 text-muted-foreground">{e.desc}</span>
            </span>
            <Blossom className="absolute bottom-2 right-2 h-4 w-4 opacity-60" />
          </Link>
        ))}
      </div>
    </section>
  );
}
