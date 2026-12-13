import Link from "next/link";
import { ChevronRight, Clock3, ShieldCheck, Zap } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { fetchServices } from "@/data/remote";
import { formatVND } from "@/lib/utils";

const ICONS = ["⚔️", "🐉", "🌱", "🐾", "🔥", "⭐"];

export async function ServicesSection() {
  const services = await fetchServices(4);
  if (services.length === 0) return null; // no real services → hide the section

  return (
    <section className="container-page">
      <SectionHeader
        title="Dịch vụ"
        highlight="cày thuê"
        subtitle="Chọn mục tiêu, theo dõi tiến độ và nhận hỗ trợ khi cần."
        action={{ label: "Xem tất cả", href: "/service" }}
      />
      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {services.map((service, i) => (
          <Link
            key={service.id}
            href="/service"
            className="surface frame-gold surface-hover group relative flex flex-col overflow-hidden p-4 sm:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              {service.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={service.image}
                  alt={service.name}
                  className="h-12 w-12 shrink-0 rounded-2xl border border-border object-cover transition-transform group-hover:scale-110"
                />
              ) : (
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-border bg-gradient-brand-soft text-2xl transition-transform group-hover:scale-110">
                  {ICONS[i % ICONS.length]}
                </span>
              )}
            </div>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{service.game}</p>
            <h3 className="mt-1 font-bold text-heading">{service.name}</h3>
            <p className="mt-2 min-h-12 line-clamp-2 text-sm leading-6 text-muted-foreground">
              {service.note || `${service.packages} gói dịch vụ`}
            </p>
            <div className="mt-auto flex items-center justify-between border-t border-border pt-3 text-xs">
              {service.priceFrom > 0 ? (
                <span className="flex flex-col leading-none">
                  <span className="text-[10px] uppercase tracking-wide text-muted-foreground">Từ</span>
                  <span className="text-base font-extrabold text-primary">{formatVND(service.priceFrom)}</span>
                </span>
              ) : (
                <span className="flex items-center gap-1.5 font-semibold text-muted-foreground">
                  <Clock3 className="h-3.5 w-3.5" /> Liên hệ
                </span>
              )}
              <span className="btn-gold grid h-8 w-8 place-items-center rounded-lg"><ChevronRight className="h-4 w-4" /></span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-4 flex flex-col gap-3 surface px-4 py-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span className="flex items-start gap-2">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Chỉ cung cấp thông tin đăng nhập trong luồng đặt dịch vụ bảo mật. Hãy đổi mật khẩu sau khi hoàn tất.
        </span>
        <span className="flex shrink-0 items-center gap-1.5 font-semibold text-muted-foreground">
          <Zap className="h-3.5 w-3.5" /> Hỗ trợ 24/7
        </span>
      </div>
    </section>
  );
}
