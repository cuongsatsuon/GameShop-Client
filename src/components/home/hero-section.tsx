import Image from "next/image";
import { ArrowRight, BookOpen, CheckCircle2, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Blossom, BlossomBranch } from "@/components/ui/tet-decor";

const trustTags = ["Account đã kiểm tra", "Bàn giao nhanh", "Hỗ trợ 24/7"];

/** Red lacquer hero panel framed in gold, with a framed artwork on the right. */
export function HeroSection() {
  return (
    <section className="container-page pt-5 md:pt-8">
      <div className="on-red panel-red frame-gold relative overflow-hidden rounded-[1.25rem] px-5 py-8 sm:px-8 md:px-10 md:py-12">
        <BlossomBranch className="absolute -bottom-12 -left-12 w-40 opacity-80 sm:w-48" />
        <Blossom className="absolute right-6 top-5 h-8 w-8 opacity-90" />
        <Blossom className="absolute bottom-6 right-[44%] hidden h-5 w-5 opacity-70 md:block" />

        <div className="relative grid items-center gap-8 md:grid-cols-[1.35fr_1fr]">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-3 py-1 text-[11px] font-bold text-[#6b0a10] shadow-glow">
              <Blossom className="h-3.5 w-3.5" /> VUAROLOX · Roblox Store
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight drop-shadow-[0_2px_0_rgba(80,0,5,.45)] sm:text-4xl lg:text-5xl">
              Account Roblox xịn, <span className="text-gradient-brand">đón Tết</span> rực rỡ
            </h1>
            <p className="mt-4 max-w-lg text-[15px] leading-7 text-[#ffe3c2]">
              Tìm account theo game, level và ngân sách. Thông tin rõ ràng, giao dịch tự động và có đội ngũ hỗ trợ khi bạn cần.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/nick" variant="gradient">
                Khám phá account <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/policy/faq" variant="outline">
                <BookOpen className="h-4 w-4" /> Hướng dẫn mua
              </ButtonLink>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-[#ffe3c2]/90">
              {trustTags.map((tag) => (
                <span key={tag} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#ffd24a]" /> {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="frame-gold overflow-hidden rounded-2xl bg-[#6b0a10]">
              <div className="relative aspect-[4/3.4]">
                <Image
                  src="/images/home/roblox-hero.png"
                  alt="Những nhân vật khối vuông vui nhộn đang khám phá thế giới đảo bay"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 384px"
                  className="object-cover object-[68%_center]"
                />
              </div>
              <div className="flex items-start gap-2 border-t border-[#ffd24a]/30 bg-[#5e0b10]/80 px-4 py-3 text-[11px] leading-4 text-[#ffe3c2]/85">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ffd24a]" />
                Nếu bạn dưới 16 tuổi, hãy trao đổi với cha mẹ hoặc người giám hộ trước khi mua.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
