import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SupportFab } from "@/components/layout/support-fab";
import { ActivityTicker } from "@/components/home/activity-ticker";
import { getSession } from "@/lib/auth";

/** Chrome for all storefront pages: sticky header + "vừa mua" ticker + footer. */
export default async function ShopLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getSession();
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader user={user} />
      <ActivityTicker />
      <main id="main" className="flex-1">{children}</main>
      <SiteFooter />
      <SupportFab />
    </div>
  );
}
