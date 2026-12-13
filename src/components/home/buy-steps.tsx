import { ButtonLink } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { BlossomBranch } from "@/components/ui/tet-decor";
import { TopupWidget } from "./topup-widget";

const steps = [
  { title: "Chọn sản phẩm", desc: "Chọn đúng game và account, đọc kỹ mô tả, thông số." },
  { title: "Nạp số dư", desc: "Nạp thẻ cào hoặc chuyển khoản, số dư cộng tự động." },
  { title: "Thanh toán", desc: "Bấm mua — hệ thống kiểm tra giá, tồn kho tự động." },
  { title: "Nhận hàng", desc: "Xem thông tin đăng nhập trong mục Đơn hàng, đổi mật khẩu ngay." },
];

/** "Mua hàng trong 4 bước" guide next to the quick card top-up widget. */
export function BuySteps() {
  return (
    <section className="container-page grid gap-5 lg:grid-cols-[1.5fr_1fr]">
      <div className="surface relative overflow-hidden p-5 sm:p-6">
        <SectionHeader title="Mua hàng trong 4 bước" />
        <ol className="mt-5 grid gap-4 sm:grid-cols-2">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#ffe7a6] text-sm font-extrabold text-[#6b0a10] ring-1 ring-[#d99a2b]/60">
                {i + 1}
              </span>
              <span>
                <span className="block font-bold text-foreground">{s.title}</span>
                <span className="mt-0.5 block text-[13px] leading-5 text-muted-foreground">{s.desc}</span>
              </span>
            </li>
          ))}
        </ol>
        <ButtonLink href="/policy/faq" variant="outline" size="sm" className="mt-6">
          Xem hướng dẫn chi tiết
        </ButtonLink>
        <BlossomBranch className="absolute -bottom-4 -right-4 hidden w-48 opacity-90 sm:block" />
      </div>
      <TopupWidget />
    </section>
  );
}
