import { activityFeed } from "@/data/home";

/** Red strip under the header: infinite marquee of recent buyer activity. */
export function ActivityTicker() {
  const items = [...activityFeed, ...activityFeed];

  return (
    <section aria-label="Giao dịch vừa mua" className="on-red border-b border-[#c0493d] bg-[#5e0b10]/90">
      <div className="container-page flex items-center gap-3 py-2">
        <span className="z-10 shrink-0 rounded-full border border-[#ffd24a]/50 bg-[#ffd24a]/20 px-2.5 py-0.5 text-xs font-bold text-[#ffe4ad]">
          Vừa mua
        </span>
        <div className="mask-fade-x relative flex-1 overflow-hidden">
          <ul className="flex w-max animate-marquee gap-8 whitespace-nowrap">
            {items.map((item, i) => (
              <li key={i} className="flex items-center gap-1.5 text-[13px] text-[#ffe3c2]/90">
                <span className="font-semibold text-[#fff8ec]">{item.username}</span>
                <span className="text-[#ffd24a]">{item.action}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
